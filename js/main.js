import { MODELS, CRYPTOS, cryptoInfo } from './catalog.js';
import { T, applyLanguage } from './i18n.js';
import { loadApiKey, saveApiKey, loadWebSearchKey, saveWebSearchKey, loadTheme, saveTheme, loadLang, saveLang } from './config.js';
import { fetchRealTimeData, fetchHistoricalData, enrichFromCoinGecko } from './services/market.js';
import { runAIAnalysis } from './services/ai.js';
import { fetchBlockchainData, calculateAdvancedNetworkMetrics, fetchFearGreedIndex, fetchCryptoNews, formatHashRate, getMetricClass, getNVTDescription, getMayerDescription, getPuellDescription, onchainSupportFor } from './services/blockchain.js';
/* Independent of every other data service — see the module header. */
import { runWebSearch } from './services/websearch.js';
/* Same key, same non-fatal contract: Reader pages for the analyst forecast. */
import { runAnalystForecast } from './services/forecast.js';
/* Keyless Binance RWA: equity fundamentals + US session state for xStocks only. */
import { rwaForStock } from './services/rwa.js';
/* Panel-internal 200-day RS percentile — tokenized stocks only, never throws. */
import { panelRelativeStrength } from './services/relstrength.js';
import { computeAllIndicators, computeTrendTemplate } from './analysis/indicators.js';
import { buildPrompt } from './analysis/promptBuilder.js';
import { initRipple, applyTheme, toast, revealCards } from './ui/fx.js';
import { createCombo } from './ui/combo.js';
import { renderTradingView, renderChartFallback } from './ui/widgets.js';
import * as views from './ui/views.js';

const state = {
  lang: loadLang(),
  theme: loadTheme(),
  apiKey: loadApiKey(),
  webSearchKey: loadWebSearchKey(),
  model: MODELS[0].id,
  crypto: CRYPTOS[0].c,
  analysisType: 'short',
  running: false,
  data: {},
};

const $ = id => document.getElementById(id);

/* ---------- combos ---------- */
let cryptoCombo, modelCombo;

function destroyCombos() {
  cryptoCombo?.destroy();
  modelCombo?.destroy();
  cryptoCombo = modelCombo = null;
}

function buildCombos() {
  const lang = state.lang;
  modelCombo = createCombo($('modelCombo'), {
    items: MODELS.map(m => ({ ...m })),
    value: state.model,
    labelOf: m => m.label,
    iconOf: m => m.icon,
    tagOf: m => (m.paid ? (lang === 'fa' ? 'اعتباری' : 'credits') : (lang === 'fa' ? 'رایگان' : 'free')),
    onChange: id => { state.model = id; },
  });
  cryptoCombo = createCombo($('cryptoCombo'), {
    items: CRYPTOS.map(c => ({ id: c.c, row: c })),
    value: state.crypto,
    labelOf: it => lang === 'fa' ? `${it.row.fa} (${it.row.t})` : `${it.row.en} (${it.row.t})`,
    iconOf: it => `icons/crypto/${it.row.i}.png`,
    searchPlaceholder: lang === 'fa' ? 'جستجو...' : 'Search...',
    onChange: id => { state.crypto = id; },
  });
}

/* ---------- header / settings wiring ---------- */

