## پنل هوشمند تحلیل ارزهای دیجیتال با هوش مصنوعی 🤖 (نسخه ۵)
پنل تحلیل ارزهای دیجیتال با هوش مصنوعی، یک رابط کاربری تحت وب و کاملاً رایگان است که با استفاده از جدیدترین مدل‌های زبانی بزرگ (LLM) در پشت‌زمینه، تحلیل‌های لحظه‌ای و دقیقی از وضعیت فعلی، پتانسیل‌ها و ریسک‌های بازار رمز ارزها را در اختیار شما قرار می‌دهد.
کافی‌ست ارز دیجیتال مورد نظر خود را انتخاب کنید تا در کمترین زمان، گزارش کاملی از وضعیت فنی، احساسات بازار، پیش‌بینی کوتاه‌مدت و بلندمدت، سیگنال‌های حمایت و مقاومت و پیشنهاد‌های معاملاتی را از مدل هوش مصنوعی مورد نظر خود دریافت کنید.
این پنل کاملاً رایگان و از طریق GitHub Pages در دسترس است و نیازی به دیپلوی دستی توسط کاربر ندارد.

---
## ✨ امکانات:
- **📈 تحلیل هوشمند بازار:** دریافت داده‌های به‌روز از بازارهای کریپتو و تحلیل آن‌ها با هوش مصنوعی.
- **🔍 شناسایی خودکار:** تشخیص سطوح حمایت و مقاومت، الگوهای قیمتی و سیگنال‌های خرید یا فروش.
- **🎯 شاخص‌ها:** دریافت لحظه‌ای شاخص ترس و طمع، میانگین‌های متحرک، RSI و MACD.
- **🛠 رابط کاربری ساده:** استفاده آسان بدون نیاز به نصب یا دانش فنی. تنها چیزی که نیاز دارید یک کلید API است.
- **💰 پشتیبانی از ارزهای مختلف:** تقریباً تمام ارزهای دیجیتال محبوب جهان (مانند BTC، ETH، ADA، SOL و…) به‌علاوه سهام توکنی‌شده (xStock) را تحلیل کنید.
- **👽 پشتیبانی از LLMهای متنوع:** امکان انتخاب بین مدل‌های مختلف هوش مصنوعی مانند DeepSeek، GPT-OSS، Grok و…

---
## 🆕 امکانات نسخه ۵ (منابع تحلیلگر + کارت «پیشبینی تحلیلگر»):
- **➕ دو منبع رسمی تازه به استخر جستجو:** علاوه بر Yahoo، Barchart و Perplexity حالا **TipRanks** (`tipranks.com/stocks/...` و `tipranks.com/cryptocurrency/...`) و **CNN Markets** (`cnn.com/markets/...`) هم مجازند. برای نمادهای سهام (شامل xStock) پنج پرس‌وجو و برای ارزهای دیجیتال چهار پرس‌وجو ارسال می‌شود؛ سقف نتایج از ۹ به ۱۲ رسید و نشان و چیپ منبع برای دو میزبان تازه هم رنگ خودش را دارد. نشانی‌های خارج از این مسیرها (`tipranks.com/members/...`، `cnn.com/politics/...`) در همان فهرست سفید رد می‌شوند.
- **📈 کارت جدید «پیشبینی تحلیلگر»:** دقیقاً میان کارت «متریک‌های پیشرفته شبکه» و «تحلیل کامل هوش مصنوعی» قرار می‌گیرد و از Jina Reader (`r.jina.ai`) سه عدد را بیرون می‌کشد: **بالاترین / میانگین / کمترین قیمت هدف** به‌همراه اجماع **Buy / Hold / Sell**. دو نوار مینیمال با CSS ساده (بدون کتابخانهٔ نمودار): یک بازوی قیمت‌هدف با نشانگر پایین‌ترین، میانگین، بالاترین و قیمت فعلی، و یک نوار انباشته اجماع. هیچ عددی که منبع publish نکرده باشد نمایش داده نمی‌شود؛ اگر هیچ داده‌ای نبود، فقط یک خط محو «پیشبینی تحلیلگر در دسترس نیست» دیده می‌شود.
- **🧠 ورود همین اعداد به پرامپت:** یک بلوک مستقل `ANALYST FORECAST — TIPRANKS / CNN MARKETS` (سقف ۱٬۲۰۰ کاراکتر، جدا از بودجهٔ بلوک وب) درست بعد از نتایج جستجو پیش از «توجه بسیار مهم» اضافه می‌شود و چهار قانون اجباری حمل می‌کند: هر عدد پیشبینی باید به TipRanks یا CNN Markets استناد شود، در صورت تضاد با پنل و جستجو همان تضاد صریحاً گفته شود، هیچ هدفی اختراع یا درونیابی نشود، و نشانی‌ها فقط در فهرست Sources بیایند.
- **🛡 غیرکشنده و افت تدریجی:** سرویس جدید `js/services/forecast.js` مثل جستجو هیچ خطایی را به بقیهٔ داشبورد نمی‌رساند. اگر صفحهٔ TipRanks دیوار ضدربات برگرداند، همان صفحه با جستجوی Jina (`s.jina.ai`) یک بار دیگر خوانده می‌شود و نتیجه از تکه‌متن‌های (snippets) همان صفحه استخراج می‌گردد؛ مسیر موفق در فیلد `mode` ثبت می‌شود. صفحهٔ ارزهای دیجیتال اغلب قیمت هدف تحلیلگر ندارد؛ در این حالت کارت خالی می‌ماند و در پرامپت یک خط «Analyst forecast unavailable» می‌نشیند.
- **💳 هزینهٔ توکن:** جستجو حالا ۵ پرس‌وجو برای سهام (≈۵۰٬۰۰۰ توکن) و ۴ پرس‌وجو برای کریپتو (≈۴۰٬۰۰۰ توکن) است. Reader برای هر دو صفحهٔ TTWO در اندازه‌گیری واقعی ۱۲٬۱۸۷ + ۳٬۶۱۲ ≈ ۱۵٬۸۰۰ توکن مصرف کرد؛ در مجموع هر تحلیل کامل با کلید Jina چیزی حدود ۵۵٬۰۰۰ تا ۶۶٬۰۰۰ توکن Jina هزینه دارد.
- **📊 نسخهٔ ۵.۱ — نمودار فنی‌تر:** کارت «پیشبینی تحلیلگر» به‌جای دو نوار ساده یک گیج SVG دارد: بازهٔ ۵۲ هفته، ناحیهٔ شفافِ اهداف، سه میخِ کمترین/میانگین/بالاترین با برچسبِ عددی، لوزیِ قیمت فعلی و خط‌چینِ «تغییر تا میانگین» با پیل درصد؛ اجماع هم یک دونات است که کلمهٔ رتبه‌بندی و شمار تحلیلگران در مرکز آن نشسته و راهنمای شمارش+درصد جای چیپ‌های قبلی را گرفته، به‌همراه چهار کاشی آماری و کاشی تازهٔ «جایگاه در بازه ۵۲ هفته». همه با SVG خام و CSS (createElementNS، بدون کتابخانهٔ نمودار، بدون CDN) و **بدون هیچ درخواست شبکهٔ تازه**؛ دامنهٔ نمودار هر شش عدد را پوشش می‌دهد، پس قیمت فعلی دیگر به لبهٔ چپ نمی‌چسبد. متن پرامپت و `promptBuilder.js` دقیقاً دست‌نخورده‌اند.
- **🎨 نسخهٔ ۵.۱.۲ — یک‌دست‌سازی بصری:** شاخهٔ درصدی (وقتی فقط CNN پاسخ می‌دهد) هم دقیقاً همان دونات را می‌سازد، نه نوار باریک قبلی؛ یک تابع مشترک `fcDonutBody` دو شاخه را به هم قفل می‌کند و فقط یک خط کم‌رنگ «تقسیم رتبه‌ها از CNN» بالای آن می‌نشیند. ردیف «Hold 0%» حذف شده (هیچ طرف صفری راهنما ندارد)، کلمهٔ رتبه‌بندی در هر دو شاخه در مرکز دونات دیده می‌شود و هیچ‌وقت از سوراخ حلقه بیرون نمی‌زند (شکستن به دو خط + کوچک‌کردن قلم). خط‌چین سه‌بخشیِ اتصال به یک منحنی کم‌رنگ تبدیل شد و پیل درصد درست کنار چیپ میانگین می‌نشیند؛ نمودارِ بدون هدف حالا عنوان «محدوده قیمتی» و یک خط «هدف قیمتی منتشر نشده» دارد؛ نوار جایگاه ۵۲ هفته تا نشانگر پر می‌شود و نشانگر یک خط باریک عمودی است.
- **🧩 نسخهٔ ۵.۳ — شش دارایی تازه در کاتالوگ:** طلا (XAUT)، نقره (KAG)، مایکروسافت (MSFTX)، آنتروپیک (ANTX)، آیبیام (IBMX) و اسپیس‌ایکس (SPCXB) اضافه شدند؛ MSFTX/IBMX/SPCXB/ANTX با نگاشت به MSFT/IBM/SPCX/ANT کارت کامل «پیشبینی تحلیلگر» می‌گیرند، XAUT و KAG روی مسیر کریپتو می‌مانند، برای همه آیکون مربعی ۲۵۰×۲۵۰ محلی اضافه شد و `promptBuilder.js` دست‌نخورده ماند.
- **🚀 نسخهٔ ۵.۴ — اینتل، جدول مقادیر و PDF بهینه:** ۱) **اینتل استاک (INTCX)** به کاتالوگ اضافه شد؛ شناسهٔ CoinGecko آن `intel-xstock` است (مسیر TrustWallet معادل هیچ شناسه‌ای در CoinGecko نیست)، CoinPaprika فاقد لیست است (`cp: null`) و تنها مارکت اسپات آن KuCoin است، بنابراین نمودار روی `KUCOIN:INTCXUSDT` قفل شد (با اسکنر TradingView راستی‌آزمایی شد) و پیشبینی تحلیلگر کامل را با نگاشت INTCX→INTC از TipRanks/CNN می‌گیرد. ۲) **جدول «مقادیر نمودار»** دقیقاً کنار گیج پیشبینی می‌نشیند (زیر ۹۰۰ پیکسل زیرش) و همان اعداد نمودار — قیمت فعلی، سه هدف، درصد تا میانگین و بازه ۵۲ هفته — را با رنگ هم‌رنگِ میخ‌ها، فونت مونو و چیپ منبع (TipRanks/CNN) برای هر ردیف نشان می‌دهد؛ ردیفی که منبع منتشر نکرده باشد اصلاً ساخته نمی‌شود. ۳) **موتور PDF بازنویسی شد:** کتابخانهٔ `html2canvas-pro` جای نسخهٔ کهنهٔ ۱.۴.۱ نشست (پشتیبانی از CSS مدرن و شیشه‌ها)، خروجی JPEG با کیفیت ۰٫۹۲ (حجم چند برابر کمتر)، برش درست A4 با حاشیهٔ ۸mm و پانویس نماد/تاریخ/شمارهٔ صفحه، مقیاس پویا با سقف ۱۶٬۰۰۰ پیکسل (رفع PDF خالی در iOS)، انتظار برای `document.fonts.ready` (رفع فونتِ جاافتاده) و در صورت خطا، فالبک به پنجرهٔ چاپ بومی مرورگر به‌جای PDF متنیِ فارسی‌شکن.

