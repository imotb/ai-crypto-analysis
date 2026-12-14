/* Crypto & AI-model catalog. Icon paths use forward slashes (fixes GitHub Pages breakage). */

export const MODELS = [
  { id: 'openrouter/free', label: 'Free Models Router (Free)', icon: 'icons/ai/router.png', paid: false },
  { id: 'nvidia/nemotron-3-ultra-550b-a55b:free', label: 'Nemotron3 Ultra (Free)', icon: 'icons/ai/nvidia.png', paid: false },
  { id: 'nvidia/nemotron-3.5-super-vl:free', label: 'Nemotron3.5 Super VL (free)', icon: 'icons/ai/nvidia.png', paid: false },
  { id: 'nvidia/nemotron-3.5-lightning:free', label: 'Nemotron3.5 Lightning (Free)', icon: 'icons/ai/nvidia.png', paid: false },
  { id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free', label: 'Nemotron3 Nano Omni (free)', icon: 'icons/ai/nvidia.png', paid: false },
  { id: 'google/gemma-4-26b-a4b-it:free', label: 'Gemma4 26B A4B (Free)', icon: 'icons/ai/gemini.png', paid: false },
  { id: 'google/gemma-4-31b-it:free', label: 'Gemma4 31B (Free)', icon: 'icons/ai/gemini.png', paid: false },
  { id: 'meta/muse-ember-1.1:free', label: 'Muse Ember 1.1 (free)', icon: 'icons/ai/meta.png', paid: false },
  { id: 'liquid/lfm-3-1.7b:free', label: 'LFM3-1.7B (free)', icon: 'icons/ai/Liquid.png', paid: false },
  { id: 'recursive/flint-v1.1:free', label: 'Flint 1.1 (Free)', icon: 'icons/ai/Recursive.png', paid: false },
  { id: 'baidu/ernie-5.5-flash-preview:free', label: 'ERNIE-5.5-Flash-Preview (free)', icon: 'icons/ai/Baidu.png', paid: false },
  { id: 'openrouter/auto', label: 'Auto Router', icon: 'icons/ai/router.png', paid: true },
  { id: '~deepseek/deepseek-pro-latest', label: 'DeepSeek Pro Latest', icon: 'icons/ai/deepseek.png', paid: true },
  { id: '~deepseek/deepseek-flash-latest', label: 'DeepSeek Flash Latest', icon: 'icons/ai/deepseek.png', paid: true },
  { id: '~openai/gpt-astra-latest', label: 'GPT Astra Latest', icon: 'icons/ai/openai.png', paid: true },
  { id: '~openai/gpt-sol-latest', label: 'GPT Sol Latest', icon: 'icons/ai/openai.png', paid: true },
  { id: '~openai/gpt-luna-latest', label: 'GPT Luna Latest', icon: 'icons/ai/openai.png', paid: true },
  { id: 'openai/gpt-oss-120b', label: 'GPT OSS 120b', icon: 'icons/ai/openai.png', paid: true },
  { id: '~anthropic/claude-opus-latest', label: 'Claude Opus Latest', icon: 'icons/ai/claude.png', paid: true },
  { id: '~anthropic/claude-fable-latest', label: 'Claude Fable Latest', icon: 'icons/ai/claude.png', paid: true },
  { id: '~anthropic/claude-sonnet-latest', label: 'Claude Sonnet Latest', icon: 'icons/ai/claude.png', paid: true },
  { id: '~anthropic/claude-haiku-latest', label: 'Claude Haiku Latest', icon: 'icons/ai/claude.png', paid: true },
  { id: '~z-ai/glm-latest', label: 'GLM Latest', icon: 'icons/ai/zai.png', paid: true },
  { id: '~z-ai/glm-flash-latest', label: 'GLM Flash Latest', icon: 'icons/ai/zai.png', paid: true },
  { id: '~google/gemini-carbon-latest', label: 'Gemini Carbon Latest', icon: 'icons/ai/gemini.png', paid: true },
  { id: '~google/gemini-neon-latest', label: 'Gemini Neon Latest', icon: 'icons/ai/gemini.png', paid: true },
  { id: '~google/gemini-hydrogen-latest', label: 'Gemini Hydrogen Latest', icon: 'icons/ai/gemini.png', paid: true },
  { id: '~google/gemini-flash-latest', label: 'Gemini Flash Latest', icon: 'icons/ai/gemini.png', paid: true },
  { id: '~moonshotai/kimi-latest', label: 'Kimi Latest', icon: 'icons/ai/MoonshotAI.png', paid: true },
  { id: '~x-ai/grok-latest', label: 'Grok Latest', icon: 'icons/ai/grok.png', paid: true },
  { id: 'mistralai/mistral-large-4-0', label: 'Mistral Large 4', icon: 'icons/ai/mistral.png', paid: true },
  { id: '~unbiased/pareto-latest', label: 'Pareto Latest', icon: 'icons/ai/Pareto.png', paid: true },
  { id: 'minimax/minimax-m4', label: 'MiniMax M4', icon: 'icons/ai/minimax.png', paid: true },
  { id: 'qwen/qwen4-max', label: 'Qwen4 Max', icon: 'icons/ai/qwen.png', paid: true },
  { id: 'qwen/qwen4-35b-a3b', label: 'Qwen4 35B A3B', icon: 'icons/ai/qwen.png', paid: true },
  { id: 'qwen/qwen3.8-flash', label: 'Qwen3.8 Flash', icon: 'icons/ai/qwen.png', paid: true },
];

// c = slug(select value), t = ticker, i = icon file under icons/crypto/,
// en/fa = display names, cg = coingeckoId, cp = coinpaprikaId, tv = TradingView symbol
export const CRYPTOS = [
  { c: 'bitcoin', t: 'BTC', i: 'bitcoin', en: 'Bitcoin', fa: 'بیت کوین', cg: 'bitcoin', cp: 'btc-bitcoin', tv: 'BINANCE:BTCUSDT' },
  { c: 'ethereum', t: 'ETH', i: 'ethereum', en: 'Ethereum', fa: 'اتریوم', cg: 'ethereum', cp: 'eth-ethereum', tv: 'BINANCE:ETHUSDT' },
  { c: 'binancecoin', t: 'BNB', i: 'bnb', en: 'Binance Coin', fa: 'بایننس کوین', cg: 'binancecoin', cp: 'bnb-bnb', tv: 'BINANCE:BNBUSDT' },
  { c: 'ripple', t: 'XRP', i: 'ripple', en: 'Ripple', fa: 'ریپل', cg: 'ripple', cp: 'xrp-xrp', tv: 'BINANCE:XRPUSDT' },
  { c: 'solana', t: 'SOL', i: 'solana', en: 'Solana', fa: 'سولانا', cg: 'solana', cp: 'sol-solana', tv: 'BINANCE:SOLUSDT' },
  { c: 'cardano', t: 'ADA', i: 'cardano', en: 'Cardano', fa: 'کاردانو', cg: 'cardano', cp: 'ada-cardano', tv: 'BINANCE:ADAUSDT' },
  { c: 'dogecoin', t: 'DOGE', i: 'dogecoin', en: 'Dogecoin', fa: 'دوج کوین', cg: 'dogecoin', cp: 'doge-dogecoin', tv: 'BINANCE:DOGEUSDT' },
  { c: 'tron', t: 'TRX', i: 'tron', en: 'TRON', fa: 'ترون', cg: 'tron', cp: 'trx-tron', tv: 'BINANCE:TRXUSDT' },
  /* V5.7: the long-standing `ton-toncoin` id answers 404 on CoinPaprika (verified
     2026-12-14), so it is dropped rather than kept as a doomed fallback — this row
     still prices from Kraken, then CoinGecko. */
  { c: 'toncoin', t: 'TON', i: 'toncoin', en: 'Toncoin', fa: 'تون کوین', cg: 'the-open-network', cp: null, tv: 'KRAKEN:TONUSDT' },
  { c: 'polkadot', t: 'DOT', i: 'polkadot', en: 'Polkadot', fa: 'پولکادات', cg: 'polkadot', cp: 'dot-polkadot', tv: 'BINANCE:DOTUSDT' },
  { c: 'avalanche-2', t: 'AVAX', i: 'avalanche', en: 'Avalanche', fa: 'آوالانچ', cg: 'avalanche-2', cp: 'avax-avalanche', tv: 'BINANCE:AVAXUSDT' },
  { c: 'polygon', t: 'POL', i: 'polygon', en: 'Polygon', fa: 'پالیگان', cg: 'matic-network', cp: 'matic-polygon', tv: 'BINANCE:POLUSDT' },
  { c: 'shiba-inu', t: 'SHIB', i: 'shiba-inu', en: 'Shiba Inu', fa: 'شیبا اینو', cg: 'shiba-inu', cp: 'shib-shiba-inu', tv: 'BINANCE:SHIBUSDT' },
  { c: 'chainlink', t: 'LINK', i: 'chainlink', en: 'Chainlink', fa: 'چین لینک', cg: 'chainlink', cp: 'link-chainlink', tv: 'BINANCE:LINKUSDT' },
  { c: 'litecoin', t: 'LTC', i: 'litecoin', en: 'Litecoin', fa: 'لایت کوین', cg: 'litecoin', cp: 'ltc-litecoin', tv: 'BINANCE:LTCUSDT' },
  { c: 'uniswap', t: 'UNI', i: 'uniswap', en: 'Uniswap', fa: 'یونی‌سواپ', cg: 'uniswap', cp: 'uni-uniswap', tv: 'BINANCE:UNIUSDT' },
  { c: 'bitcoin-cash', t: 'BCH', i: 'bitcoin-cash', en: 'Bitcoin Cash', fa: 'بیت کوین کش', cg: 'bitcoin-cash', cp: 'bch-bitcoin-cash', tv: 'BINANCE:BCHUSDT' },
  { c: 'stellar', t: 'XLM', i: 'stellar', en: 'Stellar', fa: 'استلار', cg: 'stellar', cp: 'xlm-stellar', tv: 'BINANCE:XLMUSDT' },
  { c: 'near', t: 'NEAR', i: 'near', en: 'NEAR Protocol', fa: 'نیر پروتکل', cg: 'near', cp: 'near-near-protocol', tv: 'BINANCE:NEARUSDT' },
  { c: 'monero', t: 'XMR', i: 'monero', en: 'Monero', fa: 'مونرو', cg: 'monero', cp: 'xmr-monero', tv: 'KUCOIN:XMRUSDT' },
  { c: 'ethereum-classic', t: 'ETC', i: 'ethereum-classic', en: 'Ethereum Classic', fa: 'اتریوم کلاسیک', cg: 'ethereum-classic', cp: 'etc-ethereum-classic', tv: 'BINANCE:ETCUSDT' },
  { c: 'cosmos-hub', t: 'ATOM', i: 'cosmos', en: 'Cosmos', fa: 'کازماس', cg: 'cosmos', cp: 'atom-cosmos', tv: 'BINANCE:ATOMUSDT' },
  { c: 'render-token', t: 'RENDER', i: 'render-token', en: 'Render', fa: 'رندر توکن', cg: 'render-token', cp: 'render-render', tv: 'BINANCE:RENDERUSDT' },
  { c: 'stacks', t: 'STX', i: 'stacks', en: 'Stacks', fa: 'استکس', cg: 'blockstack', cp: 'stx-stacks', tv: 'BINANCE:STXUSDT' },
  { c: 'injective-protocol', t: 'INJ', i: 'injective-protocol', en: 'Injective', fa: 'اینجکتیو', cg: 'injective-protocol', cp: 'inj-injective-protocol', tv: 'BINANCE:INJUSDT' },
  { c: 'vechain', t: 'VET', i: 'vechain', en: 'VeChain', fa: 'وی چین', cg: 'vechain', cp: 'vet-vechain', tv: 'BINANCE:VETUSDT' },
  { c: 'the-sandbox', t: 'SAND', i: 'sandbox', en: 'The Sandbox', fa: 'سندباکس', cg: 'the-sandbox', cp: 'sand-the-sandbox', tv: 'BINANCE:SANDUSDT' },
  { c: 'pax-gold', t: 'PAXG', i: 'pax-gold', en: 'PAX Gold', fa: 'پکس گلد', cg: 'pax-gold', cp: 'paxg-pax-gold', tv: 'BINANCE:PAXGUSDT' },
  { c: 'tezos', t: 'XTZ', i: 'tezos', en: 'Tezos', fa: 'تزوس', cg: 'tezos', cp: 'xtz-tezos', tv: 'BINANCE:XTZUSDT' },
  { c: 'chiliz', t: 'CHZ', i: 'chiliz', en: 'Chiliz', fa: 'چیلیز', cg: 'chiliz', cp: 'chz-chiliz', tv: 'BINANCE:CHZUSDT' },
  { c: 'kucoin-shares', t: 'KCS', i: 'kucoin-token', en: 'KuCoin', fa: 'کوکوین توکن', cg: 'kucoin-shares', cp: 'kcs-kucoin-token', tv: 'KUCOIN:KCSUSDT' },
  { c: 'floki', t: 'FLOKI', i: 'floki', en: 'FLOKI', fa: 'فلوکی', cg: 'floki', cp: 'floki-floki-inu', tv: 'BINANCE:FLOKIUSDT' },
  { c: 'trust-wallet-token', t: 'TWT', i: 'trust-wallet-token', en: 'Trust Wallet Token', fa: 'تراست ولت توکن', cg: 'trust-wallet-token', cp: 'twt-trust-wallet-token', tv: 'BINANCE:TWTUSDT' },
  { c: 'sui', t: 'SUI', i: 'sui', en: 'Sui', fa: 'سویی', cg: 'sui', cp: 'sui-sui', tv: 'BINANCE:SUIUSDT' },
  { c: 'pepe', t: 'PEPE', i: 'pepe', en: 'Pepe', fa: 'پپه', cg: 'pepe', cp: 'pepe-pepe', tv: 'BINANCE:PEPEUSDT' },
  { c: 'baby-doge-coin', t: 'BABYDOGE', i: 'baby-doge-coin', en: 'BabyDoge Coin', fa: 'بیبی دوج', cg: 'baby-doge-coin', cp: 'babydoge-baby-doge-coin', tv: 'OKX:BABYDOGEUSDT' },
  { c: 'zcash', t: 'ZEC', i: 'zcash', en: 'Zcash', fa: 'زی کش', cg: 'zcash', cp: 'zec-zcash', tv: 'BINANCE:ZECUSDT' },
  { c: 'leo-token', t: 'LEO', i: 'leo-token', en: 'LEO Token', fa: 'لئو توکن', cg: 'leo-token', cp: 'leo-leo-token', tv: 'OKX:LEOUSDT' },
  { c: 'celestia', t: 'TIA', i: 'celestia', en: 'Celestia', fa: 'سلستیا', cg: 'celestia', cp: 'tia-celestia', tv: 'OKX:TIAUSDT' },
  { c: 'sonic', t: 'S', i: 'sonic', en: 'Sonic', fa: 'سونیک', cg: 'sonic-3', cp: 's-sonic', tv: 'BINANCE:SUSDT' },
  { c: 'dogs', t: 'DOGS', i: 'dogs', en: 'Dogs', fa: 'داگز', cg: 'dogs-2', cp: 'dogs-dogs', tv: 'BINANCE:DOGSUSDT' },
  { c: 'hyperliquid', t: 'HYPE', i: 'hyperliquid', en: 'Hyperliquid', fa: 'هایپر لیکویید', cg: 'hyperliquid', cp: 'hype-hyperliquid', tv: 'KUCOIN:HYPEUSDT' },
  { c: 'electroneum', t: 'ETN', i: 'electroneum', en: 'Electroneum', fa: 'الکترونیوم', cg: 'electroneum', cp: 'etn-electroneum', tv: 'KUCOIN:ETNUSDT' },
  { c: 'wanchain', t: 'WAN', i: 'wanchain', en: 'Wanchain', fa: 'ون چین', cg: 'wanchain', cp: 'wan-wanchain', tv: 'KUCOIN:WANUSDT' },
  { c: 'pump-fun', t: 'PUMP', i: 'pump-fun', en: 'Pump.fun', fa: 'پامپ فان', cg: 'pump-fun', cp: 'pump-pumpfun', tv: 'BYBIT:PUMPUSDT' },
  { c: 'kusama', t: 'KSM', i: 'kusama', en: 'Kusama', fa: 'کوزاما', cg: 'kusama', cp: 'ksm-kusama', tv: 'OKX:KSMUSDT' },
  { c: 'aave', t: 'AAVE', i: 'aave', en: 'Aave', fa: 'آوه', cg: 'aave', cp: 'aave-new', tv: 'BINANCE:AAVEUSDT' },
  { c: 'aptos', t: 'APT', i: 'aptos', en: 'Aptos', fa: 'آپتوس', cg: 'aptos', cp: 'apt-aptos', tv: 'OKX:APTUSDT' },
  /* V5.7: `apxp-apex-protocol` answers 404 (verified 2026-12-14) — ApeX is no
     longer carried under that id, so `cp` is null instead of a dead fallback. */
  { c: 'apex-token-2', t: 'APEX', i: 'apex-protocol', en: 'ApeX Protocol', fa: 'اپکس پروتکل', cg: 'apex-token-2', cp: null, tv: 'BYBIT:APEXUSDT' },
  { c: 'okb', t: 'OKB', i: 'okb', en: 'OKB', fa: 'او کی بی', cg: 'okb', cp: 'okb-okb', tv: 'OKX:OKBUSDT' },
  { c: 'notcoin', t: 'NOT', i: 'notcoin', en: 'Notcoin', fa: 'نات کوین', cg: 'notcoin', cp: 'not-notcoin', tv: 'OKX:NOTUSDT' },
  { c: 'optimism', t: 'OP', i: 'optimism', en: 'Optimism', fa: 'اپتیمیزم', cg: 'optimism', cp: 'op-optimism', tv: 'OKX:OPUSDT' },
  { c: 'decentraland', t: 'MANA', i: 'decentraland', en: 'Decentraland', fa: 'دیسنترالند', cg: 'decentraland', cp: 'mana-decentraland', tv: 'BINANCE:MANAUSDT' },
  { c: 'internet-computer', t: 'ICP', i: 'internet-computer', en: 'Internet Computer', fa: 'اینترنت کامپیوتر', cg: 'internet-computer', cp: 'icp-internet-computer', tv: 'BINANCE:ICPUSDT' },
  { c: 'curve-dao-token', t: 'CRV', i: 'curve-dao-token', en: 'Curve DAO', fa: 'کرو دائو', cg: 'curve-dao-token', cp: 'crv-curve-dao-token', tv: 'OKX:CRVUSDT' },
  { c: 'zora', t: 'ZORA', i: 'zora', en: 'Zora', fa: 'زورا', cg: 'zora', cp: 'zora-zora', tv: 'KUCOIN:ZORAUSDT' },
  { c: 'ondo-finance', t: 'ONDO', i: 'ondo-finance', en: 'Ondo', fa: 'اوندو', cg: 'ondo-finance', cp: 'ondo-ondo', tv: 'KUCOIN:ONDOUSDT' },
  { c: 'aster-2', t: 'ASTER', i: 'aster-2', en: 'Aster', fa: 'آستار', cg: 'aster-2', cp: 'aster-aster', tv: 'MEXC:ASTERUSDT' },
  { c: 'arbitrum', t: 'ARB', i: 'arbitrum', en: 'Arbitrum', fa: 'آربیتروم', cg: 'arbitrum', cp: 'arb-arbitrum', tv: 'KUCOIN:ARBUSDT' },
  { c: 'pancakeswap-token', t: 'CAKE', i: 'pancakeswap-token', en: 'PancakeSwap', fa: 'پنکیک سواپ', cg: 'pancakeswap-token', cp: 'cake-pancakeswap', tv: 'CRYPTO:CAKEUSD' },
  { c: 'bittensor', t: 'TAO', i: 'bittensor', en: 'Bittensor', fa: 'بیتنسور', cg: 'bittensor', cp: 'tao-bittensor', tv: 'MEXC:TAOUSDT' },
  /* V5.7: `ip-story` still answers 200 but for a DIFFERENT coin — Paprika reports
     symbol DATA at $0.0606, not Story's IP (verified 2026-12-14).
     `ip-story-protocol` and `story-2` both answer 404, so no id here resolves to
     IP and `cp` is null: a wrong-coin fallback is worse than none, because it
     would silently price the panel with someone else's ticker. */
  { c: 'story-2', t: 'IP', i: 'story-2', en: 'Story', fa: 'استوری', cg: 'story-2', cp: null, tv: 'KRAKEN:IPUSD' },
  { c: 'binance-staked-sol', t: 'BNSOL', i: 'binance-staked-sol', en: 'Binance Staked SOL', fa: 'بایننس استیکد سول', cg: 'binance-staked-sol', cp: 'bnsol-binance-staked-sol', tv: 'BINANCE:BNSOLUSDT' },
  { c: 'sky', t: 'SKY', i: 'sky', en: 'Sky', fa: 'اسکای', cg: 'sky', cp: 'sky-sky', tv: 'OKX:SKYUSDT' },
  { c: 'official-trump', t: 'TRUMP', i: 'official-trump', en: 'Official Trump', fa: 'آفیشال ترامپ', cg: 'official-trump', cp: 'trump-official-trump', tv: 'MEXC:TRUMPUSDT' },
  { c: 'sushi', t: 'SUSHI', i: 'sushi', en: 'Sushi', fa: 'سوشی', cg: 'sushi', cp: 'sushi-sushi', tv: 'BINANCE:SUSHIUSDT' },
  { c: 'harmony', t: 'ONE', i: 'harmony', en: 'Harmony', fa: 'هارمونی', cg: 'harmony', cp: 'one-harmony', tv: 'BINANCE:ONEUSDT' },
  { c: 'bonk', t: 'BONK', i: 'bonk', en: 'Bonk', fa: 'بونک', cg: 'bonk', cp: 'bonk-bonk', tv: 'BINANCE:BONKUSDT' },
  { c: 'neo', t: 'NEO', i: 'neo', en: 'NEO', fa: 'نئو', cg: 'neo', cp: 'neo-neo', tv: 'BINANCE:NEOUSDT' },
  { c: 'plasma', t: 'XPL', i: 'plasma', en: 'Plasma', fa: 'پلاسما', cg: 'plasma', cp: 'xpl-plasma', tv: 'MEXC:XPLUSDT' },
  { c: 'pudgy-penguins', t: 'PENGU', i: 'pudgy-penguins', en: 'Pudgy Penguins', fa: 'پاجی پنگوئن', cg: 'pudgy-penguins', cp: 'pengu-pudgy-penguins', tv: 'MEXC:PENGUUSDT' },
  { c: 'jasmycoin', t: 'JASMY', i: 'jasmycoin', en: 'JasmyCoin', fa: 'جسمی کوین', cg: 'jasmycoin', cp: 'jasmy-jasmycoin', tv: 'BINANCE:JASMYUSDT' },
  { c: 'cheems-token', t: 'CHEEMS', i: 'cheems-token', en: 'Cheems Token', fa: 'چیمز', cg: 'cheems-token', cp: 'cheems-cheems-cheemspet', tv: 'MEXC:CHEEMSUSDT' },
  { c: 'linea', t: 'LINEA', i: 'linea', en: 'Linea', fa: 'لینیا', cg: 'linea', cp: 'linea-linea', tv: 'BINANCE:LINEAUSDT' },
  { c: 'mitosis', t: 'MITO', i: 'mitosis', en: 'Mitosis', fa: 'میتوسیس', cg: 'mitosis', cp: 'mito-mitosis', tv: 'BINANCE:MITOUSDT' },
  { c: 'pyth-network', t: 'PYTH', i: 'pyth-network', en: 'Pyth Network', fa: 'پایت نتورک', cg: 'pyth-network', cp: 'pyth-pyth-network', tv: 'BINANCE:PYTHUSDT' },
  { c: 'starknet', t: 'STRK', i: 'starknet', en: 'Starknet', fa: 'استارک نت', cg: 'starknet', cp: 'strk-starknet', tv: 'BINANCE:STRKUSDT' },
  { c: 'avantis', t: 'AVNT', i: 'avantis', en: 'Avantis', fa: 'آوانتیس', cg: 'avantis', cp: 'avantis', tv: 'OKX:AVNTUSDT' },
  { c: 'smooth-love-potion', t: 'SLP', i: 'smooth-love-potion', en: 'Smooth Love Potion', fa: 'اسموت لاو پوشن', cg: 'smooth-love-potion', cp: 'slp-smooth-love-potion', tv: 'OKX:SLPUSDT' },
  /* Rows flagged tvUnavailable (fasttoken, x-empire) have no TradingView listing
     at all — probed 38 exchange mics × USDT/USD/USDC plus name variants. Loading
     the widget would only show TradingView's own "symbol doesn't exist" error, so
     the UI renders its clean chart-unavailable panel instead. Price/history,
     indicators and the AI report still work normally for these assets. */
  /* V5.7: `ftn-fasttoken` answers 404 (verified 2026-12-14); `cp` is null so the
     fallback chain stops pretending a Paprika listing exists. */
  { c: 'fasttoken', t: 'FTN', i: 'fasttoken', en: 'Fasttoken', fa: 'فست توکن', cg: 'fasttoken', cp: null, tv: 'MEXC:FTNUSDT', tvUnavailable: true },
  { c: 'dash', t: 'DASH', i: 'dash', en: 'Dash', fa: 'دش', cg: 'dash', cp: 'dash-dash', tv: 'BINANCE:DASHUSDT' },
  { c: 'reserve-rights-token', t: 'RSR', i: 'reserve-rights-token', en: 'Reserve Rights', fa: 'ریورس رایت', cg: 'reserve-rights-token', cp: 'rsr-reserve-rights', tv: 'KUCOIN:RSRUSDT' },
  { c: 'digibyte', t: 'DGB', i: 'digibyte', en: 'DigiByte', fa: 'دیجی بایت', cg: 'digibyte', cp: 'dgb-digibyte', tv: 'KUCOIN:DGBUSDT' },
  { c: 'audius', t: 'AUDIO', i: 'audius', en: 'Audius', fa: 'آدیوس', cg: 'audius', cp: 'audio-audius', tv: 'BINANCE:AUDIOUSDT' },
  /* V5.7: `x-x-empire` answers 404 (verified 2026-12-14) — no Paprika listing, so
     the third price source is skipped for this row entirely. */
  { c: 'x-empire', t: 'X', i: 'x-empire', en: 'X Empire', fa: 'ایکس امپایر', cg: 'x-empire', cp: null, tv: 'KUCOIN:XUSDT', tvUnavailable: true },
  { c: 'kava', t: 'KAVA', i: 'kava', en: 'Kava', fa: 'کاوا', cg: 'kava', cp: 'kava-kava', tv: 'BINANCE:KAVAUSDT' },
  { c: 'stepn', t: 'GMT', i: 'stepn', en: 'Stepn', fa: 'استپن', cg: 'stepn', cp: 'gmt-gmt', tv: 'OKX:GMTUSDT' },
  { c: 'dogwifcoin', t: 'WIF', i: 'dogwifcoin', en: 'dogwifhat', fa: 'داگ ویف هت', cg: 'dogwifhat', cp: 'wif-dogwifhat', tv: 'OKX:WIFUSDT' },
  { c: 'sei-network', t: 'SEI', i: 'sei-network', en: 'Sei', fa: 'سی نتورک', cg: 'sei-network', cp: 'sei-sei', tv: 'BINANCE:SEIUSDT' },
  { c: 'syrup', t: 'SYRUP', i: 'syrup', en: 'Syrup', fa: 'سیراپ', cg: 'syrup', cp: 'syrup-syrup-token', tv: 'BINANCE:SYRUPUSDT' },
  { c: 'altlayer', t: 'ALT', i: 'altlayer', en: 'AltLayer', fa: 'آلت لیر', cg: 'altlayer', cp: 'alt-altlayer', tv: 'BINANCE:ALTUSDT' },
  { c: 'mantle', t: 'MNT', i: 'mantle', en: 'Mantle', fa: 'منتل', cg: 'mantle', cp: 'mnt-mantle', tv: 'BYBIT:MNTUSDT' },
  { c: 'kaspa', t: 'KAS', i: 'kaspa', en: 'Kaspa', fa: 'کسپا', cg: 'kaspa', cp: 'kas-kaspa', tv: 'MEXC:KASUSDT' },
  { c: 'flare-networks', t: 'FLR', i: 'flare-networks', en: 'Flare', fa: 'فلر', cg: 'flare-networks', cp: 'flr-flare-network', tv: 'OKX:FLRUSDT' },
  { c: 'gatechain-token', t: 'GT', i: 'gatechain-token', en: 'Gate', fa: 'گیت توکن', cg: 'gatechain-token', cp: 'gt-gatetoken', tv: 'GATE:GTUSDT' },
  { c: 'sun-token', t: 'SUN', i: 'sun-token', en: 'Sun Token', fa: 'سان توکن', cg: 'sun-token', cp: 'sun-sun', tv: 'BINANCE:SUNUSDT' },
  { c: 'gas', t: 'GAS', i: 'gas', en: 'Gas', fa: 'گس', cg: 'gas', cp: 'gas-gas', tv: 'OKX:GASUSDT' },
  { c: 'helium', t: 'HNT', i: 'helium', en: 'Helium', fa: 'هلیوم', cg: 'helium', cp: 'hnt-helium', tv: 'POLONIEX:HNTUSDT' },
  { c: 'coredaoorg', t: 'CORE', i: 'coredaoorg', en: 'Core', fa: 'کور', cg: 'coredaoorg', cp: 'core-core-dao', tv: 'OKX:COREUSDT' },
  { c: 'mocaverse', t: 'MOCA', i: 'mocaverse', en: 'Moca Network', fa: 'موکا', cg: 'mocaverse', cp: 'moca-moca', tv: 'KUCOIN:MOCAUSDT' },
  { c: 'alphabet-xstock', t: 'GOOGLX', i: 'alphabet-xstock', en: 'Alphabet xStock', fa: 'گوگل استاک', cg: 'alphabet-xstock', cp: 'googlx-alphabet-tokenized-stock-xstock', tv: 'BYBIT:GOOGLXUSDT' },
  { c: 'nvidia-xstock', t: 'NVDAX', i: 'nvidia-xstock', en: 'NVIDIA xStock', fa: 'انویدیا استاک', cg: 'nvidia-xstock', cp: 'nvdax-nvidia-tokenized-stock-xstock', tv: 'CRYPTO:NVDAXUSD' },
  { c: 'apple-xstock', t: 'AAPLX', i: 'apple-xstock', en: 'Apple xStock', fa: 'اپل استاک', cg: 'apple-xstock', cp: 'aaplx-apple-tokenized-stock-xstock', tv: 'MEXC:AAPLXUSDT' },
  { c: 'tesla-xstock', t: 'TSLAX', i: 'tesla-xstock', en: 'Tesla xStock', fa: 'تسلا استاک', cg: 'tesla-xstock', cp: 'tslax-tesla-tokenized-stock-xstock', tv: 'MEXC:TSLAXUSDT' },
  { c: 'circle-xstock', t: 'CRCLX', i: 'circle-xstock', en: 'Circle xStock', fa: 'سیرکل استاک', cg: 'circle-xstock', cp: 'crclx-circle-tokenized-stock-xstock', tv: 'BYBIT:CRCLXUSDT' },
  { c: 'microstrategy-xstock', t: 'MSTRX', i: 'microstrategy-xstock', en: 'MicroStrategy xStock', fa: 'میکرواستراتژی استاک', cg: 'microstrategy-xstock', cp: 'mstrx-microstrategy-tokenized-stock-xstock', tv: 'GATE:MSTRXUSDT' },
  { c: 'sp500-xstock', t: 'SPYX', i: 'sp500-xstock', en: 'SP500 xStock', fa: 'اس پی 500 استاک', cg: 'sp500-xstock', cp: 'spyx-sp500-tokenized-stock-xstock', tv: 'GATE:SPYXUSDT' },
  { c: 'meta-xstock', t: 'METAX', i: 'meta-xstock', en: 'Meta xStock', fa: 'متا استاک', cg: 'meta-xstock', cp: 'metax-meta-tokenized-stock-xstock', tv: 'GATE:METAXUSDT' },
  { c: 'cisco-xstock', t: 'CSCOX', i: 'cisco-xstock', en: 'Cisco xStock', fa: 'سیسکو استاک', cg: 'cisco-xstock', cp: 'cscox-cisco-tokenized-stock-xstock', tv: 'GATE:CSCOXUSDT' },
  { c: 'broadcom-xstock', t: 'AVGOX', i: 'broadcom-xstock', en: 'Broadcom xStock', fa: 'برادکام استاک', cg: 'broadcom-xstock', cp: 'avgox-broadcom-tokenized-stock-xstock', tv: 'GATE:AVGOXUSDT' },
  { c: 'crowdstrike-xstock', t: 'CRWDX', i: 'crowdstrike-xstock', en: 'CrowdStrike xStock', fa: 'کراوداسترایک استاک', cg: 'crowdstrike-xstock', cp: 'crwdx-crowdstrike-tokenized-stock-xstock', tv: 'GATE:CRWDXUSDT' },
  { c: 'amazon-xstock', t: 'AMZNX', i: 'amazon-xstock', en: 'Amazon xStock', fa: 'آمازون استاک', cg: 'amazon-xstock', cp: 'amznx-amazon-tokenized-stock-xstock', tv: 'GATE:AMZNXUSDT' },
  /* Tokenized Take-Two — issued by Backpack Securities, NOT a Backed xStock:
     Backed's TTWOx (take-two-interactive-software-xstock) is a dead CoinGecko
     listing (empty simple/price, 0 market_chart points) with no exchange pair,
     so it would fail all three price sources. No crypto venue lists a TTWO pair
     on TradingView, so the chart falls back to the NASDAQ underlying.
     V5.7: Paprika has no tokenised-TTWO row under the Backpack issuer
     (`take-two-interactive-software-backpack-securities` answers 404), but it lists
     the same underlying from Coinbase, so `cp` points there.
     V5.7.1: the id first chosen —
     `ttwoc-take-two-interactive-software-coinbase-tokenized-stock` — answers 404
     {"error":"id not found"} (verified 2026-12-14 from two separate networks). The
     live one is `ttwoc-take-two-interactive-software-inc-tokenized-stock-coinbase`:
     200, symbol TTWOC, $223.29 against the same token's $223.08 on CoinGecko
     (+0.09%) and $222.82 for the NASDAQ underlying on Yahoo (+0.21%).
     WARNING for the next editor: Paprika's tokenised-stock ids are NOT uniform —
     Alphabet's Coinbase row is `googlc-alphabet-coinbase-tokenized-stock` (issuer tag
     last) while Take-Two's carries "inc" and ends `-tokenized-stock-coinbase`. Never
     pattern-guess one: resolve with GET /v1/search/?q=<query>&c=currencies, then
     confirm with GET /v1/tickers/<id>. 402 = quota, not absence; only 404 kills an id. */
  { c: 'take-two-interactive-software-backpack-securities', t: 'TTWO', i: 'TTWO', en: 'Take-Two Interactive (Tokenized)', fa: 'تیک-تو اینتراکتیو استاک', cg: 'take-two-interactive-software-backpack-securities', cp: 'ttwoc-take-two-interactive-software-inc-tokenized-stock-coinbase', tv: 'NASDAQ:TTWO' },
  /* Added in V5.3 — ids verified against CoinGecko/CoinPaprika/TradingView on 2026-11-26.
     ANTX has young history (~9d token age, full equity forecast via ANT).
     KAG is not listed on TradingView, so its chart falls back to silver spot (OANDA:XAGUSD). */
  { c: 'tether-gold', t: 'XAUT', i: 'tether-gold', en: 'Tether Gold', fa: 'طلا (تتر گلد)', cg: 'tether-gold', cp: 'xaut-tether-gold', tv: 'BINANCE:XAUTUSDT' },
  { c: 'kinesis-silver', t: 'KAG', i: 'kinesis-silver', en: 'Kinesis Silver', fa: 'نقره (کینسیس سیلور)', cg: 'kinesis-silver', cp: 'kag-kinesis-silver', tv: 'OANDA:XAGUSD' },
  { c: 'microsoft-xstock', t: 'MSFTX', i: 'microsoft-xstock', en: 'Microsoft xStock', fa: 'مایکروسافت استاک', cg: 'microsoft-xstock', cp: 'msftx-microsoft-tokenized-stock-xstock', tv: 'CRYPTO:MSFTXUSD' },
  /* V5.7: the xStocks ANTX slug answers 404 on Paprika, but the same underlying
     (the private Anthropic company) is listed from Coinbase — ANTC $118.31 against
     $118.69 for ANTX on CoinGecko (-0.32%), verified 2026-12-14. Fallback only. */
  { c: 'anthropic-xstock', t: 'ANTX', i: 'anthropic-xstock', en: 'Anthropic xStock', fa: 'آنتروپیک استاک', cg: 'anthropic-xstock', cp: 'antc-anthropic-coinbase-tokenized-stock', tv: 'KUCOIN:ANTXUSDT' },
  /* V5.7.1: `ibmx-international-business-machines-tokenized-stock-xstock` answers
     404 {"error":"id not found"} on /v1/tickers (verified 2026-12-14) even though
     /v1/coins still returns the record — it is flagged `is_active:false`, rank 0, so
     Paprika keeps the listing but publishes no quote for it. `cp` is null rather than
     a fallback that can never answer.
     If an IBM fallback is wanted later, /v1/search/?q=IBM&c=currencies returns three
     ACTIVE same-underlying rows: `ibm-international-business-machines-backpack-securities`
     (IBM), `ibmon-ibm-tokenized-stock-ondo` (IBMON) and `ribm-ibm-tokenized-stock-reality`
     (RIBM) — none was adopted here because this pass is scope-limited, and the row still
     prices from its primary venue CRYPTO:IBMXUSD, then CoinGecko. */
  { c: 'international-business-machines-xstock', t: 'IBMX', i: 'international-business-machines-xstock', en: 'IBM xStock', fa: 'آیبیام استاک', cg: 'international-business-machines-xstock', cp: null, tv: 'CRYPTO:IBMXUSD' },
  { c: 'spacex-bstocks-tokenized-stock', t: 'SPCXB', i: 'spacex-bstocks-tokenized-stock', en: 'SpaceX (bStocks Tokenized)', fa: 'اسپیسایکس استاک', cg: 'spacex-bstocks-tokenized-stock', cp: 'spcxb-spacex-tokenized-bstocks', tv: 'BINANCE:SPCXBUSDT' },
  /* Added in V5.4 — INTCX, verified against the live APIs on 2026-11-28.
     CoinGecko's slug is `intel-xstock` (the TrustWallet page path
     `intel-tokenized-stock-xstock` does NOT exist as a CoinGecko id), and no
     Paprika id was found for it then — V5.7 verified
     `intcx-intel-tokenized-stock-xstock` live (INTCX $55.14 against $54.60 for the
     same token on CoinGecko, +0.99%), so `cp` is no longer null.
     Kraken/Binance/MEXC/Gate/Bybit carry no INTCX pair; the only spot venue is
     KuCoin under its "Stocks" market, so the chart pins KUCOIN:INTCXUSDT
     (verified via the TradingView scanner: "Intel xStock / Tether"). The full
     equity forecast still arrives by mapping INTCX -> INTC on TipRanks/CNN. */
  { c: 'intel-xstock', t: 'INTCX', i: 'intel-xstock', en: 'Intel xStock', fa: 'اینتل استاک', cg: 'intel-xstock', cp: 'intcx-intel-tokenized-stock-xstock', tv: 'KUCOIN:INTCXUSDT' },
  /* Added in V5.6 — five bStocks (B suffix on BNB Smart Chain), the tokens the
     owner actually holds in Trust Wallet. Every field was re-checked against the
     live APIs on 2026-12-13:
       • Binance spot: all five pairs answer /ticker/24hr and /api/v3/klines
         (COINB 160, PLTRB 167, NFLXB 131, AMDB 174, ORCLB 145 daily candles), so
         price, candles and indicators ride the same path as SPCXB — market.js
         needed no change.
       • CoinGecko ids are NOT uniform for bStocks (compare tesla-bstocks-… vs
         nvidia-bstocks), so each id came from /search?query=<T> and was confirmed
         with /coins/markets.
       • CoinPaprika: PLTRB and AMDB are listed under their own bStock ids (both
         still 200 with a live USD quote, re-verified 2026-12-14). COINB/NFLXB/
         ORCLB have no bStock row on Paprika at all — their guessed ids answer 404
         and a search for the token finds nothing. Paprika does group tokenised
         assets by UNDERLYING company, so V5.7 points those three at the xStocks
         listing of the same company; every one is inside 3% of the Binance pair.
         `cp` is a fallback price source only — the Binance pair stays primary.
       • Fundamentals come from the public RWA feed; NFLXB is stamped
         assetType=null there, which is why rwa.js now trusts an exact-token row
         whatever its assetType (dynamic/ai still returns P/E 17.21 and a
         52-week 56.56–108.945 band for it).
     Deliberately NOT added this round: bStock twins of companies already covered
     by xStocks (TSLAB, NVDAB, …), ETFs (SPYB/QQQB are assetType 3), leveraged or
     inverse tokens, the five HK listings (no Binance pair, no Paprika row, no
     bapi equity), BRKBB (no Binance spot pair) and CSCOB (absent from the
     bStocks asset list entirely). */
  { c: 'coinbase-bstocks-tokenized-stock', t: 'COINB', i: 'coinbase-bstocks', en: 'Coinbase (bStocks)', fa: 'کوین‌بیس استاک (bStocks)', cg: 'coinbase-bstocks-tokenized-stock', cp: 'coinx-coinbase-tokenized-stock-xstock' /* no COINB row on Paprika (404, verified 2026-12-14); COINX is the same underlying from xStocks — $98.83 vs Binance COINB $98.94 (-0.11%); fallback price source only */, tv: 'BINANCE:COINBUSDT' },
  { c: 'palantir-technologies-bstocks-tokenized-stock', t: 'PLTRB', i: 'palantir-bstocks', en: 'Palantir (bStocks)', fa: 'پالانتیر استاک (bStocks)', cg: 'palantir-technologies-bstocks-tokenized-stock', cp: 'pltrb-palantir-technologies-bstocks-tokenized-stock', tv: 'BINANCE:PLTRBUSDT' },
  { c: 'netflix-bstocks-tokenized-stock', t: 'NFLXB', i: 'netflix-bstocks', en: 'Netflix (bStocks)', fa: 'نتفلیکس استاک (bStocks)', cg: 'netflix-bstocks-tokenized-stock', cp: 'nflxx-netflix-tokenized-stock-xstock' /* no NFLXB row on Paprika (404, verified 2026-12-14); NFLXX is the same underlying from xStocks — $62.50 vs Binance NFLXB $62.37 (+0.21%); the Coinbase twin NFLXC ($62.38) was the runner-up */, tv: 'BINANCE:NFLXBUSDT' },
  { c: 'advanced-micro-devices-bstocks-tokenized-stock', t: 'AMDB', i: 'amd-bstocks', en: 'AMD (bStocks)', fa: 'ای‌ام‌دی استاک (bStocks)', cg: 'advanced-micro-devices-bstocks-tokenized-stock', cp: 'amdb-advanced-micro-devices-bstocks-tokenized-stock', tv: 'BINANCE:AMDBUSDT' },
  { c: 'oracle-bstocks-tokenized-stock', t: 'ORCLB', i: 'oracle-bstocks', en: 'Oracle (bStocks)', fa: 'اوراکل استاک (bStocks)', cg: 'oracle-bstocks-tokenized-stock', cp: 'orclx-oracle-tokenized-stock-xstock' /* no ORCLB row on Paprika (404, verified 2026-12-14); ORCLX is the same underlying from xStocks — $98.62 vs Binance ORCLB $99.86 (-1.24%); fallback price source only */, tv: 'BINANCE:ORCLBUSDT' },
];

export function cryptoInfo(slug, language) {
  const row = CRYPTOS.find(x => x.c === slug);
  if (!row) {
    /* A stale/invalid id (e.g. an old localStorage value after the catalog
       changed) must not silently be analysed as Bitcoin. */
    console.warn('Unknown crypto id, falling back to BTC:', slug);
  }
  const r = row || CRYPTOS[0];
  return {
    id: r.c,
    symbol: r.t,
    name: language === 'fa' ? r.fa : r.en,
    label: `${r.en} (${r.t})`,
    icon: `icons/crypto/${r.i}.png`,
    coingeckoId: r.cg,
    coinpaprikaId: r.cp,
    tradingViewSymbol: r.tv,
    tvUnavailable: !!r.tvUnavailable,
  };
}

export const BLOCKCHAIR_SLUGS = {
  LTC: 'litecoin', BCH: 'bitcoin-cash', DOGE: 'dogecoin', DASH: 'dash',
  ADA: 'cardano', DOT: 'polkadot', XRP: 'ripple', EOS: 'eos',
  XLM: 'stellar', ZEC: 'zcash', XMR: 'monero',
};