function initChrome() {
  applyTheme(state.theme);
  applyLanguage(state.lang);
  $('langText').textContent = state.lang === 'fa' ? 'English' : 'فارسی';
  $('apiKey').value = state.apiKey;
  $('webSearchKey').value = state.webSearchKey;

  $('themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(state.theme);
    saveTheme(state.theme);
    if (!$('results').hidden && state.data.info) renderChart();
  });

  $('langToggle').addEventListener('click', () => {
    state.lang = state.lang === 'fa' ? 'en' : 'fa';
    saveLang(state.lang);
    applyLanguage(state.lang);
    $('langText').textContent = state.lang === 'fa' ? 'English' : 'فارسی';
    destroyCombos();
    $('cryptoCombo').innerHTML = '';
    $('modelCombo').innerHTML = '';
    buildCombos();
    views.buildPipeline(state.lang);
    if (state.data.renderSnapshot) rerenderResults();
  });

  $('keyEye').addEventListener('click', () => {
    toggleSecret($('apiKey'), $('keyEye'));
  });

  $('webSearchKeyEye').addEventListener('click', () => {
    toggleSecret($('webSearchKey'), $('webSearchKeyEye'));
  });

  $('apiKey').addEventListener('change', e => {
    state.apiKey = e.target.value.trim();
    saveApiKey(state.apiKey);
  });

  $('webSearchKey').addEventListener('change', e => {
    state.webSearchKey = e.target.value.trim();
    saveWebSearchKey(state.webSearchKey);
  });

  document.querySelectorAll('input[name="analysisType"]').forEach(r =>
    r.addEventListener('change', e => {
      state.analysisType = e.target.value;
      if (state.data.info) views.renderLevels({ ...state.data, analysisType: state.analysisType }, state.lang);
    }));

  /* startAnalysis catches its own analysis errors; this guard covers a throw
     outside that try (e.g. a DOM failure) so it is never a silent no-op. */
  $('analyzeBtn').addEventListener('click', () =>
    startAnalysis().catch(e => { console.error(e); handleFatalError(e); }));
  $('copyBtn').addEventListener('click', copyResults);
  $('downloadBtn').addEventListener('click', downloadPDF);
  $('shareBtn').addEventListener('click', shareResults);
  initRipple();
  views.buildPipeline(state.lang);
}

function toggleSecret(input, button) {
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  button.querySelector('i').className = show ? 'fas fa-eye-slash' : 'fas fa-eye';
  button.setAttribute('aria-label', T[state.lang][show ? 'hideKey' : 'showKey']);
}

function setReportToolsDisabled(disabled) {
  document.querySelectorAll('.report-toolbar .btn').forEach(btn => { btn.disabled = disabled; });
}

function setBusy(busy) {
  const btn = $('analyzeBtn');
  btn.disabled = busy;
  btn.classList.toggle('btn-busy', busy);
  const label = btn.querySelector('span');
  label.textContent = busy ? T[state.lang].analyzing : T[state.lang].analyzeButton;
}

/* ---------- rendering helpers ---------- */

function renderChart() {
  const container = $('liveChartContainer');
  try {
    renderTradingView(container, {
      symbol: state.data.info.tradingViewSymbol,
      theme: state.theme,
      locale: state.lang === 'fa' ? 'fa_IR' : 'en',
      unavailable: state.data.info.tvUnavailable,
      fallbackMessage: T[state.lang].chartNotListed,
    });
    /* An intentionally skipped chart is not a network failure, so chartFailed stays false. */
    state.chartFailed = false;
  } catch (e) {
    state.chartFailed = true;
    renderChartFallback(container, T[state.lang].chartUnavailable);
  }
}

function searchStatusOf(webSearch) {
  if (!webSearch) return null;
  if (webSearch.ok) return 'ok';
  return webSearch.error === 'NO_SEARCH_KEY' ? 'skipped' : 'failed';
}