- **📊 نسخهٔ ۵٫۵ — بنیادهای سهام از Binance RWA، چک‌لیست روند SEPA و سه بلوک تازهٔ پرامپت:** ۱) سرویس جدید `js/services/rwa.js` از API عمومی و بدون‌کلیدِ RWA بایننس (`www.binance.com/bapi/defi/…` با `access-control-allow-origin: *` که مستقیم از مرورگر کار می‌کند و به هیچ پراکسی نیاز ندارد) اعدادِ سهامِ زیرِ توکن را می‌گیرد: **P/E، بازده سود، ارزش بازار سهام، میانگین حجم، بازه ۵۲ هفته، ارزش بازار توکن و وضعیت جلسهٔ معاملات آمریکا** (با دلیل بسته‌بودن و ساعت بازگشایی). کشهٔ `sessionStorage` با کلید نسخه‌دار (۱۲ ساعت فهرست، ۵ دقیقه بنیادها، ۲ دقیقه وضعیت)، تایم‌اوت ۸ ثانیه و **بدون retry**؛ هر خطایی فقط همان چیپ را غیب می‌کند و به بقیهٔ داشبورد سرایت نمی‌کند. ۲) **بازه ۵۲ هفتهٔ کارت «پیشبینی تحلیلگر»** حالا از همین API خوانده می‌شود و عددِ متن‌کاوی‌شده از CNN را جایگزین می‌کند (CNN فقط فالبک است) و چیپ منبع همان ردیف `Binance RWA` را نشان می‌دهد؛ یعنی آسیب‌پذیرترین حلقه از مسیر Jina بیرونِ مسیر بحرانی رفت. ۳) **چک‌لیست ۸ شرطی مینروینی** (`computeTrendTemplate`) با میانگین تازهٔ SMA150 و تشخیص مرحلهٔ ۱ تا ۴ محاسبه می‌شود؛ شرطی که پنجرهٔ کندل جوابش را ندارد «نامشخص» می‌ماند و قدرت نسبی هرگز حدس نمی‌شود (زیر ۵۰ کندل مثل ANTX اصلاً کارتی ساخته نمی‌شود). ۴) سه بلوک اختیاری به پرامپت افزوده شد: `TOKENIZED-EQUITY FUNDAMENTALS` (سقف ۵۰۰)، `SEPA TREND TEMPLATE` (سقف ۷۰۰) و `ANALYSIS INSTRUCTIONS` فقط در تحلیل بلندمدت (سقف ۱۲۰۰؛ ارزش‌گذاری مثلثی با سناریوی صعودی/پایهٔ نزولی و سطح ابطال هر سناریو، ریسک ساختاری سهام توکنی‌شده، و برای کریپتو چارچوب پول هوشمند). اگر مجموع از ~۹٬۰۰۰ کاراکتر بیشتر شود، نخستین چیزی که کوتاه می‌شود فهرست جستجوی وب است. ۵) با مسدودکردن `binance.com/bapi` هم تحلیل کامل تمام می‌شود (فالبک به بازهٔ CNN، بدون چیپ و بدون خطای کشنده) و چیپ‌ها و کارت تازه در خروجی PDF و حالت فارسی صفحه‌بندی را نمی‌شکنند.

- **🧩 نسخهٔ ۵٫۶ — پنج bStock تازه (کوین‌بیس، پالانتیر، نتفلیکس، AMD، اوراکل):** ۱) نمادهای `COINB`، `PLTRB`، `NFLXB`، `AMDB` و `ORCLB` به کاتالوگ اضافه شدند؛ هر پنج جفت اسپات روی بایننس قیمت و کندل روزانه می‌دهند (به‌ترتیب ۱۶۰، ۱۶۷، ۱۳۱، ۱۷۴ و ۱۴۵ کندل) پس مسیر بازار، اندیکاتورها و نمودار TradingView (`BINANCE:<T>USDT`) بدون هیچ تغییری در `market.js` کار می‌کند. شناسهٔ CoinGecko هر پنج از `/search` گرفته و با `/coins/markets` تأیید شد (اسلاگ bStockها یکدست نیست) و در CoinPaprika فقط `PLTRB` و `AMDB` لیست دارند؛ برای سه نماد دیگر `cp: null` است. ۲) فیلتر `assetType === 1` در `rwa.js` اصلاح شد: ردیفی که نمادش دقیقاً همان توکن کاتالوگ است بدون توجه به `assetType` پذیرفته می‌شود (NFLXB در فهرست بایننس `assetType=null` دارد و بی‌این تغییر هیچ بنیادی نمی‌داد)، ردیف‌های غیردقیق همچنان `assetType === 1` می‌خواهند تا صندوق‌ها و شاخص‌ها (SPYB/QQQB با مقدار ۳) جای سهام را نگیرند؛ اولویت «تطابق دقیق › assetType=1 › زنجیرهٔ EVM». ۳) پنج نگاشت تازه به `TOKENIZED_STOCKS` افزوده شد و سهام زیرین از فیلد خودِ منبع خوانده شد، نه با حذف پسوند B (تله‌های واقعی در همان فهرست: MUB→MU، NUB→NU، GSB→GS، CRMB→CRM). ۴) پنج آیکون PNG محلی ۲۵۶×۲۵۶ ساخته شد؛ چون `bstocks.finance` از این ماشین پاسخ ۴۰۳ می‌دهد، منبع لوگو تصویر رسمی همان لیستینگ در CoinGecko است. ۵) فقط همین پنج ردیف به کاتالوگ اضافه شد (مجموع ۱۲۵)؛ `i18n.js`، `http.js`، موتور PDF، نگهدارندهٔ ~۹٬۰۰۰ کاراکتری پرامپت و شکل کشه‌های `sessionStorage` دست‌نخورده‌اند و تحلیل BTC همچنان صفر درخواست به `/bapi/` می‌فرستد.

