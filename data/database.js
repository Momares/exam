// درس سوم نقشه راه: پایگاه داده — نسخه مصور و پیشرفته
// تعداد سوالات تستی: 321 سوال | تعداد فصل‌ها: 11

window.LESSON_DATABASE = {
  "id": "database",
  "title": "پایگاه داده",
  "englishTitle": "Database Systems",
  "sourceFile": "Database.zip (jozve 36.pdf + soal 90 TASHRIHI.pdf + soal+325.pdf)",
  "totalPages": 151,
  "topics": [
    {
      "id": "architecture-models",
      "title": "معماری، مدل‌ها، ER و کلیدها",
      "icon": "🏗️"
    },
    {
      "id": "relational-algebra-sql",
      "title": "جبر رابطه‌ای، حساب رابطه‌ای و SQL",
      "icon": "🧮"
    },
    {
      "id": "query-optimization",
      "title": "پردازش و بهینه‌سازی پرس‌وجو",
      "icon": "⚡"
    },
    {
      "id": "normalization-design",
      "title": "طراحی پایگاه داده و نرمال‌سازی",
      "icon": "📐"
    },
    {
      "id": "transactions-acid",
      "title": "تراکنش‌ها، ACID و مشکلات همروندی",
      "icon": "🔄"
    },
    {
      "id": "concurrency-control",
      "title": "کنترل همروندی، 2PL، مهر زمانی و بن‌بست",
      "icon": "🔒"
    },
    {
      "id": "recovery-storage",
      "title": "ترمیم، لاگ، پشتیبان‌گیری و RAID",
      "icon": "💾"
    },
    {
      "id": "distributed-db",
      "title": "پایگاه داده توزیع‌شده و 2PC/3PC",
      "icon": "🌐"
    },
    {
      "id": "security-integrity",
      "title": "امنیت، جامعیت، کنترل دسترسی و رمزنگاری",
      "icon": "🛡️"
    },
    {
      "id": "advanced-olap-xml",
      "title": "مباحث پیشرفته (XML/NoSQL/OLAP/معماری چندلایه)",
      "icon": "🚀"
    }
  ],
  "lessons": [
    {
      "topicId": "architecture-models",
      "title": "۱. معماری سه‌سطحی، مدل‌های داده، نمودار ER و انواع کلیدها",
      "summary": "برگرفته از جزوه پایه پایگاه داده (jozve 36.pdf): سطوح External/Conceptual/Physical، شش مرحله طراحی، مدل ER، نهاد ضعیف و کلیدها.",
      "readTime": "۷ دقیقه",
      "content": "<h4>معماری سه‌سطحی پایگاه داده (ANSI/SPARC)</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>سطح (طرح‌واره)</th><th>توضیح</th><th>نکته تستی</th></tr></thead><tbody><tr><td><strong dir=\"ltr\">External Schema (View)</strong></td><td>دید کاربر/برنامه کاربردی به بخشی از داده‌ها</td><td>هر پایگاه داده می‌تواند چندین دید خارجی داشته باشد</td></tr><tr><td><strong dir=\"ltr\">Conceptual Schema (Logical)</strong></td><td>ساختار منطقی کل پایگاه داده (جداول، روابط، قیود)</td><td>مستقل از نحوه ذخیره‌سازی فیزیکی</td></tr><tr><td><strong dir=\"ltr\">Physical Schema</strong></td><td>نحوه واقعی ذخیره روی دیسک، ایندکس‌ها (<span dir=\"ltr\">B-Tree, Hash</span>) و خوشه‌بندی</td><td>کاربر در این سطح دخالتی ندارد</td></tr></tbody></table></div><h4>انواع مدل‌های داده</h4><ul><li><strong>تخت (<span dir=\"ltr\">Flat</span>)</strong>، <strong>شبکه‌ای (<span dir=\"ltr\">Network</span>)</strong>، <strong>رابطه‌ای (<span dir=\"ltr\">Relational</span>)</strong> (پرکاربردترین)، <strong>شی‌گرا (<span dir=\"ltr\">Object-Oriented</span>)</strong>، <strong>شی‌-رابطه‌ای (<span dir=\"ltr\">Object-Relational</span>)</strong>، <strong>قیاسی (<span dir=\"ltr\">Deductive</span>)</strong>، <strong>زمانی (<span dir=\"ltr\">Temporal</span>)</strong>.</li></ul><h4>شش مرحله طراحی پایگاه داده</h4><ol><li><strong>تحلیل نیازمندی‌ها (<span dir=\"ltr\">Requirement Analysis</span>):</strong> شناخت اولیه سیستم.</li><li><strong>طراحی مفهومی (<span dir=\"ltr\">Conceptual Design</span>):</strong> ترسیم نمودار <strong>ER</strong>.</li><li><strong>طراحی منطقی (<span dir=\"ltr\">Logical Design</span>):</strong> تبدیل ER به طرح‌واره رابطه‌ای (<span dir=\"ltr\">Schema</span>).</li><li><strong>پالایش و تصحیح (<span dir=\"ltr\">Refinement</span>):</strong> نرمال‌سازی (<span dir=\"ltr\">Normalization</span>).</li><li><strong>طراحی فیزیکی (<span dir=\"ltr\">Physical Design</span>):</strong> اندیس‌گذاری (<span dir=\"ltr\">B-Tree, Hash</span>) و بخش‌پذیری/خوشه‌بندی (<span dir=\"ltr\">Clustering</span>).</li><li><strong>طراحی امنیتی (<span dir=\"ltr\">Security Design</span>):</strong> تعریف نقش‌ها و سطوح دسترسی (<span dir=\"ltr\">Role-Based Security</span>).</li></ol><h4>مفاهیم کلیدی مدل ER</h4><ul><li><strong>نهاد ضعیف (<span dir=\"ltr\">Weak Entity</span>):</strong> نهادی که به‌تنهایی کلید اصلی یکتا ندارد و وابسته به نهاد مالک است (با کادر پررنگ/دوتایی نمایش داده می‌شود؛ مثل افراد تحت تکفل کارمند).</li><li><strong>درجه ارتباط (<span dir=\"ltr\">Degree</span>):</strong> تعداد نهادهای شرکت‌کننده (دودویی، سه‌گانه <span dir=\"ltr\">Ternary</span>). در جدول رابطه‌ای: تعداد ستون‌ها = <strong>درجه (<span dir=\"ltr\">Degree</span>)</strong> و تعداد سطرها = <strong>کاردینالیتی (<span dir=\"ltr\">Cardinality</span>)</strong>.</li><li><strong>سلسله‌مراتب کلاس‌ها (<span dir=\"ltr\">ISA</span>):</strong> تخصص‌یافتگی (<span dir=\"ltr\">Specialization</span>) و تعمیم (<span dir=\"ltr\">Generalization</span>) با محدودیت‌های <strong>Overlap</strong> (امکان عضویت همزمان) و <strong>Covering</strong> (پوشش کامل زیرکلاس‌ها).</li><li><strong>تجمع (<span dir=\"ltr\">Aggregation</span>):</strong> برقراری ارتباط میان یک نهاد و یک <em>ارتباط دیگر</em> (بسته‌بندی یک ارتباط داخل کادر تا نهاد سوم به آن وصل شود).</li></ul><h4>انواع کلیدها</h4><ul><li><strong>ابرکلید (<span dir=\"ltr\">Super Key</span>):</strong> مجموعه‌ای از صفات که هر تاپل را یکتا شناسایی کند.</li><li><strong>کلید کاندید (<span dir=\"ltr\">Candidate Key</span>):</strong> حداقل ابرکلید (یکتا و غیرقابل کاهش).</li><li><strong>کلید اصلی (<span dir=\"ltr\">Primary Key</span>):</strong> یکی از کلیدهای کاندید که هم <strong><span dir=\"ltr\">NOT NULL</span></strong> و هم <strong><span dir=\"ltr\">UNIQUE</span></strong> است.</li><li><strong>کلید خارجی (<span dir=\"ltr\">Foreign Key</span>):</strong> صفتی در جدول فرزند (<span dir=\"ltr\">Detail</span>) که به کلید اصلی جدول پدر (<span dir=\"ltr\">Master</span>) اشاره می‌کند و <strong>جامعیت ارجاعی (<span dir=\"ltr\">Referential Integrity</span>)</strong> را برقرار می‌سازد.</li></ul>",
      "lessonId": "architecture-models",
      "intro": "معماری پایگاه داده پایه و اساس تمام مباحث بعدی است. در این فصل با معماری سه‌سطحی ANSI/SPARC و دو نوع استقلال داده (فیزیکی و منطقی)، شش مرحله استاندارد طراحی پایگاه داده، مفاهیم کلیدی نمودار ER (نهاد ضعیف، درجه، سلسله‌مراتب ISA و تجمع) و تمایز دقیق میان ابرکلید، کلید کاندید، کلید اصلی و کلید خارجی آشنا می‌شوید.",
      "objectives": [
        "سه سطح طرح‌واره (External، Conceptual، Physical) را تفکیک کرده و استقلال منطقی و فیزیکی داده را تشخیص دهید.",
        "نمودارهای ER شامل روابط 1:N، M:N و نهاد ضعیف (Weak Entity) را به‌درستی به جداول رابطه‌ای نگاشت کنید.",
        "تفاوت ابرکلید، کلید کاندید، کلید اصلی و کلید خارجی و نیز درجه (Degree) و کاردینالیتی (Cardinality) را در تست‌ها به‌سرعت مشخص کنید."
      ],
      "diagrams": [
        "db-three-schema"
      ],
      "examples": [
        {
          "title": "تبدیل نمودار ER (شامل نهاد ضعیف و رابطه M:N) به طرح‌واره رابطه‌ای",
          "problem": "در یک سیستم شرکتی، سه نهاد قوی Department(DeptID, DName)، Employee(EmpID, EName) و Project(ProjID, PTitle) و یک نهاد ضعیف Dependent(DepName, Age) مالکیت‌شده توسط Employee داریم. روابط عبارت‌اند از: Works_In (یک‌به-چند از Department به Employee)، Assigned (چند-به-چند بین Employee و Project با صفت Hours)، و Has_Dep (ارتباط شناسایی‌کننده یک-به-چند از Employee به Dependent). چند جدول رابطه‌ای ساخته می‌شود و کلیدهای اصلی/خارجی کدام‌اند؟",
          "solution": "گام ۱ — نگاشت نهادهای قوی (۳ جدول):\n• Department(DeptID, DName) — کلید اصلی: DeptID\n• Employee(EmpID, EName) — کلید اصلی: EmpID\n• Project(ProjID, PTitle) — کلید اصلی: ProjID\n\nگام ۲ — نگاشت رابطه 1:N (بدون ساخت جدول جدید):\nکلید اصلی سمت «۱» (Department) را به‌عنوان کلید خارجی به سمت «N» (Employee) اضافه می‌کنیم:\n• Employee(EmpID, EName, DeptID) — PK: EmpID | FK: DeptID → Department(DeptID)\n\nگام ۳ — نگاشت نهاد ضعیف Dependent (+۱ جدول):\nنهاد ضعیف کلید یکتای مستقل ندارد؛ پس کلید اصلی نهاد مالک (EmpID) به آن اضافه شده و با کلید جزئی (DepName) کلید ترکیبی می‌سازد (معمولاً همراه با ON DELETE CASCADE):\n• Dependent(EmpID, DepName, Age) — PK: (EmpID, DepName) | FK: EmpID → Employee(EmpID)\n\nگام ۴ — نگاشت رابطه M:N (Assigned) (+۱ جدول):\nبرای هر رابطه چند-به-چند یک جدول واسط با کلیدهای اصلی دو طرف و صفات رابطه می‌سازیم:\n• Assigned(EmpID, ProjID, Hours) — PK: (EmpID, ProjID) | FK: EmpID → Employee, ProjID → Project\n\nجمع‌بندی نهایی: مجموعاً ۵ جدول رابطه‌ای (Department، Employee، Dependent، Project، Assigned) ایجاد می‌شود.",
          "takeaway": "روابط 1:N و ارتباط شناسایی‌کننده نهاد ضعیف جدول جداگانه نمی‌سازند؛ تنها نهادهای قوی، نهادهای ضعیف و روابط M:N (و روابط سه‌گانه) جدول جدید تولید می‌کنند."
        },
        {
          "title": "تشخیص استقلال فیزیکی/منطقی و تعیین کلیدهای کاندید، درجه و کاردینالیتی",
          "problem": "الف) مدیر پایگاه داده روی ستون Major جدول Student یک ایندکس B-Tree ایجاد کرده و فایل جدول را به حافظه SSD منتقل می‌کند (سناریو ۱). سپس جدول Student(SID, Name, Phone) را به دو جدول Student و StudentPhone تقسیم می‌کند بدون آنکه دید خارجی برنامه کاربردی تغییر کند (سناریو ۲). هر سناریو بیانگر کدام استقلال داده است؟\nب) در جدول Enroll با ۴ ستون و ۱۲۰ سطر، Degree و Cardinality چقدر است؟ همچنین اگر SID یکتا و Email نیز یکتا و NOT NULL باشد، آیا {SID, Email} کلید کاندید است؟",
          "solution": "بخش الف — تشخیص استقلال داده (بر اساس معماری سه‌سطحی ANSI/SPARC):\n• سناریو ۱: ایجاد ایندکس و جابه‌جایی فایل روی دیسک فقط طرح‌واره فیزیکی (Physical/Internal Schema) را تغییر می‌دهد و طرح مفهومی و دیدهای خارجی دست‌نخورده می‌مانند ← استقلال فیزیکی داده‌ها (Physical Data Independence).\n• سناریو ۲: تجزیه جدول، طرح‌واره مفهومی (Conceptual Schema) را تغییر می‌دهد، اما با بازتعریف نگاشت، دید خارجی (External Schema) برنامه‌های کاربردی ثابت می‌ماند ← استقلال منطقی داده‌ها (Logical Data Independence) که پیاده‌سازی آن دشوارتر است.\n\nبخش ب — درجه، کاردینالیتی و نوع کلید:\n• در جدول رابطه‌ای: تعداد ستون‌ها = Degree = ۴ | تعداد سطرها = Cardinality = ۱۲۰.\n• چون SID به‌تنهایی یکتا است، {SID} یک کلید کاندید است. همچنین {Email} به‌تنهایی یکتا و NOT NULL است، پس {Email} نیز یک کلید کاندید است.\n• مجموعه {SID, Email} یک ابرکلید (Super Key) است، اما کلید کاندید نیست؛ زیرا حداقل (Minimal) نیست و با حذف یکی از صفات همچنان یکتایی حفظ می‌شود.",
          "takeaway": "تغییر در فیزیکی بی‌اثر بر مفهومی = استقلال فیزیکی؛ تغییر در مفهومی بی‌اثر بر خارجی = استقلال منطقی. کلید کاندید باید حتماً حداقل ابرکلید باشد."
        }
      ],
      "recap": [
        "معماری سه‌سطحی شامل چندین External Schema، یک Conceptual Schema و یک Physical Schema است.",
        "در مدل رابطه‌ای: تعداد ستون‌ها = Degree و تعداد سطرها = Cardinality؛ ترتیب سطرها و ستون‌ها بی‌اهمیت است.",
        "شش مرحله طراحی: تحلیل نیازمندی‌ها → طراحی مفهومی (ER) → طراحی منطقی (Schema) → پالایش (نرمال‌سازی) → طراحی فیزیکی (ایندکس/کلاسترینگ) → طراحی امنیتی.",
        "کلید اصلی = یک کلید کاندید با ویژگی‌های UNIQUE و NOT NULL؛ کلید خارجی جامعیت ارجاعی (Referential Integrity) را برقرار می‌کند."
      ]
    },
    {
      "topicId": "relational-algebra-sql",
      "title": "۲. جبر رابطه‌ای، حساب رابطه‌ای و دستورات SQL (قیود ارجاعی)",
      "summary": "عملگرهای جبر رابطه‌ای، دستورات CREATE/INSERT/UPDATE/DELETE، رفتار ON DELETE/ON UPDATE و حساب رابطه‌ای.",
      "readTime": "۷ دقیقه",
      "content": "<h4>عملگرهای پرکاربرد جبر رابطه‌ای</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>عملگر</th><th>نماد</th><th>کاربرد و نکته تستی</th></tr></thead><tbody><tr><td>انتخاب (تحدید)</td><td dir=\"ltr\">σ<sub>condition</sub>(R)</td><td>انتخاب <strong>سطرهای</strong> مطابق شرط</td></tr><tr><td>تصویر</td><td dir=\"ltr\">Π<sub>attrs</sub>(R)</td><td>انتخاب <strong>ستون‌ها</strong> و حذف تکراری‌ها</td></tr><tr><td>ضرب دکارتی</td><td dir=\"ltr\">A × B</td><td>ترکیب هر سطر A با هر سطر B (درجبر رابطه‌ای جابه‌جاپذیر و شرکت‌پذیر)</td></tr><tr><td>پیوند</td><td dir=\"ltr\">A ⋈ B</td><td>ترکیب بر اساس شرط اشتراک یا مساوات</td></tr><tr><td>اشتراک</td><td dir=\"ltr\">A ∩ B</td><td>معادل <span dir=\"ltr\">B - (B - A)</span></td></tr></tbody></table></div><div class=\"exam-tip\"><strong>💡 دام تستی مهم جبر رابطه‌ای:</strong> تساوی <span dir=\"ltr\">σ<sub>p</sub>(A ∩ B) = σ<sub>p</sub>(A) ∩ σ<sub>p</sub>(B)</span> <strong>صحیح</strong> است، ولی <span dir=\"ltr\">σ<sub>p</sub>(A - B) = σ<sub>p</sub>(B) - σ<sub>p</sub>(A)</span> <strong>غلط</strong> است (ترتیب تفاضل معکوس شده!).</div><h4>دستورات کلیدی SQL (مطابق جزوه)</h4><ul><li><strong>حذف بدون <span dir=\"ltr\">WHERE</span>:</strong> دستور <code dir=\"ltr\">DELETE FROM student</code> <strong>تمامی رکوردهای</strong> جدول را حذف می‌کند (ساختار جدول باقی می‌ماند).</li><li><strong>سیاست‌های کلید خارجی در <span dir=\"ltr\">ON DELETE / ON UPDATE</span>:</strong><ul><li><strong dir=\"ltr\">NO ACTION:</strong> اجازه حذف یا تغییر رکورد پدر در صورت وجود رکورد وابسته در فرزند را نمی‌دهد.</li><li><strong dir=\"ltr\">CASCADE:</strong> حذف/به‌روزرسانی رکورد پدر به‌صورت آبشاری روی رکوردهای مرتبط در فرزند اعمال می‌شود.</li><li><strong dir=\"ltr\">SET DEFAULT (Constant):</strong> مقدار کلید خارجی در رکوردهای فرزند به مقدار پیش‌فرض تعریف‌شده تغییر می‌کند.</li></ul></li></ul><h4>حساب رابطه‌ای و منطق</h4><ul><li>در حساب رابطه‌ای تاپل/دامنه، از فرمول‌های منطقی (<strong>WFF</strong>) استفاده می‌شود. قوانین یکپارچگی در عبارات منطقی به شکل‌های <strong>قوانین تبدیل</strong>، <strong>قوانین محاسباتی</strong> و <strong>قوانین توزیع</strong> ظاهر می‌شوند.</li><li><strong>قواعد کلوزال (<span dir=\"ltr\">Clausal Form</span>):</strong> در <strong>دیدگاه اثبات‌نظری (<span dir=\"ltr\">Proof-Theoretic</span>)</strong> پایگاه داده مجموعه‌ای از اصول موضوعی و قوانین است؛ در <strong>دیدگاه مدل‌نظری (<span dir=\"ltr\">Model-Theoretic</span>)</strong> مجموعه‌ای از حقایق است و محدودیت‌ها باید در هر مدل برقرار باشند.</li></ul>",
      "lessonId": "relational-algebra-sql",
      "intro": "جبر رابطه‌ای زبان رویه‌ای و بنیاد ریاضی پرس‌وجوها در مدل رابطه‌ای است و SQL پیاده‌سازی استاندارد و کاربردی آن در DBMSها به‌شمار می‌آید. در این فصل نگاشت بین عملگرهای جبر رابطه‌ای و دستورات SQL، دام‌های تستی مهم در اتحادهای جبری (مانند اشتراک و تفاضل) و رفتار سیاست‌های جامعیت ارجاعی (ON DELETE / ON UPDATE) را بررسی می‌کنیم.",
      "objectives": [
        "عبارات جبر رابطه‌ای (σ، Π، ⋈، ×، −، ∩) را به کوئری SQL معادل تبدیل کرده و به تفاوت حذف تکراری‌ها توجه کنید.",
        "درستی یا نادرستی اتحادهای جبری پرکاربرد (به‌ویژه در اشتراک و تفاضل) را تحلیل کنید.",
        "تأثیر سیاست‌های NO ACTION، CASCADE، SET NULL و SET DEFAULT و نیز تفاوت DELETE و DROP را پیش‌بینی کنید."
      ],
      "diagrams": [],
      "examples": [
        {
          "title": "تبدیل عبارت جبر رابطه‌ای به SQL و بررسی دام اتحادهای جبری",
          "problem": "با فرض جداول Student(SID, SName, Dept, GPA) و Enroll(SID, CID, Grade):\nالف) نام دانشجویانی که در درس 'DB101' ثبت‌نام کرده‌اند و معدل آن‌ها بالاتر از ۱۷ است را هم با جبر رابطه‌ای و هم با SQL بنویسید.\nب) آیا تساوی‌های σ_p(A ∩ B) = σ_p(A) ∩ σ_p(B) و σ_p(A − B) = σ_p(B) − σ_p(A) صحیح هستند؟",
          "solution": "بخش الف — جبر رابطه‌ای بهینه‌شده:\nΠ_SName( σ_(GPA > 17)(Student) ⋈_(SID) σ_(CID = 'DB101')(Enroll) )\n• ابتدا شرط‌ها (σ) روی هر جدول اعمال می‌شوند تا تعداد سطرهای ورودی به پیوند کاهش یابد؛ سپس پیوند طبیعی/شرطی روی SID انجام شده و در پایان ستون SName تصویر (Π) می‌شود.\n\nکوئری SQL معادل:\nSELECT DISTINCT S.SName\nFROM Student S\nJOIN Enroll E ON S.SID = E.SID\nWHERE S.GPA > 17 AND E.CID = 'DB101';\n• نکته مهم: در جبر رابطه‌ای عملگر Π ذاتاً سطرهای تکراری را حذف می‌کند (مجموعه‌ای)، اما در SQL باید کلمه DISTINCT را اضافه کنیم تا رفتار مشابه حاصل شود.\n\nبخش ب — آزمون اتحادهای جبری:\n۱) σ_p(A ∩ B) = σ_p(A) ∩ σ_p(B) ← صحیح است (انتخاب روی اشتراک توزیع‌پذیر است).\n۲) σ_p(A − B) = σ_p(B) − σ_p(A) ← غلط است! مثال نقض: فرض کنید A={1,2}، B={2,3} و شرط p: x ≥ 1. سمت چپ برابر {1} است، اما سمت راست برابر {3} می‌شود؛ تفاضل جابه‌جاپذیر نیست. صورت درست: σ_p(A − B) = σ_p(A) − σ_p(B).\n۳) یادآوری: A ∩ B = B − (B − A) صحیح است.",
          "takeaway": "در تبدیل Π به SQL وجود DISTINCT حیاتی است؛ همچنین عملگر تفاضل (−) در جبر رابطه‌ای جابه‌جاپذیر نیست و تغییر ترتیب آن نتیجه را کاملاً برمی‌گرداند."
        },
        {
          "title": "تحلیل سیاست‌های ON DELETE در کلید خارجی و مقایسه DELETE با DROP",
          "problem": "جدول پدر Dept(DeptID PK, DName) شامل سطرهای (10,'CS')، (20,'EE') و (99,'General') است. جدول فرزند Emp(EmpID PK, EName, DeptID FK REFERENCES Dept DEFAULT 99) شامل (1,'Ali',10) و (2,'Sara',20) است. اگر دستور DELETE FROM Dept WHERE DeptID = 10 اجرا شود، در هر یک از سیاست‌های NO ACTION، CASCADE، SET NULL و SET DEFAULT چه رخ می‌دهد؟ همچنین تفاوت DELETE FROM Emp و DROP TABLE Emp چیست؟",
          "solution": "نتیجه اجرای DELETE FROM Dept WHERE DeptID = 10:\n• NO ACTION: چون سطر وابسته (1,'Ali',10) در Emp وجود دارد، سیستم خطای نقض جامعیت ارجاعی داده و حذف را رد می‌کند.\n• CASCADE: سطر (10,'CS') از Dept و به‌صورت آبشاری سطر (1,'Ali',10) از Emp هر دو حذف می‌شوند.\n• SET NULL: سطر (10,'CS') حذف شده و مقدار DeptID برای Ali برابر NULL می‌شود (تنها در صورتی مجاز است که ستون DeptID مجوز NOT NULL نداشته باشد).\n• SET DEFAULT: سطر (10,'CS') حذف شده و مقدار DeptID برای Ali به مقدار پیش‌فرض 99 تغییر می‌کند (چون 99 در جدول پدر موجود است، جامعیت ارجاعی حفظ می‌شود).\n\nمقایسه DELETE بدون WHERE با DROP TABLE:\n• DELETE FROM Emp; → تمام رکوردهای جدول Emp پاک می‌شوند، اما ساختار جدول (ستون‌ها، ایندکس‌ها و قیود) باقی می‌ماند.\n• DROP TABLE Emp; → هم داده‌ها و هم ساختار کامل جدول از کاتالوگ پایگاه داده حذف می‌شوند.",
          "takeaway": "برای اجرای موفق SET DEFAULT، مقدار پیش‌فرض حتماً باید در جدول پدر وجود داشته باشد؛ دستور DELETE بدون WHERE فقط داده‌ها را پاک می‌کند نه ساختار جدول را."
        }
      ],
      "recap": [
        "عملگر σ سطرها را فیلتر می‌کند، Π ستون‌ها را انتخاب و تکراری‌ها را حذف می‌کند و A ∩ B معادل B − (B − A) است.",
        "در جبر رابطه‌ای: σ_p(A ∩ B) = σ_p(A) ∩ σ_p(B) صحیح، اما σ_p(A − B) = σ_p(B) − σ_p(A) غلط است.",
        "سیاست‌های ON DELETE / ON UPDATE: NO ACTION (رد عملیات)، CASCADE (حذف/تغییر آبشاری)، SET NULL و SET DEFAULT.",
        "در حساب رابطه‌ای از فرمول‌های منطقی (WFF) استفاده می‌شود؛ دیدگاه اثبات‌نظری (اصول و قوانین) در مقابل مدل‌نظری (حقایق و مدل‌ها) قرار دارد."
      ]
    },
    {
      "topicId": "query-optimization",
      "title": "۳. پردازش، بهینه‌سازی پرس‌وجو و الگوریتم‌های پیوند (Join)",
      "summary": "چهار مرحله پردازش پرس‌وجو، تبدیلات جبری، CNF، Runstate و مقایسه الگوریتم‌های پیوند.",
      "readTime": "۶ دقیقه",
      "content": "<h4>چهار مرحله اصلی پردازش پرس‌وجو</h4><ol><li><strong>تجزیه (<span dir=\"ltr\">Decomposition</span>):</strong> تبدیل پرس‌وجو به فرم داخلی مناسب برای ماشین.</li><li><strong>بهینه‌سازی (<span dir=\"ltr\">Optimization</span>):</strong> اعمال قوانین جبری/معنایی مستقل از داده‌های واقعی و مسیرهای فیزیکی.</li><li><strong>ایجاد کد (<span dir=\"ltr\">Code Generation</span>):</strong> انتخاب روش اجرای شکل متعارف بهینه‌شده.</li><li><strong>اجرا (<span dir=\"ltr\">Execution</span>):</strong> ساخت نقشه‌های کاندید (<span dir=\"ltr\">Query Plan</span>) و انتخاب ارزان‌ترین نقشه.</li></ol><h4>مقایسه الگوریتم‌های پیاده سازی پیوند (<span dir=\"ltr\">Join</span>)</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>الگوریتم</th><th>ایده اصلی</th></tr></thead><tbody><tr><td><strong>حلقه‌های تو در تو (<span dir=\"ltr\">Nested Loop Join</span>)</strong></td><td>مقایسه هر تاپل از رابطه بیرونی با تمام تاپل‌های رابطه درونی (ساده ولی کند)</td></tr><tr><td><strong>حلقه‌های تودرتوی بلوکی (<span dir=\"ltr\">Block Nested Loop</span>)</strong></td><td>خواندن بلوک‌به‌بلک تاپل‌ها برای کاهش I/O دیسک</td></tr><tr><td><strong>حلقه‌های تودرتو با شاخص (<span dir=\"ltr\">Index Nested Loop</span>)</strong></td><td>استفاده از اندیس روی رابطه درونی به‌جای پیمایش کامل</td></tr><tr><td><strong>مرتب‌سازی – ادغام (<span dir=\"ltr\">Sort-Merge Join</span>)</strong></td><td>مرتب‌سازی هر دو رابطه و سپس ادغام ترتیبی آن‌ها</td></tr><tr><td><strong>درهم‌سازی (<span dir=\"ltr\">Hash Join</span>)</strong></td><td>استفاده از توابع هش از پیش تعریف‌شده برای نگاشت تاپل‌های هر دو رابطه به بخش‌ها (Partitions)</td></tr></tbody></table></div><h4>آمار کاتالوگ و نرمال عطفی (<span dir=\"ltr\">CNF</span>)</h4><ul><li><strong>آمارهای کاتالوگ (<span dir=\"ltr\">System Catalog</span>):</strong> در زمان بیدرنگ (<span dir=\"ltr\">Real-Time</span>) به‌دلیل <strong>سربار زیاد</strong> به‌روز نمی‌شوند؛ بلکه به‌صورت انتخابی با دستور/برنامه <strong><span dir=\"ltr\">RUNSTATS</span></strong> و بنا به درخواست <strong>DBA</strong> به‌روزرسانی می‌گردند.</li><li><strong>انواع راهبردهای بهینه‌سازی پرس‌وجو:</strong> معنایی (<span dir=\"ltr\">Semantic</span>)، کمینه‌سازی پیوند، <span dir=\"ltr\">Top-K</span> و پارامتری.</li><li><strong><span dir=\"ltr\">CNF</span> (نرمال عطفی):</strong> ترکیب عطفی (<span dir=\"ltr\">AND</span>) بندها؛ تنها زمانی درست است که <strong>همه بندها</strong> درست باشند (با نادرست شدن یکی، کل عبارت نادرست است).</li></ul>",
      "lessonId": "query-optimization",
      "intro": "یک پرس‌وجوی SQL تنها «چه می‌خواهیم» را توصیف می‌کند و «چگونه اجرا شود» بر عهده بهینه‌ساز پرس‌وجو (Query Optimizer) است. این فصل چهار مرحله پردازش پرس‌وجو، تبدیلات جبری (مانند پایین راندن انتخاب و تصویر)، آمارهای کاتالوگ سیستم (RUNSTATS)، شکل نرمال عطفی (CNF) و هزینه الگوریتم‌های مختلف پیوند (Join) را آموزش می‌دهد.",
      "objectives": [
        "چهار مرحله پردازش پرس‌وجو (Decomposition → Optimization → Code Generation → Execution) را به ترتیب توضیح دهید.",
        "هزینه I/O دیسک در Nested Loop Join، Block Nested Loop Join و انتخاب بین Hash Join و Sort-Merge Join را محاسبه و مقایسه کنید.",
        "تبدیلات جبری بهینه‌سازی (Selection/Projection Pushdown) را روی درخت پرس‌وجو اعمال کرده و نقش RUNSTATS و CNF را بدانید."
      ],
      "diagrams": [],
      "examples": [
        {
          "title": "مقایسه عددی هزینه I/O در الگوریتم‌های Nested Loop و Block Nested Loop Join",
          "problem": "رابطه R دارای b_R = ۱۰۰ بلوک و n_R = ۲۰۰۰ تاپل، و رابطه S دارای b_S = ۵۰۰ بلوک و n_S = ۱۰۰۰۰ تاپل است. حافظه بافر در دسترس M = ۱۲ بلوک (۱۰ بلوک برای رابطه بیرونی، ۱ بلوک برای خواندن رابطه درونی و ۱ بلوک برای خروجی) است. هزینه I/O پیوند R ⋈ S را در سه حالت محاسبه کنید: ۱) Tuple Nested Loop ساده، ۲) Block Nested Loop ساده (۱ بلوک برای بیرونی)، ۳) Chunked BNLJ با M=۱۲. کدام رابطه باید بیرونی باشد؟",
          "solution": "۱) Tuple Nested Loop Join (R بیرونی، S درونی):\nهزینه = b_R + n_R × b_S = 100 + (2000 × 500) = 1,000,100 خواندن/نوشتن بلوک\n\n۲) Simple Block Nested Loop Join (با ۱ بلوک بافر برای R):\nهزینه = b_R + b_R × b_S = 100 + (100 × 500) = 50,100 بلوک\n\n۳) Chunked Block Nested Loop Join (B = M − 2 = 10 بلوک برای رابطه بیرونی):\n• اگر R (کوچک‌تر) بیرونی باشد:\n  ⌈b_R / B⌉ × b_S + b_R = ⌈100 / 10⌉ × 500 + 100 = (10 × 500) + 100 = 5,100 بلوک\n• اگر S (بزرگ‌تر) بیرونی باشد:\n  ⌈b_S / B⌉ × b_R + b_S = ⌈500 / 10⌉ × 100 + 500 = (50 × 100) + 500 = 5,500 بلوک\n← پس قرار دادن رابطه کوچک‌تر (R) به‌عنوان رابطه بیرونی ۴۰۰ عملیات I/O صرفه‌جویی می‌کند!\n\nمقایسه تکمیلی: اگر پیوند مساوی (Equijoin) و هر دو جدول بسیار بزرگ و نامرتب باشند، Hash Join (با هزینه تقریبی 3 × (b_R + b_S) = 1,800 بلوک) بسیار سریع‌تر خواهد بود؛ اگر جداول از قبل مرتب باشند یا خروجی مرتب نیاز باشد، Sort-Merge Join ارجح است.",
          "takeaway": "در تمام گونه‌های Nested Loop و BNLJ همیشه رابطه با تعداد بلوک کمتر را به‌عنوان رابطه بیرونی (Outer) انتخاب کنید؛ استفاده از B = M − 2 بلوک بافر هزینه را به‌شدت کاهش می‌دهد."
        },
        {
          "title": "بهینه‌سازی جبری درخت پرس‌وجو (Pushdown) با شرط‌های CNF",
          "problem": "عبارت خام Π_EName( σ_(Salary > 50 AND DName = 'IT' AND Emp.DeptID = Dept.DeptID)(Emp × Dept) ) را با استفاده از قوانین جبر رابطه‌ای و ساختار عطفی (CNF) بهینه‌سازی کنید. همچنین چرا آمارهای کاتالوگ (System Catalog) در زمان واقعی (Real-Time) به‌روز نمی‌شوند؟",
          "solution": "گام ۱ — تفکیک بندهای CNF (عطف منطقی AND):\nعبارت شرط شامل سه بند است و کل عبارت تنها وقتی درست است که هر سه بند برقرار باشند. پس می‌توانیم آن را به شروط مستقل بشکنیم:\n• شرط فقط مربوط به Emp: Salary > 50\n• شرط فقط مربوط به Dept: DName = 'IT'\n• شرط پیوند دو جدول: Emp.DeptID = Dept.DeptID\n\nگام ۲ — پایین راندن انتخاب (Selection Pushdown) و تبدیل × به ⋈:\nابتدا شرط‌های تک‌جدولی را قبل از پیوند اعمال می‌کنیم و سپس ضرب دکارتی به‌همراه شرط مساوی را به یک پیوند (Join) تبدیل می‌کنیم:\nσ_(Salary > 50)(Emp) ⋈_(DeptID) σ_(DName = 'IT')(Dept)\n\nگام ۳ — پایین راندن تصویر (Projection Pushdown):\nبرای کوچک‌تر شدن تاپل‌های میانی، فقط ستون‌های لازم را نگه می‌داریم (EName و DeptID از Emp؛ فقط DeptID از Dept):\nΠ_EName( Π_(EName, DeptID)(σ_(Salary > 50)(Emp)) ⋈_(DeptID) Π_DeptID(σ_(DName = 'IT')(Dept)) )\n\nدلیل عدم به‌روزرسانی Real-Time آمار کاتالوگ:\nبه‌روزرسانی لحظه‌ای تعداد سطرها و توزیع مقادیر پس از هر INSERT/UPDATE/DELETE سربار بسیار سنگینی روی کارایی سیستم دارد؛ بنابراین این آمارها به‌صورت انتخابی با اجرای ابزار RUNSTATS بنا به درخواست DBA به‌روز می‌شوند.",
          "takeaway": "ابتدا σ (انتخاب)، سپس Π (تصویر) را تا جای ممکن پایین درخت ببرید و هرجا ممکن است × همراه با شرط را به ⋈ تبدیل کنید تا اندازه نتایج میانی حداقل شود."
        }
      ],
      "recap": [
        "ترتیب چهار مرحله پردازش پرس‌وجو: Decomposition → Optimization → Code Generation → Execution.",
        "در الگوریتم‌های Nested Loop، قراردادن رابطه کوچک‌تر به‌عنوان رابطه بیرونی هزینه I/O را کمینه می‌کند.",
        "آمار کاتالوگ به‌دلیل سربار بالا به‌صورت Real-Time به‌روز نمی‌شود و با RUNSTATS (درخواست DBA) تازه می‌گردد.",
        "در شکل نرمال عطفی (CNF) بندها با AND ترکیب می‌شوند؛ نادرست شدن تنها یک بند کل عبارت را نادرست می‌کند."
      ]
    },
    {
      "topicId": "normalization-design",
      "title": "۴. طراحی پایگاه داده و نرمال‌سازی",
      "summary": "اصول تجزیه بدون اتلاف، وابستگی‌های تابعی و نرمال‌سازی جداول در مرحله پالایش.",
      "readTime": "۴ دقیقه",
      "content": "<ul><li><strong>هدف نرمال‌سازی:</strong> حذف افزونگی داده‌ها و جلوگیری از ناهنجاری‌های درج (<span dir=\"ltr\">Insert</span>)، حذف (<span dir=\"ltr\">Delete</span>) و به‌روزرسانی (<span dir=\"ltr\">Update</span>).</li><li><strong>سایر مراحل طراحی:</strong> در مدل رابطه‌ای، ترتیب سطرها و ترتیب ستون‌ها در جدول <strong>مهم نیست</strong>.</li><li><strong>خواص کلیدی تجزیه:</strong> حفظ وابستگی‌ها و پیوند بدون اتلاف (<span dir=\"ltr\">Lossless Join</span>).</li><li><strong>نرمال‌سازی در فرآیند طراحی:</strong> در مرحله چهارم (تحلیل و پالایش / <span dir=\"ltr\">Refinement</span>) انجام می‌شود.</li><li><strong>انواع اشیاء در پایگاه داده شی‌گرا:</strong> علاوه بر جداول، رفتار (متد) و ارث‌بری نیز مدل‌سازی می‌شوند؛ تفاوت کلیدی <span dir=\"ltr\">Foreign Key</span> در مدل رابطه‌ای با ارجاع (<span dir=\"ltr\">Pointer/OID</span>) در مدل شی‌گرا در نحوه پیاده‌سازی ارتباط است.</li></ul>",
      "lessonId": "normalization-design",
      "intro": "نرمال‌سازی در مرحله چهارم طراحی پایگاه داده (Refinement) انجام می‌شود و هدف اصلی آن حذف افزونگی (Redundancy) و پیشگیری از ناهنجاری‌های درج (Insert)، حذف (Delete) و به‌روزرسانی (Update) است. در این فصل با بستار صفات (X⁺)، یافتن کلیدهای کاندید، سطوح نرمال از UNF تا BCNF و دو ویژگی طلایی تجزیه (Lossless Join و Dependency Preservation) مسلط می‌شوید.",
      "objectives": [
        "با محاسبه بستار صفات (X⁺)، تمام کلیدهای کاندید و صفات اصلی (Prime) و غیراصلی را بیابید.",
        "جدول را در سطوح 1NF، 2NF، 3NF و BCNF ارزیابی کرده و تجزیه بدون اتلاف به BCNF انجام دهید.",
        "بررسی کنید آیا یک تجزیه دارای خاصیت پیوند بدون اتلاف (Lossless Join) و حفظ وابستگی (Dependency Preservation) است یا خیر."
      ],
      "diagrams": [
        "db-normalization"
      ],
      "examples": [
        {
          "title": "یافتن تمام کلیدهای کاندید با بستار صفات (X⁺) و تشخیص 3NF در برابر BCNF",
          "problem": "طرح‌واره R(A, B, C, D, E) با مجموعه وابستگی‌های تابعی F = { AB → C, C → D, D → E, E → B } داده شده است. تمام کلیدهای کاندید R را بیابید و مشخص کنید R در 3NF است یا BCNF؟",
          "solution": "گام ۱ — شناسایی صفات اجباری (غایب در سمت راست وابستگی‌ها):\nسمت راست وابستگی‌ها: {C, D, E, B}. صفت A در هیچ سمت راستی ظاهر نشده است؛ پس A حتماً باید در تمام کلیدهای کاندید حضور داشته باشد!\n\nگام ۲ — آزمایش بستار A و ترکیب‌های دوتایی شامل A:\n• A⁺ = {A} ≠ R (پس A به‌تنهایی کلید نیست).\n• (AB)⁺: {A,B} → {A,B,C} (AB→C) → {A,B,C,D} (C→D) → {A,B,C,D,E} (D→E) = R ✅\n• (AC)⁺: {A,C} → {A,C,D} (C→D) → {A,C,D,E} (D→E) → {A,B,C,D,E} (E→B) = R ✅\n• (AD)⁺: {A,D} → {A,D,E} (D→E) → {A,B,D,E} (E→B) → {A,B,C,D,E} (AB→C) = R ✅\n• (AE)⁺: {A,E} → {A,B,E} (E→B) → {A,B,C,E} (AB→C) → {A,B,C,D,E} (C→D) = R ✅\n\nتمام کلیدهای کاندید (مینیمال): { AB, AC, AD, AE } (هر چهار تا ۲-صفتی و شامل A). هیچ کلید کاندید ۳-صفتی دیگری وجود ندارد چون حتماً یکی از این چهار کلید را در خود خواهد داشت.\n\nگام ۳ — بررسی 3NF و BCNF:\nصفات اصلی (عضو حداقل یک کلید کاندید): Prime = {A, B, C, D, E} (همه صفات اصلی‌اند!).\n• بررسی AB → C: سمت چپ (AB) ابرکلید است ✅\n• بررسی C → D و D → E و E → B: سمت راست در هر سه (D, E, B) صفت اصلی است ✅ پس 3NF برقرار است!\n• اما در C → D، سمت چپ C ابرکلید نیست (C⁺ = {C,D,E,B} ≠ R)؛ بنابراین R در BCNF نیست!",
          "takeaway": "هر صفتی که در سمت راست هیچ FDای ظاهر نشود، عضو قطعی همه کلیدهای کاندید است؛ جدولی که تمام صفاتش اصلی (Prime) باشند حتماً در 3NF است، ولی الزاماً در BCNF نیست."
        },
        {
          "title": "تجزیه جدول به BCNF و آزمون Lossless Join و Dependency Preservation",
          "problem": "جدول R(Student, Course, Instructor) با وابستگی‌های F = { (Student, Course) → Instructor, Instructor → Course } داده شده است. این جدول را به BCNF تجزیه کرده و دو خاصیت Lossless Join و Dependency Preservation را بررسی کنید.",
          "solution": "گام ۱ — یافتن کلیدهای کاندید:\nصفت Student در سمت راست هیچ FDای نیست ← جزء همه کلیدها.\n• (Student, Course)⁺ = {Student, Course, Instructor} = R → کلید کاندید اول.\n• (Student, Instructor)⁺ = {Student, Instructor, Course} = R (به‌دلیل Instructor → Course) → کلید کاندید دوم.\n\nگام ۲ — شناسایی نقض BCNF:\nتمام صفات اصلی‌اند، پس R در 3NF هست؛ اما در وابستگی Instructor → Course، سمت چپ (Instructor) ابرکلید نیست (Instructor⁺ = {Instructor, Course} ≠ R). پس BCNF نقض شده است.\n\nگام ۳ — تجزیه بر اساس وابستگی ناقض (Instructor → Course):\n• R₁(Instructor, Course) با وابستگی { Instructor → Course } — کلید اصلی: Instructor (اکنون در BCNF ✅).\n• R₂(Student, Instructor) بدون وابستگی غیربدیهی — کلید اصلی: (Student, Instructor) (اکنون در BCNF ✅).\n\nگام ۴ — بررسی خواص تجزیه:\n• پیوند بدون اتلاف (Lossless Join): اشتراک دو جدول برابر R₁ ∩ R₂ = {Instructor} است. چون Instructor → Course، اشتراک کلید R₁ است (R₁ ∩ R₂ → R₁) ← تجزیه بدون اتلاف است ✅.\n• حفظ وابستگی (Dependency Preservation): وابستگی Instructor → Course در R₁ قابل بررسی است؛ اما وابستگی (Student, Course) → Instructor در هیچ‌یک از دو جدول به‌تنهایی جای نمی‌گیرد (بستار {Student, Course} تحت {Instructor→Course} برابر {Student, Course} است و شامل Instructor نمی‌شود!) ← وابستگی حفظ نشده است ❌.",
          "takeaway": "تجزیه به BCNF همیشه پیوند بدون اتلاف (Lossless Join) را تضمین می‌کند، اما همیشه حفظ وابستگی (Dependency Preservation) را تضمین نمی‌کند؛ در مقابل 3NF هر دو خاصیت را همزمان تضمین می‌کند."
        }
      ],
      "recap": [
        "نرمال‌سازی در مرحله چهارم طراحی (Refinement) برای حذف افزونگی و ناهنجاری‌های Insert/Delete/Update انجام می‌شود.",
        "در 1NF مقادیر اتمیک هستند؛ در 2NF وابستگی جزئی و در 3NF وابستگی تعدی به صفات غیراصلی حذف می‌شود؛ در BCNF سمت چپ هر FD غیربدیهی باید ابرکلید باشد.",
        "قضیه طلایی: R₁ ∩ R₂ → R₁ یا R₁ ∩ R₂ → R₂ شرط کافی و لازم برای پیوند بدون اتلاف در تجزیه دوتایی است.",
        "در پایگاه داده شی‌گرا علاوه بر داده، رفتار (متد) و ارث‌بری مدل می‌شود و به‌جای کلید خارجی از اشاره‌گر/OID استفاده می‌گردد."
      ]
    },
    {
      "topicId": "transactions-acid",
      "title": "۵. تراکنش‌ها، خواص ACID و مشکلات چهارگانه همروندی",
      "summary": "مفاهیم پرتکرار آزمون از هر سه فایل منبع: ACID، commit/rollback، و تداخل‌های WW/WR/RW/RR.",
      "readTime": "۷ دقیقه",
      "content": "<h4>چهار ویژگی بنیادین تراکنش (<span dir=\"ltr\">ACID</span>)</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>ویژگی</th><th>تعریف کلیدی در تست‌ها</th><th>مسئول تضمین</th></tr></thead><tbody><tr><td><strong>تجزیه‌ناپذیری (<span dir=\"ltr\">Atomicity</span>)</strong></td><td>همه یا هیچ (<span dir=\"ltr\">All-or-Nothing</span>)</td><td>مدیر ترمیم</td></tr><tr><td><strong>سازگاری (<span dir=\"ltr\">Consistency</span>)</strong></td><td>تبدیل پایگاه داده از یک وضعیت صحیح به وضعیت صحیح دیگر</td><td>برنامه‌نویس / سیستم جامعیت</td></tr><tr><td><strong>جدایی (<span dir=\"ltr\">Isolation</span>)</strong></td><td>تراکنش‌های همروند نباید اثرات میانی هم را ببینند</td><td>کنترل همروندی / زمان‌بند</td></tr><tr><td><strong>ماندگاری (<span dir=\"ltr\">Durability</span>)</strong></td><td>پس از <span dir=\"ltr\">COMMIT</span>، تغییرات حتی پس از خرابی حفظ می‌شوند</td><td>مدیر ترمیم</td></tr></tbody></table></div><div class=\"exam-tip\"><strong>💡 نکته پرتکرار:</strong> پایگاه داده ممکن است <strong>فقط در حین اجرای تراکنش</strong> در حالت ناسازگار قرار گیرد، نه در شروع یا پایان آن!</div><h4>سناریوهای برخورد عملیات دو تراکنش (R و W)</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>الگو</th><th>مشکل همروندی ایجادشده</th><th>توضیح خلاصه</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>R-R</strong></td><td>بدون مشکل</td><td>خواندن همزمان تداخلی ندارد.</td></tr><tr><td dir=\"ltr\"><strong>W-W</strong></td><td><strong>به‌هنگام‌سازی گم‌شده (<span dir=\"ltr\">Lost Update</span>)</strong></td><td>نوشتن تراکنش دوم، نتیجه تراکنش اول را بازنویسی و نابود می‌کند.</td></tr><tr><td dir=\"ltr\"><strong>W-R</strong></td><td><strong>خواندن کثیف / داده تثبیت‌نشده (<span dir=\"ltr\">Dirty Read / Uncommitted Dependency</span>)</strong></td><td>خواندن مقداری که هنوز <span dir=\"ltr\">COMMIT</span> نشده و ممکن است <span dir=\"ltr\">ROLLBACK</span> شود.</td></tr><tr><td dir=\"ltr\"><strong>R-W</strong></td><td><strong>تحلیل ناسازگار (<span dir=\"ltr\">Inconsistent Analysis</span>) / خواندن غیرقابل‌تکرار</strong></td><td>خواندن یک داده پیش از تغییر و داده دیگر پس از تغییر (مثلاً جمع حساب‌های نادرست: ۱۸۵ به‌جای ۱۷۵!).</td></tr></tbody></table></div><h4>تفاوت خواندن کثیف با پدیده شبح (<span dir=\"ltr\">Phantom</span>)</h4><p>در <strong>خواندن کثیف</strong> مقدار یک رکورد تغییر می‌کند؛ در <strong>پدیده <span dir=\"ltr\">Phantom</span></strong> رکوردهای خوانده‌شده تغییر نمی‌کنند، بلکه <strong>مجموعه‌ای از رکوردهای جدید</strong> به نتیجه اضافه یا کم می‌شوند.</p><h4>زمان‌بندی قابل بازیابی و بدون سقوط آبشاری</h4><ul><li><strong>قابل بازیابی (<span dir=\"ltr\">Recoverable</span>):</strong> اگر <span dir=\"ltr\">T<sub>j</sub></span> از <span dir=\"ltr\">T<sub>i</sub></span> بخواند، <span dir=\"ltr\">T<sub>i</sub></span> باید <strong>زودتر</strong> از <span dir=\"ltr\">T<sub>j</sub></span> عملیات <span dir=\"ltr\">COMMIT</span> را انجام دهد.</li><li><strong>بدون سقوط آبشاری (<span dir=\"ltr\">Cascadeless</span>):</strong> هر تراکنش فقط داده‌هایی را بخواند که نویسنده آن‌ها <strong>قبل از خواندن</strong> <span dir=\"ltr\">COMMIT</span> شده باشد.</li></ul>",
      "lessonId": "transactions-acid",
      "intro": "تراکنش واحد منطقی و تجزیه‌ناپذیر کار در پایگاه داده است. این فصل چهار ویژگی بنیادین ACID، نمودار انتقال وضعیت یک تراکنش (از Active تا Committed یا Aborted)، چهار سناریوی تداخل خواندن و نوشتن (R-R، W-W، W-R، R-W)، تفاوت خواندن کثیف با پدیده شبح (Phantom) و سلسله‌مراتب زمان‌بندی‌های قابل بازیابی را پوشش می‌دهد.",
      "objectives": [
        "هر یک از خواص ACID و ماژول مسئول تضمین آن را مشخص کرده و چرخه وضعیت تراکنش را تحلیل کنید.",
        "تداخل‌های Lost Update (W-W)، Dirty Read (W-R)، Inconsistent Analysis (R-W) و Phantom را روی مثال عددی تشخیص دهید.",
        "زمان‌بندی‌های Recoverable، Cascadeless و Strict را از روی ترتیب خواندن و COMMIT شناسایی کنید."
      ],
      "diagrams": [
        "db-tx-states"
      ],
      "examples": [
        {
          "title": "تحلیل عددی مشکلات Lost Update، Dirty Read و Inconsistent Analysis",
          "problem": "موجودی سه حساب برابر A = 100، B = 50 و C = 25 (مجموع صحیح = 175) است. نشان دهید در سه زمان‌بندی همروند زیر دقیقاً چه خطایی رخ می‌دهد:\n۱) T₁ بیست واحد به A اضافه و T₂ ده واحد از A کم می‌کند: R₁(A); R₂(A); W₁(A=120); W₂(A=90).\n۲) T₁ مقدار A=200 می‌نویسد؛ T₂ همان مقدار را می‌خواند و B = A + 10 می‌نویسد؛ سپس T₁ لغو (ROLLBACK) می‌شود.\n۳) T₁ جمع A+B+C را می‌گیرد و T₂ ده واحد از A به C منتقل می‌کند: R₁(A); R₁(B); R₂(A); W₂(A=90); R₂(C); W₂(C=35); C₂; R₁(C).",
          "solution": "۱) الگوی W-W — به‌هنگام‌سازی گم‌شده (Lost Update):\n• مقدار واقعی پس از اجرای ترتیبی باید 100 + 20 − 10 = 110 باشد.\n• اما چون T₂ مقدار قدیمی A=100 را خوانده بود، نوشتن W₂(A=90) اثر W₁(A=120) را بازنویسی و نابود می‌کند! نتیجه نهایی A = 90 (غلط) است.\n\n۲) الگوی W-R — خواندن کثیف (Dirty Read / Uncommitted Dependency):\n• T₂ مقدار تثبیت‌نشده A=200 را خوانده و B=210 را محاسبه کرده است.\n• پس از ROLLBACK تراکنش T₁، مقدار A به ۱۰۰ برمی‌گردد؛ بنابراین T₂ بر مبنای داده‌ای که هرگز به‌صورت رسمی وجود نداشته عمل کرده است.\n\n۳) الگوی R-W — تحلیل ناسازگار (Inconsistent Analysis):\n• T₁ مقادیر A=100 و B=50 را پیش از تغییر T₂ می‌خواند.\n• سپس T₂ مبلغ ۱۰ واحد را جابه‌جا می‌کند (A=90، C=35) و Commit می‌شود.\n• در نهایت T₁ مقدار جدید C=35 را می‌خواند و حاصل جمع را 100 + 50 + 35 = 185 (غلط!) محاسبه می‌کند، در حالی که مجموع صحیح ۱۷۵ است.\n\nتفاوت با پدیده شبح (Phantom): در Dirty Read مقدار یک سطر موجود تغییر می‌کند؛ در Phantom سطرهای قبلی تغییر نمی‌کنند، بلکه سطر جدیدی به محدوده کوئری اضافه یا حذف می‌شود.",
          "takeaway": "الگوهای برخورد: R-R بی‌خطر | W-W = Lost Update | W-R = Dirty Read | R-W = تحلیل ناسازگار / خواندن غیرقابل‌تکرار."
        },
        {
          "title": "تشخیص Recoverable، Cascadeless (ACA) و Strict در سه زمان‌بندی",
          "problem": "وضعیت هر یک از سه زمان‌بندی زیر را از نظر Recoverable، Cascadeless و Strict مشخص کنید:\nS₁: W₁(X); R₂(X); W₂(Y); C₂; C₁\nS₂: W₁(X); R₂(X); W₂(Y); C₁; C₂\nS₃: W₁(X); C₁; R₂(X); W₂(Y); C₂",
          "solution": "تحلیل وابستگی: در هر سه زمان‌بندی، T₂ مقدار X نوشته‌شده توسط T₁ را می‌خواند (T₂ به T₁ وابسته است).\n\n• زمان‌بندی S₁:\n  T₂ پیش از آنکه T₁ فرمان COMMIT بدهد، خودش C₂ را انجام داده است. اگر T₁ پیش از C₁ خراب یا لغو شود، دیگر نمی‌توان اثر T₂ تثبیت‌شده را برگرداند ← غیرقابل بازیابی (Non-Recoverable) ❌.\n\n• زمان‌بندی S₂:\n  C₁ قبل از C₂ انجام می‌شود ← قابل بازیابی (Recoverable) ✅.\n  اما R₂(X) قبل از C₁ رخ داده است؛ پس اگر T₁ لغو شود، T₂ هم باید به‌طور آبشاری لغو شود ← دارای سقوط آبشاری (NOT Cascadeless) ❌.\n\n• زمان‌بندی S₃:\n  عملیات R₂(X) دقیقاً پس از C₁ انجام شده است ← هم قابل بازیابی ✅، هم بدون سقوط آبشاری (Cascadeless) ✅، و چون هیچ خواندن یا نوشتنی روی داده تغییریافته T₁ پیش از C₁ رخ نداده، اکید (Strict) ✅ نیز هست.\n\nسلسله‌مراتب استاندارد: Strict ⊂ Cascadeless ⊂ Recoverable.",
          "takeaway": "شرط Recoverable: COMMIT نویسنده قبل از COMMIT خواننده؛ شرط Cascadeless: COMMIT نویسنده قبل از READ خواننده؛ شرط Strict: COMMIT/ABORT نویسنده قبل از هر READ یا WRITE بعدی روی همان داده."
        }
      ],
      "recap": [
        "Atomicity و Durability توسط مدیر ترمیم، Isolation توسط کنترل همروندی و Consistency توسط برنامه‌نویس/سیستم جامعیت تضمین می‌شوند.",
        "پایگاه داده تنها «در میانه اجرای تراکنش» ممکن است ناسازگار باشد، نه در ابتدا یا پس از پایان آن.",
        "یک تراکنش فقط زمانی ماندگار (Durable) می‌شود که از وضعیت Partially Committed با موفقیت به Committed برسد.",
        "سلسله‌مراتب: هر زمان‌بندی Strict حتماً Cascadeless و هر Cascadeless حتماً Recoverable است."
      ]
    },
    {
      "topicId": "concurrency-control",
      "title": "۶. کنترل همروندی: 2PL، S2PL، گراف، مهر زمانی و بن‌بست",
      "summary": "مهم‌ترین فصل soal+325.pdf و soal 90 TASHRIHI.pdf: تفاوت انواع قفل دومرحله‌ای، پروتکل درختی، Timestamp و مدیریت بن‌بست.",
      "readTime": "۸ دقیقه",
      "content": "<h4>پروتکل قفل‌گذاری دومرحله‌ای (<span dir=\"ltr\">2PL</span>) و انواع آن</h4><p>در <span dir=\"ltr\">2PL</span> هر تراکنش دو فاز دارد: <strong>فاز رشد</strong> (گرفتن قفل، بدون آزاد کردن) و <strong>فاز انقباض</strong> (آزاد کردن قفل، بدون گرفتن قفل جدید). لحظه درست قبل از برداشتن اولین قفل را <strong>نقطه قفل (<span dir=\"ltr\">Lock Point</span>)</strong> می‌نامند.</p><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>پروتکل</th><th>تفاوت کلیدی</th><th>بن‌بست؟</th><th>Rollback آبشاری؟</th></tr></thead><tbody><tr><td><strong>2PL پایه</strong></td><td>توالی‌پذیری (Serializability) را تضمین می‌کند و <em>Lost Update</em> را رفع می‌کند.</td><td><strong>دارد</strong></td><td><strong>دارد</strong></td></tr><tr><td><strong>2PL محافظه‌کارانه (<span dir=\"ltr\">Conservative</span>)</strong></td><td>تمام قفل‌های موردنیاز را <strong>قبل از اجرا</strong> می‌گیرد.</td><td><strong>ندارد</strong></td><td>دارد</td></tr><tr><td><strong>2PL محض (<span dir=\"ltr\">Strict 2PL</span>)</strong></td><td>قفل‌های انحصاری (<strong>X</strong>) تا پایان تراکنش (<span dir=\"ltr\">COMMIT/ROLLBACK</span>) حفظ می‌شوند.</td><td>دارد</td><td><strong>ندارد</strong></td></tr><tr><td><strong>2PL خیلی سخت (<span dir=\"ltr\">Rigorous 2PL</span>)</strong></td><td>هر دو قفل <strong>X و S</strong> تا پایان تراکنش حفظ می‌شوند (معادل سریال بر پایه ترتیب <span dir=\"ltr\">COMMIT</span>؛ احتمال گرسنگی وجود دارد).</td><td>دارد</td><td><strong>ندارد</strong></td></tr></tbody></table></div><h4>پروتکل مبتنی بر گراف (درخت)</h4><ul><li>داده‌ها به‌شکل گراف جهت‌دار (درخت) دیده می‌شوند؛ اولین قفل روی هر گره مجاز است، ولی قفل‌های بعدی فقط وقتی مجازند که <strong>پدر آن گره</strong> توسط همان تراکنش قفل شده باشد.</li><li>آزاد کردن قفل در <strong>هر زمانی مجاز</strong> است.</li><li><strong>مزایا:</strong> پی‌درپی‌پذیری (Serializability) و <strong>فاقد بن‌بست (<span dir=\"ltr\">Deadlock-Free</span>)</strong>.</li><li><strong>معایب:</strong> سربار زیاد، قفل کردن گره‌های اضافی، کاهش همروندی و احتمال سقوط آبشاری.</li></ul><h4>پروتکل مبتنی بر مهر زمانی (<span dir=\"ltr\">Timestamp</span>)</h4><ul><li><strong><span dir=\"ltr\">R-TS(Q)</span>:</strong> بزرگ‌ترین مهر زمانی تراکنشی که موفق به خواندن <span dir=\"ltr\">Q</span> شده است.</li><li><strong><span dir=\"ltr\">W-TS(Q)</span>:</strong> بزرگ‌ترین مهر زمانی تراکنشی که موفق به نوشتن روی <span dir=\"ltr\">Q</span> شده است.</li><li>انواع پیاده‌سازی: مبنایی، محافظه‌کارانه، چندنسخه‌ای، جسورانه (خوش‌بینانه).</li></ul><h4>روش‌های مدیریت بن‌بست (<span dir=\"ltr\">Deadlock</span>)</h4><ul><li>چشم‌پوشی (<span dir=\"ltr\">Ignore</span>)، فرصت زمانی (<span dir=\"ltr\">Timeout</span>)، پیشگیری (<span dir=\"ltr\">Prevention</span>)، اجتناب (<span dir=\"ltr\">Avoidance</span>: روش‌های <strong><span dir=\"ltr\">Wait-Die</span></strong> و <strong><span dir=\"ltr\">Wound-Wait</span></strong>).</li><li><strong>معیارهای انتخاب تراکنش قربانی:</strong> تعداد حلقه‌هایی که شکسته می‌شوند، حجم کار انجام‌شده تا کنون، تعداد به‌روزرسانی‌های انجام‌شده و حجم کار باقی‌مانده.</li></ul>",
      "lessonId": "concurrency-control",
      "intro": "این فصل قلب تپنده سوالات تستی و تشریحی پایگاه داده است. در اینجا با پروتکل‌های قفل‌گذاری دومرحله‌ای (2PL پایه، Conservative، Strict و Rigorous)، پروتکل مبتنی بر گراف/درخت (Deadlock-Free)، پروتکل مهر زمانی (Timestamp Ordering)، الگوریتم گراف تقدم برای تشخیص Conflict Serializability و روش‌های مدیریت بن‌بست (Wait-Die و Wound-Wait) آشنا می‌شوید.",
      "objectives": [
        "گراف تقدم (Precedence Graph) یک زمان‌بندی را ترسیم کرده و Conflict Serializability و ترتیب سریال معادل را بیابید.",
        "تفاوت انواع 2PL را از نظر وجود بن‌بست (Deadlock)، Rollback آبشاری و زمان آزادسازی قفل‌ها مقایسه کنید.",
        "عملیات Wait-Die / Wound-Wait و قواعد پذیرش یا رد درخواست‌های Read/Write در Timestamp Ordering را اجرا کنید."
      ],
      "diagrams": [],
      "examples": [
        {
          "title": "رسم گراف تقدم (Precedence Graph) و بررسی Conflict Serializability",
          "problem": "زمان‌بندی‌های S و S' را از نظر توالی‌پذیری تعارضی (Conflict Serializability) بررسی کنید و در صورت پذیرش، ترتیب سریال معادل را بنویسید:\nS:  R₁(A); R₂(A); W₁(B); R₂(B); W₃(A); W₂(A)\nS': R₁(A); W₁(B); R₂(A); R₂(B); W₂(A); W₃(A)",
          "solution": "گام ۱ — تحلیل زمان‌بندی S (استخراج تمام زوج‌های متعارض روی یک داده که حداقل یکی W باشد):\n• روی داده A (عملیات: 1:R₁, 2:R₂, 5:W₃, 6:W₂):\n  - R₁(A) قبل از W₃(A) ← یال T₁ → T₃\n  - R₁(A) قبل از W₂(A) ← یال T₁ → T₂\n  - R₂(A) قبل از W₃(A) ← یال T₂ → T₃\n  - W₃(A) قبل از W₂(A) ← یال T₃ → T₂\n  (زوج R₁ و R₂ از نوع R-R است و تعارض ندارد.)\n• روی داده B (عملیات: 3:W₁, 4:R₂):\n  - W₁(B) قبل از R₂(B) ← یال T₁ → T₂\n\nمجموعه یال‌های S: { T₁→T₂, T₁→T₃, T₂→T₃, T₃→T₂ }.\nبه‌دلیل وجود دور T₂ → T₃ → T₂، زمان‌بندی S توالی‌پذیر تعارضی نیست ❌.\n\nگام ۲ — تحلیل زمان‌بندی S':\n• روی داده A (عملیات: 1:R₁, 3:R₂, 5:W₂, 6:W₃):\n  - R₁→W₂ (T₁→T₂)، R₁→W₃ (T₁→T₃)، R₂→W₃ (T₂→T₃)، W₂→W₃ (T₂→T₃).\n• روی داده B (عملیات: 2:W₁, 4:R₂):\n  - W₁→R₂ (T₁→T₂).\n\nمجموعه یال‌های S': { T₁→T₂, T₁→T₃, T₂→T₃ }.\nاین گراف بدون دور (Acyclic) است! پس S' توالی‌پذیر تعارضی است ✅ و ترتیب سریال معادل یکتای آن T₁ → T₂ → T₃ می‌باشد.",
          "takeaway": "یک زمان‌بندی Conflict Serializable است اگر و تنها اگر گراف تقدم آن هیچ دوری (Cycle) نداشته باشد؛ مرتب‌سازی توپولوژیکی گراف، ترتیب‌های سریال معادل را می‌دهد."
        },
        {
          "title": "تصمیم‌گیری Wait-Die / Wound-Wait و پروتکل مهر زمانی (Basic Timestamp)",
          "problem": "الف) فرض کنید TS(T₁) = 10 (پیرتر) و TS(T₂) = 20 (جوان‌تر) باشد. اگر T₁ قفل داده‌ای را بخواهد که در اختیار T₂ است، و برعکس، در دو روش Wait-Die و Wound-Wait چه رخ می‌دهد؟\nب) در Basic Timestamp Ordering، داده Q دارای R-TS(Q) = 15 و W-TS(Q) = 10 است. درخواست‌های Read(Q) و Write(Q) از تراکنش T_A (با TS=12) و Write(Q) از تراکنش T_B (با TS=20) را بررسی کنید.",
          "solution": "بخش الف — اجتناب از بن‌بست (Deadlock Avoidance):\n• Wait-Die (غیرانحصاری — فقط پیرتر صبر می‌کند):\n  - T₁ (10) منتظر T₂ (20): چون 10 < 20 (پیرتر است) ← T₁ صبر می‌کند (Wait).\n  - T₂ (20) منتظر T₁ (10): چون 20 > 10 (جوان‌تر است) ← T₂ می‌میرد/Rollback می‌شود (Die).\n• Wound-Wait (انحصاری — پیرتر جوان‌تر را مجبور به Rollback می‌کند):\n  - T₁ (10) منتظر T₂ (20): چون 10 < 20 (پیرتر است) ← T₁ تراکنش T₂ را Rollback کرده و قفل را می‌گیرد (Wound).\n  - T₂ (20) منتظر T₁ (10): چون 20 > 10 (جوان‌تر است) ← T₂ صبر می‌کند (Wait).\n\nبخش ب — پروتکل مهر زمانی پایه:\n۱) T_A (TS=12) درخواست Read(Q): چون TS(T_A)=12 ≥ W-TS(Q)=10 ← پذیرفته می‌شود! مقدار R-TS(Q) برابر max(15, 12) = 15 باقی می‌ماند.\n۲) T_A (TS=12) درخواست Write(Q): چون TS(T_A)=12 < R-TS(Q)=15 ← رد و Rollback می‌شود! (زیرا تراکنش جوان‌تری با TS=15 پیش از این مقدار قدیمی‌تر Q را خوانده است.)\n۳) T_B (TS=20) درخواست Write(Q): چون 20 ≥ R-TS(Q)=15 و 20 ≥ W-TS(Q)=10 ← پذیرفته می‌شود و W-TS(Q) به 20 به‌روز می‌گردد.",
          "takeaway": "در Wait-Die تراکنش پیرتر صبر می‌کند و جوان‌تر می‌میرد؛ در Wound-Wait پیرتر جوان‌تر را Wound (Rollback) می‌کند و جوان‌تر صبر می‌کند. در Timestamp اگر درخواست قدیمی‌تر از R-TS/W-TS باشد، Rollback اجتناب‌ناپذیر است."
        }
      ],
      "recap": [
        "Conservative 2PL بن‌بست ندارد اما Rollback آبشاری دارد؛ Strict 2PL (نگهداری قفل X تا پایان) و Rigorous 2PL (نگهداری هر دو قفل X و S تا پایان) Rollback آبشاری ندارند اما احتمال بن‌بست دارند.",
        "پروتکل مبتنی بر درخت (Graph/Tree) پی‌درپی‌پذیری را تضمین کرده و فاقد بن‌بست (Deadlock-Free) است، اما سربار و احتمال سقوط آبشاری دارد.",
        "لحظه درست پیش از آزاد کردن اولین قفل در 2PL، نقطه قفل (Lock Point) نامیده می‌شود.",
        "معیارهای انتخاب قربانی در بن‌بست: تعداد حلقه‌های شکسته‌شده، حجم کار انجام‌شده، تعداد به‌روزرسانی‌ها و کار باقی‌مانده."
      ]
    },
    {
      "topicId": "recovery-storage",
      "title": "۷. ترمیم، ماژول‌های پردازش تراکنش، ARIES، پشتیبان‌گیری و RAID",
      "summary": "مدیر ترمیم/زمان‌بند/بافر، الگوریتم ARIES، مقایسه RAID 0/1/5/6/10 و RMAN.",
      "readTime": "۷ دقیقه",
      "content": "<h4>چهار ماژول پردازش تراکنش در پایگاه داده متمرکز</h4><ol><li><strong>مدیر تراکنش (<span dir=\"ltr\">Transaction Manager</span>):</strong> هماهنگ‌کننده تراکنش‌ها و ارتباط با زمان‌بند.</li><li><strong>زمان‌بند (<span dir=\"ltr\">Scheduler</span>):</strong> اجرای استراتژی کنترل همروندی.</li><li><strong>مدیر ترمیم (<span dir=\"ltr\">Recovery Manager</span>):</strong> دشوارترین واحد طراحی؛ مسئول برگرداندن پایگاه داده به حالت سازگار پس از خرابی (مستقیماً با <strong>مدیر حافظه نهان / بافر</strong> و <strong>زمان‌بند اجرا</strong> در ارتباط است).</li><li><strong>مدیر بافر (<span dir=\"ltr\">Buffer Manager</span>):</strong> انتقال داده بین دیسک و حافظه اصلی.</li></ol><h4>الگوریتم ترمیم <span dir=\"ltr\">ARIES</span> (سه فاز اصلی)</h4><ol><li><strong>تحلیل (<span dir=\"ltr\">Analysis</span>):</strong> تعیین صفحات کثیف و تراکنش‌های فعال در لحظه خرابی.</li><li><strong>بازاجرا (<span dir=\"ltr\">Redo</span>):</strong> تکرار تاریخچه برای رساندن پایگاه داده به وضعیت دقیق پیش از خرابی.</li><li><strong>بازگشت (<span dir=\"ltr\">Undo</span>):</strong> خنثی‌سازی اثرات تراکنش‌های ناتمام (بازنده).</li></ol><h4>مقایسه انواع <span dir=\"ltr\">RAID</span> (پرتکرار در سوالات تشریحی و تستی)</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>نوع RAID</th><th>حداقل دیسک</th><th>تحمل خرابی</th><th>نکته طلایی امتحان</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>RAID 0</strong></td><td>۲</td><td><strong>ندارد</strong> (خرابی ۱ دیسک = از دست رفتن کل داده)</td><td>افزایش فضا و سرعت نوشتن؛ پایه RAIDهای ترکیبی</td></tr><tr><td dir=\"ltr\"><strong>RAID 1</strong></td><td>۲</td><td>۱ دیسک (Mirroring)</td><td>تکرار آینه‌ای، امنیت بالا، هزینه افزونگی بالا</td></tr><tr><td dir=\"ltr\"><strong>RAID 5</strong></td><td>۳</td><td>۱ دیسک (تک‌پریتی توزیع‌شده)</td><td><strong>بالاترین بهره‌وری (کارایی به هزینه)</strong> برای تراکنش‌های زیاد</td></tr><tr><td dir=\"ltr\"><strong>RAID 6</strong></td><td>۴</td><td><strong>۲ دیسک</strong> (دو پریتی توزیع‌شده)</td><td>بهترین انتخاب برای <strong>کاربردهای بحرانی و حساس</strong></td></tr></tbody></table></div><h4>پشتیبان‌گیری و <span dir=\"ltr\">RMAN</span></h4><ul><li><strong><span dir=\"ltr\">Offline (Cold) Backup</span>:</strong> وقتی پایگاه داده خاموش (<span dir=\"ltr\">Shutdown</span>) است.</li><li><strong><span dir=\"ltr\">Online (Hot) Backup</span>:</strong> وقتی پایگاه داده در حالت <span dir=\"ltr\">Archivelog</span> و در دسترس کاربران است.</li><li><strong><span dir=\"ltr\">RMAN Metadata</span>:</strong> در <strong><span dir=\"ltr\">Control File</span></strong> پایگاه داده هدف یا در <strong><span dir=\"ltr\">Recovery Catalog</span></strong> ذخیره می‌شود.</li></ul>",
      "lessonId": "recovery-storage",
      "intro": "مدیر ترمیم (Recovery Manager) دشوارترین ماژول پردازش تراکنش است و مسئول بازگرداندن پایگاه داده به وضعیت سازگار پس از خرابی است. در این فصل با ارتباط ماژول‌های پردازش تراکنش، سه فاز الگوریتم استاندارد ARIES (Analysis، Redo، Undo)، مقایسه فنی و ظرفیت قابل استفاده در سطوح RAID 0/1/5/6/10 و مفاهیم پشتیبان‌گیری Offline/Online و RMAN آشنا می‌شوید.",
      "objectives": [
        "سه فاز Analysis، Redo و Undo در الگوریتم ARIES را روی یک فایل لاگ نمونه با Checkpoint اجرا کنید.",
        "ظرفیت قابل استفاده، درصد بهره‌وری و تحمل خرابی آرایه‌های RAID 0، 1، 5، 6 و 10 را محاسبه کنید.",
        "وظایف چهار ماژول پردازش تراکنش، تفاوت Cold/Hot Backup و محل ذخیره متادیتای RMAN را تفکیک کنید."
      ],
      "diagrams": [],
      "examples": [
        {
          "title": "اجرای گام‌به‌گام سه فاز الگوریتم ترمیم ARIES روی فایل لاگ",
          "problem": "فایل لاگ پیش از خرابی سیستم به‌صورت زیر است:\n[10] <T1, START>\n[20] <T1, WRITE, P1, old=100, new=150>\n[30] <T2, START>\n[40] <T2, WRITE, P2, old=50, new=80>\n[50] <T1, COMMIT>\n[60] <BEGIN_CHECKPOINT>\n[70] <END_CHECKPOINT>  (TT: {T2(lastLSN=40)} | DPT: {P1(recLSN=20), P2(recLSN=40)})\n[80] <T3, START>\n[90] <T3, WRITE, P3, old=20, new=35>\n[100] <T2, WRITE, P1, old=150, new=190>\n[110] <T3, COMMIT>\n*** CRASH ***\nمراحل Analysis، Redo و Undo و مقدار نهایی صفحات P1، P2 و P3 را تعیین کنید.",
          "solution": "فاز ۱ — تحلیل (Analysis، روبه‌جلو از LSN 60):\nمقادیر اولیه از Checkpoint: جدول تراکنش‌ها TT = {T2(40)} و جدول صفحات کثیف DPT = {P1(20), P2(40)}.\n• [80]: افزودن T3(80) به TT.\n• [90]: به‌روزرسانی T3(90)؛ افزودن P3(recLSN=90) به DPT.\n• [100]: به‌روزرسانی T2(100)؛ P1 در DPT هست (recLSN کوچک‌تر یعنی 20 حفظ می‌شود).\n• [110]: T3 Commit شده ← حذف T3 از TT.\nخروجی Analysis: تراکنش بازنده (ناتمام) = {T2} | برندگان = {T1, T3} | کمترین recLSN در DPT = min(20, 40, 90) = 20.\n\nفاز ۲ — بازاجرا (Redo، روبه‌جلو از LSN 20 — تکرار تاریخچه):\nتمام تغییرات در DPT که هنوز روی دیسک نیفتاده‌اند (حتی تغییرات T2 بازنده!) بازاجرا می‌شوند:\n• [20]: P1 = 150 | [40]: P2 = 80 | [90]: P3 = 35 | [100]: P1 = 190.\nاکنون پایگاه داده دقیقاً در وضعیت لحظه خرابی قرار دارد.\n\nفاز ۳ — بازگشت (Undo، روبه‌عقب برای تراکنش‌های بازنده {T2}):\n• بیشترین LSN در بازندگان = 100: اثر T2 روی P1 برگردانده می‌شود (P1: 190 → 150) و رکورد جبرانی (CLR) نوشته می‌شود.\n• LSN قبلی T2 = 40: اثر T2 روی P2 برگردانده می‌شود (P2: 80 → 50) و CLR و سپس <T2, END> ثبت می‌گردد.\n\nوضعیت نهایی سازگار: P1 = 150 (تغییر T1 حفظ شد)، P2 = 50 (تغییر T2 لغو شد)، P3 = 35 (تغییر T3 حفظ شد).",
          "takeaway": "ARIES در فاز Redo «کل تاریخچه» (حتی تراکنش‌های ناتمام) را از کوچک‌ترین recLSN تکرار می‌کند و تنها در فاز Undo اثرات تراکنش‌های بازنده را روبه‌عقب خنثی می‌سازد."
        },
        {
          "title": "محاسبه ظرفیت قابل استفاده، بازدهی و تحمل خرابی در RAID 0/1/5/6/10",
          "problem": "یک سرور دارای ۴ دیسک ۲ ترابایتی (ظرفیت خام کل = ۸ TB) است. ظرفیت قابل استفاده، درصد بازدهی و حداکثر تعداد خرابی همزمان دیسک را برای RAID 0، RAID 5، RAID 6 و RAID 10 (و نیز RAID 1 با ۲ دیسک) حساب کرده و بهترین گزینه را برای دو سناریو انتخاب کنید:\nالف) بیشترین کارایی به هزینه با تراکنش زیاد.\nب) سیستم بانکی بحرانی با نیاز به تحمل خرابی همزمان دو دیسک.",
          "solution": "محاسبات برای N = 4 دیسک ۲ ترابایتی (C = 2 TB):\n• RAID 0 (Striping): ظرفیت = N × C = 4 × 2 = 8 TB | بازدهی = ۱۰۰٪ | تحمل خرابی = ۰ دیسک (خرابی ۱ دیسک = نابودی کل داده).\n• RAID 1 (Mirroring — مثال پایه ۲ دیسک ۲ TB): ظرفیت = 2 TB | بازدهی = ۵۰٪ | تحمل خرابی = ۱ دیسک.\n• RAID 10 (ترکیب 1+0 روی ۴ دیسک): ظرفیت = (N/2) × C = 2 × 2 = 4 TB | بازدهی = ۵۰٪ | تحمل خرابی = ۱ دیسک قطعی (و تا ۲ دیسک اگر از دو جفت آینه‌ای مختلف باشند).\n• RAID 5 (تک‌پریتی توزیع‌شده): ظرفیت = (N−1) × C = 3 × 2 = 6 TB | بازدهی = ۷۵٪ | تحمل خرابی = ۱ دیسک.\n• RAID 6 (دو پریتی توزیع‌شده): ظرفیت = (N−2) × C = 2 × 2 = 4 TB | بازدهی = ۵۰٪ | تحمل خرابی = ۲ دیسک همزمان.\n\nانتخاب سناریوها:\nالف) بهترین کارایی به هزینه و مناسب تراکنش‌های زیاد و خواندن سریع (حداقل ۳ دیسک) ← RAID 5.\nب) کاربردهای بحرانی و حساس نیازمند تحمل خرابی دو دیسک همزمان (حداقل ۴ دیسک) ← RAID 6.",
          "takeaway": "فرمول طلایی ظرفیت: RAID 0 = N·C | RAID 5 = (N−1)·C | RAID 6 = (N−2)·C | RAID 10 = (N/2)·C. یادتان باشد RAID 0 هیچ تحمل خرابی ندارد."
        }
      ],
      "recap": [
        "مدیر ترمیم مستقیماً با مدیر حافظه نهان (بافر) و زمان‌بند اجرا در ارتباط است و دشوارترین واحد طراحی سیستم به‌شمار می‌رود.",
        "ترتیب سه فاز ARIES: Analysis (یافتن صفحات کثیف و بازندگان) → Redo (تکرار تاریخچه) → Undo (لغو بازندگان).",
        "RAID 5 (حداقل ۳ دیسک، ۱ پریتی) بهترین کارایی به هزینه، و RAID 6 (حداقل ۴ دیسک، ۲ پریتی) بیشترین امنیت در برابر خرابی چند درایو را دارند.",
        "متادیتای RMAN در Control File پایگاه داده هدف یا Recovery Catalog ذخیره می‌شود؛ Online/Hot Backup نیازمند حالت Archivelog است."
      ]
    },
    {
      "topicId": "distributed-db",
      "title": "۸. پایگاه داده توزیع‌شده، تکه‌بندی، شفافیت و پروتکل‌های 2PC/3PC",
      "summary": "اصول DDBMS، راهبردهای تخصیص داده، قوانین صحت تکه‌بندی و تفاوت مسدودکنندگی 2PC و 3PC.",
      "readTime": "۷ دقیقه",
      "content": "<h4>تفاوت پایگاه داده توزیع‌شده و پرس‌وجوی توزیع‌شده</h4><p><strong>پایگاه داده توزیع‌شده:</strong> داده‌ها به‌طور فیزیکی روی شبکه‌ای از کامپیوترها پخش شده‌اند (منطقاً یکپارچه). <strong>پرس‌وجوی توزیع‌شده:</strong> یک پایگاه داده مرکزی که از طریق شبکه به آن دسترسی گرفته می‌شود.</p><h4>اصول و اهداف مهم <span dir=\"ltr\">DDBMS</span></h4><ul><li><strong>خودمختاری محلی</strong>، عدم اتکا به سایت مرکزی، عملکرد مداوم، <strong>استقلال مکانی</strong>، <strong>استقلال تکه‌تکه شدن</strong>، <strong>استقلال تکثیر</strong> (توجه: <em>تکثیر داده‌ها</em> به‌تنهایی اصل نیست، <em>استقلال تکثیر</em> اصل است!)، مدیریت تراکنش توزیع‌شده، استقلال سخت‌افزار/سیستم‌عامل/شبکه/DBMS.</li></ul><h4>مقایسه راهبردهای تخصیص داده</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>راهبرد</th><th>ارجاعات محلی</th><th>قابلیت اعتماد</th><th>دسترس‌پذیری</th><th>هزینه ذخیره</th></tr></thead><tbody><tr><td><strong>متمرکز (<span dir=\"ltr\">Centralized</span>)</strong></td><td>کمترین</td><td>بسیار کم</td><td>بسیار کم</td><td>کم</td></tr><tr><td><strong>تکه‌بندی‌شده (<span dir=\"ltr\">Partitioned</span>)</strong></td><td>بالا</td><td>کم</td><td>کم</td><td>کم</td></tr><tr><td><strong>تکرار کامل</strong></td><td>بالاترین</td><td>بالاترین</td><td>بالاترین</td><td><strong>بالا</strong></td></tr><tr><td><strong>تکرار انتخابی</strong></td><td>بالاترین</td><td>بالاترین</td><td>بالاترین</td><td><strong>کم</strong></td></tr></tbody></table></div><h4>سه قانون صحت تکه‌بندی (<span dir=\"ltr\">Fragmentation</span>)</h4><ol><li><strong>کامل بودن (<span dir=\"ltr\">Completeness</span>):</strong> هر تاپل/داده حتماً در حداقل یک تکه حضور داشته باشد.</li><li><strong>بازسازی (<span dir=\"ltr\">Reconstruction</span>):</strong> امکان ساخت مجدد رابطه اصلی از تکه‌ها (اجتماع در افقی، پیوند در عمودی).</li><li><strong>انفصال / بدون اشتراک (<span dir=\"ltr\">Disjointness</span>):</strong> هر تاپل در تکه‌بندی افقی تنها در یک تکه باشد.</li></ol><h4>پروتکل ثبت دوفازی (<span dir=\"ltr\">2PC</span>) در برابر سه‌فازی (<span dir=\"ltr\">3PC</span>)</h4><ul><li><strong><span dir=\"ltr\">2PC</span>:</strong> <strong>مسدودکننده (<span dir=\"ltr\">Blocking</span>)</strong> است؛ اگر هماهنگ‌کننده از کار بیفتد یا شرکت‌کننده پاسخ ندهد، گره‌ها منتظر می‌مانند (اگر کسی Abort بگوید کل تراکنش لغو می‌شود).</li><li><strong><span dir=\"ltr\">3PC</span>:</strong> <strong>غیرمسدودکننده (<span dir=\"ltr\">Non-Blocking</span>)</strong> است؛ با افزودن پیام و وضعیت <strong><span dir=\"ltr\">Pre-Commit</span></strong> و ثبت آن در چند سایت، مشکل انسداد 2PC را رفع می‌کند.</li></ul>",
      "lessonId": "distributed-db",
      "intro": "در پایگاه داده توزیع‌شده (DDBMS)، داده‌ها به‌طور فیزیکی روی شبکه‌ای از سایت‌ها پخش شده‌اند اما از دید کاربر یکپارچه و منطقی به‌نظر می‌رسند. در این فصل با اصول استقلال و شفافیت (به‌ویژه استقلال تکثیر و تفاوت شفافیت محل با نگاشت محل)، راهبردهای تخصیص داده، سه قانون صحت تکه‌بندی و مکانیزم پروتکل‌های 2PC (مسدودکننده) و 3PC (غیرمسدودکننده) آشنا می‌شوید.",
      "objectives": [
        "سناریوهای تصمیم‌گیری، وتو (Abort) و انسداد (Blocking) در پروتکل 2PC را تحلیل کرده و راه‌حل 3PC را توضیح دهید.",
        "یک تکه‌بندی افقی یا عمودی را از نظر سه قانون Completeness، Reconstruction و Disjointness ارزیابی کنید.",
        "تفاوت Replication Independence با خود Replication و نیز تفاوت Location Transparency با Location Mapping را تشخیص دهید."
      ],
      "diagrams": [
        "db-2pc-flow"
      ],
      "examples": [
        {
          "title": "تحلیل تصمیم‌گیری و وضعیت مسدود شدن (Blocking) در پروتکل 2PC در برابر 3PC",
          "problem": "هماهنگ‌کننده C یک تراکنش توزیع‌شده را بین سه شرکت‌کننده S₁، S₂ و S₃ مدیریت می‌کند. نتیجه تراکنش را در سه سناریو بررسی کنید:\nالف) پاسخ فاز اول: S₁=YES، S₂=YES، S₃=YES.\nب) پاسخ فاز اول: S₁=YES، S₂=NO، S₃=YES.\nج) S₁ پاسخ YES داده و منتظر پیام فاز دوم است که C دچار خرابی می‌شود. چرا S₁ نمی‌تواند خودش تصمیم بگیرد و 3PC چگونه این مشکل را رفع می‌کند؟",
          "solution": "سناریو الف (ثبت یک‌صدا):\nدر فاز ۱ همه سایت‌ها رأی READY/YES داده‌اند؛ پس C رکورد <GLOBAL COMMIT> را در لاگ پایدار خود نوشته و فرمان COMMIT را به هر سه ارسال می‌کند. شرکت‌کنندگان تغییرات را دائمی کرده و ACK برمی‌گردانند.\n\nسناریو ب (وتوی یک شرکت‌کننده):\nحتی یک رأی NO (از S₂) کل تراکنش را متوقف می‌کند؛ C رکورد <GLOBAL ABORT> را ثبت کرده و به تمام سایت‌ها (حتی S₁ و S₃ که YES گفته بودند) دستور ABORT می‌دهد تا اتمیسیتی حفظ شود.\n\nسناریو ج (مشکل مسدودکنندگی یا Blocking در 2PC):\nS₁ که وارد وضعیت Prepared/Uncertain شده نمی‌تواند به‌طور مستقل Commit یا Abort کند؛ زیرا نمی‌داند آیا C پیش از خرابی پیام Abort (به‌خاطر رأی NO یکی از سایت‌ها) صادر کرده یا پیام Commit! بنابراین S₁ و قفل‌های در اختیارش تا بازیابی C مسدود (Blocked) باقی می‌مانند.\n\nراه‌حل 3PC (غیرمسدودکننده / Non-Blocking):\n3PC با افزودن یک فاز و وضعیت میانی Pre-Commit بین Prepare و Commit (و ثبت آن در چند سایت) این تضمین را ایجاد می‌کند که اگر حتی یک سایت در Commit باشد، هیچ سایتی در Abort نباشد؛ در نتیجه پس از انقضای مهلت زمانی (Timeout)، سایت‌های فعال می‌توانند بدون انتظار نامحدود تصمیم امن بگیرند.",
          "takeaway": "در 2PC اگر هماهنگ‌کننده در وضعیت Uncertain شرکت‌کنندگان خراب شود، گره‌ها مسدود (Blocked) می‌شوند؛ 3PC با اضافه کردن حالت Pre-Commit غیرمسدودکننده می‌شود."
        },
        {
          "title": "بررسی سه قانون صحت تکه‌بندی افقی و عمودی (Fragmentation)",
          "problem": "رابطه Emp(EID, EName, Dept, Salary) با سه مقدار مجاز Dept ∈ {'IT', 'HR', 'Sales'} مفروض است. صحت تکه‌بندی‌های زیر را بر اساس سه قانون Completeness، Reconstruction و Disjointness بررسی کنید:\n۱) افقی A: E₁ = σ_(Dept='IT')(Emp) و E₂ = σ_(Dept='HR' OR Dept='Sales')(Emp)\n۲) افقی B: F₁ = σ_(Salary ≤ 30)(Emp) و F₂ = σ_(Salary ≥ 30)(Emp)\n۳) عمودی: V₁ = Π_(EID, EName, Dept)(Emp) و V₂ = Π_(EID, Salary)(Emp)",
          "solution": "۱) تکه‌بندی افقی A:\n• کامل بودن (Completeness): چون هر کارمند یکی از سه بخش را دارد، حتماً در E₁ یا E₂ هست ✅.\n• بازسازی (Reconstruction): Emp = E₁ ∪ E₂ (اجتماع دو تکه) ✅.\n• انفصال (Disjointness): هیچ سطری همزمان در 'IT' و {'HR','Sales'} نیست (E₁ ∩ E₂ = ∅) ← صحیح است ✅.\n\n۲) تکه‌بندی افقی B:\n• کامل بودن و بازسازی برقرارند، اما کارمندانی که دقیقاً Salary = 30 دارند در هر دو تکه F₁ و F₂ تکرار می‌شوند (F₁ ∩ F₂ ≠ ∅) ← قانون انفصال (Disjointness) نقض شده است ❌.\n\n۳) تکه‌بندی عمودی:\n• کامل بودن: همه صفات {EID, EName, Dept, Salary} پوشش داده شده‌اند ✅.\n• بازسازی: با تکرار کلید اصلی EID در هر دو تکه، پیوند V₁ ⋈_(EID) V₂ دقیقاً Emp را بازسازی می‌کند ✅.\n• انفصال: در تکه‌بندی عمودی، انفصال فقط روی صفات غیرکلید بررسی می‌شود: {EName, Dept} ∩ {Salary} = ∅ ← صحیح است ✅.",
          "takeaway": "بازسازی در تکه‌بندی افقی با اجتماع (∪) و در تکه‌بندی عمودی با پیوند (⋈ روی کلید اصلی مشترک) انجام می‌شود."
        }
      ],
      "recap": [
        "در اصول DDBMS، «استقلال تکثیر» (Replication Independence) اصل است، نه خودِ «تکثیر داده‌ها» به‌تنهایی!",
        "تکرار انتخابی (Selective Replication) مانند تکرار کامل ارجاع محلی و دسترس‌پذیری بالا دارد اما هزینه ذخیره‌سازی کمتری می‌طلبد.",
        "شفافیت محل (Location Transparency): کاربر نام تکه را می‌داند ولی سایت آن را نمی‌داند؛ نگاشت محل (Location Mapping): کاربر هم نام تکه و هم سایت را صریحاً می‌نویسد.",
        "2PC پروتکلی مسدودکننده (Blocking) است؛ 3PC با وضعیت Pre-Commit آن را به پروتکل غیرمسدودکننده تبدیل می‌کند."
      ]
    },
    {
      "topicId": "security-integrity",
      "title": "۹. امنیت، جامعیت، کنترل دسترسی (DAC/MAC/RBAC/ABE) و رمزنگاری",
      "summary": "تفاوت امنیت و جامعیت، مدل‌های کنترل دسترسی، ردیاب فردی/کلی، DES و RSA/AES.",
      "readTime": "۵ دقیقه",
      "content": "<h4>تفاوت امنیت (<span dir=\"ltr\">Security</span>) و جامعیت (<span dir=\"ltr\">Integrity</span>)</h4><ul><li><strong>امنیت:</strong> حفاظت از داده‌ها در برابر <strong>کاربران غیرمجاز</strong> (سرقت، تخریب، دسترسی غیرمجاز).</li><li><strong>جامعیت:</strong> حفاظت از داده‌ها در برابر خطاهای <strong>کاربران مجاز</strong> و اطمینان از صحت عملیات آن‌ها.</li></ul><h4>انواع مدل‌های کنترل دسترسی</h4><ul><li><strong><span dir=\"ltr\">DAC</span> (اختیاری):</strong> مالک شیء مجوز دسترسی را به دیگران می‌دهد.</li><li><strong><span dir=\"ltr\">MAC</span> (اجباری):</strong> بر اساس برچسب امنیتی (<span dir=\"ltr\">Classification</span>) و سطح دسترسی (<span dir=\"ltr\">Clearance</span>).</li><li><strong><span dir=\"ltr\">RBAC / TRBAC</span> (مبتنی بر نقش / نقش زمانی):</strong> تخصیص مجوز بر اساس نقش سازمانی.</li><li><strong><span dir=\"ltr\">ABE</span> (رمزنگاری مبتنی بر ویژگی):</strong> در محیط‌های <strong>ابری</strong> برای حفاظت از محرمانگی داده؛ کاربر را با مجموعه‌ای از صفات شناسایی می‌کند.</li></ul><h4>ردیاب (<span dir=\"ltr\">Tracker</span>) در پایگاه داده آماری</h4><ul><li><strong>ردیاب فردی (<span dir=\"ltr\">Individual Tracker</span>):</strong> برای پرس‌وجوی شامل یک عبارت غیرقابل قبول مشخص جهت استخراج داده یک فرد.</li><li><strong>ردیاب کلی (<span dir=\"ltr\">General Tracker</span>):</strong> یک عبارت بولی برای یافتن پاسخ هر تقاضای نامعتبر (تعمیم ردیاب فردی).</li></ul><h4>مرور سریع رمزنگاری</h4><ul><li><strong><span dir=\"ltr\">DES</span>:</strong> بلوک ۶۴ بیتی، کلید ۵۶ بیتی (+ ۸ بیت توازن)، ۱۶ دور.</li><li><strong><span dir=\"ltr\">RSA</span>:</strong> کلید عمومی (نامتقارن) مبتنی بر دو کلید (ریوست، شامیر، آدلمن).</li><li><strong>جانشینی (<span dir=\"ltr\">Substitution</span>)</strong> کاراکتر را با کاراکتر دیگر عوض می‌کند؛ <strong>جایگشت (<span dir=\"ltr\">Transposition</span>)</strong> فقط ترتیب حروف را تغییر می‌دهد.</li></ul>",
      "lessonId": "security-integrity",
      "intro": "حفاظت از داده‌ها دو روی سکه دارد: امنیت (Security) در برابر کاربران غیرمجاز و جامعیت (Integrity) در برابر خطاهای کاربران مجاز. در این فصل مدل‌های کنترل دسترسی (DAC، MAC، RBAC/TRBAC و ABE در ابر)، نحوه عملکرد دستورات GRANT/REVOKE در SQL، حملات استنتاجی ردیاب فردی/کلی در پایگاه داده آماری و مشخصات کلیدی رمزنگاری DES و RSA را مرور می‌کنیم.",
      "objectives": [
        "تفاوت امنیت و جامعیت و کاربرد دقیق هر یک از مدل‌های DAC، MAC، RBAC و ABE را تشخیص دهید.",
        "اثر اجرای زنجیره GRANT ... WITH GRANT OPTION و REVOKE ... CASCADE/RESTRICT را روی گراف مجوزها پیگیری کنید.",
        "نحوه استخراج اطلاعات مخفی با حمله ردیاب فردی (Individual Tracker) و پارامترهای اصلی الگوریتم DES و RSA را شرح دهید."
      ],
      "diagrams": [],
      "examples": [
        {
          "title": "تحلیل گراف مجوزها پس از اجرای GRANT و REVOKE ... CASCADE / RESTRICT",
          "problem": "مالک جدول Salary برابر DBA است و دنباله دستورات زیر اجرا می‌شود:\n1. DBA: GRANT SELECT ON Salary TO Ali WITH GRANT OPTION;\n2. DBA: GRANT SELECT ON Salary TO Reza WITH GRANT OPTION;\n3. Ali: GRANT SELECT ON Salary TO Sara;\n4. Reza: GRANT SELECT ON Salary TO Sara;\n5. Ali: GRANT SELECT ON Salary TO Mina;\nالف) اگر DBA دستور REVOKE SELECT ON Salary FROM Ali CASCADE; را اجرا کند، در نهایت چه کسانی دسترسی SELECT دارند؟\nب) اگر به‌جای CASCADE از RESTRICT استفاده شود چه اتفاقی می‌افتد؟",
          "solution": "بخش الف — ردیابی گراف مجوزها با CASCADE:\nیال‌های اولیه از ریشه (DBA):\n• DBA → Ali، DBA → Reza\n• Ali → Sara، Reza → Sara\n• Ali → Mina\n\nبا اجرای REVOKE ... FROM Ali CASCADE:\n۱) یال DBA → Ali حذف می‌شود (Ali دسترسی خود را از دست می‌دهد).\n۲) چون Ali دیگر مجوزی ندارد، یال‌های خروجی او (Ali → Sara و Ali → Mina) نیز به‌صورت آبشاری حذف می‌شوند.\n۳) بررسی مسیر از DBA به کاربران باقی‌مانده:\n   • Reza: مسیر DBA → Reza برقرار است ← دسترسی دارد ✅.\n   • Sara: گرچه مسیر از Ali حذف شد، اما مسیر DBA → Reza → Sara همچنان باقی است ← دسترسی دارد ✅.\n   • Mina: هیچ مسیر دیگری از DBA ندارد ← دسترسی خود را از دست می‌دهد ❌.\n\nبخش ب — اثر RESTRICT:\nچون Ali به Sara و Mina مجوز اعطا کرده (مجوز وابسته وجود دارد)، دستور REVOKE ... FROM Ali RESTRICT توسط سیستم رد می‌شود و هیچ مجوزی لغو نمی‌گردد.",
          "takeaway": "در REVOKE ... CASCADE، کاربری که همچنان از یک مسیر مستقل دیگر (از ریشه DBA) مجوز معتبر داشته باشد، دسترسی خود را حفظ می‌کند."
        },
        {
          "title": "استخراج داده یک فرد با حمله ردیاب فردی (Individual Tracker) در پایگاه داده آماری",
          "problem": "یک پایگاه داده آماری با ۱۰ کارمند اجازه پاسخ به پرس‌وجوهای با کمتر از ۲ یا بیشتر از ۸ رکورد (خارج از بازه [2, 8]) را نمی‌دهد. مهاجم می‌داند علی با شرط ترکیبی C = (Dept='IT' AND Gender='M' AND Age=30) یکتا شناسایی می‌شود. اگر C₁ = (Dept='IT' AND Gender='M') چهار کارمند با مجموع حقوق ۲۲۰ واحد داشته باشد و C₂ = (Age=30) باشد، مهاجم چگونه با یک ردیاب فردی حقوق علی را به‌دست می‌آورد؟ (فرض: تعداد مردان IT با سن غیر از ۳۰ برابر ۳ نفر با مجموع حقوق ۱۶۰ است.)",
          "solution": "گام ۱ — ساخت ردیاب فردی (Individual Tracker):\nمهاجم شرط C را به دو بخش C₁ و C₂ می‌شکند و ردیاب را برابر T = C₁ ∧ ¬C₂ تعریف می‌کند:\nT = (Dept='IT' AND Gender='M' AND Age ≠ 30)\n\nگام ۲ — بررسی مجاز بودن هر دو پرس‌وجو:\n• count(C₁) = 4 (در بازه مجاز [2, 8] ✅) → SUM(Salary WHERE C₁) = 220\n• count(T) = 3 (در بازه مجاز [2, 8] ✅) → SUM(Salary WHERE T) = 160\n\nگام ۳ — تفریق نتایج و افشای داده فردی:\nچون C₁ = (C₁ ∧ C₂) ∪ (C₁ ∧ ¬C₂) = C ∪ T و این دو مجموعه مجزا هستند:\n• count(C) = count(C₁) − count(T) = 4 − 3 = 1 (دقیقاً علی!)\n• Salary(Ali) = SUM(C₁) − SUM(T) = 220 − 160 = 60 واحد!\n\nتفاوت با ردیاب کلی (General Tracker): ردیاب فردی برای یک پرس‌وجوی غیرمجاز مشخص طراحی می‌شود، اما ردیاب کلی یک عبارت بولی است که پاسخ هر پرس‌وجوی نامعتبر را با فرمول q(Q) = q(Q∨T) + q(Q∨¬T) − q(T) استخراج می‌کند.",
          "takeaway": "ردیاب فردی با تفاضل دو پرس‌وجوی مجاز، محدودیت کمینه/بیشینه تعداد رکورد در پایگاه داده آماری را دور می‌زند."
        }
      ],
      "recap": [
        "امنیت = حفاظت در برابر کاربران غیرمجاز؛ جامعیت = حفاظت در برابر خطاهای کاربران مجاز.",
        "مدل‌های دسترسی: DAC (اختیاری توسط مالک)، MAC (برچسب Classification/Clearance)، RBAC/TRBAC (مبتنی بر نقش/زمان) و ABE (محیط ابری، مبتنی بر ویژگی).",
        "DES: متقارن، بلوک ۶۴ بیتی، کلید ۵۶ بیتی (+ ۸ بیت توازن) و ۱۶ دور؛ RSA: نامتقارن (کلید عمومی/خصوصی).",
        "رمزنگاری جانشینی (Substitution) کاراکتر را عوض می‌کند، ولی جایگشت (Transposition) فقط ترتیب حروف را جابه‌جا می‌کند."
      ]
    },
    {
      "topicId": "advanced-olap-xml",
      "title": "۱۰. مباحث پیشرفته: XML، NoSQL، داده‌انبار، OLAP و معماری Client/Server",
      "summary": "معماری چندلایه، تفاوت وظایف کلاینت و سرور، پایگاه داده زمانی، قیاسی، XML و داده‌کاوی.",
      "readTime": "۵ دقیقه",
      "content": "<h4>معماری مشتری/خدمتگزار (<span dir=\"ltr\">Client/Server</span>) و N-Tier</h4><ul><li><strong>وظایف سرور:</strong> مدیریت داده (<span dir=\"ltr\">Data Manipulation</span>)، تعریف داده (<span dir=\"ltr\">Data Definition</span>)، امنیت و جامعیت (<span dir=\"ltr\">Security & Integrity</span>). <strong>نمایش داده (<span dir=\"ltr\">Data Presentation</span>) وظیفه سرور <u>نیست</u></strong> (وظیفه کلاینت است!).</li><li><strong>معماری سه‌لایه (<span dir=\"ltr\">3-Tier</span>):</strong> شامل کلاینت، <strong>سرور برنامه (<span dir=\"ltr\">Application Server / Business Logic</span>)</strong> و سرور پایگاه داده. تفاوت بین یک نرم‌افزار با نرم‌افزار دیگر در لایه <strong>منطق کسب‌وکار (<span dir=\"ltr\">Business Logic</span>)</strong> مشخص می‌شود.</li><li>برای پیاده‌سازی معماری Client/Server <strong>لزومی به داشتن دو کامپیوتر مجزا نیست</strong> (می‌تواند بین دو زیرسیستم روی یک دستگاه باشد).</li></ul><h4>پایگاه داده‌های ویژه و مدرن</h4><ul><li><strong>پایگاه داده <span dir=\"ltr\">XML</span>:</strong> ساختار <strong>نیمه‌ساخت‌یافته (<span dir=\"ltr\">Semi-Structured</span>)</strong>؛ زبان پرس‌وجو <strong><span dir=\"ltr\">XQuery</span></strong>؛ <span dir=\"ltr\">XML</span> برای نمایش و تبادل داده و <span dir=\"ltr\">HTML</span> برای نمایش ظاهری.</li><li><strong><span dir=\"ltr\">NoSQL</span>:</strong> مناسب داده‌های حجیم، انعطاف‌پذیر و بدون نیاز به طرح‌واره صلب.</li><li><strong>پایگاه داده زمانی (<span dir=\"ltr\">Temporal DB</span>):</strong> نگهداری زمان معتبر (<span dir=\"ltr\">Valid Time</span>) و زمان تراکنش (<span dir=\"ltr\">Transaction Time</span>)؛ عملگرهای مهم: <strong><span dir=\"ltr\">PACK</span></strong>، <strong><span dir=\"ltr\">UNPACK</span></strong>، <strong><span dir=\"ltr\">EXPAND</span></strong> و <strong><span dir=\"ltr\">COLLAPSE</span></strong>.</li><li><strong>داده‌انبار (<span dir=\"ltr\">Data Warehouse</span>) و <span dir=\"ltr\">OLAP</span>:</strong> <span dir=\"ltr\">ROLAP</span> (رابطه‌ای)، <span dir=\"ltr\">MOLAP</span> (چندبعدی، سریع‌تر ولی محدودتر)، عملگرهای <strong><span dir=\"ltr\">Roll-Up</span></strong> (خلاصه‌سازی/تجمیع) و <strong><span dir=\"ltr\">Drill-Down</span></strong> (رفتن به جزئیات).</li><li><strong>داده‌کاوی (<span dir=\"ltr\">Data Mining</span>):</strong> دسته‌بندی (با نظارت، مثل <span dir=\"ltr\">SVM / Decision Tree</span>)، خوشه‌بندی (بدون نظارت، مثل <span dir=\"ltr\">K-Means</span>)، قوانین انجمنی.</li></ul>",
      "lessonId": "advanced-olap-xml",
      "intro": "این فصل با ۸۳ سؤال تستی، بیشترین سهم عددی را در بانک سؤال پایگاه داده دارد! مباحث مدرن شامل معماری Client/Server و سه‌لایه (3-Tier)، پایگاه داده‌های نیمه‌ساخت‌یافته XML (و زبان XQuery)، پایگاه داده‌های NoSQL و زمانی (Temporal DB)، داده‌انبار و عملیات چندبعدی OLAP (ROLAP/MOLAP) و روش‌های داده‌کاوی (با نظارت و بدون نظارت) در این فصل جمع‌بندی شده‌اند.",
      "objectives": [
        "وظایف کلاینت، سرور برنامه (Business Logic) و سرور پایگاه داده را در معماری Client/Server و 3-Tier تفکیک کنید.",
        "عملیات OLAP (Roll-Up، Drill-Down، Slice و Dice) و تفاوت ROLAP با MOLAP را روی یک مکعب فروش توضیح دهید.",
        "ویژگی‌های کلیدی XML/XQuery، NoSQL، عملگرهای پایگاه داده زمانی و روش‌های داده‌کاوی (دسته‌بندی در برابر خوشه‌بندی) را به‌سرعت تشخیص دهید."
      ],
      "diagrams": [],
      "examples": [
        {
          "title": "اجرای عملیات OLAP (Roll-Up، Drill-Down، Slice، Dice) و مقایسه ROLAP/MOLAP",
          "problem": "در یک داده‌انبار فروش، جدول حقایق Sales(DateID, ProductID, StoreID, Revenue) با سلسله‌مراتب‌های زمانی (Month → Quarter → Year)، مکانی (City → Province) و کالایی (Item → Category) وجود دارد. اگر فروش سه‌ماهه اول (Q1) در شهر تهران برابر ۱۲۰، شهر ری برابر ۳۰ (هر دو در استان تهران) و شیراز برابر ۹۰ باشد، اثر عملیات Roll-Up مکانی، Drill-Down زمانی، Slice و Dice چیست؟ کدام معماری (ROLAP یا MOLAP) سرعت پرس‌وجوی بالاتری دارد؟",
          "solution": "۱) Roll-Up (تجمیع / بالارفتن در سلسله‌مراتب):\nارتقای سطح مکانی از City به Province:\n• فروش Q1 استان تهران = تهران + ری = 120 + 30 = 150.\n(جزئیات کمتر، نمای مدیریتی خلاصه‌تر).\n\n۲) Drill-Down (جزئی‌سازی / پایین‌رفتن در سلسله‌مراتب):\nشکستن مقدار Quarter (Q1) تهران به سه ماه سازنده آن (مثلاً فروردین = ۳۵، اردیبهشت = ۴۵، خرداد = ۴۰ که مجموع همان ۱۲۰ است).\n\n۳) Slice (برش تک‌بُعدی):\nثابت کردن یک مقدار روی یک بُعد، مثلاً Quarter = 'Q1' (تبدیل مکعب ۳ بعدی به یک برش ۲ بعدی از City × Product).\n\n۴) Dice (مکعب‌گیری چندبُعدی):\nانتخاب زیرمجموعه‌ای روی دو یا چند بُعد، مثلاً Quarter ∈ {Q1, Q2} AND Category = 'Laptop'.\n\nمقایسه معماری:\n• MOLAP (چندبعدی): داده‌ها در آرایه‌های چندبعدی پیش‌محاسبه‌شده ذخیره می‌شوند ← سرعت پرس‌وجوی بسیار بالاتر، اما مقیاس‌پذیری محدودتر.\n• ROLAP (رابطه‌ای): داده‌ها در جداول رابطه‌ای می‌مانند ← مقیاس‌پذیری بالا برای داده‌های حجیم، اما کندتر در تجمیع‌های چندبعدی.",
          "takeaway": "Roll-Up = حرکت به‌سمت خلاصه‌سازی و تجمیع؛ Drill-Down = حرکت به‌سمت جزئیات بیشتر. MOLAP سریع‌تر و ROLAP مقیاس‌پذیرتر است."
        },
        {
          "title": "تفکیک وظایف معماری 3-Tier، پرس‌وجوی XPath/XML و مفاهیم Temporal DB",
          "problem": "الف) در یک فروشگاه اینترنتی مبتنی بر معماری سه‌لایه (3-Tier)، وظایف «نمایش صفحه سبد خرید»، «اعمال کد تخفیف ۲۰٪ و محاسبه مالیات» و «تضمین کلید خارجی و کنترل دسترسی داده» به کدام لایه تعلق دارند؟\nب) روی سند XML زیر خروجی عبارت XPath برابر /books/book[price > 160]/title چیست؟\n<books><book id=\"1\"><title>DB</title><price>200</price></book><book id=\"2\"><title>OS</title><price>150</price></book></books>\nج) تفاوت Valid Time و Transaction Time در پایگاه داده زمانی چیست؟",
          "solution": "بخش الف — معماری 3-Tier:\n• نمایش صفحه سبد خرید ← کلاینت / لایه نمایش (Data Presentation هرگز وظیفه سرور پایگاه داده نیست!).\n• اعمال کد تخفیف و محاسبه مالیات ← سرور برنامه / منطق کسب‌وکار (Application Server / Business Logic — لایه‌ای که یک نرم‌افزار را از نرم‌افزار دیگر متمایز می‌کند).\n• تضمین کلید خارجی و کنترل دسترسی ← سرور پایگاه داده (مدیریت داده، تعریف داده، امنیت و جامعیت).\n\nبخش ب — XML و XPath:\nشرط price > 160 تنها برای کتاب اول (200) برقرار است؛ بنابراین خروجی دقیق عبارت برابر <title>DB</title> خواهد بود. (XML برای نمایش/تبادل داده‌های نیمه‌ساخت‌یافته و HTML برای قالب‌بندی ظاهری به‌کار می‌رود؛ زبان پرس‌وجوی استاندارد XML نیز XQuery است.)\n\nبخش ج — پایگاه داده زمانی (Temporal DB):\n• Valid Time: بازه‌ای که واقعیت در دنیای واقعی معتبر بوده است (مثلاً تاریخ شروع تا پایان قرارداد کارمند).\n• Transaction Time: بازه‌ای که رکورد در پایگاه داده ذخیره و فعال بوده است.\n• عملگرهای مهم زمانی: PACK، UNPACK، EXPAND و COLLAPSE.",
          "takeaway": "نمایش داده (Data Presentation) وظیفه سرور پایگاه داده نیست! همچنین در داده‌کاوی، دسته‌بندی (SVM/درخت تصمیم) با نظارت و خوشه‌بندی (K-Means) بدون نظارت است."
        }
      ],
      "recap": [
        "معماری Client/Server الزاماً نیاز به دو کامپیوتر فیزیکی جداگانه ندارد؛ وظیفه اصلی تمایز میان نرم‌افزارها در معماری ۳-لایه در لایه Business Logic است.",
        "XML ساختار نیمه‌ساخت‌یافته و زبان پرس‌وجوی XQuery دارد؛ NoSQL برای داده‌های حجیم بدون طرح‌واره صلب مناسب است.",
        "در OLAP: عملگر Roll-Up خلاصه‌سازی می‌کند و Drill-Down به جزئیات می‌رود؛ MOLAP سریع‌تر از ROLAP است.",
        "در داده‌کاوی: Classification (با نظارت، مثل SVM و Decision Tree) در برابر Clustering (بدون نظارت، مثل K-Means) و Association Rules."
      ]
    },
    {
      "topicId": "concurrency-control",
      "title": "۱۱. جمع‌بندی مثال‌های تشریحی مهم (soal 90 TASHRIHI.pdf)",
      "summary": "مرور سریع مسائل حل‌شده و پرتکرار تشریحی: تحلیل ناسازگار (۱۸۵ در برابر ۱۷۵)، 2PL، S2PL، گراف، ۲PC/۳PC و تکه‌بندی.",
      "readTime": "۶ دقیقه",
      "content": "\n    <h4>مثال ۱: تحلیل ناسازگار (<span dir=\"ltr\">Inconsistent Analysis</span>)</h4>\n    <p>تراکنش <span dir=\"ltr\">T1</span> جمع سه حساب <span dir=\"ltr\">A=100, B=50, C=25</span> را می‌گیرد و <span dir=\"ltr\">T2</span> ده واحد از <span dir=\"ltr\">A</span> به <span dir=\"ltr\">C</span> منتقل می‌کند. اگر <span dir=\"ltr\">T1</span> ابتدا <span dir=\"ltr\">A=100</span> را بخواند، سپس <span dir=\"ltr\">T2</span> تغییر را اعمال کند (<span dir=\"ltr\">A=90, C=35</span>) و بعد <span dir=\"ltr\">T1</span> مقدار <span dir=\"ltr\">C=35</span> را بخواند، حاصل جمع <strong>۱۸۵</strong> (غلط) به‌دست می‌آید در حالی که پاسخ درست <strong>۱۷۵</strong> است.</p>\n    <h4>مثال ۲: حل سقوط آبشاری (<span dir=\"ltr\">Cascading Rollback</span>)</h4>\n    <p>در زمان‌بندی <code dir=\"ltr\">R1(A); R1(B); W1(A); R2(A); W2(A); R3(A)</code> چون هر تراکنش از نوشتن تراکنش قبلی بدون Commit می‌خواند، برای رفع سقوط آبشاری باید نویسنده <strong>پیش از خواندن بعدی</strong> عملیات <code dir=\"ltr\">COMMIT</code> را انجام دهد: <code dir=\"ltr\">... W1(A); C; R2(A); W2(A); C; R3(A)</code>.</p>\n    <h4>مثال ۳: چرا قفل‌گذاری اشتراکی–انحصاری ساده کافی نیست؟</h4>\n    <p>زیرا ممکن است تراکنش پس از آخرین دسترسی به یک داده، قفل آن را پیش از پایان کل تراکنش آزاد کند و پی‌درپی‌پذیری (Serializability) نقض شود؛ بنابراین از <strong>2PL</strong> و انواع آن استفاده می‌شود.</p>\n    <h4>مثال ۴: شفافیت محل در برابر نگاشت محل در DDBMS</h4>\n    <ul>\n      <li><strong>شفافیت محل (<span dir=\"ltr\">Location Transparency</span>):</strong> کاربر در کوئری نام تکه‌ها (مثل <code dir=\"ltr\">S21, S22, S23</code>) را می‌داند، اما از <em>سایت محل نگهداری</em> آن‌ها بی‌خبر است.</li>\n      <li><strong>شفافیت نگاشت محل (<span dir=\"ltr\">Location Mapping</span>):</strong> کاربر نام تکه‌ها <em>و محل سایت</em> آن‌ها را صریحاً مشخص می‌کند (مثل <code dir=\"ltr\">FROM S21 AT SITE 3</code>).</li>\n    </ul>\n    <h4>مثال ۵: سوالات پرتکرار RAID و معماری</h4>\n    <ul>\n      <li>حداقل <strong>۴ دیسک</strong> + از دست رفتن <em>چند</em> درایو بدون اتلاف داده + امنیت بالا ← <strong><span dir=\"ltr\">RAID 6</span></strong>.</li>\n      <li>حداقل <strong>۳ دیسک</strong> + تراکنش زیاد + خواندن سریع + بهترین کارایی به هزینه ← <strong><span dir=\"ltr\">RAID 5</span></strong>.</li>\n      <li>خرابی یک دیسک باعث نابودی کامل داده می‌شود ← <strong><span dir=\"ltr\">RAID 0</span></strong>.</li>\n      <li><strong>سایت پشتیبان (<span dir=\"ltr\">Backup Site</span>):</strong> فقط هنگام خطا در سایت اولیه برای ترمیم داده‌ها به کار می‌رود و ساختاری مشابه سایت اولیه دارد.</li>\n    </ul>\n  ",
      "lessonId": "worked-examples",
      "intro": "این فصل جمع‌بندی کاربردی مسائل پرتکرار تشریحی از فایل soal 90 TASHRIHI.pdf است. در دو تمرین ترکیبی زیر، تمام مفاهیم کلیدی آزمون — شامل تبدیل زمان‌بندی ناصحیح به Cascadeless، تعیین سریال معادل با گراف تقدم، انتخاب دقیق RAID، شفافیت در DDBMS و پیشگیری از بن‌بست — در قالب سناریوهای جامع امتحانی یکجا مرور می‌شوند.",
      "objectives": [
        "یک زمان‌بندی معیوب را از نظر Dirty Read، Recoverability و Conflict Serializability عیب‌یابی کرده و با قرار دادن COMMIT به حالت Cascadeless/Strict تبدیل کنید.",
        "در یک سناریوی طراحی سیستم بانکی واقعی، گزینه صحیح RAID، سطح شفافیت توزیع، ترکیب قفل‌گذاری بدون بن‌بست و پروتکل ثبت توزیع‌شده را انتخاب کنید.",
        "خطاهای پرتکرار تشریحی مانند تحلیل ناسازگار (جمع ۱۸۵ در برابر ۱۷۵) و ناکافی بودن قفل‌گذاری اشتراکی–انحصاری ساده بدون قانون 2PL را تحلیل و رفع کنید."
      ],
      "diagrams": [],
      "examples": [
        {
          "title": "عیب‌یابی جامع زمان‌بندی همروند و تبدیل آن به Cascadeless / Strict",
          "problem": "زمان‌بندی S: R₁(X); W₁(X); R₂(X); W₁(Y); W₂(X); R₃(Y); C₂; C₁; C₃ داده شده است.\n۱) خطاهای خواندن کثیف و قابلیت بازیابی آن را مشخص کنید.\n۲) با رسم گراف تقدم بگویید آیا S توالی‌پذیر تعارضی هست و ترتیب‌های سریال معادل آن کدام‌اند؟\n۳) چگونه زمان‌بندی را بدون سقوط آبشاری (Cascadeless) کنیم و کدام پروتکل 2PL این را خودکار تضمین می‌کند؟",
          "solution": "۱) بررسی Dirty Read و Recoverability:\n• T₂ مقدار X نوشته‌شده توسط T₁ را پیش از C₁ می‌خواند (Dirty Read #1) و T₃ مقدار Y نوشته‌شده توسط T₁ را پیش از C₁ می‌خواند (Dirty Read #2).\n• از آنجا که T₂ به T₁ وابسته است اما C₂ قبل از C₁ اجرا شده است، زمان‌بندی S غیرقابل بازیابی (Non-Recoverable) است ❌.\n\n۲) گراف تقدم (Precedence Graph):\n• روی X: R₁→W₂ (T₁→T₂)، W₁→R₂ (T₁→T₂)، W₁→W₂ (T₁→T₂).\n• روی Y: W₁→R₃ (T₁→T₃).\nمجموعه یال‌ها: { T₁→T₂, T₁→T₃ } ← هیچ دوری وجود ندارد ✅ (Conflict Serializable است!).\nچون بین T₂ و T₃ هیچ تعارضی وجود ندارد، دو ترتیب سریال معادل داریم: T₁ → T₂ → T₃ و نیز T₁ → T₃ → T₂.\n\n۳) تبدیل به Cascadeless / Strict:\nباید خواندن‌های بعدی از داده‌های تغییریافته T₁ را تا پس از C₁ به تعویق بیندازیم:\nR₁(X); W₁(X); W₁(Y); C₁; R₂(X); W₂(X); C₂; R₃(Y); C₃\n(این زمان‌بندی هم Cascadeless و هم Strict است.) پروتکل Strict 2PL (یا Rigorous 2PL) با نگه‌داشتن قفل‌های انحصاری (X) تا پایان تراکنش این ویژگی را به‌صورت خودکار تضمین می‌کند.",
          "takeaway": "یک زمان‌بندی می‌تواند همزمان Conflict Serializable باشد اما Non-Recoverable باشد! توالی‌پذیری و بازیابی‌پذیری دو ویژگی مستقل از یکدیگر هستند."
        },
        {
          "title": "سناریوی ترکیبی امتحان: معماری پایگاه داده توزیع‌شده یک بانک",
          "problem": "یک بانک با سه شعبه (تهران، اصفهان، شیراز) قصد راه‌اندازی سیستم تراکنشی توزیع‌شده دارد. برای هر نیازمندی زیر، دقیق‌ترین پاسخ امتحانی را تعیین کنید:\n۱) سرور اصلی OLTP با حداقل ۳ دیسک، خواندن سریع، بهترین کارایی به هزینه و تحمل خرابی ۱ دیسک.\n۲) سرور بایگانی بحرانی با حداقل ۴ دیسک و تحمل خرابی همزمان ۲ دیسک.\n۳) کوئری SELECT * FROM E1; در برابر SELECT * FROM E1 AT SITE 2; بیانگر چه نوع شفافیتی هستند؟\n۴) ترکیبی که Serializability، نبود Rollback آبشاری، نبود بن‌بست و عدم لغو تراکنش‌های پیرتر را همزمان تضمین کند.\n۵) پروتکل ثبت اتمیک توزیع‌شده که با خرابی هماهنگ‌کننده دچار انسداد (Blocking) نشود.",
          "solution": "پاسخ‌های دقیق به‌ترتیب:\n۱) RAID 5 — استفاده از تک‌پریتی توزیع‌شده (حداقل ۳ دیسک، ظرفیت قابل استفاده (N−1)/N، بهترین نسبت کارایی به هزینه).\n۲) RAID 6 — استفاده از دو پریتی توزیع‌شده (حداقل ۴ دیسک، ظرفیت (N−2)/N، تحمل همزمان خرابی ۲ دیسک).\n۳) کوئری اول (فقط نام تکه بدون نام سایت) ← شفافیت محل (Location Transparency). کوئری دوم (ذکر نام تکه و نام سایت) ← شفافیت نگاشت محل (Location Mapping).\n۴) پروتکل Strict 2PL همراه با سیاست Wound-Wait — بخش Strict 2PL توالی‌پذیری و نبود Rollback آبشاری را تضمین می‌کند و سیاست Wound-Wait (انحصاری) ضمن پیشگیری از بن‌بست، هرگز تراکنش پیرتر را Rollback نمی‌کند.\n۵) پروتکل ثبت سه‌فازی (3PC) — با افزودن وضعیت میانی Pre-Commit بر مشکل مسدودکنندگی 2PC غلبه می‌کند.",
          "takeaway": "ترکیب یادسپاری سریع شب امتحان: ۵=تک‌پریتی/بهترین کارایی، ۶=دوپریتی/بحرانی، Strict 2PL=بدون سقوط آبشاری، Wound-Wait=حفظ تراکنش پیرتر، 3PC=غیرمسدودکننده."
        }
      ],
      "recap": [
        "تحلیل ناسازگار (مانند جمع ۱۸۵ به‌جای ۱۷۵) نتیجه الگوی R-W بدون جداسازی مناسب است.",
        "برای رفع سقوط آبشاری، تراکنش نویسنده باید پیش از آنکه تراکنش بعدی مقدار نوشته‌شده را بخواند COMMIT کند.",
        "قفل‌گذاری اشتراکی–انحصاری ساده بدون قانون دوفازی (2PL) توالی‌پذیری را تضمین نمی‌کند.",
        "سایت پشتیبان (Backup Site) ساختاری مشابه سایت اولیه دارد و تنها هنگام بروز خطا در سایت اصلی وارد مدار ترمیم می‌شود."
      ]
    }
  ],
  "questions": [
    {
      "id": 1,
      "exam": 1,
      "qNum": 1,
      "page": 1,
      "topic": "transactions-acid",
      "question": "عبارت زیر بیانگر کدام‌یک از خصوصیات تراکنش‌ها در پایگاه داده است؟\n«تراکنش باید تغییرات را به‌گونه‌ای اعمال کند که پایگاه داده را از وضعیت صحیح به وضعیت صحیح دیگری ببرد.»",
      "options": [
        "تجزیه‌ناپذیری (Atomicity)",
        "سازگاری (Consistency)",
        "جدایی (Isolation)",
        "ماندگاری (Durability)"
      ],
      "answer": 1,
      "explanation": "ویژگی سازگاری (Consistency) تضمین می‌کند که هر تراکنش در صورت اجرای کامل، پایگاه داده را از یک وضعیت سازگار (معتبر بر اساس قیود) به وضعیت سازگار دیگری منتقل کند."
    },
    {
      "id": 2,
      "exam": 1,
      "qNum": 2,
      "page": 1,
      "topic": "transactions-acid",
      "question": "با اجرای دستور commit کدام‌یک از موارد زیر اتفاق می‌افتد؟",
      "options": [
        "اجرای یک واحد کار با موفقیت کامل شده و پایگاه داده دوباره در یک وضعیت درست قرار می‌گیرد.",
        "تمام اثرات یک تراکنش باید حذف شود.",
        "سیستم پایگاه داده باید به حالت قبل از شروع تراکنش برگردد.",
        "این فرمان، اجرای ناموفق تراکنش است."
      ],
      "answer": 0,
      "explanation": "دستور commit پایان موفق یک تراکنش را اعلام کرده و تغییرات آن را به‌طور دائمی در پایگاه داده ثبت می‌کند؛ گزینه‌های دیگر مربوط به rollback/abort هستند."
    },
    {
      "id": 3,
      "exam": 1,
      "qNum": 3,
      "page": 1,
      "topic": "concurrency-control",
      "question": "در مورد روش قفل‌گذاری دومرحله‌ای (Two Phase Locking)، کدام‌یک از گزینه‌های زیر صحیح است؟",
      "options": [
        "روش قفل‌گذاری دومرحله‌ای عدم بروز طرد تسلسلی (Cascade Abort) را تضمین می‌کند.",
        "روش قفل‌گذاری دومرحله‌ای مشکل نتیجه ازدست‌رفته (Lost Update) را از بین می‌برد.",
        "روش قفل‌گذاری دومرحله‌ای لزوماً توالی‌پذیری را تضمین نمی‌کند.",
        "در روش قفل‌گذاری دومرحله‌ای احتمال بروز بن‌بست وجود ندارد."
      ],
      "answer": 1,
      "explanation": "پروتکل 2PL توالی‌پذیری تعارضی را تضمین کرده و مشکل Lost Update را برطرف می‌کند، اما به تنهایی مانع از بن‌بست (Deadlock) و طرد تسلسلی (Cascading Abort) نمی‌شود."
    },
    {
      "id": 4,
      "exam": 1,
      "qNum": 4,
      "page": 1,
      "topic": "concurrency-control",
      "question": "کدام گزینه در مورد پروتکل قفل دومرحله‌ای خیلی سخت درست است؟\nI. معادل با زمان‌بندی سریال بر پایه ثبت نهایی ترتیبی است.\nII. احتمال وقوع گرسنگی وجود دارد.\nIII. قفل دومرحله‌ای خیلی سخت سریال‌پذیری را تضمین می‌کند.\nIV. هر دو قفل انحصاری و اشتراکی تا بعد از ثبت نهایی یا ساقط شدن تراکنش حفظ می‌شوند.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 2,
      "explanation": "در پروتکل قفل دومرحله‌ای خیلی سخت (Rigorous 2PL)، هم قفل‌های اشتراکی و هم قفل‌های انحصاری تا پایان تراکنش (commit/abort) نگه داشته می‌شوند که سریال‌پذیری بر اساس ترتیب commit را تضمین می‌کند.",
      "note": "کلید رسمی گزینه ج (I, III, IV) است؛ با این حال از نظر تئوری در پروتکل‌های قفل‌گذاری بدون سازوکار پیشگیری، احتمال وقوع گرسنگی (مورد II) نیز می‌تواند وجود داشته باشد."
    },
    {
      "id": 5,
      "exam": 1,
      "qNum": 5,
      "page": 1,
      "topic": "recovery-storage",
      "question": "ترمیم در زیرسیستم مدیریت ترمیم با کدام واحدها به‌طور مستقیم در ارتباط است؟",
      "options": [
        "زمان‌بند اجرا",
        "مدیر فایل و زمان‌بند اجرا",
        "مدیر حافظه نهان",
        "مدیر حافظه نهان و زمان‌بند اجرا"
      ],
      "answer": 3,
      "explanation": "مدیر ترمیم (Recovery Manager) برای ثبت و بازیابی تغییرات و هماهنگی commit/abort تراکنش‌ها به‌صورت مستقیم با مدیر حافظه نهان (Cache/Buffer Manager) و زمان‌بند اجرا (Scheduler) در ارتباط است."
    },
    {
      "id": 6,
      "exam": 1,
      "qNum": 6,
      "page": 2,
      "topic": "recovery-storage",
      "question": "توصیف زیر کدام گزینه را بهتر توصیف می‌کند؟\n«از واحدهای لایه مدیریت محیط پایگاه داده و از دشوارترین واحد از نظر طراحی و پیاده‌سازی سیستم مدیریت پایگاه داده است.»",
      "options": [
        "فایل ثبت",
        "فایل و زمان‌بند اجرا",
        "مدیر ترمیم",
        "ایجاد نقطه وارسی"
      ],
      "answer": 2,
      "explanation": "مدیر ترمیم (Recovery Manager) یکی از اجزای کلیدی و پیچیده‌ترین بخش‌ها در طراحی و پیاده‌سازی DBMS است که پایداری و سازگاری پایگاه داده را پس از وقوع خطا تضمین می‌کند."
    },
    {
      "id": 7,
      "exam": 1,
      "qNum": 7,
      "page": 2,
      "topic": "security-integrity",
      "question": "توصیف زیر کدام مدل نهان‌نگاری (رمزنگاری) را بهتر توصیف می‌کند؟\n«این مدل، برای محافظت از خصوصی‌سازی و محرمانگی داده در یک محیط محاسبات ابری مناسب‌تر است. این روش یک کاربر را با یک سری از صفاتش شناسایی می‌کند.»",
      "options": [
        "AES",
        "DES",
        "MAC",
        "ABE"
      ],
      "answer": 3,
      "explanation": "رمزنگاری مبتنی بر صفت (ABE: Attribute-Based Encryption) دسترسی و کلید رمزگشایی را بر پایه مجموعه‌ای از صفات کاربر تعریف می‌کند و برای کنترل دسترسی ریزدانه در رایانش ابری بسیار مناسب است."
    },
    {
      "id": 8,
      "exam": 1,
      "qNum": 8,
      "page": 2,
      "topic": "security-integrity",
      "question": "کدام‌یک از موارد زیر از انواع مدل کنترل دسترسی در پایگاه داده ابری می‌باشند؟",
      "options": [
        "TRBAC",
        "AES",
        "RBAC",
        "ABE"
      ],
      "answer": 0,
      "explanation": "مدل TRBAC (Temporal Role-Based Access Control) نسخه زمان‌دار کنترل دسترسی مبتنی بر نقش است که در محیط‌های پایگاه داده ابری برای اعمال سیاست‌های دسترسی حساس به زمان به کار می‌رود.",
      "note": "کلید رسمی گزینه الف (TRBAC) است؛ لازم به ذکر است که RBAC و ABE نیز از مدل‌های شناخته‌شده کنترل دسترسی هستند، در حالی که AES یک الگوریتم رمزنگاری متقارن است."
    },
    {
      "id": 9,
      "exam": 1,
      "qNum": 9,
      "page": 2,
      "topic": "query-optimization",
      "question": "کدام مورد از راهبردهای بهینه‌سازی پرسش محسوب می‌شود؟\nI. بهینه‌سازی معنایی پرسش\nII. بهینه‌سازی از طریق مینیمم‌سازی پیوند\nIII. بهینه‌سازی پرسش‌های K-تای بالایی\nIV. بهینه‌سازی پرسش پارامتری",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 3,
      "explanation": "تمامی موارد ذکرشده شامل بهینه‌سازی معنایی، کمینه‌سازی پیوند، بهینه‌سازی پرسش‌های Top-K و بهینه‌سازی پرسش پارامتری از راهبردها و تکنیک‌های شناخته‌شده بهینه‌سازی پرسش در DBMS هستند."
    },
    {
      "id": 10,
      "exam": 1,
      "qNum": 10,
      "page": 2,
      "topic": "query-optimization",
      "question": "توصیف زیر کدام الگوریتم‌های پیاده‌سازی پیوند را بهتر توصیف می‌کند؟\n«ایده اصلی این الگوریتم استفاده از برخی توابع درهم‌ساز از پیش تعریف‌شده برای تصویر کردن تاپل‌های یک رابطه به مجموعه‌ای از بخش‌هاست.»",
      "options": [
        "پیوند از طریق درهم‌سازی",
        "پیوند از طریق مرتب‌سازی - ادغام",
        "پیوند از طریق حلقه‌های تودرتو",
        "پیوند از طریق حلقه‌های تودرتو با شاخص"
      ],
      "answer": 0,
      "explanation": "الگوریتم پیوند درهم‌سازی (Hash Join) با استفاده از تابع درهم‌ساز تاپل‌های دو رابطه را به سطل‌ها (بخش‌ها)ی متناظر تقسیم می‌کند تا تطابق کلید پیوند به‌سرعت انجام شود."
    },
    {
      "id": 11,
      "exam": 1,
      "qNum": 11,
      "page": 2,
      "topic": "concurrency-control",
      "question": "پروتکل‌های مبتنی بر زمان‌مهر به کدام روش‌ها قابل پیاده‌سازی هستند؟\nI. مبنایی\nII. محافظه‌کارانه\nIII. چندنسخه‌ای\nIV. جسورانه",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 0,
      "explanation": "پروتکل‌های مبتنی بر برچسب زمانی (Timestamp Ordering) به شکل‌های مبنایی (Basic)، محافظه‌کارانه (Conservative) و چندنسخه‌ای (Multiversion) پیاده‌سازی می‌شوند؛ روش جسورانه (Optimistic) مبتنی بر اعتبارسنجی است."
    },
    {
      "id": 12,
      "exam": 1,
      "qNum": 12,
      "page": 3,
      "topic": "distributed-db",
      "question": "کدام گزینه در مورد پایگاه داده توزیع‌شده درست است؟\nI. مفهوم توالی‌پذیری در پایگاه داده‌های متمرکز را می‌توان به سیستم‌های پایگاه داده توزیع‌شده نیز بسط داد.\nII. در یک پایگاه داده توزیع‌شده، نسخه‌سازی اقلام داده بر پیچیدگی مکانیزم‌های کنترل همروندی می‌افزاید.\nIII. جهت تضمین توالی‌پذیری تراکنش‌های همروند، اغلب از روش‌های قفل‌گذاری استفاده می‌شود.\nIV. از امتیازات اصلی روش 2PL متمرکز در سیستم‌های پایگاه داده توزیع‌شده، می‌توان به پیچیدگی کمتر و پیاده‌سازی آسان‌تر این روش نسبت به دیگر روش‌های قفل‌گذاری نام برد.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 3,
      "explanation": "در پایگاه داده توزیع‌شده هر چهار گزاره صحیح است: تعمیم توالی‌پذیری، افزایش پیچیدگی بر اثر نسخه‌سازی (Replication)، استفاده رایج از قفل‌گذاری و سادگی نسبی پیاده‌سازی 2PL متمرکز."
    },
    {
      "id": 13,
      "exam": 1,
      "qNum": 13,
      "page": 3,
      "topic": "architecture-models",
      "question": "در رابطه با شیءگرایی کدام گزینه صحیح است؟",
      "options": [
        "اصطلاح شیء تنها برای شیء تغییرپذیر و اصطلاح مقدار برای شیء تغییرناپذیر بکار می‌رود.",
        "هر شیء یک نوع ندارد.",
        "اشیای منحصربه‌فرد نمونه نیستند.",
        "در دنیای نرم‌افزار، شیء نرم‌افزاری، یک ساختار نرم‌افزاری نیست."
      ],
      "answer": 0,
      "explanation": "در پایگاه داده‌های شیءگرا، «شیء» (Object) دارای شناسه یکتا و وضعیت تغییرپذیر است، در حالی که «مقدار» (Value) ثابت و تغییرناپذیر است."
    },
    {
      "id": 14,
      "exam": 1,
      "qNum": 14,
      "page": 3,
      "topic": "architecture-models",
      "question": "شناسه شیء یا OID به چه طریق می‌تواند به شیء اختصاص یابد؟\nI. به‌طور خودکار\nII. توسط کاربر تعریف شود.\nIII. به شکل توکار در زبان برنامه‌نویسی و مدل داده‌ای موجود باشد.\nIV. از طریق فراخوانی متغیرهای شیء",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 0,
      "explanation": "شناسه شیء (OID) می‌تواند به‌صورت خودکار توسط سیستم تولید شود، توسط کاربر تعریف گردد یا به‌صورت توکار در زبان برنامه‌نویسی و مدل داده‌ای پشتیبانی شود، نه از طریق فراخوانی متغیرهای شیء."
    },
    {
      "id": 15,
      "exam": 1,
      "qNum": 15,
      "page": 3,
      "topic": "architecture-models",
      "question": "کدام گزینه در مورد پایگاه داده شیء-رابطه‌ای درست است؟\nI. یک پایگاه داده شیء-رابطه‌ای ترکیبی است از بهترین خصوصیات دو ساختار مرتبط یعنی مدل شیءگرا و مدل رابطه‌ای.\nII. از دیدگاه معماری سیستم، مدل داده‌ای شیء-رابطه‌ای برخلاف مدل داده‌ای شیءگرا که به‌طور معمول روی سیستم‌های توزیع‌شده اجرا می‌شد، به‌عنوان یک برنامه روی سرور مرکزی اجرا می‌گردد.\nIII. سیستم‌های شیء-رابطه‌ای نسبت به سیستم‌های SQL، به روش‌های بیشتری برای ذخیره و دستیابی اطلاعات در سطح فیزیکی احتیاج دارند.\nIV. مدل شیء-رابطه‌ای از مدل رابطه‌ای در ذخیره و بازیابی داده‌ها و از هر دو مدل شیءگرا و رابطه‌ای برای مدل‌سازی داده‌ها استفاده می‌کنند.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 3,
      "explanation": "پایگاه داده شیء-رابطه‌ای (ORDBMS) ویژگی‌های مدل‌های رابطه‌ای و شیءگرا را ترکیب می‌کند، معمولاً با معماری سرور مرکزی اجرا می‌شود، به سازوکارهای فیزیکی بیشتری نیاز دارد و در مدل‌سازی از هر دو مدل بهره می‌برد."
    },
    {
      "id": 16,
      "exam": 1,
      "qNum": 16,
      "page": 4,
      "topic": "architecture-models",
      "question": "در ارتباط بین مدل رابطه‌ای و مدل شیءگرا کدام تساوی درست است؟",
      "options": [
        "دامنه = کلاس شیء",
        "شیء = موجودیت",
        "متغیر رابطه‌ای = کلاس شیء",
        "رده = صفت"
      ],
      "answer": 1,
      "explanation": "در نگاشت مفهومی میان مدل رابطه‌ای و مدل شیءگرا، هر شیء (Object) معادل یک موجودیت (Entity/Tuple instance) است."
    },
    {
      "id": 17,
      "exam": 1,
      "qNum": 17,
      "page": 4,
      "topic": "advanced-olap-xml",
      "question": "عبارت زیر کدام نوع پایگاه داده را بهتر توصیف می‌کند:\n«این مدل پایگاه داده، تکنولوژی میان پایگاه داده، برنامه‌نویسی منطق و همچنین سیستم‌های خبره است.»",
      "options": [
        "Deductive Database",
        "Temporal Database",
        "Distributed Database",
        "Object Database"
      ],
      "answer": 0,
      "explanation": "پایگاه داده استنتاجی (Deductive Database) پایگاه داده را با برنامه‌نویسی منطقی (مثل Datalog) و قواعد استنتاجی سیستم‌های خبره ترکیب می‌کند."
    },
    {
      "id": 18,
      "exam": 1,
      "qNum": 18,
      "page": 4,
      "topic": "relational-algebra-sql",
      "question": "عبارت زیر کدام گزینه را بهتر توصیف می‌کند:\n«در رابطه با گزاره‌های منطقی است که در آن عبارات می‌توانند مقدار درستی (TRUE یا FALSE) داشته باشند.»",
      "options": [
        "حساب رابطه‌ای",
        "حساب منطقی",
        "حساب گزاره‌ای",
        "حساب محموله‌ای"
      ],
      "answer": 2,
      "explanation": "حساب گزاره‌ای (Propositional Calculus) شاخه‌ای از منطق است که به بررسی گزاره‌ها و ترکیب‌های آن‌ها با مقادیر درستی TRUE یا FALSE می‌پردازد."
    },
    {
      "id": 19,
      "exam": 1,
      "qNum": 19,
      "page": 4,
      "topic": "advanced-olap-xml",
      "question": "کدام گزینه در مورد پایگاه داده منطقی درست است؟\nI. پایگاه داده‌های منطقی، مجموعه‌ای از اصول موضوعی هستند که از طریق استنتاج، اطلاعاتی را از یک‌سری اطلاعات دیگر استخراج می‌کند.\nII. یک پایگاه داده منطقی از قوانین بازگشتی و پردازش تقاضای بازگشتی پشتیبانی می‌کند.\nIII. یک پایگاه داده منطقی از تکنیک مجیک-ست جهت بهینه‌سازی استفاده می‌کند.\nIV. الگوریتم فیلترسازی ایستا (Static Filtering) در پایگاه داده‌های منطقی مورداستفاده قرار می‌گیرد.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 3,
      "explanation": "پایگاه داده‌های منطقی/استنتاجی بر پایه اصول موضوعی و استنتاج، پشتیبانی از قواعد بازگشتی، بهینه‌سازی با تکنیک Magic-Set و الگوریتم فیلترسازی ایستا کار می‌کنند.",
      "note": "در نسخه اصلی آزمون در انتهای عبارت IV به‌اشتباه علامت سؤال (؟) تایپ شده بود."
    },
    {
      "id": 20,
      "exam": 1,
      "qNum": 20,
      "page": 4,
      "topic": "advanced-olap-xml",
      "question": "سند XML خوش‌فرم است به شرطی که .................",
      "options": [
        "همه مقادیر صفات در داخل کوتیشن قرار گیرد.",
        "ارتباط نزدیکی با ساختار DTD داشته باشد.",
        "المان‌ها تودرتو باشند.",
        "نام صفات در تگ شروع یک المان منحصربه‌فرد نباشد."
      ],
      "answer": 0,
      "explanation": "یکی از قواعد اصلی خوش‌فرم بودن (Well-formed) در سند XML این است که مقدار تمامی صفات درون گیومه (کوتیشن) قرار گیرد؛ ارتباط با DTD شرط معتبر بودن (Valid) است."
    },
    {
      "id": 21,
      "exam": 1,
      "qNum": 21,
      "page": 5,
      "topic": "advanced-olap-xml",
      "question": "کدام‌یک از مزیت‌های پایگاه داده محلی XML می‌باشند؟\nI. بازیابی ساده اطلاعات\nII. حفظ ساختار اصلی\nIII. عدم نیاز به ترجمه\nIV. ماهیت نیمه‌ساخت‌یافته اطلاعات",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 3,
      "explanation": "پایگاه داده محلی XML (Native XML Database) اسناد XML را بدون نیاز به نگاشت/ترجمه به جداول رابطه‌ای ذخیره می‌کند، ساختار اصلی را حفظ می‌نماید، بازیابی ساده‌ای دارد و با ماهیت نیمه‌ساخت‌یافته داده‌ها سازگار است."
    },
    {
      "id": 22,
      "exam": 1,
      "qNum": 22,
      "page": 5,
      "topic": "distributed-db",
      "question": "معماری پایگاه داده سیار شامل چه اجزایی است؟",
      "options": [
        "شبکه سیار، واحد سیار، ایستگاه پایه، کارگزار پایگاه داده",
        "شبکه ثابت، واحد سیار، ایستگاه پایه، کارگزار پایگاه داده",
        "شبکه سیار، واحد سیار، ایستگاه سیار، کارگزار پایگاه داده",
        "شبکه ثابت، واحد ثابت، ایستگاه پایه، کارگزار سیستم"
      ],
      "answer": 1,
      "explanation": "در معماری استاندارد پایگاه داده سیار (Mobile DB)، واحدهای سیار (Mobile Units) از طریق ایستگاه‌های پایه (Base Stations) به شبکه ثابت (Fixed Network) و کارگزاران پایگاه داده متصل می‌شوند."
    },
    {
      "id": 23,
      "exam": 1,
      "qNum": 23,
      "page": 5,
      "topic": "distributed-db",
      "question": "از تقسیم‌بندی سیستم‌های گرید محسوب می‌شود؟\nI. گرید محاسباتی\nII. گرید سرویس\nIII. گرید عملیاتی\nIV. گرید داده‌ای",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 1,
      "explanation": "سیستم‌های گرید معمولاً به سه دسته گرید محاسباتی (Computational Grid)، گرید داده‌ای (Data Grid) و گرید سرویس (Service Grid) تقسیم می‌شوند و گرید عملیاتی در این دسته‌بندی نیست.",
      "note": "صورت سؤال در فایل اصلی بدون عبارت ابتدایی «کدام مورد» چاپ شده است."
    },
    {
      "id": 24,
      "exam": 1,
      "qNum": 24,
      "page": 5,
      "topic": "advanced-olap-xml",
      "question": "مراحل متن‌کاوی کدام است؟",
      "options": [
        "آماده‌سازی متن – پردازش متن – تحلیل متن – کشف دانش جدید از متن، افزودن دانش جدید به متن",
        "آماده‌سازی متن – پردازش متن – تحلیل متن – کشف دانش جدید از متن",
        "پردازش متن – تحلیل‌سازی متن",
        "آماده‌سازی متن – پردازش متن – تحلیل متن"
      ],
      "answer": 3,
      "explanation": "طبق کلید آزمون، مراحل اصلی متن‌کاوی شامل سه‌گام آماده‌سازی متن، پردازش متن و تحلیل متن است.",
      "note": "کلید رسمی گزینه د است؛ برخی منابع مراحل کشف دانش جدید و افزودن آن را نیز به‌عنوان گام‌های تکمیلی در متن‌کاوی ذکر می‌کنند."
    },
    {
      "id": 25,
      "exam": 1,
      "qNum": 25,
      "page": 5,
      "topic": "advanced-olap-xml",
      "question": "عبارت زیر کدام گزینه را بهتر توصیف می‌کند؟\n«انبار داده به کاربران خدماتی در نقش تحلیل‌گر داده و تصمیم‌گیرنده ارائه می‌دهد و داده‌ها را در قالب‌های گوناگون سازمان‌دهی و ارائه می‌دهند.»",
      "options": [
        "متن‌کاوی",
        "وب‌کاوی",
        "سیستم‌های پردازش تحلیلی بر خط",
        "آنالیز وابستگی"
      ],
      "answer": 2,
      "explanation": "سیستم‌های پردازش تحلیلی برخط (OLAP) روی انبار داده قرار می‌گیرند و داده‌ها را برای تحلیل‌گران و تصمیم‌گیرندگان در نماها و ابعاد گوناگون سازمان‌دهی و ارائه می‌دهند."
    },
    {
      "id": 26,
      "exam": 2,
      "qNum": 1,
      "page": 7,
      "topic": "transactions-acid",
      "question": "کدام گزینه به رده‌بندی تراکنش‌ها بر اساس تعداد سطوح اشاره دارد؟",
      "options": [
        "تراکنش‌های عمومی",
        "تراکنش‌های محدودشده",
        "تراکنش‌های توزیع‌شده",
        "تراکنش‌های دومرحله‌ای"
      ],
      "answer": 2,
      "explanation": "در کلید رسمی این آزمون گزینه «تراکنش‌های توزیع‌شده» انتخاب شده است.",
      "note": "کلید رسمی گزینه ج (تراکنش‌های توزیع‌شده) است؛ از نظر علمی، توزیع‌شده بودن معیار مکانی است و معیار تعداد سطوح معمولاً شامل تراکنش‌های مسطح و تودرتو/چندسطحی می‌شود."
    },
    {
      "id": 27,
      "exam": 2,
      "qNum": 2,
      "page": 7,
      "topic": "transactions-acid",
      "question": "عبارت زیر مربوط به کدام نوع رده‌بندی تراکنش‌ها بر اساس تعداد سطوح است؟\n«تا زمانی که حلقه‌های یک زنجیره با موفقیت اجرا نشود سیستم به حالت سازگاری نخواهد رسید.»",
      "options": [
        "تراکنش توزیع‌شده",
        "تراکنش‌های تودرتو",
        "تراکنش‌های چندسطحی",
        "تراکنش زنجیره‌ای"
      ],
      "answer": 3,
      "explanation": "در تراکنش زنجیره‌ای (Chained Transaction)، تعدادی زیرتراکنش به‌صورت زنجیره‌ای دنبال هم اجرا می‌شوند و سازگاری نهایی به اجرای موفق کل حلقه‌های زنجیره وابسته است.",
      "note": "در نسخه اصلی آزمون گزینه ۴ به‌صورت «تراکنش زنجیرهای» (بدون همزه) تایپ شده بود."
    },
    {
      "id": 28,
      "exam": 2,
      "qNum": 3,
      "page": 7,
      "topic": "concurrency-control",
      "question": "یکی از مهم‌ترین مشکل تکنیک قفل‌گذاری بن‌بست است. کشف بن‌بست مستلزم چه چیزی است؟",
      "options": [
        "پیدا کردن زمان خارج کردن تراکنش از محدوده قفل است.",
        "این است که اطمینان یابیم گرسنگی رخ نمی‌دهد.",
        "مستلزم کشف چرخه در گراف انتظار است.",
        "یک الگوی تشخیص و ترمیم داشته باشیم."
      ],
      "answer": 2,
      "explanation": "برای کشف بن‌بست (Deadlock Detection) از گراف انتظار (Wait-for Graph) استفاده می‌شود؛ وجود هر چرخه در این گراف نشان‌دهنده وقوع بن‌بست است.",
      "note": "در نسخه اصلی آزمون در گزینه ۳ به‌جای «چرخه» واژه «چرخ» تایپ شده بود."
    },
    {
      "id": 29,
      "exam": 2,
      "qNum": 4,
      "page": 7,
      "topic": "concurrency-control",
      "question": "این مشکل هنگامی بروز می‌کند که تراکنشی به مجموعه‌ای از داده‌ها نیاز دارد، اما از این مجموعه داده، یک یا گروهی را قبل از تغییر و گروهی را بعد از تغییرات می‌خواند.",
      "options": [
        "طرد تسلسلی",
        "تحلیل ناسازگار",
        "وابستگی ثبت‌نشده",
        "به‌هنگام‌سازی ازدست‌رفته"
      ],
      "answer": 1,
      "explanation": "در مشکل تحلیل ناسازگار (Inconsistent Analysis)، یک تراکنش خواندنی/تجمیعی بخشی از داده‌ها را پیش از به‌روزرسانی و بخش دیگر را پس از تغییر توسط تراکنش دیگر می‌خواند و نتیجه ناسازگار به دست می‌آورد."
    },
    {
      "id": 30,
      "exam": 2,
      "qNum": 5,
      "page": 7,
      "topic": "recovery-storage",
      "question": "کدام‌یک از موارد زیر از جنبه‌های اصلی الگوریتم ARIES محسوب می‌شود؟\nI. کنش‌های بالای تودرتو\nII. نقطه نگه‌داشت\nIII. بهینه‌سازی ترمیم\nIV. استقلال در ترمیم",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 1,
      "explanation": "در الگوریتم ترمیم ARIES، مفاهیمی مانند کنش‌های بالای تودرتو (Nested Top Actions)، نقطه نگه‌داشت (Checkpointing/Fuzzy Checkpointing) و استقلال در ترمیم (Recovery Independence) از ویژگی‌های کلیدی محسوب می‌شوند."
    },
    {
      "id": 31,
      "exam": 2,
      "qNum": 6,
      "page": 8,
      "topic": "recovery-storage",
      "question": "به‌هنگام‌سازی با تأخیر چیست؟",
      "options": [
        "یکی از روش‌های تخلیه بافر نهان که با کمک REDO عمل می‌کند.",
        "یکی از روش‌های تخلیه بافر نهان که با کمک UNDO عمل می‌کند.",
        "یکی از روش‌های تخلیه بافر نهان که با کمک UNDO و سپس REDO عمل می‌کند.",
        "یکی از روش‌های تخلیه بافر نهان که با کمک REDO و سپس UNDO عمل می‌کند."
      ],
      "answer": 0,
      "explanation": "در روش به‌هنگام‌سازی با تأخیر (Deferred Update یا NO-UNDO/REDO)، تغییرات تا پیش از commit روی دیسک اصلی نوشته نمی‌شوند؛ بنابراین هنگام ترمیم تنها به عملیات REDO نیاز است."
    },
    {
      "id": 32,
      "exam": 2,
      "qNum": 7,
      "page": 8,
      "topic": "security-integrity",
      "question": "غالباً در پایگاه داده XML از کدام کنترل دسترسی برای ایجاد امنیت استفاده می‌شود؟",
      "options": [
        "مبتنی بر نقش",
        "مبتنی بر وظیفه",
        "مبتنی بر رابطه",
        "مبتنی بر متن"
      ],
      "answer": 0,
      "explanation": "در پایگاه داده‌های XML معمولاً از کنترل دسترسی مبتنی بر نقش (RBAC) برای مدیریت مجوزهای خواندن/نوشتن روی گره‌ها و زیر درخت‌های اسناد استفاده می‌شود."
    },
    {
      "id": 33,
      "exam": 2,
      "qNum": 8,
      "page": 8,
      "topic": "security-integrity",
      "question": "الگوریتم امضای دیجیتال مربوط به کدام روش است؟",
      "options": [
        "بدون کلید",
        "متقارن",
        "نامتقارن",
        "جریانی"
      ],
      "answer": 2,
      "explanation": "امضای دیجیتال (Digital Signature) بر پایه رمزنگاری نامتقارن (کلید عمومی/خصوصی) کار می‌کند؛ فرستنده با کلید خصوصی امضا کرده و گیرنده با کلید عمومی صحت آن را بررسی می‌کند."
    },
    {
      "id": 34,
      "exam": 2,
      "qNum": 9,
      "page": 8,
      "topic": "query-optimization",
      "question": "پرسش در اولین مرحله از پردازش پرسش به چه فرمی تبدیل می‌شود؟",
      "options": [
        "لیست‌های پیوندی",
        "آرایه",
        "دستورات SQL",
        "درخت پرسش"
      ],
      "answer": 3,
      "explanation": "در نخستین مرحله پردازش پرسش (تجزیه و ترجمه)، عبارت SQL به نمایش داخلی به‌صورت درخت پرسش (Parse Tree / Query Tree) تبدیل می‌شود."
    },
    {
      "id": 35,
      "exam": 2,
      "qNum": 10,
      "page": 8,
      "topic": "query-optimization",
      "question": "توصیف زیر کدام‌یک از الگوریتم‌های پیاده‌سازی پیوند را بهتر توصیف می‌کند؟\n«ساده‌ترین الگوریتم برای پیاده‌سازی پیوند، از یک زوج حلقه for تودرتو استفاده می‌کند به این صورت که حلقه بیرونی، تاپل‌های رابطه R1 (رابطه بیرونی) و حلقه درونی، تاپل‌های رابطه R2 (رابطه درونی) را پیمایش می‌کند.»",
      "options": [
        "Nested loop join",
        "Block nested loop join",
        "Sort-merge join",
        "Hash join"
      ],
      "answer": 1,
      "explanation": "طبق کلید رسمی آزمون گزینه ب (Block nested loop join) انتخاب شده است.",
      "note": "کلید رسمی مشکوک است: متن صورت سؤال دقیقاً الگوریتم Nested loop join (گزینه ۱، پیمایش تاپل‌به‌تاپل) را توصیف می‌کند، نه Block nested loop join (گزینه ۲، پیمایش بلوک‌به‌بلوک)."
    },
    {
      "id": 36,
      "exam": 2,
      "qNum": 11,
      "page": 8,
      "topic": "distributed-db",
      "question": "کدام مورد از دلایل اساسی در استفاده از پایگاه داده‌های توزیع‌شده محسوب می‌شود؟",
      "options": [
        "افزایش سرعت بازیابی و قابلیت دسترسی",
        "افزایش اشتراک‌گذاری منابع و امنیت",
        "افزایش انعطاف‌پذیری و امنیت",
        "افزایش قدرت محاسباتی و مدیریت غیرمتمرکز"
      ],
      "answer": 3,
      "explanation": "پایگاه داده‌های توزیع‌شده با توزیع پردازش و ذخیره میان گره‌های متعدد، موجب افزایش قدرت محاسباتی و امکان مدیریت غیرمتمرکز (مطابق با ساختار سازمانی) می‌شوند.",
      "note": "کلید رسمی گزینه د است؛ گزینه الف (افزایش سرعت بازیابی و قابلیت دسترسی) نیز از مزایای شناخته‌شده پایگاه داده‌های توزیع‌شده به شمار می‌رود."
    },
    {
      "id": 37,
      "exam": 2,
      "qNum": 12,
      "page": 8,
      "topic": "architecture-models",
      "question": "مفهوم زیر بیانگر کدام‌یک از معیارهای سنجش کلاس است؟\n«مقیاس توانایی ایجادشده یک پیمانه یا ماژول با دیگران است.»",
      "options": [
        "پیوستگی",
        "همبستگی",
        "کامل بودن",
        "کفایت و بی‌پیرایگی"
      ],
      "answer": 1,
      "explanation": "همبستگی یا وابستگی (Coupling) میزان ارتباط و وابستگی یک ماژول یا کلاس با سایر ماژول‌ها را می‌سنجد؛ هرچه همبستگی کمتر باشد طراحی بهتر است."
    },
    {
      "id": 38,
      "exam": 2,
      "qNum": 13,
      "page": 8,
      "topic": "architecture-models",
      "question": "در مفهوم (تعامل بین اشیاء) که در جهت پاسخ نیازمندی‌های کاربر است، این تعامل به چه طریق انجام می‌پذیرد؟",
      "options": [
        "از طریق فراخوانی متغیرهای شیء",
        "از طریق فراخوانی متدهای شیء",
        "از طریق فراخوانی سازنده‌های شیء",
        "از طریق فراخوانی خصوصیات شیء"
      ],
      "answer": 1,
      "explanation": "در الگوی شیءگرا، اشیاء برای رعایت کپسوله‌سازی از طریق ارسال پیام و فراخوانی متدهای یکدیگر با هم تعامل برقرار می‌کنند."
    },
    {
      "id": 39,
      "exam": 2,
      "qNum": 14,
      "page": 9,
      "topic": "architecture-models",
      "question": "کدام گزینه عبارت زیر را بهتر بیان می‌کند؟\n«از مهم‌ترین دلایل موفقیت مدل شیءگرا است و راه‌حلی مناسب برای برخورد با چالش‌های نگهداری سیستم محسوب می‌شود.»",
      "options": [
        "وراثت",
        "پنهان‌سازی",
        "کلاس",
        "چندریخت"
      ],
      "answer": 1,
      "explanation": "پنهان‌سازی اطلاعات (Information Hiding / Encapsulation) جزئیات داخلی پیاده‌سازی را مخفی نگه می‌دارد و نگهداری و تغییر سیستم را با کمترین اثر جانبی ممکن می‌سازد."
    },
    {
      "id": 40,
      "exam": 2,
      "qNum": 15,
      "page": 9,
      "topic": "architecture-models",
      "question": "ماتریس STONEBREAKER چیست؟",
      "options": [
        "روشی برای رده‌بندی سیستم‌های مدیریت پایگاه داده ارائه می‌دهد.",
        "روشی برای سیستم‌های شیء-رابطه‌ای ارائه می‌دهد.",
        "روشی برای رده‌بندی سیستم‌های رابطه‌ای ارائه می‌دهد.",
        "روشی برای سیستم‌های شیء ارائه می‌دهد."
      ],
      "answer": 0,
      "explanation": "ماتریس استون‌بریکر (Stonebraker's Matrix) سیستم‌های مدیریت پایگاه داده را بر اساس دو محور «داده ساده در برابر داده پیچیده» و «پرس‌وجوی ساده در برابر پرس‌وجوی پیچیده» رده‌بندی می‌کند.",
      "note": "در نسخه اصلی آزمون نام Stonebraker به‌صورت STONEBREAKER تایپ شده بود."
    },
    {
      "id": 41,
      "exam": 2,
      "qNum": 16,
      "page": 9,
      "topic": "security-integrity",
      "question": "مفهوم «جامعیت ارجاع» (referential integrity) در مدل‌های شیء-رابطه‌ای با کدام مفاهیم پشتیبانی می‌شوند.",
      "options": [
        "Dangling Key , Reference",
        "Relationship , Foregin Key",
        "Dangling Key , Foregin Key",
        "Relationship , Reference"
      ],
      "answer": 3,
      "explanation": "در مدل‌های شیء-رابطه‌ای، جامعیت ارجاع معمولاً به کمک مفاهیم ارتباط (Relationship) و ارجاع (Reference) بین اشیاء پشتیبانی و مدیریت می‌شود.",
      "note": "در گزینه‌های ۲ و ۳ نسخه اصلی آزمون، املای Foreign به صورت Foregin تایپ شده بود."
    },
    {
      "id": 42,
      "exam": 2,
      "qNum": 17,
      "page": 9,
      "topic": "advanced-olap-xml",
      "question": "در کدام نوع پایگاه داده، تکنولوژی میان پایگاه داده، برنامه‌نویسی منطقی و سیستم‌های خبره وجود دارد؟",
      "options": [
        "Deductive Database",
        "Temporal Database",
        "Distributed Database",
        "Object Database"
      ],
      "answer": 0,
      "explanation": "پایگاه داده استنتاجی (Deductive Database) تلفیقی از مفاهیم پایگاه داده، برنامه‌نویسی منطقی و سیستم‌های خبره است."
    },
    {
      "id": 43,
      "exam": 2,
      "qNum": 18,
      "page": 9,
      "topic": "advanced-olap-xml",
      "question": "عبارت زیر کدام گزینه را بهتر توصیف می‌کند:\n«به‌جای تلاش برای اثبات p → q به‌طور مستقیم فرض کنید p و NOT q هر دو درست هستند و به تناقض برسید.»",
      "options": [
        "پذیرفتن مقدم",
        "زنجیر پسرو",
        "برهان خلف",
        "ساده کردن"
      ],
      "answer": 2,
      "explanation": "فرض کردن درستی مقدم (p) و نادرستی تالی (NOT q) برای رسیدن به تناقض، تعریف دقیق روش اثبات برهان خلف (Proof by Contradiction) است.",
      "note": "در تصویر اصلی آزمون به دلیل نمایش راست‌به‌چپ، نماد استلزام p → q به‌صورت «q >p» چاپ شده است."
    },
    {
      "id": 44,
      "exam": 2,
      "qNum": 19,
      "page": 9,
      "topic": "advanced-olap-xml",
      "question": "الگوریتم فیلترسازی ایستا (Static Filtering) به چه منظور در پایگاه داده‌های استنتاجی مورداستفاده قرار می‌گیرد؟",
      "options": [
        "Resolution",
        "Recursive query processing in Optimisation",
        "Unification",
        "Evaluation"
      ],
      "answer": 1,
      "explanation": "الگوریتم فیلترسازی ایستا (Static Filtering) در پایگاه داده‌های استنتاجی برای بهینه‌سازی پردازش پرس‌وجوهای بازگشتی (Recursive Query Processing in Optimization) به کار می‌رود."
    },
    {
      "id": 45,
      "exam": 2,
      "qNum": 20,
      "page": 10,
      "topic": "advanced-olap-xml",
      "question": "نمایش داده‌ها در XML به چه صورت است؟",
      "options": [
        "ساخت‌یافته قوی",
        "ساخت‌یافته",
        "نیمه‌ساخت‌یافته",
        "غیرساخت‌یافته"
      ],
      "answer": 3,
      "explanation": "در کلید رسمی این آزمون گزینه «غیرساخت‌یافته» ثبت شده است.",
      "note": "کلید رسمی مشکوک است: از نظر علمی و در تمامی منابع پایگاه داده، XML نمونه استاندارد داده‌های «نیمه‌ساخت‌یافته» (گزینه ۳) محسوب می‌شود نه غیرساخت‌یافته (گزینه ۴)."
    },
    {
      "id": 46,
      "exam": 2,
      "qNum": 21,
      "page": 10,
      "topic": "advanced-olap-xml",
      "question": "کدام زبان مبنای زبان‌های فرامتنی کنونی است؟",
      "options": [
        "SGML",
        "HTML",
        "XML",
        "SQL"
      ],
      "answer": 0,
      "explanation": "زبان SGML (Standard Generalized Markup Language) فرازبان استاندارد و مبنای شکل‌گیری زبان‌های نشانه‌گذاری مانند HTML و XML است."
    },
    {
      "id": 47,
      "exam": 2,
      "qNum": 22,
      "page": 10,
      "topic": "advanced-olap-xml",
      "question": "عبارت زیر، توصیف کدام‌یک از گزینه‌های زیر است؟\n«کوچک‌ترین واحد زمانی که سیستم می‌تواند آن را نشان دهد.»",
      "options": [
        "فاصله زمانی",
        "خط زمانی",
        "نقطه زمانی",
        "برهه زمانی"
      ],
      "answer": 3,
      "explanation": "در پایگاه داده‌های زمانی (Temporal Databases)، برهه زمانی یا کرونون (Chronon) کوچک‌ترین واحد یا دانه زمانی قابل نمایش توسط سیستم است."
    },
    {
      "id": 48,
      "exam": 2,
      "qNum": 23,
      "page": 10,
      "topic": "advanced-olap-xml",
      "question": "کدام مورد از دلایل اصلی معرفی پایگاه داده NOSQL است؟",
      "options": [
        "استفاده از زبان SQL",
        "وجود مدل رابطه‌ای",
        "عدم پشتیبانی مدل رابطه‌ای از ابر داده‌ها",
        "دلیل قطعی شبکه پایگاه داده رابطه‌ای"
      ],
      "answer": 2,
      "explanation": "محدودیت پایگاه داده‌های رابطه‌ای در مدیریت و مقیاس‌پذیری حجم عظیم داده‌ها (Big Data) یکی از دلایل اصلی پیدایش پایگاه داده‌های NoSQL بوده است.",
      "note": "در صورت گزینه ۳ از عبارت «ابر داده‌ها» به‌معنای کلان‌داده‌ها (Big Data) استفاده شده است."
    },
    {
      "id": 49,
      "exam": 2,
      "qNum": 24,
      "page": 10,
      "topic": "advanced-olap-xml",
      "question": "کدام گزینه از قدیمی‌ترین و معروف‌ترین فنون داده‌کاوی است؟",
      "options": [
        "طبقه‌بندی",
        "پیش‌بینی",
        "خوشه‌بندی",
        "رگرسیون"
      ],
      "answer": 3,
      "explanation": "طبق کلید رسمی آزمون، رگرسیون (Regression) که ریشه آماری بسیار کهنی دارد به‌عنوان پاسخ انتخاب شده است.",
      "note": "کلید رسمی گزینه د (رگرسیون) است؛ طبقه‌بندی و خوشه‌بندی نیز از معروف‌ترین فنون کلاسیک داده‌کاوی هستند."
    },
    {
      "id": 50,
      "exam": 2,
      "qNum": 25,
      "page": 10,
      "topic": "advanced-olap-xml",
      "question": "عبارت زیر کدام گزینه را بهتر توصیف می‌کند؟\n«انبار داده به کاربران خدماتی در نقش تحلیل‌گر داده و تصمیم‌گیرنده ارائه می‌دهد و داده‌ها را در قالب‌های گوناگون سازمان‌دهی و ارائه می‌دهند.»",
      "options": [
        "متن‌کاوی",
        "وب‌کاوی",
        "سیستم‌های پردازش تحلیلی بر خط",
        "آنالیز وابستگی"
      ],
      "answer": 2,
      "explanation": "سیستم‌های پردازش تحلیلی برخط (OLAP) داده‌های انبار داده را در قالب‌های چندبعدی برای تحلیل‌گران و تصمیم‌گیرندگان سازمان‌دهی و ارائه می‌کنند."
    },
    {
      "id": 51,
      "exam": 3,
      "qNum": 1,
      "page": 12,
      "topic": "transactions-acid",
      "question": "کدام گزینه به رده‌بندی تراکنش‌ها بر اساس ترتیب خواندن و نوشتن اشاره دارد؟",
      "options": [
        "تراکنش‌های چندسطحی",
        "تراکنش‌های تودرتو",
        "تراکنش‌های زنجیره‌ای",
        "تراکنش‌های دومرحله‌ای"
      ],
      "answer": 3,
      "explanation": "تراکنش‌های دومرحله‌ای (Two-Step) بر اساس ترتیب خواندن و نوشتن تعریف می‌شوند؛ به این معنا که تمام عملیات‌های خواندن پیش از تمام عملیات‌های نوشتن انجام می‌شوند."
    },
    {
      "id": 52,
      "exam": 3,
      "qNum": 2,
      "page": 12,
      "topic": "transactions-acid",
      "question": "عبارت زیر بیانگر کدام‌یک از خصوصیات تراکنش‌ها در پایگاه داده است؟\n«تراکنش باید تغییرات را به‌گونه‌ای اعمال کند که پایگاه داده را از وضعیت صحیح به وضعیت صحیح دیگری ببرد.»",
      "options": [
        "تجزیه‌ناپذیری (Atomicity)",
        "سازگاری (Consistency)",
        "جدایی (Isolation)",
        "ماندگاری (Durability)"
      ],
      "answer": 1,
      "explanation": "ویژگی سازگاری (Consistency) در ACID تضمین می‌کند که هر تراکنش در صورت اجرای کامل و صحیح، پایگاه داده را از یک وضعیت سازگار به یک وضعیت سازگار دیگر منتقل می‌کند."
    },
    {
      "id": 53,
      "exam": 3,
      "qNum": 3,
      "page": 12,
      "topic": "concurrency-control",
      "question": "در مورد روش قفل‌گذاری دومرحله‌ای (Two Phase Locking)، کدام‌یک از گزینه‌های زیر صحیح است؟",
      "options": [
        "روش قفل‌گذاری دومرحله‌ای عدم بروز طرد تسلسلی (Cascade Abort) را تضمین می‌کند.",
        "روش قفل‌گذاری دومرحله‌ای مشکل نتیجه ازدست‌رفته (Lost Update) را از بین می‌برد.",
        "روش قفل‌گذاری دومرحله‌ای لزوماً توالی‌پذیری را تضمین نمی‌کند.",
        "در روش قفل‌گذاری دومرحله‌ای احتمال بروز بن‌بست وجود ندارد."
      ],
      "answer": 1,
      "explanation": "پروتکل قفل‌گذاری دومرحله‌ای (2PL) توالی‌پذیری تقابلی را تضمین می‌کند و مشکل نتیجه ازدست‌رفته (Lost Update) را از بین می‌برد، اما به تنهایی مانع بن‌بست یا طرد تسلسلی نمی‌شود."
    },
    {
      "id": 54,
      "exam": 3,
      "qNum": 4,
      "page": 12,
      "topic": "concurrency-control",
      "question": "عبارت زیر بیانگر کدام قفل است؟\n«تراکنش T قفل S را روی تاپل‌های منحصربه‌فردی از R می‌خواهد و عدم تغییر مقدار این تاپل‌ها در زمان پردازش برایش مهم است.»",
      "options": [
        "اشتراکی",
        "انحصاری",
        "اشتراکی دقیق",
        "انحصاری دقیق"
      ],
      "answer": 2,
      "explanation": "در قفل اشتراکی دقیق (Strict/Tuple-level Shared Lock)، تراکنش برای خواندن تاپل‌های مشخصی قفل S درخواست می‌کند تا در طول پردازش مقدار آن‌ها توسط سایر تراکنش‌ها تغییر نکند."
    },
    {
      "id": 55,
      "exam": 3,
      "qNum": 5,
      "page": 12,
      "topic": "recovery-storage",
      "question": "ترمیم در زیرسیستم مدیریت ترمیم با کدام واحدها به‌طور مستقیم در ارتباط است؟",
      "options": [
        "زمان‌بند اجرا",
        "مدیر فایل و زمان‌بند اجرا",
        "مدیر حافظه نهان",
        "مدیر حافظه نهان و زمان‌بند اجرا"
      ],
      "answer": 3,
      "explanation": "مدیر ترمیم برای مدیریت عملیات‌های خواندن، نوشتن، تثبیت و لغو تراکنش‌ها به‌طور مستقیم با زمان‌بند اجرا (Transaction Scheduler) و مدیر حافظه نهان (Cache/Buffer Manager) در ارتباط است."
    },
    {
      "id": 56,
      "exam": 3,
      "qNum": 6,
      "page": 12,
      "topic": "recovery-storage",
      "question": "زمانی که تمام صفحات به‌هنگام درآمده قبل از اینکه تراکنش به تثبیت برسد، روی دیسک منتقل شوند، از چه روشی استفاده شده است؟",
      "options": [
        "روش به‌هنگام‌سازی بلافاصله",
        "روش به‌هنگام‌سازی با تأخیر",
        "روش دزدی",
        "روش تخلیه اجباری"
      ],
      "answer": 2,
      "explanation": "در سیاست دزدی (Steal)، مدیر بافر اجازه دارد صفحات تغییریافته توسط یک تراکنش هنوز تثبیت‌نشده را پیش از commit روی دیسک بنویسد."
    },
    {
      "id": 57,
      "exam": 3,
      "qNum": 7,
      "page": 13,
      "topic": "security-integrity",
      "question": "کدام‌یک از موارد زیر، از روش‌های کنترل دسترسی در پایگاه داده رابطه‌ای محسوب می‌شود؟",
      "options": [
        "کنترل دسترسی اختیاری، کنترل دسترسی اجباری، کنترل دسترسی مبتنی بر رابطه",
        "کنترل دسترسی محتاطانه، کنترل دسترسی مبتنی بر رابطه، کنترل دسترسی مبتنی بر نقش",
        "کنترل دسترسی الزامی، کنترل دسترسی اجباری، کنترل دسترسی مبتنی بر رابطه",
        "کنترل دسترسی اختیاری، کنترل دسترسی اجباری، کنترل دسترسی مبتنی بر نقش"
      ],
      "answer": 3,
      "explanation": "سه مدل اصلی کنترل دسترسی در پایگاه‌های داده رابطه‌ای عبارت‌اند از: اختیاری (DAC)، اجباری (MAC) و مبتنی بر نقش (RBAC)."
    },
    {
      "id": 58,
      "exam": 3,
      "qNum": 8,
      "page": 13,
      "topic": "security-integrity",
      "question": "عبارت زیر کدام مدل روش دسترسی را بهتر توصیف می‌کند؟\n«این مدل بر پایه اعطا و پس گرفتن مجوز در استفاده از اشیا سیستم است. مجوزها به هر موضوع جداگانه اعطا می‌شود.»",
      "options": [
        "BRAC",
        "TRBA",
        "RBAC",
        "DAC"
      ],
      "answer": 3,
      "explanation": "کنترل دسترسی اختیاری (DAC - Discretionary Access Control) مبتنی بر اعطا (GRANT) و بازپس‌گیری (REVOKE) مجوزها روی اشیا برای هر کاربر یا موضوع به صورت جداگانه است."
    },
    {
      "id": 59,
      "exam": 3,
      "qNum": 9,
      "page": 13,
      "topic": "query-optimization",
      "question": "کدام‌یک از اطلاعات آماری مربوط به رابطه‌های پایگاه داده، در کاتالوگ سیستم نگهداری می‌شود؟",
      "options": [
        "کاردینالیتی، تعداد بلاک‌ها، عمق درخت شاخص",
        "کاردینالیتی، تعداد کل بلاک‌ها، فاکتور بلاک‌بندی",
        "کاردینالیتی، مقادیر متفاوت هر صفت، تعداد بلاک‌های پایین‌ترین سطح شاخص",
        "کاردینالیتی، فاکتور بلاک‌بندی، عمق درخت شاخص"
      ],
      "answer": 1,
      "explanation": "آمارهای سطح رابطه شامل تعداد تاپل‌ها (کاردینالیتی)، تعداد کل بلاک‌های رابطه و فاکتور بلاک‌بندی (Blocking Factor) است؛ مواردی مانند عمق درخت شاخص مربوط به شاخص‌ها هستند."
    },
    {
      "id": 60,
      "exam": 3,
      "qNum": 10,
      "page": 13,
      "topic": "query-optimization",
      "question": "از مراحل پردازش پرسش محسوب می‌شود؟\nI. تبدیل پرسش به یک فرم داخلی\nII. تبدیل به فرم کانونی\nIII. انتخاب رویه‌های سطح پایین کاندید\nIV. تولید نقشه‌های اجرای پرسش و انتخاب کم‌هزینه‌ترین طرح اجرا",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 3,
      "explanation": "تمامی چهار مرحله ذکرشده جزء مراحل استاندارد پردازش و بهینه‌سازی پرسش در سیستم مدیریت پایگاه داده هستند."
    },
    {
      "id": 61,
      "exam": 3,
      "qNum": 11,
      "page": 13,
      "topic": "distributed-db",
      "question": "دو دلیل اساسی در استفاده از پایگاه داده‌های توزیع‌شده عبارت‌اند از:",
      "options": [
        "افزایش انعطاف‌پذیری و قابلیت دسترسی",
        "افزایش قدرت محاسباتی و مدیریت غیرمتمرکز",
        "افزایش اشتراک‌گذاری منابع و امنیت",
        "افزایش انعطاف‌پذیری و امنیت"
      ],
      "answer": 1,
      "explanation": "در منابع مرجع این آزمون، افزایش قدرت محاسباتی و مدیریت غیرمتمرکز به‌عنوان دو دلیل اصلی استفاده از پایگاه داده‌های توزیع‌شده معرفی شده‌اند."
    },
    {
      "id": 62,
      "exam": 3,
      "qNum": 12,
      "page": 14,
      "topic": "distributed-db",
      "question": "کدام مورد از مزایای دستگاه‌های مدیریت پایگاه داده توزیع‌شده است؟",
      "options": [
        "رشد پیمانه‌ای – استقلال پردازنده – کاهش پیچیدگی",
        "افزایش قابلیت اطمینان – رشد پیمانه‌ای – فقدان استانداردها",
        "افزایش قابلیت اطمینان – استقلال پردازنده – طراحی ساده",
        "افزایش قابلیت اطمینان – رشد پیمانه‌ای – استقلال پردازنده"
      ],
      "answer": 3,
      "explanation": "افزایش قابلیت اطمینان، رشد پیمانه‌ای (مقیاس‌پذیری) و استقلال پردازنده‌ها از مزایای DDBMS هستند؛ در حالی که پیچیدگی طراحی و فقدان استاندارد از معایب آن محسوب می‌شوند."
    },
    {
      "id": 63,
      "exam": 3,
      "qNum": 13,
      "page": 14,
      "topic": "architecture-models",
      "question": "کدام گزینه عبارت زیر را بهتر بیان می‌کند؟\n«در طراحی کلاس‌ها باید از قرار دادن مفاهیم نامربوط در قالب یک کلاس صرف‌نظر کرد.»",
      "options": [
        "همبستگی",
        "پیوستگی",
        "کامل بودن",
        "کفایت و بی‌پیرایگی"
      ],
      "answer": 1,
      "explanation": "پیوستگی یا انسجام (Cohesion) بیانگر آن است که هر کلاس باید تنها بر یک مفهوم مشخص و مرتبط تمرکز کند و از تجمیع مفاهیم نامربوط در آن پرهیز شود."
    },
    {
      "id": 64,
      "exam": 3,
      "qNum": 14,
      "page": 14,
      "topic": "architecture-models",
      "question": "از مهم‌ترین دلایل موفقیت مدل شیءگرا می‌توان به ... اشاره کرد که راه‌حلی مناسب برای برخورد با چالش‌های نگهداری سیستم محسوب می‌شود؟",
      "options": [
        "وراثت",
        "پنهان‌سازی",
        "کلاس",
        "چند ریخت"
      ],
      "answer": 1,
      "explanation": "پنهان‌سازی اطلاعات (Information Hiding / Encapsulation) جزئیات پیاده‌سازی داخلی را مخفی کرده و تغییر آن‌ها را بدون اثرگذاری بر سایر بخش‌ها ممکن می‌سازد که نگهداری سیستم را ساده‌تر می‌کند."
    },
    {
      "id": 65,
      "exam": 3,
      "qNum": 15,
      "page": 14,
      "topic": "architecture-models",
      "question": "در ارتباط بین مدل رابطه‌ای و مدل شیءگرا کدام تساوی درست است؟",
      "options": [
        "دامنه = کلاس شیء",
        "متغیر رابطه‌ای = کلاس شیء",
        "شیء = موجودیت",
        "رده = صفت."
      ],
      "answer": 0,
      "explanation": "در دیدگاه تطبیق مدل رابطه‌ای و شیءگرا (مانند دیدگاه Date)، دامنه (Domain) در مدل رابطه‌ای معادل کلاس شیء (نوع داده تعریف‌شده) در مدل شیءگرا در نظر گرفته می‌شود."
    },
    {
      "id": 66,
      "exam": 3,
      "qNum": 16,
      "page": 14,
      "topic": "architecture-models",
      "question": "در یک پرسش درون سیستم شیء–رابطه‌ای، چه ارجاعاتی می‌تواند توسط کاربر وجود داشته باشد؟",
      "options": [
        "تنها ارجاعاتی به یک نوع داده تعریف‌شده",
        "تنها فراخوانی‌هایی به یک عملگر تعریف‌شده",
        "ارجاعاتی به یک نوع داده تعریف‌شده یا فراخوانی‌هایی به یک عملگر تعریف‌شده (هر دو)",
        "هیچ‌گونه فراخوانی نمی‌تواند از طرف کاربر درون این سیستم‌ها به‌کار گرفته شود."
      ],
      "answer": 2,
      "explanation": "سیستم‌های شیء–رابطه‌ای (ORDBMS) به کاربر اجازه می‌دهند در پرسش‌های خود هم به انواع داده تعریف‌شده توسط کاربر (UDT) ارجاع دهد و هم عملگرها و توابع تعریف‌شده را فراخوانی کند."
    },
    {
      "id": 67,
      "exam": 3,
      "qNum": 17,
      "page": 14,
      "topic": "architecture-models",
      "question": "عبارت زیر بیانگر کدام‌یک از مفاهیم پایه منطق است؟\n«در رابطه با گزاره‌های منطقی است که در آن عبارات می‌توانند مقدار درستی (TRUE یا FALSE) بگیرند.»",
      "options": [
        "حساب محمول",
        "حساب گزاره‌ای",
        "قوانین توزیعی",
        "قوانین دمورگان"
      ],
      "answer": 1,
      "explanation": "حساب گزاره‌ای (Propositional Calculus) با گزاره‌های ساده‌ای سروکار دارد که هر یک تنها یکی از دو ارزش درستی TRUE یا FALSE را می‌گیرند."
    },
    {
      "id": 68,
      "exam": 3,
      "qNum": 18,
      "page": 15,
      "topic": "architecture-models",
      "question": "کدام گزینه تفاوت عمده بین حساب گزاره‌ای و حساب محمول را بیان می‌کند؟",
      "options": [
        "حساب گزاره‌ای اجازه می‌دهد فرمول‌ها شامل متغیرها و سورها باشند.",
        "حساب محمول اجازه می‌دهد فرمول‌ها شامل متغیرها و سورها باشند.",
        "حساب گزاره‌ای اجازه می‌دهد فرمول‌ها شامل سورها باشند.",
        "حساب محمول اجازه می‌دهد فرمول‌ها شامل سورها باشند."
      ],
      "answer": 1,
      "explanation": "حساب محمول (Predicate Calculus) بر خلاف حساب گزاره‌ای از متغیرها، محمول‌ها و سورهای عمومی و وجودی (∀ و ∃) در فرمول‌ها پشتیبانی می‌کند."
    },
    {
      "id": 69,
      "exam": 3,
      "qNum": 19,
      "page": 15,
      "topic": "architecture-models",
      "question": "در کدام پایگاه داده، از زبان توصیفی و مبتنی بر منطق استفاده می‌شود؟",
      "options": [
        "Distributed Database",
        "Deductive Database",
        "Temporal Database",
        "Object Database"
      ],
      "answer": 1,
      "explanation": "پایگاه داده استنتاجی (Deductive Database) از زبان‌های توصیفی و مبتنی بر منطق (مانند Datalog) برای تعریف قواعد و استنتاج اطلاعات جدید استفاده می‌کند."
    },
    {
      "id": 70,
      "exam": 3,
      "qNum": 20,
      "page": 15,
      "topic": "advanced-olap-xml",
      "question": "استفاده از پایگاه‌های داده مبتنی بر XML در چه مواردی مناسب است؟",
      "options": [
        "زمانی که به پشتیبانی از کاربران زیاد نیاز است.",
        "زمانی که حجم داده بالاست.",
        "زمانی که کارایی تضمین‌شده سیستم برای ما اهمیت دارد.",
        "زمانی که از آن به‌عنوان فایل حاوی پیکربندی‌های برنامه استفاده می‌شود."
      ],
      "answer": 3,
      "explanation": "داده‌های مبتنی بر XML برای اسناد نیمه‌ساخت‌یافته و فایل‌های پیکربندی برنامه مناسب‌اند، نه برای بارهای کاری بسیار حجیم یا نیاز به کارایی تضمین‌شده و کاربران بسیار زیاد."
    },
    {
      "id": 71,
      "exam": 3,
      "qNum": 21,
      "page": 15,
      "topic": "advanced-olap-xml",
      "question": "کدام‌یک از گزینه‌های زیر در مورد خصوصیات HTML و XML درست است؟",
      "options": [
        "زبان XML جایگزین مناسبی برای زبان HTML است.",
        "زبان HTML برخلاف XML می‌تواند به‌عنوان فرا زبان در نظر گرفته شود.",
        "زبان HTML برای نمایش اطلاعات و زبان XML برای شرح و حمل‌ونقل اطلاعات به‌کار می‌رود.",
        "زبان XML زبانی منفرد و تگ‌های آن از پیش تعریف‌شده درحالی‌که تگ‌های زبان HTML به‌وسیله کاربر تعریف می‌شوند."
      ],
      "answer": 2,
      "explanation": "HTML بر نمایش و قالب‌بندی اطلاعات متمرکز است، در حالی که XML یک فرازبان برای توصیف ساختار و انتقال داده‌ها با تگ‌های تعریف‌شده توسط کاربر است."
    },
    {
      "id": 72,
      "exam": 3,
      "qNum": 22,
      "page": 15,
      "topic": "distributed-db",
      "question": "متن زیر، توصیف کدام‌یک از سرویس‌های پایگاه داده گرید است؟\n«سرویس باید قادر باشد که با استفاده از مکانیسم‌های انتقال داده و بهینه‌سازی آن‌ها حجم بسیار زیاد داده را در سرتاسر گرید منتقل کند.»",
      "options": [
        "Notification",
        "Scheduling",
        "Bulk loadikg",
        "Data set"
      ],
      "answer": 2,
      "explanation": "سرویس بارگذاری انبوه (Bulk loading) وظیفه انتقال حجم بسیار زیادی از داده‌ها در سراسر گرید با استفاده از مکانیسم‌های بهینه‌سازی انتقال داده را بر عهده دارد.",
      "note": "در صورت اصلی تصویر، گزینه ۳ به صورت «Bulk loadikg» تایپ شده است که املای صحیح آن «Bulk loading» است."
    },
    {
      "id": 73,
      "exam": 3,
      "qNum": 23,
      "page": 15,
      "topic": "distributed-db",
      "question": "کدام مورد از دلایل استفاده از پایگاه داده ابری است؟",
      "options": [
        "کاهش هزینه",
        "کاهش کارایی",
        "انعطاف‌ناپذیری",
        "مقیاس‌ناپذیری"
      ],
      "answer": 0,
      "explanation": "کاهش هزینه‌های زیرساخت و نگهداری از دلایل اصلی استفاده از پایگاه داده ابری است؛ گزینه‌های دیگر (کاهش کارایی، انعطاف‌ناپذیری و مقیاس‌ناپذیری) نادرست‌اند."
    },
    {
      "id": 74,
      "exam": 3,
      "qNum": 24,
      "page": 16,
      "topic": "advanced-olap-xml",
      "question": "کدام مورد از وظایف داده‌کاوی محسوب می‌شوند؟",
      "options": [
        "رگرسیون، طبقه‌بندی، خوشه‌بندی",
        "تشخیص انحرافات، آنالیز وابستگی‌ها، طبقه‌بندی، خوشه‌بندی، رگرسیون، پیش‌بینی",
        "خوشه‌بندی، رگرسیون، آنالیز وابستگی",
        "خوشه‌بندی، طبقه‌بندی، رگرسیون، آنالیز وابستگی"
      ],
      "answer": 1,
      "explanation": "گزینه دوم کامل‌ترین مجموعه از وظایف اصلی داده‌کاوی (تشخیص ناهنجاری، آنالیز وابستگی، طبقه‌بندی، خوشه‌بندی، رگرسیون و پیش‌بینی) را در بر می‌گیرد."
    },
    {
      "id": 75,
      "exam": 3,
      "qNum": 25,
      "page": 16,
      "topic": "advanced-olap-xml",
      "question": "توصیف زیر کدام الگوریتم داده‌کاوی را بهتر توصیف می‌کند؟\n«این الگوریتم بیشترین استفاده در عمل تقسیم‌بندی خوشه‌ها را دارد.»",
      "options": [
        "Adaboost",
        "K-Means",
        "Svm",
        "Knn"
      ],
      "answer": 1,
      "explanation": "الگوریتم K-Means یکی از رایج‌ترین الگوریتم‌های خوشه‌بندی (Clustering) است؛ سایر گزینه‌ها عمدتاً برای طبقه‌بندی (Classification) استفاده می‌شوند."
    },
    {
      "id": 76,
      "exam": 4,
      "qNum": 1,
      "page": 18,
      "topic": "transactions-acid",
      "question": "عبارت زیر مربوط به کدام نوع رده‌بندی تراکنش‌ها بر اساس تعداد سطوح است؟\n«تا زمانی که حلقه‌های یک زنجیره با موفقیت اجرا نشود سیستم به حالت سازگاری نخواهد رسید.»",
      "options": [
        "تراکنش توزیع‌شده",
        "تراکنش‌های تودرتو",
        "تراکنش‌های چندسطحی",
        "تراکنش زنجیره‌ای"
      ],
      "answer": 3,
      "explanation": "در تراکنش‌های زنجیره‌ای (Chained Transactions)، عملیات‌ها به صورت حلقه‌های متوالی اجرا می‌شوند و سیستم تا اجرای موفق کل حلقه‌های زنجیره به حالت سازگاری کامل نمی‌رسد."
    },
    {
      "id": 77,
      "exam": 4,
      "qNum": 2,
      "page": 18,
      "topic": "transactions-acid",
      "question": "با اجرای دستور commit کدام‌یک از گزینه‌های زیر اتفاق می‌افتد؟",
      "options": [
        "اجرای یک واحد کار با موفقیت کامل شده و پایگاه داده دوباره در یک وضعیت درست قرار می‌گیرد.",
        "تمام اثرات یک تراکنش باید حذف شود.",
        "سیستم پایگاه داده باید به حالت قبل از شروع تراکنش برگردد.",
        "این فرمان، اجرای ناموفق تراکنش است."
      ],
      "answer": 0,
      "explanation": "دستور commit نشان‌دهنده پایان موفق یک تراکنش و دائمی شدن تغییرات آن در پایگاه داده در یک وضعیت سازگار است."
    },
    {
      "id": 78,
      "exam": 4,
      "qNum": 3,
      "page": 18,
      "topic": "transactions-acid",
      "question": "اگر تراکنش بدون آنکه داده‌ای را بخواند آن را بنویسد به آن چه گفته می‌شود؟",
      "options": [
        "تراکنش کور",
        "تراکنش پنهان",
        "تراکنش تودرتو",
        "تراکنش نامعتبر"
      ],
      "answer": 0,
      "explanation": "نوشتن کور (Blind Write) یا تراکنش کور زمانی رخ می‌دهد که تراکنش روی یک قلم داده عملیات نوشتن انجام دهد بدون اینکه قبلاً مقدار آن را خوانده باشد."
    },
    {
      "id": 79,
      "exam": 4,
      "qNum": 4,
      "page": 18,
      "topic": "concurrency-control",
      "question": "عبارت زیر کدام قفل را بهتر بیان می‌کند؟\n«تراکنش T قفل S را روی تاپل‌های منحصربه‌فردی از R می‌خواهد و عدم تغییر مقدار این تاپل‌ها در زمان پردازش برایش مهم است.»",
      "options": [
        "اشتراکی",
        "انحصاری",
        "اشتراکی دقیق",
        "انحصاری دقیق"
      ],
      "answer": 2,
      "explanation": "در قفل اشتراکی دقیق، تراکنش قفل S را روی تاپل‌های خاصی درخواست می‌کند تا از تغییر آن‌ها توسط تراکنش‌های دیگر در زمان پردازش جلوگیری شود."
    },
    {
      "id": 80,
      "exam": 4,
      "qNum": 5,
      "page": 18,
      "topic": "concurrency-control",
      "question": "یکی از مهم‌ترین مشکل تکنیک قفل‌گذاری بن‌بست است. کشف بن‌بست مستلزم چه چیزی است؟",
      "options": [
        "پیدا کردن زمان خارج کردن تراکنش از محدوده قفل است.",
        "این است که اطمینان یابیم گرسنگی رخ نمی‌دهد.",
        "کشف چرخ در گراف انتظار است.",
        "یک الگوی تشخیص و ترمیم داشته باشیم."
      ],
      "answer": 2,
      "explanation": "رایج‌ترین روش کشف بن‌بست در پایگاه داده، ساخت گراف انتظار (Wait-for Graph) و جستجو برای یافتن چرخه (دور) در آن است."
    },
    {
      "id": 81,
      "exam": 4,
      "qNum": 6,
      "page": 18,
      "topic": "recovery-storage",
      "question": "مدیر ترمیم در زیرسیستم مدیریت ترمیم، با کدام واحدها به‌صورت مستقیم در ارتباط است؟",
      "options": [
        "زمان‌بند اجرا",
        "مدیر فایل – زمان‌بند اجرا",
        "مدیر حافظه نهان",
        "مدیر حافظه نهان – زمان‌بند اجرا"
      ],
      "answer": 3,
      "explanation": "مدیر ترمیم برای هماهنگی اجرای تراکنش‌ها و انتقال صفحات بین حافظه نهان و دیسک مستقیماً با مدیر حافظه نهان و زمان‌بند اجرا تعامل دارد."
    },
    {
      "id": 82,
      "exam": 4,
      "qNum": 7,
      "page": 19,
      "topic": "recovery-storage",
      "question": "به‌هنگام‌سازی با تأخیر چیست؟",
      "options": [
        "یکی از روش‌های تخلیه بافر نهان که با کمک REDO عمل می‌کند.",
        "یکی از روش‌های تخلیه بافر نهان که با کمک UNDO عمل می‌کند.",
        "یکی از روش‌های تخلیه بافر نهان که با کمک UNDO و سپس REDO عمل می‌کند.",
        "یکی از روش‌های تخلیه بافر نهان که با کمک REDO و سپس UNDO عمل می‌کند."
      ],
      "answer": 0,
      "explanation": "در روش به‌هنگام‌سازی با تأخیر (Deferred Update / NO-UNDO, REDO)، تغییرات تا پیش از تثبیت تراکنش روی دیسک نوشته نمی‌شوند، بنابراین در ترمیم تنها به REDO نیاز است."
    },
    {
      "id": 83,
      "exam": 4,
      "qNum": 8,
      "page": 19,
      "topic": "security-integrity",
      "question": "ترتیب طبقه‌بندی سطوح محرمانگی به چه صورت است؟",
      "options": [
        "رده‌بندی نشده، سری، محرمانه، خیلی محرمانه",
        "خیلی سری، سری، محرمانه، رده‌بندی نشده",
        "رده‌بندی نشده، خیلی سری، سری، محرمانه",
        "محرمانه، خیلی سری، سری، رده‌بندی نشده"
      ],
      "answer": 1,
      "explanation": "ترتیب استاندارد سطوح محرمانگی از بالاترین به پایین‌ترین عبارت است از: خیلی سری (Top Secret) > سری (Secret) > محرمانه (Confidential) > رده‌بندی نشده (Unclassified)."
    },
    {
      "id": 84,
      "exam": 4,
      "qNum": 9,
      "page": 19,
      "topic": "security-integrity",
      "question": "روش کنترل دسترسی اجباری کدام گزینه است؟",
      "options": [
        "RBAC",
        "DAC",
        "MAC",
        "MAX"
      ],
      "answer": 2,
      "explanation": "MAC مخفف Mandatory Access Control یا کنترل دسترسی اجباری است که در آن دسترسی بر اساس برچسب‌های امنیتی و سطوح محرمانگی اعمال می‌شود."
    },
    {
      "id": 85,
      "exam": 4,
      "qNum": 10,
      "page": 19,
      "topic": "distributed-db",
      "question": "هزینه ارسال داده‌ها در شبکه از موارد بهینه‌سازی کدام نوع پایگاه داده است؟",
      "options": [
        "سیستم‌های غیرمتمرکز",
        "سیستم‌های متمرکز",
        "سیستم‌های رابطه‌ای موازی",
        "سیستم‌های حسگر"
      ],
      "answer": 0,
      "explanation": "در پایگاه داده‌های غیرمتمرکز (توزیع‌شده)، داده‌ها در گره‌های مختلف شبکه قرار دارند و کاهش هزینه ارسال داده در شبکه یکی از اهداف کلیدی بهینه‌سازی پرسش است."
    },
    {
      "id": 86,
      "exam": 4,
      "qNum": 11,
      "page": 19,
      "topic": "query-optimization",
      "question": "توصیف زیر کدام‌یک از الگوریتم‌های پیاده‌سازی پیوند را بهتر توصیف می‌کند؟\n«ساده‌ترین الگوریتم برای پیاده‌سازی پیوند، از یک زوج حلقه for تودرتو استفاده می‌کند به‌این صورت که حلقه بیرونی، تاپل‌های رابطه R1 (رابطه بیرونی) و حلقه درونی، تاپل‌های رابطه R2 (رابطه درونی) را پیمایش می‌کند.»",
      "options": [
        "Nested loop join",
        "Block nested loop join",
        "Sort-merge join",
        "Hash join"
      ],
      "answer": 1,
      "explanation": "کلید رسمی آزمون گزینه ۲ (Block nested loop join) را اعلام کرده است، اگرچه متن سؤال پیمایش «تاپل‌های» R1 و R2 را توصیف می‌کند که از نظر علمی تعریف دقیق Nested loop join (گزینه ۱) است.",
      "note": "مغایرت احتمالی کلید: پاسخنامه رسمی گزینه «ب» (Block nested loop join) را ثبت کرده، در حالی که توصیف تاپل‌به‌تاپل در متن سؤال مربوط به Nested loop join (گزینه «الف») است."
    },
    {
      "id": 87,
      "exam": 4,
      "qNum": 12,
      "page": 19,
      "topic": "distributed-db",
      "question": "دو دلیل اساسی در استفاده از پایگاه داده‌های توزیع‌شده عبارت‌اند از:",
      "options": [
        "افزایش انعطاف‌پذیری و قابلیت دسترسی",
        "افزایش قدرت محاسباتی و مدیریت غیرمتمرکز",
        "افزایش اشتراک‌گذاری منابع و امنیت",
        "افزایش انعطاف‌پذیری و امنیت"
      ],
      "answer": 1,
      "explanation": "در این مجموعه آزمون، افزایش قدرت محاسباتی و مدیریت غیرمتمرکز به‌عنوان دو دلیل اساسی استفاده از پایگاه داده‌های توزیع‌شده در نظر گرفته شده‌اند."
    },
    {
      "id": 88,
      "exam": 4,
      "qNum": 13,
      "page": 20,
      "topic": "distributed-db",
      "question": "کدام گزینه در مورد پایگاه داده نسخه‌سازی‌شده درست است؟",
      "options": [
        "تمام پاره‌ها یا جداول در پایگاه داده مرکزی ذخیره می‌شوند.",
        "تمام یا بخشی از جدول‌ها یا پاره‌ها نسخه‌برداری‌شده و نسخه‌ها در سایت‌های مختلف است.",
        "در پایگاه داده توزیع‌شده به دلیل حفظ امنیت نسخه‌برداری امکان ندارد.",
        "تمام نسخه‌ها باید به‌صورت همگام باشند."
      ],
      "answer": 1,
      "explanation": "در پایگاه داده تکرارشده (Replicated / نسخه‌سازی‌شده)، یک یا چند کپی از کل یا بخشی از جداول و پاره‌ها در سایت‌های مختلف ذخیره می‌شود تا دسترس‌پذیری و کارایی افزایش یابد."
    },
    {
      "id": 89,
      "exam": 4,
      "qNum": 14,
      "page": 20,
      "topic": "architecture-models",
      "question": "کدام گزینه معیارهای سنجش کیفیت کلاس را نشان می‌دهد؟",
      "options": [
        "همبستگی – پیوستگی – کامل بودن",
        "همبستگی – پیوستگی – کفایت و بی‌پیرایگی",
        "کامل بودن – کفایت و بی‌پیرایگی",
        "همبستگی – پیوستگی – کامل بودن – کفایت و بی‌پیرایگی"
      ],
      "answer": 3,
      "explanation": "معیارهای چهارگانه سنجش کیفیت طراحی کلاس عبارت‌اند از: همبستگی (Coupling)، پیوستگی (Cohesion)، کامل بودن (Completeness) و کفایت و بی‌پیرایگی (Sufficiency and Primitiveness)."
    },
    {
      "id": 90,
      "exam": 4,
      "qNum": 15,
      "page": 20,
      "topic": "architecture-models",
      "question": "کدام مورد از مهم‌ترین دلایل موفقیت مدل شیءگرا جهت ارائه راه‌حلی مناسب برای برخورد با چالش‌های نگهداری سیستم محسوب می‌شود؟",
      "options": [
        "وراثت",
        "پنهان‌سازی",
        "کلاس",
        "چندریختی"
      ],
      "answer": 1,
      "explanation": "پنهان‌سازی (Encapsulation / Information Hiding) با محدود کردن دسترسی مستقیم به جزئیات داخلی کلاس‌ها، نگهداری و تغییر سیستم را بسیار ساده‌تر می‌کند."
    },
    {
      "id": 91,
      "exam": 4,
      "qNum": 16,
      "page": 20,
      "topic": "architecture-models",
      "question": "در ارتباط بین مدل رابطه‌ای و مدل شیءگرا کدام تساوی درست است؟",
      "options": [
        "دامنه = کلاس شیء",
        "متغیر رابطه‌ای = کلاس شیء",
        "شیء = موجودیت",
        "رده = صفت"
      ],
      "answer": 0,
      "explanation": "در تطبیق مدل رابطه‌ای و مدل شیءگرا، دامنه (Domain) در مدل رابطه‌ای معادل کلاس شیء (نوع داده) در مدل شیءگرا است."
    },
    {
      "id": 92,
      "exam": 4,
      "qNum": 17,
      "page": 20,
      "topic": "architecture-models",
      "question": "ماتریس STONEBREAKER چیست؟",
      "options": [
        "روشی برای رده‌بندی سیستم‌های مدیریت پایگاه داده ارائه می‌دهد.",
        "روشی برای رده‌بندی سیستم‌های شیء–رابطه‌ای ارائه می‌دهد.",
        "روشی برای رده‌بندی سیستم‌های رابطه‌ای ارائه می‌دهد.",
        "روشی برای رده‌بندی سیستم‌های شیء ارائه می‌دهد."
      ],
      "answer": 0,
      "explanation": "ماتریس Stonebraker چهارچوبی ۲×۲ بر اساس پیچیدگی داده و وجود قابلیت پرسش‌گری برای رده‌بندی سیستم‌های مدیریت پایگاه داده (فایل‌سیستم، RDBMS، OODBMS و ORDBMS) است.",
      "note": "در متن اصلی نام Stonebraker به‌صورت STONEBREAKER تایپ شده است."
    },
    {
      "id": 93,
      "exam": 4,
      "qNum": 18,
      "page": 21,
      "topic": "architecture-models",
      "question": "کدام گزینه تفاوت عمده بین حساب گزاره‌ای و حساب محمول را بیان می‌کند؟",
      "options": [
        "حساب گزاره‌ای اجازه می‌دهد فرمول‌ها شامل متغیرها و سورها باشند.",
        "حساب محمول اجازه می‌دهد فرمول‌ها شامل متغیرها و سورها باشند.",
        "حساب گزاره‌ای اجازه می‌دهد فرمول‌ها شامل سورها باشند.",
        "حساب محمول اجازه می‌دهد فرمول‌ها شامل سورها باشند."
      ],
      "answer": 1,
      "explanation": "برخلاف حساب گزاره‌ای، حساب محمول (Predicate Calculus) استفاده از متغیرها و سورهای منطقی (عمومی و وجودی) را در فرمول‌ها مجاز می‌داند."
    },
    {
      "id": 94,
      "exam": 4,
      "qNum": 19,
      "page": 21,
      "topic": "architecture-models",
      "question": "در کدام مدل پایگاه داده، تکنولوژی میان پایگاه داده، برنامه‌نویسی منطقی و سیستم‌های خبره را داریم؟",
      "options": [
        "Deductive Database",
        "Temporal Database",
        "Distributed Database",
        "Object Database"
      ],
      "answer": 0,
      "explanation": "پایگاه داده استنتاجی (Deductive Database) فناوری‌ای است که پایگاه داده را با برنامه‌نویسی منطقی و سیستم‌های خبره پیوند می‌دهد."
    },
    {
      "id": 95,
      "exam": 4,
      "qNum": 20,
      "page": 21,
      "topic": "advanced-olap-xml",
      "question": "کدام زبان مبنای زبان‌های فرامتنی کنونی است؟",
      "options": [
        "SGML",
        "HTML",
        "XML",
        "SQL"
      ],
      "answer": 0,
      "explanation": "SGML (Standard Generalized Markup Language) زبان مادر و مبنای استانداردهای نشانه‌گذاری مانند HTML و XML است."
    },
    {
      "id": 96,
      "exam": 4,
      "qNum": 21,
      "page": 21,
      "topic": "advanced-olap-xml",
      "question": "کدام‌یک از گزینه‌های زیر در مورد خصوصیات HTML و XML درست است؟",
      "options": [
        "زبان XML جایگزین مناسبی برای زبان HTML است.",
        "زبان HTML برخلاف XML می‌تواند به‌عنوان فرا زبان در نظر گرفته شود.",
        "زبان HTML برای نمایش اطلاعات و زبان XML برای شرح و حمل‌ونقل اطلاعات به‌کار می‌رود.",
        "زبان XML زبانی منفرد و تگ‌های آن از پیش تعریف‌شده درحالی‌که تگ‌های زبان HTML به‌وسیله کاربر تعریف می‌شوند."
      ],
      "answer": 2,
      "explanation": "HTML برای نمایش داده‌ها در مرورگر استفاده می‌شود و XML برای توصیف ساختار داده‌ها و تبادل آن‌ها میان سیستم‌ها کاربرد دارد."
    },
    {
      "id": 97,
      "exam": 4,
      "qNum": 22,
      "page": 21,
      "topic": "distributed-db",
      "question": "عبارت زیر، توصیف کدام‌یک از سرویس‌های پایگاه داده گرید است؟\n«سرویس باید قادر باشد که با استفاده از مکانیسم‌های انتقال داده و بهینه‌سازی آن‌ها حجم بسیار زیاد داده را در سرتاسر گرید منتقل کند.»",
      "options": [
        "Notification",
        "Scheduling",
        "Bulk loadikg",
        "Data set"
      ],
      "answer": 2,
      "explanation": "سرویس Bulk loading انتقال حجم زیادی از داده در سرتاسر گرید را با کمک بهینه‌سازی انتقال داده انجام می‌دهد.",
      "note": "در صورت اصلی تصویر، گزینه ۳ به صورت «Bulk loadikg» تایپ شده است که املای صحیح آن «Bulk loading» است."
    },
    {
      "id": 98,
      "exam": 4,
      "qNum": 23,
      "page": 21,
      "topic": "architecture-models",
      "question": "تفاوت پایگاه داده‌های شبکه حسگر با سایر پایگاه داده‌ها در سطح منطقی چیست؟",
      "options": [
        "پرسش‌های گسسته و طولانی",
        "بازه زمانی جدید و قدیم با زبان پرسش اضافه می‌شود",
        "پرسش‌های پیوسته و طولانی",
        "نرخ نمونه‌گیری داده‌ها مهم نیست"
      ],
      "answer": 2,
      "explanation": "در پایگاه داده‌های شبکه حسگر، داده‌ها به‌صورت جریانی تولید می‌شوند و پرسش‌ها در سطح منطقی عمدتاً پیوسته و طولانی‌مدت (Continuous & Long-running queries) هستند."
    },
    {
      "id": 99,
      "exam": 4,
      "qNum": 24,
      "page": 22,
      "topic": "advanced-olap-xml",
      "question": "کدام گزینه ترتیب مراحل وب‌کاوی را بهتر نشان می‌دهد؟",
      "options": [
        "پیدا کردن منبع انتخاب اطلاعات و پیش‌پردازش – تحلیل – تعمیم",
        "پیدا کردن منبع، انتخاب اطلاعات و پیش‌پردازش – تعمیم – تحلیل",
        "پیدا کردن منبع انتخاب اطلاعات – پیش‌پردازش – تحلیل",
        "انتخاب اطلاعات – پیدا کردن منبع – تعمیم – تحلیل"
      ],
      "answer": 1,
      "explanation": "بر اساس این منبع، مراحل وب‌کاوی به ترتیب عبارت‌اند از: یافتن منبع، انتخاب اطلاعات و پیش‌پردازش، تعمیم (Generalization) و در نهایت تحلیل (Analysis)."
    },
    {
      "id": 100,
      "exam": 4,
      "qNum": 25,
      "page": 22,
      "topic": "advanced-olap-xml",
      "question": "توصیف زیر بیانگر کدام‌یک از الگوریتم‌های داده‌کاوی است؟\n«در زمینه‌هایی چون میانگین داده، ماشین یادگیری و شناسایی بسیار کاربرد دارد.»",
      "options": [
        "الگوریتم SVM",
        "الگوریتم KNN",
        "الگوریتم EM",
        "الگوریتم K-MEANS"
      ],
      "answer": 2,
      "explanation": "الگوریتم امیدریاضی–بیشینه‌سازی (EM - Expectation-Maximization) یک الگوریتم آماری پرکاربرد در یادگیری ماشین، تخمین پارامترها و بازشناسی الگو است."
    },
    {
      "id": 101,
      "exam": 5,
      "qNum": 1,
      "page": 24,
      "topic": "transactions-acid",
      "question": "کدام‌یک از موارد زیر از خواص تراکنش‌ها (ACID) محسوب می‌شود؟\nI. اتمیک\nII. صحت\nIII. جداسازی\nIV. همروندی",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 0,
      "explanation": "خواص ACID شامل اتمیک بودن (Atomicity)، سازگاری/صحت (Consistency)، جداسازی (Isolation) و پایداری (Durability) است. همروندی (Concurrency) جزء این چهار خاصیت نیست."
    },
    {
      "id": 102,
      "exam": 5,
      "qNum": 2,
      "page": 24,
      "topic": "recovery-storage",
      "question": "فایل ثبت در واحد ترمیم پایگاه داده چیست؟",
      "options": [
        "در این فایل داده‌های پایگاه ثبت می‌شود.",
        "در این فایل هم داده‌ها و هم چگونگی اجرای هر تراکنش، ثبت می‌گردد.",
        "در این فایل هم چگونگی اجرای هر تراکنش و هم عملیاتی که روی یک فقره داده انجام می‌شود، ثبت می‌گردد.",
        "فایل ثبت در واحد ترمیم وجود ندارد."
      ],
      "answer": 2,
      "explanation": "فایل ثبت (Log) تاریخچه چگونگی اجرای تراکنش‌ها (شروع، تأیید، ابطال) و تغییرات و عملیات انجام‌شده روی هر فقره داده را ثبت می‌کند تا در زمان خرابی امکان ترمیم وجود داشته باشد."
    },
    {
      "id": 103,
      "exam": 5,
      "qNum": 3,
      "page": 24,
      "topic": "recovery-storage",
      "question": "کدام‌یک از موارد زیر از مراحل طرح ARIES محسوب می‌شود؟",
      "options": [
        "Analysis, Redo, Undo",
        "Analysis, Rollback, Undo",
        "Analysis, Rollback, Commit",
        "Analysis, Rollback"
      ],
      "answer": 0,
      "explanation": "الگوریتم ترمیم ARIES پس از خرابی در سه مرحله اجرا می‌شود: تحلیل (Analysis)، انجام مجدد (Redo) برای بازگرداندن تاریخچه و خنثی‌سازی (Undo) تراکنش‌های ناتمام."
    },
    {
      "id": 104,
      "exam": 5,
      "qNum": 4,
      "page": 24,
      "topic": "concurrency-control",
      "question": "هم‌زمانی در بانک اطلاعاتی منجر به کدام‌یک از مشکلات زیر می‌شود؟\nI. بازیابی نابهنگام.\nII. مسئله انتشار بهنگام‌سازی‌ها.\nIII. تغییرات مفقودشده.\nIV. وابستگی تثبیت‌نشده.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 2,
      "explanation": "سه مشکل کلاسیک هم‌زمانی عبارت‌اند از تغییرات مفقودشده (Lost Update)، وابستگی تثبیت‌نشده (Uncommitted Dependency) و تحلیل/بازیابی ناسازگار یا نابهنگام (Inconsistent Analysis). مسئله انتشار بهنگام‌سازی‌ها مربوط به تکثیر داده است."
    },
    {
      "id": 105,
      "exam": 5,
      "qNum": 5,
      "page": 24,
      "topic": "transactions-acid",
      "question": "کدام مورد جداسازی (Isolation) را از دید ACID تضمین می‌کند؟",
      "options": [
        "پایداری (Durability)",
        "صحت (Correctness)",
        "سریال‌سازی (Serializability)",
        "تجزیه‌ناپذیری (Atomicity)"
      ],
      "answer": 3,
      "explanation": "در نظریه پایگاه داده، سریال‌سازی (Serializability) خاصیت جداسازی (Isolation) را در اجرای هم‌روند تراکنش‌ها تضمین می‌کند.",
      "note": "کلید منبع گزینه «د» (تجزیه‌ناپذیری / Atomicity) را ثبت کرده است، اما از نظر علمی گزینه صحیح «ج» (سریال‌سازی / Serializability) است."
    },
    {
      "id": 106,
      "exam": 5,
      "qNum": 6,
      "page": 24,
      "topic": "concurrency-control",
      "question": "کدام‌یک از مشکلات زیر ممکن است به دلیل استفاده از قفل توسط تراکنش رخ بدهد؟",
      "options": [
        "رونویسی اطلاعات",
        "از بین رفتن اطلاعات",
        "بن‌بست",
        "از بین رفتن جامعیت"
      ],
      "answer": 2,
      "explanation": "هنگامی که دو یا چند تراکنش به‌طور چرخه‌ای منتظر آزاد شدن قفل‌هایی باشند که در اختیار یکدیگر است، مشکل بن‌بست (Deadlock) رخ می‌دهد."
    },
    {
      "id": 107,
      "exam": 5,
      "qNum": 7,
      "page": 25,
      "topic": "security-integrity",
      "question": "در رابطه با شباهت بین امنیت و جامعیت، کدام‌یک از موارد زیر درست است؟\nI. محدودیت‌ها باید به‌صورت اعلانی در زبان مناسبی مشخص شوند.\nII. سیستم درباره محدودیت‌هایی که نباید نقض کنند، اطلاع داشته باشد.\nIII. محدودیت‌ها در کاتالوگ سیستم نگهداری نمی‌شوند.\nIV. سیستم باید عملیات کاربران را نظارت کند تا تضمین شود محدودیت‌های موردنظر اعمال شده‌اند.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 1,
      "explanation": "در هر دو حوزه امنیت و جامعیت، محدودیت‌ها به‌صورت اعلانی تعریف شده، در کاتالوگ سیستم ذخیره می‌شوند (پس III نادرست است) و سیستم با آگاهی از آن‌ها عملیات کاربران را برای جلوگیری از نقض نظارت می‌کند."
    },
    {
      "id": 108,
      "exam": 5,
      "qNum": 8,
      "page": 25,
      "topic": "security-integrity",
      "question": "کدام‌یک از روش‌های رمزگذاری بر اساس دو اصل زیر است؟\n1. برای آنکه مشخص کنیم یک عدد مفروض اول است یا خیر یک الگوریتم سریع و شناخته‌شده وجود دارد.\n2. هر عدد مرکب (عددی که اول نباشد) را می‌توان با استفاده از اعداد اول (عامل اول) تولید کرد، الگوریتم سریع و شناخته‌شده‌ای برای انجام این کار وجود ندارد.",
      "options": [
        "RSA",
        "DES",
        "AES",
        "Rijndael"
      ],
      "answer": 0,
      "explanation": "الگوریتم کلید عمومی RSA بر اساس دشواری تجزیه اعداد بزرگ مرکب به عوامل اول و سادگی نسبی آزمون اول بودن اعداد بنا شده است."
    },
    {
      "id": 109,
      "exam": 5,
      "qNum": 9,
      "page": 25,
      "topic": "security-integrity",
      "question": "کدام گزینه در مورد کنترل محتاطانه و کنترل اجباری صحیح است؟",
      "options": [
        "در کنترل محتاطانه کاربر معمولاً حقوق یکسانی روی اشیاء دارد و در کنترل اجباری هر کاربر با یک سطح محرمانگی مشخص می‌شود.",
        "در کنترل محتاطانه کاربر معمولاً حقوق متفاوتی روی اشیاء دارد و در کنترل اجباری هر شیء با یک سطح محرمانگی مشخص می‌شود.",
        "در کنترل‌های محتاطانه و اجباری کاربر حقوق یکسانی روی اشیاء دارند ولی برخلاف کنترل اجباری، در کنترل محتاطانه هر کاربر با یک سطح محرمانگی مشخص می‌شود.",
        "در کنترل اجباری کاربر معمولاً حقوق متفاوتی روی اشیاء دارد و در کنترل محتاطانه هر شیء با یک سطح محرمانگی مشخص می‌شود."
      ],
      "answer": 1,
      "explanation": "در کنترل دسترسی اختیاری/محتاطانه (DAC) کاربران بر اساس مجوزها حقوق متفاوتی روی اشیاء دارند، اما در کنترل دسترسی اجباری (MAC) هر شیء دارای یک برچسب سطح محرمانگی (Classification) است."
    },
    {
      "id": 110,
      "exam": 5,
      "qNum": 10,
      "page": 25,
      "topic": "query-optimization",
      "question": "در کدام‌یک از روش‌ها تعداد صفحاتی که باید خوانده شود (m/pR)+(n/pS) است؟ (فرض کنید که m و n کاردینالتی تاپل‌های رابطه‌های R و S و تعداد تاپل‌های آن‌ها در یک صفحه به‌ترتیب pR و pS باشد)",
      "options": [
        "Hash lookup",
        "Index lookup",
        "Merge",
        "Brute force"
      ],
      "answer": 2,
      "explanation": "در روش ادغام (Merge Join) با فرض مرتب بودن دو رابطه، هر صفحه از R و S تنها یک‌بار خوانده می‌شود؛ بنابراین هزینه خواندن برابر مجموع تعداد صفحات دو رابطه یعنی (m/pR)+(n/pS) است."
    },
    {
      "id": 111,
      "exam": 5,
      "qNum": 11,
      "page": 26,
      "topic": "query-optimization",
      "question": "عبارت زیر کدام‌یک از مراحل پردازش تقاضای کاربر را بهتر بیان می‌کند؟\n«این مرحله شامل تبدیل تقاضای اصلی به نمایش داخلی و پردازش دیدها است.»",
      "options": [
        "تبدیل تقاضا به فرم داخلی",
        "تبدیل به فرم کانونی",
        "انتخاب رویه‌های سطح پایین کاندید",
        "تولید طرح‌های مختلف اجرای پرسش و انتخاب ارزان‌ترین آن‌ها"
      ],
      "answer": 0,
      "explanation": "نخستین مرحله پردازش پرسش در مدل دیت (Date)، تبدیل تقاضای اصلی کاربر به نمایش داخلی (مانند درخت پرسش) و جایگزینی و پردازش دیدها (Views) است."
    },
    {
      "id": 112,
      "exam": 5,
      "qNum": 12,
      "page": 26,
      "topic": "query-optimization",
      "question": "در استراتژی تقسیم و حل بهترین عمل اولیه کدام‌یک از موارد زیر است؟",
      "options": [
        "تبدیل معنایی",
        "جداسازی",
        "جایگزینی چندتایی",
        "تبدیل به فرم نرمال عطفی"
      ],
      "answer": 1,
      "explanation": "در الگوریتم تجزیه پرسش (Query Decomposition) مبتنی بر تقسیم و حل، نخستین و بهترین اقدام اولیه جداسازی (Detachment) برای شکستن پرسش به زیرپرسش‌های ساده‌تر است."
    },
    {
      "id": 113,
      "exam": 5,
      "qNum": 13,
      "page": 26,
      "topic": "distributed-db",
      "question": "کدام‌یک از مزیت‌های سیستم‌های توزیع‌شده، مشکل همیشگی سیستم‌های متمرکز را حل کرده است؟",
      "options": [
        "فراهم نمودن امکان اشتراک منابع.",
        "قابلیت اطمینان بیشتر.",
        "وابستگی به یک سایت",
        "هر عنصر پردازشگر می‌تواند به‌طور مستقل مدیریت شود."
      ],
      "answer": 2,
      "explanation": "سیستم‌های متمرکز به یک سایت واحد وابسته‌اند که نقطه شکست تکی ایجاد می‌کند و سیستم‌های توزیع‌شده این مشکل را برطرف می‌کنند.",
      "note": "کلید منبع گزینه «ج» (وابستگی به یک سایت) را انتخاب کرده است؛ احتمالاً طراح منظور خود را از «مشکل سیستم‌های متمرکز» در گزینه آورده و از نظر نگارشی پرسش و گزینه مبهم است (گزینه ۲ «قابلیت اطمینان بیشتر» مزیت سیستم توزیع‌شده است)."
    },
    {
      "id": 114,
      "exam": 5,
      "qNum": 14,
      "page": 26,
      "topic": "distributed-db",
      "question": "کدام‌یک از عبارات زیر بزرگ‌ترین عیب سیستم‌های توزیع‌شده محسوب می‌شود؟",
      "options": [
        "پدیده افزونگی داده",
        "پیچیدگی از نظر تکنیکی",
        "پیچیدگی از نظر کارایی پردازش",
        "کاهش قابلیت امنیت"
      ],
      "answer": 1,
      "explanation": "مهم‌ترین عیب پایگاه‌های داده توزیع‌شده پیچیدگی فنی (Technical Complexity) در طراحی، هماهنگی، کنترل همروندی، ترمیم و بهینه‌سازی سراسری پرسش‌ها است."
    },
    {
      "id": 115,
      "exam": 5,
      "qNum": 15,
      "page": 26,
      "topic": "distributed-db",
      "question": "در سیستم پایگاه داده‌های توزیع‌شده، مشکل بن‌بست سراسری به دلیل استفاده از کدام‌یک از موارد زیر ایجاد می‌شود؟",
      "options": [
        "خودمختاری محلی",
        "ترمیم",
        "همروندی",
        "استقلال داده‌ها"
      ],
      "answer": 2,
      "explanation": "مدیریت کنترل همروندی و قفل‌گذاری روی داده‌های توزیع‌شده در سایت‌های مختلف می‌تواند موجب ایجاد چرخه انتظار بین سایت‌ها و بروز بن‌بست سراسری (Global Deadlock) شود."
    },
    {
      "id": 116,
      "exam": 5,
      "qNum": 16,
      "page": 26,
      "topic": "advanced-olap-xml",
      "question": "شمای دانه‌برفی کدام‌یک از مشکلات شمای ستاره‌ای را حل می‌کند؟",
      "options": [
        "موردی بودن",
        "عدم وجود طراحی فیزیکی معقول",
        "عدم انجام نرمال‌سازی",
        "یکنواخت نبودن جدول‌های ابعادی"
      ],
      "answer": 2,
      "explanation": "در شمای ستاره‌ای جدول‌های بُعد غیرنرمال هستند؛ شمای دانه‌برفی با نرمال‌سازی جدول‌های بُعد و تجزیه آن‌ها به جدول‌های کوچک‌تر، افزونگی داده‌ها را کاهش می‌دهد."
    },
    {
      "id": 117,
      "exam": 5,
      "qNum": 17,
      "page": 27,
      "topic": "advanced-olap-xml",
      "question": "در رابطه با مخزن داده عملیاتی (ODS) کدام‌یک از عبارات زیر درست است؟\nI. ODS می‌تواند شامل داده‌های زمانی باشد.\nII. ODS می‌تواند برای تهیه گزارش‌های عملیاتی استفاده شود.\nIII. ODS می‌تواند به‌عنوان نقطه یکپارچه‌سازی داده‌ها استفاده شود.\nIV. ODS می‌تواند شامل داده‌های موضوع‌گرا و فرار باشد.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 3,
      "explanation": "مخزن داده عملیاتی (ODS) یک پایگاه داده موضوع‌گرا، یکپارچه، فرار (قابل به‌روزرسانی) و حاوی داده‌های جاری (نه تاریخی/زمانی) است که برای گزارش‌گیری عملیاتی نیز به کار می‌رود."
    },
    {
      "id": 118,
      "exam": 5,
      "qNum": 18,
      "page": 27,
      "topic": "advanced-olap-xml",
      "question": "از ویژگی‌های بانک اطلاعاتی پشتیبانی تصمیم محسوب می‌شود؟\nI. غالباً شامل انواع گوناگونی از افزونگی کنترل‌شده است.\nII. بهنگام‌سازی در آن‌ها زیاد انجام می‌شود.\nIII. کلیدهای رابطه‌ها غالباً شامل مؤلفه‌های زمانی هستند.\nIV. در حالت کلی جامعیت در آن‌ها مهم نیستند.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 2,
      "explanation": "پایگاه‌های داده پشتیبانی تصمیم (DSS) معمولاً دارای افزونگی کنترل‌شده، کلیدهای حاوی مؤلفه زمانی و اهمیت کمتر محدودیت‌های جامعیت (به‌دلیل دریافت داده از سیستم‌های عملیاتی) هستند؛ اما به‌ندرت بهنگام‌سازی می‌شوند."
    },
    {
      "id": 119,
      "exam": 5,
      "qNum": 19,
      "page": 27,
      "topic": "advanced-olap-xml",
      "question": "کدام‌یک از موارد زیر در مورد پایگاه داده زمانی صحیح می‌شود؟\nI. نبود محدودیت‌های جامعیتی مناسب از مشکلات بانک اطلاعاتی زمانی است.\nII. برهه زمانی، به واحدهای زمانی را که به هدف خاصی مربوط می‌شوند، گویند.\nIII. عملگرهای Expand و Collapse تک‌عملوندی هستند.\nIV. بانک اطلاعاتی زمانی معمولاً کمتر به‌روز می‌شوند.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 1,
      "explanation": "در ادبیات پایگاه داده زمانی، بیان و اعمال محدودیت‌های جامعیتی زمانی دشوار است، برهه زمانی (Chronon/Interval) به واحدهای زمانی هدف‌دار اشاره دارد و داده‌های زمانی عمدتاً تاریخی بوده و کمتر دستخوش به‌روزرسانی تخریبی می‌شوند.",
      "note": "عبارت II در اصل صورت سؤال دارای غلط نگارشی جزئی («به واحدهای زمانی را که...») است. همچنین از نظر فنی در کتاب دیت (Date) عملگرهای EXPAND و COLLAPSE نیز تک‌عملوندی هستند، ولی کلید منبع گزینه «ب» (I, II, IV) را صحیح دانسته است."
    },
    {
      "id": 120,
      "exam": 5,
      "qNum": 20,
      "page": 27,
      "topic": "advanced-olap-xml",
      "question": "اگر عملگرهای Collapse و Expand را به‌ترتیب با C و E نمایش دهیم، آنگاه E(C(R)) هم‌ارز به چه گزینه‌ای است؟",
      "options": [
        "C(E(R))",
        "C(R)",
        "E(R)",
        "C(C(R))"
      ],
      "answer": 2,
      "explanation": "عملگر Collapse بازه‌های مجاور/همپوشان را ترکیب می‌کند و Expand دوباره آن‌ها را به نقاط زمانی مجزا باز می‌گرداند؛ بنابراین بسط دادنِ یک رابطه ادغام‌شده، همان نتیجه بسط مستقیم یعنی E(R) را می‌دهد."
    },
    {
      "id": 121,
      "exam": 5,
      "qNum": 21,
      "page": 27,
      "topic": "advanced-olap-xml",
      "question": "کدام گزینه صحیح است؟",
      "options": [
        "پایگاه داده‌های سنتی به‌ندرت به هنگام می‌شود.",
        "در پایگاه داده‌های زمانی فعلی بودن داده‌ها به این صورت حفظ می‌شود که به محض اینکه گزاره‌هایی را که نشان می‌دهد نادرست شود این داده‌ها به هنگام شود.",
        "پایگاه داده‌های سنتی علاوه بر داده‌های فعلی شامل داده‌های تاریخی است.",
        "پایگاه داده‌های زمانی مرتب بهنگام می‌شوند."
      ],
      "answer": 1,
      "explanation": "در پایگاه‌های داده زمانی، تاریخچه داده‌ها حفظ می‌شود و وضعیت جاری بر اساس گزاره‌هایی که در لحظه کنونی معتبرند به‌روز و مشخص می‌گردد."
    },
    {
      "id": 122,
      "exam": 5,
      "qNum": 22,
      "page": 28,
      "topic": "advanced-olap-xml",
      "question": "الگوریتم فیلترسازی ایستا (static filtering) به چه منظور در پایگاه داده‌های استنتاجی مورداستفاده قرار می‌گیرد؟",
      "options": [
        "Resolution",
        "Recursive query processing",
        "Unification",
        "Evaluation"
      ],
      "answer": 1,
      "explanation": "در پایگاه‌های داده استنتاجی (Deductive DB)، الگوریتم فیلترسازی ایستا برای بهینه‌سازی و پردازش پرسش‌های بازگشتی (Recursive query processing) و حذف چندتایی‌های بی‌فایده استفاده می‌شود."
    },
    {
      "id": 123,
      "exam": 5,
      "qNum": 23,
      "page": 28,
      "topic": "advanced-olap-xml",
      "question": "یک بانک اطلاعاتی می‌تواند ......... معنا در نمای model-theoretic و ......... معنا در نمای proof-theoretic داشته باشد.",
      "options": [
        "چند - چند",
        "یک - چند",
        "چند - یک",
        "یک - یک"
      ],
      "answer": 2,
      "explanation": "طبق کلید منبع، در تحلیل نظری پایگاه‌های داده استنتاجی یک پایگاه داده می‌تواند چندین مدل/معنا در دیدگاه مدل‌محور (model-theoretic) و یک معنای مشخص در دیدگاه اثبات‌محور (proof-theoretic) داشته باشد."
    },
    {
      "id": 124,
      "exam": 5,
      "qNum": 24,
      "page": 28,
      "topic": "architecture-models",
      "question": "معادل Foreign Key در سیستم‌های بانک‌های اطلاعاتی شیءگرایی چیست؟",
      "options": [
        "Relationship",
        "Primary Key",
        "Pointer",
        "OID"
      ],
      "answer": 0,
      "explanation": "در پایگاه‌های داده شیءگرا ارتباط بین اشیاء به‌جای کلید خارجی از طریق مفهوم رابطه (Relationship) یا ارجاع مستقیم میان اشیاء برقرار می‌شود."
    },
    {
      "id": 125,
      "exam": 5,
      "qNum": 25,
      "page": 28,
      "topic": "architecture-models",
      "question": "کدام‌یک از موارد زیر درست است؟\nI. مفهوم دامنه در مدل رابطه‌ای معادل مفهوم کلاس شیء در مدل شیءگرا است.\nII. مفهوم موجودیت در مدل رابطه‌ای معادل مفهوم شیء در مدل شیءگرا است.\nIII. مفهوم متغیر رابطه‌ای در مدل رابطه‌ای معادل مفهوم کلاس شیء در مدل شیءگرا است.\nIV. دومین گاف سیستم‌های شیء-رابطه‌ای از ترکیب اشاره‌گرها و رابطه‌ها نشئت می‌گیرد.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 1,
      "explanation": "بر اساس نظریه دیت (Date)، کلاس شیء معادل دامنه (Domain) است نه متغیر رابطه‌ای (Relvar)، و دومین گاف بزرگ ترکیب اشاره‌گرها و رابطه‌ها است؛ بنابراین I، II و IV درست هستند."
    },
    {
      "id": 126,
      "exam": 6,
      "qNum": 1,
      "page": 30,
      "topic": "transactions-acid",
      "question": "کدام‌یک از موارد زیر از خواص تراکنش‌ها (ACID) محسوب می‌شود؟\nI. اتمیک\nII. صحت\nIII. جداسازی\nIV. همروندی",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 0,
      "explanation": "خواص ACID شامل اتمیک بودن (Atomicity)، سازگاری/صحت (Consistency)، جداسازی (Isolation) و پایداری (Durability) است و همروندی جزء آن‌ها نیست."
    },
    {
      "id": 127,
      "exam": 6,
      "qNum": 2,
      "page": 30,
      "topic": "recovery-storage",
      "question": "کدام عبارت مفهوم \"ترمیم\" را بهتر بیان می‌کند؟",
      "options": [
        "بازگرداندن اطلاعات پایگاه داده.",
        "بازگرداندن پایگاه داده‌ها به آخرین وضع ناسازگار که اثری از خرابی نباشد.",
        "بازگرداندن پایگاه داده‌ها به آخرین وضع سازگار که اثری از خرابی نباشد.",
        "بازگرداندن پایگاه داده‌ها به آخرین اطلاعات ذخیره‌شده."
      ],
      "answer": 2,
      "explanation": "هدف ترمیم (Recovery) بازگرداندن پایگاه داده پس از بروز خطا یا خرابی به آخرین وضعیت سازگار (Consistent State) پیش از خرابی است."
    },
    {
      "id": 128,
      "exam": 6,
      "qNum": 3,
      "page": 30,
      "topic": "recovery-storage",
      "question": "فایل ثبت در واحد ترمیم پایگاه داده چیست؟",
      "options": [
        "در این فایل داده‌های پایگاه ثبت می‌شود.",
        "در این فایل هم داده‌ها و هم چگونگی اجرای هر تراکنش، ثبت می‌گردد.",
        "در این فایل هم چگونگی اجرای هر تراکنش و هم عملیاتی که روی یک فقره داده انجام می‌شود، ثبت می‌گردد.",
        "فایل ثبت در واحد ترمیم وجود ندارد."
      ],
      "answer": 2,
      "explanation": "فایل ثبت (Log) چگونگی اجرای هر تراکنش و کلیه عملیات خواندن/نوشتن یا تغییرات انجام‌شده روی فقرات داده را برای انجام عملیات Undo و Redo ثبت می‌کند."
    },
    {
      "id": 129,
      "exam": 6,
      "qNum": 4,
      "page": 30,
      "topic": "concurrency-control",
      "question": "کدام‌یک از موارد زیر از مشکلات هم‌زمانی محسوب می‌شود؟",
      "options": [
        "تحلیل تثبیت‌نشده",
        "به هنگام‌رسانی مفقود",
        "وابستگی ناسازگار",
        "وابستگی مفقود"
      ],
      "answer": 1,
      "explanation": "سه مشکل اصلی هم‌زمانی شامل به‌هنگام‌رسانی مفقود (Lost Update)، وابستگی تثبیت‌نشده (Uncommitted Dependency) و تحلیل ناسازگار (Inconsistent Analysis) است؛ سایر گزینه‌ها ترکیب‌های نادرست این اصطلاحات هستند."
    },
    {
      "id": 130,
      "exam": 6,
      "qNum": 5,
      "page": 30,
      "topic": "concurrency-control",
      "question": "کدام‌یک از مشکلات زیر ممکن است به دلیل استفاده از قفل توسط تراکنش رخ بدهد؟",
      "options": [
        "رونویسی اطلاعات",
        "از بین رفتن اطلاعات",
        "بن‌بست",
        "بازیابی نابهنگام"
      ],
      "answer": 2,
      "explanation": "استفاده از پروتکل‌های قفل‌گذاری ممکن است باعث انتظار چرخه‌ای تراکنش‌ها برای قفل‌های یکدیگر و بروز بن‌بست (Deadlock) شود."
    },
    {
      "id": 131,
      "exam": 6,
      "qNum": 6,
      "page": 30,
      "topic": "concurrency-control",
      "question": "هم‌زمانی در بانک اطلاعاتی منجر به کدام‌یک از مشکلات زیر می‌شود؟\nI. بازیابی نابهنگام.\nII. مسئله انتشار بهنگام‌سازی‌ها.\nIII. تغییرات مفقودشده.\nIV. وابستگی تثبیت‌نشده.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 2,
      "explanation": "تغییرات مفقودشده، وابستگی تثبیت‌نشده و بازیابی/تحلیل نابهنگام یا ناسازگار سه مشکل ناشی از اجرای هم‌زمان تراکنش‌ها بدون کنترل مناسب هستند."
    },
    {
      "id": 132,
      "exam": 6,
      "qNum": 7,
      "page": 31,
      "topic": "concurrency-control",
      "question": "در تکنیک قفل کردن در صورتی که تراکنش A قفل X (انحصاری) را بر روی تاپل t داشته باشد؟",
      "options": [
        "تراکنش B نمی‌تواند بر روی آن قفل دیگری ایجاد کند.",
        "تراکنش B می‌تواند بر روی آن قفل X ایجاد کند.",
        "تراکنش B می‌تواند بر روی آن قفل S (اشتراکی) ایجاد کند.",
        "تراکنش B نمی‌تواند بر روی آن قفل X ایجاد کند."
      ],
      "answer": 0,
      "explanation": "قفل انحصاری (X) با هر نوع قفل دیگری (چه S و چه X) ناسازگار است؛ بنابراین تا زمانی که A قفل X را در اختیار دارد، B هیچ قفلی روی تاپل t نمی‌تواند بگیرد."
    },
    {
      "id": 133,
      "exam": 6,
      "qNum": 8,
      "page": 31,
      "topic": "security-integrity",
      "question": "کدام‌یک از موارد زیر در مورد رمزگذاری درست است؟\nI. الگوریتم رمزگذاری داده‌ها (DES) ترکیبی از جای‌گشت و جایگزینی با درجه پایینی از امنیت است.\nII. در DES متن به بلوک‌های 64 بیتی تقسیم و 2164 کلید داریم.\nIII. استاندارد رمزگذاری (AES) مبتنی بر الگوریتم Rijndael است و از کلیدهای 128، 192 یا 256 بیتی استفاده می‌کند.\nIV. الگوریتم‌های رمزگذاری از روش‌های جایگزینی و جای‌گشت استفاده می‌کنند و هر دو روش امن هستند.",
      "options": [
        "(I, II, IV)",
        "(II, III, IV)",
        "(I, III, IV)",
        "(I, II, III)"
      ],
      "answer": 0,
      "explanation": "طبق کلید منبع گزینه «الف» (I, II, IV) انتخاب شده است.",
      "note": "غلط تایپی و کلید مشکوک: در عبارت II عدد «2164» احتمالاً به‌اشتباه به‌جای «2^64» چاپ شده (کلید مؤثر DES نیز ۵۶ بیتی است). همچنین عبارت III درباره AES صحیح است در حالی که عبارت IV (امن بودن هریک از جایگزینی و جای‌گشت به‌تنهایی) نادرست است؛ بنابراین گزینه «الف» در کلید منبع مشکوک است."
    },
    {
      "id": 134,
      "exam": 6,
      "qNum": 9,
      "page": 31,
      "topic": "security-integrity",
      "question": "حسابرسی (Audit Trails) چیست؟",
      "options": [
        "به کاربر معمولاً حقوق دستیابی متفاوتی بر روی اشیا مختلف داده می‌شود.",
        "دسترسی کاربران به اشیا محدود شده و دسترسی به بخش محدودی از داده‌ها داده می‌شود.",
        "یک فایل یا پایگاه داده ویژه‌ای است که در آن، سیستم به‌طور خودکار تمام عملیات را که توسط کاربر بر روی داده‌ها انجام گرفته ذخیره می‌کند.",
        "هر شیء داده با یک سطح محرمانگی مشخص شده و برچسب‌گذاری می‌شود و به هر سطح کاربر یک سطح مجوز داده می‌شود."
      ],
      "answer": 2,
      "explanation": "ردپای حسابرسی (Audit Trail) فایل یا پایگاه داده‌ای ویژه است که سیستم به‌صورت خودکار تمام فعالیت‌ها و عملیات کاربران روی داده‌ها را برای بررسی‌های امنیتی در آن ثبت می‌کند."
    },
    {
      "id": 135,
      "exam": 6,
      "qNum": 10,
      "page": 31,
      "topic": "query-optimization",
      "question": "فرآیند انتخاب یک یا چند رویه کاندید با استفاده از اطلاعات موجود در کاتالوگ برای پیاده‌سازی هر یک از عملیات سطح پایین در عبارت پرسش چه نام دارد؟",
      "options": [
        "Choose the cheapest",
        "Access path selection",
        "Cost formula",
        "Convert to canonical form"
      ],
      "answer": 1,
      "explanation": "به مرحله انتخاب مسیر و رویه‌های کاندید برای اجرای عملیات سطح پایین با کمک آمارهای کاتالوگ، انتخاب مسیر دسترسی (Access path selection) می‌گویند."
    },
    {
      "id": 136,
      "exam": 6,
      "qNum": 11,
      "page": 31,
      "topic": "query-optimization",
      "question": "کدام‌یک از موارد زیر مراحل پردازش تقاضا را بیان می‌کند؟",
      "options": [
        "تبدیل به فرم کانونی، تبدیل به فرم داخلی، انتخاب رویه کاندید سطح پایین، تولید طرح‌های تقاضا",
        "تبدیل به فرم داخلی، تبدیل به فرم کانونی، انتخاب رویه کاندید سطح پایین، تولید طرح‌های تقاضا",
        "تبدیل به فرم داخلی، تبدیل به فرم کانونی، تولید طرح‌های تقاضا، انتخاب رویه کاندید سطح پایین",
        "تبدیل به فرم کانونی، تبدیل به فرم داخلی، تولید طرح‌های تقاضا، انتخاب رویه کاندید سطح پایین"
      ],
      "answer": 1,
      "explanation": "ترتیب استاندارد چهار مرحله پردازش پرسش عبارت است از: تبدیل به فرم داخلی، تبدیل به فرم کانونی، انتخاب رویه‌های کاندید سطح پایین و تولید طرح‌های اجرایی پرسش (و انتخاب ارزان‌ترین)."
    },
    {
      "id": 137,
      "exam": 6,
      "qNum": 12,
      "page": 32,
      "topic": "distributed-db",
      "question": "کدام دسته از موارد زیر جزء اهداف سیستم‌های توزیع‌شده است؟",
      "options": [
        "استقلال شبکه، استقلال تکثیر، استقلال مکانی، سهولت پردازش",
        "توازی، سرعت، قابلیت دسترسی، استقلال مکانی",
        "استقلال تکثیر، خودمختاری محلی، سهولت پردازش، توازی",
        "استقلال تکثیر، خودمختاری محلی، استقلال مکانی، عملکرد مداوم"
      ],
      "answer": 3,
      "explanation": "از مهم‌ترین اهداف و قواعد سیستم‌های پایگاه داده توزیع‌شده می‌توان به خودمختاری محلی، عملکرد مداوم، استقلال مکانی، استقلال تکثیر و استقلال تکه‌تکه‌سازی اشاره کرد."
    },
    {
      "id": 138,
      "exam": 6,
      "qNum": 13,
      "page": 32,
      "topic": "distributed-db",
      "question": "مفهوم همگن سخت در پایگاه‌های داده توزیع‌شده به چه معنی است؟",
      "options": [
        "هر سایت نسخه‌ای از یک DBMS را اجرا کند.",
        "هر سایت نسخه‌ای از یک DBMS واحد را اجرا کند.",
        "هر سایت چندین DBMS را اجرا می‌کند.",
        "هر DBMS بین چند سایت واحد مشترک است."
      ],
      "answer": 1,
      "explanation": "در همگنی سخت (Strict Homogeneity) تمام سایت‌های سیستم توزیع‌شده نسخه‌ای از یک سیستم مدیریت پایگاه داده (DBMS) واحد و یکسان را اجرا می‌کنند."
    },
    {
      "id": 139,
      "exam": 6,
      "qNum": 14,
      "page": 32,
      "topic": "distributed-db",
      "question": "دو دلیل اساسی در استفاده از پایگاه داده‌های توزیع‌شده عبارت‌اند از:",
      "options": [
        "افزایش انعطاف‌پذیری و قابلیت دسترسی",
        "افزایش قدرت محاسباتی و مدیریت غیرمتمرکز",
        "افزایش اشتراک‌گذاری منابع و امنیت",
        "افزایش انعطاف‌پذیری و امنیت"
      ],
      "answer": 1,
      "explanation": "توزیع داده‌ها و پردازش در چندین سایت به‌طور اساسی موجب افزایش قدرت محاسباتی و امکان مدیریت غیرمتمرکز (محلی) داده‌ها می‌شود."
    },
    {
      "id": 140,
      "exam": 6,
      "qNum": 15,
      "page": 32,
      "topic": "advanced-olap-xml",
      "question": "چند مورد از موارد زیر از خواص بانک اطلاعاتی پشتیبانی تصمیم است؟\n1- ستون‌ها می‌توانند با هم ترکیب شوند.\n2- سطرها می‌توانند با هم ترکیب شوند.\n3- در حالت کلی جامعیت مهم است.\n4- بانک اطلاعات نمی‌تواند شاخص‌بندی شود.\n5- کلیدها غالباً شامل مؤلفه‌های زمانی‌اند.",
      "options": [
        "سه مورد",
        "دو مورد",
        "چهار مورد",
        "پنج مورد"
      ],
      "answer": 1,
      "explanation": "در پایگاه‌های داده پشتیبانی تصمیم (DSS)، محدودیت‌های جامعیت معمولاً اولویت کمتری دارند و پایگاه داده می‌تواند شاخص‌بندی شود؛ طبق کلید منبع دو مورد از موارد داده‌شده به‌عنوان ویژگی صحیح در نظر گرفته شده‌اند."
    },
    {
      "id": 141,
      "exam": 6,
      "qNum": 16,
      "page": 32,
      "topic": "advanced-olap-xml",
      "question": "کدام گزینه در مقایسه MOLAP و ROLAP درست است؟\nI. با افزایش حجم داده‌ها کارایی ROLAP کاهش می‌یابد.\nII. MOLAP محاسبات سریعی را ارائه می‌دهد.\nIII. ROLAP ویژگی‌های توسعه‌پذیری و همروندی را فراهم می‌کند.\nIV. ROLAP عملکردهای بیشتری را نسبت به MOLAP ارائه می‌دهد.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 3,
      "explanation": "MOLAP به‌دلیل ذخیره‌سازی چندبُعدی از پیش‌محاسبه‌شده سریع است، در حالی که ROLAP به‌دلیل تکیه بر RDBMS توسعه‌پذیری، همروندی و قابلیت‌های بیشتری در حجم داده بالا ارائه می‌دهد."
    },
    {
      "id": 142,
      "exam": 6,
      "qNum": 17,
      "page": 33,
      "topic": "advanced-olap-xml",
      "question": "مشکل اساسی در مورد پایگاه داده زمانمند (temporal) که برای حل آن از نوع داده interval استفاده می‌شود چیست؟",
      "options": [
        "پیچیدگی در ساختار فرهنگ داده",
        "کندی اجرای پرس‌وجوها",
        "پیچیدگی پرس‌وجوها و محدودیت‌ها",
        "نداشتن مبنای ریاضی"
      ],
      "answer": 2,
      "explanation": "مدل‌سازی زمان به‌صورت نقاط مجزا باعث پیچیدگی شدید در نوشتن پرس‌وجوها و محدودیت‌های جامعیتی می‌شود؛ نوع داده بازه (Interval) این پیچیدگی را کاهش می‌دهد."
    },
    {
      "id": 143,
      "exam": 6,
      "qNum": 18,
      "page": 33,
      "topic": "advanced-olap-xml",
      "question": "فرض کنید رابطه زمانی r به‌صورت زیر باشد، آنگاه کدام‌یک از رابطه‌های زیر درست است؟\n#S | DURING\nS2 | [d02:d04]\nS2 | [d03:d05]\nS4 | [d02:d05]\nS4 | [d04:d06]",
      "options": [
        "PACK r ON DURING دارای 3 چندتایی است.",
        "UNPACK r ON DURING دارای 7 چندتایی است.",
        "UNPACK r ON DURING دارای 8 چندتایی است.",
        "UNPACK r ON DURING دارای 9 چندتایی است."
      ],
      "answer": 3,
      "explanation": "برای S2 اجتماع بازه‌ها [d02:d05] (شامل ۴ روز: d02 تا d05) و برای S4 اجتماع بازه‌ها [d02:d06] (شامل ۵ روز: d02 تا d06) است؛ بنابراین PACK دارای ۲ چندتایی و UNPACK دارای ۴+۵=۹ چندتایی است."
    },
    {
      "id": 144,
      "exam": 6,
      "qNum": 19,
      "page": 33,
      "topic": "advanced-olap-xml",
      "question": "کدام‌یک از clouse های ذیل با داشتن شرایطی می‌تواند یک Horn Clouse است؟",
      "options": [
        "B1 and B2,....and Bn ⇒ A1 and A2,.... and Am",
        "B1 or B2,....or Bn ⇒ A1 and A2 ,.... and Am",
        "B1 or B2,....or Bn ⇒ A1 or A2 ,.... or Am",
        "B1 and B2,....and Bn ⇒ A1 and ¬A2 ,.... and ¬Am¬"
      ],
      "answer": 1,
      "explanation": "جمله هورن (Horn Clause) فصلی از لیترال‌ها با حداکثر یک لیترال مثبت است که معادل شکل شرطی (B1 ∧ B2 ∧ ... ∧ Bn) ⇒ A (با m=1) می‌باشد.",
      "note": "غلط تایپی و کلید مشکوک: در صورت سؤال «clouse/Clouse» به‌جای «clause/Clause» و در گزینه ۴ «¬Am¬» چاپ شده است. علاوه بر این، از نظر منطقی گزینه ۱ (با شرط m=1) یک Horn Clause است نه گزینه ۲ که کلید منبع آن را انتخاب کرده است."
    },
    {
      "id": 145,
      "exam": 6,
      "qNum": 20,
      "page": 33,
      "topic": "advanced-olap-xml",
      "question": "کدام روش برای حذف چندتایی‌های بی‌فایده در بانک اطلاعات Extensional از اطلاعات پرسش استفاده می‌کند؟",
      "options": [
        "فیلترسازی ایستا",
        "ارزیابی ساده",
        "ارزیابی نسبتاً ساده",
        "یکپارچه‌سازی و ساده کردن"
      ],
      "answer": 0,
      "explanation": "روش فیلترسازی ایستا (Static Filtering) با تحلیل پرسش پیش از اجرا، چندتایی‌های بی‌فایده در پایگاه داده توسعی (Extensional) را حذف می‌کند."
    },
    {
      "id": 146,
      "exam": 6,
      "qNum": 21,
      "page": 34,
      "topic": "advanced-olap-xml",
      "question": "در رابطه با حساب گزاره‌ای و حساب محمول کدام گزینه درست است؟\nI. دومی زیرمجموعه‌ی اولی است.\nII. دو حالت خاص منطق هستند.\nIII. اولی، زیرمجموعه دومی است.\nIV. باهم رابطه‌ای ندارند.",
      "options": [
        "(I, II)",
        "(II, III)",
        "(IV)",
        "(II)"
      ],
      "answer": 1,
      "explanation": "حساب گزاره‌ای و حساب محمول هر دو از حالت‌های خاص منطق هستند و حساب گزاره‌ای حالت ساده‌تر و زیرمجموعه‌ای از حساب محمول (مرتبه اول) محسوب می‌شود."
    },
    {
      "id": 147,
      "exam": 6,
      "qNum": 22,
      "page": 34,
      "topic": "architecture-models",
      "question": "معادل Foreign Key در سیستم‌های بانک‌های اطلاعاتی شیءگرایی چیست؟",
      "options": [
        "Relationship",
        "Primary Key",
        "Pointer",
        "OID"
      ],
      "answer": 0,
      "explanation": "در سیستم‌های شیءگرا ارتباط بین اشیاء به‌جای کلید خارجی از طریق تعریف رابطه (Relationship) مدل‌سازی می‌شود."
    },
    {
      "id": 148,
      "exam": 6,
      "qNum": 23,
      "page": 34,
      "topic": "architecture-models",
      "question": "عوامل دخیل در کارایی که یکی از بزرگ‌ترین اهداف سیستم‌های شیءگرا است کدام است؟",
      "options": [
        "خوشه‌بندی و حافظه نهان",
        "Swizzling و نگهداری سیستم",
        "بسط متدها در سرور و ارزیابی اشاره‌گر",
        "خوشه‌بندی و فضاهای سنتی"
      ],
      "answer": 0,
      "explanation": "خوشه‌بندی (Clustering) اشیاء مرتبط کنار هم روی دیسک و استفاده از حافظه نهان (Caching) دو عامل اصلی در افزایش کارایی پایگاه‌های داده شیءگرا هستند."
    },
    {
      "id": 149,
      "exam": 6,
      "qNum": 24,
      "page": 34,
      "topic": "architecture-models",
      "question": "اولین گاف سیستم‌های شیء-رابطه‌ای کدام‌یک از موارد زیر می‌باشد؟",
      "options": [
        "ناسازگاری اشاره‌گرها با مدل وراثت خوب",
        "عدم توافق عمومی روی معنای واژه‌های شیءگرایی",
        "وجود صفاتی با مقدار تاپل یا رابطه",
        "ایده ترکیب اشاره‌گرها"
      ],
      "answer": 1,
      "explanation": "طبق کلید منبع گزینه «ب» (عدم توافق عمومی روی معنای واژه‌های شیءگرایی) به‌عنوان پاسخ انتخاب شده است.",
      "note": "کلید مشکوک: در کتاب دیت (Date) «اولین گاف بزرگ» یکسان دانستن کلاس شیء با متغیر رابطه‌ای (relvar = class) است و عدم توافق روی معنای واژه‌ها یکی از مشکلات کلی حوزه شیءگرایی محسوب می‌شود."
    },
    {
      "id": 150,
      "exam": 6,
      "qNum": 25,
      "page": 34,
      "topic": "architecture-models",
      "question": "کدام‌یک از موارد زیر درست است؟\nI. مفهوم دامنه در مدل رابطه‌ای معادل مفهوم کلاس شیء در مدل شیءگرا است.\nII. مفهوم موجودیت در مدل رابطه‌ای معادل مفهوم شیء در مدل شیءگرا است.\nIII. مفهوم متغیر رابطه‌ای در مدل رابطه‌ای معادل مفهوم کلاس شیء در مدل شیءگرا است.\nIV. دومین گاف سیستم‌های شیء-رابطه‌ای از ترکیب اشاره‌گرها و رابطه‌ها نشئت می‌گیرد.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 1,
      "explanation": "دامنه معادل کلاس شیء، موجودیت معادل شیء و دومین گاف بزرگ ناشی از ترکیب اشاره‌گرها با رابطه‌ها است؛ بنابراین I، II و IV صحیح هستند."
    },
    {
      "id": 151,
      "exam": 7,
      "qNum": 1,
      "page": 36,
      "topic": "transactions-acid",
      "question": "عبارت زیر به کدام‌یک از خواص ACID اشاره دارد؟\n«برای دو تراکنش جداگانه A و B ممکن است تراکنش A به‌هنگام‌سازی‌های تراکنش B را بعد از تثبیت B ببیند و یا تراکنش B به‌هنگام‌سازی‌های تراکنش A را بعد از تثبیت آن ببیند؛ اما نمی‌تواند هر دو آن‌ها را ببیند.»",
      "options": [
        "تجزیه‌ناپذیری (Atomicity)",
        "صحت یا درستی (Correctness)",
        "جدایی (Isolation)",
        "ماندگاری (Durability)"
      ],
      "answer": 2,
      "explanation": "خاصیت جدایی (Isolation) تضمین می‌کند اجرای هم‌روند دو تراکنش معادل یک ترتیب متوالی (A سپس B، یا B سپس A) به نظر برسد؛ بنابراین هر دو نمی‌توانند هم‌زمان تغییرات تثبیت‌شده یکدیگر را ببینند."
    },
    {
      "id": 152,
      "exam": 7,
      "qNum": 2,
      "page": 36,
      "topic": "transactions-acid",
      "question": "برای حفظ خصوصیات اتمیک تراکنش باید از قراردادی به نام تثبیت دو مرحله‌ای استفاده کند. آن دو مرحله کدام‌یک از موارد زیر است؟",
      "options": [
        "آمادگی - تثبیت",
        "تحلیل - لغو",
        "ترمیم - تثبیت",
        "آمادگی - ترمیم"
      ],
      "answer": 0,
      "explanation": "پروتکل تثبیت دومرحله‌ای (Two-Phase Commit / 2PC) شامل دو مرحله آمادگی (Prepare) و تثبیت (Commit) است که اتمیک‌بودن تراکنش‌ها را در سیستم‌های توزیع‌شده تضمین می‌کند."
    },
    {
      "id": 153,
      "exam": 7,
      "qNum": 3,
      "page": 36,
      "topic": "transactions-acid",
      "question": "تراکنش‌ها معمولاً نمی‌توانند به‌صورت تودرتو باشند، کدام‌یک از خواص ACID موجب این محدودیت می‌شود؟",
      "options": [
        "تجزیه‌ناپذیری (Atomicity)",
        "صحت یا درستی (Correctness)",
        "جدایی (Isolation)",
        "ماندگاری (Durability)"
      ],
      "answer": 0,
      "explanation": "طبق خاصیت تجزیه‌ناپذیری (Atomicity)، یک تراکنش باید به‌طور کامل انجام شود یا هیچ‌یک از تغییرات آن اعمال نشود؛ بنابراین اگر تراکنش داخلی تثبیت شود و تراکنش بیرونی لغو گردد، این خاصیت نقض می‌شود."
    },
    {
      "id": 154,
      "exam": 7,
      "qNum": 4,
      "page": 36,
      "topic": "transactions-acid",
      "question": "زمانی که یک نقطه تثبیت (Commit Point) ایجاد می‌گردد، چه اعمالی انجام می‌شود؟\nI. همه به‌هنگام‌سازی‌های پایگاه داده برای ثبت فیزیکی ضمانت می‌شوند.\nII. همه به‌روزرسانی‌ها که توسط واحد منطقی کار انجام پذیرفته، واگرد (Rollback) می‌شوند.\nIII. همه مکان‌یابی‌ها که در طول اجرای تراکنش به تاپل‌های مشخصی صورت گرفته بود، از بین می‌رود.\nIV. همه قفل‌های تاپل‌هایی که در تراکنش شرکت داشته‌اند، آزاد می‌شود.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 2,
      "explanation": "در نقطه تثبیت (Commit Point)، تغییرات تراکنش قطعی و ماندگار می‌شوند (I)، موقعیت‌یابی‌ها/اشاره‌گرهای تراکنش از بین می‌روند (III) و قفل‌های تراکنش آزاد می‌شوند (IV)؛ واگرد (Rollback) تنها در صورت لغو تراکنش رخ می‌دهد."
    },
    {
      "id": 155,
      "exam": 7,
      "qNum": 5,
      "page": 36,
      "topic": "concurrency-control",
      "question": "کدام‌یک از گزینه‌های زیر از مشکلات هم‌روندی محسوب می‌شود؟\nI. Lost update problem\nII. Serializability\nIII. Uncommitted dependency\nIV. Inconsistent analysis problem",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 2,
      "explanation": "سه مشکل اصلی اجرای هم‌روند عبارت‌اند از به‌روزرسانی گم‌شده (Lost update)، وابستگی تثبیت‌نشده (Uncommitted dependency) و تحلیل ناسازگار (Inconsistent analysis). توالی‌پذیری (Serializability) یک معیار صحت است نه مشکل."
    },
    {
      "id": 156,
      "exam": 7,
      "qNum": 6,
      "page": 37,
      "topic": "concurrency-control",
      "question": "کدام‌یک از موارد زیر صحیح است؟",
      "options": [
        "یک طرح اجرا از یک مجموعه تراکنش، توالی‌پذیر است اگر و فقط اگر معادل اجرای متوالی تراکنش‌ها باشد.",
        "بدون تبعیت از پروتکل قفل‌گذاری دومرحله‌ای، همه طرح‌های اجرای هم‌روند، توالی‌پذیر هستند.",
        "زمانی که تراکنش‌ها در سطح جدایی بیشینه اجرا شوند، ممکن است مشکل شبه‌داده به وجود آید.",
        "دانه‌بندی کوچک‌تر قفل، هم‌روندی و سربار عملیات را کاهش می‌دهد."
      ],
      "answer": 0,
      "explanation": "تعریف توالی‌پذیری این است که یک برنامه هم‌روند معادل یک اجرای متوالی از همان تراکنش‌ها باشد. دانه‌بندی کوچک‌تر قفل هم‌روندی را افزایش (و سربار را نیز افزایش) می‌دهد و در بیشترین سطح جدایی مشکل شبه‌داده (Phantom) رخ نمی‌دهد."
    },
    {
      "id": 157,
      "exam": 7,
      "qNum": 7,
      "page": 37,
      "topic": "concurrency-control",
      "question": "در کدام‌یک از پروتکل‌های زیر هرگز بن‌بست روی نمی‌دهد؟",
      "options": [
        "پروتکل دومرحله‌ای محافظه‌کارانه",
        "پروتکل دومرحله‌ای شدید",
        "پروتکل دومرحله‌ای دقیق (بسیار سخت)",
        "هیچ‌کدام"
      ],
      "answer": 0,
      "explanation": "در پروتکل قفل‌گذاری دومرحله‌ای محافظه‌کارانه (Conservative 2PL)، هر تراکنش پیش از شروع اجرا همه قفل‌های مورد نیاز خود را به‌صورت یکجا درخواست می‌کند و اگر همه در دسترس نباشند منتظر می‌ماند؛ بنابراین هرگز بن‌بست رخ نمی‌دهد."
    },
    {
      "id": 158,
      "exam": 7,
      "qNum": 8,
      "page": 37,
      "topic": "concurrency-control",
      "question": "در پروتکل قفل‌گذاری دومرحله‌ای، یک تراکنش برای بازیابی و به‌هنگام‌سازی یک تاپل به‌ترتیب چه نوع قفل‌هایی را باید بر روی تاپل اجرا نماید؟",
      "options": [
        "اشتراکی - انحصاری",
        "انحصاری - اشتراکی",
        "انحصاری - انحصاری",
        "اشتراکی - اشتراکی"
      ],
      "answer": 0,
      "explanation": "برای بازیابی (خواندن) تاپل به قفل اشتراکی (Shared / S-lock) و برای به‌هنگام‌سازی (نوشتن/حذف) به قفل انحصاری (Exclusive / X-lock) نیاز است."
    },
    {
      "id": 159,
      "exam": 7,
      "qNum": 9,
      "page": 37,
      "topic": "security-integrity",
      "question": "فرآیند بررسی رمز عبور یعنی فرآیند شناسایی کاربر .................. نامیده می‌شود.",
      "options": [
        "User groups",
        "Rules",
        "Authentication",
        "Clearance level"
      ],
      "answer": 2,
      "explanation": "احراز هویت (Authentication) فرآیند بررسی و تأیید هویت کاربر (مثلاً از طریق بررسی نام کاربری و رمز عبور) در سیستم است."
    },
    {
      "id": 160,
      "exam": 7,
      "qNum": 10,
      "page": 37,
      "topic": "security-integrity",
      "question": "کدام‌یک از روش‌های رمزگذاری زیر از خاصیت غیرممکن‌بودن تجزیه عوامل اول یک عدد استفاده می‌کند؟",
      "options": [
        "RSA",
        "DES",
        "AES",
        "Rijndael"
      ],
      "answer": 0,
      "explanation": "الگوریتم رمزگذاری کلید عمومی RSA بر پایه دشواری محاسباتی تجزیه اعداد صحیح بزرگ به عوامل اول استوار است."
    },
    {
      "id": 161,
      "exam": 7,
      "qNum": 11,
      "page": 37,
      "topic": "query-optimization",
      "question": "در مرحله انتخاب رویه کاندید سطح پایین کدام عوامل نقش دارند؟\nI. خوشه‌بندی فیزیکی داده‌های ذخیره‌شده\nII. مسیرهای دستیابی فیزیکی یا شاخص‌ها\nIII. توزیع مقادیر داده‌ها\nIV. طراحی منطقی پایگاه داده",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 0,
      "explanation": "بهینه‌ساز پرس‌وجو در انتخاب رویه‌های کاندید سطح پایین از اطلاعات فیزیکی و آماری کاتالوگ شامل خوشه‌بندی فیزیکی، مسیرهای دسترسی/شاخص‌ها و توزیع مقادیر داده‌ها استفاده می‌کند و طراحی منطقی پایگاه داده در این مرحله نقش ندارد."
    },
    {
      "id": 162,
      "exam": 7,
      "qNum": 12,
      "page": 37,
      "topic": "query-optimization",
      "question": "پردازش دیدها (View) در کدام مرحله پردازش پرس‌وجو انجام می‌شود؟",
      "options": [
        "تبدیل پرس‌وجو به یک فرم کانونی",
        "انتخاب روال‌های کاندید سطح پایین",
        "تبدیل پرس‌وجو به یک فرم بینابینی",
        "تولید طرح‌های اجرای پرس‌وجو"
      ],
      "answer": 2,
      "explanation": "در مرحله تبدیل پرس‌وجو به فرم بینابینی (Internal Form)، نام دیدها با تعریف آن‌ها جایگزین و پردازش دید (View resolution) انجام می‌شود."
    },
    {
      "id": 163,
      "exam": 7,
      "qNum": 13,
      "page": 38,
      "topic": "query-optimization",
      "question": "دو روش برای انتخاب طرح اجرای بهینه در پردازش یک پرس‌وجو کدام‌اند؟",
      "options": [
        "بهینه‌سازی هیوریستیک - بهینه‌سازی خودکار",
        "بهینه‌سازی خودکار - بهینه‌سازی دستی",
        "بهینه‌سازی خودکار - روش مبتنی بر هزینه",
        "روش مبتنی بر هزینه - بهینه‌سازی هیوریستیک"
      ],
      "answer": 3,
      "explanation": "انتخاب طرح اجرای بهینه پرس‌وجو معمولاً با دو رویکرد اصلی مبتنی بر هزینه (Cost-based) و اکتشافی/هیوریستیک (Heuristic) انجام می‌شود."
    },
    {
      "id": 164,
      "exam": 7,
      "qNum": 14,
      "page": 38,
      "topic": "distributed-db",
      "question": "کدام‌یک از موارد زیر در مورد سیستم‌های توزیع‌شده درست است؟\nI. در سیستم‌های توزیع‌شده هر سایت یک پایگاه داده کامل است که به‌تنهایی می‌تواند نیاز کاربران محلی خود را برطرف سازد.\nII. پایگاه داده توزیع‌شده یک پایگاه مجازی و حاصل اجتماع منطقی پایگاه داده‌های فیزیکی است.\nIII. خودمختاری خارجی (foreign autonomy) از اهداف سیستم‌های توزیع‌شده است.\nIV. سیستم توزیع‌شده نوعی مشارکت بین سیستم‌های مدیریت پایگاه داده‌های منحصربه‌فرد بر روی سایت",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 1,
      "explanation": "در سیستم‌های توزیع‌شده، یکی از اهداف اصلی خودمختاری محلی (Local Autonomy) است نه خودمختاری خارجی (Foreign Autonomy)؛ بنابراین عبارت‌های I، II و IV صحیح هستند."
    },
    {
      "id": 165,
      "exam": 7,
      "qNum": 15,
      "page": 38,
      "topic": "distributed-db",
      "question": "کدام‌یک از موارد زیر در مورد مفهوم همگن سخت در سیستم‌های توزیع‌شده درست است؟",
      "options": [
        "تمامی سیستم‌های موجود در سیستم توزیع‌شده از یک DBMS استفاده می‌کنند.",
        "هر سایت نسخه‌ای از یک DBMS واحد را اجرا می‌کند.",
        "همه سایت‌ها از یک نسخه سیستم‌عامل مشترک استفاده می‌کنند.",
        "کاربران نهایی هیچ تفاوتی در عملکرد هر یک از سایت‌ها با هم مشاهده نمی‌کنند."
      ],
      "answer": 1,
      "explanation": "در همگنی سخت (Strict Homogeneity)، هر سایت در سیستم توزیع‌شده یک نسخه مستقل از همان DBMS واحد را اجرا می‌کند."
    },
    {
      "id": 166,
      "exam": 7,
      "qNum": 16,
      "page": 38,
      "topic": "distributed-db",
      "question": "توصیف زیر در مورد کدام‌یک از اهداف سیستم‌های توزیع‌شده است؟\n«سیستمی که در آن بتوان یک رابطه مبنا را به تکه‌ها یا پاره‌ها تقسیم نمود و هر پاره مجزا بتواند در سایت‌های مختلف ذخیره شود.»",
      "options": [
        "استقلال سخت‌افزار",
        "استقلال تکرار",
        "استقلال پاره‌سازی",
        "استقلال نرم‌افزار"
      ],
      "answer": 2,
      "explanation": "استقلال پاره‌سازی (Fragmentation Independence) به این معناست که یک رابطه مبنا می‌تواند به پاره‌هایی تقسیم و در سایت‌های مختلف ذخیره شود بدون آنکه کاربر یا برنامه‌ها از این موضوع مطلع باشند."
    },
    {
      "id": 167,
      "exam": 7,
      "qNum": 17,
      "page": 38,
      "topic": "advanced-olap-xml",
      "question": "دارا بودن عبارات پیچیده در بخش WHERE مربوط به یک پرس‌وجو جزو کدام‌یک از پیچیدگی‌های تصمیم‌یار به حساب می‌آید؟",
      "options": [
        "پیچیدگی پیوند",
        "پیچیدگی تابعی",
        "پیچیدگی منطقی",
        "پیچیدگی تحلیلی"
      ],
      "answer": 2,
      "explanation": "در سیستم‌های تصمیم‌یار (DSS)، وجود شرط‌ها و عبارات منطقی پیچیده در بند WHERE (مانند ترکیب‌های تو در توی AND، OR و NOT) جزو پیچیدگی منطقی (Logical Complexity) پرس‌وجوها محسوب می‌شود."
    },
    {
      "id": 168,
      "exam": 7,
      "qNum": 18,
      "page": 38,
      "topic": "advanced-olap-xml",
      "question": "در کدام نوع شاخص‌گذاری در سیستم‌های تصمیم‌یار، به‌هنگام‌سازی ناکارآمد است؟",
      "options": [
        "شاخص B-Tree",
        "شاخص‌های تابعی",
        "شاخص‌های بیت‌نگاشت",
        "شاخص‌های بولی"
      ],
      "answer": 2,
      "explanation": "شاخص‌های بیت‌نگاشت (Bitmap Indexes) برای پرس‌وجوهای تحلیلی و ستون‌های با کاردینالیتی پایین بسیار کارآمدند، اما هنگام درج، حذف و به‌روزرسانی‌های مکرر (OLTP) به‌دلیل نیاز به قفل‌گذاری و تغییر گسترده بیت‌ها ناکارآمد می‌شوند."
    },
    {
      "id": 169,
      "exam": 7,
      "qNum": 19,
      "page": 39,
      "topic": "advanced-olap-xml",
      "question": "کدام گزینه در مقایسه MOLAP و ROLAP درست است؟\nI. با افزایش حجم داده‌ها کارایی ROLAP کاهش می‌یابد.\nII. MOLAP محاسبات سریعی را ارائه می‌دهد.\nIII. ROLAP ویژگی‌های توسعه‌پذیری و هم‌روندی را فراهم می‌کند.\nIV. ROLAP عملکردهای بیشتری را نسبت به MOLAP ارائه می‌دهد.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 3,
      "explanation": "MOLAP به‌دلیل ذخیره‌سازی چندبعدی از پیش محاسبه‌شده محاسبات سریع‌تری دارد، در حالی که ROLAP مقیاس‌پذیری، هم‌روندی و قابلیت‌های بیشتری برای حجم بالای داده‌ها ارائه می‌دهد؛ بنابراین II، III و IV درست هستند.",
      "note": "در مورد گزاره IV، ممکن است در برخی منابع تفاوت قابلیت‌های تحلیلی MOLAP و ROLAP برعکس تعبیر شود، اما در این آزمون کلید رسمی گزینه د است."
    },
    {
      "id": 170,
      "exam": 7,
      "qNum": 20,
      "page": 39,
      "topic": "advanced-olap-xml",
      "question": "پایگاه داده زمانمند (Temporal) به‌عنوان توسعه کدام‌یک از بانک‌های اطلاعاتی زیر مناسب‌تر است؟",
      "options": [
        "شیءگرا",
        "منطق‌گرا",
        "رابطه‌ای",
        "شیء-رابطه‌ای"
      ],
      "answer": 2,
      "explanation": "در رویکرد کلاسیک دیت (Date)، پایگاه داده زمانمند (Temporal Database) عمدتاً به‌عنوان توسعه مدل رابطه‌ای (Relational Model) مطرح و فرمول‌بندی شده است."
    },
    {
      "id": 171,
      "exam": 7,
      "qNum": 21,
      "page": 39,
      "topic": "advanced-olap-xml",
      "question": "مشکل اساسی در مورد پایگاه داده زمانمند که برای حل آن از نوع داده interval استفاده می‌شود چیست؟",
      "options": [
        "پیچیدگی در ساختار فرهنگ داده",
        "کندی اجرای پرس‌وجوها",
        "پیچیدگی پرس‌وجوها و محدودیت‌ها",
        "عدم پشتیبانی عملگرهای پایگاه داده رابطه‌ای از داده‌های زمانمند"
      ],
      "answer": 2,
      "explanation": "بدون نوع داده بازه زمانی (interval)، بیان شرط‌ها، محدودیت‌های جامعیتی (مانند جلوگیری از هم‌پوشانی) و پرس‌وجوهای زمانمند با دو ستون مجزای شروع و پایان بسیار پیچیده می‌شود."
    },
    {
      "id": 172,
      "exam": 7,
      "qNum": 22,
      "page": 39,
      "topic": "advanced-olap-xml",
      "question": "کدام‌یک از گزینه‌های زیر درست است؟",
      "options": [
        "زنجیره پس‌رو از مقدمات فرمول به تالی (نتیجه) می‌رسد و زنجیره پیش‌رو برعکس.",
        "حساب گزاره‌ای زیرمجموعه‌ای از حساب مسندات است و برخلاف آن شامل سورها و متغیرها نیست.",
        "کاربرد حساب مسندات کمتر از حساب گزاره‌ای است.",
        "هر wff در حساب گزاره‌ای می‌تواند به شکل clause تبدیل شود."
      ],
      "answer": 1,
      "explanation": "حساب گزاره‌ای (Propositional Calculus) زیرمجموعه حساب مسندات (Predicate Calculus) است که فاقد سورها (∀، ∃) و متغیرها می‌باشد؛ در زنجیره پیش‌رو از مقدمات به نتیجه می‌رسیم و گزینه ۱ برعکس گفته است.",
      "note": "اگرچه هر wff در حساب گزاره‌ای نیز می‌تواند به فرم clause تبدیل شود، در کلید منبع این سؤال گزینه ب به‌عنوان پاسخ صحیح مشخص شده است."
    },
    {
      "id": 173,
      "exam": 7,
      "qNum": 23,
      "page": 39,
      "topic": "advanced-olap-xml",
      "question": "یک کلوز (clause) به صورت زیر است. در چه صورتی آن را می‌توان به‌عنوان اصل موضوع استنتاجی (ground axiom) در نظر گرفت؟\nA1 AND A2 ... AND Am ---> B1 OR B2 ... OR Bn",
      "options": [
        "m=0, n=1",
        "m=1, n=0",
        "m=1, n=1",
        "m>0, n=1"
      ],
      "answer": 0,
      "explanation": "هنگامی که m=0 و n=1 باشد، کلوز تنها شامل یک گزاره نتیجه‌ای بدون مقدمه است که در پایگاه داده استنتاجی (و در صورت نداشتن متغیر) یک واقعیت یا اصل موضوع استنتاجی (ground axiom / fact) نامیده می‌شود."
    },
    {
      "id": 174,
      "exam": 7,
      "qNum": 24,
      "page": 39,
      "topic": "advanced-olap-xml",
      "question": "کدام عوامل در کارایی سیستم‌های شیءگرا دخالت دارند؟",
      "options": [
        "خوشه‌بندی - حافظه نهان",
        "حافظه نهان - جایگزینی",
        "خوشه‌بندی - حافظه نهان - جایگزینی",
        "خوشه‌بندی - حافظه نهان - جایگزینی - سرورها"
      ],
      "answer": 2,
      "explanation": "سه عامل اصلی مؤثر در کارایی سیستم‌های پایگاه داده شیءگرا عبارت‌اند از خوشه‌بندی فیزیکی اشیاء (Clustering)، حافظه نهان (Caching) و سیاست جایگزینی/مدیریت بافر و تغییر ارجاعات (Swizzling/Replacement)."
    },
    {
      "id": 175,
      "exam": 8,
      "qNum": 1,
      "page": 41,
      "topic": "recovery-storage",
      "question": "کدام‌یک از موارد زیر خرابی محلی است؟",
      "options": [
        "قطع برق",
        "خرابی هد دیسک",
        "خرابی سطح دیسک",
        "سرریز شدن محاسبات"
      ],
      "answer": 3,
      "explanation": "سرریز محاسباتی (Arithmetic Overflow) یک خطای محلی (Local Failure / Transaction Failure) در سطح یک تراکنش است، در حالی که قطع برق خرابی سیستمی و خرابی هد یا سطح دیسک خرابی رسانه‌ای محسوب می‌شوند."
    },
    {
      "id": 176,
      "exam": 8,
      "qNum": 2,
      "page": 41,
      "topic": "recovery-storage",
      "question": "اگر تراکنشی بعد از نقطه وارسی (check point) عمل تثبیت (commit) داشته باشد، در صورت خرابی سیستم کدام‌یک از کارهای زیر انجام می‌گیرد؟",
      "options": [
        "Undo انجام می‌شود.",
        "Redo انجام می‌شود.",
        "کار خاصی انجام نمی‌گیرد.",
        "Rollback انجام می‌شود."
      ],
      "answer": 1,
      "explanation": "تراکنشی که پس از آخرین نقطه وارسی تثبیت (Commit) شده است ممکن است تغییراتش هنوز روی دیسک نوشته نشده باشد؛ بنابراین هنگام بازیابی باید Redo شود."
    },
    {
      "id": 177,
      "exam": 8,
      "qNum": 3,
      "page": 41,
      "topic": "transactions-acid",
      "question": "عبارت زیر بیانگر کدام خاصیت از خواص ACID است؟\n«تراکنش بانک اطلاعاتی را از حالتی پایدار به حالت پایدار دیگری می‌برد، بدون اینکه نیازی باشد در نقاط میانی پایداری بانک اطلاعاتی حفظ شود.»",
      "options": [
        "تجزیه‌ناپذیری (Atomicity)",
        "سازگاری (Consistency)",
        "جدایی (Isolation)",
        "ماندگاری (Durability)"
      ],
      "answer": 1,
      "explanation": "خاصیت سازگاری (Consistency / Correctness) تضمین می‌کند هر تراکنش پایگاه داده را از یک حالت سازگار و معتبر به یک حالت سازگار و معتبر دیگر منتقل کند."
    },
    {
      "id": 178,
      "exam": 8,
      "qNum": 4,
      "page": 41,
      "topic": "recovery-storage",
      "question": "رکورد Checkpoint در ترمیم، شامل چه اطلاعاتی هست؟",
      "options": [
        "لیست تراکنش‌های پایان‌یافته",
        "لیست تمام تراکنش‌هایی است که در زمان نوشتن نقطه بازرسی، در حال اجرا می‌باشند.",
        "لیست تمام تراکنش‌های COMMIT شده",
        "لیست تمام تراکنش‌ها"
      ],
      "answer": 1,
      "explanation": "رکورد نقطه وارسی (Checkpoint) در فایل لاگ شامل فهرست همه تراکنش‌هایی است که در لحظه ثبت نقطه وارسی هنوز فعال (در حال اجرا) هستند."
    },
    {
      "id": 179,
      "exam": 8,
      "qNum": 5,
      "page": 41,
      "topic": "concurrency-control",
      "question": "مهم‌ترین مشکل تکنیک قفل‌گذاری چیست؟",
      "options": [
        "بن‌بست",
        "توالی‌ناپذیری",
        "ناپایداری",
        "ناسازگاری"
      ],
      "answer": 0,
      "explanation": "بزرگ‌ترین مشکل روش قفل‌گذاری بروز بن‌بست (Deadlock) است که در آن دو یا چند تراکنش در انتظار آزادشدن قفل‌های یکدیگر به‌صورت چرخه‌ای متوقف می‌شوند."
    },
    {
      "id": 180,
      "exam": 8,
      "qNum": 6,
      "page": 41,
      "topic": "concurrency-control",
      "question": "کدام عبارت صحیح هست؟\nI. گراف انتظار به کشف بن‌بست کمک می‌کند.\nII. وجود دور در گراف انتظار به معنی بروز بن‌بست است.\nIII. استفاده از گراف انتظار جزو تکنیک‌های پیشگیری از بن‌بست است.\nIV. بررسی متناوب درخواست‌های قفل‌شده و مهلت زمانی دو روش برای پیشگیری از بن‌بست می‌باشند.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 1,
      "explanation": "گراف انتظار (Wait-for Graph) یک روش کشف بن‌بست (Deadlock Detection) است نه پیشگیری از آن (III غلط)؛ وجود دور در آن نشانگر بن‌بست است (I و II صحیح) و با احتساب کلید منبع IV نیز صحیح در نظر گرفته شده است.",
      "note": "از نظر علمی مهلت زمانی (Timeout) و بررسی متناوب درخواست‌ها جزو روش‌های کشف/رفع بن‌بست هستند نه پیشگیری، اما در کلید رسمی سؤال گزینه ب (I, II, IV) انتخاب شده است."
    },
    {
      "id": 181,
      "exam": 8,
      "qNum": 7,
      "page": 42,
      "topic": "concurrency-control",
      "question": "کدام گزینه جزو معیارهای انتخاب یک تراکنش به‌عنوان قربانی برای خروج از بن‌بست است؟\nI. داشتن کمترین تعداد قفل‌ها\nII. داشتن قفل S\nIII. دارا بودن عملیات کمتر در پایگاه داده\nIV. نیاز به زمان بیشتر برای اتمام",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 2,
      "explanation": "برای کمینه‌کردن هزینه واگرد در حل بن‌بست، معمولاً تراکنشی قربانی انتخاب می‌شود که قفل‌های کمتری دارد (I)، عملیات کمتری روی پایگاه داده انجام داده (III) و زمان بیشتری تا اتمام لازم دارد (IV)."
    },
    {
      "id": 182,
      "exam": 8,
      "qNum": 8,
      "page": 42,
      "topic": "transactions-acid",
      "question": "در اجرای متوالی تراکنش‌ها کدام‌یک از مسائل زیر رخ می‌دهد؟",
      "options": [
        "Lost Update",
        "Transaction Failure",
        "Inconsistent Analysis",
        "Uncommitted Dependency"
      ],
      "answer": 1,
      "explanation": "سه مورد Lost Update، Inconsistent Analysis و Uncommitted Dependency ناشی از اجرای هم‌روند هستند و فقط شکست تراکنش (Transaction Failure) در اجرای متوالی نیز ممکن است رخ دهد."
    },
    {
      "id": 183,
      "exam": 8,
      "qNum": 9,
      "page": 42,
      "topic": "security-integrity",
      "question": "کدام مورد درباره کنترل محتاطانه صحیح است؟\nI. دارای حقوق دستیابی متفاوت است.\nII. محدودیت ارثی ندارد.\nIII. قابل انعطاف است.\nIV. خیلی دقیق نیست.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 2,
      "explanation": "کنترل دسترسی اختیاری/محتاطانه (Discretionary Access Control) انعطاف‌پذیر است و حقوق دسترسی متفاوت برای کاربران تعریف می‌کند، اما دارای محدودیت‌های ذاتی (از جمله آسیب‌پذیری در برابر انتشار غیرمجاز اطلاعات) است و مانند کنترل اجباری سخت‌گیرانه نیست."
    },
    {
      "id": 184,
      "exam": 8,
      "qNum": 10,
      "page": 42,
      "topic": "security-integrity",
      "question": "کدام مورد از مشکلات بانک اطلاعاتی آماری محسوب می‌شود؟",
      "options": [
        "امکان حدس زدن اطلاعات محرمانه در آن وجود دارد.",
        "اطلاعات آن تجمیعی است.",
        "چک کردن عدد اصلی برای پاسخ‌گویی به تقاضاها زمان‌بر است.",
        "به تقاضاهای انفرادی پاسخ نمی‌دهد."
      ],
      "answer": 0,
      "explanation": "در پایگاه داده‌های آماری با وجود پاسخ‌گویی صرفاً تجمیعی، ممکن است مهاجم با ترکیب چند پرس‌وجوی آماری (Inference Attack) اطلاعات محرمانه فردی را استنتاج یا حدس بزند."
    },
    {
      "id": 185,
      "exam": 8,
      "qNum": 11,
      "page": 43,
      "topic": "security-integrity",
      "question": "در طرح RSA:",
      "options": [
        "الگوریتم سریع شناخته‌شده‌ای برای اینکه تشخیص دهد عدد خاصی اول هست یا خیر، وجود دارد ولی الگوریتم سریع شناخته‌شده‌ای برای اینکه عوامل اول یک عدد مرکب را پیدا کند، وجود ندارد.",
        "الگوریتم سریع شناخته‌شده‌ای برای اینکه تشخیص دهد عدد خاصی اول هست یا خیر، وجود دارد و همچنین الگوریتم سریع شناخته‌شده‌ای برای اینکه عوامل اول یک عدد مرکب را پیدا کند، نیز وجود دارد.",
        "الگوریتم سریع شناخته‌شده‌ای برای اینکه تشخیص دهد عدد خاصی اول هست یا خیر، وجود ندارد و همچنین الگوریتم سریع شناخته‌شده‌ای برای اینکه عوامل اول یک عدد مرکب را پیدا کند، وجود ندارد.",
        "الگوریتم سریع شناخته‌شده‌ای برای اینکه تشخیص دهد عدد خاصی اول هست یا خیر، وجود ندارد ولی الگوریتم سریع شناخته‌شده‌ای برای اینکه عوامل اول یک عدد مرکب را پیدا کند، وجود دارد."
      ],
      "answer": 0,
      "explanation": "امنیت RSA بر این عدم تقارن محاسباتی استوار است که آزمون اول‌بودن اعداد بزرگ سریع است، اما تجزیه اعداد مرکب بزرگ به عوامل اول در زمان چندجمله‌ای الگوریتم شناخته‌شده‌ای ندارد."
    },
    {
      "id": 186,
      "exam": 8,
      "qNum": 12,
      "page": 43,
      "topic": "query-optimization",
      "question": "فرآیند انتخاب یک یا چند رویه کاندید با استفاده از اطلاعات موجود در کاتالوگ برای پیاده‌سازی هر یک از عملیات سطح پایین در عبارت پرس‌وجو چه نام دارد؟",
      "options": [
        "choose the cheapest",
        "access path selection",
        "cost formula",
        "convert to canonical form"
      ],
      "answer": 1,
      "explanation": "مرحله انتخاب مسیر دستیابی (Access Path Selection) با تکیه بر آمار و اطلاعات فیزیکی کاتالوگ، رویه‌های کاندید را برای پیاده‌سازی هر عملیات سطح پایین انتخاب می‌کند."
    },
    {
      "id": 187,
      "exam": 8,
      "qNum": 13,
      "page": 43,
      "topic": "query-optimization",
      "question": "در کدام‌یک از روش‌ها تعداد صفحاتی که باید خوانده شود (m/Pr) + (n/Ps) هست؟",
      "options": [
        "Hash lookup",
        "Index lookup",
        "Merge",
        "Brute force"
      ],
      "answer": 2,
      "explanation": "در روش پیوند ادغامی (Sort-Merge Join) با فرض مرتب‌بودن دو رابطه، هر صفحه از رابطه اول (m/Pr صفحه) و رابطه دوم (n/Ps صفحه) تنها یک‌بار خوانده می‌شود؛ پس هزینه کل برابر (m/Pr) + (n/Ps) است."
    },
    {
      "id": 188,
      "exam": 8,
      "qNum": 14,
      "page": 43,
      "topic": "query-optimization",
      "question": "هدف اصلی فرآیند بهینه‌ساز چیست؟",
      "options": [
        "انجام ضرب دکارتی و حداقل نگه‌داشتن تعداد سطرها",
        "اجتناب از ضرب دکارتی و حداکثر نگه‌داشتن تعداد سطرها",
        "حداقل نگه‌داشتن ضرب دکارتی و حداقل نگه‌داشتن تعداد سطرها",
        "اجتناب از ضرب دکارتی و مناسب نگه‌داشتن تعداد سطرها"
      ],
      "answer": 2,
      "explanation": "بهینه‌ساز پرس‌وجو تلاش می‌کند از ضرب دکارتی تا حد ممکن جلوگیری کند (آن را حداقل نگه دارد) و اندازه نتایج میانی (تعداد سطرها) را کمینه سازد."
    },
    {
      "id": 189,
      "exam": 8,
      "qNum": 15,
      "page": 43,
      "topic": "distributed-db",
      "question": "بزرگ‌ترین عیب سیستم‌های توزیع‌شده چیست؟ این پیچیدگی مربوط به چه مسئله‌ای است؟",
      "options": [
        "پیچیدگی تکنیکی / مسئله پیاده‌سازی",
        "پیچیدگی تکنیکی / مسئله کاربران",
        "پیچیدگی فیزیکی / مسئله پیاده‌سازی",
        "پیچیدگی فیزیکی / مسئله کاربران"
      ],
      "answer": 0,
      "explanation": "مهم‌ترین عیب سیستم‌های پایگاه داده توزیع‌شده پیچیدگی فنی (تکنیکی) بالای آن‌هاست که در سطح پیاده‌سازی سیستم وجود دارد و باید از دید کاربران پنهان بماند."
    },
    {
      "id": 190,
      "exam": 8,
      "qNum": 16,
      "page": 43,
      "topic": "distributed-db",
      "question": "انواع پاره‌پاره شدن کدام است؟ و به‌ترتیب متناظر با کدام عملیات هستند؟",
      "options": [
        "افقی و عمودی / عملیات گزینش و پرتو",
        "افقی و مورب / عملیات اجتماع و الحاق",
        "افقی و عمودی / عملیات گزینش و الحاق",
        "افقی و مورب / عملیات گزینش و پرتو"
      ],
      "answer": 0,
      "explanation": "دو نوع اصلی پاره‌سازی عبارت‌اند از افقی (متناظر با عملگر گزینش یا Restrict/Select) و عمودی (متناظر با عملگر پرتو یا Project)."
    },
    {
      "id": 191,
      "exam": 8,
      "qNum": 17,
      "page": 44,
      "topic": "distributed-db",
      "question": "کدام‌یک از موارد زیر از اهداف سیستم‌های توزیع‌شده است؟\nI. خودمختاری خارجی (foreign autonomy)\nII. عملکرد مداوم (continuous operation)\nIII. استقلال مکانی (location independence)\nIV. استقلال پاره‌سازی (Fragmentation independence)",
      "options": [
        "(I, II, IV)",
        "(II, III, IV)",
        "(I, III, IV)",
        "(I, II, III)"
      ],
      "answer": 1,
      "explanation": "عملکرد مداوم، استقلال مکانی و استقلال پاره‌سازی از اهداف دوازده‌گانه دیت برای سیستم‌های توزیع‌شده هستند؛ خودمختاری خارجی هدف نیست بلکه خودمختاری محلی (local autonomy) مدنظر است."
    },
    {
      "id": 192,
      "exam": 8,
      "qNum": 18,
      "page": 44,
      "topic": "advanced-olap-xml",
      "question": "کدام‌یک از موارد زیر در رابطه با هدف ایجاد انبار داده در بانک اطلاعات تصمیم‌یار درست‌تر است؟",
      "options": [
        "نیاز به یک مخزن داده و نیاز به سیستم‌های عملیاتی",
        "نیاز به یک مخزن داده و سازگار و بدون تأثیر سیستم‌های عملیاتی",
        "نیاز به یک مخزن داده فرّار",
        "نیاز به یک مخزن داده ثابت در طول زمان"
      ],
      "answer": 1,
      "explanation": "انبار داده (Data Warehouse) یک مخزن داده یکپارچه، سازگار، غیرفرّار و دارای تاریخچه زمانی است که به‌صورت مجزا ایجاد می‌شود تا پرس‌وجوهای تحلیلی بر کارایی سیستم‌های عملیاتی تأثیر نگذارند."
    },
    {
      "id": 193,
      "exam": 8,
      "qNum": 19,
      "page": 44,
      "topic": "query-optimization",
      "question": "توصیف زیر در مورد کدام‌یک از شاخص‌ها مناسب‌تر است؟\n«اساساً، هر مدخل این شاخص به‌جای اشاره به سطرهای یک جدول، اشاره به سطرهای چندین جدول دارد. این نوع شاخص می‌تواند کارایی پیوند و بررسی محدودیت‌های جامعیتی پایگاه داده‌ها را بهبود بخشد.»",
      "options": [
        "شاخص چند جدولی",
        "شاخص بیت‌نگاشت",
        "شاخص درهم",
        "شاخص بولی"
      ],
      "answer": 0,
      "explanation": "شاخص چندجدولی یا پیوندی (Join Index / Multi-table Index) با نگهداری اشاره‌گرهایی به سطرهای مرتبط از چند جدول مختلف، عملیات پیوند (Join) و کنترل محدودیت‌های جامعیتی را سرعت می‌بخشد."
    },
    {
      "id": 194,
      "exam": 8,
      "qNum": 20,
      "page": 44,
      "topic": "normalization-design",
      "question": "کدام‌یک به شکل نرمال ششم (6NF) بیشتر مربوط می‌شود؟",
      "options": [
        "تجزیه افقی",
        "تجزیه عمودی",
        "PACK و UNPACK",
        "محدودیت‌های جامعیتی"
      ],
      "answer": 1,
      "explanation": "شکل نرمال ششم (6NF) مربوط به تجزیه عمودی یک متغیر رابطه‌ای به اجزای غیرقابل‌تجزیه (متشکل از کلید کاندید و حداکثر یک صفت غیرکلید) است که به‌ویژه در پایگاه داده‌های زمانمند کاربرد دارد."
    },
    {
      "id": 195,
      "exam": 8,
      "qNum": 21,
      "page": 44,
      "topic": "advanced-olap-xml",
      "question": "اگر عملگرهای COLLAPSE و EXPAND بانک اطلاعاتی زمانی (Temporal) کتاب دیت را با C و E نمایش دهیم آنگاه کدام‌یک از گزاره‌های زیر درست است؟",
      "options": [
        "E(C(r)) ≡ E(r)",
        "E(C(r)) ≡ C(r)",
        "C(E(r)) ≡ r",
        "E(C(r)) ≡ r"
      ],
      "answer": 0,
      "explanation": "در نظریه پایگاه داده‌های زمانمند دیت، بازکردن (EXPAND) یک رابطه فشرده‌شده (COLLAPSE) همان نتیجه بازکردن رابطه اصلی را می‌دهد: E(C(r)) ≡ E(r)."
    },
    {
      "id": 196,
      "exam": 8,
      "qNum": 22,
      "page": 44,
      "topic": "advanced-olap-xml",
      "question": "پرس‌وجوی بازگشتی در کدام‌یک از انواع سیستم‌های مدیریت بانک اطلاعاتی زیر بهتر حمایت می‌شود؟",
      "options": [
        "رابطه‌ای",
        "شیءگرا",
        "منطق‌گرا",
        "شیء/رابطه‌ای"
      ],
      "answer": 2,
      "explanation": "سیستم‌های مدیریت پایگاه داده منطق‌گرا (استنتاجی / Deductive DBMS) به‌دلیل استفاده از قوانین منطقی و حساب محمولات، پشتیبانی ذاتی و طبیعی از پرس‌وجوهای بازگشتی دارند."
    },
    {
      "id": 197,
      "exam": 8,
      "qNum": 23,
      "page": 45,
      "topic": "advanced-olap-xml",
      "question": "کدام‌یک از ویژگی‌های DBMS استنتاجی هست؟\nI. از نمای proof-theoretic بانک اطلاعات پشتیبانی می‌کند.\nII. قادر به استنتاج یا استنباط حقایق موجود در بانک اطلاعات extensional است.\nIII. بانک اطلاعات extensional و intensional روی‌هم بانک اطلاعات استنتاجی را تشکیل می‌دهند.\nIV. DBMS بانک اطلاعاتی را اجرا می‌کند نه استنتاج‌ها را.",
      "options": [
        "(I, II, IV)",
        "(II, III, IV)",
        "(I, III, IV)",
        "(I, II, III)"
      ],
      "answer": 3,
      "explanation": "پایگاه داده استنتاجی (Deductive DB) از دیدگاه proof-theoretic پشتیبانی می‌کند، از ترکیب بخش extensional (حقایق) و intensional (قواعد) تشکیل می‌شود و قادر به استنتاج حقایق جدید است؛ بنابراین I، II و III صحیح هستند."
    },
    {
      "id": 198,
      "exam": 8,
      "qNum": 24,
      "page": 45,
      "topic": "advanced-olap-xml",
      "question": "سیستم‌های مدیریت بانک اطلاعاتی شیء/رابطه‌ای برای کاربرد با داده ........... به پرس‌وجوهای پیش‌بینی‌نشده، مناسب‌تر است.",
      "options": [
        "ساده و نیاز",
        "پیچیده و نیاز",
        "پیچیده و بدون نیاز",
        "ساده و بدون نیاز"
      ],
      "answer": 1,
      "explanation": "پایگاه داده‌های شیء-رابطه‌ای (ORDBMS) برای کاربردهایی مناسب‌اند که هم دارای داده‌های پیچیده هستند و هم به پرس‌وجوهای پیش‌بینی‌نشده (Ad-hoc queries) نیاز دارند."
    },
    {
      "id": 199,
      "exam": 8,
      "qNum": 25,
      "page": 45,
      "topic": "advanced-olap-xml",
      "question": "از نظر دیت، کدام‌یک از مفاهیم زیر در یک مدل شیءگرا اساسی نیست؟",
      "options": [
        "شناسه شیء",
        "پیغام",
        "کلاس",
        "متد"
      ],
      "answer": 0,
      "explanation": "در دیدگاه انتقادی دیت (C. J. Date) درباره مدل شیءگرا، شناسه شیء (OID) مفهومی اساسی و ضروری برای مدل‌سازی داده نیست و بهتر است هویت رکوردها بر پایه مقادیر و کلیدهای منطقی باشد.",
      "note": "کلید رسمی سؤال گزینه الف (شناسه شیء) را به‌عنوان پاسخ صحیح اعلام کرده است."
    },
    {
      "id": 200,
      "exam": 9,
      "qNum": 1,
      "page": 47,
      "topic": "transactions-acid",
      "question": "دستور Rollback ضمنی توسط چه مرجعی صادر می‌شود؟",
      "options": [
        "کاربر نهایی یا اپراتور کامپیوتر",
        "برنامه‌نویس کاربردی",
        "سیستم DBMS",
        "مدیر سیستم بانک اطلاعاتی"
      ],
      "answer": 2,
      "explanation": "Rollback صریح توسط برنامه کاربردی صادر می‌شود، اما Rollback ضمنی (مثلاً هنگام وقوع خطا، بن‌بست یا قطع سیستم) به‌صورت خودکار توسط خود DBMS اجرا می‌شود."
    },
    {
      "id": 201,
      "exam": 9,
      "qNum": 2,
      "page": 47,
      "topic": "transactions-acid",
      "question": "کدام مورد از موارد زیر صحیح است؟\nI. پایگاه داده‌های کوچک (غیر اشتراکی، تک کاربر) یا اصلاً از پایگاه داده پشتیبانی نمی‌کنند و یا خیلی کم پشتیبانی می‌کنند.\nII. سازگاری توسط DBMS اجرا می‌شود و همیشه پایگاه داده را از یک وضع درست به وضع درست دیگری انتقال می‌دهد.\nIII. درستی یا صحت باید در سراسر اجرای تراکنش حفظ شود.\nIV. فایل ثبت باید قبل از اینکه پردازش به‌طور کامل ثبت گردد، به‌صورت فیزیکی نوشته‌شده باشد که به آن قاعده نوشتن پیش رس فایل ثبت گویند.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 1,
      "explanation": "درستی (Consistency) ممکن است در میانه اجرای یک تراکنش موقتاً نقض شود و تنها در ابتدا و پس از پایان کامل تراکنش باید برقرار باشد؛ بنابراین گزاره III نادرست و گزینه (I, II, IV) صحیح است."
    },
    {
      "id": 202,
      "exam": 9,
      "qNum": 3,
      "page": 47,
      "topic": "transactions-acid",
      "question": "سیستم‌ها اجازه نمی‌دهند یک تراکنش، تغییرات در بانک اطلاعاتی (یا متغیر رابطه‌ای یا ...) را به‌طور انفرادی بپذیرد. مگر اینکه تغییرات در سایر بانک‌های اطلاعاتی (یا متغیر رابطه‌ای یا...) پذیرفته شوند. این ویژگی با کدام‌یک از خواص ACID برخورد (ناسازگاری) دارد؟",
      "options": [
        "تجزیه‌ناپذیری (Atomicity)",
        "صحت یا درستی (Correctness)",
        "جدایی (Isolation)",
        "ماندگاری (Durability)"
      ],
      "answer": 0,
      "explanation": "مفهوم «همه یا هیچ» میان چند تغییر (پذیرش همه تغییرات یا عدم پذیرش همه آن‌ها) مربوط به ویژگی تجزیه‌ناپذیری (Atomicity) است.",
      "note": "در صورت سؤال احتمالاً به دلیل ترجمه یا تایپ، به‌جای «مربوط است / سازگاری دارد»، عبارت «برخورد (ناسازگاری) دارد» نوشته شده است."
    },
    {
      "id": 203,
      "exam": 9,
      "qNum": 4,
      "page": 47,
      "topic": "transactions-acid",
      "question": "حداکثر نبودن سطح جداسازی باعث کدام مورد می‌شود؟",
      "options": [
        "تضمین cascade-free",
        "recover",
        "تضمین ایزوله بودن تراکنش‌ها",
        "افزایش همزمانی"
      ],
      "answer": 3,
      "explanation": "کاهش سطح جداسازی (Isolation Level) محدودیت‌های هم‌روندی و قفل‌گذاری را کمتر می‌کند و در نتیجه باعث افزایش همزمانی (البته با ریسک بروز برخی ناهنجاری‌ها) می‌شود."
    },
    {
      "id": 204,
      "exam": 9,
      "qNum": 5,
      "page": 47,
      "topic": "transactions-acid",
      "question": "در اجرای متوالی تراکنش‌ها کدام‌یک از مسائل زیر رخ می‌دهد؟",
      "options": [
        "Lost Update",
        "Transaction Failure",
        "Inconsistent Analysis",
        "Uncommitted Dependency"
      ],
      "answer": 1,
      "explanation": "مسائل Lost Update، Uncommitted Dependency و Inconsistent Analysis ناشی از اجرای همروند هستند و در اجرای متوالی رخ نمی‌دهند؛ اما خطای تراکنش (Transaction Failure) در اجرای متوالی نیز ممکن است رخ دهد."
    },
    {
      "id": 205,
      "exam": 9,
      "qNum": 6,
      "page": 48,
      "topic": "concurrency-control",
      "question": "کدام‌یک از گزاره‌های زیر درست است:\nI. اگر تراکنش ۱ قفل انحصاری را بر روی یک چندتایی داشته باشد، آنگاه تراکنش دیگری مثل ۲ نمی‌تواند بر آن قفل دیگری ایجاد نماید\nII. اگر تراکنش ۱ قفل اشتراکی را بر روی یک چندتایی داشته باشد، آنگاه تراکنش دیگری مثل ۲ نمی‌تواند بر آن قفل انحصاری ایجاد نماید\nIII. اگر تراکنش ۱ قفل انحصاری را بر روی یک چندتایی داشته باشد، آنگاه تراکنش دیگری مثل ۲ می‌تواند بر آن قفل انحصاری ایجاد نماید\nIV. اگر تراکنش ۱ قفل اشتراکی را بر روی یک چندتایی داشته باشد، آنگاه تراکنش دیگری مثل ۲ می‌تواند بر آن قفل اشتراکی ایجاد نماید",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 1,
      "explanation": "قفل انحصاری (X) با هیچ قفل دیگری سازگار نیست و قفل اشتراکی (S) تنها با قفل اشتراکی سازگار است؛ لذا گزاره III نادرست و (I, II, IV) صحیح است."
    },
    {
      "id": 206,
      "exam": 9,
      "qNum": 7,
      "page": 48,
      "topic": "concurrency-control",
      "question": "در ماتریس سازگاری پروتکل multiple granularity برای کنترل هم‌روندی کدام گزینه درست است؟",
      "options": [
        "قفل SIX با قفل IX سازگار است.",
        "قفل IS با قفل S ناسازگار است.",
        "قفل SIX با قفل SIX سازگار است",
        "قفل IX با قفل IX سازگار است."
      ],
      "answer": 3,
      "explanation": "در پروتکل دانه‌بندی چندگانه، قفل‌های قصدی IX با یکدیگر سازگار هستند زیرا ممکن است روی زیرگره‌های متفاوتی اعمال شوند، اما SIX با IX و SIX ناسازگار است و IS با S سازگار است."
    },
    {
      "id": 207,
      "exam": 9,
      "qNum": 8,
      "page": 48,
      "topic": "security-integrity",
      "question": "کدام‌یک از مفاهیم زیر در رابطه با کلید عمومی درست است؟",
      "options": [
        "کلید رمزگشایی متناظر، سری نگهداشته نمی‌شود.",
        "الگوریتم رمزگذاری و کلید رمزگذاری در اختیار همه قرار دارد.",
        "الگوریتم سریع شناخته‌شده‌ای وجود ندارد که مشخص کند عدد خاصی اول است یا خیر.",
        "الگوریتم سریع شناخته‌شده‌ای برای یافتن عوامل اول یک عدد مرکب (غیراول) وجود دارد."
      ],
      "answer": 1,
      "explanation": "در رمزنگاری کلید عمومی، الگوریتم رمزگذاری و کلید عمومی (رمزگذاری) در دسترس همه قرار می‌گیرد، اما کلید خصوصی (رمزگشایی) محرمانه نگه داشته می‌شود."
    },
    {
      "id": 208,
      "exam": 9,
      "qNum": 9,
      "page": 48,
      "topic": "security-integrity",
      "question": "کدام گزینه در مورد کنترل محتاطانه و کنترل اجباری صحیح است؟",
      "options": [
        "در کنترل محتاطانه کاربر معمولاً حقوق یکسانی روی اشیاء دارد و در کنترل اجباری هر کاربر با یک سطح محرمانگی مشخص می‌شود.",
        "در کنترل محتاطانه کاربر معمولاً حقوق متفاوتی روی اشیاء دارد و در کنترل اجباری هر شیء با یک سطح محرمانگی مشخص می‌شود.",
        "در کنترل‌های محتاطانه و اجباری کاربر حقوق یکسانی روی اشیاء دارند ولی برخلاف کنترل اجباری، در کنترل محتاطانه هر کاربر با یک سطح محرمانگی مشخص می‌شود.",
        "در کنترل اجباری کاربر معمولاً حقوق متفاوتی روی اشیاء دارد و در کنترل محتاطانه هر شیء با یک سطح محرمانگی مشخص می‌شود."
      ],
      "answer": 1,
      "explanation": "در کنترل دسترسی اختیاری/محتاطانه (DAC) کاربران می‌توانند حقوق دسترسی متفاوتی روی اشیاء مختلف داشته باشند، ولی در کنترل اجباری (MAC) هر شیء و هر کاربر دارای سطح طبقه‌بندی/محرمانگی مشخصی است."
    },
    {
      "id": 209,
      "exam": 9,
      "qNum": 10,
      "page": 49,
      "topic": "security-integrity",
      "question": "منظور از سیستم‌های ایمن چند سطحی چیست؟",
      "options": [
        "سیستم‌هایی که از کنترل اختیاری استفاده می‌کنند.",
        "سیستم‌هایی که از کنترل اجباری استفاده می‌کنند.",
        "سیستم‌هایی که هم از کنترل اختیاری و هم از کنترل چند سطحی استفاده می‌کنند.",
        "سیستم‌هایی که جهت برقراری امنیت نیازمند یک اثبات ریاضی است."
      ],
      "answer": 1,
      "explanation": "سیستم‌های ایمن چندسطحی (MLS) بر مبنای کنترل دسترسی اجباری (MAC) عمل می‌کنند و برچسب‌های امنیتی چندسطحی به کاربران و داده‌ها تخصیص می‌دهند."
    },
    {
      "id": 210,
      "exam": 9,
      "qNum": 11,
      "page": 49,
      "topic": "query-optimization",
      "question": "شکستن پرسش حاوی چندین متغیر بازه‌ای، به دنباله‌ای از پرسش کوچک‌تر که هرکدام شامل یک یا دو متغیر بازه‌ای است، چه نام دارد؟",
      "options": [
        "جداسازی (Detachment)",
        "جایگزینی تاپل (Tuple substitution)",
        "تجزیه پرسش (Query decomposition)",
        "تقسیم و حل (Divided and conquare)"
      ],
      "answer": 2,
      "explanation": "در الگوریتم بهینه‌سازی INGRES، شکستن یک پرسش چندمتغیره به دنباله‌ای از پرسش‌های کوچک‌تر با یک یا دو متغیر بازه‌ای «تجزیه پرسش» (Query Decomposition) نامیده می‌شود.",
      "note": "در گزینه ۴ متن اصلی، املای انگلیسی به‌صورت «Divided and conquare» آمده است."
    },
    {
      "id": 211,
      "exam": 9,
      "qNum": 12,
      "page": 49,
      "topic": "query-optimization",
      "question": "در کدام روش گروه‌بندی، دو رابطه به ترتیب فیزیکی پیمایش شده و نتیجه کلی پیوند می‌تواند در یک گذر از داده‌ها حاصل شود؟",
      "options": [
        "جستجوی غیرهوشمند",
        "جستجوی شاخص",
        "جستجوی درهم‌ساز",
        "ادغام"
      ],
      "answer": 3,
      "explanation": "در روش پیوند ادغامی (Sort-Merge Join)، هر دو رابطه که بر اساس صفت پیوند مرتب شده‌اند به‌ترتیب فیزیکی پیمایش می‌شوند و پیوند در یک گذر از داده‌ها تولید می‌شود."
    },
    {
      "id": 212,
      "exam": 9,
      "qNum": 13,
      "page": 49,
      "topic": "query-optimization",
      "question": "در مورد بهنگام شدن آمارهای پایگاهی در DB2 کدام مورد درست هست؟\nI. این آمارها بلافاصله بهنگام نمی‌شوند، زیرا سربار این روش زیاد است.\nII. آن‌ها به‌طور انتخابی به‌وسیله یک ابزار سیستمی خاص RUNSTATE می‌شود.\nIII. این آمارها بلافاصله بهنگام نمی‌شوند و بهنگام‌سازی مدتی بنا به درخواست مدیر پایگاه نیست.\nIV. این کار بنا به درخواست مدیر پایگاه صورت می‌گیرد.",
      "options": [
        "(I, II, IV)",
        "(II, III, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 0,
      "explanation": "در DB2 آمارهای کاتالوگ به‌دلیل سربار بالا بلافاصله به‌روز نمی‌شوند، بلکه به‌طور انتخابی و به درخواست مدیر پایگاه با ابزار سیستمی RUNSTATS به‌روزرسانی می‌شوند.",
      "note": "نام دقیق ابزار در DB2 عبارت RUNSTATS است که در صورت سؤال به‌صورت RUNSTATE چاپ شده است."
    },
    {
      "id": 213,
      "exam": 9,
      "qNum": 14,
      "page": 49,
      "topic": "distributed-db",
      "question": "فرآیند بهینه‌سازی تقاضا در سیستم توزیع‌شده چگونه است؟",
      "options": [
        "کل بهینه‌سازی توسط بهینه‌سازی سراسری انجام می‌شود.",
        "کل بهینه‌سازی توسط بهینه‌سازی محلی انجام می‌شود.",
        "ابتدا چند مرحله بهینه‌سازی محلی و پس از آن بهینه‌سازی سراسری انجام می‌شود.",
        "ابتدا چند مرحله بهینه‌سازی سراسری و پس از آن بهینه‌سازی محلی انجام می‌شود."
      ],
      "answer": 3,
      "explanation": "در پایگاه داده توزیع‌شده ابتدا بهینه‌سازی سراسری (Global Optimization) انجام شده و طرح به چند زیرپرسش برای سایت‌های مختلف شکسته می‌شود و سپس هر سایت بهینه‌سازی محلی (Local Optimization) را اجرا می‌کند."
    },
    {
      "id": 214,
      "exam": 9,
      "qNum": 15,
      "page": 50,
      "topic": "distributed-db",
      "question": "کدام سیستم بانک اطلاعاتی از عضوهایی تشکیل‌شده که کاملاً خودمختار و ناهمگن هستند؟",
      "options": [
        "متمرکز",
        "نامتمرکز ساده (توزیع‌شده)",
        "چندگانه",
        "کلاینت / سرور"
      ],
      "answer": 2,
      "explanation": "سیستم بانک اطلاعاتی چندگانه (Multidatabase / Federated) شامل مجموعه‌ای از پایگاه داده‌های عضو است که کاملاً خودمختار و اغلب ناهمگن (با مدل‌ها یا DBMSهای متفاوت) هستند."
    },
    {
      "id": 215,
      "exam": 9,
      "qNum": 16,
      "page": 50,
      "topic": "advanced-olap-xml",
      "question": "تعریف زیر کدام شاخص‌گذاری را مشخص می‌کند.\n\"مناسب برای پرسش‌هایی است که مجموعه‌ای از مقادیر را در بر نمی‌گیرد و بهنگام‌سازی نسبتاً ناکارآمد است.\"",
      "options": [
        "شاخص B-Tree",
        "شاخص بیت نگاشت",
        "شاخص در هم",
        "شاخص بولی"
      ],
      "answer": 1,
      "explanation": "شاخص بیت‌نگاشت (Bitmap Index) برای صفات با کاردینالیتی پایین در پرسش‌های تحلیلی و غیربازه‌ای مناسب است اما به‌دلیل ساختار فشرده بیت‌بردارها هنگام به‌روزرسانی سربار بالایی دارد.",
      "note": "عبارت «مجموعه‌ای از مقادیر (بازه) را در بر نمی‌گیرد» در برخی منابع برای شاخص درهم‌ساز نیز به کار می‌رود، ولی کلید رسمی آزمون گزینه «ب» (شاخص بیت‌نگاشت) است."
    },
    {
      "id": 216,
      "exam": 9,
      "qNum": 17,
      "page": 50,
      "topic": "advanced-olap-xml",
      "question": "تفاوت Drill UP با Roll UP چیست؟",
      "options": [
        "عملگری جهت ایجاد گروه‌بندی مطلوب-عملگری برای چیدمان سطوح سلسله‌مراتب",
        "عملگری برای یکسان‌سازی داده‌ها-عملگری جهت دسترسی به گروه‌ها",
        "عملگری برای ایجاد گروه‌بندی مطلوب-عملگری جهت دسترسی به گروه‌ها",
        "عملگری برای یکسان‌سازی داده‌ها- عملگری برای چیدمان سطوح سلسله‌مراتب"
      ],
      "answer": 2,
      "explanation": "بر اساس کلید آزمون، عملگر Drill Up جهت ایجاد گروه‌بندی/تجمع در سطح بالاتر و Roll Up به‌عنوان عملگری جهت دسترسی به گروه‌ها تفکیک شده است."
    },
    {
      "id": 217,
      "exam": 9,
      "qNum": 18,
      "page": 50,
      "topic": "advanced-olap-xml",
      "question": "کدام مورد صحیح است؟",
      "options": [
        "i1 UNION i2 در صورتی بازه [MIN (b1, b2): MAX (e1, e2)] را بر می‌گرداند که i1 MERGES i2 درست باشد و در غیر این صورت تعریف‌نشده است.",
        "i1 INTERSECT i2 در صورتی بازه [MIN (b1, b2): MAX (e1, e2)] را بر می‌گرداند که i1 MERGES i2 درست باشد و در غیر این صورت تعریف نشده است.",
        "i1 MINUS i2 در صورتی بازه [MIN (b1, b2): MAX (e1, e2)] را بر می‌گرداند که i1 MERGES i2 درست باشد و در غیر این صورت تعریف نشده است.",
        "i1 MINUS i2 در صورتی بازه [b1: MIN(b2-1,e1)] را بر می‌گرداند که b1=b2 and e1=e2 هر دو درست باشند."
      ],
      "answer": 0,
      "explanation": "در پایگاه داده‌های زمانی (مدل آلن/دیت)، اجتماع دو بازه i1 و i2 زمانی به یک بازه واحد [MIN(b1,b2):MAX(e1,e2)] تبدیل می‌شود که آن دو بازه با هم هم‌پوشانی یا مجاورت داشته باشند (شرط i1 MERGES i2)."
    },
    {
      "id": 218,
      "exam": 9,
      "qNum": 19,
      "page": 50,
      "topic": "advanced-olap-xml",
      "question": "دلیل اصلی برای تجزیه افقی در پایگاه داده‌های زمانی ............ .",
      "options": [
        "اختلاف منطقی است که بین اطلاعات جاری و گذشته وجود دارد.",
        "pack و unpack هست.",
        "وجود تجزیه عمودی هست.",
        "expand و collapse هست."
      ],
      "answer": 0,
      "explanation": "در پایگاه داده‌های زمانی، داده‌های جاری و داده‌های تاریخی تفاوت منطقی دارند و به همین دلیل از تجزیه افقی برای جداسازی چندتایی‌های جاری از گذشته استفاده می‌شود."
    },
    {
      "id": 219,
      "exam": 9,
      "qNum": 20,
      "page": 51,
      "topic": "advanced-olap-xml",
      "question": "کدام‌یک از موارد زیر اهداف سیستم‌های بانک اطلاعاتی مبتنی بر PROOF-THEORETIC هست.\nI. بانک اطلاعاتی را در هر زمان به‌عنوان مجموعه‌ای از رابطه‌های صریح دانست که هر کدام شامل مجموعه‌ای از چندتایی‌های صریح است\nII. اجرای تقاضا به معنای اثبات این نکته است که یک فرمول مشخص نتیجه منطقی آن اصول موضوعی است\nIII. اجرای تقاضا را می‌توان ارزیابی فرمول‌ها روی آن چندتایی‌ها و رابطه‌های صریح دانست\nIV. بانک اطلاعاتی را در هر زمان به‌عنوان مجموعه‌ای از احکام درست دانست که می‌توانند از آن اصول موضوعی اثبات گردد.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 2,
      "explanation": "بر اساس کلید آزمون گزینه (I, III, IV) انتخاب شده است.",
      "note": "کلید رسمی آزمون احتمالاً دارای ایراد است؛ در کتاب C.J. Date، گزاره‌های I و III مربوط به دیدگاه model-theoretic و گزاره‌های II و IV مربوط به دیدگاه proof-theoretic هستند."
    },
    {
      "id": 220,
      "exam": 9,
      "qNum": 21,
      "page": 51,
      "topic": "advanced-olap-xml",
      "question": "فرم کلوز (Clausal Form) عبارت WFF زیر کدام گزینه است؟\nFORALL x ( p ( x ) AND EXISTS y (FORALL z ( q ( y, z))))",
      "options": [
        "p(x)\nq ( f ( x ) , z )",
        "p ( y )\nq ( g ( z ) , y )",
        "p ( y ) and q ( f ( a ) , z )",
        "p ( x ) and q ( f ( z ) , z )"
      ],
      "answer": 0,
      "explanation": "برای تبدیل به فرم کلوز، با حذف سور وجودی EXISTS y در دامنه FORALL x، متغیر y با تابع اسکولم f(x) جایگزین می‌شود و دو بند p(x) و q(f(x), z) به دست می‌آیند."
    },
    {
      "id": 221,
      "exam": 9,
      "qNum": 22,
      "page": 51,
      "topic": "advanced-olap-xml",
      "question": "یک کلوز (cluse) به‌صورت زیر می‌باشد. در چه صورتی آن را می‌توان به‌عنوان اصل موضوع استنتاجی (ground axiom) در نظر گرفت.\nA1 AND A2 ......... AND Am ------> B1 OR B2 ........OR Bn",
      "options": [
        "m=0, n=1",
        "m=1, n=0",
        "m=1, n=1",
        "m>0, n=1"
      ],
      "answer": 0,
      "explanation": "وقتی مقدمه‌ای وجود نداشته باشد (m=0) و تنها یک نتیجه منفرد در سمت راست باشد (n=1)، بند موردنظر یک واقعیت یا اصل موضوع استنتاجی (fact / ground axiom) است.",
      "note": "در صورت سؤال کلمه «cluse» غلط املایی «clause» است."
    },
    {
      "id": 222,
      "exam": 9,
      "qNum": 23,
      "page": 51,
      "topic": "security-integrity",
      "question": "عبارت \"سیستم تمام اشاره‌گرها را به‌طور خودکار به‌هنگام نگه می‌دارد\" مربوط به کدام سطح جامعیت ارجاع هست.",
      "options": [
        "نگهداری سیستم",
        "عدم پشتیبانی توسط سیستم",
        "ارزیابی اشاره‌گر",
        "فضاهای آموزشی"
      ],
      "answer": 0,
      "explanation": "در سطح «نگهداری سیستم» (System-maintained)، خود DBMS مسئول به‌روز نگه‌داشتن خودکار تمامی اشاره‌گرها و حفظ جامعیت ارجاعی آن‌ها است."
    },
    {
      "id": 223,
      "exam": 9,
      "qNum": 24,
      "page": 51,
      "topic": "architecture-models",
      "question": "کدام‌یک از عبارت‌های زیر صحیح است:",
      "options": [
        "relvar = object class",
        "domain = method class",
        "domain = object class",
        "relvar = method class"
      ],
      "answer": 2,
      "explanation": "بر اساس دیدگاه C.J. Date، معادل صحیح کلاس شیء (object class) در مدل رابطه‌ای، دامنه یا نوع داده (domain) است و یکی دانستن آن با relvar یک اشتباه رایج محسوب می‌شود."
    },
    {
      "id": 224,
      "exam": 10,
      "qNum": 1,
      "page": 53,
      "topic": "recovery-storage",
      "question": "کدام‌یک از موارد زیر خرابی محلی است؟",
      "options": [
        "قطع برق",
        "خرابی هد دیسک",
        "خرابی سطح دیسک",
        "سرریز شدن محاسبات"
      ],
      "answer": 3,
      "explanation": "سرریز محاسباتی یک خطای محلی (در سطح تراکنش) است، در حالی که قطع برق خرابی سیستم و خرابی هد یا سطح دیسک خرابی رسانه ذخیره‌سازی به شمار می‌روند."
    },
    {
      "id": 225,
      "exam": 10,
      "qNum": 2,
      "page": 53,
      "topic": "recovery-storage",
      "question": "کارنامه ترمیم شامل بخش ................ هست که در حین عمل عادی سیستم به کار می‌رود تا جزئیات به‌هنگام‌سازی را ذخیره کند و وقتی این بخش کامل شد محتویات آن را به بخش ................ منتقل می‌کند که بر روی نوار ذخیره می‌گردد.",
      "options": [
        "آرشیو-فعال",
        "فعال- دستورات",
        "فعال-آرشیو",
        "آرشیو- دستورات"
      ],
      "answer": 2,
      "explanation": "کارنامه ترمیم (Log) شامل دو بخش «فعال» (برای ثبت به‌هنگام‌سازی‌های جاری) و «آرشیو» (برای نگهداری رکوردهای قدیمی‌تر روی حافظه جانبی یا نوار پس از پر شدن بخش فعال) است."
    },
    {
      "id": 226,
      "exam": 10,
      "qNum": 3,
      "page": 53,
      "topic": "recovery-storage",
      "question": "کدام‌یک از موارد زیر مراحل ARIES را نشان می‌دهد؟",
      "options": [
        "تحلیل- کار مجدد- لغو",
        "ترمیم- تحلیل- لغو",
        "لغو- ترمیم- کار مجدد",
        "ترمیم- کار مجدد- لغو"
      ],
      "answer": 0,
      "explanation": "الگوریتم بازیابی ARIES شامل سه فاز متوالی است: تحلیل (Analysis)، کار مجدد (Redo) و لغو (Undo)."
    },
    {
      "id": 227,
      "exam": 10,
      "qNum": 4,
      "page": 53,
      "topic": "concurrency-control",
      "question": "تکنیک‌های انتظار محتاطانه و مهلت زمانی به ترتیب برای چه عملی بکار می‌روند؟",
      "options": [
        "پیشگیری از بن‌بست - کشف بن‌بست",
        "کشف بن‌بست - پیشگیری از بن‌بست",
        "هر دو در کشف بن‌بست کاربرد دارند",
        "هر دو در پیشگیری از بن‌بست کاربرد دارند"
      ],
      "answer": 0,
      "explanation": "روش انتظار محتاطانه (Cautious Waiting) برای پیشگیری از بن‌بست (Deadlock Prevention) و روش مهلت زمانی (Timeout) برای کشف بن‌بست (Deadlock Detection) به کار می‌روند."
    },
    {
      "id": 228,
      "exam": 10,
      "qNum": 5,
      "page": 53,
      "topic": "concurrency-control",
      "question": "دانه‌بندی کوچک‌تر قفل‌ها (finer locking granularity) موجب کدام‌یک از حالات زیر می‌شود؟",
      "options": [
        "همروندی را کاهش می‌دهد، سربار را افزایش می‌دهد.",
        "همروندی را افزایش می‌دهد، سربار را کاهش می‌دهد.",
        "همروندی را افزایش می‌دهد، سربار را افزایش می‌دهد.",
        "همروندی را کاهش می‌دهد، سربار را کاهش می‌دهد."
      ],
      "answer": 2,
      "explanation": "با کوچک‌تر شدن واحد قفل‌گذاری (مثلاً از جدول به تاپل)، امکان اجرای همروند تراکنش‌های بیشتری فراهم می‌شود، ولی تعداد قفل‌های مدیریتی و سربار سیستم نیز افزایش می‌یابد."
    },
    {
      "id": 229,
      "exam": 10,
      "qNum": 6,
      "page": 53,
      "topic": "concurrency-control",
      "question": "کدام‌یک از موارد زیر از مشکلات قفل دومرحله‌ای هست؟\nI. تضعیف همروندی\nII. بن‌بست\nIII. گرسنگی\nIV. ناپایداری",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 0,
      "explanation": "پروتکل قفل‌گذاری دومرحله‌ای (2PL) سریال‌پذیری و پایداری را تضمین می‌کند، اما می‌تواند موجب کاهش هم‌روندی، بن‌بست و گرسنگی شود."
    },
    {
      "id": 230,
      "exam": 10,
      "qNum": 7,
      "page": 53,
      "topic": "concurrency-control",
      "question": "کدام‌یک از روش‌های کشف بن‌بست هست؟",
      "options": [
        "2PL",
        "2PL سخت",
        "گراف انتظار",
        "مهر زمانی"
      ],
      "answer": 2,
      "explanation": "روش گراف انتظار (Wait-for Graph) با بررسی وجود دور در گراف انتظار میان تراکنش‌ها، بن‌بست را کشف می‌کند."
    },
    {
      "id": 231,
      "exam": 10,
      "qNum": 8,
      "page": 54,
      "topic": "relational-algebra-sql",
      "question": "کدام‌یک از موارد زیر در مورد زبان تقاضای QUEL صحیح هست؟",
      "options": [
        "هر درخواست قبل از اجرا به‌طور دستی اصلاح می‌رود و نمی‌تواند قیدهای امنیتی را نقض کند",
        "Append در آن متناظر با Update است",
        "هر درخواست قبل از اجرا به‌طور دستی اصلاح می‌شود و Append در آن متناظر با Insert است",
        "Replace در آن متناظر با Update است"
      ],
      "answer": 3,
      "explanation": "در زبان QUEL، اصلاح پرسش‌ها برای اعمال قیدهای امنیتی به‌طور خودکار (نه دستی) انجام می‌شود، Append معادل Insert و Replace معادل Update است."
    },
    {
      "id": 232,
      "exam": 10,
      "qNum": 9,
      "page": 54,
      "topic": "security-integrity",
      "question": "کدام‌یک از گزینه‌های زیر درست است؟",
      "options": [
        "الگوریتم‌های رمزگذاری از روش‌های جایگزینی و جایگشت استفاده می‌کنند و هر دو روش امن هستند",
        "الگوریتم رمزگذاری داده‌ها (DES) ترکیبی از جایگشت جایگزینی با درجه پایینی از امنیت است",
        "در DES متن به بلوک‌های ۶۴ بیتی تقسیم و ۶۴^۲ کلید داریم",
        "خاصیت DES این است که الگوریتم رمزگشایی معادل با رمزگذاری است با این تفاوت که Ki ها به ترتیب معکوس اعمال می‌شوند."
      ],
      "answer": 3,
      "explanation": "در ساختار شبکه فایستل الگوریتم DES، فرآیند رمزگشایی دقیقاً همان الگوریتم رمزگذاری است و تنها زیرکلیدهای دورها (Ki) به ترتیب معکوس اعمال می‌شوند (تعداد کلید مؤثر DES نیز ۲^۵۶ است)."
    },
    {
      "id": 233,
      "exam": 10,
      "qNum": 10,
      "page": 54,
      "topic": "security-integrity",
      "question": "در طرح RSA:",
      "options": [
        "الگوریتم سریع شناخته‌شده‌ای برای اینکه تشخیص دهد عدد خاصی اول هست یا خیر، وجود دارد و الگوریتم سریع شناخته‌شده‌ای برای اینکه عوامل اول یک عدد مرکب را پیدا کند، وجود ندارد.",
        "الگوریتم سریع شناخته‌شده‌ای برای اینکه تشخیص دهد عدد خاصی اول هست یا خیر، وجود دارد و الگوریتم سریع شناخته‌شده‌ای برای اینکه عوامل اول یک عدد مرکب را پیدا کند، وجود دارد.",
        "الگوریتم سریع شناخته‌شده‌ای برای اینکه تشخیص دهد عدد خاصی اول هست یا خیر، وجود ندارد و الگوریتم سریع شناخته‌شده‌ای برای اینکه عوامل اول یک عدد مرکب را پیدا کند، وجود ندارد.",
        "الگوریتم سریع شناخته‌شده‌ای برای اینکه تشخیص دهد عدد خاصی اول هست یا خیر، وجود ندارد و الگوریتم سریع شناخته‌شده‌ای برای اینکه عوامل اول یک عدد مرکب را پیدا کند، وجود دارد."
      ],
      "answer": 0,
      "explanation": "امنیت RSA بر این پایه است که آزمون اول بودن اعداد بزرگ را می‌توان به سرعت انجام داد، اما تجزیه یک عدد مرکب بزرگ به عوامل اولش محاسباتی و بسیار دشوار است."
    },
    {
      "id": 234,
      "exam": 10,
      "qNum": 11,
      "page": 54,
      "topic": "query-optimization",
      "question": "کدام گزینه برای تحلیل معنایی درست است؟",
      "options": [
        "پرسش کاربر به فرم درونی مناسب برای پردازش تبدیل می‌شود.",
        "پرسش به یک فرم نرمال که آسان‌تر پردازش می‌شود، تبدیل می‌شود.",
        "پرسش‌های نرمال‌شده‌ای که به‌طور نادرست یا متناقض نوشته‌شده‌اند، رد می‌شوند",
        "شرایط افزونه در پرسش بازشناسی شده و زیر عبارات مشترک حذف می‌گردند"
      ],
      "answer": 2,
      "explanation": "در مرحله تحلیل معنایی (Semantic Analysis)، پرسش نرمال‌شده از نظر صحت معنایی و وجود تناقض بررسی می‌شود تا پرسش‌های نامعتبر رد شوند."
    },
    {
      "id": 235,
      "exam": 10,
      "qNum": 12,
      "page": 54,
      "topic": "query-optimization",
      "question": "پردازش دیدها (View) در کدام مرحله پردازش پرس‌وجو انجام می‌شود؟",
      "options": [
        "تبدیل پرس‌وجو به یک فرم کانونی",
        "انتخاب روال‌های کاندید سطح پایین",
        "تبدیل پرس‌وجو به یک فرم بینابینی",
        "تولید طرح‌های اجرای پرس‌وجو"
      ],
      "answer": 2,
      "explanation": "در مراحل پردازش پرس‌وجو، جایگزینی و پردازش دیدها (View Resolution) در مرحله تبدیل پرس‌وجو به فرم بینابینی داخلی انجام می‌گیرد."
    },
    {
      "id": 236,
      "exam": 10,
      "qNum": 13,
      "page": 55,
      "topic": "query-optimization",
      "question": "در راستای بهینه‌سازی پرسش ترتیب مراحل انجام کار کدام است؟",
      "options": [
        "تحلیل نحوی - نرمال‌سازی - تحلیل معنایی - ساده‌سازی",
        "تحلیل نحوی - تحلیل معنایی - نرمال‌سازی - ساده‌سازی",
        "نرمال‌سازی - تحلیل معنایی - تحلیل نحوی - ساده‌سازی",
        "نرمال‌سازی - تحلیل نحوی - تحلیل معنایی - ساده‌سازی"
      ],
      "answer": 0,
      "explanation": "ترتیب استاندارد در این مرجع عبارت است از: تحلیل نحوی (تجزیه و پارس)، نرمال‌سازی، تحلیل معنایی و در نهایت ساده‌سازی (حذف افزونگی‌ها)."
    },
    {
      "id": 237,
      "exam": 10,
      "qNum": 14,
      "page": 55,
      "topic": "distributed-db",
      "question": "کدام دسته از موارد زیر جزء اهداف سیستم‌های توزیع‌شده هست؟",
      "options": [
        "استقلال شبکه، استقلال تکثیر، استقلال مکانی، سهولت پردازش",
        "توازی، سرعت، قابلیت دسترسی، استقلال مکانی",
        "استقلال تکثیر، خودمختاری محلی، سهولت پردازش، توازی",
        "استقلال تکثیر، خودمختاری محلی، استقلال مکانی، عملکرد مداوم"
      ],
      "answer": 3,
      "explanation": "در اصول دوازده‌گانه دیت برای پایگاه داده توزیع‌شده، خودمختاری محلی، عملکرد مداوم، استقلال مکانی و استقلال تکثیر همگی از اهداف اصلی هستند."
    },
    {
      "id": 238,
      "exam": 10,
      "qNum": 15,
      "page": 55,
      "topic": "distributed-db",
      "question": "هدف کلی RDA (دستیابی داده‌های راه دور) چیست؟",
      "options": [
        "تعریف استانداردهای SQL برای سیستم",
        "تعریف فرمت‌ها و پروتکل‌هایی برای ارتباط کلاینت/ سرور",
        "نمایش کاتالوگ استاندارد.",
        "پشتیبانی از اطلاعات و نتایج"
      ],
      "answer": 1,
      "explanation": "استاندارد RDA (Remote Data Access) با هدف تعریف فرمت‌ها و پروتکل‌های استاندارد برای ارتباط میان کلاینت و سرور پایگاه داده طراحی شده است."
    },
    {
      "id": 239,
      "exam": 10,
      "qNum": 16,
      "page": 55,
      "topic": "advanced-olap-xml",
      "question": "کدام‌یک از عملیات بانک‌های اطلاعاتی در سیستم‌های تصمیم‌یار (DSS) بیشتر متداول است؟",
      "options": [
        "Delete",
        "Update",
        "Insert",
        "Join"
      ],
      "answer": 2,
      "explanation": "بر اساس کلید آزمون، در میان عملیات تغییردهنده داده در سیستم‌های تصمیم‌یار (که داده‌های تاریخی را نگهداری می‌کنند)، Insert متداول‌تر از Update و Delete است.",
      "note": "کلید رسمی آزمون گزینه «ج» (Insert) است، اگرچه در پرس‌وجوهای تحلیلی DSS عملیات خواندنی مانند Join نیز بسیار رایج هستند."
    },
    {
      "id": 240,
      "exam": 10,
      "qNum": 17,
      "page": 55,
      "topic": "advanced-olap-xml",
      "question": "کنترل جامعیت و ساخت شاخص‌ها جز کدام قسمت آماده‌سازی داده‌ها در سیستم بانک اطلاعاتی تصمیم‌یار هست؟",
      "options": [
        "استخراج",
        "تصفیه",
        "بارگذاری",
        "تبدیل و یکپارچه کردن"
      ],
      "answer": 2,
      "explanation": "در فرآیند ETL برای انبار داده، کنترل جامعیت نهایی و ایجاد شاخص‌ها روی داده‌های واردشده در مرحله بارگذاری (Load) انجام می‌شود."
    },
    {
      "id": 241,
      "exam": 10,
      "qNum": 18,
      "page": 55,
      "topic": "advanced-olap-xml",
      "question": "دو چندتایی زیر نشان‌دهنده چیست؟\n| #S | STATUS | DURING |\n| --- | --- | --- |\n| S4 | 10 | [d04:d06] |\n\n| #S | STATUS | DURING |\n| --- | --- | --- |\n| S4 | 25 | [d05:d07] |",
      "options": [
        "تناقض",
        "افزونگی",
        "زیاده‌گویی",
        "زیاده‌گویی و افزونگی"
      ],
      "answer": 0,
      "explanation": "در روزهای d05 و d06 که دو بازه زمانی هم‌پوشانی دارند، دو مقدار STATUS متناقض (10 و 25) برای یک عرضه‌کننده واحد (S4) ثبت شده است که نشان‌دهنده تناقض (Contradiction) است."
    },
    {
      "id": 242,
      "exam": 10,
      "qNum": 19,
      "page": 56,
      "topic": "advanced-olap-xml",
      "question": "معنای دقیق during در پایگاه داده زمانی چیست؟",
      "options": [
        "از آن وقت تاکنون و شامل زمان بلافاصله قبل از آن نیست.",
        "از آن وقت تاکنون و شامل زمان بلافاصله قبل از آن هست.",
        "سراسر یک بازه زمانی مشخص و نه بلافاصله قبل و نه بلافاصله بعد از زمان.",
        "سراسر یک بازه زمانی نامشخص و نه بلافاصله قبل و نه بلافاصله بعد از زمان."
      ],
      "answer": 2,
      "explanation": "عبارت during در پایگاه داده زمانی نشان‌دهنده برقراری یک حقیقت در سراسر یک بازه زمانی مشخص (و نه لزوماً بلافاصله پیش یا پس از آن) است."
    },
    {
      "id": 243,
      "exam": 10,
      "qNum": 20,
      "page": 56,
      "topic": "advanced-olap-xml",
      "question": "DBMS استنتاجی ..........",
      "options": [
        "یک DBMS است که از نمای proof theoric بانک اطلاعات پشتیبانی می‌کند و قادر به استنتاج و یا استنباط حقایق از حقایق موجود در بانک اطلاعات intentional هست.",
        "یک DBMS است که از نمای proof theoric بانک اطلاعات پشتیبانی می‌کند و قادر به استنتاج و یا استنباط حقایق از حقایق موجود در بانک اطلاعات extensional هست.",
        "یک DBMS است که از نمای model-theoretic بانک اطلاعات پشتیبانی می‌کند و قادر به استنتاج و یا استنباط حقایق از حقایق موجود در بانک اطلاعات intentional هست.",
        "یک DBMS است که از نمای model-theoretic بانک اطلاعات پشتیبانی می‌کند و قادر به استنتاج و یا استنباط حقایق از حقایق موجود در بانک اطلاعات extensional هست."
      ],
      "answer": 1,
      "explanation": "یک DBMS استنتاجی بر مبنای دیدگاه اثبات‌محور (proof-theoretic) است و با استفاده از قواعد استنتاجی می‌تواند حقایق جدید را از حقایق صریح ذخیره‌شده (extensional database) استنباط کند.",
      "note": "در صورت سؤال املای انگلیسی به‌صورت «proof theoric» چاپ شده است."
    },
    {
      "id": 244,
      "exam": 10,
      "qNum": 21,
      "page": 56,
      "topic": "advanced-olap-xml",
      "question": "کدام‌یک از زبان‌های زیر می‌تواند به‌عنوان زبان تقاضا در پایگاه داده‌های استنتاجی مورد استفاده قرار گیرد؟",
      "options": [
        "Datalog",
        "Prolog",
        "ALGOL",
        "Prolog و Datalog"
      ],
      "answer": 3,
      "explanation": "در پایگاه داده‌های استنتاجی (Deductive Databases)، هم زبان Datalog و هم زبان Prolog می‌توانند به‌عنوان زبان پرس‌وجو به کار روند."
    },
    {
      "id": 245,
      "exam": 10,
      "qNum": 22,
      "page": 56,
      "topic": "architecture-models",
      "question": "کدام گزینه از امتیازات یکپارچگی زبان میزبان و زبان بانک اطلاعاتی در سیستم‌های شیءگرا هست؟",
      "options": [
        "کنترل نوع",
        "جامعیت ارجاع",
        "عدم افزونگی",
        "استقلال داده‌ای"
      ],
      "answer": 0,
      "explanation": "یکپارچگی زبان میزبان و زبان پایگاه داده در سیستم‌های شیءگرا باعث رفع ناهماهنگی نوعی و امکان کنترل نوع (Type Checking) یکپارچه می‌شود."
    },
    {
      "id": 246,
      "exam": 10,
      "qNum": 23,
      "page": 56,
      "topic": "architecture-models",
      "question": "کدام‌یک در مورد مدل رابطه‌ای و مدل شیءگرا صحیح است:\nI. مدل رابطه‌ای به‌درستی، در مورد چیزهایی که می‌توان ذخیره کرد، چیزی نمی‌گوید.\nII. مدل رابطه‌ای تمایز روشنی بین سطوح فیزیکی و منطقی (مدل داده و پیاده‌سازی) قائل نمی‌شود.\nIII. مدل شیءگرا اغلب استقلال داده‌ای کمتری را نسبت به مدل رابطه‌ای فراهم می‌کند.\nIV. مدل شیءگرا برای ذخیره ساختمان داده‌ها، محدودیت زیادی دارد.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 0,
      "explanation": "بر اساس کلید آزمون گزینه (I, II, III) صحیح است.",
      "note": "گزاره II در متن اصلی احتمالاً غلط تایپی است و منظور «مدل شیءگرا» بوده، زیرا اتفاقاً مدل رابطه‌ای تمایز روشنی بین سطح منطقی و فیزیکی قائل می‌شود."
    },
    {
      "id": 247,
      "exam": 10,
      "qNum": 24,
      "page": 57,
      "topic": "architecture-models",
      "question": "کدام‌یک از روندهای زیر رواج بیشتری خواهد یافت؟",
      "options": [
        "توسعه سیستم‌های مدیریت بانک اطلاعاتی شیءگرا با امکانات رابطه‌ای",
        "توسعه سیستم‌های مدیریت بانک اطلاعاتی رابطه‌ای با امکانات شیءگرا",
        "جایگزین شدن سیستم‌های مدیریت بانک اطلاعاتی رابطه‌ای با سیستم‌های شیءگرا",
        "جایگزین شدن سیستم‌های مدیریت بانک اطلاعاتی شیءگرا با سیستم‌های توسعه‌یافته با منطق"
      ],
      "answer": 1,
      "explanation": "روند غالب در صنعت پایگاه داده، گسترش سیستم‌های رابطه‌ای با افزودن قابلیت‌های شیءگرا (ORDBMS) بوده است."
    },
    {
      "id": 248,
      "exam": 10,
      "qNum": 25,
      "page": 57,
      "topic": "architecture-models",
      "question": "مفهوم کلاس شیء در سیستم‌های شیءگرا معادل با چه مفهومی در سیستم‌های رابطه‌ای است؟",
      "options": [
        "تاپل",
        "صفات مرکب",
        "متغیر رابطه‌ای",
        "دامنه"
      ],
      "answer": 3,
      "explanation": "در مدل رابطه‌ای، مفهوم دامنه (Domain / نوع داده) معادل کلاس شیء (Object Class) در سیستم‌های شیءگرا است."
    },
    {
      "id": 249,
      "exam": 11,
      "qNum": 1,
      "page": 59,
      "topic": "transactions-acid",
      "question": "اینکه تراکنش بانک اطلاعاتی را از حالتی پایدار به حالت پایدار دیگری می‌برد، بدون اینکه نیازی باشد در نقاط میانی پایداری بانک اطلاعاتی حفظ شود، بیانگر کدام خاصیت از خواص ACID است؟",
      "options": [
        "Atomicity",
        "Correctness (Consistency)",
        "Isolation",
        "Durability"
      ],
      "answer": 1,
      "explanation": "خاصیت سازگاری یا درستی (Consistency / Correctness) تضمین می‌کند که تراکنش پایگاه داده را از یک حالت معتبر و سازگار به حالت معتبر و سازگار دیگری منتقل کند، حتی اگر در میانه اجرا این قیود موقتاً نقض شوند."
    },
    {
      "id": 250,
      "exam": 11,
      "qNum": 2,
      "page": 59,
      "topic": "recovery-storage",
      "question": "رکورد بازرسی شامل کدام‌یک از موارد زیر است؟",
      "options": [
        "تمام تراکنش‌هایی که در زمان ایجاد نقطه بازرسی در حال اجرا بودند.",
        "تمام تراکنش‌هایی که Rollback شده‌اند.",
        "تمام تراکنش‌هایی که Commit شده‌اند.",
        "تمام تراکنش‌های در حال اجرا"
      ],
      "answer": 0,
      "explanation": "رکورد نقطه بازرسی (Checkpoint record) فهرستی از تمام تراکنش‌هایی را که دقیقاً در لحظه ثبت نقطه بازرسی فعال (در حال اجرا) بوده‌اند نگهداری می‌کند تا در هنگام بازیابی مشخص شود کدام تراکنش‌ها نیاز به Undo یا Redo دارند."
    },
    {
      "id": 251,
      "exam": 11,
      "qNum": 3,
      "page": 59,
      "topic": "recovery-storage",
      "question": "کدام‌یک از موارد زیر جزء فازهای عملیات ARIES می‌باشند؟\nI. Analysis\nII. Design\nIII. REDO\nIV. UNDO",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 2,
      "explanation": "الگوریتم بازیابی ARIES دارای سه فاز اصلی تحلیل (Analysis)، انجام مجدد (REDO) و بازگردانی (UNDO) است و فاز Design جزو آن نیست."
    },
    {
      "id": 252,
      "exam": 11,
      "qNum": 4,
      "page": 59,
      "topic": "distributed-db",
      "question": "در تثبیت دو مرحله‌ای (Two phase Commit) هنگامی که هماهنگ‌کننده درخواست تثبیت را دریافت کرد، چه مراحلی انجام می‌شود؟",
      "options": [
        "آمادگی - تثبیت",
        "آمادگی - اجرا",
        "اجرا - تثبیت",
        "ترمیم - تثبیت"
      ],
      "answer": 0,
      "explanation": "پروتکل تثبیت دومرحله‌ای (2PC) شامل دو فاز است: فاز اول آمادگی/رأی‌گیری (Prepare) و فاز دوم تصمیم‌گیری و تثبیت یا لغو (Commit/Rollback)."
    },
    {
      "id": 253,
      "exam": 11,
      "qNum": 5,
      "page": 59,
      "topic": "concurrency-control",
      "question": "کدام عبارت صحیح است؟\nI. مشکلات هم‌روندی باعث می‌شوند حتی یک تراکنش صحیح پاسخ نادرستی تولید کند.\nII. هر اجرای تراکنش‌ها، به‌صورت متداخل منجر به به‌وجود آمدن حالت ناسازگاری می‌شود.\nIII. اگر قلم داده‌ای برای خواندن قفل شده باشد، می‌توان آن را باز هم برای خواندن قفل کرد.\nIV. اگر قلم داده‌ای برای خواندن قفل شده باشد، نمی‌توان آن را برای نوشتن قفل کرد.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 2,
      "explanation": "قفل خواندن (S-lock) اشتراکی است، بنابراین چند تراکنش می‌توانند هم‌زمان بخوانند ولی هم‌زمان نمی‌توان قفل نوشتن (X-lock) گذاشت (III و IV صحیح)؛ همچنین هر اجرای متداخلی لزوماً منجر به ناسازگاری نمی‌شود (II نادرست است)."
    },
    {
      "id": 254,
      "exam": 11,
      "qNum": 6,
      "page": 60,
      "topic": "concurrency-control",
      "question": "کدام عبارت صحیح است؟\nI. گراف انتظار به کشف بن‌بست کمک می‌کند.\nII. وجود دور در گراف انتظار به معنی بروز بن‌بست است.\nIII. استفاده از گراف انتظار جزوه تکنیک‌های پیشگیری از بن‌بست است.\nIV. بررسی متناوب درخواست‌های قفل‌شده و مهلت زمانی دو روش برای پیشگیری از بن‌بست می‌باشند.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 1,
      "explanation": "گراف انتظار (Wait-for Graph) ابزار کشف بن‌بست است نه پیشگیری از آن، و وجود دور در آن نشانه بروز بن‌بست است. در نتیجه I و II درست و III نادرست است.",
      "note": "در عبارت III واژه «جزوه» به‌جای «جزو» آمده است. همچنین در عبارت IV روش‌های مهلت زمانی و بررسی متناوب در منابع استاندارد بیشتر در دسته کشف/پرهیز (نه پیشگیری) قرار می‌گیرند اما کلید رسمی گزینه «ب» (I, II, IV) است."
    },
    {
      "id": 255,
      "exam": 11,
      "qNum": 7,
      "page": 60,
      "topic": "concurrency-control",
      "question": "اگر عملیات update را با W و retrieve را با R نشان دهیم، برخورد WW چه مشکلی را به‌وجود می‌آورد؟",
      "options": [
        "نتیجه از دست رفته و نوشتن ناجور",
        "تحلیل ناسازگار و خواندن ناجور",
        "وابستگی تثبیت نشده و خواندن تکرار نشدنی",
        "تحلیل ناسازگار و نوشتن ناجور"
      ],
      "answer": 0,
      "explanation": "برخورد نوشتن-نوشتن (Write-Write / WW) زمانی رخ می‌دهد که دو تراکنش به‌طور هم‌زمان یک قلم داده را به‌روزرسانی کنند که باعث مشکلات به‌روزرسانی/نتیجه از دست رفته (Lost Update) و نوشتن ناجور (Dirty Write) می‌شود."
    },
    {
      "id": 256,
      "exam": 11,
      "qNum": 8,
      "page": 60,
      "topic": "concurrency-control",
      "question": "کدام گزینه صحیح است؟",
      "options": [
        "در DB2، کمترین سطح جدایی تحت Reapetable Read(RR) به دست می‌آید.",
        "حداقل چهار سطح مختلف جدایی را می‌توان تعریف نمود، هرچند در SQL استاندارد و DB2 هر یک تنها از سه سطح جدایی پشتیبانی می‌کند.",
        "سطوح Reapetable Read و Cursor Stability(CS) توسط DB2 پشتیبانی نمی‌شوند.",
        "Repeatable Read بیشینه سطوح جدایی است. اگر تمام تراکنش‌ها در این سطح عمل کنند، همه طرح‌های اجرا توالی‌پذیر هستند."
      ],
      "answer": 3,
      "explanation": "در اصطلاحات کلاسیک DB2، سطح Repeatable Read (RR) بالاترین سطح جداسازی و معادل سریال‌پذیری (Serializability) است و اجرای تمام تراکنش‌ها در این سطح توالی‌پذیری را تضمین می‌کند.",
      "note": "در گزینه‌های ۱ و ۳ غلط املایی «Reapetable» به‌جای «Repeatable» وجود دارد. همچنین استاندارد SQL در واقع چهار سطح جدایی دارد (در کتاب مرجع قدیمی‌تر دیت به سطح بالاترین در DB2 با نام RR اشاره شده است)."
    },
    {
      "id": 257,
      "exam": 11,
      "qNum": 9,
      "page": 60,
      "topic": "security-integrity",
      "question": "بسیاری از سیستم‌ها از کنترل ........ و بعضی از سیستم‌ها از کنترل ........ پشتیبانی می‌کنند.",
      "options": [
        "الزامی - محتاطانه",
        "محتاطانه - هوشمندانه",
        "محتاطانه - الزامی",
        "هوشمندانه - الزامی"
      ],
      "answer": 2,
      "explanation": "اکثر DBMSها از کنترل دسترسی اختیاری/محتاطانه (Discretionary Access Control) پشتیبانی می‌کنند و تنها برخی سیستم‌های با امنیت بالا از کنترل دسترسی اجباری/الزامی (Mandatory Access Control) نیز پشتیبانی می‌نمایند."
    },
    {
      "id": 258,
      "exam": 11,
      "qNum": 10,
      "page": 60,
      "topic": "security-integrity",
      "question": "استاندارد نهان‌نگاری پیشرفته (AES) مبتنی بر کدام الگوریتم است؟",
      "options": [
        "Rijndael",
        "Hash",
        "Hash lookup",
        "Brute force"
      ],
      "answer": 0,
      "explanation": "استاندارد رمزنگاری پیشرفته (AES) که توسط NIST جایگزین DES شد، مبتنی بر الگوریتم بلوکی متقارن Rijndael است."
    },
    {
      "id": 259,
      "exam": 11,
      "qNum": 11,
      "page": 61,
      "topic": "security-integrity",
      "question": "کدام‌یک از موارد زیر در مورد پایگاه داده آماری درست است؟\nI. پایگاه داده آماری دارای افزونگی زیادی است.\nII. حدس زدن اطلاعات محرمانه از طریق استنتاج\nIII. پایگاه داده آماری، یک پایگاه داده‌ای است که در آن می‌توان پرسش‌هایی که نیاز به اطلاعات جمعی (گروهی) دارند (مثل مجموع و میانگین) را پرسید ولی پرسش‌هایی که نیاز به اطلاعات انفرادی دارند، رد می‌شوند.\nIV. مشکل این پایگاه داده این است که بعضی مواقع می‌توان از طریق پرسیدن یکسری سؤال مجاز یک جواب غیرمجاز را استنباط کرد.",
      "options": [
        "(I, II, IV)",
        "(II, III, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 1,
      "explanation": "پایگاه داده آماری فقط پرس‌وجوهای تجمعی را مجاز می‌داند اما با خطر حملات استنتاجی (Inference) برای کشف داده‌های فردی از طریق ترکیب پرس‌وجوهای مجاز روبه‌رو است. عبارت I صحیح نیست.",
      "note": "عبارت II در متن اصلی سؤال ناقص/تلگرافی چاپ شده است."
    },
    {
      "id": 260,
      "exam": 11,
      "qNum": 12,
      "page": 61,
      "topic": "query-optimization",
      "question": "کدام گزینه در مورد نحوه ساخت درخت تقاضا درست است؟\nI. برای هر رابطه مبنا در تقاضا یک گره برگ ایجاد می‌کنیم\nII. برای هر رابطه درونی حاصل از اجرای هر عمل گر جبر رابطه‌ای یک گره نابرگ ایجاد می‌کنیم\nIII. ریشه درخت نتیجه اجرای تقاضا است\nIV. توالی عملیات از برگ‌ها به سوی ریشه است.",
      "options": [
        "(I, II, IV)",
        "(II, III, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 3,
      "explanation": "در درخت پرس‌وجو (Query Tree)، برگ‌ها روابط مبنا هستند، گره‌های داخلی عملگرهای جبر رابطه‌ای و نتایج میانی را نمایش می‌دهند، ریشه نتیجه نهایی است و ترتیب اجرا از برگ‌ها به سمت ریشه است."
    },
    {
      "id": 261,
      "exam": 11,
      "qNum": 13,
      "page": 61,
      "topic": "query-optimization",
      "question": "کدام تکنیک را حالت ساده نیز می‌گویند و در آن تمام ترکیب ممکن چندتایی‌ها بررسی می‌شود؟",
      "options": [
        "Brute force",
        "Hash lookup",
        "Merge",
        "Hash"
      ],
      "answer": 0,
      "explanation": "در پیوند به روش جست‌وجوی فراگیر یا Brute force (حالت ساده/Nested Loop)، تمام ترکیب‌های ممکن از چندتایی‌های دو رابطه برای یافتن موارد منطبق بررسی می‌شوند."
    },
    {
      "id": 262,
      "exam": 11,
      "qNum": 14,
      "page": 61,
      "topic": "query-optimization",
      "question": "کدام مورد مزیت مهم تکنیک درهم‌سازی نسبت به تکنیک ادغام است؟",
      "options": [
        "لازم نیست که رابطه‌های مورد استفاده در پیوند به ترتیب خاصی مرتب باشند.",
        "لازم نیست که اولین رابطه مورد استفاده در پیوند به ترتیب خاصی مرتب باشند.",
        "لازم نیست که دومین رابطه مورد استفاده در پیوند به ترتیب خاصی مرتب باشند.",
        "بر خلاف تکنیک ادغام، تکنیک درهم‌سازی نیازمند تنها یک گذر از هر دو رابطه پیوند خواهد بود."
      ],
      "answer": 0,
      "explanation": "برخلاف روش مرتب‌سازی-ادغام (Sort-Merge Join) که نیازمند مرتب بودن هر دو رابطه بر اساس صفت پیوند است، پیوند درهم‌سازی (Hash Join) به هیچ ترتیب خاصی در روابط ورودی نیاز ندارد."
    },
    {
      "id": 263,
      "exam": 11,
      "qNum": 15,
      "page": 61,
      "topic": "distributed-db",
      "question": "مشکل انتشار به‌هنگام‌سازی (Update propagation) در کدام‌یک از موارد زیر رخ می‌دهد؟",
      "options": [
        "Fragmentation Independence",
        "Location Independence",
        "Replication Independence",
        "Continuous Operation"
      ],
      "answer": 2,
      "explanation": "هنگامی که داده‌ها تکثیر (Replication) می‌شوند تا در چند سایت کپی داشته باشند، انتشار به‌روزرسانی‌های یک کپی به تمام کپی‌های دیگر (Update Propagation) برای حفظ سازگاری به یک چالش تبدیل می‌شود."
    },
    {
      "id": 264,
      "exam": 11,
      "qNum": 16,
      "page": 62,
      "topic": "distributed-db",
      "question": "در مورد تکه‌تکه شدن (Fragmentation) کدام گزینه صحیح است؟\nI. یک سیستم در صورتی از پاره‌سازی داده‌ها پشتیبانی می‌کند که بتواند یک رابطه مبنا را به تکه‌ها یا پاره‌ها تقسیم نمود و هر پاره مجزا بتواند در سایت‌های مختلف ذخیره شود.\nII. اساساً دو نوع پاره‌سازی وجود دارد، پاره‌سازی افقی و پاره‌سازی عمودی که به‌ترتیب متناظر عملگرهای گزینش و پرتو از جبر رابطه‌ای هستند\nIII. استقلال پاره‌سازی بدین اشاره دارد که کاربران با یک دید از داده‌هایی که از ترکیب منطقی پاره‌ها به‌وسیله پیوندهای مناسب و اجتماع‌ها ایجاد می‌شوند سروکار دارند.\nIV. سیستمی که از پاره‌سازی داده‌ها پشتیبانی می‌کند باید از استقلال پاره‌سازی (شفافیت پاره‌سازی) نیز",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 3,
      "explanation": "تمام چهار عبارت در مورد پاره‌سازی افقی/عمودی و اصل استقلال (شفافیت) پاره‌سازی در پایگاه داده‌های توزیع‌شده صحیح هستند.",
      "note": "انتهای عبارت IV در تصویر اصلی افتاده است (بخش «پشتیبانی کند.» چاپ نشده است)."
    },
    {
      "id": 265,
      "exam": 11,
      "qNum": 17,
      "page": 62,
      "topic": "distributed-db",
      "question": "فرآیند بهینه‌سازی تقاضا در سیستم توزیع‌شده به چه صورت است؟",
      "options": [
        "کل بهینه‌ساز توسط بهینه‌سازی سراسری انجام می‌شود.",
        "کل بهینه‌ساز توسط بهینه‌سازی محلی انجام می‌شود.",
        "ابتدا چند مرحله بهینه‌سازی محلی و پس از آن بهینه‌سازی سراسری انجام می‌شود.",
        "ابتدا یک مرحله بهینه‌سازی سراسری و پس از آن چند مرحله بهینه‌سازی محلی انجام می‌شود."
      ],
      "answer": 3,
      "explanation": "در سیستم‌های توزیع‌شده، ابتدا یک فاز بهینه‌سازی سراسری (انتخاب سایت‌ها و ترتیب انتقال داده بین شبکه) انجام می‌شود و سپس هر سایت درگیر، فاز بهینه‌سازی محلی خود را روی زیرپرس‌وجوی دریافتی اجرا می‌کند."
    },
    {
      "id": 266,
      "exam": 11,
      "qNum": 18,
      "page": 62,
      "topic": "advanced-olap-xml",
      "question": "کدام‌یک از ویژگی‌های سیستم پشتیبانی تصمیم، ماهیت فیزیکی دارد؟",
      "options": [
        "پایگاه داده اغلب دارای افزونگی کنترل‌شده است.",
        "ستون‌ها می‌توانند با یکدیگر ترکیب شوند.",
        "به‌طور کلی، جامعیت مهم نیست.",
        "کلیدها بیشتر شامل اجزا موقت هستند."
      ],
      "answer": 0,
      "explanation": "در سیستم‌های پشتیبانی تصمیم (DSS) و انبار داده، داشتن افزونگی کنترل‌شده (برای افزایش سرعت پرس‌وجوهای تحلیلی و کاهش پیوندها) یک ویژگی در سطح فیزیکی محسوب می‌شود."
    },
    {
      "id": 267,
      "exam": 11,
      "qNum": 19,
      "page": 62,
      "topic": "advanced-olap-xml",
      "question": "کدام گزینه از مشکلات رهیافت شمای ستاره‌ای (Star Schema approach) محسوب می‌شود؟\nI. شمای ستاره‌ای موردی است (بیشتر مبتنی بر مشاهدات است تا اصول).\nII. در واقع شماهای ستاره‌ای فیزیکی هستند و نه منطقی، هرچند معمولاً منطقی به نظر می‌رسند.\nIII. رهیافت شمای ستاره‌ای همیشه منجر به طراحی فیزیکی درستی نمی‌شود\nIV. جدول‌های بعد (dimantion tables) نیز می‌توانند یکنواخت نباشند.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 3,
      "explanation": "در نقد کلاسیک سی.جی. دیت بر شمای ستاره‌ای، هر چهار مورد (موردی بودن، ماهیت فیزیکی نه منطقی، تضمینی نبودن طراحی فیزیکی مناسب و احتمال یکنواخت نبودن جداول بُعد) به‌عنوان معایب آن ذکر شده‌اند.",
      "note": "در عبارت IV غلط املایی «dimantion tables» به‌جای «dimension tables» وجود دارد."
    },
    {
      "id": 268,
      "exam": 11,
      "qNum": 20,
      "page": 63,
      "topic": "advanced-olap-xml",
      "question": "مشکل اساسی در مورد پایگاه داده زمانمند (temporal) که برای حل آن از نوع داده interval استفاده می‌شود چیست؟",
      "options": [
        "پیچیدگی در ساختار فرهنگ داده",
        "کندی اجرای پرس‌وجوها",
        "پیچیدگی پرس‌وجوها و محدودیت‌ها",
        "عدم پشتیبانی عملگرهای پایگاه داده رابطه‌ای از داده‌های زمانمند"
      ],
      "answer": 2,
      "explanation": "بدون نوع داده بازه (interval)، بیان پرس‌وجوها و محدودیت‌های جامعیتی زمانی (مانند جلوگیری از هم‌پوشانی یا شکاف بین بازه‌ها) بسیار پیچیده می‌شود."
    },
    {
      "id": 269,
      "exam": 11,
      "qNum": 21,
      "page": 63,
      "topic": "advanced-olap-xml",
      "question": "اگر عملگرهای COLLAPSE و EXPAND را به‌ترتیب با C و E نمایش دهیم، آنگاه E(C(R)) هم‌ارز به چه گزینه‌ای است؟",
      "options": [
        "E(C(R)) = R",
        "C(R)",
        "E(R)",
        "C(E(R)) = C(R)"
      ],
      "answer": 2,
      "explanation": "از آنجا که COLLAPSE بازه‌های هم‌پوشان/مجاور را فقط ادغام می‌کند و مجموعه نقاط زمانی را تغییر نمی‌دهد، اعمال EXPAND روی نتیجه آن دقیقاً همان مجموعه نقاط بازشده یعنی E(R) را برمی‌گرداند."
    },
    {
      "id": 270,
      "exam": 11,
      "qNum": 22,
      "page": 63,
      "topic": "advanced-olap-xml",
      "question": "الگوریتم Semi-naive به چه منظور در پایگاه داده‌های استنتاجی مورد استفاده قرار می‌گیرد؟",
      "options": [
        "Resolution",
        "Recursive query processing",
        "Unification",
        "Evaluation"
      ],
      "answer": 1,
      "explanation": "الگوریتم ارزیابی نیمه‌ساده (Semi-naive) برای پردازش کارآمدتر پرس‌وجوهای بازگشتی (Recursive query processing) در پایگاه داده‌های استنتاجی (مانند Datalog) به کار می‌رود تا از تولید مجدد چندتایی‌های تکراری جلوگیری شود."
    },
    {
      "id": 271,
      "exam": 11,
      "qNum": 23,
      "page": 63,
      "topic": "advanced-olap-xml",
      "question": "کدام گزینه در رابطه با Datalog درست است؟\nI. در Datalog به قدرت توصیفی تأکید می‌شود، نه به قدرت محاسباتی.\nII. در ساده‌ترین شکل، بیان تقاضاها به‌صورت عبارات هورن کلوز (Horn Clause) بدون توابع توسط Datalog پشتیبانی می‌شود.\nIII. هدف اصلی Datalog، پشتیبانی از فرمول‌بندی اصول موضوعی استنتاجی (Deductive axims) است.\nIV. بر خلاف Prolog از Datlog نمی‌توان به‌عنوان زبان تقاضا استفاده کرد.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 0,
      "explanation": "Datalog یک زبان پرس‌وجوی استنتاجی بر پایه عبارات هورن کلوز بدون تابع است که بر قدرت توصیفی تأکید دارد. عبارت IV نادرست است زیرا Datalog دقیقاً برای استفاده به‌عنوان زبان تقاضا طراحی شده است.",
      "note": "در عبارت III «axims» به‌جای «axioms» و در عبارت IV «Datlog» به‌جای «Datalog» چاپ شده است."
    },
    {
      "id": 272,
      "exam": 11,
      "qNum": 24,
      "page": 63,
      "topic": "architecture-models",
      "question": "کدام گزینه درست است؟\nI. OID ها نیاز کاربر را به کلید برطرف نمی‌کنند،\nII. سیستم‌های شیءگرا معمولاً محدودیت جامعیتی اعلانی را پشتیبانی می‌کنند،\nIII. سیستم‌های کوداسیل نسبت به سیستم‌های رابطه‌ای، به سیستم‌های شیءگرا نزدیک‌ترند.\nIV. در سیستم‌های شیءگرا مفاهیم کلاس، نمونه و مجموعه از یکدیگر متمایز هستند.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 2,
      "explanation": "سیستم‌های شیءگرا معمولاً از قیود جامعیتی اعلانی (Declarative Integrity Constraints) پشتیبانی نمی‌کنند (عبارت II نادرست است)، بنابراین گزینه‌های I، III و IV صحیح‌اند."
    },
    {
      "id": 273,
      "exam": 12,
      "qNum": 1,
      "page": 65,
      "topic": "recovery-storage",
      "question": "اگر تراکنشی به نقطه پایان نرسد سیستم کدام‌یک از موارد زیر را به‌طور خودکار اجرا می‌کند؟",
      "options": [
        "Commit",
        "System recovery",
        "Media recovery",
        "Transaction recovery"
      ],
      "answer": 3,
      "explanation": "اگر یک تراکنش به نقطه پایان عادی (Commit) نرسد و با شکست مواجه شود، سیستم به‌طور خودکار بازیابی تراکنش (Transaction recovery) را اجرا کرده و تغییرات آن را Undo/Rollback می‌کند."
    },
    {
      "id": 274,
      "exam": 12,
      "qNum": 2,
      "page": 65,
      "topic": "concurrency-control",
      "question": "مهم‌ترین مشکل روش قفل‌گذاری دومرحله‌ای چیست؟",
      "options": [
        "بن‌بست",
        "به‌هنگام‌سازی",
        "تراکنش موفق",
        "تراکنش ناموفق"
      ],
      "answer": 0,
      "explanation": "اگرچه پروتکل قفل‌گذاری دومرحله‌ای (2PL) سریال‌پذیری را تضمین می‌کند، اما از بن‌بست (Deadlock) جلوگیری نمی‌کند و بن‌بست مهم‌ترین مشکل این روش است."
    },
    {
      "id": 275,
      "exam": 12,
      "qNum": 3,
      "page": 65,
      "topic": "concurrency-control",
      "question": "روش قفل‌گذاری دومرحله‌ای باعث حل کدام مشکل ناشی از هم‌روندی تراکنش‌ها می‌شود.",
      "options": [
        "مشکل وابستگی تثبیت‌شده",
        "مشکل ناسازگاری",
        "مشکل نتیجه ازدست‌رفته",
        "مشکل تحلیل ناسازگاری"
      ],
      "answer": 1,
      "explanation": "پروتکل قفل‌گذاری دومرحله‌ای (2PL) با تضمین سریال‌پذیری، مشکل ناسازگاری در اجرای هم‌روند تراکنش‌ها را برطرف می‌سازد.",
      "note": "در گزینه ۱ به‌جای «وابستگی تثبیت‌نشده»، «وابستگی تثبیت‌شده» چاپ شده است؛ همچنین 2PL در عمل مشکلات نتیجه ازدست‌رفته و تحلیل ناسازگار را نیز حل می‌کند و کلید رسمی گزینه «ب» است."
    },
    {
      "id": 276,
      "exam": 12,
      "qNum": 4,
      "page": 65,
      "topic": "transactions-acid",
      "question": "تخطی نکردن از هر محدودیت جامعیتی شناخته‌شده، تعریف چه اصطلاحی در پایگاه داده بوده و اجرا و تضمین آن به عهده کیست؟",
      "options": [
        "درستی (Correctness) و بر عهده مدیر تراکنش",
        "سازگاری (Consistency) و بر عهده DBMS",
        "درستی (Correctness) و بر عهده DBMS",
        "ماندگاری (Durability) و بر عهده ناظر تراکنش"
      ],
      "answer": 1,
      "explanation": "حفظ تمام محدودیت‌های جامعیتی (Integrity Constraints) تعریف خاصیت سازگاری (Consistency) در ACID است که تضمین اجرای آن بر عهده سیستم مدیریت پایگاه داده (DBMS) می‌باشد."
    },
    {
      "id": 277,
      "exam": 12,
      "qNum": 5,
      "page": 65,
      "topic": "transactions-acid",
      "question": "کدام مورد جداسازی (Isolation) را از دید ACID تضمین می‌کند؟",
      "options": [
        "پایداری (Durability)",
        "صحت (Correctness)",
        "سریال‌سازی (Serializability)",
        "تجزیه‌ناپذیری (Atomicity)"
      ],
      "answer": 3,
      "explanation": "از دیدگاه علمی، خاصیت جداسازی (Isolation) توسط سریال‌سازی (Serializability) تضمین می‌شود که باعث می‌گردد اثر اجرای هم‌روند تراکنش‌ها معادل یک اجرای سری باشد.",
      "note": "کلید رسمی پاسخ‌نامه (صفحه ۶۹) گزینه «د» (تجزیه‌ناپذیری / Atomicity) را ثبت کرده است، اما به‌صورت علمی پاسخ صحیح گزینه «ج» (سریال‌سازی / Serializability) است."
    },
    {
      "id": 278,
      "exam": 12,
      "qNum": 6,
      "page": 65,
      "topic": "concurrency-control",
      "question": "هم‌روندی در پایگاه داده سبب کدام‌یک از مشکلات زیر می‌شود؟\nI. propagating update problem\nII. inconsistency analyze problem\nIII. the last update problem\nIV. the uncommitted dependence problem",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 2,
      "explanation": "سه مشکل کلاسیک هم‌روندی در پایگاه داده عبارت‌اند از: به‌روزرسانی ازدست‌رفته (Lost update)، وابستگی تثبیت‌نشده (Uncommitted dependency) و تحلیل ناسازگار (Inconsistent analysis).",
      "note": "در صورت سؤال غلط‌های املایی وجود دارد (inconsistency analyze به‌جای inconsistent analysis، last update به‌جای lost update و uncommitted dependence به‌جای uncommitted dependency). همچنین کلید رسمی گزینه «ج» (I, III, IV) است در حالی‌که مشکل I (propagating update) مربوط به تکثیر در پایگاه داده‌های توزیع‌شده است و سه مشکل کلاسیک هم‌روندی موارد (II, III, IV) هستند."
    },
    {
      "id": 279,
      "exam": 12,
      "qNum": 7,
      "page": 65,
      "topic": "concurrency-control",
      "question": "کدام‌یک از گزینه‌های زیر درست است؟",
      "options": [
        "بیشترین سطح جداسازی، کمترین سطح تداخل و بیشترین هم‌روندی را دارد.",
        "بیشترین سطح جداسازی، بیشترین سطح تداخل و بیشترین هم‌روندی را دارد.",
        "پایین‌ترین سطح جداسازی، کمترین تداخل و کمترین هم‌روندی را دارد.",
        "پایین‌ترین سطح جداسازی، بالاترین تداخل و بالاترین هم‌روندی را دارد."
      ],
      "answer": 3,
      "explanation": "بین سطح جداسازی (Isolation) و هم‌روندی (Concurrency) رابطه معکوس وجود دارد؛ هرچه سطح جداسازی پایین‌تر باشد، هم‌روندی و احتمال تداخل (ناهنجاری‌ها) بیشتر می‌شود."
    },
    {
      "id": 280,
      "exam": 12,
      "qNum": 8,
      "page": 66,
      "topic": "concurrency-control",
      "question": "شرط کافی برای آنکه یک طرح اجرا فاقد آبشار باشد این است که اگر تراکنشی هر به‌هنگام‌سازی تراکنش دیگر را ببیند ...............",
      "options": [
        "باید پیش از آن تراکنش خاتمه یابد.",
        "نباید پیش از آن تراکنش خاتمه یابد.",
        "باید همزمان با آن تراکنش اجرا شود.",
        "هیچ‌کدام"
      ],
      "answer": 1,
      "explanation": "اگر تراکنش دوم نتیجه به‌روزرسانی تراکنش اول را بخواند، نباید پیش از پایان (Commit) تراکنش اول خاتمه یابد تا از ایجاد طرح نامعتبر جلوگیری شود.",
      "note": "شرط «نباید پیش از آن تراکنش خاتمه یابد» در واقع تعریف دقیق طرح بازیابی‌پذیر (Recoverable) است و برای فاقد آبشار بودن (Cascadeless)، تراکنش دوم باید فقط داده‌های تثبیت‌شده (Committed) را بخواند؛ کلید رسمی گزینه «ب» است."
    },
    {
      "id": 281,
      "exam": 12,
      "qNum": 9,
      "page": 66,
      "topic": "security-integrity",
      "question": "کدام‌یک از روش‌های رمزگذاری زیر از خاصیت غیرممکن بودن تجزیه عوامل اول یک عدد استفاده می‌کند؟",
      "options": [
        "RSA",
        "DES",
        "AES",
        "Rijndael"
      ],
      "answer": 0,
      "explanation": "الگوریتم رمزنگاری کلید عمومی RSA بر پایه دشواری محاسباتی تجزیه اعداد صحیح بسیار بزرگ به عوامل اولشان بنا شده است."
    },
    {
      "id": 282,
      "exam": 12,
      "qNum": 10,
      "page": 66,
      "topic": "security-integrity",
      "question": "کدام گزینه مربوط به شباهت بین امنیت و جامعیت مربوط است؟",
      "options": [
        "درباره قیدهایی که کاربران نباید آن‌ها را نقض کنند اطلاع داشته باشند.",
        "در مقابل کاربران غیرمجاز محافظت شود.",
        "اطمینان از درستی را حاصل کنند.",
        "در مقابل کاربران مجاز محافظت شود."
      ],
      "answer": 0,
      "explanation": "شباهت امنیت (Security) و جامعیت (Integrity) در این است که سیستم در هر دو مورد باید از قیدها و قواعدی که کاربران نباید آن‌ها را نقض کنند آگاه باشد و بر اجرای آن‌ها نظارت کند.",
      "note": "در صورت سؤال واژه «مربوط» دو بار تکرار شده است."
    },
    {
      "id": 283,
      "exam": 12,
      "qNum": 11,
      "page": 66,
      "topic": "security-integrity",
      "question": "مجازشماری چگونه باعث افزایش کارایی می‌شود؟",
      "options": [
        "به‌جای اینکه در زمان ترجمه انجام شود در زمان اجرا انجام می‌شود.",
        "به‌جای اینکه در زمان اجرا انجام شود در زمان ترجمه انجام می‌شود.",
        "این مکانیسم‌ها برای اهداف مشخص در سیستم تعبیه شده‌اند.",
        "با استفاده از هم‌روندی فرایندها."
      ],
      "answer": 1,
      "explanation": "انجام بررسی‌های مجوز دسترسی در زمان کامپایل/ترجمه (Compile-time) به‌جای زمان اجرا (Run-time)، سربار اجرایی را کاهش داده و کارایی سیستم را افزایش می‌دهد."
    },
    {
      "id": 284,
      "exam": 12,
      "qNum": 12,
      "page": 66,
      "topic": "query-optimization",
      "question": "فرمول هزینه‌ای به‌طور معمول به چه عاملی بستگی دارد؟",
      "options": [
        "هزینه اجرا",
        "کاتالوگ سیستم",
        "طرح پرسش",
        "I/O های دیسک"
      ],
      "answer": 3,
      "explanation": "چون زمان دسترسی به دیسک بسیار کندتر از پردازش در حافظه اصلی است، فرمول هزینه بهینه‌ساز پرس‌وجو معمولاً بر اساس تعداد عملیات ورودی/خروجی (I/O) دیسک تخمین زده می‌شود."
    },
    {
      "id": 285,
      "exam": 12,
      "qNum": 13,
      "page": 66,
      "topic": "relational-algebra-sql",
      "question": "در جبر رابطه‌ای کدام‌یک از اعمال زیر جابجاپذیر نیستند؟",
      "options": [
        "اجتماع، اشتراک",
        "پیوند",
        "تفاضل",
        "تفاضل و تقسیم"
      ],
      "answer": 3,
      "explanation": "عملگرهای اجتماع، اشتراک و پیوند طبیعی جابجاپذیر (Commutative) هستند، اما تفاضل (Difference) و تقسیم (Division) خاصیت جابجایی ندارند."
    },
    {
      "id": 286,
      "exam": 12,
      "qNum": 14,
      "page": 66,
      "topic": "query-optimization",
      "question": "اهداف اصلی فرآیند بهینه‌سازی چیست؟\nI. اجتناب از ضرب دکارتی\nII. حداقل کردن تعداد تاپل‌ها\nIII. تجزیه کردن به پرسش‌های کوچک",
      "options": [
        "(I)",
        "(I, II)",
        "(I, III)",
        "(I, II, III)"
      ],
      "answer": 1,
      "explanation": "مهم‌ترین اهداف بهینه‌سازی پرس‌وجو شامل اجتناب از ضرب‌های دکارتی پرهزینه و کاهش هرچه زودتر تعداد چندتایی‌های (تاپل‌های) میانی و صفات با اعمال گزینش و پرتو است."
    },
    {
      "id": 287,
      "exam": 12,
      "qNum": 15,
      "page": 67,
      "topic": "distributed-db",
      "question": "تعریف زیر معرف چه اصطلاحی است؟\n\"سیستمی که شامل یک مجموعه از سایت‌ها که از طریق نوعی شبکه ارتباطی به یکدیگر متصل شده‌اند.\"",
      "options": [
        "بانک اطلاعاتی شی‌گرا",
        "بانک اطلاعاتی مبتنی بر منطق",
        "پایگاه داده‌های توزیع‌شده",
        "پایگاه داده‌های زمانی"
      ],
      "answer": 2,
      "explanation": "مجموعه‌ای از سایت‌های متصل به هم از طریق یک شبکه ارتباطی که هر سایت بخشی از پایگاه داده را ذخیره و پردازش می‌کند، تعریف کلاسیک پایگاه داده توزیع‌شده (Distributed DB) است."
    },
    {
      "id": 288,
      "exam": 12,
      "qNum": 16,
      "page": 67,
      "topic": "distributed-db",
      "question": "عبارت زیر در مورد چه نوع از پایگاه داده‌های توزیع‌شده مناسب‌تر است؟\n\"همه بانک‌های اطلاعاتی هر کدام نسخه‌ای از نرم‌افزار یکسان را روی کامپیوترهای سازگار اجرا می‌کنند\"",
      "options": [
        "همگون",
        "ناهمگون",
        "همگونی سخت",
        "ناهمگونی سخت"
      ],
      "answer": 2,
      "explanation": "هنگامی که تمامی سایت‌ها از یک نرم‌افزار DBMS یکسان بر روی سخت‌افزار و سیستم‌عامل‌های سازگار استفاده می‌کنند، سیستم دارای همگونی سخت (Strictly Homogeneous) است."
    },
    {
      "id": 289,
      "exam": 12,
      "qNum": 17,
      "page": 67,
      "topic": "distributed-db",
      "question": "کدام‌یک از عبارات زیر بزرگ‌ترین عیب سیستم‌های توزیع‌شده محسوب می‌شود؟",
      "options": [
        "پدیده افزونگی داده",
        "پیچیدگی از نظر تکنیکی",
        "پیچیدگی از نظر کارایی پردازش",
        "کاهش قابلیت امنیت"
      ],
      "answer": 1,
      "explanation": "بزرگ‌ترین عیب پایگاه داده‌های توزیع‌شده پیچیدگی فنی (Technical Complexity) آن در مواردی مانند بهینه‌سازی پرس‌وجو، مدیریت تراکنش‌های توزیع‌شده، کنترل هم‌روندی و بازیابی است."
    },
    {
      "id": 290,
      "exam": 12,
      "qNum": 18,
      "page": 67,
      "topic": "advanced-olap-xml",
      "question": "کدام‌یک از موارد زیر از نقاط ضعف data warehouse محسوب می‌شود؟\nI. استفاده غیرکارا از عملیات رابطه‌ای\nII. خطاهای طراحی معماری\nIII. نبود مقیاس‌پذیری در DBMS\nIV. خطاهای طراحی پایگاه",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 3,
      "explanation": "بر اساس طبقه‌بندی کتاب مرجع (دیت)، هر چهار مورد از نقاط ضعف و چالش‌های رایج در پیاده‌سازی انبارهای داده (Data Warehouse) به شمار می‌آیند."
    },
    {
      "id": 291,
      "exam": 12,
      "qNum": 19,
      "page": 67,
      "topic": "advanced-olap-xml",
      "question": "کدام گزینه در مورد انبار داده و بازار داده صحیح است؟",
      "options": [
        "هر دو در تمام موارد عملکرد یکسانی دارند",
        "انبار داده زیرمجموعه‌هایی از بازار داده است",
        "در انبار داده استخراج و آماده‌سازی داده‌های موردنیاز به‌طور مستقیم از منابع محلی صورت می‌گیرد",
        "تفاوت عمده بین بازار داده و انبار داده در اختصاصی بودن و فرار بودن است"
      ],
      "answer": 3,
      "explanation": "بازار داده (Data Mart) برخلاف انبار داده (Data Warehouse) که جامع و سازمانی است، معمولاً محدود به یک واحد یا موضوع خاص است (برعکس گزینه ۲، بازار داده زیرمجموعه انبار داده است)."
    },
    {
      "id": 292,
      "exam": 12,
      "qNum": 20,
      "page": 67,
      "topic": "distributed-db",
      "question": "کدام عبارت در مورد تکثیر و مدیریت کپی درست است؟",
      "options": [
        "در مدیریت کپی انتشار خودکار وجود دارد",
        "در تکثیر به‌هنگام‌سازی یک کپی به‌طور خودکار به تمام کپی‌ها منتشر می‌شود",
        "تکثیر در حالت کلی کارآمدتر از مدیریت کپی است",
        "تکثیر معمولاً به‌معنای تکثیر همگام است"
      ],
      "answer": 1,
      "explanation": "در تکثیر (Replication)، سیستم وظیفه دارد به‌روزرسانی‌های انجام‌شده روی یک کپی را به‌صورت خودکار به سایر کپی‌ها منتشر کند، در حالی که در مدیریت کپی (Copy Management) انتشار معمولاً به‌صورت دستی یا زمان‌بندی‌شده انجام می‌شود."
    },
    {
      "id": 293,
      "exam": 12,
      "qNum": 21,
      "page": 68,
      "topic": "advanced-olap-xml",
      "question": "کدام‌یک از موارد زیر در مورد پایگاه داده زمانی صحیح می‌شود؟\nI. نبود محدودیت‌های جامعیتی مناسب از مشکلات بانک اطلاعاتی زمانی است.\nII. برهه زمانی، به واحدهای زمانی را که به هدف خاصی مربوط می‌شوند، گویند.\nIII. عملگرهای Expand و Collapse تک‌عملوندی هستند.\nIV. بانک اطلاعاتی زمانی معمولاً کمتر به‌روز می‌شوند.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 1,
      "explanation": "در پایگاه داده‌های زمانی، بیان قیود جامعیتی مناسب دشوار است و این پایگاه‌ها عمدتاً تاریخی و افزایشی هستند و کمتر تغییر (به‌روزرسانی مخرب) می‌بینند.",
      "note": "کلید رسمی گزینه «ب» (I, II, IV) است؛ با این حال از نظر فنی عملگرهای EXPAND و COLLAPSE روی یک رابطه زمانی عمل می‌کنند و تک‌عملوندی محسوب می‌شوند."
    },
    {
      "id": 294,
      "exam": 12,
      "qNum": 22,
      "page": 68,
      "topic": "advanced-olap-xml",
      "question": "فرض کنید رابطه زمانی R به‌صورت زیر باشد آنگاه کدام گزینه زیر درست است؟\nS# | DURING\nS1 | [d03:d06]\nS2 | [d03:d05]\nS2 | [d04:d06]",
      "options": [
        "PACK r ON DURING دارای سه چندتایی است.",
        "UNPACK r ON DURING دارای ۱۴ چندتایی است.",
        "UNPACK r ON DURING دارای ۱۰ چندتایی است.",
        "UNPACK r ON DURING دارای ۱۲ چندتایی است."
      ],
      "answer": 1,
      "explanation": "عملگر PACK بازه‌های هم‌پوشان یا مجاور با کلید مشابه (S2) را ادغام می‌کند و عملگر UNPACK هر بازه را به نقاط زمانی منفرد می‌شکند.",
      "note": "ناهماهنگی در جدول و کلید رسمی: برای جدول چاپ‌شده (S1:[d03:d06]، S2:[d03:d05]، S2:[d04:d06])، حاصل PACK دارای ۲ چندتایی است و حاصل UNPACK به‌صورت مجموعه‌ای ۸ چندتایی یکتا دارد (یا ۱۰ چندتایی در صورت تکرار). هیچ‌کدام با عدد ۱۴ مطابقت ندارد، اما کلید رسمی گزینه «ب» ثبت شده است."
    },
    {
      "id": 295,
      "exam": 12,
      "qNum": 23,
      "page": 68,
      "topic": "advanced-olap-xml",
      "question": "کدام‌یک از موارد ذیل از اهداف سیستم‌های بانک اطلاعات مبتنی بر proof-theoretic است؟\nI. بانک اطلاعات را در هر زمان به‌عنوان مجموعه‌ای از رابطه‌های صریح دانست که هر کدام شامل مجموعه‌ای از چندتایی‌های صریح است.\nII. اجرای تقاضا به‌معنای اثبات این نکته است که یک فرمول مشخص، نتیجه‌ی منطقی آن اصول موضوعی است.\nIII. اجرای تقاضا را می‌توان ارزیابی فرمول‌ها (عبارات بولی) روی آن چندتایی‌ها و رابطه‌های صریح دانست\nIV. بانک اطلاعات را در هر زمان به‌عنوان مجموعه‌ای از احکام درست دانست که می‌تواند از آن اصول موضوعی اثبات گردد.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, IV)"
      ],
      "answer": 3,
      "explanation": "در دیدگاه اثبات‌نظری (Proof-theoretic)، پایگاه داده مجموعه‌ای از احکام درست قابل اثبات از اصول موضوعی است و اجرای تقاضا به معنای اثبات منطقی فرمول است (II و IV). عبارات I و III دیدگاه مدل‌نظری (Model-theoretic) را توصیف می‌کنند."
    },
    {
      "id": 296,
      "exam": 12,
      "qNum": 24,
      "page": 68,
      "topic": "architecture-models",
      "question": "معادل Foreign Key در سیستم‌های بانک‌های اطلاعاتی شیءگرایی چیست؟",
      "options": [
        "Relationship",
        "Primary Key",
        "Pointer",
        "OID"
      ],
      "answer": 0,
      "explanation": "در پایگاه داده‌های شیءگرا ارتباط بین اشیا به‌جای استفاده از کلیدهای خارجی (Foreign Key) از طریق مفهوم رابطه (Relationship) مدل‌سازی می‌شود."
    },
    {
      "id": 297,
      "exam": 13,
      "qNum": 1,
      "page": 70,
      "topic": "transactions-acid",
      "question": "زمانی که یک نقطه تثبیت (Commit point) ایجاد می‌گردد، چه اعمالی انجام می‌شود؟\nI. همه به‌هنگام‌سازی‌های پایگاه داده برای ثبت فیزیکی ضمانت می‌شوند.\nII. همه به‌روزرسانی‌ها که توسط واحد منطقی کار انجام پذیرفته، پادکرد (Rollback) می‌شوند.\nIII. همه مکان‌یابی‌ها که در طول اجرای تراکنش به تاپل‌های مشخصی صورت گرفته بود، از بین می‌رود.\nIV. همه قفل‌های تاپل‌هایی که در تراکنش شرکت داشته‌اند، آزاد می‌شود.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 2,
      "explanation": "در هنگام ایجاد نقطه تثبیت (Commit)، تغییرات تراکنش دائمی و آماده ثبت فیزیکی می‌شوند (I)، موقعیت‌یابی‌های فعلی روی تاپل‌ها (مکان‌نماها) از بین می‌روند (III) و همه قفل‌های در اختیار تراکنش آزاد می‌شوند (IV). پادکرد (Rollback) تنها هنگام شکست یا لغو تراکنش انجام می‌شود."
    },
    {
      "id": 298,
      "exam": 13,
      "qNum": 2,
      "page": 70,
      "topic": "transactions-acid",
      "question": "کدام‌یک از موارد زیر درباره خصوصیات تراکنش صحیح است؟",
      "options": [
        "تراکنش‌ها تجزیه‌پذیر هستند یعنی قسمتی از یک تراکنش می‌تواند اجرا نشود.",
        "تراکنش‌ها پایگاه داده را از یک وضع درست به وضعیت درست دیگری انتقال می‌دهند.",
        "درستی پایگاه داده در اثنای اجرای تراکنش، لزوماً باید حفظ شود.",
        "در صورت خرابی سیستم پس از تثبیت تراکنش، به‌هنگام‌سازی‌های آن تراکنش پادکرد می‌شود."
      ],
      "answer": 1,
      "explanation": "طبق خاصیت سازگاری (Consistency)، هر تراکنش باید پایگاه داده را از یک وضعیت سازگار و درست به وضعیت سازگار دیگری منتقل کند؛ ممکن است در حین اجرای تراکنش، پایگاه داده موقتاً ناسازگار شود اما در پایان باید سازگار باشد."
    },
    {
      "id": 299,
      "exam": 13,
      "qNum": 3,
      "page": 70,
      "topic": "recovery-storage",
      "question": "برای تراکنشی که قبل از خرابی سیستم با موفقیت به اتمام رسیده، اما مدیر تراکنش نتوانسته بافرها را به صورت فیزیکی به پایگاه داده انتقال دهد، در زمان شروع مجدد چه عملی انجام می‌شود؟",
      "options": [
        "Redo",
        "Undo",
        "Commit",
        "Rollback"
      ],
      "answer": 0,
      "explanation": "تراکنشی که پیش از خرابی Commit شده است طبق خاصیت ماندگاری (Durability) باید تغییراتش حفظ شود؛ بنابراین در زمان بازیابی با استفاده از فایل لاگ، عمل بازاجرا (Redo) روی آن انجام می‌گیرد."
    },
    {
      "id": 300,
      "exam": 13,
      "qNum": 4,
      "page": 70,
      "topic": "recovery-storage",
      "question": "امکانات نسخه‌سازی و برگرداندن (dump/restoring) در کدام نوع ترمیم استفاده می‌شود؟",
      "options": [
        "ترمیم تراکنش",
        "ترمیم سیستم",
        "ترمیم پایگاه داده",
        "ترمیم رسانه"
      ],
      "answer": 3,
      "explanation": "در خرابی رسانه (Media failure) مانند آسیب دیدن دیسک، داده‌ها با بازیابی از نسخه پشتیبان (dump/restore) و سپس اعمال تغییرات تراکنش‌های تثبیت‌شده از روی لاگ ترمیم می‌شوند."
    },
    {
      "id": 301,
      "exam": 13,
      "qNum": 5,
      "page": 70,
      "topic": "concurrency-control",
      "question": "کدام‌یک از اشکال هم‌روندی تراکنش‌ها، منجر به ایجاد مشکلات تحلیل ناسازگار و خواندن تکرارنشدنی می‌گردد؟",
      "options": [
        "RR. تراکنش‌های A و B هر دو تاپل t را می‌خوانند.",
        "RW. تراکنش A تاپل t را می‌خواند، سپس تراکنش B می‌خواهد روی تاپل t بنویسد.",
        "WR. تراکنش A تاپل t را می‌نویسد، سپس تراکنش B می‌خواهد تاپل t را بخواند.",
        "WW. تراکنش A تاپل t را می‌نویسد، سپس تراکنش B می‌خواهد تاپل t را بنویسد."
      ],
      "answer": 1,
      "explanation": "الگوی تداخل RW (خواندن توسط یک تراکنش و نوشتن توسط تراکنش دیگر روی همان داده) باعث بروز مشکلات تحلیل ناسازگار (Inconsistent analysis) و خواندن تکرارنشدنی (Unrepeatable read) می‌شود."
    },
    {
      "id": 302,
      "exam": 13,
      "qNum": 6,
      "page": 71,
      "topic": "concurrency-control",
      "question": "استفاده از تکنیک قفل‌گذاری در عملیات شکل زیر، موجب اجتناب از کدام مشکل هم‌روندی شده است؟\n\nزمان t1 | Transaction B: UPDATE t {دریافت قفل X بر روی t}\nزمان t2 | Transaction A: RETRIEVE t {درخواست قفل S بر روی t}\nزمان t3 | Transaction A: wait | Transaction B: COMMIT / ROLLBACK {آزاد سازی قفل S بر روی t}\nزمان t4 | Transaction A: wait -> resume: RETRIEVE t (از سرگیری) {دریافت قفل S بر روی t}",
      "options": [
        "مشکل نتیجه ازدست‌رفته در زمان t3",
        "مشکل بن‌بست بعد از زمان t2",
        "مشکل تحلیل ناسازگار در زمان t3",
        "مشکل وابستگی تثبیت‌نشده در زمان t2"
      ],
      "answer": 3,
      "explanation": "در زمان t2، تراکنش A قصد خواندن تاپل t را دارد که توسط تراکنش B تغییر کرده و هنوز تثبیت نشده است. قفل‌گذاری باعث انتظار A تا پایان B می‌شود و از خواندن کثیف یا وابستگی تثبیت‌نشده (Uncommitted dependency) جلوگیری می‌کند.",
      "note": "در تصویر اصلی در زمان t3 عبارت «آزاد سازی قفل S بر روی t» چاپ شده که خطای تایپی برای «آزادسازی قفل X بر روی t» است (زیرا در زمان t1 قفل X دریافت شده بود)."
    },
    {
      "id": 303,
      "exam": 13,
      "qNum": 7,
      "page": 71,
      "topic": "concurrency-control",
      "question": "کدام‌یک از موارد زیر صحیح است؟",
      "options": [
        "یک طرح اجرا از یک مجموعه تراکنش، توالی‌پذیر است اگر و فقط اگر معادل اجرای متوالی تراکنش‌ها باشد.",
        "بدون تبعیت از پروتکل قفل‌گذاری دومرحله‌ای، همه طرح‌های اجرای هم‌روند، توالی‌پذیر هستند.",
        "زمانی که تراکنش‌ها در سطح جدایی بیشینه اجرا شوند، ممکن است مشکل شبه‌داده به وجود آید.",
        "دانه‌بندی کوچک‌تر قفل، هم‌روندی و سربار عملیات را کاهش می‌دهد."
      ],
      "answer": 0,
      "explanation": "طبق تعریف، یک برنامه هم‌روند زمانی توالی‌پذیر (Serializable) است که نتیجه آن معادل یک ترتیب اجرای متوالی (Serial) از همان تراکنش‌ها باشد. سایر گزینه‌ها نادرستند (دانه‌بندی کوچک‌تر هم‌روندی و سربار را افزایش می‌دهد)."
    },
    {
      "id": 304,
      "exam": 13,
      "qNum": 8,
      "page": 71,
      "topic": "security-integrity",
      "question": "برای بانک‌های اطلاعاتی که در آن‌ها داده‌ها دارای ساختار طبقه‌بندی ایستا و دقیقی هستند، از کدام روش امنیت داده‌ها استفاده می‌شود؟",
      "options": [
        "کنترل دستیابی محتاطانه",
        "کنترل دستیابی الزامی",
        "کنترل دستیابی تقسیم و حل",
        "حفاظت وارسی‌شده"
      ],
      "answer": 1,
      "explanation": "کنترل دستیابی الزامی (MAC) برای محیط‌هایی که داده‌ها و کاربران دارای سطوح امنیتی و طبقه‌بندی ایستا و مشخصی هستند (مانند سیستم‌های نظامی و دولتی) به کار می‌رود."
    },
    {
      "id": 305,
      "exam": 13,
      "qNum": 9,
      "page": 71,
      "topic": "security-integrity",
      "question": "در رابطه با بانک‌های اطلاعاتی آماری، کدام مورد صحیح است؟\nI. پرس‌وجوهایی که به اطلاعات انفرادی نیاز دارند را اجازه می‌دهد.\nII. پرس‌وجوهایی که به اطلاعات تجمیعی نیاز دارند را اجازه می‌دهد.\nIII. ممکن است با استنتاج از پرس‌وجوهای مجاز، پاسخی برای پرس‌وجوی غیرمجاز حدس زد.",
      "options": [
        "I, II",
        "I, III",
        "II, III",
        "I, II, III"
      ],
      "answer": 2,
      "explanation": "پایگاه‌های داده آماری فقط پرس‌وجوهای تجمیعی (مانند میانگین و مجموع) را مجاز می‌دانند و دسترسی مستقیم به رکوردهای فردی را محدود می‌کنند، اما همچنان در برابر حملات استنتاجی (Inference) آسیب‌پذیر هستند."
    },
    {
      "id": 306,
      "exam": 13,
      "qNum": 10,
      "page": 72,
      "topic": "security-integrity",
      "question": "کدام الگوریتم رمزنگاری داده‌ها شامل دو کلید (یک کلید برای رمزگذاری و کلید دیگر برای رمزگشایی) است؟",
      "options": [
        "DES",
        "RSA",
        "AES",
        "DSS"
      ],
      "answer": 1,
      "explanation": "الگوریتم RSA یک روش رمزنگاری نامتقارن (کلید عمومی) است که از دو کلید متفاوت (عمومی و خصوصی) برای رمزگذاری و رمزگشایی استفاده می‌کند؛ در حالی که DES و AES متقارن (تک‌کلیدی) هستند."
    },
    {
      "id": 307,
      "exam": 13,
      "qNum": 11,
      "page": 72,
      "topic": "query-optimization",
      "question": "در کدام مرحله از پردازش پرس‌وجو، بهینه‌ساز برای هر عملیات، مجموعه‌ای از رویه‌های پیاده‌سازی از پیش تعریف‌شده را فراهم می‌سازد؟",
      "options": [
        "تبدیل پرس‌وجو به یک فرم کانونی",
        "انتخاب روال‌های کاندید سطح پایین",
        "تبدیل پرس‌وجو به یک فرم بینابینی",
        "تولید طرح‌های اجرای پرس‌وجو"
      ],
      "answer": 1,
      "explanation": "در مدل چهارمرحله‌ای پردازش پرس‌وجو (دیت)، پس از تبدیل به فرم درونی و فرم کانونی، در مرحله سوم یعنی «انتخاب روال‌های کاندید سطح پایین»، برای هر عملگر روش‌های پیاده‌سازی موجود (با توجه به شاخص‌ها و ساختار فیزیکی) مشخص می‌شوند."
    },
    {
      "id": 308,
      "exam": 13,
      "qNum": 12,
      "page": 72,
      "topic": "query-optimization",
      "question": "شکستن پرس‌وجو حاوی چندین متغیر بازه‌ای، به دنباله‌ای از پرس‌وجوهای کوچک‌تر که هرکدام شامل یک یا دو متغیر بازه‌ای است، چه نام دارد؟",
      "options": [
        "جداسازی (Detachment)",
        "جایگزینی تاپل (Tuple substitution)",
        "تجزیه پرس‌وجو (Query decomposition)",
        "تقسیم و حل (Divided and conquare)"
      ],
      "answer": 2,
      "explanation": "در الگوریتم بهینه‌سازی پرس‌وجو (مانند INGRES)، فرایند شکستن یک پرس‌وجوی چندمتغیره به دنباله‌ای از پرس‌وجوهای کوچک‌تر، «تجزیه پرس‌وجو» (Query decomposition) نامیده می‌شود.",
      "note": "در گزینه ۴ متن اصلی عبارت انگلیسی به‌صورت «Divided and conquare» چاپ شده که خطای تایپی برای «Divide and conquer» است."
    },
    {
      "id": 309,
      "exam": 13,
      "qNum": 13,
      "page": 72,
      "topic": "query-optimization",
      "question": "در کدام روش گروه‌بندی، دو رابطه به ترتیب فیزیکی پیمایش شده و نتیجه کلی پیوند می‌تواند در یک گذر از داده‌ها حاصل شود؟",
      "options": [
        "جستجوی غیرهوشمند",
        "جستجوی شاخص",
        "جستجوی درهم‌ساز",
        "ادغام"
      ],
      "answer": 3,
      "explanation": "در روش پیوند ادغامی (Merge join)، هر دو رابطه بر اساس صفت پیوند به‌صورت مرتب (ترتیب فیزیکی) پیمایش می‌شوند و نتیجه پیوند تنها با یک بار گذر از هر دو رابطه تولید می‌گردد."
    },
    {
      "id": 310,
      "exam": 13,
      "qNum": 14,
      "page": 72,
      "topic": "distributed-db",
      "question": "کدام‌یک از موارد زیر از مزایای تکه‌تکه شدن (Fragmentation) داده‌ها در سیستم توزیع‌شده است؟",
      "options": [
        "داده‌ها در جایی که به‌طور مکرر استفاده می‌شود، ذخیره می‌گردند",
        "در پاسخ به نیازمندی‌های کارایی، داده‌ها در شبکه منتقل می‌شوند",
        "غالب عملیات سراسری می‌شوند",
        "ترافیک شبکه افزایش می‌یابد"
      ],
      "answer": 0,
      "explanation": "مهم‌ترین مزیت تکه‌تکه کردن (Fragmentation) در پایگاه داده توزیع‌شده این است که داده‌ها در گره‌هایی ذخیره می‌شوند که بیشترین مراجعه را به آن‌ها دارند؛ در نتیجه اغلب عملیات محلی شده و ترافیک شبکه کاهش می‌یابد."
    },
    {
      "id": 311,
      "exam": 13,
      "qNum": 15,
      "page": 72,
      "topic": "distributed-db",
      "question": "عبارت زیر بیان‌کننده کدام‌یک از اهداف سیستم‌های توزیع‌شده است؟\n«وجود قابلیتی که بتوان داده‌ها در سیستم‌های مختلف را مجتمع کرده و آن‌ها را با یک تصویر سیستم به کاربر نشان داد»",
      "options": [
        "استقلال سخت‌افزاری",
        "استقلال سیستم‌عامل",
        "استقلال شبکه",
        "استقلال DBMS"
      ],
      "answer": 0,
      "explanation": "استقلال سخت‌افزاری به معنای توانایی اجرای سیستم و یکپارچه‌سازی داده‌ها بر روی پلتفرم‌های سخت‌افزاری مختلف و نمایش همه آن‌ها به‌صورت یک تصویر سیستم واحد به کاربر است."
    },
    {
      "id": 312,
      "exam": 13,
      "qNum": 16,
      "page": 72,
      "topic": "distributed-db",
      "question": "برای اداره کردن مشکل انتشار به‌هنگام‌سازی، در سیستم توزیع‌شده از کدام راهبرد استفاده می‌شود؟",
      "options": [
        "انتشار فوری به‌هنگام‌سازی",
        "طرح کپی اصلی",
        "تثبیت دومرحله‌ای",
        "تثبیت فرض‌شده"
      ],
      "answer": 1,
      "explanation": "در سیستم‌های توزیع‌شده دارای تکرار داده، برای مدیریت مشکل انتشار به‌هنگام‌سازی‌ها از راهبرد «طرح کپی اصلی» (Primary copy scheme) استفاده می‌شود که یکی از کپی‌ها به‌عنوان کپی اصلی تعیین شده و تغییرات ابتدا روی آن اعمال می‌شوند."
    },
    {
      "id": 313,
      "exam": 13,
      "qNum": 17,
      "page": 73,
      "topic": "advanced-olap-xml",
      "question": "خصوصیات منطقی سیستم‌های پشتیبانی تصمیم کدام است؟\nI. پایگاه داده می‌تواند زیاد شاخص‌بندی شود.\nII. ستون‌ها می‌توانند باهم ترکیب شوند.\nIII. در حالت کلی، جامعیت مهم نیست.\nIV. کلیدها غالباً شامل مؤلفه‌های زمانی هستند.",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(II, III, IV)",
        "(I, III, IV)"
      ],
      "answer": 2,
      "explanation": "شاخص‌بندی زیاد (مورد I) از ویژگی‌های طراحی فیزیکی سیستم‌های پشتیبانی تصمیم (DSS) است. ترکیب ستون‌ها، کم‌اهمیت بودن قیود جامعیت (به دلیل ماهیت فقط‌خواندنی و تاریخی داده‌ها) و وجود مؤلفه‌های زمانی در کلیدها همگی از خصوصیات منطقی آن‌ها هستند."
    },
    {
      "id": 314,
      "exam": 13,
      "qNum": 18,
      "page": 73,
      "topic": "advanced-olap-xml",
      "question": "عبارت «تحلیل اکتشافی داده‌ها با هدف جستجوی الگوهای جالب در آن‌ها برای تعیین راهبرد تجاری یا تشخیص رفتار غیرعادی» کدام مفهوم زیر را بهتر بیان می‌کند؟",
      "options": [
        "پردازش تحلیلی برخط (OLAP)",
        "مخزن داده عملیاتی (ODS)",
        "پردازش تحلیلی برخط چندبعدی (MOLAP)",
        "داده‌کاوی (Data mining)"
      ],
      "answer": 3,
      "explanation": "داده‌کاوی (Data mining) به فرایند تحلیل اکتشافی حجم بالای داده‌ها برای کشف الگوها، همبستگی‌ها و ناهنجاری‌های پنهان و کاربردی اشاره دارد."
    },
    {
      "id": 315,
      "exam": 13,
      "qNum": 19,
      "page": 73,
      "topic": "advanced-olap-xml",
      "question": "فرض کنید رابطه زمانی r به‌صورت زیر باشد، آنگاه کدام گزینه صحیح است؟\n\n#S | DURING\nS1 | [d03:d06]\nS2 | [d03:d05]\nS2 | [d04:d06]\nS3 | [d05:d08]\nS3 | [d09:d10]",
      "options": [
        "PACK r ON DURING دارای 3 چندتایی است.",
        "UNPACK r ON DURING دارای 14 چندتایی است.",
        "UNPACK r ON DURING دارای 10 چندتایی است.",
        "UNPACK r ON DURING دارای 12 چندتایی است."
      ],
      "answer": 1,
      "explanation": "با در نظر گرفتن بازه‌های بسته گسسته، باز کردن (UNPACK) برای S1 شامل ۴ روز (d03..d06)، برای S2 پس از حذف تکرار شامل ۴ روز (d03..d06) و برای S3 شامل ۶ روز (d05..d10) است که در مجموع ۱۴ چندتایی می‌شود.",
      "note": "کلید رسمی گزینه «ب» (14 چندتایی) را اعلام کرده است، اما با توجه به اینکه در مدل بازه‌های بسته گسسته دیت بازه‌های [d05:d08] و [d09:d10] مجاورند، PACK r ON DURING نیز به 3 چندتایی (S1:[d03:d06], S2:[d03:d06], S3:[d05:d10]) تبدیل می‌شود و گزینه «الف» نیز از نظر علمی صحیح به نظر می‌رسد."
    },
    {
      "id": 316,
      "exam": 13,
      "qNum": 20,
      "page": 73,
      "topic": "advanced-olap-xml",
      "question": "در مورد متغیرهای رابطه زمانی، مسئله افزونگی و زیاده‌گویی چگونه حل می‌شود؟",
      "options": [
        "با PACK کردن رابطه روی صفت زمانی",
        "با UNPACK کردن رابطه روی صفت زمانی",
        "با EXPAND کردن رابطه روی صفت زمانی",
        "تنها قید KEY برای حل آن‌ها کافی است"
      ],
      "answer": 0,
      "explanation": "در پایگاه‌های داده زمانی، با عمل PACK کردن رابطه روی صفت زمانی، بازه‌های زمانی هم‌پوشان یا مجاور با سایر مقادیر یکسان ادغام می‌شوند و افزونگی (redundancy) از بین می‌رود."
    },
    {
      "id": 317,
      "exam": 13,
      "qNum": 21,
      "page": 73,
      "topic": "advanced-olap-xml",
      "question": "در کدام‌یک از روش‌های اثبات حساب گزاره‌ای، به‌جای تلاش برای اثبات p ⇒ q عکس نقیض NOT_q ⇒ NOT_p اثبات می‌شود؟",
      "options": [
        "پذیرفتن مقدم",
        "زنجیره پیشرو",
        "زنجیره پسرو",
        "برهان خلف"
      ],
      "answer": 2,
      "explanation": "بر اساس کلید آزمون، گزینه «زنجیره پسرو» انتخاب شده است (در این روش از نتیجه به‌سوی مقدمات حرکت می‌شود).",
      "note": "از نظر منطق ریاضی، اثبات عکس نقیض (¬q ⇒ ¬p) به‌جای (p ⇒ q) قاعده عکس نقیض (Contrapositive / Modus Tollens) است و با مفهوم دقیق «زنجیره پسرو» (شروع از هدف و حرکت به عقب) متفاوت است؛ با این حال پاسخ بر اساس کلید رسمی (گزینه ج) ثبت شده است."
    },
    {
      "id": 318,
      "exam": 13,
      "qNum": 22,
      "page": 74,
      "topic": "advanced-olap-xml",
      "question": "کدام موارد از ویژگی‌های زبان Datalog است؟\nI. به قدرت توصیفی تأکید دارد نه به قدرت محاسباتی\nII. به قدرت محاسباتی تأکید دارد نه به قدرت توصیفی\nIII. از پرس‌وجوهای بازگشتی پشتیبانی می‌کند\nIV. از برخی از ویژگی‌های زبان‌های رابطه‌ای متداول پشتیبانی نمی‌کند",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(II, III, IV)"
      ],
      "answer": 2,
      "explanation": "زبان Datalog مبتنی بر منطق اعلانی است؛ بنابراین بر قدرت توصیفی (بیانی) به‌جای محاسباتی تأکید دارد (I)، از پرس‌وجوهای بازگشتی پشتیبانی می‌کند (III) و فاقد برخی قابلیت‌های زبان‌های رابطه‌ای متداول مانند توابع تجمعی و به‌هنگام‌سازی است (IV)."
    },
    {
      "id": 319,
      "exam": 13,
      "qNum": 23,
      "page": 74,
      "topic": "advanced-olap-xml",
      "question": "کدام‌یک از روش‌های پردازش پرس‌وجوی بازگشتی، از زنجیره پسرو استفاده کرده و محدودیت‌ها را هرچه زودتر اعمال می‌کند؟",
      "options": [
        "ساده کردن (resolution)",
        "ارزیابی ساده (naive evaluation)",
        "ارزیابی نیمه‌ساده (semi-naive)",
        "فیلترسازی ایستا (static filtering)"
      ],
      "answer": 3,
      "explanation": "روش فیلترسازی ایستا (Static filtering) در پردازش پرس‌وجوهای بازگشتی از استدلال زنجیره پسرو بهره می‌برد و قیود و انتخاب‌ها را در گراف قانون-هدف تا جای ممکن زودتر (به‌پایین) اعمال می‌کند."
    },
    {
      "id": 320,
      "exam": 13,
      "qNum": 24,
      "page": 74,
      "topic": "architecture-models",
      "question": "عبارت «سیستم تمام اشاره‌گرها را به‌طور خودکار به‌هنگام نگه می‌دارد» مربوط به کدام سطح جامعیت ارجاع در سیستم‌های شیءگرا است؟",
      "options": [
        "نگهداری سیستم",
        "فضاهای آموزشی",
        "ارزیابی اشاره‌گر",
        "عدم پشتیبانی توسط سیستم"
      ],
      "answer": 0,
      "explanation": "در سطح «نگهداری سیستم» (System maintenance)، خود سیستم مدیریت پایگاه داده شیءگرا تمام اشاره‌گرها و ارجاعات متقابل را به‌طور خودکار هنگام تغییرات و حذف اشیا به‌هنگام و سازگار نگه می‌دارد.",
      "note": "در گزینه ۲ متن اصلی عبارت «فضاهای آموزشی» درج شده است که احتمالاً خطای ترجمه یا تایپی از منبع اصلی است."
    },
    {
      "id": 321,
      "exam": 13,
      "qNum": 25,
      "page": 74,
      "topic": "architecture-models",
      "question": "کدام موارد از عوامل کارایی در بانک‌های اطلاعاتی شیءگرا است؟\nI. خوشه‌بندی فیزیکی داده‌ها\nII. ارزیابی اشاره‌گر\nIII. حافظه نهان\nIV. بسط متدها در سرور",
      "options": [
        "(I, II, III)",
        "(I, II, IV)",
        "(I, III, IV)",
        "(I, II, III, IV)"
      ],
      "answer": 2,
      "explanation": "بر اساس کلید آزمون، خوشه‌بندی فیزیکی داده‌ها (I)، استفاده از حافظه نهان (III) و بسط/اجرای متدها در سرور (IV) از عوامل کارایی در پایگاه‌های داده شیءگرا محسوب می‌شوند.",
      "note": "در منابع دانشگاهی (از جمله کتاب دیت)، «ارزیابی/تبدیل اشاره‌گر» (Pointer swizzling) نیز معمولاً به‌عنوان یکی از روش‌های بهبود کارایی در OODBMS مطرح می‌شود، اما کلید رسمی گزینه «ج» (I, III, IV) را انتخاب کرده است."
    }
  ],
  "courseIntro": "درس پایگاه داده (Database Systems) یکی از پرتکرارترین و امتیازآورترین دروس آزمون‌های استخدامی فناوری اطلاعات است. در این دوره جامع (۱۱ فصل)، مفاهیم پایه تا پیشرفته — از معماری سه‌سطحی، مدل ER و جبر رابطه‌ای گرفته تا بهینه‌سازی پرس‌وجو، نرمال‌سازی، تراکنش‌ها و ACID، کنترل همروندی (2PL و گراف تقدم)، ترمیم ARIES و RAID، پایگاه داده‌های توزیع‌شده (2PC/3PC)، امنیت و کنترل دسترسی، و مباحث مدرن XML/NoSQL/OLAP — به‌صورت گام‌به‌گام همراه با نمودارهای تصویری، ۲۲ مثال حل‌شده تشریحی و جمع‌بندی سریع مرور می‌شوند. این منبع کاملاً همسو با ۳۲۱ تست چهارگزینه‌ای و ۹۰ نکته تشریحی فایل‌های اصلی بانک سؤال طراحی شده است."
};