function rerenderResults() {
  const d = state.data;
  /* Language can be toggled while an analysis is still in flight; renderStats
     dereferences quote.price, so switching mid-run used to throw a TypeError
     and abort the rest of the re-render. */
  if (!d.info || !d.quote) return;
  d.info = cryptoInfo(d.info.id, state.lang);
  views.renderStats({ quote: d.quote, cryptoInfo: d.info, fearGreed: d.fearGreedIndex }, state.lang);
  views.renderRwaChips({ fundamentals: d.fundamentals, marketStatus: d.marketStatus }, state.lang);
  views.setKlineSourceNote(d.klineSource ?? null, d.klineCachedAt ?? null, state.lang);
  views.renderIndicators(d.technicalIndicators, state.lang);
  views.renderTrendTemplate(d.trendTemplate, state.lang);
  views.renderLevels(d, state.lang);
  views.renderVolumeProfile(d.technicalIndicators?.volumeProfile, state.lang);
  views.renderFibonacci(d.technicalIndicators?.fibonacci, d.quote?.price, state.lang);
  views.renderBlockchain(d.blockchain, state.lang, { formatHashRate }, d.onchainSupport);
  views.renderMetrics({ nvtRatio: d.nvtRatio, mayerMultiple: d.mayerMultiple, puellMultiple: d.puellMultiple, onchainSupport: d.onchainSupport }, state.lang, { getMetricClass, getNVTDescription, getMayerDescription, getPuellDescription });
  if (d.news) views.renderNews(d.news, state.lang);
  const searchStatus = searchStatusOf(d.webSearch);
  if (searchStatus) views.renderSearch(d.webSearch.ok ? d.webSearch.items : [], searchStatus, state.lang);
  if (d.report) {
    views.renderReport(d.report, state.lang, modelLabel());
    views.renderRecommendation(d.report, state.lang);
  }
}

function modelLabel() {
  const m = MODELS.find(x => x.id === state.model);
  return m ? m.label : '';
}

/* ---------- pipeline ---------- */