- **🧩 نسخهٔ ۵٫۷ — بازرسی کامل شناسه‌های CoinPaprika و قدرت نسبی داخلی برای شرط ۸:** ۱) شناسه‌های `cp` یکی‌یکی با `GET /v1/tickers/<id>` بازبینی شدند؛ چهار شناسهٔ مرده (`ton-toncoin`، `apxp-apex-protocol`، `ftn-fasttoken`، `x-x-empire`) و یک شناسهٔ نادرست (`ip-story` که به نماد `DATA` می‌رسد نه `IP`) حذف و `cp: null` شدند — شناسهٔ غلط از نبودِ شناسه بدتر است، چون قیمت داراییِ دیگری را جای این توکن نشان می‌دهد. ۲) شش ردیفِ سهامی که `cp` نداشتند حالا یک شناسهٔ جای‌نما (از عرضه‌کنندهٔ دیگر همان سهام) دارند: کیپاپریکا دارایی‌های توکنی‌شده را بر پایهٔ **شرکت زیرین** گروه‌بندی می‌کند، پس برای COINB/NFLXB/ORCLB/ANTX/INTCX/TTWO ردیفِ همان شرکت از عرضه‌کنندهٔ دیگر (اول xStocks، بعد Coinbase) انتخاب شد و هر شش قیمت با ارجاع venue خود کمتر از ۳٪ فاصله دارند (مثلاً NFLXX با $62.50 در برابر NFLXB با $62.37). ۳) نکتهٔ مهم: لایهٔ رایگان کیپاپریکا با ۴۰۲ پاسخ می‌دهد و ۴۰۲ یعنی «سهمخواهی تمام شده» نه «وجود ندارد»؛ هیچ شناسه‌ای بر پایهٔ ۴۰۲ حذف نشد و فقط ۴۰۴ قطعی است. ۴) شرط هشتم مینروینی دیگر برای همهٔ سهام «نامشخص» نیست: سرویس جدید `js/services/relstrength.js` با **یک** درخواست دسته‌ای به CoinGecko (`/coins/markets?...&price_change_percentage=200d` روی ۲۳ ردیف سهامی) صدکِ بازده ۲۰۰ روزهٔ هر دارایی را نسبت به همان ردیف‌ها حساب می‌کند (SPYX به‌عنوان معیار بازار در مجموعه می‌ماند) و ۱۲ ساعت در کلید نسخه‌دار `rs:v1:panel` ذخیره می‌شود. این عدد **صدکِ داخلِپنلی** است و همین توضیح هم روی کارت و هم در پرامپت می‌آید، نه رتبهٔ رسمی IBD. ۵) برای ارزهای دیجیتال (BTC و بقیه) هیچ درخواست RS زده نمی‌شود و شرط ۸ همان «نامشخص» قبلی می‌ماند؛ برای نمادهایی که بازده ۲۰۰ روزه ندارند (bStockهای تازه، ANTX، TTWO) هم عدد ساخته نمی‌شود. شمارهٔ صدک در `detail` ردیف نمایش داده می‌شود و در حالت فشردهٔ بلوک پرامپت هم حفظ می‌شود؛ `PROMPT_CHAR_BUDGET = 9000`، مسیرهای `market.js`، منطق رتبه‌بندی `rwa.js`، موتور PDF و تعداد ردیف‌های کاتالوگ (۱۲۵) دست‌نخورده‌اند.

- **🔧 نسخهٔ ۵٫۷٫۱ — اصلاح یک شناسهٔ مرده و یک غلط املایی:** بازرسی مستقل روی شبکهٔ دیگر نشان داد شناسهٔ انتخابی TTWO (`ttwoc-take-two-interactive-software-coinbase-tokenized-stock`) روی `/v1/tickers` پاسخ ۴۰۴ می‌دهد؛ شناسهٔ درست `ttwoc-take-two-interactive-software-inc-tokenized-stock-coinbase` است (۲۰۰، نماد TTWOC، ‏$222.93 در برابر $222.73 بورس نزداک روی یاهو = +۰٫۰۹٪) — همین مسیر با blockکردن بقیهٔ منابع آزمایش شد و قیمت از `market.js` واقعاً از کیپاپریکا آمد. ریشهٔ خطا این است که شناسه‌های توکنی‌شدهٔ کیپاپریکا یکدست نیستند (Alphabet → `googlc-alphabet-coinbase-tokenized-stock`، Take-Two → با `inc` و ترتیب `-tokenized-stock-coinbase`)، پس هر شناسه باید با `GET /v1/search/?q=…&c=currencies` پیدا و با `/v1/tickers/<id>` تأیید شود، نه از روی الگو ساخته شود. در همین نسخه هشت شناسه‌ای که به‌خاطر سقف سخت اشتراکی (۴۰۲، `hard_limit: 25k request`) قابل‌سنجش نبودند دوباره آزموده شدند: هفت‌شان پاسخ ۲۰۰ با قیمت زنده و فاصلهٔ زیر ۰٫۱٪ از منبع خود دادند (دست‌نخورده ماندند) و `ibmx-…` با اینکه در `/v1/coins` وجود دارد ولی `is_active:false` است و تیکرش ۴۰۴ می‌دهد، پس `cp: null` شد. یک فاصلهٔ جاافتاده در متن فارسی `ttRsProxy` هم اصلاح شد.

