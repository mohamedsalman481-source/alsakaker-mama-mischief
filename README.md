# السكاكر — مقالب مع ماما / Mama Mischief

آخر نسخة من اللعبة، بالغلاف الجديد والألوان المبهجة، عربي وإنجليزي ودعم اللمس للموبايل.

## الرفع على GitHub Pages

1. فك ضغط الملف على جهازك.
2. أنشئ Repository جديدًا على GitHub.
3. ارفع **محتويات المجلد** إلى المستودع، وليس ملف ZIP نفسه. يجب أن يكون `index.html` ظاهرًا مباشرة في جذر المستودع، ومعه مجلد `assets` وملفات JavaScript وCSS. حافظ على أسماء الملفات وترتيب المجلدات.
4. افتح **Settings → Pages**.
5. في **Source** اختر **Deploy from a branch**.
6. اختر فرع **main** والمجلد **/(root)**، ثم اضغط **Save**.
7. بعد اكتمال النشر، افتح رابط اللعبة الذي يظهر في صفحة Pages.

لا تحتاج اللعبة إلى build أو API keys أو تثبيت مكتبات لتعمل على GitHub Pages.

الدليل الرسمي: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## التشغيل محليًا

من داخل مجلد اللعبة، شغّل:

```sh
python3 -m http.server 8000
```

ثم افتح http://localhost:8000/ . على Windows يمكن استخدام `py -m http.server 8000`.

شغّل اللعبة من خادم HTTP؛ النقر المزدوج على `index.html` وحده لا يكفي بسبب JavaScript modules.

## المحتويات

- `index.html`: صفحة اللعبة.
- `style.css` و`theme.css`: التصميم والألوان الجديدة ونسخة الموبايل.
- `main.js`: التحكم والواجهة والحفظ المحلي.
- `core.js`: قواعد اللعبة والذكاء الاصطناعي.
- `data.js`: المراحل والوصفات.
- `renderer.js`: الرسم والتحريك والمؤثرات.
- `audio.js`: الموسيقى والمؤثرات الأصلية.
- `i18n.js`: العربي والإنجليزي.
- `assets/`: الغلافان وجميع الشخصيات والخلفيات والأدوات والخط.
- `tests/` و`scripts/`: اختبارات وأدوات التطوير.
- `DEVELOPER-GUIDE.md`: شرح اللعب والكود بالتفصيل.
- `AUDIO-CREDITS.md`: معلومات الموسيقى وترخيصها.

التقدم محفوظ على نفس الجهاز والمتصفح والموقع. فتح نسخة GitHub Pages لا ينقل تلقائيًا تقدم النسخة المستضافة على موقع آخر.

## اختبارات المطوّر

باستخدام Node.js 22 أو أحدث:

```sh
npm test
npm run check
```

لا يلزم `npm install`؛ الاختبارات تستخدم أدوات Node.js المدمجة.

## English quick start

Extract the ZIP and upload its contents to the repository root. Keep `index.html` at the top level beside `assets/` and all JavaScript/CSS files. In Settings → Pages, select Deploy from a branch, `main`, and `/(root)`, then Save. No build step or API keys are required. For local play, serve this directory over HTTP rather than opening the HTML file directly.

The complete Arabic/English game, eight episodes, all artwork, original audio, source files and tests are included. The playable source and assets match the latest published cover-and-colour update; only the export folder layout and development paths were adapted for root-level GitHub Pages hosting.