async function startAnalysis() {
  if (state.running) return;
  state.apiKey = $('apiKey').value.trim();
  if (!state.apiKey) {
    toast(T[state.lang].apiKeyLabel + ' — ' + (state.lang === 'fa' ? 'لزومی دارد' : 'required'), 'error');
    $('apiKey').focus();
    return;
  }
  saveApiKey(state.apiKey);

  /* Optional field: when it is empty the search step is skipped outright and
     the run behaves exactly as it did before this feature existed. */
  state.webSearchKey = $('webSearchKey').value.trim();
  saveWebSearchKey(state.webSearchKey);

  state.running = true;
  setBusy(true);
  views.resetPipeline();
  views.showResultsSkeleton();
  revealCards($('results'));

  const info = cryptoInfo(state.crypto, state.lang);
  state.data = { info, analysisType: state.analysisType, renderSnapshot: false };
  state.chartFailed = false;

  // Chart and TradingView are independent — paint immediately.
  renderChart();

  try {
    // STEP 1: live quote + history in parallel
    views.setStep('price', 'active');
    /* Keyless, CORS-open Binance RWA (equity fundamentals + US session state).
       It runs beside the quote so its latency is free, resolves to nulls for
       plain crypto, and can never break the run. */
    const [quote, historical, rwa, rs] = await Promise.all([
      fetchRealTimeData(info, { apiKey: state.webSearchKey || null }),
      fetchHistoricalData(info, { apiKey: state.webSearchKey || null }).catch(e => {
        console.warn('Historical data failed:', e);
        return [];
      }),
      rwaForStock(info),
      /* Rides along so its CoinGecko latency is free. Returns null — without a
         request — for anything outside TOKENIZED_STOCKS. */
      panelRelativeStrength(info),
    ]);
    const filled = await enrichFromCoinGecko(info, quote);
    // Prompt builder and views read quote fields at the top level of cryptoData
    Object.assign(state.data, {
      price: filled.price,
      priceChange24h: filled.priceChange24h ?? 0,
      volume24h: filled.volume24h ?? 0,
      marketCap: filled.marketCap ?? 0,
      // Supply/ATH/rank were never propagated, so the prompt always said "unknown".
      circulatingSupply: filled.circulatingSupply ?? null,
      maxSupply: filled.maxSupply ?? null,
      ath: filled.ath ?? null,
      atl: filled.atl ?? null,
      marketCapRank: filled.marketCapRank ?? null,
      historicalData: historical,
      fundamentals: rwa.fundamentals,
      marketStatus: rwa.marketStatus,
    });
    state.data.quote = filled;
    state.data.historicalData = historical;
    /* Which venue actually served the candles (BUG 1a) — shown in the
       indicators card so a CoinGecko-free run is visible, not inferred. */
    state.data.klineSource = historical[0]?.source ?? null;
    state.data.klineCachedAt = historical[0]?.cachedAt ?? null;
    views.setKlineSourceNote(state.data.klineSource, state.data.klineCachedAt, state.lang);
    views.renderStats({ quote: filled, cryptoInfo: info, fearGreed: null }, state.lang);
    views.renderRwaChips(rwa, state.lang);
    state.data.renderSnapshot = true;
    views.setStep('price', 'done');

    // STEP 2: indicators (local computation, instant once data exists)
    views.setStep('indicators', 'active');
    /* Minervini checklist, computed from the same candles as the indicators and
       anchored on the RWA 52-week band when the feed had one. Null (card hidden)
       for a young asset like ANTX with 13 bars. */
    state.data.trendTemplate = computeTrendTemplate(historical, {
      week52Low: state.data.fundamentals?.week52Low,
      week52High: state.data.fundamentals?.week52High,
      /* Only tokenized stocks ever get a number (relstrength.js gates on
         TOKENIZED_STOCKS), so a cryptocurrency keeps criterion #8 unknown. */
      relativeStrength: rs?.rs ?? null,
      relativeStrengthSample: rs?.sample ?? null,
    });
    views.renderTrendTemplate(state.data.trendTemplate, state.lang);
    if (historical.length >= 2) {
      const calc = computeAllIndicators(historical);
      Object.assign(state.data, calc);
      views.renderIndicators(calc.technicalIndicators, state.lang);
      views.renderLevels(state.data, state.lang);
      views.renderVolumeProfile(calc.technicalIndicators.volumeProfile, state.lang);
      views.renderFibonacci(calc.technicalIndicators.fibonacci, filled.price, state.lang);
    } else {
      ['indicatorsGrid', 'levelsContent', 'volumeProfileContent', 'fibonacciContent']
        .forEach(id => views.cardFallback(id, T[state.lang].noData));
    }
    views.setStep('indicators', 'done');

    // STEP 3+4: blockchain & news/f&G in parallel (non-fatal)
    views.setStep('chain', 'active');
    views.setStep('news', 'active');
    views.setStep('search', 'active');
    const [bcRes, fgRes, newsRes, searchRes, forecastRes] = await Promise.allSettled([
      fetchBlockchainData({ cryptoInfo: info }),
      fetchFearGreedIndex(),
      fetchCryptoNews({ language: state.lang }),
      /* Shares the batch so the ~1.5 s search latency overlaps the other
         services instead of adding to the run. */
      runWebSearch({ apiKey: state.webSearchKey, cryptoInfo: info, lang: state.lang }),
      /* Reader pages take longer than a search query, so the forecast joins the
         same batch: its latency hides behind the other services and a failure
         costs one card, never the report. The RWA 52-week band, if STEP 1 got
         one, replaces the fragile text-scanned range inside the service. */
      runAnalystForecast({ apiKey: state.webSearchKey, cryptoInfo: info, fundamentals: state.data.fundamentals }),
    ]);
    const support = onchainSupportFor(info.symbol);
    state.data.onchainSupport = support;
    /* A grey "Blockchain" step reads as a failed run, so mark it done when the
       asset simply has no free on-chain source; leave it pending only when a
       supported chain actually failed to answer. */
    views.setStep('chain', support.hasChainStats
      ? (bcRes.status === 'fulfilled' && bcRes.value ? 'done' : '')
      : 'done');
    views.setStep('news', newsRes.status === 'fulfilled' && newsRes.value?.length ? 'done' : '');

    /* Metrics are computed even when the chain fetch failed or is unsupported:
       Mayer is price/SMA-200 from the market feed, so gating it on on-chain data
       left TRON, xStocks and every PoS alt with an empty metrics card. */
    state.data.blockchain = bcRes.status === 'fulfilled' ? bcRes.value : null;
    const metrics = calculateAdvancedNetworkMetrics({ cryptoInfo: info, cryptoData: state.data });
    Object.assign(state.data, metrics);
    views.renderBlockchain(state.data.blockchain, state.lang, { formatHashRate }, support);
    views.renderMetrics(metrics, state.lang, { getMetricClass, getNVTDescription, getMayerDescription, getPuellDescription });

    state.data.fearGreedIndex = fgRes.status === 'fulfilled' ? fgRes.value : 50;
    state.data.news = newsRes.status === 'fulfilled' ? newsRes.value : [];
    views.renderStats({ quote: state.data.quote, cryptoInfo: info, fearGreed: state.data.fearGreedIndex }, state.lang);
    views.renderNews(state.data.news, state.lang);

    /* Search is the only step whose absence the user can choose, so a missing
       key gets its own neutral card state and no toast at all. */
    const webSearch = searchRes.status === 'fulfilled' && searchRes.value
      ? searchRes.value
      : { ok: false, error: 'SEARCH_FAILED' };
    state.data.webSearch = webSearch;
    const searchStatus = searchStatusOf(webSearch);
    views.setStep('search', webSearch.ok ? 'done' : '');
    views.renderSearch(webSearch.ok ? webSearch.items : [], searchStatus, state.lang);
    if (searchStatus === 'failed') {
      const dict = T[state.lang];
      const notice = {
        INVALID_SEARCH_KEY: [dict.searchToastInvalidKey, 'error'],
        SEARCH_RATE_LIMIT: [dict.searchToastRateLimit, 'info'],
      }[webSearch.error] || [dict.searchToastFailed, 'info'];
      toast(notice[0], notice[1]);
    }

    /* No toast and no step of its own: the forecast is one more data card, and
       its empty state is already legible inside the card. */
    const forecast = forecastRes.status === 'fulfilled' && forecastRes.value
      ? forecastRes.value
      : { ok: false, error: 'FORECAST_FAILED' };
    state.data.forecast = forecast;
    views.renderForecast(forecast, state.lang);

    // STEP 5: AI report
    views.setStep('ai', 'active');
    const prompt = buildPrompt({
      cryptoInfo: info,
      cryptoData: state.data,
      analysisType: state.analysisType,
      language: state.lang,
      webSearch,
      forecast,
      fundamentals: state.data.fundamentals,
      trendTemplate: state.data.trendTemplate,
      marketStatus: state.data.marketStatus,
    });
    const ctrl = new AbortController();
    /* The exchange is now up to three stitched requests (initial + two automatic
       continuations), so a single 180s budget aborted legitimate resumes. */
    const aiTimer = setTimeout(() => ctrl.abort(), 300000);
    let report;
    /* Copy / PDF / Share over a half-written report would save a fragment, and
       the live text is not the authoritative render anyway. */
    setReportToolsDisabled(true);
    try {
      const { text, truncated, interrupted } = await runAIAnalysis({
        apiKey: state.apiKey,
        model: state.model,
        prompt,
        signal: ctrl.signal,
        onDelta: partial => views.renderReportLive(partial, state.lang, modelLabel()),
      });
      /* An interrupted stream keeps the text the user watched being typed, so it
         gets its own honest notice rather than the length-cap one. */
      const note = interrupted ? T[state.lang].interruptedNote : T[state.lang].truncatedNote;
      report = truncated ? `${text}\n\n---\n\n${note}` : text;
    } finally {
      clearTimeout(aiTimer);
      setReportToolsDisabled(false);
    }
    state.data.report = report;
    views.renderReport(report, state.lang, modelLabel());
    views.renderRecommendation(report, state.lang);
    views.setStep('ai', 'done');

    revealCards($('results'));
    toast(state.lang === 'fa' ? 'تحلیل تکمیل شد' : 'Analysis complete', 'success');
  } catch (err) {
    console.error('Analysis failed:', err);
    handleFatalError(err);
  } finally {
    state.running = false;
    setBusy(false);
  }
}

