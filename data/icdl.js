// فناوری اطلاعات (ICDL) — نسخه مصور و کامل
// منبع: extracted/omomi1/ICDL/118.pdf & extracted/omomi1/ICDL/1 EXCEL/20.pdf
// تعداد سوالات تستی: 118 سوال | تعداد فصل‌ها: 6

window.LESSON_ICDL = {
  "id": "icdl",
  "title": "فناوری اطلاعات (ICDL)",
  "englishTitle": "ICDL & Office",
  "sourceFile": "extracted/omomi1/ICDL/118.pdf & extracted/omomi1/ICDL/1 EXCEL/20.pdf",
  "totalPages": 37,
  "courseIntro": "دوره جامع «فناوری اطلاعات و مهارت‌های هفت‌گانه (ICDL)» یکی از پرتکرارترین دروس عمومی آزمون‌های استخدامی کشور است که تسلط عملی و مفهومی بر سخت‌افزار، سیستم‌عامل، آفیس و اینترنت را می‌سنجد. در این درس‌نامه ۶ فصلی، به ترتیب به مفاهیم پایه IT و شبکه‌ها (همراه با مرور کاربردی مفاهیم پایگاه‌داده Access ویژه آزمون استخدامی)، مدیریت فایل و میانبرهای ویندوز، واژه‌پرداز Word، صفحه‌گسترده Excel و فرمول‌نویسی، ارائه مطلب PowerPoint و در نهایت اینترنت، ایمیل و امنیت پایه می‌پردازیم تا با دیدی دقیق و تست‌محور برای تمام سؤالات استاندارد و تله‌های نسخه‌های قدیمی/جدید آفیس آماده باشید.",
  "topics": [
    {
      "id": "icdl-concepts",
      "title": "مفاهیم پایه IT، سخت‌افزار، حافظه‌ها و شبکه‌ها",
      "icon": "💻"
    },
    {
      "id": "icdl-windows",
      "title": "ویندوز، مدیریت فایل و میانبرهای کلیدی",
      "icon": "🪟"
    },
    {
      "id": "icdl-word",
      "title": "واژه‌پرداز Word (قالب‌بندی، سبک‌ها و میانبرها)",
      "icon": "📝"
    },
    {
      "id": "icdl-excel",
      "title": "صفحه‌گسترده Excel (آدرس‌دهی، فرمول‌ها و توابع)",
      "icon": "📊"
    },
    {
      "id": "icdl-powerpoint",
      "title": "ارائه مطلب PowerPoint (اسلاید مستر، انیمیشن و نمایش)",
      "icon": "📽️"
    },
    {
      "id": "icdl-internet",
      "title": "اینترنت، مرورگرها، ایمیل و امنیت پایه",
      "icon": "🌐"
    }
  ],
  "lessons": [
    {
      "topicId": "icdl-concepts",
      "lessonId": "icdl-concepts",
      "title": "۱. مفاهیم پایه فناوری اطلاعات (IT)، سخت‌افزار، حافظه‌ها، شبکه‌ها و مبانی Access",
      "summary": "درگاه‌ها، سلسله‌مراتب حافظه‌ها (Cache/RAM/ROM)، واحدهای نرخ انتقال، مقایسه LAN/MAN/WAN و Intranet/Extranet و مفاهیم پرکاربرد Access در آزمون استخدامی.",
      "readTime": "۸ دقیقه",
      "intro": "سؤالات مفاهیم پایه در آزمون‌های استخدامی معمولاً از سه محور اصلی طرح می‌شوند: سخت‌افزار و حافظه‌ها (به‌ویژه مقایسه سرعت و ظرفیت Cache، RAM و ROM و شناخت درگاه‌ها)، شبکه‌های کامپیوتری (تفکیک LAN/WAN و Intranet/Extranet/Internet و واحد bps) و چند نکته کلیدی از پایگاه داده Microsoft Access (Table، Query، Form، Report و Relationship). در این فصل همه این موارد را در قالب جداول مقایسه‌ای سریع مرور می‌کنیم.",
      "objectives": [
        "مقایسه دقیق سرعت دسترسی، ظرفیت و ماندگاری حافظه‌های Cache، RAM، ROM و حافظه‌های جانبی و شناخت درگاه‌های رایج مانند USB، VGA و HDMI",
        "تفکیک شبکه‌های LAN/MAN/WAN، پروتکل‌های ارتباطی، واحد نرخ انتقال اطلاعات (bps) و تفاوت Internet، Intranet و Extranet",
        "شناخت اجزای اصلی پایگاه داده Access (جدول، پرس‌وجو، فرم، گزارش، رابطه و کنترل‌های Combo Box / Check Box) ویژه تست‌های استخدامی"
      ],
      "content": "<h4>سلسله‌مراتب حافظه‌ها در کامپیوتر</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>نوع حافظه</th><th>سرعت دسترسی</th><th>ظرفیت</th><th>ماهیت / ماندگاری با قطع برق</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>Cache (کش)</strong></td><td><strong>بسیار بالا</strong> (نزدیک به CPU)</td><td>بسیار کم (KB تا چند MB)</td><td>فرّار — رفع اختلاف سرعت بین <code>CPU</code> و <code>RAM</code></td></tr><tr><td dir=\"ltr\"><strong>RAM (حافظه اصلی)</strong></td><td>بالا</td><td>متوسط (چند GB)</td><td>فرّار (خواندنی/نوشتنی) — پاک شدن با قطع برق</td></tr><tr><td dir=\"ltr\"><strong>ROM / EPROM</strong></td><td>متوسط</td><td>کم</td><td>غیرفرّار (فقط‌خواندنی در کار عادی) — نگهداری <code>BIOS</code></td></tr><tr><td><strong>حافظه جانبی (HDD/SSD)</strong></td><td>کمتر از RAM</td><td>بسیار زیاد (GB تا TB)</td><td>غیرفرّار — ذخیره‌سازی دائمی فایل‌ها و سیستم‌عامل</td></tr></tbody></table></div><div class=\"exam-tip\"><strong>🎯 نکته پرتکرار درگاه‌ها:</strong> دستگاه‌هایی مانند <span dir=\"ltr\">Webcam</span>، <span dir=\"ltr\">Printer</span>، <span dir=\"ltr\">Keyboard</span>، <span dir=\"ltr\">Mouse</span> و <span dir=\"ltr\">DVD Drive</span> اکسترنال قابلیت اتصال از طریق درگاه <strong><span dir=\"ltr\">USB</span></strong> را دارند؛ اما <strong>مانیتور</strong> به‌طور استاندارد برای انتقال تصویر به درگاه‌های تصویری مانند <strong><span dir=\"ltr\">VGA</span>، <span dir=\"ltr\">DVI</span> یا <span dir=\"ltr\">HDMI</span></strong> متصل می‌شود.</div><h4>شبکه‌ها و واحدهای انتقال اطلاعات</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>مفهوم</th><th>دامنه / تعریف دقیق</th><th>مثال کاربردی</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>LAN</strong></td><td>شبکه محلی (<span dir=\"ltr\">Local Area Network</span>) — محدوده کوچک</td><td>خانه، دفتر کار یا یک ساختمان برای اشتراک فایل و چاپگر</td></tr><tr><td dir=\"ltr\"><strong>WAN</strong></td><td>شبکه گسترده (<span dir=\"ltr\">Wide Area Network</span>) — شهرها/کشورها</td><td>اینترنت بزرگ‌ترین نمونه شبکه WAN</td></tr><tr><td dir=\"ltr\"><strong>Wi-Fi</strong></td><td>روش رایج اتصال بی‌سیم دستگاه‌ها (موبایل/لپ‌تاپ) به شبکه محلی</td><td>اتصال گوشی همراه به مودم وای‌فای محل کار</td></tr><tr><td dir=\"ltr\"><strong>Intranet</strong></td><td>شبکه خصوصی داخلی یک سازمان بر پایه پروتکل اینترنت</td><td>پورتال داخلی کارمندان یک اداره</td></tr><tr><td dir=\"ltr\"><strong>Extranet</strong></td><td>بخشی از اینترانت داخلی که برای کاربران خارجی مجاز باز است</td><td>سامانه دسترسی مشتریان، شرکا یا فروشندگان به وب‌سایت داخلی شرکت</td></tr><tr><td dir=\"ltr\"><strong>bps</strong></td><td>بیت بر ثانیه (<span dir=\"ltr\">bits per second</span>) — <strong>واحد نرخ انتقال اطلاعات</strong></td><td>پهنای باند و سرعت اینترنت (مثلاً <span dir=\"ltr\">100 Mbps</span>)</td></tr></tbody></table></div><h4>مرور سریع Microsoft Access (ویژه آزمون‌های استخدامی)</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>ابزار / مفهوم</th><th>کاربرد اصلی در Access</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>Table (جدول)</strong></td><td>محل اصلی ذخیره‌سازی داده‌ها در قالب سطر (رکورد) و ستون (فیلد)</td></tr><tr><td dir=\"ltr\"><strong>Query (پرس‌وجو)</strong></td><td>فیلتر، جستجو و ترکیب داده‌ها؛ در کنار <code>Table</code> منبع داده برای <code>Report</code> است</td></tr><tr><td dir=\"ltr\"><strong>Form (فرم)</strong></td><td>مناسب‌ترین واسط برای <strong>ورود، ویرایش و نمایش</strong> کاربرپسند داده‌ها</td></tr><tr><td dir=\"ltr\"><strong>Report (گزارش)</strong></td><td>قالب‌بندی و چاپ خروجی داده‌ها (منبع داده آن <code>Table</code> و <code>Query</code> است)</td></tr><tr><td dir=\"ltr\"><strong>Relationship</strong></td><td>تعیین و برقراری ارتباط بین جداول مختلف بر اساس فیلد کلیدی</td></tr><tr><td dir=\"ltr\"><strong>Combo Box / Check Box</strong></td><td><code>Combo Box</code>: انتخاب <strong>فقط یک</strong> گزینه از چند گزینه؛ <code>Check Box</code>: انتخاب <strong>چند مورد</strong> (به‌صورت تیک)</td></tr><tr><td dir=\"ltr\"><strong>Text / Memo</strong></td><td>در نسخه‌های جدید به‌ترتیب <code>Short Text</code> (تا ۲۵۵ کاراکتر) و <code>Long Text</code> (تا حدود ۶۵,۵۳۵ کاراکتر نمایشی و بسیار بزرگ‌تر از Text)</td></tr></tbody></table></div>",
      "diagrams": [],
      "examples": [
        {
          "title": "تحلیل انتخاب حافظه مناسب و واحد نرخ انتقال",
          "problem": "در یک سیستم کامپیوتری: الف) کدام حافظه برای کاهش تأخیر زمانی بین پردازنده (CPU) و RAM به کار می‌رود؟ ب) اگر سرعت یک لینک اینترنت برابر با 8 Mbps باشد، واحد استاندارد نرخ انتقال اطلاعات چیست؟",
          "solution": "الف) حافظه نهان یا Cache: بین CPU بسیار سریع و RAM نسبتاً کندتر قرار می‌گیرد؛ ظرفیت کمی دارد اما سرعت دسترسی آن از RAM بسیار بیشتر است.\nب) واحد نرخ انتقال اطلاعات «بیت بر ثانیه» (bps) است. توجه کنید که بایت بر ثانیه (Bps) برای نمایش سرعت دانلود فایل در برخی نرم‌افزارها استفاده می‌شود و 1 Bps = 8 bps است، اما واحد استاندارد نرخ انتقال داده در تست‌های ICDL همان بیت بر ثانیه (bps) است.",
          "takeaway": "هر زمان در تست «سرعت بالا + ظرفیت کم + بین CPU و RAM» را دیدید، پاسخ بی‌درنگ Cache است؛ و هرگاه «واحد نرخ انتقال اطلاعات» پرسیده شد، پاسخ بیت بر ثانیه (bps) است."
        },
        {
          "title": "تفکیک Intranet، Extranet و ابزارهای Access",
          "problem": "شرکتی دارای یک وب‌سایت داخلی است که فقط کارمندان آن دسترسی دارند، اما بخشی از آن را برای مشاهده فاکتورها در اختیار مشتریان منتخب قرار داده است. همچنین برای طراحی صفحه‌ای جهت ورود اطلاعات توسط کارمند، از کدام شیء Access استفاده می‌شود؟",
          "solution": "بخش داخلی ویژه کارمندان همان Intranet است؛ اما بخشی که برای کاربران خارجی مجاز (مشتریان، شرکا یا تأمین‌کنندگان) قابل دسترسی شده است، Extranet نامیده می‌شود.\nدر Access نیز واسط گرافیکی استاندارد برای ورود، نمایش و ویرایش داده‌ها Form است، در حالی که Table و Query به‌عنوان منبع داده برای تهیه Report به کار می‌روند.",
          "takeaway": "کلیدواژه Extranet در آزمون‌ها «بخشی از شبکه داخلی + دسترسی محدود برای مشتریان/شرکا» است. در Access: ورود داده = Form، منبع گزارش = Table و Query، ارتباط جداول = Relationship."
        }
      ],
      "recap": [
        "حافظه Cache دارای بالاترین سرعت دسترسی و کمترین ظرفیت نسبت به RAM و حافظه جانبی است تا گلوگاه CPU–RAM را کاهش دهد.",
        "درگاه USB برای لوازم جانبی عمومی (پرینتر، وب‌کم، درایو نوری اکسترنال) است؛ مانیتور از درگاه‌های VGA/DVI/HDMI استفاده می‌کند.",
        "LAN شبکه محلی (ساختمان/اداره)، Extranet دسترسی کنترل‌شده مشتریان به شبکه داخلی، و bps واحد نرخ انتقال اطلاعات است.",
        "در Access: ابزار Form برای ورود/ویرایش داده، Relationship برای ارتباط جداول، Combo Box برای تک‌انتخاب و Check Box برای چندانتخاب به کار می‌رود."
      ]
    },
    {
      "topicId": "icdl-windows",
      "lessonId": "icdl-windows",
      "title": "۲. ویندوز، مدیریت فایل‌ها، پسوندها و کلیدهای میانبر کلیدی",
      "summary": "عناصر محیط ویندوز (Taskbar/Icon/درایوها)، رفتار کلیک و تغییر نام، نصب فونت، فایل‌های اجرایی و فشرده، و جدول کامل میانبرهای ویندوز.",
      "readTime": "۷ دقیقه",
      "intro": "بخش ویندوز در ICDL بر مهارت‌های روزمره کار با پنجره‌ها، فایل‌ها و پوشه‌ها متمرکز است؛ اما در آزمون‌های استخدامی بیشترین تله‌ها روی پسوند واقعی فایل‌ها (مثل Filename.txt.exe)، میانبرهای مدیریت پنجره و حذف دائمی فایل‌ها (Shift+Delete)، نام‌گذاری پیش‌فرض درایوها و مسیر نصب فونت در ویندوز طراحی می‌شوند.",
      "objectives": [
        "شناخت اجزای اصلی رابط گرافیکی ویندوز (Taskbar، Icon، کلید Windows و نام‌گذاری درایوهای محلی با شروع از C)",
        "تشخیص پسوند واقعی فایل‌ها (فایل اجرایی .exe/.com در برابر فایل فشرده .rar/.zip) و مسیر نصب فونت در Control Panel",
        "تسلط بر کلیدهای میانبر پرتکرار مدیریت پنجره، تغییر نام، انتخاب، Undo/Redo و حذف دائمی فایل بدون رفتن به سطل بازیافت"
      ],
      "content": "<h4>عناصر کلیدی محیط ویندوز و مدیریت فایل</h4><ul><li><strong>نوار وظیفه (<span dir=\"ltr\">Taskbar</span>):</strong> برنامه‌های در حال اجرا را نمایش می‌دهد؛ کلید <strong><span dir=\"ltr\">Windows</span></strong> (لوگوی ویندوز، در ردیف پایین صفحه‌کلید و کنار Space) منوی <span dir=\"ltr\">Start</span> را باز می‌کند.</li><li><strong>آیکون (<span dir=\"ltr\">Icon</span>):</strong> تصاویر کوچک نماینده فایل‌ها، پوشه‌ها و برنامه‌ها در ویندوز.</li><li><strong>نام‌گذاری درایوهای محلی:</strong> به‌طور پیش‌فرض اولین درایو محلی هارددیسک با حرف <strong><span dir=\"ltr\">C</span></strong> آغاز می‌شود (A و B به‌طور تاریخی برای فلاپی‌دیسک رزرو بودند).</li><li><strong>رفتار کلیک و تغییر نام:</strong> برای باز کردن فایل/پوشه باید <strong>دوبار کلیک (Double-Click)</strong> کرد؛ اگر یک‌بار کلیک کرده و مجدداً روی آیکون انتخاب‌شده کلیک چپ معمولی کنیم، عمل خاصی رخ نمی‌دهد (مگر روی <em>نام</em> آن با مکث که تغییر نام فعال می‌شود). اگر حین تغییر نام یک پوشه کلید <strong><span dir=\"ltr\">Esc</span></strong> را بزنیم، <strong>به نام اولیه خود برمی‌گردد</strong>.</li><li><strong>نصب فونت‌های اضافی در ویندوز:</strong> کپی کردن فایل فونت در مسیر <strong><span dir=\"ltr\">Control Panel → Fonts</span></strong> (معادل پوشه سیستمی <code dir=\"ltr\">C:\\Windows\\Fonts</code>) یا راست‌کلیک و انتخاب Install.</li></ul><h4>پسوندهای پرتکرار و تله تستی پسوند چندبخشی</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>پسوند / مثال</th><th>نوع فایل</th><th>نکته آزمونی</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>.exe / .com</strong></td><td>فایل قابل اجرا (<span dir=\"ltr\">Executable</span>)</td><td>فایل نصب برنامه‌ها اغلب <code>Setup.exe</code> یا <code>Setup.com</code> است؛ <strong>همیشه آخرین پسوند</strong> تعیین‌کننده نوع فایل است!</td></tr><tr><td dir=\"ltr\"><strong>Filename.txt.exe</strong></td><td><strong>فایل اجرایی</strong> (نه متنی!)</td><td>بسیار مراقب باشید: <code>Filename.exe.txt</code> یک فایل متنی است، اما <code>Filename.txt.exe</code> فایل قابل اجراست!</td></tr><tr><td dir=\"ltr\"><strong>.rar / .zip</strong></td><td>فایل فشرده (<span dir=\"ltr\">Archive</span>)</td><td><code>.rar</code> مربوط به نرم‌افزار <code>WinRAR</code> برای فشرده‌سازی فایل‌هاست</td></tr><tr><td dir=\"ltr\"><strong>.ini / .inf / .ico</strong></td><td>تنظیمات / اطلاعات نصب / آیکون</td><td>به‌تنهایی با دوبار کلیک باعث نصب برنامه نمی‌شوند</td></tr></tbody></table></div><h4>جدول میانبرهای طلایی ویندوز</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>کلیدهای ترکیبی</th><th>عملکرد در ویندوز</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>Alt + Space</strong></td><td>باز کردن منوی کنترلی پنجره (Move / Size / Minimize / Maximize / Close) بدون ماوس</td></tr><tr><td dir=\"ltr\"><strong>Alt + Tab</strong></td><td>جابه‌جایی سریع بین پنجره‌های باز</td></tr><tr><td dir=\"ltr\"><strong>Shift + Delete</strong></td><td><strong>حذف دائمی</strong> فایل/پوشه بدون ارسال به سطل بازیافت (<span dir=\"ltr\">Recycle Bin</span>)</td></tr><tr><td dir=\"ltr\"><strong>Ctrl + Z / Ctrl + Y</strong></td><td><code>Ctrl+Z</code> = بازگشت (<span dir=\"ltr\">Undo</span>)؛ <code>Ctrl+Y</code> = انجام مجدد (<span dir=\"ltr\">Redo</span>)</td></tr><tr><td dir=\"ltr\"><strong>Esc</strong> (حین Rename)</td><td>لغو تغییر نام و بازگشت به نام اولیه فایل یا پوشه</td></tr></tbody></table></div>",
      "diagrams": [],
      "examples": [
        {
          "title": "تشخیص فایل قابل اجرا از روی پسوند فریبنده",
          "problem": "بین فایل‌های Filenameexe.txt ، Filename.exe.txt ، Filename.txt و Filename.txt.exe کدام یک فایل قابل اجرا (Executable File) محسوب می‌شود؟",
          "solution": "در سیستم‌عامل ویندوز، نوع فایل تنها از روی عبارت بعد از آخرین نقطه (آخرین پسوند) تشخیص داده می‌شود:\n• Filenameexe.txt → پسوند .txt (فایل متنی)\n• Filename.exe.txt → پسوند .txt (فایل متنی با نام فریبنده!)\n• Filename.txt → پسوند .txt (فایل متنی)\n• Filename.txt.exe → پسوند .exe (فایل قابل اجرا)",
          "takeaway": "همیشه چشم خود را به آخرین پسوند بعد از آخرین نقطه بدوزید؛ بسیاری از بدافزارها دقیقاً از ترفند نام دوپسوندی مثل .txt.exe استفاده می‌کنند."
        },
        {
          "title": "مدیریت پنجره‌ها و حذف ایمن در برابر حذف دائمی",
          "problem": "بدون استفاده از ماوس می‌خواهید اندازه یک پنجره را تغییر دهید، سپس بین پنجره‌های باز جابه‌جا شوید و در نهایت یک فایل را طوری حذف کنید که به Recycle Bin نرود. به ترتیب از چه میانبرهایی استفاده می‌کنید؟",
          "solution": "۱) تغییر اندازه یا حرکت دادن پنجره بدون ماوس: Alt + Space (منوی سیستمی پنجره را باز می‌کند که با کلیدهای جهت‌نما و گزینه Size/Move قابل کنترل است).\n۲) حرکت بین چند پنجره باز: Alt + Tab.\n۳) حذف کامل فایل بدون امکان بازیابی معمولی از سطل زباله: Shift + Delete.",
          "takeaway": "این سه میانبر (Alt+Space، Alt+Tab و Shift+Delete) از پرتکرارترین کلیدهای ترکیبی آزمون‌های استخدامی آموزش و پرورش و دستگاه‌های اجرایی هستند."
        }
      ],
      "recap": [
        "اولین درایو محلی هارددیسک C است، برنامه‌های در حال اجرا روی Taskbar دیده می‌شوند و تصاویر کوچک Icon نام دارند.",
        "برای تشخیص نوع واقعی فایل، همیشه به آخرین پسوند دقت کنید (.exe و .com اجرایی، .rar فشرده).",
        "Alt + Space برای تغییر اندازه/حرکت پنجره بدون ماوس، Alt + Tab برای تعویض پنجره باز و Shift + Delete برای حذف دائمی است.",
        "Ctrl + Z عمل Undo و Ctrl + Y عمل Redo است؛ زدن Esc در حین تغییر نام پوشه، نام قبلی را برمی‌گرداند."
      ]
    },
    {
      "topicId": "icdl-word",
      "lessonId": "icdl-word",
      "title": "۳. واژه‌پرداز Word (قالب‌بندی، جداول، صفحه‌بندی، Mail Merge و میانبرها)",
      "summary": "سربرگ‌های Insert و Page Layout، ابزارهای Format Painter/Justify/Bookmark/Footnote/Header-Footer، مدیریت جداول و کلیدهای میانبر فارسی/انگلیسی.",
      "readTime": "۸ دقیقه",
      "intro": "واژه‌پرداز Word بیشترین سهم سؤالات آفیس در آزمون‌های استخدامی را دارد. پرسش‌ها معمولاً روی دو محور می‌چرخند: محل قرارگیری دقیق ابزارها در سربرگ‌های Ribbon (در Word 2007 به بعد مثل Insert، Page Layout، References) و کارکرد کلیدهای میانبر پرکاربرد (به‌خصوص تفاوت حرکت نشانگر در متن فارسی راست‌به‌چپ).",
      "objectives": [
        "شناخت دقیق محل ابزارهای پرکاربرد Word در سربرگ‌های Insert، Page Layout و References (Bookmark، Equation، Footnote، Line Numbers، Columns، Borders)",
        "تسلط بر قالب‌بندی متن و پاراگراف (Format Painter، Justify، Header/Footer، Tabs) و کار با جداول (Merge/Split Cells و کلید Delete)",
        "آشنایی با کاربرد Mail Merge و کلیدهای میانبر استاندارد در ویرایش متن فارسی (Ctrl+I، Ctrl+S، Ctrl+Enter، Ctrl+End، Shift و Ctrl+→)"
      ],
      "content": "<h4>نقشه سربرگ‌های پرکاربرد در Word (نسخه ۲۰۰۷ به بعد)</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>سربرگ (Tab)</th><th>ابزارها و مسیرهای پرتکرار آزمونی</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>Home</strong></td><td><code>Format Painter</code> (کپی قالب‌بندی متن: رنگ، فونت، اندازه)، <code>Justify</code> (هم‌ترازی دوطرفه پاراگراف)، لیست چندسطحی (<code>Multilevel List</code>)، <code>Styles</code></td></tr><tr><td dir=\"ltr\"><strong>Insert</strong></td><td><code>Bookmark</code> (پرش به مکان از پیش تعیین‌شده در سند)، <code>Equation</code> (درج رابطه ریاضی)، <code>Header &amp; Footer</code> (درج متن/لوگو تکراری بالای/پایین همه صفحات)، <code>Object</code> (درج فایل صوتی، آهنگ یا PDF داخل سند)</td></tr><tr><td dir=\"ltr\"><strong>Page Layout</strong></td><td><code>Line Numbers</code> (شماره‌گذاری خطوط در حاشیه — گروه Page Setup)، <code>Columns</code> (نوشتن دو/چندستونی)، <code>Page Borders</code> (کادر دور صفحه/حاشیه)، تنظیمات <code>Tabs</code> (در کادر محاوره‌ای <code>Paragraph → Tabs</code>؛ <em>به یادداشت تله تستی توجه کنید</em>)</td></tr><tr><td dir=\"ltr\"><strong>References</strong></td><td><code>Footnote</code> (درج پاورقی — در Word 2003 از مسیر <code>Insert → Reference → Footnote</code> بود)</td></tr><tr><td dir=\"ltr\"><strong>Mailings</strong></td><td><strong>ادغام پستی (<span dir=\"ltr\">Mail Merge</span>):</strong> تولید انبوه نامه یا پاکت شخصی‌سازی‌شده از ترکیب یک سند اصلی (Main Document) و یک منبع داده (Data Source)</td></tr></tbody></table></div><h4>کار با جداول و پسوندهای Word</h4><ul><li><strong>ادغام و تقسیم سلول‌های جدول:</strong> برای <strong>ادغام</strong> چند سلول به یک سلول از <strong><span dir=\"ltr\">Merge Cells</span></strong> و برای <strong>جدا کردن / شکستن</strong> یک سلول به چند سلول از <strong><span dir=\"ltr\">Split Cells</span></strong> استفاده می‌شود.</li><li><strong>فشردن کلید <span dir=\"ltr\">Delete</span> پس از انتخاب کل جدول:</strong> تنها <strong>محتویات جدول</strong> پاک می‌شود و ساختار (خطوط و سلول‌های) جدول باقی می‌ماند! برای حذف خود جدول باید از <code>Backspace</code> یا راست‌کلیک ← <code>Delete Table</code> استفاده کرد.</li><li><strong>تنظیم چیدمان محتوای سلول:</strong> ترازبندی افقی وسط (<span dir=\"ltr\">Center</span>) و ترازبندی عمودی/افقی ترکیبی (<span dir=\"ltr\">Cell Alignment</span>).</li><li><strong>پسوند پیش‌فرض فایل‌های Word:</strong> در Word 2003 برابر <strong><code dir=\"ltr\">.doc</code></strong> و در Word 2007 به بعد برابر <strong><code dir=\"ltr\">.docx</code></strong> است.</li></ul><h4>میانبرهای طلایی Word (با نکته ویژه متن فارسی!)</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>میانبر</th><th>عملکرد دقیق</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>Ctrl + S</strong></td><td>ذخیره تغییرات سند (<span dir=\"ltr\">Save</span>)</td></tr><tr><td dir=\"ltr\"><strong>Ctrl + I</strong></td><td>مورب کردن متن انتخاب‌شده (<span dir=\"ltr\">Italic</span>)</td></tr><tr><td dir=\"ltr\"><strong>Ctrl + Enter</strong></td><td>درج شکست صفحه (<span dir=\"ltr\">Page Break</span>) و ایجاد یک صفحه جدید</td></tr><tr><td dir=\"ltr\"><strong>Ctrl + End</strong></td><td>پرش به انتهای آخرین خط سند (<code>Ctrl+Home</code> = ابتدای سند)</td></tr><tr><td dir=\"ltr\"><strong>Shift</strong> (نگه‌داشتن)</td><td>انتخاب پیوسته بخشی از متن (همراه کلیک یا کلیدهای جهت‌نما)</td></tr><tr><td dir=\"ltr\"><strong>Ctrl + →</strong> (در متن <strong>فارسی RTL</strong>)</td><td><strong>پرش به ابتدای کلمه قبلی</strong> (چون جهت نگارش فارسی از راست به چپ است؛ در متن انگلیسی برعکس است!)</td></tr></tbody></table></div><div class=\"exam-tip\"><strong>⚠️ تله قدیمی در برابر جدید:</strong> در برخی کلیدهای آزمون‌های قدیمی (مثل مسیر پاورقی <code>Insert → Reference → Footnote</code> یا پسوند <code>.doc</code>) مبنای سؤال Word 2003 بوده است. در Word 2007 به بعد، پاورقی در سربرگ <strong>References</strong> و پسوند پیش‌فرض <strong><code>.docx</code></strong> است. همچنین مسیر درست تنظیمات <code>Tabs</code> در Word 2007+ برابر <code>Home → Paragraph (dialog) → Tabs</code> است.</div>",
      "diagrams": [],
      "examples": [
        {
          "title": "تحلیل کلیدهای ترکیبی حرکت و ویرایش در یک سند فارسی",
          "problem": "در یک سند Word فارسی (راست‌به‌چپ)، نشانگر وسط یک جمله است. اگر کاربر به ترتیب کلیدهای Ctrl + →، سپس Ctrl + End و در نهایت Ctrl + Enter را بزند، چه اتفاقاتی می‌افتد؟",
          "solution": "۱) Ctrl + → در متن فارسی (RTL): چون جهت خواندن از راست به چپ است، فلش راست رو به «عقب» محسوب می‌شود و نشانگر به ابتدای کلمه قبلی می‌پرد.\n۲) Ctrl + End: نشانگر به انتهای آخرین خط کل سند منتقل می‌شود.\n۳) Ctrl + Enter: یک شکست صفحه (Page Break) درج شده و صفحه جدیدی آغاز می‌گردد.",
          "takeaway": "در سؤالات جهت‌نمای Word همیشه چک کنید متن «فارسی» است یا «انگلیسی»؛ جهت کلمه قبلی/بعدی در متن فارسی دقیقاً آینه‌ای متن انگلیسی است."
        },
        {
          "title": "تمایز Header/Footer، Bookmark و Delete روی جدول",
          "problem": "می‌خواهید لوگوی سازمان بالای همه صفحات نمایش داده شود، از یک بخش سند سریع به بخش دیگری بپرید و محتوای یک جدول را بدون حذف خطوط آن پاک کنید. از چه ابزارهایی استفاده می‌کنید؟",
          "solution": "۱) نمایش ثابت لوگو یا عنوان بالای همه صفحات: Header (و برای پایین صفحات: Footer) در سربرگ Insert.\n۲) پرش سریع به یک مکان مشخص در سند: Bookmark در سربرگ Insert.\n۳) پاک کردن متن داخل جدول بدون از بین رفتن خود جدول: انتخاب جدول و فشردن کلید Delete (برای حذف کامل جدول باید Backspace یا Delete Table را به کار برد).",
          "takeaway": "کلید Delete روی جدول فقط محتویات را پاک می‌کند؛ خود جدول باقی می‌ماند. برای تکرار هر چیز در تمام صفحات از Header/Footer استفاده می‌شود."
        }
      ],
      "recap": [
        "Insert شامل Bookmark، Equation، Header & Footer و Object است؛ Page Layout شامل Line Numbers، Columns و Page Borders است.",
        "Format Painter قالب‌بندی (رنگ/فونت/اندازه) را منتقل می‌کند و Justify متن را از چپ و راست هم‌تراز می‌نماید.",
        "در جداول Word، Merge Cells ادغام و Split Cells تقسیم می‌کند و کلید Delete فقط محتویات جدول را پاک می‌کند.",
        "در Word فارسی، Ctrl+→ پرش به ابتدای کلمه قبلی، Ctrl+End انتهای سند، Ctrl+Enter صفحه جدید و Ctrl+I مورب‌سازی متن است."
      ]
    },
    {
      "topicId": "icdl-excel",
      "lessonId": "icdl-excel",
      "title": "۴. صفحه‌گسترده Excel (آدرس‌دهی سلول، فرمول‌نویسی، توابع و خطاها)",
      "summary": "آدرس‌دهی نسبی/مطلق، نام ستون‌ها (AA/AB/AC)، اولویت عملگرها، توابع SUM/AVERAGE/IF/AND/MOD، خطاهای رایج و قالب‌بندی داده.",
      "readTime": "۹ دقیقه",
      "intro": "اکسل قلب تحلیلی و محاسباتی آزمون ICDL است. تقریباً در هر آزمون استخدامی چندین تست از نحوه نام‌گذاری سلول‌ها (مثل سطر ۶ ستون ۲۹ = AC6)، فرق جداکننده محدوده (:) با جداکننده آرگومان (; یا ,)، اولویت عملگرها، توابع شرطی/آماری (SUM، AVERAGE، IF، AND، MOD) و معنی دقیق پیام‌های خطای اکسل (#NUM!، #REF!، #NAME?، #VALUE!، #N/A، #NULL! و ####) مطرح می‌شود.",
      "objectives": [
        "تشخیص آدرس صحیح سلول، تبدیل شماره ستون به حروف (تا پس از Z)، تفاوت آدرس‌دهی نسبی و مطلق ($) و انتخاب سطرهای متوالی با Shift",
        "نوشتن و ارزیابی صحیح فرمول‌ها با شروع از علامت =، رعایت اولویت عملگرها و به‌کارگیری توابع SUM، AVERAGE، IF، AND و MOD",
        "تشخیص دقیق علل خطاهای اکسل (#NUM!، #REF!، #NAME?، #VALUE!، #N/A، #NULL! و ####) و ابزارهای قالب‌بندی و مرتب‌سازی (Wrap Text، Merge & Center، Freeze Panes، Sort و Filter)"
      ],
      "content": "<h4>نام‌گذاری سلول‌ها، آدرس‌دهی و جداکننده‌ها</h4><ul><li><strong>فرمت آدرس سلول:</strong> همیشه <strong>حرف ستون سپس شماره سطر</strong> (مثلاً <code>a1</code> یا <code>AC6</code>). پس از ۲۶ ستون (<code>A</code> تا <code>Z</code>)، نام‌گذاری دوحرفی آغاز می‌شود: ستون ۲۷ = <code>AA</code>، ستون ۲۸ = <code>AB</code>، ستون ۲۹ = <code>AC</code>.</li><li><strong>قانون طلایی فرمول:</strong> هر فرمول و تابع در اکسل باید با علامت مساوی (<strong><code dir=\"ltr\">=</code></strong>) آغاز شود!</li><li><strong>فرق <code dir=\"ltr\">:</code> و <code dir=\"ltr\">;</code> (یا <code dir=\"ltr\">,</code>) در آرگومان‌ها:</strong> دو نقطه (<code>:</code>) یعنی <strong>محدوده پیوسته</strong> (مثل <code>A1:C2</code> = کل ۶ خانه)، ولی نقطه‌ویرگول (<code>;</code> در تنظیمات منطقه‌ای فارسی/اروپایی) یا کاما (<code>,</code> در انگلیسی) یعنی <strong>فقط خانه‌های مشخص‌شده</strong> (مثل <code>A1;C2</code> = فقط دو خانه <code>A1</code> و <code>C2</code>).</li><li><strong>آدرس‌دهی نسبی در برابر مطلق:</strong> هنگام کپی یک فرمول با آدرس نسبی (مثلاً <code>=B4+D6</code> از <code>A1</code> به <code>A2</code>)، شماره سطر یک واحد افزایش می‌یابد (<code>=B5+D7</code>). برای ثابت نگه داشتن سطر یا ستون از <code>$</code> استفاده می‌شود (مثل <code>$E$2</code>).</li></ul><h4>اولویت عملگرها و توابع پرکاربرد</h4><p><strong>ترتیب اولویت عملگرها:</strong> <strong>۱) پرانتز <code dir=\"ltr\">( )</code></strong> ← ۲) توان <code dir=\"ltr\">^</code> ← ۳) ضرب و تقسیم <code dir=\"ltr\">* /</code> (از چپ به راست) ← ۴) جمع و تفریق <code dir=\"ltr\">+ -</code> ← ۵) مقایسه (<code dir=\"ltr\">= &lt; &gt; &lt;&gt; &lt;= &gt;=</code>؛ عملگر <strong>نامساوی در اکسل <code dir=\"ltr\">&lt;&gt;</code></strong> است).</p><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>تابع / ابزار</th><th>عملکرد و مثال</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>SUM(range)</strong></td><td>جمع مقادیر عددی؛ مثال: <code>=SUM(A1:A3, B4:B6, 7)</code></td></tr><tr><td dir=\"ltr\"><strong>AVERAGE(range)</strong></td><td>میانگین اعداد محدوده؛ مثال: <code>=AVERAGE(B1:B5)</code></td></tr><tr><td dir=\"ltr\"><strong>IF(cond, t, f)</strong></td><td>اگر شرط درست (<code>True</code>) باشد مقدار اول و در غیر این صورت (<code>False</code>) مقدار دوم را برمی‌گرداند</td></tr><tr><td dir=\"ltr\"><strong>AND(c1, c2)</strong></td><td>زمانی <code>True</code> است که <strong>همه</strong> شرط‌ها برقرار باشند (مثلاً <code>AND(B3&gt;15, B3&lt;20)</code>)</td></tr><tr><td dir=\"ltr\"><strong>MOD(n, d)</strong></td><td><strong>باقی‌مانده</strong> تقسیم عدد <code>n</code> بر <code>d</code>؛ مثال: <code>=MOD(27, 5)</code> ← حاصل <strong><code>2</code></strong></td></tr><tr><td dir=\"ltr\"><strong>Alt + Enter</strong></td><td>رفتن به خط جدید درون همان سلول (ایجاد متن چندخطی)</td></tr><tr><td dir=\"ltr\"><strong>Wrap Text</strong></td><td>شکستن خودکار متن طولانی داخل یک سلول تا در چند خط نمایش داده شود</td></tr><tr><td dir=\"ltr\"><strong>Merge &amp; Center</strong></td><td>ترکیب دو یا چند سلول و وسط‌چین کردن محتوا</td></tr><tr><td dir=\"ltr\"><strong>Freeze Panes</strong></td><td>ثابت نگه داشتن سطر اول (عناوین) یا ستون‌ها هنگام اسکرول کاربرگ</td></tr><tr><td dir=\"ltr\"><strong>Currency / Fraction</strong></td><td><code>Currency</code>: نمایش واحد پول کنار عدد؛ <code>Fraction</code>: نمایش عدد به شکل کسری</td></tr></tbody></table></div><h4>راهنمای جامع خطاهای اکسل (فوق‌العاده پرتکرار!)</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>خطا</th><th>دلیل اصلی وقوع</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>####</strong></td><td><strong>باریک بودن عرض ستون</strong> برای نمایش عدد یا تاریخ (خطای فرمولی نیست!)</td></tr><tr><td dir=\"ltr\"><strong>#NUM!</strong></td><td>خطای عددی: تولید عدد خیلی بزرگ/کوچک، ورودی عددی خارج از دامنه مجاز (یا عملیات نامعتبر مثل <code>0^0</code> در اکسل)</td></tr><tr><td dir=\"ltr\"><strong>#REF!</strong></td><td>ارجاع نامعتبر (مثلاً حذف سطر/ستونی که فرمول به آن ارجاع داده است)</td></tr><tr><td dir=\"ltr\"><strong>#NAME?</strong></td><td>اشکال در نام تابع یا متن فرمول (غلط املایی تابع یا نداشتن گیومه دور رشته متنی)</td></tr><tr><td dir=\"ltr\"><strong>#VALUE!</strong></td><td>نوع داده نامناسب (مثلاً جمع کردن عدد با متن یا دادن محدوده به جای تک‌سلول)</td></tr><tr><td dir=\"ltr\"><strong>#N/A</strong></td><td>مقدار در دسترس نیست (<code>Not Available</code> — رایج در توابع جستجو مثل <code>VLOOKUP</code>)</td></tr><tr><td dir=\"ltr\"><strong>#NULL!</strong></td><td>تعیین اشتراک دو محدوده‌ای که با هم هیچ اشتراکی ندارند (فضای خالی بین دو آدرس)</td></tr></tbody></table></div><div class=\"exam-tip\"><strong>🎯 میانبرها و مسیرهای مهم اکسل:</strong> فعال/غیرفعال‌سازی نوار فرمول (<code>Formula Bar</code>): سربرگ <strong>View → گروه Show</strong> | مرتب‌سازی (<code>Sort</code>): <strong>Data → Sort</strong> | فیلتر (<code>Filter</code>): بر اساس <strong>هر ستون</strong> انجام می‌شود | حفاظت از کاربرگ/کارپوشه (<code>Protect Workbook</code>): سربرگ <strong>Review</strong> | درج سطر بالای سطر <code>7</code>: راست‌کلیک روی شماره سطر <code>7</code> ← <code>Insert</code>.</div>",
      "diagrams": [],
      "examples": [
        {
          "title": "محاسبه دقیق فرمول، اولویت عملگرها و فرق : با ;",
          "problem": "الف) حاصل فرمول =12*(3+6/2) چیست؟ ب) اگر در جدول A1=3 و C2=5 و سایر خانه‌های ناحیه A1:C2 مقادیر (B1=1, C1=4, A2=2, B2=7) باشند، تفاوت نتیجه =SUM(A1;C2) با =SUM(A1:C2) چیست؟",
          "solution": "الف) رعایت اولویت عملگرها:\n۱) داخل پرانتز: ابتدا تقسیم (6/2 = 3)، سپس جمع (3+3 = 6)\n۲) ضرب در خارج پرانتز: 12 × 6 = 72.\n\nب) تفاوت جداکننده‌ها:\n• در =SUM(A1;C2) نقطه‌ویرگول (;) جداکننده دو آرگومان تکی است ← فقط A1 + C2 = 3 + 5 = 8.\n• در =SUM(A1:C2) دونقطه (:) یک محدوده پیوسته می‌سازد ← 3 + 1 + 4 + 2 + 7 + 5 = 22.",
          "takeaway": "یک کاراکتر کوچک (: در برابر ;) می‌تواند پاسخ تست اکسل را کاملاً عوض کند! در داخل پرانتز نیز اولویت ضرب/تقسیم بالاتر از جمع/تفریق است."
        },
        {
          "title": "تبدیل شماره ستون به نام حرفی و تابع MOD",
          "problem": "الف) آدرس سلولی که در سطر ۶ و ستون ۲۹ قرار دارد چیست؟ ب) اگر B3 = 27 باشد، خروجی =MOD(B3,5) چقدر است؟",
          "solution": "الف) حروف انگلیسی ۲۶ حرف دارند (A=1 تا Z=26). بنابراین:\nستون 27 = AA | ستون 28 = AB | ستون 29 = AC.\nچون نام سلول «ستون + سطر» است، آدرس برابر AC6 خواهد بود.\n\nب) تابع MOD باقی‌مانده تقسیم را برمی‌گرداند:\n27 ÷ 5 = 5 و باقی‌مانده = 2.\nپس خروجی تابع = 2.",
          "takeaway": "فرمول سریع برای ستون‌های 27 تا 52: منهای 26 کنید و یک A جلو بگذارید (29 − 26 = 3 ← C ← AC)."
        }
      ],
      "recap": [
        "فرمول‌ها با = آغاز می‌شوند، آدرس سلول به‌صورت حرف ستون+شماره سطر است و ستون ۲۹ام AC نام دارد.",
        "بالاترین اولویت در فرمول اکسل با پرانتز () است و عملگر نامساوی در اکسل به صورت <> نوشته می‌شود.",
        "دونقطه (:) معرف محدوده پیوسته و نقطه‌ویرگول/کاما معرف سلول‌های مجزا است؛ MOD(27,5) باقی‌مانده یعنی 2 را برمی‌گرداند.",
        "#### نشانه باریک بودن ستون، #NUM! خطای عددی/ناممکن، #REF! ارجاع حذف‌شده و Freeze Panes برای ثابت نگه داشتن سطر اول است."
      ]
    },
    {
      "topicId": "icdl-powerpoint",
      "lessonId": "icdl-powerpoint",
      "title": "۵. ارائه مطلب PowerPoint (طراحی، اسلاید مستر، انیمیشن، Transition و نمایش)",
      "summary": "اصول کنتراست بصری، Themes و Slide Master، پسوندهای PPTX/PPSX/RTF، نماهای نمایش (Normal/Slide Sorter/Notes Page)، Hide Slide و انیمیشن‌ها.",
      "readTime": "۷ دقیقه",
      "intro": "پاورپوینت بر طراحی مؤثر ارائه و کنترل پخش اسلایدها تمرکز دارد. سؤالات آزمون استخدامی این بخش بسیار سرراست و امتیازآور هستند: پسوند فایل نمایشی (.ppsx)، میانبر شروع نمایش از ابتدا (F5) و از اسلاید جاری (Shift+F5)، تفاوت Transition و Animation، کاربرد Slide Sorter و Notes Page، مخفی کردن اسلاید (Hide Slide) و پرش به اسلاید نامتوالی حین ارائه (Go to Slide).",
      "objectives": [
        "تفکیک پسوندهای PowerPoint (.pptx، .ppsx نمایشی، .potx الگو و خروجی متنی سازگار با Word یعنی .rtf) و شناخت ابزارهای Design/Themes و Slide Master",
        "تشخیص تفاوت انیمیشن اشیا (Entrance / Emphasis / Exit مانند Exit→Fade) با انتقال بین اسلایدها (Slide Transition) و کاربرد Hide Slide و Slide Number",
        "تسلط بر نماهای مختلف ارائه (Normal، Slide Sorter، Notes Page، Slide Show) و میانبرهای اجرا (F5 و Shift+F5) و پرش با Go to Slide"
      ],
      "content": "<h4>پسوندهای فایل و ابزارهای طراحی در PowerPoint</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>پسوند / ابزار</th><th>کاربرد دقیق</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>.pptx</strong></td><td>فرمت پیش‌فرض قابل ویرایش در PowerPoint 2007 به بعد</td></tr><tr><td dir=\"ltr\"><strong>.ppsx</strong></td><td>فایل <strong>نمایشی</strong> (<span dir=\"ltr\">PowerPoint Show</span>) — با دوبار کلیک مستقیماً در حالت <strong>Slide Show</strong> باز می‌شود</td></tr><tr><td dir=\"ltr\"><strong>.potx</strong></td><td>الگوی طراحی (<span dir=\"ltr\">Template</span>)</td></tr><tr><td dir=\"ltr\"><strong>.rtf</strong></td><td>پسوند مشترک بین PowerPoint و Word (برای ذخیره خلاصه/طرح ارائه و باز کردن در Word)</td></tr><tr><td dir=\"ltr\"><strong>Themes</strong> (تب Design)</td><td>اعمال طرح‌ها، رنگ‌ها و فونت‌های از پیش آماده روی اسلایدها</td></tr><tr><td dir=\"ltr\"><strong>Slide Master</strong></td><td>تغییر الگوی کلی، فونت و درج لوگوی مشترک روی تمام اسلایدها به‌صورت یکجا</td></tr><tr><td dir=\"ltr\"><strong>Title Slide</strong></td><td>نوع استاندارد اولین اسلاید هر ارائه (فقط عنوان و زیرعنوان)</td></tr><tr><td dir=\"ltr\"><strong>Slide Number</strong></td><td>درج شماره اسلاید در پایین همه اسلایدها (از سربرگ <code>Insert</code>)</td></tr><tr><td dir=\"ltr\"><strong>Insert → Audio</strong></td><td>درج فایل صوتی برای پخش در پس‌زمینه حین ارائه</td></tr></tbody></table></div><h4>نماهای نمایش، گروه Slides و کنترل پخش</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>مفهوم / میانبر</th><th>وظیفه در PowerPoint</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>F5</strong></td><td>اجرای نمایش اسلایدها <strong>از اولین اسلاید</strong></td></tr><tr><td dir=\"ltr\"><strong>Shift + F5</strong></td><td>اجرای نمایش اسلایدها <strong>از اسلاید جاری</strong></td></tr><tr><td dir=\"ltr\"><strong>Slide Sorter</strong></td><td>نمایش بندانگشتی همه اسلایدها کنار هم برای مرتب‌سازی و جابه‌جایی سریع</td></tr><tr><td dir=\"ltr\"><strong>Notes Page</strong></td><td>افزودن یادداشت و توضیحات تکمیلی ارائه‌دهنده (حین نمایش روی صفحه مخاطب دیده نمی‌شود)</td></tr><tr><td dir=\"ltr\"><strong>Hide Slide</strong></td><td>ساده‌ترین راه برای عدم نمایش یک اسلاید خاص در حین ارائه (بدون حذف آن!)</td></tr><tr><td dir=\"ltr\"><strong>Go to Slide</strong></td><td>راست‌کلیک حین Slide Show ← پرش سریع به اسلایدهای نامتوالی</td></tr><tr><td dir=\"ltr\"><strong>Slide Transition</strong></td><td>جلوه‌های بصری و نحوه ظاهر شدن یک اسلاید هنگام انتقال از اسلاید قبلی به بعدی</td></tr><tr><td dir=\"ltr\"><strong>Exit → Fade</strong></td><td>نوعی انیمیشن <strong>خروج</strong> که در آن شیء یا نوشته به‌تدریج <strong>محو</strong> می‌شود</td></tr></tbody></table></div><div class=\"exam-tip\"><strong>🎨 نکته کنتراست بصری و گروه Slides:</strong> برای وضوح بیشتر متن روی اسلاید باید کنتراست بالایی وجود داشته باشد (نوشته روشن روی پس‌زمینه تاریک، یا نوشته تاریک روی پس‌زمینه روشن). همچنین در سربرگ <code>Home → گروه Slides</code> ابزارهای <code>New Slide</code>، <code>Layout</code>، <code>Reset</code> و <code>Delete</code> قرار دارند؛ ابزار <code>Reset</code> اسلاید را به آرایش پیش‌فرض برمی‌گرداند.</div>",
      "diagrams": [],
      "examples": [
        {
          "title": "سناریوی کامل ارائه: پخش از اسلاید جاری، مخفی کردن و پرش",
          "problem": "یک ارائه ۲۰ اسلایدی دارید. می‌خواهید نمایش را از اسلاید ۷ شروع کنید، اسلاید ۱۵ نمایش داده نشود (ولی حذف نشود) و حین ارائه مستقیماً از اسلاید ۱۰ به اسلاید ۴ بپرید. برای هر کار از چه ابزار یا کلیدی استفاده می‌کنید؟",
          "solution": "۱) شروع نمایش از اسلاید جاری (اسلاید ۷): ترکیب کلید Shift + F5 (در حالی که F5 از اسلاید ۱ آغاز می‌کند).\n۲) مخفی کردن موقت اسلاید ۱۵ بدون حذف: انتخاب اسلاید ۱۵ و فعال کردن گزینه Hide Slide.\n۳) پرش به اسلاید نامتوالی حین نمایش: راست‌کلیک روی اسلاید ← انتخاب Go to Slide ← کلیک روی اسلاید ۴.",
          "takeaway": "تمایز F5 (از ابتدا) و Shift+F5 (از اسلاید جاری)، و استفاده از Hide Slide به جای Delete Slide، از تست‌های کلاسیک ICDL هستند."
        },
        {
          "title": "تفاوت Transition، انیمیشن Exit→Fade و فایل .ppsx",
          "problem": "اگر به یک تیتر انیمیشن Exit→Fade بدهید و سپس فایل را با پسوند PPSX ذخیره کنید، چه رخ می‌دهد؟",
          "solution": "۱) انیمیشن Exit→Fade از دسته خروج (Exit) است؛ یعنی در حین نمایش اسلاید، نوشته مورد نظر به‌تدریج محو شده و از صحنه خارج می‌شود (برخلاف Entrance که به‌تدریج ظاهر می‌کند).\n۲) ذخیره با پسوند .ppsx (PowerPoint Show) باعث می‌شود فایل به‌طور پیش‌فرض مستقیماً در حالت تمام‌صفحه Slide Show باز شود و برای ارائه مستقیم مناسب است.",
          "takeaway": "در انیمیشن‌ها: Entrance = ورود (ظاهر شدن)، Emphasis = تأکید (تغییر حالت در صحنه)، Exit = خروج (محو شدن/رفتن). Transition = انتقال بین کل اسلایدها."
        }
      ],
      "recap": [
        "پسوند .ppsx فایل نمایشی است که مستقیماً در حالت Slide Show باز می‌شود؛ .rtf پسوند مشترک سازگار با Word است.",
        "F5 نمایش را از ابتدا و Shift+F5 نمایش را از اسلاید جاری آغاز می‌کند؛ Go to Slide برای پرش به اسلاید نامتوالی است.",
        "Slide Transition جلوه انتقال بین دو اسلاید است، در حالی که Exit→Fade جلوه محو شدن تدریجی یک عنصر درون اسلاید است.",
        "Notes Page برای یادداشت‌های ارائه‌دهنده، Hide Slide برای نمایش ندادن موقت اسلاید و Themes (تب Design) برای طرح آماده است."
      ]
    },
    {
      "topicId": "icdl-internet",
      "lessonId": "icdl-internet",
      "title": "۶. اینترنت، مرورگرها، جستجوی پیشرفته، ایمیل و امنیت پایه",
      "summary": "ابزارهای مرورگر (History/Bookmark/Home Page/Refresh/F11/Ctrl+T)، عملگر \" \" در جستجو، ایمیل (Compose/Reply/CC/BCC/Draft/Trash/Attach) و امنیت/آنتی‌ویروس.",
      "readTime": "۷ دقیقه",
      "intro": "این فصل یکی از ساده‌ترین و در عین حال پرتکرارترین بخش‌های آزمون استخدامی است. سؤالات آن عمدتاً حول امکانات مرورگرهای وب (مانند کلیدهای میانبر F11 و Ctrl+T، تفاوت History و Bookmark و تنظیم Home Page)، اصول جستجوی دقیق، مدیریت ایمیل (پوشه‌های Draft و Trash، دکمه‌های Compose و Reply، فیلدهای To/CC/BCC و Attach) و مبانی امنیت (رمز عبور قوی، راه انتقال ویروس و نقش آنتی‌ویروس) گردش می‌کنند.",
      "objectives": [
        "تسلط بر امکانات و کلیدهای میانبر مرورگر (Ctrl+T، F11، Refresh، Home Page، History، Bookmark و Save Target As)",
        "استفاده صحیح از موتور جستجو (عملگر گیومه \" \" برای جستجوی دقیق عبارت) و اصول ایمیل (Compose، Reply، Reply All، Forward، CC/BCC، Attach، Draft، Trash)",
        "شناخت اصول امنیت پایه شامل ساختار گذرواژه قوی، راه رایج آلودگی به ویروس (باز کردن پیوست ناشناس) و تعریف صحیح نرم‌افزار آنتی‌ویروس"
      ],
      "content": "<h4>ابزارها و میانبرهای پرکاربرد مرورگر وب</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>ابزار / کلید</th><th>کاربرد اصلی در مرورگر</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>Ctrl + T</strong></td><td>ایجاد یک زبانه (Tab) جدید در مرورگر (در برابر <code>Ctrl+N</code> = پنجره جدید و <code>Ctrl+W</code> = بستن تب)</td></tr><tr><td dir=\"ltr\"><strong>F11</strong></td><td>تغییر وضعیت مرورگر به حالت <strong>تمام‌صفحه (<span dir=\"ltr\">Full Screen</span>)</strong></td></tr><tr><td dir=\"ltr\"><strong>Refresh (F5)</strong></td><td>بارگذاری مجدد صفحه جاری (<span dir=\"ltr\">Reload</span>)</td></tr><tr><td dir=\"ltr\"><strong>History</strong></td><td>نگه‌داری آدرس صفحاتی که <strong>اخیراً مشاهده</strong> کرده‌ایم</td></tr><tr><td dir=\"ltr\"><strong>Bookmark / Favorites</strong></td><td>ذخیره آدرس صفحات دلخواه برای <strong>دسترسی آسان در آینده</strong></td></tr><tr><td dir=\"ltr\"><strong>Home Page</strong></td><td>صفحه‌ای (یا صفحاتی) که به صورت پیش‌فرض با باز کردن مرورگر بارگذاری می‌شوند (از طریق تنظیمات مرورگر)</td></tr><tr><td dir=\"ltr\"><strong>Save Target As</strong></td><td>راست‌کلیک روی لینک فایل در وب برای <strong>دانلود</strong> و ذخیره آن روی سیستم (در مرورگرهای جدید: <code>Save Link As</code>)</td></tr><tr><td dir=\"ltr\"><strong>&quot; &quot; (گیومه)</strong></td><td>جستجوی یک <strong>عبارت دقیق</strong> با همان ترتیب کلمات در موتور جستجو (موتور جستجو برنامه‌ای برای یافتن اطلاعات روی وب است)</td></tr></tbody></table></div><h4>مدیریت ایمیل و پوشه‌های استاندارد (مثل Outlook / وب‌میل)</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>گزینه / پوشه</th><th>وظیفه دقیق</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>Compose</strong></td><td>آماده‌سازی و ایجاد یک ایمیل جدید جهت ارسال</td></tr><tr><td dir=\"ltr\"><strong>To / CC / BCC</strong></td><td><code>To</code>: گیرنده اصلی | <code>CC</code>: رونوشت آشکار | <code>BCC</code>: رونوشت <strong>مخفی</strong> (سایر گیرندگان آدرس او را نمی‌بینند)</td></tr><tr><td dir=\"ltr\"><strong>Attach</strong></td><td>الصاق و ارسال فایل ضمیمه همراه با ایمیل</td></tr><tr><td dir=\"ltr\"><strong>Reply / Reply All / Forward</strong></td><td><code>Reply</code>: پاسخ <strong>فقط به فرستنده</strong> | <code>Reply All</code>: پاسخ به فرستنده و همه گیرندگان | <code>Forward</code>: بازارسال به شخص جدید</td></tr><tr><td dir=\"ltr\"><strong>Inbox / Outbox / Sent</strong></td><td><code>Inbox</code>: نامه‌های دریافتی | <code>Outbox</code>: آماده ارسال | <code>Sent</code>: ارسال‌شده</td></tr><tr><td dir=\"ltr\"><strong>Draft (پیش‌نویس)</strong></td><td>نامه‌هایی که کاربر تهیه کرده اما <strong>هنوز ارسال نکرده</strong> است</td></tr><tr><td dir=\"ltr\"><strong>Trash / Deleted Items</strong></td><td>نامه‌های حذف‌شده به‌طور موقت ابتدا به این پوشه منتقل می‌شوند و <strong>قابل بازگردانی</strong> به <code>Inbox</code> هستند</td></tr><tr><td dir=\"ltr\"><strong>Outlook</strong></td><td>نرم‌افزار سرویس‌گیرنده (Client) مدیریت ارسال، دریافت و ذخیره‌سازی ایمیل</td></tr></tbody></table></div><h4>اصول امنیت پایه و مقابله با بدافزار</h4><ul><li><strong>قوی‌ترین گذرواژه (Password):</strong> ترکیبی از <strong>حروف بزرگ و کوچک، اعداد و نمادهای ویژه</strong> (مثل <code>#1234p-</code>) در برابر نام (<code>ALI REZA</code>)، تاریخ/عدد ساده (<code>201022</code>) یا ترکیب ساده (<code>3hamed5</code>).</li><li><strong>راه انتقال ویروس از طریق ایمیل:</strong> <strong>باز کردن فایل الحاقی (Attachment)</strong> یک پیام آلوده؛ صرفِ دریافت، انتقال به پوشه دیگر یا حذف یک ایمیل بازنشده سیستم را آلوده نمی‌کند.</li><li><strong>تعریف آنتی‌ویروس (Antivirus):</strong> یک <strong>نرم‌افزار</strong> (نه سخت‌افزار!) که برای <strong>تشخیص، حذف یا قرنطینه کردن</strong> ویروس‌ها و بدافزارها به کار می‌رود.</li><li><strong>قطع ارتباط با اینترنت:</strong> با گزینه <strong><span dir=\"ltr\">Disconnect</span></strong> انجام می‌شود.</li></ul>",
      "diagrams": [],
      "examples": [
        {
          "title": "تحلیل مسیر کامل یک ایمیل: از پیش‌نویس تا حذف و بازگردانی",
          "problem": "کاربری نامه‌ای می‌نویسد اما ارسال آن را به فردا موکول می‌کند. روز بعد آن را با یک فایل PDF می‌فرستد، پاسخی فقط برای فرستنده یکی از نامه‌های Inbox می‌فرستد و یک نامه دیگر را به‌صورت معمولی حذف می‌کند. به ترتیب از چه پوشه‌ها و ابزارهایی استفاده کرده است؟",
          "solution": "۱) شروع نامه جدید: ابزار Compose؛ نامه تهیه‌شده اما ارسال‌نشده در پوشه Draft ذخیره می‌شود.\n۲) افزودن فایل PDF به نامه: ابزار Attach.\n۳) پاسخ فقط به فرستنده: گزینه Reply (نه Reply All و نه Forward).\n۴) حذف معمولی یک نامه از Inbox: انتقال آن به پوشه Trash / Deleted Items (که همچنان قابل بازگردانی به Inbox است).",
          "takeaway": "تفاوت پوشه Draft (ارسال‌نشده) با Outbox (در صف ارسال) و Trash (حذف‌شده قابل بازیابی) همیشه در تست‌های ICDL مورد سؤال قرار می‌گیرد."
        },
        {
          "title": "انتخاب گذرواژه مقاوم و جستجوی دقیق عبارت در وب",
          "problem": "الف) کدام گذرواژه در برابر حملات هک مقاوم‌تر است: 201022 ، AliReza ، 3hamed5 یا #1234p-؟ ب) برای جستجوی دقیق عبارت «آزمون استخدامی آموزش و پرورش» با همین ترتیب کلمات در گوگل چه علامتی لازم است؟",
          "solution": "الف) گذرواژه #1234p- بیشترین مقاومت را دارد زیرا شامل ترکیبی از نماد (# و -)، عدد (1234) و حرف (p) است و طول و پیچیدگی بالاتری دارد.\nب) قرار دادن عبارت درون علامت گیومه انگلیسی \" \" باعث می‌شود موتور جستجو دقیقاً صفحات حاوی همان ترکیب و ترتیب کلمات را برگرداند.",
          "takeaway": "معیار رمز عبور قوی = طول مناسب + ترکیب حروف (بزرگ و کوچک) + عدد + نماد ویژه. در جستجو: \"عبارت دقیق\"."
        }
      ],
      "recap": [
        "History سوابق صفحات اخیراً بازدیدشده، Bookmark/Favorites نشانی صفحات دلخواه و Home Page صفحه شروع مرورگر است.",
        "Ctrl+T تب جدید باز می‌کند، F11 مرورگر را تمام‌صفحه می‌کند و علامت \" \" جستجوی دقیق عبارت را انجام می‌دهد.",
        "در ایمیل: Compose برای ایجاد، Attach برای پیوست، Reply فقط به فرستنده، Draft برای نامه‌های ارسال‌نشده و Trash برای حذف‌شده‌های قابل بازیابی است.",
        "آنتی‌ویروس یک نرم‌افزار (نه سخت‌افزار) برای تشخیص و قرنطینه بدافزار است و باز کردن فایل پیوست ناشناس عامل اصلی آلودگی ایمیلی است."
      ]
    }
  ],
  "questions": [
    {
      "id": 1,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۴",
      "qNum": 1,
      "page": 1,
      "topic": "icdl-internet",
      "question": "کدام مورد، آدرس صفحات وبی که اخیراً مشاهده کرده‌اید را ذخیره می‌کند؟",
      "options": [
        "Bookmark",
        "Favorites",
        "History",
        "Tools"
      ],
      "answer": 2,
      "explanation": "آدرس صفحاتی از وب که اخیراً توسط کاربر مشاهده شده‌اند در بخش History مرورگر ذخیره می‌گردند؛ بنابراین گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 2,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر اول سال ۹۴",
      "qNum": 2,
      "page": 1,
      "topic": "icdl-windows",
      "question": "اگر بخواهید بدون استفاده از ماوس، اندازه یک پنجره را تغییر داده و یا آن را حرکت دهید، از کدام مورد استفاده می‌کنید؟",
      "options": [
        "Alt+Space",
        "Ctrl+Shift",
        "Shift+Alt",
        "کلید پنجره روی صفحه‌کلید"
      ],
      "answer": 0,
      "explanation": "کلیدهای ترکیبی Alt+Space منوی کنترلی پنجره (Move و Size) را باز می‌کنند تا بتوان بدون ماوس و با کلیدهای جهت‌نما پنجره را جابه‌جا یا تغییر اندازه داد؛ بنابراین گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 3,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۵",
      "qNum": 3,
      "page": 1,
      "topic": "icdl-concepts",
      "question": "کدام دستگاه قابلیت اتصال از طریق درگاه USB را ندارد؟",
      "options": [
        "Webcam",
        "Printer",
        "Monitor",
        "DVD Drive"
      ],
      "answer": 2,
      "explanation": "مانیتورها به‌طور استاندارد از طریق درگاه‌های تصویری مانند VGA یا HDMI متصل می‌شوند، در حالی که وب‌کم، پرینتر و درایو نوری اکسترنال از USB پشتیبانی می‌کنند؛ گزینه ۳ صحیح است.",
      "note": "به‌روزرسانی فنی: در سیستم‌های جدید برخی مانیتورها دارای درگاه USB-C با قابلیت DisplayPort هستند، اما در استاندارد کلاسیک ICDL پاسخ صحیح همان Monitor است."
    },
    {
      "id": 4,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر سوم سال ۹۵",
      "qNum": 4,
      "page": 1,
      "topic": "icdl-concepts",
      "question": "کدام حافظه دارای سرعت دسترسی بیشتر و ظرفیت کمتری نسبت به دیگر حافظه‌هایی است که CPU به آن‌ها دسترسی دارد؟",
      "options": [
        "EPROM",
        "Cache",
        "RAM",
        "ROM"
      ],
      "answer": 1,
      "explanation": "حافظه Cache (نهان) دارای سرعت دسترسی بسیار بالا و ظرفیت کم است و برای کاهش اختلاف سرعت و تأخیر زمانی بین پردازنده (CPU) و RAM به کار می‌رود؛ گزینه ۲ صحیح است.",
      "note": "در متن PDF گزینه ۱ به‌صورت «EROM» تایپ شده که منظور همان حافظه فقط‌خواندنی پاک‌شدنی EPROM بوده است."
    },
    {
      "id": 5,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 5,
      "page": 2,
      "topic": "icdl-internet",
      "question": "فرض کنید از طریق کامپیوتر شخصی خود، به اینترنت متصل شده‌اید. کدام مورد، جهت قطع ارتباط با اینترنت استفاده می‌شود؟",
      "options": [
        "Disconnect",
        "Eject",
        "No Connect",
        "Close"
      ],
      "answer": 0,
      "explanation": "جهت قطع ارتباط فعال با اینترنت یا شبکه از گزینه Disconnect استفاده می‌شود؛ بنابراین گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 6,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 6,
      "page": 2,
      "topic": "icdl-internet",
      "question": "کدام مورد جهت ایجاد یک زبانه جدید در مرورگر IE مورد استفاده قرار می‌گیرد؟",
      "options": [
        "Ctrl + N",
        "Ctrl + M",
        "Ctrl + W",
        "Ctrl + T"
      ],
      "answer": 3,
      "explanation": "برای باز کردن یک زبانه (Tab) جدید در مرورگر اینترنت اکسپلورر (و همچنین Chrome و Edge و Firefox) از ترکیب کلیدهای Ctrl + T استفاده می‌شود؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 7,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر اول سال ۹۴",
      "qNum": 8,
      "page": 2,
      "topic": "icdl-windows",
      "question": "ترکیب کلیدهای Ctrl و Y، معادل کدام عمل است؟",
      "options": [
        "cut",
        "Undo",
        "print",
        "Redo"
      ],
      "answer": 3,
      "explanation": "ترکیب کلیدهای Ctrl + Y معادل عمل Redo (اجرای مجدد آخرین عمل لغوشده با Ctrl + Z) است؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 8,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 9,
      "page": 3,
      "topic": "icdl-internet",
      "question": "فرض کنید هر روز بخواهید با باز کردن مرورگر خود صفحه پست الکترونیکی شخصی شما، صفحه وب اصلی شرکت یا اداره‌ای که در آن مشغول به کار هستید و یک صفحه خبری مشخص بارگذاری شوند. از چه ابزاری این تنظیمات را انجام می‌دهید؟",
      "options": [
        "Bookmark",
        "Favorite",
        "Home page",
        "History"
      ],
      "answer": 2,
      "explanation": "برای تعیین صفحاتی که هنگام باز کردن مرورگر به‌طور پیش‌فرض بارگذاری می‌شوند، از تنظیمات بخش Home page استفاده می‌کنیم؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 9,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۵",
      "qNum": 10,
      "page": 3,
      "topic": "icdl-windows",
      "question": "اجرا کردن کدام فایل در پوشه یک نرم‌افزار منجر به نصب آن بر روی سیستم‌عامل Windows 7 می‌شود؟",
      "options": [
        "Setup.ini",
        "Setup.inf",
        "Setup.com",
        "Setup.ico"
      ],
      "answer": 2,
      "explanation": "در بین گزینه‌ها فقط پسوند .com جزو فایل‌های اجرایی (Executable) ویندوز است؛ فایل‌های .ini (تنظیمات)، .inf (اطلاعات نصب) و .ico (آیکون) مستقیماً برنامه را اجرا/نصب نمی‌کنند. بنابراین گزینه ۳ صحیح است.",
      "note": "در عمل، امروزه اغلب نصب‌کننده‌ها با پسوند .exe یا .msi عرضه می‌شوند، اما .com نیز یک فایل اجرایی معتبر در ویندوز است."
    },
    {
      "id": 10,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر سوم سال ۹۵",
      "qNum": 11,
      "page": 3,
      "topic": "icdl-windows",
      "question": "کدام فایل را می‌توان جزو فایل‌های قابل اجرا (Executable Files) دانست؟",
      "options": [
        "Filenameexe.txt",
        "Filename.exe.txt",
        "Filename.txt",
        "Filename.txt.exe"
      ],
      "answer": 3,
      "explanation": "در ویندوز همیشه آخرین پسوند بعد از آخرین نقطه نوع فایل را تعیین می‌کند. پسوند .exe مخفف Executable File است، بنابراین فقط Filename.txt.exe یک فایل قابل اجرا محسوب می‌شود و بقیه فایل متنی (.txt) هستند؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 11,
      "exam": 1,
      "source": "دستیاران ستادی سال ۹۴",
      "qNum": 12,
      "page": 3,
      "topic": "icdl-internet",
      "question": "ساده‌ترین راه برای پرینت گرفتن یک نامه در پست الکترونیکی یاهو بدون اینکه سایر مشخصات پست الکترونیکی از قبیل پوشه‌ها چاپ شود چیست؟",
      "options": [
        "نامه را باز کرده و محتویات آن را انتخاب و پس از انتقال به فایل ورد از آن پرینت می‌گیریم",
        "نامه را باز کرده و روی آن کلیک راست کرده و پرینت می‌گیریم",
        "روی نامه کلیک راست کرده و پرینت را انتخاب می‌کنیم",
        "نامه را باز کرده و کلید ctrl و p را فشار می‌دهیم"
      ],
      "answer": 2,
      "explanation": "طبق کلید پاسخنامه PDF، ساده‌ترین روش راست‌کلیک روی نامه و انتخاب گزینه پرینت ذکر شده است؛ گزینه ۳ صحیح است.",
      "note": "یادداشت کاربردی: در نسخه‌های جدید وب‌میل‌ها (مانند Yahoo Mail و Gmail) معمولاً برای چاپ تمیز فقط متن نامه، نامه را باز کرده و از آیکون Print داخل خود پیام استفاده می‌شود."
    },
    {
      "id": 12,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر دوم سال ۹۴",
      "qNum": 13,
      "page": 4,
      "topic": "icdl-internet",
      "question": "کدام مورد جهت تغییر دادن Home Page مرورگر مناسب است؟",
      "options": [
        "جستجو در وب برای Home Page",
        "ارسال درخواست به ISP سرویس‌دهنده",
        "ذخیره‌سازی یک صفحه وب به عنوان Bookmark",
        "استفاده از تنظیمات مرورگر"
      ],
      "answer": 3,
      "explanation": "برای تعیین یا تغییر دادن صفحه خانگی (Home Page) مرورگر، از بخش تنظیمات خود مرورگر استفاده می‌شود و سایر گزینه‌ها ارتباطی با این کار ندارند؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 13,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۵",
      "qNum": 14,
      "page": 4,
      "topic": "icdl-word",
      "question": "در نرم‌افزار Word 2007 نتیجه فشردن کلیدهای Ctrl و → در یک متن فارسی کدام است؟",
      "options": [
        "پرش به ابتدای کلمه قبلی",
        "انتخاب خط از ابتدا تا مکان فعلی",
        "انتخاب کلمه قبلی",
        "پرش به ابتدای خط"
      ],
      "answer": 0,
      "explanation": "چون جهت نگارش متن فارسی راست‌به‌چپ (RTL) است، فشردن Ctrl + Right Arrow نشانگر را یک کلمه به سمت عقب (ابتدای کلمه قبلی) منتقل می‌کند؛ گزینه ۱ صحیح است.",
      "note": "توجه کنید در متن انگلیسی (چپ‌به‌راست)، Ctrl + → به کلمه بعدی می‌پرد."
    },
    {
      "id": 14,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۵",
      "qNum": 15,
      "page": 4,
      "topic": "icdl-word",
      "question": "کدام مورد به ترتیب برای ادغام و جدا کردن سلول‌های یک جدول استفاده می‌شود؟",
      "options": [
        "Split Table – Split Cell",
        "Split Cell – Merge Cell",
        "Insert Cell – Merge Cell",
        "Insert Cell – Split Cell"
      ],
      "answer": 1,
      "explanation": "طبق کلید PDF گزینه ۲ انتخاب شده است؛ Merge Cells برای ادغام کردن سلول‌ها و Split Cells برای جدا کردن/تقسیم یک سلول به چند سلول به کار می‌رود.",
      "note": "توجه به ترتیب در کلید PDF: سؤال گفته «به ترتیب ادغام و جدا کردن» که از نظر فنی باید «Merge Cell – Split Cell» باشد، اما در PDF به دلیل جابه‌جایی ترتیب/نوشتار RTL، گزینه ۲ (Split Cell – Merge Cell) کلید شده است."
    },
    {
      "id": 15,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر سوم سال ۹۵",
      "qNum": 16,
      "page": 4,
      "topic": "icdl-windows",
      "question": "کدام مورد می‌تواند راهکاری برای نصب فونت‌های اضافی در سیستم‌عامل Windows 7 باشد؟",
      "options": [
        "کپی کردن فونت‌ها در C:\\Windows",
        "ایجاد یک پوشه به نام Fonts در C:\\Windows و کپی کردن فونت‌ها در آن پوشه",
        "کپی کردن فونت‌ها در Control Panel ==> Fonts",
        "نصب فونت‌ها در هنگام نصب سیستم‌عامل"
      ],
      "answer": 2,
      "explanation": "برای نصب فونت جدید در ویندوز می‌توانید فایل‌های فونت را در مسیر Control Panel ==> Fonts (که همان پوشه سیستمی C:\\Windows\\Fonts است) کپی کنید؛ گزینه ۳ صحیح است.",
      "note": "در ویندوز ۷ به بعد همچنین می‌توان روی فایل فونت راست‌کلیک کرده و گزینه Install را زد."
    },
    {
      "id": 16,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 17,
      "page": 5,
      "topic": "icdl-internet",
      "question": "کدام توصیف زیر در مورد موتور جستجو صحیح می‌باشد؟",
      "options": [
        "برنامه‌ای است که جهت پیدا کردن یک اتصال به اینترنت استفاده می‌شود.",
        "برنامه‌ای است که به کاربر کمک می‌کند تا اطلاعات روی اینترنت را پیدا کند.",
        "برنامه‌ای است که جهت پیدا کردن صفحات وبی که اخیراً بازدید شده‌اند استفاده می‌شود.",
        "برنامه‌ای است برای پیدا کردن افرادی که در یک روز مشخص از یک صفحه بازدید کرده‌اند."
      ],
      "answer": 1,
      "explanation": "موتور جستجو (مانند Google یا Yahoo) سرویسی است که به کاربر کمک می‌کند صفحات و اطلاعات مورد نظر خود را روی اینترنت پیدا کند؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 17,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر اول سال ۹۴",
      "qNum": 18,
      "page": 5,
      "topic": "icdl-internet",
      "question": "ابزار Bookmark برای صفحات وب، به کدام منظور استفاده می‌شود؟",
      "options": [
        "اطمینان از این که این صفحات در آینده قابل دسترسی هستند.",
        "اطمینان از این که اطلاعات روی صفحه تغییر نمی‌کنند.",
        "ذخیره‌سازی صفحات مورد نظر روی کامپیوتر",
        "دسترسی آسان به صفحات مورد نظر در روزهای آینده"
      ],
      "answer": 3,
      "explanation": "با نشانه‌گذاری (Bookmark / Favorites) نشانی یک صفحه وب، می‌توان در روزهای آینده به سادگی و سرعت دوباره به آن دسترسی پیدا کرد؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 18,
      "exam": 1,
      "source": "آموزش و پرورش سال ۸۹",
      "qNum": 19,
      "page": 5,
      "topic": "icdl-windows",
      "question": "اگر بخواهیم فایل‌های حذف‌شده در رایانه بعداً قابل بازیابی نباشند، در هنگام حذف فایل از کدام کلیدها استفاده می‌شود؟",
      "options": [
        "Ctrl + Del",
        "Del + Alt + Insert",
        "Ctrl + End + Del",
        "Shift + Del"
      ],
      "answer": 3,
      "explanation": "برای حذف دائمی فایل‌ها بدون ارسال به سطل بازیافت (Recycle Bin)، در هنگام حذف از ترکیب کلیدهای Shift + Delete استفاده می‌شود؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 19,
      "exam": 1,
      "source": "آموزش و پرورش سال ۸۹",
      "qNum": 20,
      "page": 5,
      "topic": "icdl-internet",
      "question": "کدام گذرواژه برای پیشگیری از هک شدن مناسب‌تر است؟",
      "options": [
        "AlI REZA",
        "201022",
        "3hamed5",
        "#1234p-"
      ],
      "answer": 3,
      "explanation": "گذرواژه #1234p- ترکیبی از حروف، اعداد و نمادهای ویژه (# و -) است و بنابراین نسبت به نام، عدد ساده یا ترکیب صرفاً حرفی-عددی مقاومت بیشتری دارد؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 20,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر اول سال ۹۴",
      "qNum": 21,
      "page": 6,
      "topic": "icdl-internet",
      "question": "اگر بخواهید یک صفحه وب به حالت تمام‌صفحه درآید، از کدام کلید کمک می‌گیرید؟",
      "options": [
        "F11",
        "F9",
        "F5",
        "F2"
      ],
      "answer": 0,
      "explanation": "برای نمایش تمام‌صفحه (Full Screen) یک صفحه وب در مرورگر از کلید F11 استفاده می‌شود (با فشردن مجدد آن از حالت تمام‌صفحه خارج می‌شوید)؛ گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 21,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر اول سال ۹۴",
      "qNum": 22,
      "page": 6,
      "topic": "icdl-internet",
      "question": "در پست الکترونیکی، ابزار Compose به کدام منظور استفاده می‌شود؟",
      "options": [
        "ترکیب کردن دو یا چند نامه الکترونیکی با یکدیگر",
        "الحاق یک فایل به نامه الکترونیکی جهت ارسال",
        "آماده کردن یک نامه الکترونیکی جهت ارسال",
        "دریافت یک نامه الکترونیکی"
      ],
      "answer": 2,
      "explanation": "ابزار Compose برای ایجاد و آماده کردن یک نامه الکترونیکی جدید جهت ارسال استفاده می‌شود؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 22,
      "exam": 1,
      "source": "آموزش و پرورش سال ۸۹",
      "qNum": 23,
      "page": 6,
      "topic": "icdl-internet",
      "question": "پیام‌هایی که کاربر تهیه کرده اما هنوز ارسال نکرده است، در کدام پوشه قرار می‌گیرند؟",
      "options": [
        "Inbox",
        "Outbox",
        "Draft",
        "Trash"
      ],
      "answer": 2,
      "explanation": "در صندوق پست الکترونیکی، پیام‌های نوشته‌شده ولی ارسال‌نشده (پیش‌نویس‌ها) در پوشه Draft ذخیره می‌گردند؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 23,
      "exam": 1,
      "source": "آموزش و پرورش سال ۸۹",
      "qNum": 24,
      "page": 6,
      "topic": "icdl-internet",
      "question": "با استفاده از کدام گزینه می‌توان پاسخ پیام الکترونیکی را برای فرستنده ارسال کرد؟",
      "options": [
        "Reply to All",
        "Forward",
        "Send To All",
        "Reply"
      ],
      "answer": 3,
      "explanation": "اگر بخواهیم پاسخ فقط برای فرستنده ایمیل ارسال شود، از گزینه Reply استفاده می‌کنیم (Reply to All برای پاسخ به فرستنده و همه گیرندگان دیگر است)؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 24,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 25,
      "page": 6,
      "topic": "icdl-internet",
      "question": "در هنگام ارسال یک نامه الکترونیکی از طریق Outlook، کدام یک از موارد زیر در کادر attach قرار می‌گیرد؟",
      "options": [
        "فایل‌های ضمیمه‌شده",
        "موضوع نامه",
        "سایر مخاطبین",
        "مخاطب اصلی نامه"
      ],
      "answer": 0,
      "explanation": "در نرم‌افزار Outlook (و سایر سرویس‌های ایمیل)، فایل‌های ضمیمه‌شده به نامه در بخش Attach قرار می‌گیرند؛ گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 25,
      "exam": 1,
      "source": "آموزش و پرورش سال ۸۹",
      "qNum": 26,
      "page": 7,
      "topic": "icdl-internet",
      "question": "برای جستجوی کلمه یا عبارتی با ترتیب خاص در یک موتور جستجو از کدام علامت استفاده می‌شود؟",
      "options": [
        "\" \"",
        ", ,",
        "( )",
        "{ }"
      ],
      "answer": 0,
      "explanation": "برای جستجوی دقیق یک کلمه یا عبارت با ترتیب مشخص در موتورهای جستجو، آن عبارت را درون علامت گیومه \" \" قرار می‌دهند؛ گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 26,
      "exam": 1,
      "source": "آموزش و پرورش سال ۸۹",
      "qNum": 27,
      "page": 7,
      "topic": "icdl-internet",
      "question": "آیکن refresh در پنجره Explorer چه عملی را انجام می‌دهد؟",
      "options": [
        "بازگشت به صفحه ماقبل",
        "بارگذاری مجدد صفحه جاری",
        "حرکت اتوماتیک در صفحه جاری",
        "باز نمودن یک پنجره جدید بدون بستن پنجره جاری"
      ],
      "answer": 1,
      "explanation": "آیکون Refresh (معادل کلید F5) برای تازه‌سازی و بارگذاری مجدد محتوای صفحه جاری استفاده می‌شود؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 27,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر اول سال ۹۴",
      "qNum": 28,
      "page": 7,
      "topic": "icdl-concepts",
      "question": "بخشی از یک وب‌سایت داخلی یک شرکت که برای تعدادی از مشتریان قابل دسترسی است، چه نامیده می‌شود؟",
      "options": [
        "Network",
        "Intranet",
        "Internet",
        "Extranet"
      ],
      "answer": 3,
      "explanation": "اکسترانت (Extranet) بخشی از اینترانت خصوصی یک سازمان است که با دسترسی کنترل‌شده در اختیار کاربران خارجی مجاز مانند مشتریان، فروشندگان یا شرکا قرار می‌گیرد؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 28,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 29,
      "page": 7,
      "topic": "icdl-internet",
      "question": "کدام مورد جهت مدیریت ارسال و دریافت نامه‌های الکترونیکی و ذخیره‌سازی آن‌ها مناسب است؟",
      "options": [
        "Outlook",
        "Internet Explorer",
        "ISP",
        "Yahoo"
      ],
      "answer": 0,
      "explanation": "در میان گزینه‌ها، Outlook نرم‌افزار تخصصی مدیریت صندوق پست الکترونیکی (ارسال، دریافت و ذخیره‌سازی ایمیل‌ها) است؛ گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 29,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر سوم سال ۹۵",
      "qNum": 30,
      "page": 8,
      "topic": "icdl-windows",
      "question": "فرض کنید یک پوشه را جهت تغییر نام آماده کرده و اسم آن را حذف می‌کنید و شروع به تایپ کردن نام جدید برای این پوشه نموده‌اید. اگر کلید Esc را فشار دهید چه وضعیتی برای نام پوشه حاصل می‌شود؟",
      "options": [
        "حروف تایپ‌شده به‌عنوان نام انتخاب می‌شوند",
        "خطای نام‌گذاری حاصل می‌شود",
        "به همان نام اولیه خود برمی‌گردد",
        "نام آن به Untitled تغییر می‌کند"
      ],
      "answer": 2,
      "explanation": "فشردن کلید Esc در حین تغییر نام یک فایل یا پوشه باعث لغو عملیات و بازگشت به همان نام قبلی می‌شود؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 30,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 31,
      "page": 8,
      "topic": "icdl-internet",
      "question": "در یک پست الکترونیکی، نامه‌های حذف‌شده ابتدا به کدام پوشه منتقل می‌شوند؟",
      "options": [
        "Draft",
        "Inbox",
        "Trash",
        "Spam"
      ],
      "answer": 2,
      "explanation": "در سرویس‌های پست الکترونیکی، نامه‌های حذف‌شده به‌طور موقت ابتدا در پوشه Trash (یا Deleted Items) قرار می‌گیرند تا امکان بازیابی داشته باشند؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 31,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۴",
      "qNum": 32,
      "page": 8,
      "topic": "icdl-internet",
      "question": "جهت ارسال یک فایل توسط پست الکترونیکی از کدام ابزار کمک می‌گیرید؟",
      "options": [
        "Attach",
        "Copy-Paste",
        "Insert",
        "Upload"
      ],
      "answer": 0,
      "explanation": "برای الصاق و ارسال یک فایل ضمیمه همراه با ایمیل از ابزار Attach استفاده می‌شود؛ گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 32,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر سوم سال ۹۵",
      "qNum": 34,
      "page": 8,
      "topic": "icdl-word",
      "question": "در یک سند Word 2007 کدام مورد می‌تواند کاربر را به یک مکان از پیش تعیین‌شده در سند منتقل کند؟",
      "options": [
        "Bookmarks",
        "Outlines",
        "Subdocuments",
        "Citation"
      ],
      "answer": 0,
      "explanation": "برای نشانه‌گذاری و پرش سریع به یک مکان از پیش تعیین‌شده درون سند از ابزار Bookmarks استفاده می‌شود؛ گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 33,
      "exam": 1,
      "source": "دستیاران ستادی سال ۹۴",
      "qNum": 35,
      "page": 9,
      "topic": "icdl-windows",
      "question": "در محیط ویندوز با یک بار کلیک چپ کردن روی یک فایل یا پوشه آن را انتخاب کرده‌اید؛ اگر مجدداً روی آیکون انتخاب‌شده کلیک چپ کنید چه اتفاقی می‌افتد؟",
      "options": [
        "عمل خاصی اتفاق نمی‌افتد",
        "فایل یا پوشه مورد نظر باز می‌شود",
        "امکان نام‌گذاری مجدد روی فایل فراهم می‌شود",
        "امکان ایجاد shortcut فراهم خواهد شد"
      ],
      "answer": 0,
      "explanation": "برای باز کردن یک فایل یا پوشه باید روی آن دوبار کلیک سریع (Double-Click) کرد؛ کلیک چپ مجدد روی آیکونِ انتخاب‌شده عمل خاصی انجام نمی‌دهد. گزینه ۱ صحیح است.",
      "note": "اگر روی «متنِ نام» فایل/پوشه (و نه تصویر آیکون آن) با مکث کلیک شود، حالت تغییر نام فعال می‌گردد."
    },
    {
      "id": 34,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر دوم سال ۹۴",
      "qNum": 36,
      "page": 9,
      "topic": "icdl-concepts",
      "question": "کدام مورد بیانگر واحد نرخ انتقال اطلاعات است؟",
      "options": [
        "سیکل ثانیه",
        "بایت ثانیه",
        "بیت بر ثانیه",
        "هرتز"
      ],
      "answer": 2,
      "explanation": "واحد استاندارد نرخ انتقال اطلاعات در شبکه‌های کامپیوتری بیت بر ثانیه (bps — bits per second) است؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 35,
      "exam": 1,
      "source": "دستیاران ستادی سال ۹۴",
      "qNum": 37,
      "page": 9,
      "topic": "icdl-concepts",
      "question": "روش رایج درگاه اتصال یک گوشی همراه به یک شبکه محلی کدام است؟",
      "options": [
        "Wireless",
        "Wi-Fi",
        "Infrared",
        "Bluetooth"
      ],
      "answer": 1,
      "explanation": "برای اتصال رایج یک گوشی همراه به شبکه محلی (LAN بی‌سیم) از فناوری Wi-Fi استفاده می‌شود؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 36,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر دوم سال ۹۴",
      "qNum": 38,
      "page": 9,
      "topic": "icdl-windows",
      "question": "نام‌گذاری درایوهای محلی یک کامپیوتر شخصی، به‌طور پیش‌فرض با کدام حرف شروع می‌شود؟",
      "options": [
        "B",
        "C",
        "D",
        "A"
      ],
      "answer": 1,
      "explanation": "اولین درایو محلی هارددیسک در ویندوز به‌طور پیش‌فرض با حرف C شروع می‌شود (A و B به‌صورت تاریخی برای فلاپی‌دیسک اختصاص داشتند)؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 37,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 39,
      "page": 9,
      "topic": "icdl-windows",
      "question": "در محیط ویندوز، برنامه‌های در حال اجرا توسط کدام نوار نمایش داده می‌شود؟",
      "options": [
        "Toolbar",
        "Title Bar",
        "Menu Bar",
        "Taskbar"
      ],
      "answer": 3,
      "explanation": "نوار وظیفه (Taskbar) در پایین صفحه‌نمایش، برنامه‌های باز و در حال اجرا را نشان می‌دهد؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 38,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر دوم سال ۹۴",
      "qNum": 40,
      "page": 10,
      "topic": "icdl-windows",
      "question": "تصاویر کوچک در محیط Windows چه نامیده می‌شود؟",
      "options": [
        "Drive",
        "Shortcut",
        "Soft ware",
        "Icon"
      ],
      "answer": 3,
      "explanation": "تصاویر گرافیکی کوچک که نماینده برنامه‌ها، فایل‌ها و پوشه‌ها در محیط ویندوز هستند Icon نام دارند؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 39,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۵",
      "qNum": 42,
      "page": 10,
      "topic": "icdl-excel",
      "question": "برای محاسبه عبارت A1+A2+A3+B4+B5+B6+7 کدام فرمول مناسب است؟",
      "options": [
        "SUM(A1:A3:B4:B6:7)",
        "SUM(A1: B6+7)",
        "SUM(A1+A3:B4+B6+7)",
        "SUM(A1:A3+B4:B6+7)"
      ],
      "answer": 0,
      "explanation": "طبق کلید پاسخنامه PDF، گزینه ۱ انتخاب شده است.",
      "note": "خطای فنی در سؤال/کلید PDF: هیچ‌یک از گزینه‌ها نحو استاندارد اکسل ندارند! فرمول صحیح در اکسل =SUM(A1:A3, B4:B6, 7) (یا با ; در تنظیمات منطقه‌ای فارسی) است و علامت = نیز در ابتدای فرمول ضروری است."
    },
    {
      "id": 40,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر سوم سال ۹۵",
      "qNum": 43,
      "page": 10,
      "topic": "icdl-word",
      "question": "در یک سند Word 2007 ابزار لازم برای ایجاد شماره خط در حاشیه سند در کدام بخش قرار دارد؟",
      "options": [
        "Insert",
        "View",
        "Refrences",
        "Page Layout"
      ],
      "answer": 3,
      "explanation": "برای شماره‌گذاری خطوط سند در حاشیه، از سربرگ Page Layout ← گروه Page Setup ← گزینه Line Numbers استفاده می‌شود؛ گزینه ۴ صحیح است.",
      "note": "در Word 2013 به بعد، این سربرگ به نام Layout شناخته می‌شود."
    },
    {
      "id": 41,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۴",
      "qNum": 44,
      "page": 11,
      "topic": "icdl-windows",
      "question": "در سیستم‌عامل ویندوز از کدام موارد زیر می‌توان برای حرکت بین چند پنجره باز استفاده کرد؟",
      "options": [
        "Alt + F4",
        "Alt + Tab",
        "Alt + Space",
        "Ctrl + Esc"
      ],
      "answer": 1,
      "explanation": "برای جابه‌جایی سریع بین پنجره‌های باز در ویندوز از کلیدهای ترکیبی Alt + Tab استفاده می‌شود (Alt + F4 پنجره فعال را می‌بندد)؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 42,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر دوم سال ۹۴",
      "qNum": 45,
      "page": 11,
      "topic": "icdl-internet",
      "question": "کدام مورد می‌تواند یک کامپیوتر را آلوده به ویروس کند؟",
      "options": [
        "اضافه کردن امضای الکترونیکی به یک پیام",
        "باز کردن فایل الحاقی به یک پیام الکترونیکی",
        "انتقال یک پیام الکترونیکی بازنشده به یک پوشه مشخص",
        "حذف یک پیام الکترونیکی بازنشده"
      ],
      "answer": 1,
      "explanation": "بدون باز کردن یا اجرای فایل الحاقی (Attachment) یک پیام آلوده، امکان انتقال ویروس از طریق آن ایمیل وجود ندارد؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 43,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۴",
      "qNum": 46,
      "page": 11,
      "topic": "icdl-internet",
      "question": "در علم کامپیوتر آنتی‌ویروس به کدام معنی است؟",
      "options": [
        "نرم‌افزاری که مانع ورود ویروس به کامپیوتر می‌شود.",
        "سخت‌افزاری که مانع ورود ویروس به کامپیوتر می‌شود.",
        "نرم‌افزاری که جهت تشخیص و حذف یا قرنطینه کردن ویروس استفاده می‌شود.",
        "سخت‌افزاری که در صورت وجود ویروس در کامپیوتر به کاربر اطلاع می‌دهد."
      ],
      "answer": 2,
      "explanation": "آنتی‌ویروس یک نرم‌افزار (نه سخت‌افزار) است که برای اسکن، تشخیص و حذف یا قرنطینه کردن ویروس‌ها و بدافزارها استفاده می‌شود؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 44,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر اول سال ۹۴",
      "qNum": 47,
      "page": 11,
      "topic": "icdl-concepts",
      "question": "فرض کنید در محل کارتان، کامپیوترها به یکدیگر متصل شده‌اند، به‌طوری که کارمندان می‌توانند فایل‌ها و پرینتر را با یکدیگر به اشتراک بگذارند. در اتصال کامپیوترها به یکدیگر، از کدام نوع شبکه استفاده شده است؟",
      "options": [
        "ISDN",
        "LAN",
        "TCP/IP",
        "WAN"
      ],
      "answer": 1,
      "explanation": "LAN (Local Area Network) یا شبکه محلی، شبکه‌ای است که محدوده جغرافیایی کوچکی مانند یک خانه، دفتر کار یا یک ساختمان را پوشش می‌دهد؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 45,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۵",
      "qNum": 49,
      "page": 12,
      "topic": "icdl-excel",
      "question": "در محیط نرم‌افزار Excel در صورت حذف یک سلول ممکن است کدام یک از عملیات زیر بر روی سلول دیگر رخ دهد؟",
      "options": [
        "انتقال سلول‌ها از سمت چپ به راست یا بالا به پایین",
        "انتقال سلول‌ها از سمت راست به چپ یا پایین به بالا",
        "انتقال سلول‌ها از سمت چپ به راست یا پایین به بالا",
        "حذف یک سلول امکان‌پذیر نیست و می‌بایست کل ردیف یا ستون را حذف کرد."
      ],
      "answer": 3,
      "explanation": "طبق کلید پاسخنامه PDF، گزینه ۴ انتخاب شده است.",
      "note": "خطای فنی در کلید PDF: در اکسل حذف یک سلول تکی کاملاً امکان‌پذیر است (راست‌کلیک ← Delete) و در آن صورت می‌توانید انتخاب کنید سلول‌های دیگر به چپ (Shift cells left) یا بالا (Shift cells up) منتقل شوند؛ یعنی در حالت LTR گزینه ۲ درست است."
    },
    {
      "id": 46,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر سوم سال ۹۵",
      "qNum": 50,
      "page": 12,
      "topic": "icdl-excel",
      "question": "درج کدام‌یک از علائم زیر در هنگام نوشتن فرمول در سلول الزامی است؟",
      "options": [
        "وابسته به توابع استفاده‌شده در فرمول است",
        "مساوی",
        "جمع",
        "پرانتز"
      ],
      "answer": 1,
      "explanation": "در اکسل هنگام نوشتن هرگونه فرمول یا تابع داخل سلول، قرار دادن علامت مساوی (=) در ابتدای آن الزامی است؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 47,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۴",
      "qNum": 51,
      "page": 12,
      "topic": "icdl-windows",
      "question": "فایل Text.rar چه نوع فایلی است؟",
      "options": [
        "یک فایل متنی",
        "یک فایل موقت برای یک برنامه کاربردی",
        "یک تصویر",
        "یک فایل فشرده"
      ],
      "answer": 3,
      "explanation": "پسوند .rar مربوط به نرم‌افزار WinRAR و نشان‌دهنده یک فایل فشرده‌شده (Archive) است؛ نام فایل (Text) نوع آن را تعیین نمی‌کند. گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 48,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 52,
      "page": 13,
      "topic": "icdl-word",
      "question": "جهت ایجاد بوک‌مارک در یک سند ورد ۲۰۰۷، به کدام زبانه مراجعه می‌کنید؟",
      "options": [
        "Page layout",
        "Insert",
        "Home",
        "References"
      ],
      "answer": 1,
      "explanation": "ابزار Bookmark در سربرگ Insert (گروه Links) در Word 2007 به بعد قرار دارد؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 49,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۴",
      "qNum": 53,
      "page": 13,
      "topic": "icdl-word",
      "question": "کدام مورد مسیر صحیح تنظیمات مربوط به tab را در یک سند ورد ۲۰۰۷ نشان می‌دهد؟",
      "options": [
        "home -> paragraph -> tab",
        "page layout -> page setup -> tab",
        "insert -> text -> tab",
        "view -> window -> tab"
      ],
      "answer": 1,
      "explanation": "طبق کلید پاسخنامه PDF، گزینه ۲ انتخاب شده است.",
      "note": "خطای فنی در کلید PDF: در Word 2007 به بعد، دکمه Tabs در کادر محاوره‌ای Paragraph قرار دارد؛ بنابراین مسیر واقعی home -> paragraph -> Tabs (گزینه ۱) است (همچنین از گروه Paragraph در Page Layout هم می‌توان همان کادر را باز کرد، اما نه از Page Setup)."
    },
    {
      "id": 50,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۴",
      "qNum": 54,
      "page": 13,
      "topic": "icdl-word",
      "question": "جهت درج یک کادر در حاشیه یک سند ورد ۲۰۰۷ به کدام بخش مراجعه می‌کنید؟",
      "options": [
        "Home",
        "Insert",
        "Mailings",
        "Page layout"
      ],
      "answer": 3,
      "explanation": "در Word 2007 (و Word 2010)، ابزار Page Borders برای رسم کادر دور صفحه از سربرگ Page Layout قابل دسترسی است؛ گزینه ۴ صحیح است.",
      "note": "در Word 2013 به بعد، گزینه Page Borders به سربرگ Design (گروه Page Background) منتقل شده است."
    },
    {
      "id": 51,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۵",
      "qNum": 55,
      "page": 13,
      "topic": "icdl-concepts",
      "question": "در محیط نرم‌افزار ACCESS کدام مورد صحیح است؟",
      "options": [
        "کوچک‌ترین واحد در یک پایگاه داده، رکورد است",
        "اندازه نوع داده Text از نوع داده Memo بیشتر است",
        "امکان ارتباط (Relation) بین جداول وجود ندارد",
        "رابطه چند به یک در پایگاه داده وجود ندارد"
      ],
      "answer": 1,
      "explanation": "طبق کلید پاسخنامه PDF، گزینه ۲ انتخاب شده است.",
      "note": "خطای فنی در کلید PDF: در Access نوع داده Text (Short Text) حداکثر ۲۵۵ کاراکتر نگه می‌دارد در حالی که نوع داده Memo (Long Text) بسیار بزرگ‌تر است (حدود ۶۵,۵۳۵ کاراکتر نمایشی). علاوه بر آن کوچک‌ترین واحد داده فیلد است و امکان تعریف رابطه بین جداول نیز وجود دارد."
    },
    {
      "id": 52,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر سوم سال ۹۵",
      "qNum": 56,
      "page": 13,
      "topic": "icdl-excel",
      "question": "فرض کنید در سلول A1 فرمول B4+D6 را درج کرده‌اید. اگر این سلول را در A2 کپی کنید نتیجه کدام خواهد بود؟",
      "options": [
        "B5+D7",
        "#REF!",
        "C4+E6",
        "B4+D6"
      ],
      "answer": 3,
      "explanation": "طبق کلید پاسخنامه PDF، گزینه ۴ انتخاب شده با این توضیح که همان فرمول عیناً کپی می‌شود.",
      "note": "خطای فنی در کلید PDF: اگر متن B4+D6 بدون علامت مساوی وارد شده باشد عیناً کپی می‌شود؛ اما اگر منظور فرمول واقعی =B4+D6 باشد، به دلیل آدرس‌دهی نسبی با کپی از A1 به A2 شماره سطرها یک واحد افزایش می‌یابند و فرمول به =B5+D7 (گزینه ۱) تبدیل می‌شود."
    },
    {
      "id": 53,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 57,
      "page": 14,
      "topic": "icdl-word",
      "question": "به منظور درج کردن یک رابطه ریاضی در محیط ورد ۲۰۰۷، از کدام مورد استفاده می‌شود؟",
      "options": [
        "Tools->Equation",
        "Insert->Function",
        "Insert->Equation",
        "Tools->Function"
      ],
      "answer": 2,
      "explanation": "برای تایپ و درج روابط و فرمول‌های ریاضی در Word 2007 به بعد از سربرگ Insert ← گروه Symbols ← گزینه Equation استفاده می‌شود؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 54,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 58,
      "page": 14,
      "topic": "icdl-word",
      "question": "اگر بخواهیم در یک سند word بالای هر صفحه یک نوشته ثابت ظاهر شود، چگونه این عمل را انجام می‌دهیم؟",
      "options": [
        "استفاده از table",
        "استفاده از Textbox",
        "استفاده از header",
        "کپی نوشته مورد نظر بالای صفحه"
      ],
      "answer": 2,
      "explanation": "برای قرار دادن متن یا تصویر ثابت در ابتدای (بالای) همه صفحات از ابزار Header و برای انتهای (پایین) همه صفحات از Footer استفاده می‌شود؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 55,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 60,
      "page": 14,
      "topic": "icdl-word",
      "question": "اگر بخواهید در یک سند ورد، در انتهای آخرین خط سند قرار گیرید، از ترکیب کلید ctrl و کدام یک از کلیدهای میانبر زیر استفاده می‌کنید؟",
      "options": [
        "Enter",
        "End",
        "Page Down",
        "Tab"
      ],
      "answer": 1,
      "explanation": "ترکیب کلیدهای Ctrl + End مکان‌نما را به انتهای آخرین خط سند منتقل می‌کند (و Ctrl + Home به ابتدای سند)؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 56,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 62,
      "page": 15,
      "topic": "icdl-word",
      "question": "برای وارد کردن آهنگ، از کدام ابزار زیر استفاده می‌کنید؟",
      "options": [
        "Hyperlink",
        "Symbol",
        "Object",
        "WordArt"
      ],
      "answer": 2,
      "explanation": "برای درج یک فایل صوتی یا چندرسانه‌ای به‌صورت شیء درون سند Word از ابزار Object (در سربرگ Insert) می‌توان استفاده کرد؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 57,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۴",
      "qNum": 63,
      "page": 15,
      "topic": "icdl-word",
      "question": "یک سند ورد را باز کرده و یک جمله در آن تایپ می‌کنیم؛ جمله تایپ‌شده را انتخاب کرده و دو کلید ctrl و I را فشار می‌دهیم. کدام مورد حاصل می‌شود؟",
      "options": [
        "ضخیم شدن فونت",
        "مورب شدن متن",
        "وسط‌چین شدن متن",
        "هم‌تراز شدن متن با پهنای صفحه"
      ],
      "answer": 1,
      "explanation": "میانبر Ctrl + I متن انتخاب‌شده را مورب (Italic) می‌کند (Ctrl + B ضخیم و Ctrl + E وسط‌چین می‌کند)؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 58,
      "exam": 1,
      "source": "دستیاران ستادی سال ۹۴",
      "qNum": 64,
      "page": 15,
      "topic": "icdl-word",
      "question": "جهت نوشتن یک ورد به صورت دو ستونی از کدام یک از موارد زیر استفاده می‌شود؟",
      "options": [
        "Home + Paragraph",
        "Page Layout + Orientation",
        "Home + Style",
        "Page layout + Columns"
      ],
      "answer": 3,
      "explanation": "برای تنظیم متن سند به‌صورت دو یا چندستونی، از مسیر Page Layout → Columns استفاده می‌شود؛ گزینه ۴ صحیح است.",
      "note": "در Word 2013 به بعد نام این سربرگ Layout است."
    },
    {
      "id": 59,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر دوم سال ۹۴",
      "qNum": 65,
      "page": 15,
      "topic": "icdl-word",
      "question": "در محیط Word یک جدول ایجاد کرده‌اید؛ با انتخاب جدول و فشار دادن کلید Delete کدام مورد زیر حاصل خواهد شد؟",
      "options": [
        "پاک شدن محتویات جدول",
        "حذف خطوط جدول",
        "پاک شدن عنوان جدول",
        "حذف جدول"
      ],
      "answer": 0,
      "explanation": "با انتخاب جدول در Word و فشردن کلید Delete تنها محتویات داخل سلول‌های جدول پاک می‌شود و ساختار خود جدول باقی می‌ماند (برای حذف خود جدول باید Backspace یا Delete Table را زد)؛ گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 60,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر اول سال ۹۴",
      "qNum": 66,
      "page": 15,
      "topic": "icdl-word",
      "question": "در نوار ابزار سربرگ Insert در Word، گروهی که شامل سه دکمه Header، Footer و Page Number است، کدام ابزار (گروه) را نشان می‌دهد؟",
      "options": [
        "Text",
        "Paragraph",
        "Header and Footer",
        "Page Setup"
      ],
      "answer": 2,
      "explanation": "در ریبون Word، دکمه‌های Header، Footer و Page Number در گروه Header & Footer از سربرگ Insert قرار دارند؛ گزینه ۳ صحیح است.",
      "note": "توضیح بصری گروه ابزار از تصویر صفحه ۱۵ PDF در متن سؤال بازنویسی شده است."
    },
    {
      "id": 61,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۵",
      "qNum": 68,
      "page": 16,
      "topic": "icdl-powerpoint",
      "question": "یک فایل PowerPoint با پسوند PPSX ذخیره‌شده است. کدام مورد در خصوص این فایل صحیح است؟",
      "options": [
        "قابل ویرایش نیست",
        "به‌طور معمول در حالت Slide Show باز می‌شود",
        "قابل تبدیل به فرمت PDF یا فرمت‌های ویدئویی نیست",
        "به منظور سازگاری با نسخه‌های قدیمی PowerPoint ایجاد می‌شود"
      ],
      "answer": 1,
      "explanation": "فایل‌های با پسوند PPSX (PowerPoint Show) به‌طور معمول هنگام باز شدن مستقیماً در حالت تمام‌صفحه Slide Show اجرا می‌شوند؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 62,
      "exam": 1,
      "source": "آموزش و پرورش سال ۸۹",
      "qNum": 70,
      "page": 16,
      "topic": "icdl-word",
      "question": "خروجی نرم‌افزار word کدام گزینه است؟",
      "options": [
        ".wrd",
        ".doc",
        ".wod",
        ".dox"
      ],
      "answer": 1,
      "explanation": "در نسخه‌های قدیمی‌تر (Word 2003 و پیش از آن)، پسوند پیش‌فرض اسناد ورد .doc بود؛ گزینه ۲ صحیح است.",
      "note": "نکته نسخه‌های جدید: در Word 2007 به بعد پسوند پیش‌فرض اسناد ورد .docx است."
    },
    {
      "id": 63,
      "exam": 1,
      "source": "آموزش و پرورش سال ۸۹",
      "qNum": 71,
      "page": 17,
      "topic": "icdl-word",
      "question": "در word ابزار justify برای چه عملی به کار برده می‌شود؟",
      "options": [
        "تنظیم فاصله بین خطوط",
        "افزایش و کاهش تورفتگی خطوط",
        "ترازبندی صفحه",
        "تنظیم فاصله بین پاراگراف‌ها"
      ],
      "answer": 2,
      "explanation": "ابزار Justify برای ترازبندی هم‌زمان خطوط پاراگراف از هر دو طرف چپ و راست (تراز دوطرفه صفحه/متن) استفاده می‌شود؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 64,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر دوم سال ۹۴",
      "qNum": 72,
      "page": 17,
      "topic": "icdl-word",
      "question": "در یک سند Word با فشار دادن هم‌زمان کلیدهای CTRL و Enter کدام مورد زیر رخ خواهد داد؟",
      "options": [
        "انتخاب paragraph",
        "رفتن به انتهای paragraph",
        "ایجاد یک صفحه جدید",
        "رفتن به انتهای سند"
      ],
      "answer": 2,
      "explanation": "فشردن هم‌زمان Ctrl + Enter یک شکست صفحه (Page Break) درج کرده و صفحه جدیدی ایجاد می‌کند؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 65,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر دوم سال ۹۴",
      "qNum": 73,
      "page": 17,
      "topic": "icdl-word",
      "question": "ترکیب کلیدهای Ctrl و S در یک سند کدام عمل زیر را انجام می‌دهد؟",
      "options": [
        "ایجاد یک سند جدید",
        "باز کردن سند",
        "بستن سند",
        "ذخیره‌سازی تغییرات"
      ],
      "answer": 3,
      "explanation": "ترکیب کلیدهای Ctrl + S تغییرات اعمال‌شده در سند جاری را ذخیره (Save) می‌کند؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 66,
      "exam": 1,
      "source": "آموزش و پرورش سال ۸۹",
      "qNum": 74,
      "page": 17,
      "topic": "icdl-word",
      "question": "به کمک کدام یک از ابزارهای Word می‌توان کلیه تنظیمات متن (رنگ، فونت، اندازه، ...) را به متن دیگری منتقل نمود؟",
      "options": [
        "Format painter",
        "Copy-Paste",
        "Data Copy",
        "Install Format"
      ],
      "answer": 0,
      "explanation": "ابزار Format Painter برای کپی و انتقال قالب‌بندی (رنگ، فونت، اندازه و سبک) از یک متن به متن دیگر به کار می‌رود؛ گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 67,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 75,
      "page": 18,
      "topic": "icdl-excel",
      "question": "جهت فعال‌سازی نوار فرمول‌نویسی (formula bar) در اکسل ۲۰۰۷ به کدام زبانه باید مراجعه کرد؟",
      "options": [
        "insert",
        "data",
        "view",
        "formulas"
      ],
      "answer": 2,
      "explanation": "در سربرگ View و بخش Show، می‌توان تیک گزینه Formula Bar را برای نمایش یا پنهان کردن نوار فرمول فعال یا غیرفعال کرد؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 68,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 76,
      "page": 18,
      "topic": "icdl-excel",
      "question": "در یک جدول اکسل، «گروه ۱ تا ۵» به ترتیب در سطرهای ۲ تا ۶ و «گروه ۶» در سطر ۷ قرار دارند. اگر بخواهید بین گروه ۵ و گروه ۶ یک سطر جدید ایجاد کنید کدام مورد زیر مناسب می‌باشد؟",
      "options": [
        "روی شماره ۶ کلیک راست کرده و گزینه insert را انتخاب می‌کنیم.",
        "روی شماره ۷ کلیک راست کرده و گزینه insert را انتخاب می‌کنیم.",
        "روی شماره ۶ کلیک چپ کرده و از منوی file، new را انتخاب می‌کنیم.",
        "روی شماره ۷ کلیک چپ کرده و از منوی file، new را انتخاب می‌کنیم."
      ],
      "answer": 1,
      "explanation": "در اکسل دستور Insert روی یک سطر، سطر جدید را بالای همان سطر درج می‌کند؛ بنابراین برای افزودن سطر بین گروه ۵ (سطر ۶) و گروه ۶ (سطر ۷)، روی شماره ۷ راست‌کلیک کرده و Insert را می‌زنیم. گزینه ۲ صحیح است.",
      "note": "محتوای جدول صفحه ۱۸ PDF در صورت سؤال توصیف شده است."
    },
    {
      "id": 69,
      "exam": 1,
      "source": "آموزش و پرورش سال ۸۹",
      "qNum": 77,
      "page": 18,
      "topic": "icdl-word",
      "question": "در محیط Word برای انتخاب بخشی از یک متن، کدام کلید حتماً باید پایین نگه داشته شود؟",
      "options": [
        "Ctrl+Shift",
        "Ctrl+Alt",
        "Shift",
        "Ctrl"
      ],
      "answer": 2,
      "explanation": "برای انتخاب پیوسته بخشی از متن (با کلیدهای جهت‌نما یا کلیک)، کلید Shift باید نگه داشته شود؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 70,
      "exam": 1,
      "source": "آموزش و پرورش سال ۸۹",
      "qNum": 78,
      "page": 19,
      "topic": "icdl-word",
      "question": "برای درج پاورقی در نرم‌افزار Word از چه ابزاری استفاده می‌شود؟",
      "options": [
        "Insert – Reference – Footnote",
        "Insert – Symbol",
        "Insert – Reference – Caption",
        "Edit – Go to"
      ],
      "answer": 0,
      "explanation": "در Word 2003 مسیر درج پاورقی Insert – Reference – Footnote بود؛ گزینه ۱ صحیح است.",
      "note": "به‌روزرسانی نسخه: در Word 2007 به بعد، گزینه Insert Footnote در سربرگ References قرار دارد."
    },
    {
      "id": 71,
      "exam": 1,
      "source": "آموزش و پرورش سال ۸۹",
      "qNum": 79,
      "page": 19,
      "topic": "icdl-word",
      "question": "برای درج آرم وزارتخانه و نام مدرسه در تمام صفحات Word از کدام مکان‌ها استفاده می‌شود؟",
      "options": [
        "Header – Footer",
        "Heading Rows Repeat",
        "Heading 1,2",
        "Style"
      ],
      "answer": 0,
      "explanation": "هر محتوایی (متن، شماره صفحه یا آرم) که در Header یا Footer درج شود، به‌طور خودکار در تمام صفحات سند نمایش داده می‌شود؛ گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 72,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 80,
      "page": 19,
      "topic": "icdl-excel",
      "question": "خطای #NUM! در محیط اکسل در کدام مورد ظاهر خواهد شد؟",
      "options": [
        "حذف محتویات یک خانه توسط یک فرمول مورد ارجاع قرار گرفته است",
        "تایپ اشتباه یک فرمول در خانه به لحاظ نگارشی",
        "تقسیم محتویات یک خانه بر صفر",
        "وارد کردن فرمول در یک خانه که منجر به تولید یک عدد خیلی کوچک گردد"
      ],
      "answer": 3,
      "explanation": "خطای #NUM! زمانی رخ می‌دهد که مقدار محاسبه‌شده توسط فرمول از نظر عددی ناممکن یا بیش از حد بزرگ/کوچک باشد (تقسیم بر صفر #DIV/0!، غلط نام تابع #NAME? و حذف ارجاع #REF! است)؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 73,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر سوم سال ۹۵",
      "qNum": 81,
      "page": 20,
      "topic": "icdl-powerpoint",
      "question": "در نوار وضعیت PowerPoint 2007، آیکون «پرده نمایش / پروژکتور» کدام نما را فعال می‌کند؟",
      "options": [
        "Normal",
        "Slide Show",
        "Slide Sorter",
        "Notes Page"
      ],
      "answer": 1,
      "explanation": "آیکون پرده نمایش (پروژکتور) در پاورپوینت نمای Slide Show (اجرای تمام‌صفحه ارائه) را فعال می‌کند؛ گزینه ۲ صحیح است.",
      "note": "آیکون تصویر صفحه ۲۰ PDF در متن سؤال توصیف شده است."
    },
    {
      "id": 74,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۵",
      "qNum": 82,
      "page": 20,
      "topic": "icdl-powerpoint",
      "question": "در محیط نرم‌افزار PowerPoint 2007 با استفاده از ویژگی‌های موجود در گروه Slides (شامل New Slide، Layout، Reset و Delete) کدام عمل امکان‌پذیر نیست؟",
      "options": [
        "بازگرداندن اسلاید به حالت اول و پاک کردن تمام اشیای موجود بر روی آن",
        "ایجاد یک اسلاید جدید با قابلیت انتخاب آرایش‌های پیش‌فرض",
        "تغییر آرایش یک اسلاید، بدون تغییر اشیای موجود بر روی آن",
        "حذف کامل اسلاید به همراه تمام اشیای روی آن"
      ],
      "answer": 2,
      "explanation": "طبق کلید پاسخنامه PDF، گزینه ۳ انتخاب شده است.",
      "note": "نکته فنی در کلید PDF: در عمل گزینه Layout آرایش اسلاید را بدون حذف اشیا عوض می‌کند و گزینه Reset نیز صرفاً موقعیت/قالب بخش‌ها را برمی‌گرداند (اشیای اضافه‌شده را پاک نمی‌کند)؛ با این حال کلید رسمی PDF گزینه ۳ است."
    },
    {
      "id": 75,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 83,
      "page": 21,
      "topic": "icdl-excel",
      "question": "اگر بخواهید محتویات جدول بر اساس یک ستون مرتب شود به کدام بخش مراجعه می‌کنید؟",
      "options": [
        "View",
        "Formulas",
        "Review",
        "Data"
      ],
      "answer": 3,
      "explanation": "جهت مرتب کردن (Sort) محتویات جدول بر اساس یک ستون از سربرگ Data استفاده می‌شود؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 76,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 84,
      "page": 21,
      "topic": "icdl-excel",
      "question": "عبارت R31 در کادر نام (Name Box) نوار فرمول اکسل بیانگر کدام مورد است؟",
      "options": [
        "نام فایل",
        "ردیف و ستون خانه انتخاب‌شده",
        "آخرین خانه حاوی اطلاعات در کاربرگ",
        "محتویات خانه انتخاب‌شده"
      ],
      "answer": 1,
      "explanation": "R عنوان ستون و عدد 31 شماره ردیف (سطر) خانه انتخاب‌شده در کاربرگ اکسل است؛ بنابراین R31 نشانگر ردیف و ستون سلول فعال است. گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 77,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۴",
      "qNum": 85,
      "page": 21,
      "topic": "icdl-excel",
      "question": "در یک کاربرگ از یک فایل اکسل جهت انتخاب چند سطر که به‌طور متوالی واقع شده‌اند از کدام کلید باید کمک گرفت؟",
      "options": [
        "Alt",
        "Ctrl",
        "Shift",
        "Tab"
      ],
      "answer": 2,
      "explanation": "برای انتخاب سطرها یا سلول‌های متوالی و پیوسته از کلید Shift (و برای انتخاب‌های غیرمتوالی از کلید Ctrl) استفاده می‌شود؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 78,
      "exam": 1,
      "source": "دستیاران ستادی سال ۹۴",
      "qNum": 86,
      "page": 21,
      "topic": "icdl-excel",
      "question": "در یک کاربرگ اکسل، اعداد ستون B شامل B1=4، B2=30، B3=3، B4=50، B5=8 هستند و در سلول B6 مقدار 19 نمایش داده شده است. کدام عبارت صحیح است؟",
      "options": [
        "Average(B1;B5)",
        "Average(B1:B5)",
        "MEDIN(B1:B5)",
        "MEDIN(B1;B5)"
      ],
      "answer": 1,
      "explanation": "مجموع اعداد B1 تا B5 برابر 4+30+3+50+8 = 95 است و میانگین آن 95÷5 = 19 می‌شود. برای اشاره به محدوده پیوسته از دونقطه (:) استفاده می‌شود؛ بنابراین Average(B1:B5) صحیح است (گزینه ۲).",
      "note": "برای فرمول واقعی در سلول اکسل علامت مساوی (=) در ابتدای نام تابع لازم است."
    },
    {
      "id": 79,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۴",
      "qNum": 87,
      "page": 22,
      "topic": "icdl-excel",
      "question": "انتخاب کدام فرمت عددی برای یک سلول از یک کاربرگ باعث می‌شود که محتویات آن سلول که فقط عدد می‌باشد به شکل کسری نمایش داده شود؟",
      "options": [
        "Accounting",
        "Currency",
        "Number",
        "Fraction"
      ],
      "answer": 3,
      "explanation": "فرمت عددی Fraction اعداد اعشاری/محتوای عددی سلول را به شکل کسر نمایش می‌دهد؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 80,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر اول سال ۹۴",
      "qNum": 88,
      "page": 22,
      "topic": "icdl-excel",
      "question": "در یک کاربرگ از یک فایل Excel، عمل فیلتر کردن بر اساس کدام داده‌ها قابل انجام است؟",
      "options": [
        "هر ستون",
        "هر سطر",
        "هر ستون یا هر سطر",
        "فقط سطر اول"
      ],
      "answer": 0,
      "explanation": "در یک کاربرگ اکسل، عمل فیلتر کردن استاندارد (AutoFilter) بر اساس مقادیر هر ستون انجام می‌پذیرد؛ گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 81,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۴",
      "qNum": 89,
      "page": 22,
      "topic": "icdl-excel",
      "question": "کدام مورد جهت مرتب‌سازی داده‌های یک کاربرگ از یک فایل Excel مورد استفاده قرار می‌گیرد؟",
      "options": [
        "Data -> Filter",
        "Data -> Sort",
        "Insert -> Chart",
        "Home -> Conditional Formatting"
      ],
      "answer": 1,
      "explanation": "برای مرتب‌سازی صعودی/نزولی داده‌های یک کاربرگ در اکسل از مسیر Data → Sort استفاده می‌شود؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 82,
      "exam": 1,
      "source": "دستیاران ستادی سال ۹۴",
      "qNum": 90,
      "page": 22,
      "topic": "icdl-excel",
      "question": "در سطرهای ۱ تا ۸ ستون A از کاربرگ اکسل اعداد ۱ تا ۸ و در همان سطرها برای ستون B اعداد ۲ تا ۹ قرار دارد و در خانه C1 دستور =A1^B1 را تایپ کرده و در خانه‌های C2 تا C8 کپی می‌کنیم. اگر اعداد ستون‌های A و B را حذف کنیم کدام نتیجه در ستون C حاصل خواهد شد؟",
      "options": [
        "صفر",
        "#NUM!",
        "#REF!",
        "همان نتیجه حاصل خواهد شد."
      ],
      "answer": 1,
      "explanation": "با پاک کردن محتوای سلول‌های A و B، اکسل آن‌ها را معادل صفر در نظر می‌گیرد و عبارت =0^0 در اکسل خطای #NUM! تولید می‌کند؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 83,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر دوم سال ۹۴",
      "qNum": 91,
      "page": 22,
      "topic": "icdl-excel",
      "question": "در محیط Excel ابزار Merge & Center به کدام منظور استفاده می‌شود؟",
      "options": [
        "هم‌ترازسازی محتویات یک خانه",
        "درج کردن یک سمبل در یک خانه",
        "ترکیب کردن دو یا چند خانه و وسط‌چین کردن محتویات خانه‌ها",
        "افزایش پهنای یک ستون"
      ],
      "answer": 2,
      "explanation": "آیکون و دستور Merge & Center دو یا چند سلول انتخاب‌شده را با یکدیگر ترکیب (ادغام) کرده و محتویات را وسط‌چین می‌کند؛ گزینه ۳ صحیح است.",
      "note": "نام ابزار (Merge & Center) از آیکون صفحه ۲۲ PDF در صورت سؤال ذکر شده است."
    },
    {
      "id": 84,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر دوم سال ۹۴",
      "qNum": 92,
      "page": 23,
      "topic": "icdl-excel",
      "question": "در جدول اکسل زیر (سطر ۱: A1=3، B1=1، C1=4؛ سطر ۲: A2=2، B2=7، C2=5)، نتیجه دستور =SUM(A1;C2) کدام مورد خواهد بود؟",
      "options": [
        "8",
        "22",
        "39",
        "6"
      ],
      "answer": 0,
      "explanation": "به دلیل وجود علامت نقطه‌ویرگول (;) بین A1 و C2، فقط همین دو خانه با هم جمع می‌شوند: 3 + 5 = 8. (اگر دونقطه : بود همه ۶ خانه جمع می‌شد و حاصل 22 بود.) گزینه ۱ صحیح است.",
      "note": "نقطه‌ویرگول (;) جداکننده آرگومان در تنظیمات منطقه‌ای فارسی/اروپایی اکسل است؛ در تنظیمات پیش‌فرض انگلیسی آمریکا از کاما (,) استفاده می‌شود."
    },
    {
      "id": 85,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر اول سال ۹۴",
      "qNum": 94,
      "page": 23,
      "topic": "icdl-excel",
      "question": "فرض کنید در یک کاربرگ از یک فایل Excel، ۳۵ ستون دارید. کدام مورد به خانه‌ای که در سطر ۶ و ستون ۲۹ این کاربرگ قرار دارد، اشاره می‌کند؟",
      "options": [
        "C2(6)",
        "AC6",
        "F29",
        "29F"
      ],
      "answer": 1,
      "explanation": "پس از ستون ۲۶ام (Z)، ستون‌های بعدی دوحرفی می‌شوند: ۲۷=AA، ۲۸=AB، ۲۹=AC. چون آدرس سلول به‌صورت «ستون سپس سطر» نوشته می‌شود، پاسخ AC6 است؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 86,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۴",
      "qNum": 95,
      "page": 24,
      "topic": "icdl-excel",
      "question": "به کمک کدام یک از امکانات زیر می‌توان متنی را که در یک سلول اکسل جا نمی‌شود شکست تا در دو خط نمایش داده شود؟",
      "options": [
        "Justify",
        "Fill",
        "Wrap Text",
        "Merge Cell"
      ],
      "answer": 2,
      "explanation": "گزینه Wrap Text باعث می‌شود متن طولانی داخل سلول به‌طور خودکار در همان عرض سلول به خطوط بعدی شکسته شود؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 87,
      "exam": 1,
      "source": "آموزش و پرورش سال ۸۹",
      "qNum": 96,
      "page": 24,
      "topic": "icdl-excel",
      "question": "برای نوشتن فرمول از چه علامتی در ابتدای آن استفاده می‌شود؟",
      "options": [
        "#",
        "=",
        "@",
        "!"
      ],
      "answer": 1,
      "explanation": "برای شروع و نوشتن هر فرمول در اکسل از علامت مساوی (=) در ابتدای آن استفاده می‌کنیم؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 88,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 97,
      "page": 24,
      "topic": "icdl-powerpoint",
      "question": "در طراحی یک فایل پاورپوینت، کدام مورد وضوح بیشتری دارد؟",
      "options": [
        "نوشته‌های روشن با پس‌زمینه تاریک",
        "نوشته‌های تاریک با پس‌زمینه روشن",
        "نوشته‌های تاریک با پس‌زمینه تاریک",
        "نوشته‌های روشن با پس‌زمینه روشن"
      ],
      "answer": 2,
      "explanation": "طبق کلید پاسخنامه PDF، گزینه ۳ انتخاب شده است.",
      "note": "خطای واضح تایپی در کلید PDF: نوشته تاریک روی پس‌زمینه تاریک (یا روشن روی روشن) کمترین خوانایی را دارد! از نظر اصول طراحی پاورپوینت، کنتراست بالا یعنی «نوشته روشن روی پس‌زمینه تاریک» (گزینه ۱) یا «نوشته تاریک روی پس‌زمینه روشن» (گزینه ۲) بیشترین وضوح را دارند."
    },
    {
      "id": 89,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 98,
      "page": 24,
      "topic": "icdl-powerpoint",
      "question": "جهت اعمال کردن طرح‌های از پیش آماده به اسلایدهای یک فایل پاورپوینت ۲۰۰۷، از کدام ابزار کمک گرفته می‌شود؟",
      "options": [
        "SmartArt",
        "Themes",
        "Slide Master",
        "ClipArt"
      ],
      "answer": 1,
      "explanation": "برای اعمال طرح‌ها، رنگ‌بندی‌ها و فونت‌های از پیش آماده روی اسلایدها از سربرگ Design و بخش Themes استفاده می‌شود؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 90,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۴",
      "qNum": 99,
      "page": 25,
      "topic": "icdl-powerpoint",
      "question": "جهت اجرای نمایش یک فایل PowerPoint از اسلاید جاری از کدام مورد استفاده می‌شود؟",
      "options": [
        "F11",
        "F5",
        "Shift + F5",
        "Ctrl + F9"
      ],
      "answer": 2,
      "explanation": "برای شروع نمایش (Slide Show) از اسلاید جاری از کلیدهای Shift + F5 و برای شروع از اولین اسلاید از F5 استفاده می‌شود؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 91,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۵",
      "qNum": 100,
      "page": 25,
      "topic": "icdl-internet",
      "question": "در یک وب‌سایت بر روی لینک یک فایل راست‌کلیک می‌کنید؛ انتخاب کدام مورد باعث دانلود فایل بر روی سیستم شما خواهد شد؟",
      "options": [
        "Copy Link Address",
        "Save As",
        "Save Target As",
        "Copy"
      ],
      "answer": 2,
      "explanation": "در اینترنت اکسپلورر برای دانلود و ذخیره فایل مقصد یک لینک از گزینه Save Target As استفاده می‌شود؛ گزینه ۳ صحیح است.",
      "note": "در مرورگرهای مدرن مانند Chrome، Edge و Firefox همین گزینه با نام Save link as نمایش داده می‌شود."
    },
    {
      "id": 92,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر سوم سال ۹۵",
      "qNum": 101,
      "page": 25,
      "topic": "icdl-powerpoint",
      "question": "در نرم‌افزار PowerPoint 2007 مناسب‌ترین روش برای پرش به اسلایدهای نامتوالی در هنگام ارائه کدام است؟",
      "options": [
        "تغییر به نمای Normal و انتخاب اسلاید مورد نظر",
        "استفاده از کلیدهای جهتی چپ و راست برای بازگشت به عقب و جلو در همان نمای Slide Show",
        "تغییر به نمای Slide Sorter و مرتب‌سازی اسلایدها بر اساس ترتیب نمایش در ارائه",
        "راست‌کلیک بر روی اسلاید و انتخاب اسلاید مورد نظر در Go to Slide"
      ],
      "answer": 3,
      "explanation": "در حین اجرای Slide Show، راست‌کلیک روی صفحه و انتخاب گزینه Go to Slide (یا See All Slides در نسخه‌های جدید) سریع‌ترین راه برای پرش به اسلایدهای نامتوالی است؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 93,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر اول سال ۹۴",
      "qNum": 102,
      "page": 25,
      "topic": "icdl-powerpoint",
      "question": "دکمه‌های جهت‌دار ظاهر شدن اسلاید (از بالا، پایین، چپ یا راست) در بخش Transition نسخه‌های جدید PowerPoint (۲۰۰۷ به بعد) چه کاربردی دارند؟",
      "options": [
        "ایجاد یک نمایش دلخواه از چند اسلاید",
        "حرکت بین بخش‌های مختلف اسلاید",
        "نحوه ظاهر شدن یک اسلاید در حین نمایش",
        "تعیین جهت حرکت یک شکل در یک اسلاید"
      ],
      "answer": 2,
      "explanation": "تنظیمات Effect Options در بخش Transitions نحوه و جهت ظاهر شدن کل یک اسلاید هنگام انتقال در حین نمایش را مشخص می‌کنند؛ گزینه ۳ صحیح است.",
      "note": "محتوای شکل صفحه ۲۵ PDF در متن سؤال توصیف شده است."
    },
    {
      "id": 94,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 103,
      "page": 26,
      "topic": "icdl-powerpoint",
      "question": "در محیط PowerPoint، آیکونی که به‌صورت چهار مربع کوچک کنار هم (چیدمان بندانگشتی اسلایدها) نمایش داده می‌شود، بیانگر کدام وضعیت نمایش است؟",
      "options": [
        "Normal",
        "Reading",
        "Slide Show",
        "Slide Sorter"
      ],
      "answer": 3,
      "explanation": "آیکون چهار مربع کنار هم معرف نمای Slide Sorter است که همه اسلایدها را به‌صورت کوچک و کنار هم برای مرتب‌سازی و مدیریت نمایش می‌دهد؛ گزینه ۴ صحیح است.",
      "note": "آیکون تصویر صفحه ۲۶ PDF در متن سؤال توصیف شده است."
    },
    {
      "id": 95,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 104,
      "page": 26,
      "topic": "icdl-powerpoint",
      "question": "یک فایل پاورپوینت شامل ۲۰ اسلاید دارید. ساده‌ترین راه برای نمایش داده نشدن اسلاید شماره ۱۵ در حین نمایش، استفاده از کدام ابزار می‌باشد؟",
      "options": [
        "Hide Slide",
        "Delete Slide",
        "Custom Slide Show",
        "Timing Slide Show"
      ],
      "answer": 0,
      "explanation": "ساده‌ترین راه برای نمایش ندادن موقت یک اسلاید خاص در حین ارائه (بدون حذف دائمی آن)، استفاده از ابزار Hide Slide است؛ گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 96,
      "exam": 1,
      "source": "دستیاران ستادی سال ۹۴",
      "qNum": 105,
      "page": 26,
      "topic": "icdl-powerpoint",
      "question": "جهت زمان‌بندی انتقال از یک اسلاید به اسلاید دیگر از کدام زبانه استفاده می‌شود؟",
      "options": [
        "Animations",
        "Slide Show",
        "Design",
        "View"
      ],
      "answer": 1,
      "explanation": "طبق کلید پاسخنامه PDF، از زبانه Slide Show (گزینه Rehearse Timings برای تمرین و ثبت زمان‌بندی کل ارائه) استفاده می‌شود؛ گزینه ۲ صحیح است.",
      "note": "نکته نسخه‌های جدید: در PowerPoint 2010 به بعد، زمان‌بندی دقیق انتقال بین هر اسلاید (After) در سربرگ Transitions قرار دارد و Rehearse Timings همچنان در سربرگ Slide Show است."
    },
    {
      "id": 97,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 106,
      "page": 26,
      "topic": "icdl-powerpoint",
      "question": "فرض کنید بخواهید در حین نمایش یک فایل power point یک فایل صوتی در پس‌زمینه پخش شود. جهت اضافه کردن فایل صوتی مورد نظر از کدام بخش کمک می‌گیرید؟",
      "options": [
        "Animation",
        "Home",
        "Insert",
        "Slide Show"
      ],
      "answer": 2,
      "explanation": "برای درج فایل صوتی در ارائه پاورپوینت از سربرگ Insert (گزینه Audio / Sound) استفاده می‌شود؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 98,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر دوم سال ۹۴",
      "qNum": 107,
      "page": 27,
      "topic": "icdl-powerpoint",
      "question": "اگر بخواهید برای یک اسلاید توضیحی اضافه کنید از کدام نوع نمایش استفاده می‌کنید؟",
      "options": [
        "Notes page",
        "Outline",
        "Slide Master",
        "Normal"
      ],
      "answer": 0,
      "explanation": "از نمای Notes Page برای درج یادداشت‌ها و توضیحات تکمیلی ارائه‌دهنده استفاده می‌شود (این یادداشت‌ها هنگام نمایش روی صفحه مخاطب دیده نمی‌شوند اما قابل چاپ هستند)؛ گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 99,
      "exam": 1,
      "source": "تأمین اجتماعی سال ۹۳ و ۹۴",
      "qNum": 108,
      "page": 27,
      "topic": "icdl-powerpoint",
      "question": "یک فایل power point با کدام یک از پسوندهای word (الف: rtf، ب: doc، ج: dot) قابل ذخیره‌سازی است؟",
      "options": [
        "الف و ب",
        "ب و ج",
        "فقط ج",
        "فقط الف"
      ],
      "answer": 3,
      "explanation": "فقط پسوند rtf (Rich Text Format) در فهرست Save As پاورپوینت برای ذخیره طرح/متن ارائه قابل انتخاب و سازگار با Word است؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 100,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۴",
      "qNum": 109,
      "page": 27,
      "topic": "icdl-powerpoint",
      "question": "اگر در محیط پاورپوینت ۲۰۰۷ یک فایل را به شکل نمایشی (Power Point Show) ذخیره کنیم پسوند آن کدام مورد خواهد بود؟",
      "options": [
        "ppt",
        "potx",
        "pptx",
        "ppsx"
      ],
      "answer": 3,
      "explanation": "فایل‌های نمایشی در PowerPoint 2007 به بعد با پسوند ppsx ذخیره می‌شوند (pptx فایل عادی و potx الگوی طراحی است)؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 101,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۵",
      "qNum": 110,
      "page": 27,
      "topic": "icdl-internet",
      "question": "در صورتی که یک نامه را از صندوق ورودی پست الکترونیکی خود به شکل معمولی حذف کنید کدام عمل انجام می‌شود؟",
      "options": [
        "انتقال از صندوق ورودی به پوشه نامه‌های حذف‌شده و قابل بازگردانی به صندوق ورودی",
        "کپی از صندوق ورودی به پوشه نامه‌های حذف‌شده و قابل بازگردانی به صندوق ورودی",
        "انتقال از صندوق ورودی به پوشه نامه‌های حذف‌شده و قابل بازگردانی به OUT BOX",
        "کپی از صندوق ورودی به پوشه نامه‌های حذف‌شده و قابل بازگردانی به OUT BOX"
      ],
      "answer": 0,
      "explanation": "با حذف معمولی یک ایمیل از Inbox، آن پیام به پوشه Trash/Deleted Items منتقل (نه کپی) می‌شود و همچنان قابل بازگردانی به صندوق ورودی است؛ گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 102,
      "exam": 1,
      "source": "دستیاران ستادی سال ۹۴",
      "qNum": 111,
      "page": 28,
      "topic": "icdl-powerpoint",
      "question": "یک فایل PowerPoint شامل ۶۵ اسلاید می‌باشد. اگر بخواهید در پایین هر ۶۵ اسلاید به‌صورت «شماره اسلاید» ظاهر شود از کدام ابزار استفاده می‌کنید؟",
      "options": [
        "Slide Master",
        "Slide Number",
        "Slide Sorter",
        "Object"
      ],
      "answer": 1,
      "explanation": "برای درج خودکار شماره اسلاید در پایین تمام اسلایدها از ابزار Slide Number (در سربرگ Insert ← Header & Footer) استفاده می‌شود؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 103,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر دوم سال ۹۴",
      "qNum": 112,
      "page": 28,
      "topic": "icdl-powerpoint",
      "question": "به‌طور معمول اولین اسلاید در یک فایل PowerPoint چه نوع اسلایدی است؟",
      "options": [
        "Title and Content",
        "Title only",
        "Title Slide",
        "Blank"
      ],
      "answer": 2,
      "explanation": "اولین اسلاید در یک ارائه جدید به‌طور پیش‌فرض از نوع Title Slide (دارای عنوان اصلی و زیرعنوان) است؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 104,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر اول سال ۹۴",
      "qNum": 113,
      "page": 28,
      "topic": "icdl-powerpoint",
      "question": "فرض کنید داخل یک اسلاید از یک فایل PowerPoint، برای یک نوشته از ابزار Exit → fade استفاده کرده‌اید. کدام یک از موارد زیر حاصل خواهد شد؟",
      "options": [
        "در حین نمایش این اسلاید، نوشته مورد نظر به‌تدریج ظاهر خواهد شد.",
        "در حین نمایش این اسلاید، نوشته مورد نظر به‌تدریج محو خواهد شد.",
        "نوشته مورد نظر به‌تدریج محو و سپس ظاهر خواهد شد.",
        "نوشته مورد نظر به‌تدریج ظاهر و سپس محو خواهد شد."
      ],
      "answer": 1,
      "explanation": "انیمیشن‌های دسته Exit برای خارج کردن عنصر از اسلاید هستند و جلوه Fade باعث می‌شود نوشته در حین نمایش به‌تدریج محو گردد؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 105,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۴",
      "qNum": 114,
      "page": 28,
      "topic": "icdl-powerpoint",
      "question": "برای ایجاد حرکت در اسلایدها و جلوه‌های جایگزینی کدام پنجره در PowerPoint مورد استفاده قرار می‌گیرد؟",
      "options": [
        "Slide Transition",
        "Shared Workspace",
        "Slide Layout",
        "Slide Design"
      ],
      "answer": 0,
      "explanation": "برای ایجاد حرکت و جلوه‌های بصری جایگزینی (انتقال) بین اسلایدها از Slide Transition استفاده می‌شود؛ گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 106,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر اول سال ۹۴",
      "qNum": 115,
      "page": 29,
      "topic": "icdl-concepts",
      "question": "کدام مورد (موارد)، به‌عنوان منبع داده برای تهیه گزارش (Report) در محیط Access استفاده می‌شود؟ (I. Table ، II. Query ، III. Form ، IV. Report)",
      "options": [
        "I و II",
        "I",
        "II و III",
        "III و IV"
      ],
      "answer": 0,
      "explanation": "در Access، منبع داده برای تولید گزارش (Report) جداول (Table) و پرس‌وجوها (Query) هستند؛ گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 107,
      "exam": 1,
      "source": "دستگاه‌های اجرایی - فراگیر دوم سال ۹۴",
      "qNum": 116,
      "page": 29,
      "topic": "icdl-concepts",
      "question": "در محیط Access کدام ابزار برای انتخاب فقط یک وضعیت از بین چند وضعیت مناسب است؟",
      "options": [
        "Check box",
        "Text box",
        "Form",
        "Combo box"
      ],
      "answer": 3,
      "explanation": "برای انتخاب فقط یک گزینه از میان چند گزینه از Combo box استفاده می‌شود (Check box برای انتخاب چند مورد به‌صورت تیک به کار می‌رود)؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 108,
      "exam": 1,
      "source": "دستیاران ستادی سال ۹۴",
      "qNum": 117,
      "page": 29,
      "topic": "icdl-concepts",
      "question": "در محیط access کدام ابزار برای تعیین ارتباط بین جداول مناسب است؟",
      "options": [
        "Macro",
        "Relationship",
        "Object",
        "Dependencies"
      ],
      "answer": 1,
      "explanation": "در Access برای تعریف و مدیریت ارتباط (کلید اصلی/خارجی) بین جداول از ابزار Relationship استفاده می‌شود؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 109,
      "exam": 1,
      "source": "آموزش و پرورش سال ۹۴",
      "qNum": 118,
      "page": 29,
      "topic": "icdl-concepts",
      "question": "در محیط Access مناسب‌ترین ابزار برای ورود و نمایش داده‌ها کدام است؟",
      "options": [
        "Form",
        "Macro",
        "Modules",
        "Report"
      ],
      "answer": 0,
      "explanation": "فرم (Form) واسط کاربرپسند بین کاربر و جداول پایگاه داده برای نمایش، ورود، ویرایش و کنترل دسترسی به داده‌ها است؛ گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 110,
      "exam": 2,
      "source": "آزمون استخدامی Excel (فایل 1 EXCEL/20.pdf)",
      "qNum": 2,
      "page": 1,
      "topic": "icdl-excel",
      "question": "برای ایجاد شرط نامساوی در اکسل از کدام گزینه زیر استفاده می‌شود؟",
      "options": [
        "<>",
        "FALSE",
        "><",
        "≠"
      ],
      "answer": 0,
      "explanation": "در فرمول‌نویسی و توابع شرطی اکسل (مانند IF)، عملگر منطقی نامساوی (مخالف بودن) به شکل <> نوشته می‌شود؛ گزینه ۱ صحیح است.",
      "note": ""
    },
    {
      "id": 111,
      "exam": 2,
      "source": "آزمون استخدامی Excel (فایل 1 EXCEL/20.pdf)",
      "qNum": 4,
      "page": 2,
      "topic": "icdl-excel",
      "question": "به چه دلیل پیغام خطای ##### در یک دستور تغییر نمی‌کند؟",
      "options": [
        "به علت تشخیص ندادن متن موجود در سلول",
        "به علت باریک بودن ستون",
        "به علت حذف سلول‌های به‌کاربرده‌شده در فرمول",
        "هیچ‌کدام"
      ],
      "answer": 1,
      "explanation": "نمایش علامت‌های ##### در اکسل خطای فرمولی نیست و معمولاً به دلیل کم بودن عرض ستون برای نمایش کامل یک عدد یا تاریخ رخ می‌دهد (با عریض کردن ستون برطرف می‌شود)؛ گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 112,
      "exam": 2,
      "source": "آزمون استخدامی Excel (فایل 1 EXCEL/20.pdf)",
      "qNum": 5,
      "page": 2,
      "topic": "icdl-excel",
      "question": "نتیجه محاسبه 12*(3+6/2) در اکسل چه خواهد بود؟",
      "options": [
        "۹.۵",
        "۵۳",
        "۷۲",
        "هیچ‌کدام"
      ],
      "answer": 2,
      "explanation": "ابتدا داخل پرانتز محاسبه می‌شود: اولویت تقسیم بالاتر از جمع است پس 6/2 = 3 و سپس 3+3 = 6. در نهایت 12×6 = 72؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 113,
      "exam": 2,
      "source": "آزمون استخدامی Excel (فایل 1 EXCEL/20.pdf)",
      "qNum": 6,
      "page": 3,
      "topic": "icdl-excel",
      "question": "کدام مورد دارای بالاترین اولویت در خواندن فرمول می‌باشد؟",
      "options": [
        "ضرب",
        "تقسیم",
        "توان",
        "پرانتز"
      ],
      "answer": 3,
      "explanation": "در اولویت عملگرهای اکسل، پرانتز ( ) بالاترین اولویت را دارد و پس از آن توان (^)، ضرب و تقسیم (* و /) و سپس جمع و تفریق (+ و -) ارزیابی می‌شوند؛ گزینه ۴ صحیح است.",
      "note": ""
    },
    {
      "id": 114,
      "exam": 2,
      "source": "آزمون استخدامی Excel (فایل 1 EXCEL/20.pdf)",
      "qNum": 7,
      "page": 3,
      "topic": "icdl-excel",
      "question": "اگر در سلول A1 عدد 1 قرار داشته باشد و در سلول B1 تابع =IF(A1<0;\"negative\";\"zero or Positive\") نوشته شود، نتیجه چه خواهد بود؟",
      "options": [
        "Positive",
        "Zero or Positive",
        "Negative",
        "هیچ‌کدام"
      ],
      "answer": 1,
      "explanation": "چون مقدار A1 برابر 1 است، شرط A1<0 نادرست (False) ارزیابی می‌شود؛ بنابراین بخش سوم تابع IF یعنی \"zero or Positive\" برگردانده می‌شود. گزینه ۲ صحیح است.",
      "note": ""
    },
    {
      "id": 115,
      "exam": 2,
      "source": "آزمون استخدامی Excel (فایل 1 EXCEL/20.pdf)",
      "qNum": 8,
      "page": 3,
      "topic": "icdl-excel",
      "question": "به‌منظور نمایش واحد (مثلاً ریال) جلوی اعداد کدام گزینه را انتخاب می‌کنیم؟",
      "options": [
        "Time",
        "Text",
        "Currency",
        "Date"
      ],
      "answer": 2,
      "explanation": "قالب‌بندی Currency (ارز/واحد پول) برای نمایش نماد یا واحد پولی در کنار مقادیر عددی سلول استفاده می‌شود؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 116,
      "exam": 2,
      "source": "آزمون استخدامی Excel (فایل 1 EXCEL/20.pdf)",
      "qNum": 10,
      "page": 4,
      "topic": "icdl-excel",
      "question": "برای اینکه تابع IF بررسی کند که آیا سلول B3 شامل مقدارهایی بین ۱۵ تا ۲۰ است، از چه شرایطی زیر باید استفاده کرد؟",
      "options": [
        "AND(B3>15, B3<20)",
        "OR(B3>15, B3<20)",
        "AND(B3>=15, B3<=20)",
        "OR(B3>=15, B3<=20)"
      ],
      "answer": 0,
      "explanation": "برای قرار گرفتن عدد اکیداً بین ۱۵ تا ۲۰ هر دو شرط بزرگ‌تر از ۱۵ و کوچک‌تر از ۲۰ باید هم‌زمان برقرار باشند که با تابع AND بیان می‌شود؛ گزینه ۱ صحیح است.",
      "note": "اگر منظور سؤال شامل بودن خود ۱۵ و ۲۰ باشد (از ۱۵ تا ۲۰ شامل ابتدا و انتها)، از گزینه ۳ استفاده می‌شود."
    },
    {
      "id": 117,
      "exam": 2,
      "source": "آزمون استخدامی Excel (فایل 1 EXCEL/20.pdf)",
      "qNum": 11,
      "page": 5,
      "topic": "icdl-excel",
      "question": "برای نمایش ثابت سطر اول یک کاربرگ از چه دستوری استفاده می‌شود؟",
      "options": [
        "New window",
        "Split Pane",
        "Freeze Pane",
        "Arrange window"
      ],
      "answer": 2,
      "explanation": "دستور Freeze Panes (و گزینه Freeze Top Row در سربرگ View) سطر اول یا ناحیه مشخصی از کاربرگ را هنگام پیمایش ثابت نگه می‌دارد؛ گزینه ۳ صحیح است.",
      "note": ""
    },
    {
      "id": 118,
      "exam": 2,
      "source": "آزمون استخدامی Excel (فایل 1 EXCEL/20.pdf)",
      "qNum": 19,
      "page": 7,
      "topic": "icdl-excel",
      "question": "اگر در سلول B3 عدد ۲۷ نوشته شده باشد، کدام مقدار به‌وسیله تابع =MOD(B3,5) بازگردانده خواهد شد؟",
      "options": [
        "۱",
        "۲",
        "۳",
        "۴"
      ],
      "answer": 1,
      "explanation": "تابع MOD باقی‌مانده تقسیم آرگومان اول بر دوم را محاسبه می‌کند: باقی‌مانده تقسیم ۲۷ بر ۵ برابر ۲ است؛ گزینه ۲ صحیح است.",
      "note": ""
    }
  ]
};