---
## 🆕 امکانات نسخه ۴ (جستجوی وب زنده):
- **🔎 جستجوی وب زنده از منابع رسمی:** یک سرویس مستقل در `js/services/websearch.js` که هم‌زمان با بقیهٔ مرحله‌های تحلیل، سه پرس‌وجوی محدود به `site:` را به Jina (`s.jina.ai`) می‌فرستد و نتیجه فقط از سه منبع رسمی مالی است: Yahoo Finance (`finance.yahoo.com/quote`)، Barchart (`barchart.com/crypto/quotes`) و Perplexity Finance (`perplexity.ai/finance`). همیشه منطقهٔ ایالات متحده و زبان انگلیسی (`gl=US&hl=en`)، صرف‌نظر از زبان رابط کاربری.
- **🧠 تحلیل «امروز» به‌جای تحلیل کلی:** نتیجهٔ جستجو در یک بلوک ساختاریافته به نام `LIVE WEB SEARCH RESULTS` به پرامپت هوش مصنوعی افزوده می‌شود و ۸ قانون اجباری استفاده از داده‌های وب را حمل می‌کند: ترکیب با داده‌های پنل و تاریخ‌زدن به امروز، گزارش هر دو قیمت در صورت اختلاف، اولویت داده‌های ۷۲ ساعت اخیر، استناد به منبع برای هر ادعای وب (مثلاً «per Barchart»)، و در پایان یک فهرست Sources که فقط نشانی‌های واقعاً استفاده‌شده را دارد.
- **🃏 کارت جدید «جستجوی وب زنده»:** با نشان منبع، پیوند عنوان، خلاصه و تاریخ; دقیقاً مثل کارت اخبار با `textContent` و `safeHref` و DOMPurify در برابر XSS پاک‌سازی می‌شود. فهرست سفید URL در سرویس یک‌بار دیگر نتایج را پالایش می‌کند، بنابراین نشت موتور جستجو (مثلاً صفحهٔ یک نماد دیگر) هرگز به کارت یا پرامپت نمی‌رسد.
- **🔑 فیلد اختیاری «کلید API جستجوی وب (Jina)»:** درست زیر فیلد کلید OpenRouter، با دکمهٔ نمایش/پنهان‌سازی; در `localStorage` با کلید `websearch_api_key` و کاملاً جدا از کلید OpenRouter ذخیره می‌شود. کلید را از [dashboard.jina.ai](https://dashboard.jina.ai) بگیرید.
- **🛡 غیرکشنده به‌طور کامل:** بدون کلید، با کلید نامعتبر، یا در زمان محدودیت نرخ، هیچ درخواستی به سرویس جستجو فرستاده نمی‌شود (یا خطای مربوطه نمایش داده می‌شود) و بقیهٔ داشبورد عیناً مثل قبل کار می‌کند. جستجو هرگز درخواست‌های Binance/CoinGecko/CoinPaprika/OpenRouter را بلاک نمی‌کند و از هیچ پراکسی CORS عمومی استفاده نمی‌شود، چون کلید را فاش می‌کرد.
- **💳 هزینهٔ تقریبی:** هر تحلیل سه پرس‌وجو ارسال می‌کند و هر پرس‌وجو به‌طور ثابت حدود ۱۰٬۰۰۰ توکن Jina مصرف می‌کند؛ در مجموع چیزی نزدیک ۳۰٬۰۰۰ توکن برای هر تحلیل. پلن رایگان Jina با ۱۰ میلیون توکن، بیش از ۳۰۰ تحلیل را پوشش می‌دهد. *(از نسخهٔ ۵ این عدد به ۵ پرس‌وجو برای سهام و ۴ پرس‌وجو برای کریپتو رسید؛ عدد به‌روز را در بخش نسخهٔ ۵ ببینید.)*

- **⌨️ پاسخ هوش مصنوعی به‌صورت زنده تایپ می‌شود:** گزارش با `stream: true` و SSE از OpenRouter دریافت می‌شود و هر بخش به‌محض رسیدن روی صفحه نمایش داده می‌شود (رندرهای میانی تا حد ۱۵۰ میلی‌ثانیه ادغام می‌شوند)؛ دیگر لازم نیست چند دقیقه به یک کارت خالی خیره شوید. اگر اتصال در میانهٔ راه قطع شود، همان متنی که نوشته شده حفظ می‌شود و یک یادداشت صادقانه («ارسال گزارش پیش از پایان قطع شد…») به آن افزوده می‌شود؛ دکمه‌های کپی/PDF تا پایان نوشتن غیرفعال‌اند.
- **🔗 فهرست منابع به شکل چیپ نمایش داده می‌شود:** نشانی‌های انتهای گزارش هوش مصنوعی از متن بیرون کشیده، یک‌بار شسته و به صورت قرص‌های رنگی (با همان پالت نشان‌های کارت جستجو) در می‌آیند؛ مسیر بلند با بیضی بریده می‌شود و نشانی کامل در `title` می‌ماند. با `overflow-wrap: anywhere` دیگر هیچ نشانی انگلیسیِ بلند از کارت فارسی بیرون نمی‌زند و در موبایل سرریز ایجاد نمی‌شود.

---
## 🆕 امکانات نسخه ۳ (بازطراحی کامل):
- **🎨 رابط کاربری مدرن:** طراحی Glassmorphism با تم روشن/تاریک، انیمیشن‌های ریزتعامل، اسکلتون لودینگ، ظاهر شدن پلکانی کارت‌ها و افکت Ripple.
- **🌐 دوزبانه کامل (فارسی/انگلیسی):** پشتیبانی همزمان RTL و LTR با یک دکمه؛ نام ارز، عنوان صفحه و همه نماها با تغییر زبان دوباره رندر می‌شوند.
- **📊 اندیکاتورهای پیشرفته:** علاوه بر RSI و MACD، حالا بانجر، استوکاستیک، ADX، ATR، OBV، VWAP، ایچیموکو، فیبوناچی و Volume Profile هم محاسبه می‌شود.
- **💸 دقت پویا برای قیمت‌های بسیار کوچک:** تعداد اعشار بر پایه قدر عدد انتخاب می‌شود تا همیشه ۴ رقم بامعنا دیده شود. دارایی‌هایی مثل BABYDOGE با قیمت ۳٫۱۳×۱۰⁻¹⁰ به‌جای `$0.00000000` مقدار واقعی `$0.0000000003135` را در ویجت قیمت، اندیکاتورها، سطوح حمایت/مقاومت، فیبوناچی و پرامپت نشان می‌دهند؛ برای اعداد کوچک‌تر از ۱۰⁻¹⁸ هم از نماد علمی استفاده می‌شود.
- **🔗 منبع داده سه‌لایه:** Binance → CoinGecko → CoinPaprika با خطایابی خودکار (رفع مشکل CORS بایننس).
- **🧩 ماژولار:** پیش از این بازطراحی، همه منطق پروژه در یک فایل `script.js` به طول ۳۹۱۶ خط جمع شده بود؛ آن فایل نسل اول (legacy) حالا حذف شده و دیگر در ریپو قرار ندارد. کد فعلی به ۱۵ ماژول ES مجزا (سرویس‌ها، تحلیل، UI) با مجموعاً حدود ۳٬۳۵۰ خط تقسیم شده و jQuery و Select2 حذف شدند؛ جای آن‌ها یک کمبوکس جستجوپذیر و دسترس‌پذیر نشسته است.
- **🔒 امنیت و پایداری:** کلید API فقط از فیلد «کلید API OpenRouter» در رابط کاربری خوانده و در همان مرورگر ذخیره می‌شود (هیچ کلیدی در کد یا ریپو نیست)؛ خروجی هوش مصنوعی با DOMPurify پاک‌سازی می‌شود، همه درخواست‌ها تایم‌اوت دارند و خطاهای OpenRouter به‌دقت مدیریت می‌شوند (کلید نامعتبر / اعتبار ناکافی / محدودیت نرخ).
- **🧵 ادامه خودکار گزارش‌های بلند:** هر درخواست با `max_tokens: 8192` ارسال می‌شود؛ اگر مدل پاسخ را در سقف طول قطع کند (`finish_reason: "length"`)، داشبورد خودش متن تولیدشده را به‌عنوان پیام دستیار به همان گفتگو اضافه می‌کند و درخواست ادامه می‌دهد (حداکثر ۲ بار) و تکه‌ها را بدون فاصله به هم می‌چسباند تا جمله، جدول یا تیتر وسط نمی‌شکند. اگر باز هم ناقص ماند، گزارش همان‌جا نمایش داده می‌شود و فقط یک یادداشت محلی‌سازی‌شده به آن افزوده می‌شود: «پاسخ به دلیل محدودیت طول مدل ناقص ماند…».

---
## ⚠️ محدودیت‌های شناخته‌شده (داده‌های درون‌شبکه‌ای):
این پنل فقط از APIهای رایگان و بدون کلید استفاده می‌کند؛ به همین دلیل برخی شاخص‌های زنجیره‌ای برای همه دارایی‌ها در دسترس نیستند:

- **🔗 شاخص‌های مخصوص شبکه‌های UTXO:** نسبت NVT، نرخ هش، سختی شبکه، تعداد آدرس‌های فعال و حجم تراکنش‌ها فقط برای شبکه‌های UTXO (مانند BTC، LTC، DOGE، DASH، ZEC، XMR) و ETH قابل دریافت است. برای پلتفرم‌های قرارداد هوشمند (ترون، سولانا، کاردانو، پولکادات) و سهام توکنی‌شده (xStock) منبع رایگانی برای این اعداد وجود ندارد.
- **🧩 پنل «قابل استفاده نیست»:** در این دارایی‌ها به‌جای جدول خالی یا عدد صفر، یک پنل توضیحی (فارسی/انگلیسی) نمایش داده می‌شود که دقیقاً می‌گوید کدام شاخص و چرا موجود نیست.
- **📈 ضریب مایر برای همه دارایی‌ها:** ضریب مایر فقط به قیمت و میانگین ۲۰۰ روزه نیاز دارد؛ بنابراین برای هر دارایی که دست‌کم ۲۰۰ روز تاریخچه قیمت داشته باشد محاسبه می‌شود، مستقل از در دسترس بودن داده‌های درون‌شبکه‌ای.
- **⛏ ضریب پوئل:** بر پایه درآمد روزانه ماینرها محاسبه می‌شود و فقط برای بیت‌کوین معنا دارد؛ چون منبع رایگانی برای میانگین ۳۶۵ روزه انتشار وجود ندارد، به‌جای عدد ساختگی مقدار «داده در دسترس نیست» نمایش داده می‌شود.
- **🤖 محدودیت ساخت داده در پرامپت:** متن ارسالی به مدل صریحاً فهرست می‌کند کدام شاخص‌ها برای این دارایی محاسبه نشده‌اند و از مدل می‌خواهد برای آن‌ها عدد نسازد، آن‌ها را از منبع دیگری نقل نکند و نبود داده را ضعف شبکه تفسیر نکند.
- **🏦 دامنهٔ دادهٔ Binance RWA (نسخهٔ ۵٫۵):** بنیادهای سهام فقط برای نمادهایی خوانده می‌شود که در `TOKENIZED_STOCKS` نگاشت شده‌اند؛ ارزهای دیجیتال اصلاً درخواستی به این سرویس نمی‌فرستند. شمارش دارندگان آن‌چین (`totalHolders`) برای پوشش‌های xStock منتشر نمی‌شود (فقط برای برخی نمادها)، پس در حالت خالی هیچ عددی نمایش داده نمی‌شود و عددی از پوشش دیگر همان شرکت جای آن نمی‌نشیند. وضعیت «باز/بسته» هم از جلسهٔ بازار سهام خوانده می‌شود، نه از وضعیت معاملهٔ توکن: توکن در ساعات غیرمعمول هم معامله می‌شود، اما بورس آمریکا بسته است.

---
## 🚀 راهنمای استفاده (مهم):
**برای استفاده از پنل، به یک کلید API از سرویس OpenRouter نیاز دارید.**

### مرحله ۱: ساخت کلید API در OpenRouter
- به سایت [OpenRouter.ai](https://openrouter.ai) بروید و یک حساب کاربری رایگان بسازید.
- پس از ورود به حساب کاربری، به صفحه [تنظیمات کلیدهای API](https://openrouter.ai/settings/keys) بروید.
- روی دکمه `Create API Key` کلیک کنید، یک نام برای کلید خود انتخاب کنید (مثلاً Crypto Panel) و آن را بسازید.
- کلید API ساخته‌شده را کپی کنید. این کلید چیزی شبیه به `sk-or-v1-61837r92b5aa3…` خواهد بود.
- در پنل OpenRouter وارد بخش [Training, Logging, & Privacy](https://openrouter.ai/settings/privacy) شوید و در منوی Privacy Settings سه گزینه اول را فعال کنید.

### مرحله ۲: استفاده از پنل تحلیل
##### حالا که کلید را دارید، فقط چند کلیک با تحلیل فاصله دارید:
- به پنل تحلیل کریپتو مراجعه کنید: https://imotb.github.io/ai-crypto-analysis
- کلید API را در کادر `کلید API OpenRouter` قرار دهید. کلید فقط در مرورگر خودتان ذخیره می‌شود و در بازدیدهای بعدی همان کادر به‌طور خودکار از آن مقدار می‌گیرد.
- **(اختیاری، نسخه ۴)** کلید Jina را در کادر `کلید API جستجوی وب (Jina)` قرار دهید تا اخبار و قیمت‌های لحظه‌ای منابع رسمی به تحلیل اضافه شود. این کادر در `localStorage` مرورگر شما با کلید `websearch_api_key` ذخیره می‌شود و خالی‌گذاشتن آن فقط بخش جستجو را خاموش می‌کند.
- مدل هوش مصنوعی مورد نظر را برای تحلیل از لیست انتخاب کنید.
- ارز دیجیتال مورد نظر را برای تحلیل از لیست انتخاب کنید.
- در آخر نوع تحلیل را انتخاب کنید و صبر کنید تا هوش مصنوعی گزارش کامل تحلیل را برای شما آماده کند.

### مرحله ۳: ساخت کلید API در Jina (اختیاری)
- به سایت [jina.ai](https://jina.ai/api-dashboard) بروید و یک حساب کاربری رایگان بسازید.
- پس از ورود به حساب کاربری، به صفحه [تنظیمات کلیدهای API](https://jina.ai/api-dashboard/key-manager) بروید.
- کلید API ساخته‌شده را کپی کنید. این کلید چیزی شبیه به `jina_9••••••--8uVK` خواهد بود.
- کلید Jina را در کادر `کلید API جستجوی وب (Jina)` در [پنل تحلیل](https://imotb.github.io/ai-crypto-analysis/) قرار دهید تا اخبار و قیمت‌های لحظه‌ای منابع رسمی به تحلیل اضافه شود.
---
## ⚠️ نکات مهم:
- **کلید API** خود را مانند یک رمز عبور محافظت کنید و آن را در اختیار کسی قرار ندهید.
- اگر با خطای **Invalid API Key** مواجه شدید، از درست بودن کلید API واردشده اطمینان حاصل کنید.
- در صورت بروز خطای **Rate Limit Exceeded**، چند دقیقه صبر کنید و دوباره تلاش کنید.
- خطای **جستجوی وب** هرگز تحلیل را متوقف نمی‌کند: کلید نامعتبر Jina، محدودیت نرخ یا قطعی `s.jina.ai` فقط کارت جستجو را به حالت خطا می‌برد و گزارش هوش مصنوعی فقط با داده‌های پنل ساخته می‌شود.
- اگر اینترنت شما قطع باشد، پیام «اتصال اینترنت برقرار نیست» را می‌بینید و بقیه بخش‌های داشبورد (نمودار و اندیکاتورها) از بین نمی‌روند.
- برای استفاده از مدل‌های پیشرفته‌تر هوش مصنوعی (مانند Claude Opus، GLM، Grok و Gemini نسخه‌های غیررایگان) نیاز به [خرید اعتبار API](https://openrouter.ai/settings/credits) از OpenRouter دارید.

#### ⭕️ تحلیل‌های ارائه‌شده توسط این پنل صرفاً جنبه اطلاع‌رسانی و آموزشی دارند و نباید به‌عنوان توصیه مالی تلقی شوند. بازار ارزهای دیجیتال پرنوسان است. همیشه پیش از هرگونه تصمیم‌گیری برای سرمایه‌گذاری، تحقیقات شخصی خود را انجام دهید.

---

## Smart Cryptocurrency Analysis Panel with AI 🤖 (Version 5)
The Crypto Analysis Panel with AI is a completely free web interface that uses the latest Large Language Models (LLMs) behind the scenes to give you real-time, accurate analysis of the current state, potential and risks of the cryptocurrency market.
Simply select the cryptocurrency you want and, in the shortest possible time, receive a full report on technical condition, market sentiment, short-term and long-term forecasts, support/resistance signals and trading suggestions from your chosen AI model.
This panel is completely free and available via GitHub Pages; it does not require any manual deployment by the user.

---
## ✨ Features:
- **📈 Smart market analysis:** Pull up-to-date crypto market data and analyse it with AI.
- **🔍 Automatic detection:** Detect support and resistance levels, price patterns and buy/sell signals.
- **🎯 Indicators:** Instant Fear & Greed index, moving averages, RSI and MACD.
- **🛠 Simple interface:** Easy to use with no installation or technical knowledge. All you need is an API key.
- **💰 Broad asset coverage:** Analyse almost all of the world's popular cryptocurrencies (BTC, ETH, ADA, SOL, etc.) plus tokenized stocks (xStock).
- **👽 Many LLMs:** Choose between different AI models such as DeepSeek, GPT-OSS, Grok, etc.

---
## 🆕 What's new in Version 5 (analyst sources + "Analyst Forecast" card):
- **➕ Two more official sources in the search pool:** beside Yahoo, Barchart and Perplexity, **TipRanks** (`tipranks.com/stocks/...` and `tipranks.com/cryptocurrency/...`) and **CNN Markets** (`cnn.com/markets/...`) are now allowlisted. A stock symbol (xStock included) fires 5 queries, a cryptocurrency 4, the item cap moved from 9 to 12, and both new hosts get their own badge and chip color. Anything off those paths (`tipranks.com/members/...`, `cnn.com/politics/...`) is rejected by the same URL allowlist.
- **📈 New "Analyst Forecast" card:** placed exactly between "Advanced Network Metrics" and "Full AI Analysis". It reads **Highest / Average / Lowest price target** plus the **Buy / Hold / Sell** consensus straight from TipRanks and CNN Markets through the Jina Reader (`r.jina.ai`), and draws them with two minimal CSS scales — a target spread marked with low/average/high/current, and a stacked consensus bar. No chart library, no numbers that a source did not publish. When nothing usable comes back the card shows a single muted "no analyst forecast" line.
- **🧠 The same numbers reach the prompt:** a separate `ANALYST FORECAST — TIPRANKS / CNN MARKETS` block (its own 1,200-character budget, independent of the web block) is injected right after the live search results and before the CRITICAL NOTE, carrying 4 mandatory usage rules: attribute every forecast figure to TipRanks or CNN Markets, state any conflict with the panel instead of silently picking a side, never invent or interpolate a target that is not in the block, and keep URLs out of the prose (Sources list only).
- **🛡 Non-fatal, degrading field by field:** the new `js/services/forecast.js` never lets an error escape into the rest of the dashboard. If a TipRanks page answers with its anti-bot wall, the very same page is retried through Jina site-search (`s.jina.ai`) and the numbers are parsed out of the snippets — the winning path is recorded in `mode`. Crypto hub pages usually carry no analyst targets at all: then the card stays muted and the prompt falls back to one honest "Analyst forecast unavailable" line.
- **💳 Token cost:** search is now 5 queries for stocks (≈50,000 Jina tokens) and 4 for crypto (≈40,000). The Reader measured 12,187 + 3,612 ≈ 15,800 tokens for the two TTWO pages, so a full analysis with a Jina key costs roughly 55,000–66,000 Jina tokens.
- **📊 Version 5.1 — a more technical chart:** the "Analyst Forecast" card replaces the two plain bars with a hand-drawn SVG gauge — the 52-week band, a translucent target zone, three pins (lowest / average / highest) with value chips, the current price as a diamond and a dashed "upside to average" connector with a percentage pill — while the consensus becomes a donut with the rating word and analyst count in its hole and a count-and-percentage legend in place of the old chips, above four stat tiles plus a new "52-week position" tile. All of it is raw `createElementNS` SVG plus CSS: no chart library, no CDN, and **no new network call**. The gauge domain covers all six numbers, so the current price is no longer pinned to the left edge. `promptBuilder.js` and the prompt text are byte-for-byte untouched.
- **🎨 Version 5.2 — one visual language:** when only CNN answers, the percentage branch now builds the *same* donut instead of a thin flat strip — a shared `fcDonutBody` locks the two branches together and only a quiet "CNN ratings split" line marks the provenance. Zero-value sides get no legend row (no more "Hold 0%" noise), the rating word is visible in both branches and can never cross the ring (it wraps to two balanced lines and steps the font down), the three-segment dashed bracket became one low-contrast curve with the upside pill parked beside the average chip, a target-less chart is titled "Price Range" with an honest "no price targets published" line, and the 52-week position band is painted up to a slim vertical handle.
- **🧩 Version 5.3 — six new catalog assets:** Gold (XAUT), Silver (KAG), Microsoft (MSFTX), Anthropic (ANTX), IBM (IBMX) and SpaceX (SPCXB) joined the catalog; MSFTX/IBMX/SPCXB/ANTX map to MSFT/IBM/SPCX/ANT for the full "Analyst Forecast" card, XAUT and KAG stay on the crypto path, all six got local square 250×250 icons, and `promptBuilder.js` stayed untouched.
- **🚀 Version 5.4 — Intel, a chart-values table and a rebuilt PDF engine:** 1) **Intel xStock (INTCX)** joined the catalog; its CoinGecko id is `intel-xstock` (the TrustWallet page path maps to no CoinGecko id), CoinPaprika has no listing (`cp: null`), and its only spot venue is KuCoin — so the chart pins `KUCOIN:INTCXUSDT` (verified through the TradingView scanner) and the analyst forecast comes from TipRanks/CNN via the INTCX→INTC mapping. 2) A **"Chart Values" table** sits right beside the forecast gauge (stacked under 900px) repeating the exact figures the gauge draws — current price, three targets, upside-to-average and the 52-week range — with pin-matching colors, mono digits and a per-row source chip (TipRanks/CNN); a row whose field was never published is simply not built. 3) The **PDF engine was rewritten**: `html2canvas-pro` replaces the stale 1.4.1 build (modern CSS + glass panels render correctly), JPEG output at 0.92 quality (several times smaller), true A4 slicing with 8mm margins and a symbol/date/page-number footer, a dynamic scale capped at 16,000px (fixes blank PDFs on iOS), a `document.fonts.ready` wait (fixes baked fallback fonts), and on failure the browser's own print dialog is the fallback instead of the Persian-mangling text PDF.

- **📊 Version 5.5 — Binance RWA fundamentals, the SEPA trend checklist and three new prompt blocks:** 1) A new `js/services/rwa.js` reads the underlying equity straight from Binance's public, keyless RWA API (`www.binance.com/bapi/defi/…`, which answers with `access-control-allow-origin: *`, so the browser calls it directly — no CORS proxy, no key): **P/E, dividend yield, equity market cap, average volume, the 52-week band, the token's own market cap and the US equity session state** (closed reason + next open time). Versioned `sessionStorage` caches (12 h list, 5 min fundamentals, 2 min status), an 8 s timeout and **no retry**; any failure only removes that chip and never reaches the rest of the pipeline. 2) The forecast card's **52-week range now comes from that API and overrides the text-scanned CNN figure** (CNN stays as the fallback), and the row's source chip reads `Binance RWA` — the most fragile Jina step is now off the critical path. 3) **`computeTrendTemplate()`** scores Minervini's 8 conditions (new SMA150, plus a Stage 1–4 verdict); a condition the candle window cannot answer stays `unknown`, relative strength is never guessed, and below 50 candles (ANTX) the card is not built at all. 4) Three optional prompt blocks: `TOKENIZED-EQUITY FUNDAMENTALS` (500-char cap), `SEPA TREND TEMPLATE` (700) and `ANALYSIS INSTRUCTIONS` (1200, long-term only — triangulated valuation with Bull/Base/Bear plus an invalidation level each, the structural risk of a tokenized equity, and the smart-money framing for crypto). If the message would pass ~9,000 characters, the live-search block is what shrinks first. 5) With `binance.com/bapi` blocked the run still completes (CNN fallback, no chips, no fatal error), and the new chips and card paginate correctly in the PDF export and in Persian RTL.

- **🧩 Version 5.6 — five new bStocks (Coinbase, Palantir, Netflix, AMD, Oracle):** 1) `COINB`, `PLTRB`, `NFLXB`, `AMDB` and `ORCLB` joined the catalog; all five Binance spot pairs answer price and daily candles (160, 167, 131, 174 and 145 bars respectively), so the market path, the indicators and the TradingView widget (`BINANCE:<T>USDT`) work with no change to `market.js`. Each CoinGecko id came from `/search` and was confirmed through `/coins/markets` (bStock slugs are not uniform), and CoinPaprika lists only `PLTRB` and `AMDB` — the other three carry `cp: null`. 2) The `assetType === 1` filter in `rwa.js` was corrected: a row whose symbol is exactly the catalog token is accepted whatever its `assetType` (NFLXB is `assetType=null` in Binance's list and would otherwise have had no fundamentals at all), while non-exact rows still require `assetType === 1` so funds and indices (SPYB/QQQB, value 3) cannot impersonate an equity; precedence is "exact match › assetType=1 › EVM chain". 3) Five entries were added to `TOKENIZED_STOCKS`, with each underlying read from the source's own field rather than derived by dropping the B suffix (the same list contains the traps MUB→MU, NUB→NU, GSB→GS, CRMB→CRM). 4) Five local 256×256 PNG icons were generated; because `bstocks.finance` answers 403 to this machine, each logo's source is the official listing image on CoinGecko. 5) Exactly those five catalog rows were added (125 total) — `i18n.js`, `http.js`, the PDF engine, the ~9,000-character prompt guard and the `sessionStorage` cache shapes are untouched, and a BTC run still issues zero `/bapi/` requests.