function handleFatalError(err) {
  let title = T[state.lang].errorTitle;
  let msg = err.message || String(err);
  if (err.code === 'INVALID_KEY') msg = state.lang === 'fa' ? 'کلید API نامعتبر است. آن را از openrouter.ai/settings/keys بررسی کنید.' : 'Invalid API key. Check it at openrouter.ai/settings/keys.';
  else if (err.code === 'NO_CREDITS') msg = state.lang === 'fa' ? 'اعتبار OpenRouter کافی نیست؛ مدل رایگان را امتحان کنید.' : 'Not enough OpenRouter credits — try a free model.';
  else if (err.code === 'RATE_LIMIT') msg = state.lang === 'fa' ? 'محدودیت نرخ درخواست؛ چند دقیقه صبر کنید.' : 'Rate limited — wait a few minutes and retry.';
  else if (err.name === 'AbortError') msg = state.lang === 'fa' ? 'درخواست بیش از حد طول کشید و لغو شد.' : 'Request timed out and was aborted.';
  else if (err.message === 'NETWORK_UNAVAILABLE') msg = state.lang === 'fa' ? 'اتصال اینترنت برقرار نیست؛ ارتباط با OpenRouter ناموفق بود.' : 'Network unavailable — could not reach OpenRouter.';
  else if (msg === 'All price sources failed') {
    msg = (state.lang === 'fa'
      ? 'دریافت قیمت از همه منابع (Binance/CoinGecko/CoinPaprika) ناموفق بود.'
      : 'Price fetch failed across all sources (Binance/CoinGecko/CoinPaprika).');
    if (err.details) msg += ` (${err.details})`;
  }

  views.cardFallback('reportContent', `${title}: ${msg}`);
  /* Only a chart failure may overwrite the chart. Keying this on the absence of
     err.code destroyed a working TradingView embed on any timeout/offline error. */
  if (state.chartFailed) views.cardFallback('liveChartContainer', msg);
  toast(`${title}: ${msg}`, 'error', 6000);
}

