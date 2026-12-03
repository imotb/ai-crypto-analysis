import { fetchJson } from './http.js';

/* api.binance.com blocks browser CORS; data-api.binance.vision is Binance's official CORS-enabled market-data endpoint. */
const BINANCE_API = 'https://data-api.binance.vision/api/v3';

/* Binance pair symbol from a TradingView symbol like "KUCOIN:XMRUSDT" -> "XMRUSDT".
   Only BINANCE pairs can actually be queried on Binance. */
function binanceSymbol(tradingViewSymbol) {
  const bare = tradingViewSymbol.includes(':')
    ? tradingViewSymbol.slice(tradingViewSymbol.indexOf(':') + 1)
    : tradingViewSymbol;
  return /USDT$/.test(bare) ? bare : `${bare}USDT`;
}

export function isBinancePair(tradingViewSymbol) {
  return tradingViewSymbol.startsWith('BINANCE:');
}

function venueOf(tradingViewSymbol) {
  const i = String(tradingViewSymbol || '').indexOf(':');
  return i === -1 ? '' : tradingViewSymbol.slice(0, i).toUpperCase();
}

/* ---------- sessionStorage caches ----------
   The free CoinGecko tier 429s a shared/datacenter IP on the FIRST call, and a
   user clicking "analyze" five times in a row multiplies that. Within the TTL a
   repeat run must not hit CoinGecko at all, so every request that can be served
   from sessionStorage is: quotes for 5 min (the number is 5 minutes old, and the
   UI says so), candle history for 12 h (daily candles change once a day).
   Entries are versioned so a shape change on the next deploy cannot be read
   back as data. */

const QUOTE_TTL_MS = 5 * 60 * 1000;
const HISTORY_TTL_MS = 12 * 3600 * 1000;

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

async function cachedFetchJson(key, ttlMs, urlOrFetcher, opts) {
  const hit = cacheGet(key, ttlMs);
  if (hit) return { data: hit.data, cachedAt: hit.cachedAt };
  const data = typeof urlOrFetcher === 'function' ? await urlOrFetcher() : await fetchJson(urlOrFetcher, opts);
  cachePut(key, data);
  return { data, cachedAt: Date.now() };
}

/* ---------- quotes ---------- */

async function fromBinance(cryptoInfo) {
  const { data, cachedAt } = await cachedFetchJson(
    `mkt:v2:binance:${cryptoInfo.id}`, QUOTE_TTL_MS,
    `${BINANCE_API}/ticker/24hr?symbol=${encodeURIComponent(binanceSymbol(cryptoInfo.tradingViewSymbol))}`,
    { timeoutMs: 8000 },
  );
  return {
    price: parseFloat(data.lastPrice),
    priceChange24h: parseFloat(data.priceChangePercent),
    volume24h: parseFloat(data.quoteVolume),
    marketCap: null,
    high24h: parseFloat(data.highPrice),
    low24h: parseFloat(data.lowPrice),
    source: 'binance',
    lastUpdated: cachedAt,
  };
}

/* One coins/markets call returns price, 24h change, volume, market cap, supply,
   ATH/ATL and rank — so for non-Binance assets it replaces BOTH older calls
   (simple/price for the quote and the enrichment round-trip). Shared by
   fetchRealTimeData and enrichFromCoinGecko; the cache keeps it to one request
   per asset per 5 min no matter how many call sites consume it. */
async function fetchCoinGeckoMarketRow(cryptoInfo) {
  const { data: rows, cachedAt } = await cachedFetchJson(
    `mkt:v2:cgmarkets:${cryptoInfo.coingeckoId}`, QUOTE_TTL_MS,
    `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${encodeURIComponent(cryptoInfo.coingeckoId)}`,
    { timeoutMs: 10000, retry: true },
  );
  const row = Array.isArray(rows) ? rows[0] : null;
  if (!row || !Number.isFinite(row.current_price)) throw new Error('CoinGecko markets returned no usable row');
  return { row, cachedAt };
}

async function fromCoinGeckoMarkets(cryptoInfo) {
  const { row, cachedAt } = await fetchCoinGeckoMarketRow(cryptoInfo);
  return {
    price: row.current_price,
    priceChange24h: row.price_change_percentage_24h ?? null,
    volume24h: row.total_volume ?? null,
    marketCap: row.market_cap ?? null,
    high24h: row.high_24h ?? null,
    low24h: row.low_24h ?? null,
    circulatingSupply: row.circulating_supply ?? null,
    maxSupply: row.max_supply ?? null,
    ath: row.ath ?? null,
    atl: row.atl ?? null,
    marketCapRank: row.market_cap_rank ?? null,
    source: 'coingecko',
    via: 'markets',
    lastUpdated: cachedAt,
  };
}