- **🧩 Version 5.7 — a full CoinPaprika id audit and a panel-internal relative strength for condition 8:** 1) Every `cp` value was re-checked one by one with `GET /v1/tickers/<id>`. Four ids that now answer 404 (`ton-toncoin`, `apxp-apex-protocol`, `ftn-fasttoken`, `x-x-empire`) and one that resolves to the wrong coin (`ip-story` returns symbol `DATA`, not Story's `IP`) were dropped to `cp: null` — a wrong id is worse than no id, because it prices the panel with somebody else's ticker. 2) The six stock rows that had no `cp` now point at a proxy listing: Paprika groups tokenised assets by **underlying company**, so COINB/NFLXB/ORCLB/ANTX/INTCX/TTWO take the same company from another issuer (xStocks first, then Coinbase), and all six accepted ids sit within 3% of their own venue price (e.g. NFLXX $62.50 against Binance NFLXB $62.37). 3) The trap that governed this pass: the free Paprika tier answers **402** when quota runs out, and 402 means "asked too often", not "does not exist" — no id was recorded as absent on a 402, only on a 404. 4) Minervini's eighth condition no longer reads `unknown` for every equity: a new `js/services/relstrength.js` issues **one** batched CoinGecko call (`/coins/markets?...&price_change_percentage=200d` over the 23 tokenized-stock rows) and returns the asset's percentile rank of its 200-day return inside that set (SPYX stays in the universe as the market benchmark), cached for 12 h under the versioned key `rs:v1:panel`. The card and the prompt both label it as a panel-internal percentile, explicitly not the IBD RS rating. 5) Cryptocurrencies such as BTC trigger no RS request at all and keep `unknown`, and an asset without a 200-day figure (the young bStocks, ANTX, TTWO) gets no invented number either. The percentile is printed in the row detail and survives the prompt block's compact fallback; `PROMPT_CHAR_BUDGET = 9000`, the `market.js` price/kline paths, `rwa.js`'s ranked map, the PDF engine and the 125-row catalog size are untouched.