/* ---------- actions ---------- */

function copyResults() {
  const text = state.data.report || $('reportContent')?.innerText || '';
  if (!text) { toast(T[state.lang].noData, 'info'); return; }
  navigator.clipboard.writeText(text)
    .then(() => toast(T[state.lang].copied, 'success'))
    .catch(() => toast(state.lang === 'fa' ? 'کپی ناموفق بود' : 'Copy failed', 'error'));
}

/* ---------- PDF export (V5.4 rewrite) ---------- */

/* A canvas taller than iOS Safari's ~16,384px renders blank past that line, and
   Chrome allocates the whole bitmap whether it paints it or not, so the scale is
   derived from the element height to keep every capture inside that budget. */
const PDF_MAX_CANVAS_HEIGHT = 16000;
/* Full A4 (297mm) with 8mm margins on every side; the old 295mm constant made
   the last page sit 2mm off the bottom of every other one. */
const PDF_PAGE_W = 210, PDF_PAGE_H = 297, PDF_MARGIN = 8;
const PDF_JPEG_QUALITY = 0.92;
/* Set while a capture is running: the download button is disabled, but the
   keyboard shortcut / double click would still re-enter the function. */
let pdfBusy = false;

/* html2canvas-pro replaces the stale 1.4.1 build (same window.html2canvas
   global): it parses the modern CSS color functions and backdrop filters the
   old parser silently dropped, so glass panels stop coming out flat black.
   document.fonts.ready first, or the capture races the webfont swap and bakes
   fallback glyphs into the PDF. */
async function captureResultsCanvas(results) {
  if (document.fonts?.ready) { try { await document.fonts.ready; } catch { /* non-fatal */ } }
  const scale = Math.min(2, Math.max(1, PDF_MAX_CANVAS_HEIGHT / Math.max(1, results.scrollHeight)));
  const canvas = await window.html2canvas(results, {
    scale,
    useCORS: true,
    logging: false,
    backgroundColor: state.theme === 'dark' ? '#070b14' : '#f8f9fa',
  });
  if (!canvas || canvas.height < 50 || canvas.width < 50) throw new Error('blank capture');
  return canvas;
}

