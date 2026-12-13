/* Tokenized-equity fundamentals straight from Binance's public RWA endpoints.

   These `bapi` paths are the read-only backing APIs of Binance's own
   tokenized-stock pages: keyless and CORS-open (access-control-allow-origin: *,
   re-verified 2026-12-13), so a plain browser fetch reaches them — no Jina, no
   CORS proxy, nothing to leak. They carry the UNDERLYING US equity numbers
   (P/E, 52-week band, dividend yield, market cap) that no free crypto feed in
   this panel has, which is what the valuation block of the prompt and the SEPA
   trend template need.

   Same non-fatal contract as websearch.js / forecast.js: nothing exported here
   throws. A failed, timed-out or shapeless answer is `null` and the caller
   degrades to the CNN-parsed numbers it used before. */

import { fetchJson } from './http.js';
import { TOKENIZED_STOCKS } from './websearch.js';

const V1 = 'https://www.binance.com/bapi/defi/v1/public/wallet-direct/buw/wallet/market/token/rwa';
const V2 = 'https://www.binance.com/bapi/defi/v2/public/wallet-direct/buw/wallet/market/token/rwa';

/* 8 s and no retry: this is a bonus source on the critical path of STEP 1, and a
   dead endpoint must cost one missing chip, never twelve seconds of a run.
   `identity` asks the CDN not to re-encode the ~420 KB list; browsers ignore
   Accept-Encoding as a forbidden header name, which also keeps the request on the
   safelisted-header path with no CORS preflight. */
const OPTS = {
  timeoutMs: 8000,
  headers: { Accept: 'application/json', 'Accept-Encoding': 'identity' },
};

const LIST_TTL_MS = 12 * 3600 * 1000;
const FUND_TTL_MS = 5 * 60 * 1000;
const STATUS_TTL_MS = 2 * 60 * 1000;

/* Same versioned sessionStorage shape as market.js: a shape change on the next
   deploy can never be read back as data, and a private-mode throw stays local. */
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

