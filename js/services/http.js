/* fetch with timeout — fixes the "hung request freezes pipeline" bug. */

export class HttpError extends Error {
  constructor(status, message, body) {
    super(message);
    this.status = status;
    this.body = body;
  }
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

/* Rate-limited free tiers (CoinGecko) answer 429 with a Retry-After header that
   browsers expose to JS, so honoring it beats a blind fixed delay. When the
   header is missing or absurd, back off on a fixed ladder with jitter so two
   tabs do not retry in lockstep. 401/403 are permission failures — retrying
   them only burns quota, so they are excluded. */
const RETRY_LADDER = [1500, 4000];

function retryable(status) {
  return status === 429 || (status >= 500 && status <= 599);
}

function retryDelayMs(res, attempt) {
  const header = res && res.headers ? res.headers.get('Retry-After') : null;
  const secs = Number(header);
  if (header && Number.isFinite(secs) && secs >= 0 && secs <= 60) {
    return secs * 1000 + Math.random() * 400;
  }
  return RETRY_LADDER[Math.min(attempt, RETRY_LADDER.length - 1)] + Math.random() * 600;
}

async function fetchJsonOnce(url, { timeoutMs = 10000, headers, ...init } = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      ...init,
      headers: { Accept: 'application/json', ...headers },
      signal: ctrl.signal,
    });
    if (!res.ok) {
      let body = '';
      try { body = await res.text(); } catch { /* ignore */ }
      const err = new HttpError(res.status, `HTTP ${res.status} ${res.statusText}`, body);
      err.retryAfter = res.headers ? res.headers.get('Retry-After') : null;
      err._res = res;
      throw err;
    }
    /* Captive portals, rate-limit pages and proxies return HTTP 200 with an HTML
       body; a bare res.json() then throws SyntaxError and the caller reports a
       mysterious "no data" instead of a real HTTP error. */
    try {
      return await res.json();
    } catch {
      throw new HttpError(res.status, 'HTTP 200 with non-JSON response body', '');
    }
  } finally {
    clearTimeout(timer);
  }
}

/* `retry: true` opts a call into the 429/5xx ladder (max 2 extra attempts).
   Keeping it in fetchJson means every service that talks to a rate-limited API
   shares one implementation instead of re-writing the loop at each call site. */
export async function fetchJson(url, opts = {}) {
  const maxRetries = opts.retry ? RETRY_LADDER.length : 0;
  for (let attempt = 0; ; attempt++) {
    try {
      return await fetchJsonOnce(url, opts);
    } catch (e) {
      const canRetry = attempt < maxRetries
        && (retryable(e.status) || (e.name === 'AbortError' && attempt === 0));
      if (!canRetry) throw e;
      const wait = retryable(e.status) ? retryDelayMs(e._res, attempt) : 1000;
      console.warn(`HTTP ${e.status || 'timeout'} for ${url.split('?')[0]} — retry ${attempt + 1}/${maxRetries} in ${Math.round(wait)} ms`);
      await sleep(wait);
    }
  }
}