/* Slices the capture into A4 pages with real margins. Each page draws one
   window of the JPEG instead of the whole image at a huge negative offset, so
   no page ever carries overlapping content, and jsPDF embeds the bitmap once
   for every page that references it (shared `alias`). */
function renderCanvasToPdf(pdf, canvas) {
  const usableW = PDF_PAGE_W - PDF_MARGIN * 2;
  const usableH = PDF_PAGE_H - PDF_MARGIN * 2;
  const imgH = (canvas.height * usableW) / canvas.width;
  const jpeg = canvas.toDataURL('image/jpeg', PDF_JPEG_QUALITY);
  const pages = Math.max(1, Math.ceil(imgH / usableH));
  const label = `${state.data.info?.symbol || 'crypto'} · ${new Date().toISOString().slice(0, 10)}`;
  for (let i = 0; i < pages; i++) {
    if (i > 0) pdf.addPage();
    pdf.saveGraphicsState();
    /* Pass null style so jsPDF emits only the path (`re`), without `S` stroking/ending it before `W`. */
    pdf.rect(PDF_MARGIN, PDF_MARGIN, usableW, usableH, null);
    pdf.clip();
    /* discardPath() consumes the path (`n`) so jsPDF 2.5.1 applies the clip cleanly */
    pdf.discardPath();
    pdf.addImage(jpeg, 'JPEG', PDF_MARGIN, PDF_MARGIN - i * usableH, usableW, imgH, 'analysis-capture');
    pdf.restoreGraphicsState();
    pdf.setFontSize(8);
    pdf.setTextColor(128);
    pdf.text(label, PDF_MARGIN, PDF_PAGE_H - 3);
    pdf.text(`${i + 1} / ${pages}`, PDF_PAGE_W - PDF_MARGIN, PDF_PAGE_H - 3, { align: 'right' });
  }
}

async function downloadPDF() {
  const results = $('results');
  const btn = $('downloadBtn');
  if (pdfBusy) return;
  if (!window.html2canvas || !window.jspdf || results.hidden) { toast(T[state.lang].noData, 'info'); return; }
  pdfBusy = true;
  btn?.setAttribute('disabled', '');
  toast(T[state.lang].pdfPreparing, 'info');
  document.body.classList.add('pdf-mode');
  try {
    const canvas = await captureResultsCanvas(results);
    const pdf = new window.jspdf.jsPDF('p', 'mm', 'a4');
    renderCanvasToPdf(pdf, canvas);
    pdf.save(`${state.data.info?.symbol || 'crypto'}_analysis_${new Date().toISOString().slice(0, 10)}.pdf`);
    toast(T[state.lang].pdfDone, 'success');
  } catch (e) {
    /* The old fallback pasted the raw markdown into jsPDF's default font, which
       cannot shape Persian — broken glyphs on every RTL line. The browser's own
       print pipeline shapes every script correctly and already has a full print
       stylesheet (media print rules), so "Save as PDF" there is the fallback. */
    console.warn('Canvas PDF failed, falling back to the print dialog:', e);
    toast(T[state.lang].pdfFallback, 'info', 6000);
    window.print();
  } finally {
    document.body.classList.remove('pdf-mode');
    btn?.removeAttribute('disabled');
    pdfBusy = false;
  }
}

async function shareResults() {
  const text = state.data.report || '';
  if (navigator.share) {
    try { await navigator.share({ title: T[state.lang].title, text, url: location.href }); } catch { /* cancelled */ }
  } else {
    await navigator.clipboard.writeText(`${text}\n${location.href}`).catch(() => {});
    toast(state.lang === 'fa' ? 'لینک و نتیجه کپی شد' : (T[state.lang].shareUnsupported), 'info');
  }
}

/* ---------- boot ---------- */

document.addEventListener('DOMContentLoaded', () => {
  initChrome();
  buildCombos();
  document.querySelectorAll('.sidebar .card').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.setProperty('--i', i);
  });
  revealCards(document);
});
