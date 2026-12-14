/* Panel-internal relative strength for SEPA criterion #8.

   Minervini's eighth condition is a 12-month RS rating normalised across ~10,000
   stocks, which no free API publishes. Rather than leaving the row `unknown` for
   every tokenized stock — so two equities in opposite trends look identical —
   this module ranks the asset's 200-day return inside the universe the panel
   already tracks: the tokenized-stock rows of `js/catalog.js`. SPYX stays in the
   set on purpose, so the market itself is one of the peers.

   Same non-fatal contract as rwa.js: nothing exported here throws. A failed,
   rate-limited or shapeless CoinGecko answer is `null`, and criterion #8 stays
   `unknown` — an absent number is honest, a guessed percentile is not. A plain
   cryptocurrency (BTC, ETH, …) returns `null` before any request is made. */

import { fetchJson } from './http.js';
import { CRYPTOS } from '../catalog.js';
import { TOKENIZED_STOCKS } from './websearch.js';

const RS_TTL_MS = 12 * 3600 * 1000;
const ENDPOINT = 'https://api.coingecko.com/api/v3/coins/markets';

/* Derived, never listed by hand: a catalog row that joins `TOKENIZED_STOCKS`
   automatically takes part in the peer set, so the ranking cannot silently go
   stale when the next bStock is added. */
const PEER_IDS = [...new Set(
  CRYPTOS
    .filter(r => TOKENIZED_STOCKS[String(r.t || '').trim().toUpperCase()])
    .map(r => r.cg)
    .filter(Boolean),
)];

/* Same versioned sessionStorage shape as rwa.js / market.js: a shape change on
   the next deploy can never be read back as data, and a private-mode throw stays
   local. */
function cacheGet(key, ttlMs) {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const entry = JSON.parse(raw);
    if (!entry || typeof entry.cachedAt !== 'number' || !('data' in entry)) return null;
    if (Date.now() - entry.cachedAt > ttlMs) return null;
    return entry;
  } catch { return null; }
}

function cachePut(key, data) {
  try { sessionStorage.setItem(key, JSON.stringify({ cachedAt: Date.now(), data })); } catch { /* quota/private mode */ }
}

async function panelChanges() {
  const hit = cacheGet('rs:v1:panel', RS_TTL_MS);
  if (hit) return hit.data;
  let json;
  try {
    /* `retry` for the 429 ladder: this is the free CoinGecko tier. */
    json = await fetchJson(
      `${ENDPOINT}?vs_currency=usd&ids=${encodeURIComponent(PEER_IDS.join(','))}&price_change_percentage=200d`,
      { timeoutMs: 10000, retry: true },
    );
  } catch (e) {
    console.warn('Relative-strength batch failed:', e?.status || e?.message || e);
    return null;
  }
  if (!Array.isArray(json) || !json.length) return null;

  const data = {};
  for (const row of json) {
    const id = String(row?.id || '');
    const raw = row?.price_change_percentage_200d_in_currency;
    /* A missing figure arrives as null, and Number(null) is 0 — which would both
       add a phantom peer at exactly 0% and let a young listing (every bStock here,
       plus ANTX and TTWO) earn a percentile it never earned. Only a real number
       joins the set. */
    const change = raw === null || raw === undefined ? NaN : Number(raw);
    if (!id || !Number.isFinite(change)) continue;
    data[id] = { symbol: String(row.symbol || '').toUpperCase(), change200d: change, price: Number(row.current_price) || null };
  }
  if (!Object.keys(data).length) return null;
  cachePut('rs:v1:panel', data);
  return data;
}

/* { rs, change200d, sample } with rs on the 0–100 percentile scale, or null. */
export async function panelRelativeStrength(cryptoInfo) {
  const symbol = String(cryptoInfo?.symbol || '').trim().toUpperCase();
  if (!TOKENIZED_STOCKS[symbol]) return null;
  const cgId = cryptoInfo?.coingeckoId;
  if (!cgId) return null;

  const peers = await panelChanges();
  if (!peers) return null;
  const own = peers[cgId];
  if (!own) return null;

  const values = Object.values(peers).map(p => p.change200d);
  /* Percentile rank over the peers that actually answered: last of n is 100, first
     is 0. With fewer than three priced peers there is no distribution to rank
     inside, so nothing is reported rather than a meaningless score. */
  if (values.length < 3) return null;
  const below = values.filter(v => v < own.change200d).length;
  return { rs: Math.round((below / (values.length - 1)) * 100), change200d: own.change200d, sample: values.length };
}