- **🔧 Version 5.7.1 — one dead id corrected and one Persian typo:** an independent audit from another network showed the TTWO id chosen in 5.7 (`ttwoc-take-two-interactive-software-coinbase-tokenized-stock`) answers 404 on `/v1/tickers`. The live one is `ttwoc-take-two-interactive-software-inc-tokenized-stock-coinbase` (200, symbol TTWOC, $222.93 against $222.73 for the NASDAQ underlying on Yahoo = +0.09%), and the fallback was verified end to end: with every other host refused, `market.js` priced the row from CoinPaprika through that id. Root cause worth remembering — Paprika's tokenized-stock ids are not uniform (Alphabet is `googlc-alphabet-coinbase-tokenized-stock`, Take-Two carries `inc` and ends `-tokenized-stock-coinbase`), so each id must be resolved with `GET /v1/search/?q=…&c=currencies` and confirmed with `/v1/tickers/<id>`, never pattern-guessed. The eight ids that could not be quoted during the shared-IP hard cap (402, `hard_limit: 25k request`) were then re-probed: seven answered 200 with a live quote inside 0.1% of their own venue and were left untouched; `ibmx-international-business-machines-tokenized-stock-xstock` still appears in `/v1/coins` but is flagged `is_active:false` and its ticker 404s, so it became `cp: null`. A missing word-space in the Persian `ttRsProxy` string was also fixed.

