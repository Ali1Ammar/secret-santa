import { makeAssignment, makeToken } from './draw.js';
import { setupPage, cardPage, expiredPage } from './ui.js';

const CARD_TTL_SECONDS = 60 * 60 * 24 * 90;
const CARD_TTL_DAYS = 90;
const MAX_PEOPLE = 60;
const MAX_NAME_LENGTH = 60;
const MAX_CAP = 100000000;
const MAX_BODY_BYTES = 24000;

const SECURITY_HEADERS = {
  'cache-control': 'no-store',
  'referrer-policy': 'no-referrer',
  'x-content-type-options': 'nosniff',
  'x-robots-tag': 'noindex, nofollow, noarchive',
  'permissions-policy': 'camera=(), microphone=(), geolocation=()'
};

const CONTENT_SECURITY_POLICY =
  "default-src 'none'; " +
  "style-src 'unsafe-inline'; " +
  "script-src 'unsafe-inline'; " +
  "connect-src 'self'; " +
  'img-src data:; ' +
  "base-uri 'none'; " +
  "form-action 'none'; " +
  "frame-ancestors 'none'";

function htmlResponse(html, status = 200) {
  return new Response(html, {
    status,
    headers: {
      ...SECURITY_HEADERS,
      'content-type': 'text/html; charset=utf-8',
      'content-security-policy': CONTENT_SECURITY_POLICY
    }
  });
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...SECURITY_HEADERS,
      'content-type': 'application/json; charset=utf-8'
    }
  });
}

function textResponse(text, status = 200) {
  return new Response(text, {
    status,
    headers: {
      ...SECURITY_HEADERS,
      'content-type': 'text/plain; charset=utf-8'
    }
  });
}

function normalizeName(value) {
  return value.trim().replace(/\s+/g, ' ');
}

/**
 * Validate a draw request. Returns either { error } or the cleaned payload.
 * The client sends households as an array of arrays, so a blank line in the
 * roster is a real grouping, not a formatting accident.
 */
export function parseDrawPayload(body) {
  if (!body || typeof body !== 'object') return { error: 'Invalid request.' };

  const cap = Number(body.cap);
  if (!Number.isInteger(cap) || cap < 1 || cap > MAX_CAP) {
    return { error: 'Set a gift cap between 1 and 100,000,000 IQD.' };
  }

  if (!Array.isArray(body.groups)) return { error: 'Add at least two names.' };

  const groups = [];
  const names = [];

  for (const rawGroup of body.groups) {
    if (!Array.isArray(rawGroup)) continue;

    const group = [];
    for (const rawName of rawGroup) {
      if (typeof rawName !== 'string') continue;

      const name = normalizeName(rawName);
      if (!name) continue;
      if (name.length > MAX_NAME_LENGTH) {
        return { error: `Each name must be ${MAX_NAME_LENGTH} characters or fewer.` };
      }

      group.push(name);
      names.push(name);
    }

    if (group.length) groups.push(group);
  }

  if (names.length < 2) return { error: 'Add at least two names.' };
  if (names.length > MAX_PEOPLE) {
    return { error: `This draw supports up to ${MAX_PEOPLE} people.` };
  }

  const seen = new Set();
  for (const name of names) {
    const key = name.toLowerCase();
    if (seen.has(key)) {
      return { error: `“${name}” appears twice. Give each person a unique name.` };
    }
    seen.add(key);
  }

  return { groups, names, cap, avoid: body.avoid === true };
}

async function serveCard(env, token) {
  let card = null;
  try {
    card = await env.SANTA_KV.get('card:' + token, 'json');
  } catch (error) {
    console.error('card read failed', error);
  }

  if (!card || typeof card.giver !== 'string' || typeof card.receiver !== 'string') {
    return htmlResponse(expiredPage(), 404);
  }

  return htmlResponse(cardPage(card.giver, token, Number(card.cap) || 0));
}