/* Narrow last-resort quote: only reached when coins/markets itself failed, so
   the run still gets a price from the same API under a different rate bucket. */
async function fromCoinGecko(cryptoInfo) {
  const { data, cachedAt } = await cachedFetchJson(
    `mkt:v2:cgsimple:${cryptoInfo.coingeckoId}`, QUOTE_TTL_MS,
    `https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(cryptoInfo.coingeckoId)}`
    + '&vs_currencies=usd&include_24hr_change=true&include_24hr_vol=true&include_market_cap=true',
    { timeoutMs: 10000, retry: true },
  );
  const coin = data[cryptoInfo.coingeckoId];
  if (!coin) throw new Error('Currency data not found in CoinGecko');
  return {
    price: coin.usd,
    priceChange24h: coin.usd_24h_change,
    volume24h: coin.usd_24h_vol,
    marketCap: coin.usd_market_cap,
    source: 'coingecko',
    via: 'simple',
    lastUpdated: cachedAt,
  };
}

/* FIX: paprika fallback now returns price/volume/marketCap, so the pipeline
   no longer dies with "Price data not received" when the first two sources fail. */
async function fromCoinPaprika(cryptoInfo) {
  if (!cryptoInfo.coinpaprikaId) throw new Error('No CoinPaprika id for this asset');
  const { data, cachedAt } = await cachedFetchJson(
    `mkt:v2:paprika:${cryptoInfo.coinpaprikaId}`, QUOTE_TTL_MS,
    `https://api.coinpaprika.com/v1/tickers/${encodeURIComponent(cryptoInfo.coinpaprikaId)}`,
    { timeoutMs: 10000 },
  );
  const usd = data.quotes?.USD;
  if (!usd || !usd.price) throw new Error('No USD quote in CoinPaprika');
  return {
    price: usd.price,
    priceChange24h: usd.percent_change_24h,
    volume24h: usd.volume_24h,
    marketCap: usd.market_cap,
    circulatingSupply: data.circulating_supply,
    maxSupply: data.max_supply,
    source: 'coinpaprika',
    lastUpdated: cachedAt,
  };
}

/* When CoinGecko is rate-limited AND CoinPaprika has no listing (INTCX, ANTX)
   or is itself limited, the venue that serves the candles can serve the spot
   quote too — same endpoints, same CORS/proxy path as the klines. */
const VENUE_TICKERS = {
  MEXC: {
    url: tv => `https://api.mexc.com/api/v3/ticker/24hr?symbol=${encodeURIComponent(binanceSymbol(tv))}`,
    /* Verified 2026-12-03: MEXC's priceChangePercent is a RATIO ("0.0069" for a
       0.69 % move), unlike Gate's change_percentage which is already percent. */
    parse: d => ({ price: parseFloat(d.lastPrice), priceChange24h: parseFloat(d.priceChangePercent) * 100, volume24h: parseFloat(d.quoteVolume), high24h: parseFloat(d.highPrice), low24h: parseFloat(d.lowPrice) }),
  },
  GATE: {
    url: tv => `https://api.gateio.ws/api/v4/spot/tickers?currency_pair=${encodeURIComponent(barePair(tv).replace(/USDT$/, '_USDT'))}`,
    parse: d => { const r = Array.isArray(d) ? d[0] : null; return r && { price: parseFloat(r.last), priceChange24h: parseFloat(r.change_percentage), volume24h: parseFloat(r.quote_volume), high24h: parseFloat(r.high), low24h: parseFloat(r.low) }; },
  },
  KUCOIN: {
    url: tv => `https://api.kucoin.com/api/v1/market/stats?symbol=${encodeURIComponent(barePair(tv).replace(/USDT$/, '-USDT'))}`,
    parse: d => { const s = d?.data; return s && { price: parseFloat(s.last), priceChange24h: parseFloat(s.changeRate) * 100, volume24h: parseFloat(s.volValue), high24h: parseFloat(s.high), low24h: parseFloat(s.low) }; },
  },
  BYBIT: {
    url: tv => `https://api.bybit.com/v5/market/tickers?category=spot&symbol=${encodeURIComponent(binanceSymbol(tv))}`,
    parse: d => { const r = d?.result?.list?.[0]; return r && { price: parseFloat(r.lastPrice), priceChange24h: parseFloat(r.price24hPcnt) * 100, volume24h: parseFloat(r.turnover24h), high24h: parseFloat(r.highPrice), low24h: parseFloat(r.lowPrice) }; },
  },
};