/* Every bapi number arrives as a decimal string ("428.9000") or null. */
function num(v) {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

/* The endpoint answers with ~2,300 wrappers for ~700 companies. Only the
   companies this panel can analyse are kept, so the cached map is 18 entries
   instead of a 150 KB blob in sessionStorage. */
const ANALYSABLE = {};
for (const [token, ticker] of Object.entries(TOKENIZED_STOCKS)) {
  (ANALYSABLE[ticker] || (ANALYSABLE[ticker] = [])).push(String(token).toUpperCase());
}

/* Numeric chain ids are EVM (0x… hex, case-insensitive); CT_501 is Solana. */
const isEvm = chainId => /^\d+$/.test(String(chainId));

/* ticker -> { symbol, chainId, contractAddress, multiplier }, or null on failure. */
let listPending = null;

export function rwaTokenList() {
  const key = 'rwa:v1:list';
  const hit = cacheGet(key, LIST_TTL_MS);
  if (hit) return Promise.resolve(hit.data);
  /* Fundamentals and market status are fetched side by side, so without one
     shared promise both would download the same 425 KB list. */
  if (listPending) return listPending;
  listPending = (async () => {
    let json;
    try {
      json = await fetchJson(`${V1}/stock/detail/list/ai`, OPTS);
    } catch (e) {
      console.warn('RWA stock list failed:', e?.message || e);
      return null;
    }
    if (!json || json.code !== '000000' || !Array.isArray(json.data)) return null;

    /* Precedence per ticker: exact-token match > assetType===1 > EVM chain.
       A single ranked map replaces the old two-bucket version so the rules below
       stay in one place. */
    const map = {};
    const rank = {};
    for (const row of json.data) {
      if (!row) continue;
      const ticker = String(row.ticker || '').toUpperCase();
      const tokens = ANALYSABLE[ticker];
      if (!tokens) continue;
      const entry = {
        symbol: String(row.symbol || '').toUpperCase(),
        chainId: String(row.chainId ?? ''),
        /* Case must survive: Solana (CT_501) addresses are base58 and the endpoint
           answers null for a lowercased one. */
        contractAddress: String(row.contractAddress || '').trim(),
        multiplier: num(row.multiplier),
      };
      if (!entry.chainId || !entry.contractAddress) continue;
      /* The wrapper whose symbol IS the catalog token (TSLAx for TSLAX, COINB for
         COINB) is accepted whatever assetType the feed stamps: a row carrying the
         user's own symbol cannot be a different product, and dynamic/ai answers
         fundamentals with its chainId/contractAddress. This matters because the
         list marks NFLXB assetType=null (verified 2026-12-14) while SPYB/QQQB
         legitimately come back as 3 (index/fund products) — filtering on
         assetType===1 alone silently dropped NFLXB. Non-exact rows still need
         assetType===1, so funds and indices cannot impersonate an equity. */
      const isExact = tokens.includes(entry.symbol);
      if (!isExact && row.assetType !== 1) continue;
      const score = (isExact ? 4 : 0) + (row.assetType === 1 ? 2 : 0) + (isEvm(entry.chainId) ? 1 : 0);
      if (!(ticker in map) || score > rank[ticker]) {
        map[ticker] = entry;
        rank[ticker] = score;
      }
    }
    cachePut(key, map);
    return map;
  })().finally(() => { listPending = null; });
  return listPending;
}

const FUND_FIELDS = ['pe', 'divYield', 'marketCap', 'avgVolume', 'turnoverRate',
  'week52Low', 'week52High', 'holders', 'onchainPrice', 'tokenMarketCap'];

/* Flat fundamentals for the underlying of a tokenized stock, or null. */
export async function rwaFundamentals(cryptoInfo) {
  const symbol = String(cryptoInfo?.symbol || '').trim().toUpperCase();
  const ticker = TOKENIZED_STOCKS[symbol];
  if (!ticker) return null;

  const key = `rwa:v1:fund:${ticker}`;
  const hit = cacheGet(key, FUND_TTL_MS);
  if (hit) return hit.data;

  const list = await rwaTokenList();
  const entry = list && list[ticker];
  if (!entry) return null;

  let json;
  try {
    const url = `${V2}/dynamic/ai?chainId=${encodeURIComponent(entry.chainId)}&contractAddress=${encodeURIComponent(entry.contractAddress)}`;
    json = await fetchJson(url, OPTS);
  } catch (e) {
    console.warn('RWA fundamentals failed:', e?.message || e);
    return null;
  }
  const data = json && json.code === '000000' ? json.data : null;
  if (!data) return null;

  const token = data.tokenInfo || {};
  const stock = data.stockInfo || {};
  const out = {
    ticker,
    /* Equity (the underlying company). */
    pe: num(stock.priceToEarnings),
    divYield: num(stock.dividendYield),
    marketCap: num(stock.marketCap),
    /* Live payloads publish avgVolume30d while averageVolume is null, so the
       30-day figure stands in rather than the whole row reading as unavailable. */
    avgVolume: num(stock.averageVolume ?? stock.avgVolume30d),
    turnoverRate: num(stock.turnoverRate),
    week52Low: num(stock.priceLow52w),
    week52High: num(stock.priceHigh52w),
    /* Token (the on-chain wrapper the user actually holds). */
    holders: num(token.totalHolders),
    onchainPrice: num(token.price),
    /* Already a percentage here (-0.0369 = -0.037 %), cross-checked against
       priceChange24h / price on 2026-12-13 — do not multiply by 100. */
    onchainChangePct24h: num(token.priceChangePct24h),
    tokenMarketCap: num(token.marketCap),
    fetchedAt: Date.now(),
  };
  if (!FUND_FIELDS.some(k => out[k] !== null)) return null;
  cachePut(key, out);
  return out;
}

async function rawMarketStatus() {
  const key = 'rwa:v1:status:market';
  const hit = cacheGet(key, STATUS_TTL_MS);
  if (hit) return hit.data;
  try {
    const json = await fetchJson(`${V1}/market/status/ai`, OPTS);
    const data = json && json.code === '000000' ? json.data : null;
    if (data) cachePut(key, data);
    return data;
  } catch (e) {
    console.warn('RWA market status failed:', e?.message || e);
    return null;
  }
}

async function rawAssetStatus(entry) {
  const key = `rwa:v1:status:asset:${entry.chainId}:${entry.contractAddress}`;
  const hit = cacheGet(key, STATUS_TTL_MS);
  if (hit) return hit.data;
  try {
    const url = `${V1}/asset/market/status/ai?chainId=${encodeURIComponent(entry.chainId)}&contractAddress=${encodeURIComponent(entry.contractAddress)}`;
    const json = await fetchJson(url, OPTS);
    const data = json && json.code === '000000' ? json.data : null;
    if (data) cachePut(key, data);
    return data;
  } catch (e) {
    console.warn('RWA asset status failed:', e?.message || e);
    return null;
  }
}

/* Codes that mean "this token is simply trading", so a per-asset answer carrying
   one of them adds nothing over the market-level answer. Anything else (earnings,
   dividend, split, halt) is a corporate action on this specific wrapper. */
const ROUTINE_REASONS = ['TRADING', 'NORMAL', 'MARKET_OPEN'];

/* { openState, marketStatus, reasonCode, reasonMsg, nextOpen } for the chip, or null. */
export async function rwaMarketStatus(cryptoInfo) {
  const symbol = String(cryptoInfo?.symbol || '').trim().toUpperCase();
  const ticker = TOKENIZED_STOCKS[symbol];
  if (!ticker) return null;

  const key = `rwa:v1:status:${ticker}`;
  const hit = cacheGet(key, STATUS_TTL_MS);
  if (hit) return hit.data;

  const list = await rwaTokenList();
  const entry = list && list[ticker];
  const [asset, market] = await Promise.all([
    entry ? rawAssetStatus(entry) : null,
    rawMarketStatus(),
  ]);
  if (!asset && !market) return null;

  const halted = asset && asset.reasonCode && !ROUTINE_REASONS.includes(asset.reasonCode);
  const out = {
    /* The chip reads "US equity market", so the session flag comes from the
       MARKET endpoint. The per-asset openState means "this token is tradable"
       and is true at weekends during off-hours trading — using it would label a
       Saturday "market open". */
    openState: (market ? market.openState : asset.openState) === true,
    marketStatus: (halted ? asset.marketStatus : (market?.marketStatus ?? asset?.marketStatus)) ?? null,
    reasonCode: (halted ? asset.reasonCode : (market?.reasonCode ?? asset?.reasonCode)) ?? null,
    reasonMsg: market?.reasonMsg ?? asset?.reasonMsg ?? null,
    nextOpen: market?.nextOpen ?? null,
    nextOpenTime: market?.nextOpenTime ?? asset?.nextOpenTime ?? null,
    ticker,
    fetchedAt: Date.now(),
  };
  cachePut(key, out);
  return out;
}

/* One call for STEP 1: both reads in parallel, both null for plain crypto, so a
   BTC run never touches binance.com/bapi at all. */
export async function rwaForStock(cryptoInfo) {
  const symbol = String(cryptoInfo?.symbol || '').trim().toUpperCase();
  if (!TOKENIZED_STOCKS[symbol]) return { fundamentals: null, marketStatus: null };
  const [fund, status] = await Promise.allSettled([
    rwaFundamentals(cryptoInfo),
    rwaMarketStatus(cryptoInfo),
  ]);
  return {
    fundamentals: fund.status === 'fulfilled' ? fund.value : null,
    marketStatus: status.status === 'fulfilled' ? status.value : null,
  };
}
