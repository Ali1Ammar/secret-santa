# Secret Santa · private links

A one-page Secret Santa draw. The host draws once and gets one private link per
person. Each link opens a card for that one person and shows only their match.
There is no organizer list and no endpoint that returns all pairs.

- **Host:** `/`
- **Personal card:** `/s/<128-bit token>`
- **Storage:** Cloudflare Workers KV, one record per person (`card:<token>`)
- **Runtime:** Cloudflare Workers, no build step
- **Gift cap:** set on the host page (defaults to 15,000 IQD)

The roster on the host page ships with fictional sample names. Replace them
with your own group; the sample list is only there so the page is not empty.

## How it works

1. The host types names, one per line. A blank line starts a new household.
2. The Worker runs a randomized perfect matching: nobody draws themselves, and
   with **Keep households apart** on, nobody draws their own household.
3. Each giver gets a random 128-bit token and a record
   `{ giver, receiver, cap, createdAt }` is written to KV under `card:<token>`.
4. The draw response contains only `{ name, url }` per person. The host copies
   each message and sends it privately.
5. The card page shows the giver's name. Tapping **Reveal my match** calls
   `/api/card/<token>` and only then loads the receiver.

## Security model

- Every card gets its own 128-bit random token. Tokens cannot be enumerated.
- A card record is `{ giver, receiver, cap, createdAt }`. It is never listed.
- `/api/draw` returns links only, never receivers. The host page shows names
  and URLs, never pairs.
- Card HTML is personalized with the giver name and never contains the
  receiver. The receiver is fetched only after the holder taps **Reveal my
  match**.
- `Referrer-Policy: no-referrer`, `X-Robots-Tag: noindex`, strict CSP, no
  third-party scripts, no analytics.
- Cards expire after 90 days. Anyone with a link can open that card, so send
  each link privately.

A link is a bearer token: whoever holds it can open that one card. The app
never exposes the full assignment, but it cannot stop someone from forwarding
their own link.

## Local development

```bash
npm install
npm run dev          # http://localhost:8787, local KV simulation
npm test             # draw and payload validation tests
npm run test:ui      # browser flow tests (needs the dev server running)
```

`npm run dev` works without Cloudflare credentials against Wrangler's local KV
simulation. The UI test uses the locally installed Google Chrome through
`playwright-core`.

## Deploy your own

```bash
npx wrangler login
npx wrangler kv namespace create SANTA_KV
# put the returned id in wrangler.jsonc (replace the all-zero placeholder)
npx wrangler deploy

# optional local dev against the real namespace
npx wrangler kv key list --binding SANTA_KV --remote
```

On the free plan, Workers KV includes 100,000 reads/day and 1,000 writes/day.
Each draw uses one write per person (11 writes for an 11-person roster). Card
pages use one read, plus one read when the card is revealed.

## Notes

- Links are shown once after the draw and cached in the host browser's
  `localStorage`, so a refresh keeps them. **Copy all links** before switching
  devices. Lost links cannot be recovered, because the server has no list.
- Re-drawing creates new links. Links that were already shared keep working
  until they expire.
- Workers KV is eventually consistent across regions. A card opened seconds
  after the draw from a very distant location may briefly read as expired.
- This is a small private app. The draw endpoint is public, so if you deploy it
  publicly, add Cloudflare Turnstile or a rate limit before a large event.

## Tests

`npm test` covers the matching algorithm (5,000 runs on an 11-person,
3-household roster, plus tight 10/10, 30/30, and 20/20/20 splits), token
generation, and request validation.

## License

MIT. See [LICENSE](LICENSE).