async function fromVenueTicker(cryptoInfo, opts) {
  const venue = venueOf(cryptoInfo.tradingViewSymbol);
  const spec = VENUE_TICKERS[venue];
  if (!spec) throw new Error('No venue ticker for this asset');
  const { data, cachedAt } = await cachedFetchJson(
    `mkt:v2:vticker:${venue}:${barePair(cryptoInfo.tradingViewSymbol)}`, QUOTE_TTL_MS,
    () => fetchVenueJson(spec.url(cryptoInfo.tradingViewSymbol), { ...opts, venue, timeoutMs: 10000 }),
  );
  const q = spec.parse(data);
  if (!q || !Number.isFinite(q.price) || !q.price) throw new Error('Venue ticker returned no price');
  return { ...q, marketCap: null, source: venue.toLowerCase(), lastUpdated: cachedAt };
}

/* Binance-pinned assets keep Binance first (richest, fastest); everything else
   leads with the consolidated coins/markets call so a run costs ONE CoinGecko
   request instead of three, and CoinPaprika covers a rate-limited API. */
export async function fetchRealTimeData(cryptoInfo, opts = {}) {
  const hit = cacheGet(`mkt:v2:quote:${cryptoInfo.id}`, QUOTE_TTL_MS);
  if (hit) return { ...hit.data, cached: true };

  const attempts = isBinancePair(cryptoInfo.tradingViewSymbol)
    ? [fromBinance, fromCoinGeckoMarkets, fromCoinPaprika, fromCoinGecko]
    : [fromCoinGeckoMarkets, fromCoinPaprika, (info) => fromVenueTicker(info, opts), fromCoinGecko];
  const errors = [];
  for (const attempt of attempts) {
    try {
      const quote = await attempt(cryptoInfo);
      cachePut(`mkt:v2:quote:${cryptoInfo.id}`, quote);
      return quote;
    } catch (e) {
      errors.push(e);
      console.warn('Market source failed, trying next:', e.message);
    }
  }
  /* Keep the underlying reasons attached so a 429/403 is not reported to the
     user as a bare "All price sources failed". */
  const err = new Error('All price sources failed');
  err.cause = errors;
  err.details = errors.map(e => e.message).join(' | ');
  throw err;
}

/* ---------- candle history ---------- */

/* Every xStock carries tv: 'VENUE:PAIR', so the venue that TradingView itself
   uses to draw the working chart is the cheapest reliable kline source. Rows
   carry `source` (the venue id) and `cachedAt` so the UI can show which venue
   the indicators were computed from and how old the candles are. */
const K = (tsMs, o, h, l, c, v) => ({
  date: new Date(tsMs),
  dateString: new Date(tsMs).toISOString().split('T')[0],
  open: o, high: h, low: l, close: c, volume: v,
});

const parseOHLCVArray = row => K(Number(row[0]), +row[1], +row[2], +row[3], +row[4], +row[5]);

/* Gate.io v4 row: [tsSeconds, volume, close, high, low, open, ...] — close at 2, open at 5. */
const parseGateRow = row => K(+row[0] * 1000, +row[5], +row[3], +row[4], +row[2], +row[1]);
/* KuCoin row: [tsSeconds, open, close, high, low, volume, turnover] and NEWEST-FIRST. */
const parseKuCoinRow = row => K(+row[0] * 1000, +row[1], +row[3], +row[4], +row[2], +row[5]);
/* Bybit v5 row: [tsMillis, open, high, low, close, volume, turnover], newest-first. */
const parseBybitRow = row => K(+row[0], +row[1], +row[2], +row[3], +row[4], +row[5]);
/* Kraken OHLC row: [tsSeconds, open, high, low, close, vwap, volume]. */
const parseKrakenRow = row => K(+row[0] * 1000, +row[1], +row[2], +row[3], +row[4], +row[6]);

const KLINE_MIN_ROWS = 2;

function barePair(tradingViewSymbol) {
  const i = String(tradingViewSymbol || '').indexOf(':');
  return i === -1 ? tradingViewSymbol : tradingViewSymbol.slice(i + 1);
}