async function serveCardData(env, token) {
  let card = null;
  try {
    card = await env.SANTA_KV.get('card:' + token, 'json');
  } catch (error) {
    console.error('card read failed', error);
    return jsonResponse({ error: 'The card could not be opened.' }, 500);
  }

  if (!card) return jsonResponse({ error: 'This link has expired.' }, 404);

  return jsonResponse({
    giver: card.giver,
    receiver: card.receiver,
    cap: Number(card.cap) || 0
  });
}

async function createDraw(request, env) {
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return jsonResponse({ error: 'That roster is too large.' }, 413);
  }

  let body;
  try {
    body = JSON.parse(raw);
  } catch (error) {
    return jsonResponse({ error: 'Invalid request.' }, 400);
  }

  const parsed = parseDrawPayload(body);
  if (parsed.error) return jsonResponse({ error: parsed.error }, 400);

  const groupOf = [];
  parsed.groups.forEach((group, index) => {
    group.forEach(() => groupOf.push(index));
  });

  const biggestGroup = Math.max(...parsed.groups.map((group) => group.length));
  const householdsPossible =
    parsed.groups.length > 1 && biggestGroup * 2 <= parsed.names.length;
  const keepApart = parsed.avoid && householdsPossible;

  let assignment = makeAssignment(parsed.names, groupOf, keepApart);
  let note = '';

  if (!assignment && keepApart) {
    assignment = makeAssignment(parsed.names, groupOf, false);
    note = 'Households could not be kept fully apart, so one or two matches may stay inside a household.';
  }

  if (!assignment) {
    return jsonResponse({ error: 'The draw could not be completed with this list.' }, 400);
  }

  if (parsed.avoid && parsed.groups.length > 1 && !householdsPossible) {
    note = 'Households were not kept apart because one household is bigger than all the others combined.';
  }

  const origin = new URL(request.url).origin;
  const createdAt = Date.now();

  const cards = assignment.map((pair) => {
    const token = makeToken();
    return {
      token,
      name: pair.giver,
      key: 'card:' + token,
      value: JSON.stringify({
        giver: pair.giver,
        receiver: pair.receiver,
        cap: parsed.cap,
        createdAt
      })
    };
  });

  try {
    await Promise.all(
      cards.map((card) =>
        env.SANTA_KV.put(card.key, card.value, { expirationTtl: CARD_TTL_SECONDS })
      )
    );
  } catch (error) {
    console.error('card write failed', error);
    return jsonResponse({ error: 'The links could not be saved. Please try again.' }, 500);
  }

  return jsonResponse({
    links: cards.map((card) => ({
      name: card.name,
      url: origin + '/s/' + card.token
    })),
    note,
    cap: parsed.cap,
    expiresInDays: CARD_TTL_DAYS
  });
}

export default {
  async fetch(request, env) {
    try {
      const url = new URL(request.url);

      if (request.method === 'GET') {
        if (url.pathname === '/') return htmlResponse(setupPage());

        if (url.pathname === '/robots.txt') {
          return textResponse('User-agent: *\nDisallow: /\n');
        }

        if (url.pathname === '/favicon.ico') {
          return new Response(null, { status: 204, headers: SECURITY_HEADERS });
        }

        const cardMatch = url.pathname.match(/^\/s\/([a-f0-9]{32})\/?$/i);
        if (cardMatch) return serveCard(env, cardMatch[1].toLowerCase());

        const apiMatch = url.pathname.match(/^\/api\/card\/([a-f0-9]{32})$/i);
        if (apiMatch) return serveCardData(env, apiMatch[1].toLowerCase());
      }

      if (request.method === 'POST' && url.pathname === '/api/draw') {
        return createDraw(request, env);
      }

      return textResponse('Not found', 404);
    } catch (error) {
      console.error('unhandled error', error);
      return textResponse('Something went wrong. Please try again.', 500);
    }
  }
};
