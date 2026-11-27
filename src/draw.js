/**
 * Draw helpers.
 *
 * The assignment is a perfect matching, not a shuffled list: every giver gets
 * exactly one receiver, every receiver is used once, and nobody draws
 * themselves. When `keepGroupsApart` is set, a giver can never be matched to
 * someone from their own group (household).
 */

export function randomInt(max) {
  if (!Number.isInteger(max) || max <= 0) return 0;

  const range = 4294967296;
  const limit = Math.floor(range / max) * max;
  const buffer = new Uint32Array(1);
  let value;

  do {
    crypto.getRandomValues(buffer);
    value = buffer[0];
  } while (value >= limit);

  return value % max;
}

function shuffled(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    const swap = copy[i];
    copy[i] = copy[j];
    copy[j] = swap;
  }
  return copy;
}

export function makeAssignment(names, groupOf, keepGroupsApart) {
  const total = names.length;
  if (total < 2) return null;

  // Randomised candidate lists: receiver indexes this giver is allowed to draw.
  const candidates = names.map((_, giver) => {
    const allowed = [];
    for (let receiver = 0; receiver < total; receiver++) {
      if (receiver === giver) continue;
      if (keepGroupsApart && groupOf[giver] === groupOf[receiver]) continue;
      allowed.push(receiver);
    }
    return shuffled(allowed);
  });

  // receiver -> giver, filled by augmenting paths (Kuhn's algorithm).
  const giverForReceiver = new Array(total).fill(-1);

  function place(giver, visited) {
    for (const receiver of candidates[giver]) {
      if (visited[receiver]) continue;
      visited[receiver] = true;

      const current = giverForReceiver[receiver];
      if (current === -1 || place(current, visited)) {
        giverForReceiver[receiver] = giver;
        return true;
      }
    }
    return false;
  }

  for (const giver of shuffled(names.map((_, index) => index))) {
    if (!place(giver, new Array(total).fill(false))) return null;
  }

  return names.map((name, giver) => {
    const receiver = giverForReceiver.indexOf(giver);
    return { giver: name, receiver: names[receiver] };
  });
}

export function makeToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  let token = '';
  for (const byte of bytes) token += byte.toString(16).padStart(2, '0');
  return token;
}