/* Venue CORS reality (probed from the browser, 2026-12-02): data-api.binance.
   vision, Gate and Kraken answer Access-Control-Allow-Origin: * / echo the
   origin, MEXC, KuCoin and Bybit do not answer for foreign origins at all.
   Those three go through the Jina Reader as a plain JSON proxy when the direct
   call throws — same pattern forecast.js already uses, same runtime key, and
   the DATA is still the exchange's own. Without a key the failure falls
   through to CoinGecko exactly as before. The key never appears in a log or a
   returned object. */
/* Venues verified (2026-12-02, from the browser) NOT to answer CORS for
   foreign origins: a direct attempt only logs an error and wastes a round trip,
   so with a key present these go straight to the Reader proxy. */
const NO_CORS_VENUES = new Set(['MEXC', 'KUCOIN', 'BYBIT']);

async function fetchVenueJson(url, { apiKey, venue, timeoutMs = 12000 }) {
  const viaProxy = async () => {
    /* Accept must be text/plain: with application/json the Reader answers
       with its own { code, data: { text } } envelope instead of the raw body.
       The unwrap below is the belt to that suspenders. */
    const body = await fetchJson(`https://r.jina.ai/${url}`, {
      timeoutMs: 15000,
      headers: { Authorization: `Bearer ${apiKey}`, Accept: 'text/plain', 'X-Return-Format': 'text' },
    });
    if (body && typeof body === 'object' && typeof body.data?.text === 'string') {
      return JSON.parse(body.data.text);
    }
    return body;
  };
  if (apiKey && NO_CORS_VENUES.has(venue)) {
    try { return await viaProxy(); } catch (e) { /* fall through to a direct try */ }
  }
  try {
    return await fetchJson(url, { timeoutMs });
  } catch (e) {
    if (!apiKey) throw e;
    try {
      return await viaProxy();
    } catch {
      throw e; /* report the venue's own failure, not the proxy's */
    }
  }
}

const VENUE_KLINES = {
  BINANCE: async (tv, o) => fetchVenueJson(
    `${BINANCE_API}/klines?symbol=${encodeURIComponent(binanceSymbol(tv))}&interval=1d&limit=365`,
    o,
  ),
  MEXC: async (tv, o) => fetchVenueJson(
    `https://api.mexc.com/api/v3/klines?symbol=${encodeURIComponent(binanceSymbol(tv))}&interval=1d&limit=365`,
    o,
  ),
  GATE: async (tv, o) => fetchVenueJson(
    `https://api.gateio.ws/api/v4/spot/candlesticks?currency_pair=`
    + `${encodeURIComponent(barePair(tv).replace(/USDT$/, '_USDT'))}&interval=1d&limit=365`,
    o,
  ),
  KUCOIN: async (tv, o) => fetchVenueJson(
    `https://api.kucoin.com/api/v1/market/candles?type=1day&symbol=`
    + `${encodeURIComponent(barePair(tv).replace(/USDT$/, '-USDT'))}`,
    o,
  ),
  /* Best-effort venues (not verified live 2026-12-02); a throw here is simply
     the next fallback in the chain, never a user-visible error. */
  BYBIT: async (tv, o) => fetchVenueJson(
    `https://api.bybit.com/v5/market/kline?category=spot&symbol=${encodeURIComponent(binanceSymbol(tv))}&interval=D&limit=365`,
    o,
  ),
  KRAKEN: async (tv, o) => fetchVenueJson(
    `https://api.kraken.com/0/public/OHLC?pair=${encodeURIComponent(barePair(tv))}&interval=1440`,
    o,
  ),
};

/* venue -> { rows(raw array), normalize, pick } adapters keep each parser next to
   the endpoint whose shape it knows. */
const VENUE_PARSERS = {
  BINANCE: data => Array.isArray(data) ? data.map(parseOHLCVArray) : [],
  MEXC: data => Array.isArray(data) ? data.map(parseOHLCVArray) : [],
  GATE: data => Array.isArray(data) ? data.map(parseGateRow) : [],
  /* KuCoin wraps rows in { code, data } (not a bare array like Binance/MEXC). */
  KUCOIN: data => Array.isArray(data?.data) ? data.data.map(parseKuCoinRow).reverse() : [],
  BYBIT: data => Array.isArray(data?.result?.list) ? data.result.list.map(parseBybitRow).reverse() : [],
  KRAKEN: data => {
    const result = data?.result || {};
    const key = Object.keys(result).find(k => k !== 'last');
    const values = key ? result[key].values || [] : [];
    return Array.isArray(values) ? values.map(parseKrakenRow) : [];
  },
};