---
## 🆕 What's new in Version 4 (live web search):
- **🔎 Live web search from official sources only:** a fully independent service in `js/services/websearch.js` fires three `site:`-restricted queries at Jina (`s.jina.ai`) in parallel with the other pipeline steps. Results come only from Yahoo Finance (`finance.yahoo.com/quote`), Barchart (`barchart.com/crypto/quotes`) and Perplexity Finance (`perplexity.ai/finance`), always with US region and English (`gl=US&hl=en`) regardless of the UI language.
- **🧠 A "today" analysis instead of a generic one:** the results are injected into the OpenRouter prompt as a structured `LIVE WEB SEARCH RESULTS` block that carries 8 mandatory WEB DATA USAGE RULES — merge the fresh findings with the panel's technical values and date the report to today, report both numbers when a live quote disagrees with the panel snapshot, prefer items from the last 72 hours, attribute every web-sourced claim to its source (e.g. "(per Barchart)"), and finish with a Sources list containing only the URLs actually used.
- **🃏 New "Live Web Search" result card:** source badge, clickable title, snippet and optional date. It is sanitized exactly like the news card (`textContent` + `safeHref` + DOMPurify). A URL allowlist re-filters every item inside the service, so an engine leak (a page for a different symbol) never reaches the card or the prompt.
- **🔑 Optional "Web Search API Key (Jina)" field:** placed right under the OpenRouter key, with the same show/hide eye toggle. It persists in `localStorage` under `websearch_api_key`, completely separate from `openrouter_api_key`. Get a free key at [dashboard.jina.ai](https://dashboard.jina.ai).
- **🛡 Non-fatal by design:** with no key no request is sent at all; an invalid key or a rate limit only marks the search step as failed and toasts a localized notice, while every other card behaves exactly as before. The search never blocks the Binance/CoinGecko/CoinPaprika/OpenRouter requests and no public CORS proxy is ever used, because that would leak the key.
- **💳 Approximate cost:** each analysis issues 3 queries and each query is billed a flat ~10,000 Jina tokens, so an analysis costs roughly 30,000 Jina tokens. The free 10M-token tier covers 300+ analyses. *(From Version 5 this is 5 queries for stocks and 4 for crypto — see the Version 5 section for the current numbers.)*

- **⌨️ The AI report types itself in live:** the report is fetched from OpenRouter with `stream: true` over SSE and each chunk is painted as it arrives (intermediate renders coalesce to ~150 ms), so you no longer stare at an empty card for minutes. If the stream stops halfway, the text that was already written is kept and an honest notice is appended ("The report stream stopped before it finished…"); the Copy/PDF buttons stay disabled while it writes.
- **🔗 The Sources list became chips:** the URLs at the end of the AI report are extracted, cleaned and deduped, then rendered as colored pills reusing the search-card source palette; long paths truncate with an ellipsis and keep the full URL in `title`. Combined with `overflow-wrap: anywhere`, a long English URL can no longer escape a Persian card or overflow the page on mobile.

---
## 🆕 What's new in Version 3 (complete redesign):
- **🎨 Modern UI:** Glassmorphism design with dark/light themes, micro-interactions, skeleton loaders, staggered card reveals and button ripple effects.
- **🌐 Fully bilingual (Persian/English):** Simultaneous RTL and LTR support with a single toggle — coin names, the page title and every view re-render on switch.
- **📊 Advanced indicators:** Beyond RSI and MACD, it now computes Bollinger Bands, Stochastic, ADX, ATR, OBV, VWAP, Ichimoku, Fibonacci retracement and Volume Profile (POC/VAH/VAL).
- **💸 Dynamic precision for ultra-low prices:** a single shared `formatPrice` in `js/format.js` replaced the two divergent copies (one in the UI, one in the prompt builder) that both hardcoded `toFixed(8)` and a whitelist of "cheap" symbols. Decimal places are now derived from the magnitude so four significant digits always stay visible: BABYDOGE at 3.13e-10 renders `$0.0000000003135` in the price widget, indicator chips, support/resistance, Fibonacci levels and the AI prompt instead of `$0.00000000`, falling back to scientific notation below 1e-18.
- **🔗 Three-layer data fallback:** Binance → CoinGecko → CoinPaprika with automatic degradation (fixes Binance browser CORS blocking).
- **🧩 Modular architecture:** Before this redesign all logic lived in a single legacy `script.js` of 3,916 lines. That first-generation file has since been deleted and no longer ships in the repository — what exists today is 15 small ES modules (services / analysis / UI) totalling roughly 3,350 lines. jQuery and Select2 were removed as well and replaced with an accessible, searchable custom combobox.
- **🔒 Security & robustness:** The API key is read only from the "OpenRouter API Key" field in the UI and persisted in your own browser — no key is ever shipped in code or the repository. AI markdown is sanitized with DOMPurify, every request has an AbortController timeout, and OpenRouter failures are mapped to precise, localized errors (INVALID_KEY / NO_CREDITS / RATE_LIMIT).
- **🧵 Auto-continue for long reports:** every request is sent with `max_tokens: 8192`; when the model cuts the answer at its output limit (`finish_reason: "length"`), the dashboard appends the partial answer as an assistant turn and asks the same conversation to continue — up to 2 extra requests — then stitches the pieces with no separator so a sentence, table row or heading is never split. If the report is still incomplete, what was produced is shown as-is with a localized notice added: "The response stayed incomplete because of the model's output length limit…".

---
## ⚠️ Known limitations (on-chain data):
The panel talks only to free, key-less APIs, so some chain-level metrics genuinely do not exist for every asset:

- **🔗 UTXO-only metrics:** NVT ratio, hash rate, network difficulty, active addresses and transaction volume are available only for UTXO chains (BTC, LTC, DOGE, DASH, ZEC, XMR) and ETH. Smart-contract platforms (TRON, Solana, Cardano, Polkadot) and tokenized stocks (xStock) have no free source for these numbers.
- **🧩 "Not applicable" panel:** for those assets the UI shows an informational panel — in Persian or English — naming exactly which metric is missing and why, instead of an empty table or a misleading zero.
- **📈 Mayer Multiple for every asset:** Mayer is price ÷ 200-day moving average, so it is computed for any asset with at least 200 days of price history, regardless of on-chain availability.
- **⛏ Puell Multiple:** built from daily miner revenue, so it is meaningful for Bitcoin only. No free feed exposes the 365-day issuance average, and the card reports "no data" rather than a fabricated constant.
- **🤖 Prompt guardrail:** the analysis prompt explicitly lists the metrics that were not computed for the selected asset and instructs the model not to invent values, not to quote them from elsewhere, and not to read missing data as network weakness.
- **🏦 Binance RWA scope (v5.5):** equity fundamentals are read only for symbols mapped in `TOKENIZED_STOCKS`; a cryptocurrency triggers no RWA request at all. On-chain `totalHolders` is not published for the xStock wrappers (only for some other listings of the same company), so the chip is simply absent instead of borrowing a different token's holder count. The open/closed chip follows the **US equity session**, not the token's tradability — the token keeps trading off-hours while the exchange is shut.

---
## 🏗 Project structure (v5):
```
index.html              semantic RTL/LTR shell: settings form, pipeline, results grid
style.css               design-token system (CSS vars, data-theme), glass cards, components
js/
  main.js               orchestrator: state + 6-step analysis pipeline
  config.js             guarded localStorage persistence (API key / search key / theme / language)
  i18n.js               Persian & English dictionaries + localized chrome (title, aria-labels)
  catalog.js            36 AI models, 125 assets (cryptocurrencies + tokenized stocks)
  format.js             one shared price formatter — dynamic precision down to 1e-18
  services/
    http.js             fetchJson with AbortController timeouts + non-JSON 200 guard
    market.js           price + klines: Binance (data-api.binance.vision) → CoinGecko → CoinPaprika
    ai.js               OpenRouter chat completions + error-code mapping + auto-continue on "length"
    blockchain.js       chain stats, network metrics (NVT/Mayer), news, Fear & Greed
    websearch.js        Jina live search: 5 (stock) / 4 (crypto) site-restricted queries, URL allowlist, never throws
    forecast.js         Jina Reader analyst forecast: TipRanks + CNN price targets, snippet fallback, never throws
    rwa.js              Binance public RWA (keyless, CORS-open): equity fundamentals, 52-week band, US session state
    relstrength.js      One batched CoinGecko 200d call → panel-internal RS percentile for SEPA condition 8
  analysis/
    indicators.js       RSI, MACD, SMA/EMA (incl. SMA150), Bollinger, Stochastic, ADX, ATR, OBV, VWAP,
                        Ichimoku, Fibonacci, Volume Profile, support/resistance, Minervini trend template
    promptBuilder.js    localized short/long-term analysis prompts + LIVE WEB SEARCH RESULTS block
  ui/
    fx.js               theme toggle, ripple, scroll reveal, toast system, icon fallback
    combo.js            accessible search combobox (replaces jQuery Select2)
    views.js            renderers + DOMPurify/XSS sanitizer + safe link filtering
    widgets.js          TradingView advanced-chart embed
```

**Running the unit tests:** `node --test tests/trend-template.test.mjs` (or `npm test`). The site itself
remains plain static files; `package.json` exists only so Node can import the ES modules directly.

**Hosting:** the site is plain static files (no build step) published via GitHub Pages at
https://imotb.github.io/ai-crypto-analysis — just push to the repository; no manual deployment is needed.

---
## 🚀 User guide (important):
**To use the panel you need an API key from the OpenRouter service.**

### Step 1: Create an API key in OpenRouter
- Go to the [OpenRouter.ai](https://openrouter.ai) site and create a free account.
- After logging in, go to the [API Key Settings](https://openrouter.ai/settings/keys) page.
- Click the `Create API Key` button, choose a name for your key (e.g. Crypto Panel) and create it.
- Copy the generated key. It will look something like `sk-or-v1-61837r92b5aa3…`.
- In the OpenRouter panel, open the [Training, Logging, & Privacy](https://openrouter.ai/settings/privacy) section and enable the first three options in the Privacy Settings menu.

### Step 2: Using the Analysis Panel
###### Now that you have the key, you are only a few clicks away from an analysis:
- Visit the Crypto Analysis Panel: https://imotb.github.io/ai-crypto-analysis
- Paste the key you copied into the `OpenRouter API Key` box. The key is stored only in your own browser and the same box is auto-filled from it on every visit.
- **(Optional, Version 4)** Put a Jina key in the `Web Search API Key (Jina)` box to merge live official-source data into the report. It is stored in your browser under `websearch_api_key`, separate from the OpenRouter key, and leaving it empty only switches the search step off. Create one at [dashboard.jina.ai](https://dashboard.jina.ai).
- Select the AI model you want to analyze with from the list.
- Select the cryptocurrency you want to analyze from the list.
- Finally, choose the analysis type and wait for the AI to prepare the full report for you.

### Step 3: Create an API Key on Jina (Optional)
- Go to [jina.ai](https://jina.ai/api-dashboard) and create a free account.
- Once logged in, navigate to the [API Key Settings](https://jina.ai/api-dashboard/key-manager) page.
- Copy the generated API key. It will look something like `jina_9••••••--8uVK`.
- Enter the Jina key into the `Web Search API Key (Jina)` field in the [Analysis Panel](https://imotb.github.io/ai-crypto-analysis/) to incorporate real-time news and prices from official sources into your analysis.
---
## ⚠️ Important notes:
- Protect your **API key** like a password and do not share it with anyone.
- If you get an **Invalid API Key** error, make sure the key you entered is correct.
- If you get a **Rate Limit Exceeded** error, wait a few minutes and try again.
- A **web search** failure never stops an analysis: an invalid Jina key, a rate limit or an `s.jina.ai` outage only puts the search card in its failed state, and the AI report is produced from panel data alone.
- If you are offline you will see a "Network unavailable" message, and the chart and indicators already on screen are not discarded.
- To use more advanced AI models (Claude Opus, GLM, Grok and Gemini non-free tiers) you need to [purchase API credits](https://openrouter.ai/settings/credits) from OpenRouter.

#### ⭕️ The analyses provided by this panel are for informational and educational purposes only and must not be considered financial advice. The cryptocurrency market is volatile. Always do your own research before making any investment decision.

---

## 📜 License
This project is licensed under the [MIT License](https://github.com/imotb/ai-crypto-analysis/raw/refs/heads/main/LICENSE).