async function fromVenueKlines(cryptoInfo, opts) {
  const venue = venueOf(cryptoInfo.tradingViewSymbol);
  const fetcher = VENUE_KLINES[venue];
  if (!fetcher) return null; // CRYPTO:/NASDAQ:/OANDA: pseudo-venues have no public kline API
  const cacheKey = `mkt:v2:hist:${venue}:${barePair(cryptoInfo.tradingViewSymbol)}`;
  const hit = cacheGet(cacheKey, HISTORY_TTL_MS);
  if (hit) return stampRows(hit.data, venue, hit.cachedAt);
  const rows = VENUE_PARSERS[venue](await fetcher(cryptoInfo.tradingViewSymbol, { ...opts, venue }));
  if (!Array.isArray(rows) || rows.length < KLINE_MIN_ROWS) return null;
  cachePut(cacheKey, rows);
  return stampRows(rows, venue, Date.now());
}

const stampRows = (rows, venue, cachedAt) =>
  rows.map(r => ({ ...r, source: venue.toLowerCase(), cachedAt }));

async function fromCoinGeckoChart(cryptoInfo) {
  const { data, cachedAt } = await cachedFetchJson(
    `mkt:v2:chart:${cryptoInfo.coingeckoId}`, HISTORY_TTL_MS,
    `https://api.coingecko.com/api/v3/coins/${encodeURIComponent(cryptoInfo.coingeckoId)}/market_chart?vs_currency=usd&days=365&interval=daily`,
    { timeoutMs: 15000, retry: true },
  );
  const closes = data.prices || [];
  if (!closes.length) throw new Error('CoinGecko returned no price history');
  const volumes = data.total_volumes || [];
  return closes.map((p, i) => ({
    date: new Date(p[0]),
    dateString: new Date(p[0]).toISOString().split('T')[0],
    open: p[1],
    high: p[1],
    low: p[1],
    close: p[1],
    // market_chart gives 24h rolling volume aligned with prices (may be 1 point shorter)
    volume: volumes[i + volumes.length - closes.length]?.[1] ?? 0,
    source: 'coingecko',
    cachedAt,
  }));
}

/* Fallback order for history: venue klines (verified free + CORS-friendly) →
   CoinGecko market_chart → failure. An empty venue array is a valid 200 but
   useless (new listing / delisted pair), so it falls through too. */
export async function fetchHistoricalData(cryptoInfo, opts = {}) {
  try {
    const rows = await fromVenueKlines(cryptoInfo, opts);
    if (rows) return rows;
  } catch (e) {
    console.warn(`Venue klines (${venueOf(cryptoInfo.tradingViewSymbol)}) failed, falling back to CoinGecko:`, e.message);
  }
  return fromCoinGeckoChart(cryptoInfo);
}

/* Fill gaps (marketCap, supply, ATH/ATL, rank) without failing the pipeline.
   When the quote already came from coins/markets its row is in the shared cache,
   so this completes from sessionStorage and issues no second request. */
export async function enrichFromCoinGecko(cryptoInfo, quote) {
  if (quote?.via === 'markets') return quote;
  try {
    const { row } = await fetchCoinGeckoMarketRow(cryptoInfo);
    return {
      ...quote,
      price: quote.price ?? row.current_price,
      priceChange24h: quote.priceChange24h ?? row.price_change_percentage_24h,
      volume24h: quote.volume24h ?? row.total_volume,
      marketCap: quote.marketCap ?? row.market_cap,
      circulatingSupply: quote.circulatingSupply ?? row.circulating_supply ?? null,
      maxSupply: quote.maxSupply ?? row.max_supply ?? null,
      ath: row.ath ?? null,
      atl: row.atl ?? null,
      marketCapRank: row.market_cap_rank ?? null,
    };
  } catch (e) {
    console.warn('CoinGecko enrichment unavailable:', e.message);
    /* Fall back to the narrow endpoint so a markets-API hiccup still yields a
       market cap rather than the "—" the old code produced. */
    try {
      const gecko = await fromCoinGecko(cryptoInfo);
      return {
        ...quote,
        marketCap: quote.marketCap ?? gecko.marketCap,
        priceChange24h: quote.priceChange24h ?? gecko.priceChange24h,
        volume24h: quote.volume24h ?? gecko.volume24h,
      };
    } catch {
      return quote;
    }
  }
}
