// درس اول نقشه راه: شبکه و امنیت شبکه — نسخه مصور و پیشرفته
// تعداد سوالات تستی: 704 سوال | تعداد فصل‌ها: 17

window.LESSON_NET_SECURITY = {
  "id": "net-security",
  "title": "شبکه و امنیت شبکه",
  "englishTitle": "Network & Security",
  "sourceFile": "Netcurity.zip (4 جزوه + 25 تشریحی + 73 نکته + 8 بسته تست) + ۵ فصل تکمیلی مصور",
  "totalPages": 251,
  "examLabels": {
    "1": "25 soal. (51 سوال)",
    "2": "soal 25. (25 سوال)",
    "3": "60 soal. (60 سوال)",
    "4": "soal 60. (60 سوال)",
    "5": "soal 85. (78 سوال)",
    "6": "soal 110. (110 سوال)",
    "7": "soal 120. (120 سوال)",
    "8": "soal 200. (200 سوال)"
  },
  "topics": [
    {
      "id": "osi-tcpip",
      "title": "مدل OSI، TCP/IP و مفاهیم پایه",
      "icon": "🧱"
    },
    {
      "id": "physical-datalink",
      "title": "لایه فیزیکی، کابل‌کشی، سوئیچینگ و پیوند داده",
      "icon": "🔌"
    },
    {
      "id": "network-ip-subnetting",
      "title": "آدرس‌دهی IPv4/IPv6، Subnetting و NAT",
      "icon": "🧮"
    },
    {
      "id": "routing",
      "title": "مسیریابی و پروتکل‌ها (RIP/OSPF/BGP)",
      "icon": "🧭"
    },
    {
      "id": "transport-layer",
      "title": "لایه انتقال (TCP/UDP و کنترل ازدحام)",
      "icon": "🚚"
    },
    {
      "id": "application-layer",
      "title": "لایه کاربرد، DNS/DHCP/HTTP و پورت‌ها",
      "icon": "🌐"
    },
    {
      "id": "wireless-network",
      "title": "شبکه‌های بی‌سیم و امنیت وای‌فای",
      "icon": "📶"
    },
    {
      "id": "network-security-attacks",
      "title": "حملات، تهدیدات و بدافزارهای شبکه",
      "icon": "⚔️"
    },
    {
      "id": "defense-firewall-ids",
      "title": "دفاع در عمق، فایروال، IDS/IPS و VPN/IPSec",
      "icon": "🛡️"
    },
    {
      "id": "cryptography-pki",
      "title": "رمزنگاری، PKI، SSL/TLS و احراز هویت",
      "icon": "🔐"
    }
  ],
  "lessons": [
    {
      "topicId": "osi-tcpip",
      "lessonId": "osi-tcpip",
      "title": "۱. مدل ۷ لایه OSI در برابر TCP/IP، کپسوله‌سازی و توپولوژی‌ها",
      "summary": "مقایسه دقیق لایه‌ها، واحد داده (PDU)، تجهیزات هر لایه، پروتکل‌های کلیدی و انواع شبکه و توپولوژی.",
      "readTime": "۷ دقیقه",
      "content": "<h4>مقایسه کامل مدل ۷ لایه <span dir=\"ltr\">OSI</span> و مدل ۴ لایه <span dir=\"ltr\">TCP/IP</span></h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>شماره</th><th>لایه OSI</th><th>لایه معادل TCP/IP</th><th>واحد داده (PDU)</th><th>تجهیزات / پروتکل‌های شاخص</th></tr></thead><tbody><tr><td>۷</td><td><strong>کاربرد (<span dir=\"ltr\">Application</span>)</strong></td><td rowspan=\"3\">کاربرد (<span dir=\"ltr\">Application</span>)</td><td>Data / Message</td><td dir=\"ltr\">HTTP, HTTPS, FTP, DNS, DHCP, SMTP, SNMP, SSH, Telnet</td></tr><tr><td>۶</td><td><strong>ارائه (<span dir=\"ltr\">Presentation</span>)</strong></td><td>Data</td><td>کدگذاری (ASCII)، فشرده‌سازی، رمزنگاری (SSL/TLS)</td></tr><tr><td>۵</td><td><strong>نشست (<span dir=\"ltr\">Session</span>)</strong></td><td>Data</td><td>مدیریت و همگام‌سازی نشست‌ها (<span dir=\"ltr\">NetBIOS, RPC</span>)</td></tr><tr><td>۴</td><td><strong>انتقال (<span dir=\"ltr\">Transport</span>)</strong></td><td>انتقال (<span dir=\"ltr\">Transport</span>)</td><td><strong>Segment / Datagram</strong></td><td dir=\"ltr\">TCP, UDP (آدرس‌دهی با Port)</td></tr><tr><td>۳</td><td><strong>شبکه (<span dir=\"ltr\">Network</span>)</strong></td><td>اینترنت (<span dir=\"ltr\">Internet</span>)</td><td><strong>Packet</strong></td><td><strong>Router</strong>، سوئیچ لایه ۳، <span dir=\"ltr\">IP, ICMP, IPSec, IGMP</span></td></tr><tr><td>۲</td><td><strong>پیوند داده (<span dir=\"ltr\">Data Link</span>)</strong></td><td rowspan=\"2\">دسترسی به شبکه (<span dir=\"ltr\">Network Access</span>)</td><td><strong>Frame</strong></td><td><strong>Switch, Bridge, NIC</strong> (آدرس <strong>MAC</strong>، زیرلایه‌های LLC و MAC)</td></tr><tr><td>۱</td><td><strong>فیزیکی (<span dir=\"ltr\">Physical</span>)</strong></td><td><strong>Bit</strong></td><td><strong>Hub, Repeater</strong>، کابل، کارت شبکه، سیگنال</td></tr></tbody></table></div><div class=\"exam-tip\"><strong>💡 رمز به خاطر سپردن ترتیب PDUها از بالا به پایین:</strong> <strong>D → S → P → F → B</strong> (Data, Segment, Packet, Frame, Bit). در سمت فرستنده <em>کپسوله‌سازی</em> (از لایه ۷ به ۱) و در گیرنده <em>واکپسوله‌سازی</em> (از لایه ۱ به ۷) انجام می‌شود.</div><h4>انواع شبکه بر اساس وسعت و توپولوژی‌ها</h4><ul><li><strong><span dir=\"ltr\">PAN</span>:</strong> شبکه شخصی (مثل بلوتوث تا ~۱۰ متر). | <strong><span dir=\"ltr\">LAN</span>:</strong> محلی (اداره/ساختمان). | <strong><span dir=\"ltr\">MAN</span>:</strong> شهری (شعب یک بانک در یک شهر). | <strong><span dir=\"ltr\">WAN</span>:</strong> گسترده (بین‌شهری/کشوری مثل اینترنت).</li><li><strong>توپولوژی خطی (<span dir=\"ltr\">Bus</span>):</strong> یک کابل مشترک با پایان‌دهنده (<span dir=\"ltr\">Terminator</span>)؛ خرابی کابل اصلی = قطع کل شبکه.</li><li><strong>توپولوژی حلقوی (<span dir=\"ltr\">Ring</span>):</strong> عبور توکن (<span dir=\"ltr\">Token Passing</span>) در یک جهت (استاندارد 802.5).</li><li><strong>توپولوژی ستاره‌ای (<span dir=\"ltr\">Star</span>):</strong> رایج‌ترین در LAN امروزی؛ نقطه مرکزی <strong>هاب یا سوئیچ</strong> (خرابی یک کابل فقط همان ایستگاه را قطع می‌کند).</li><li><strong>توپولوژی مش (<span dir=\"ltr\">Mesh</span>):</strong> بیشترین افزونگی و هزینه؛ تعداد لینک در مش کامل با <span dir=\"ltr\">n</span> گره: <strong><span dir=\"ltr\">n(n - 1) / 2</span></strong>.</li></ul><h4>نهادهای استانداردگذاری مهم</h4><ul><li><strong><span dir=\"ltr\">IEEE</span>:</strong> استانداردهای 802.x (مثل 802.3 اترنت، 802.11 وای‌فای، 802.15 بلوتوث، 802.16 وایمکس).</li><li><strong><span dir=\"ltr\">IETF</span>:</strong> تدوین‌کننده RFCهای اینترنت و TCP/IP. | <strong><span dir=\"ltr\">ISO</span>:</strong> مدل مرجع OSI. | <strong><span dir=\"ltr\">ITU-T</span>:</strong> استانداردهای مخابراتی.</li></ul>",
      "intro": "این فصل نقشه راه تمام فصل‌های بعدی است؛ اگر جایگاه دقیق لایه‌ها، واحد داده (PDU) و تجهیزات هر لایه را در مدل ۷ لایه OSI و ۴ لایه TCP/IP بدانید، دست‌کم نیمی از تست‌های مفهومی شبکه را زیر ۱۵ ثانیه می‌زنید.",
      "objectives": [
        "تطبیق دقیق لایه‌های مدل ۷ لایه OSI با ۴ لایه TCP/IP و حفظ ترتیب PDUها (D → S → P → F → B)",
        "تشخیص تجهیزات و پروتکل‌های کلیدی هر لایه (Hub/Repeater، Switch/Bridge، Router و پروتکل‌های کاربردی)",
        "محاسبه تعداد لینک‌ها در توپولوژی مش کامل و مقایسه PAN/LAN/MAN/WAN و نهادهای IEEE/IETF/ISO"
      ],
      "diagrams": [
        "osi-encapsulation"
      ],
      "examples": [
        {
          "title": "محاسبه لینک‌های توپولوژی مش کامل و ردگیری کپسوله‌سازی (PDU)",
          "problem": "سازمانی ۸ شعبه دارد که قرار است با توپولوژی مش کامل (Full Mesh) به یکدیگر متصل شوند. (الف) چند لینک ارتباطی لازم است و هر روتر چند پورت WAN نیاز دارد؟ اگر ۲ شعبه جدید اضافه شود، چند لینک جدید باید کشیده شود؟ (ب) یک درخواست وب (HTTP) در سمت فرستنده از لایه ۷ تا ۱ چه واحدهای داده‌ای (PDU) به خود می‌گیرد؟",
          "solution": "الف) محاسبه لینک در مش کامل با فرمول n(n - 1) / 2:\n• برای n = 8 شعبه: (8 × 7) / 2 = 28 لینک\n• تعداد پورت هر روتر (اتصال به سایر شعب): n - 1 = 8 - 1 = 7 پورت\n• با افزودن ۲ شعبه (n = 10): (10 × 9) / 2 = 45 لینک\n• تعداد لینک‌های جدید موردنیاز: 45 - 28 = 17 لینک (که برابر است با اتصال شعبه ۹ به ۸ شعبه قبلی + شعبه ۱۰ به ۹ شعبه قبلی = 8 + 9 = 17)\n\nب) مسیر کپسوله‌سازی (Encapsulation) از بالا به پایین:\n• لایه ۷، ۶، ۵ (Application / Presentation / Session): پیام یا Data\n• لایه ۴ (Transport): افزودن هدر TCP و شماره پورت ← Segment\n• لایه ۳ (Network): افزودن هدر IP مبدأ و مقصد ← Packet\n• لایه ۲ (Data Link): افزودن هدر MAC و تریلر FCS ← Frame\n• لایه ۱ (Physical): تبدیل فریم به جریان بیت و سیگنال ← Bit",
          "takeaway": "رمز PDUها از لایه ۷ تا ۱ همیشه «D → S → P → F → B» است و در سمت گیرنده (واکپسوله‌سازی) دقیقاً برعکس عمل می‌شود؛ برای مش کامل هم افزودن ۱ گره جدید به شبکه n گره‌ای همیشه دقیقاً n لینک جدید اضافه می‌کند."
        }
      ],
      "recap": [
        "لایه Presentation وظیفه کدگذاری، فشرده‌سازی و رمزنگاری (SSL/TLS) را دارد و لایه Session نشست‌ها را مدیریت و همگام‌سازی می‌کند.",
        "Switch/Bridge در لایه ۲ با آدرس MAC و Router در لایه ۳ با آدرس IP کار می‌کنند؛ Hub/Repeater صرفاً سیگنال لایه ۱ را تکرار می‌کنند.",
        "در IEEE: استاندارد 802.3 اترنت، 802.11 وای‌فای، 802.15 بلوتوث و 802.16 وایمکس است."
      ]
    },
    {
      "topicId": "physical-datalink",
      "lessonId": "physical-formulas",
      "title": "۲. لایه فیزیکی، کابل‌کشی، تجهیزات شبکه و فرمول‌های مخابراتی",
      "summary": "کامل‌ترین خلاصه از jozve 21، jozve 40 و 25 tasrihi.pdf: Cat5e/6/7، سیم‌بندی کابل‌ها، فیبر نوری و فرمول‌های نایکوئیست/شانون/دسی‌بل/همینگ.",
      "readTime": "۹ دقیقه",
      "content": "<h4>دسته‌بندی کابل‌های زوج‌به‌هم‌تابیده (<span dir=\"ltr\">Twisted Pair</span>)</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>رده کابل</th><th>حداکثر سرعت</th><th>پهنای باند</th><th>حداکثر طول / کاربرد</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>Cat 5</strong></td><td>100 Mbps</td><td>100 MHz</td><td>100m (اترنت سریع)</td></tr><tr><td dir=\"ltr\"><strong>Cat 5e</strong></td><td>1 Gbps</td><td>100 MHz</td><td>100m (گیگابیت اقتصادی)</td></tr><tr><td dir=\"ltr\"><strong>Cat 6</strong></td><td>1 Gbps (تا 10G کوتاه)</td><td>250 MHz</td><td>100m (استاندارد رایج شبکه > 1Gbps)</td></tr><tr><td dir=\"ltr\"><strong>Cat 6A</strong></td><td>10 Gbps</td><td>500 MHz</td><td>100m</td></tr><tr><td dir=\"ltr\"><strong>Cat 7 / 7A</strong></td><td>10–40 Gbps</td><td>600–1000 MHz</td><td>شیلددار کامل (S/FTP)</td></tr></tbody></table></div><ul><li><strong>انواع کابل‌کشی TP:</strong> <strong>مستقیم (<span dir=\"ltr\">Straight-Through</span>):</strong> اتصال دو دستگاه <em>ناهم‌نام</em> (PC ↔ Switch، Switch ↔ Router). <strong>متقاطع (<span dir=\"ltr\">Crossover</span>):</strong> اتصال دو دستگاه <em>هم‌نام</em> (Switch ↔ Switch، PC ↔ PC، PC ↔ Router). <strong>معکوس (<span dir=\"ltr\">Rollover</span>):</strong> اتصال به پورت <em>Console</em> روتر/سوئیچ.</li><li><strong>کابل کواکسیال:</strong> <strong><span dir=\"ltr\">10Base5</span> (ضخیم/Thicknet):</strong> حداکثر ۵۰۰ متر. <strong><span dir=\"ltr\">10Base2</span> (نازک/Thinnet):</strong> حداکثر ۱۸۵ متر. امپدانس شبکه: ۵۰ اهم + ترمیناتور.</li><li><strong>فیبر نوری:</strong> مصون از تداخل الکترومغناطیسی (EMI). <strong>چندمدی (<span dir=\"ltr\">MMF</span>):</strong> منبع LED، مسافت کوتاه‌تر. <strong>تک‌مدی (<span dir=\"ltr\">SMF</span>):</strong> منبع لیزر (ILD)، مسافت بسیار طولانی و پهنای باند بالا.</li><li><strong>اندازه واحد رک:</strong> <span dir=\"ltr\">1U = 4.445 cm</span> (۱.۷۵ اینچ).</li></ul><h4>جدول طلایی دامنه‌های تصادم (<span dir=\"ltr\">Collision</span>) و پخش همگانی (<span dir=\"ltr\">Broadcast</span>)</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>تجهیز شبکه</th><th>لایه OSI</th><th>حوزه تصادم (Collision Domain)</th><th>حوزه پخش همگانی (Broadcast Domain)</th></tr></thead><tbody><tr><td><strong>هاب / تکرارکننده (<span dir=\"ltr\">Hub / Repeater</span>)</strong></td><td>لایه ۱</td><td>همه پورت‌ها <strong>یک</strong> دامنه تصادم</td><td>همه پورت‌ها <strong>یک</strong> دامنه برودکست</td></tr><tr><td><strong>سوئیچ / پل (<span dir=\"ltr\">Switch / Bridge</span>)</strong></td><td>لایه ۲</td><td><strong>هر پورت یک دامنه تصادم مجزا</strong></td><td>همه پورت‌ها <strong>یک</strong> دامنه برودکست (مگر با VLAN)</td></tr><tr><td><strong>روتر (<span dir=\"ltr\">Router</span>)</strong></td><td>لایه ۳</td><td>هر پورت یک دامنه تصادم مجزا</td><td><strong>هر پورت یک دامنه برودکست مجزا</strong></td></tr></tbody></table></div><h4>فرمول‌های محاسباتی پرتکرار آزمون (از <code>25 tasrihi.pdf</code> و <code>soal 85</code>)</h4><ul><li><strong>قضیه نایکوئیست (کانال بدون نویز):</strong> <span dir=\"ltr\">C = 2 × B × log₂(L)</span> &nbsp;(که <span dir=\"ltr\">B</span> پهنای باند بر حسب هرتز و <span dir=\"ltr\">L</span> تعداد سطوح سیگنال است؛ مثلاً با ۶۴ سطح ← هر نماد ۶ بیت).</li><li><strong>قضیه شانون (کانال دارای نویز):</strong> <span dir=\"ltr\">C = B × log₂(1 + SNR)</span> &nbsp;(نسبت SNR خطی است! تبدیل دسی‌بل به خطی: <span dir=\"ltr\">SNR<sub>dB</sub> = 10 log₁₀(SNR)</span>).</li><li><strong>دسی‌بل (توان و ولتاژ):</strong> توان: <span dir=\"ltr\">dB = 10 log₁₀(P₂/P₁)</span> | ولتاژ: <span dir=\"ltr\">dB = 20 log₁₀(V₂/V₁)</span>.</li><li><strong>قضیه نمونه‌برداری نایکوئیست:</strong> نرخ نمونه‌برداری ≥ <strong><span dir=\"ltr\">2 × f<sub>max</sub></span></strong> (برای صدای تلفن با <span dir=\"ltr\">f<sub>max</sub>=4 kHz</span> ← ۸۰۰۰ نمونه بر ثانیه ← فاصله زمانی هر نمونه <strong>۱۲۵ میکروثانیه</strong>!).</li><li><strong>کد تصحیح خطای همینگ (<span dir=\"ltr\">Hamming</span>):</strong> برای <span dir=\"ltr\">m</span> بیت داده و <span dir=\"ltr\">r</span> بیت توازن باید: <strong><span dir=\"ltr\">m + r + 1 ≤ 2<sup>r</sup></span></strong> (مثلاً برای <span dir=\"ltr\">m=7</span> داده، <span dir=\"ltr\">r=4</span> بیت توازن لازم است ← کل فریم <strong>۱۱ بیت</strong>!).</li><li><strong>کانال مخابراتی T1:</strong> ۲۴ کانال صوتی ۶۴ کیلوبیت بر ثانیه = <strong><span dir=\"ltr\">1.544 Mbps</span></strong> (هر فریم ۱۹۳ بیت در ۱۲۵ میکروثانیه).</li><li><strong>ارسال آسنکرون:</strong> برای ۸ بیت داده + ۱ Start + ۱ Stop + ۱ Parity = ۱۱ بیت به ازای هر بایت (پس برای ۲ کیلوبایت ← <span dir=\"ltr\">2 × 11/8 = 2.75 KB</span>).</li></ul>",
      "intro": "لایه فیزیکی در آزمون استخدامی یک بخش دوگانه دارد: حفظیات دقیق کابل‌کشی و تجهیزات (Cat5e/6/7، فیبر MMF/SMF، دامنه‌های تصادم و برودکست) و فرمول‌های محاسباتی قطعی (نایکوئیست، شانون، دسی‌بل، همینگ و T1) که از منابع 25 tasrihi و soal 85 مستقیماً تکرار می‌شوند.",
      "objectives": [
        "انتخاب درست نوع کابل (Straight/Crossover/Rollover)، رده Cat و فیبر نوری تک‌مدی یا چندمدی",
        "تشخیص فوری تعداد دامنه‌های Collision و Broadcast در حضور Hub، Switch و Router",
        "محاسبه بی‌خطای ظرفیت کانال با قضیه‌های نایکوئیست و شانون، بیت توازن همینگ و سربار ارسال آسنکرون"
      ],
      "diagrams": [
        "collision-broadcast"
      ],
      "examples": [
        {
          "title": "ظرفیت کانال مخابراتی: قضیه‌های شانون (با نویز) و نایکوئیست (بدون نویز)",
          "problem": "پهنای باند یک کانال مخابراتی B = 4 kHz است. (الف) اگر نسبت سیگنال به نویز برابر SNR = 30 dB باشد، حداکثر نرخ انتقال تئوری بر اساس قضیه شانون چقدر است؟ (ب) اگر همان کانال بدون نویز فرض شود و از مدولاسیون ۶۴ سطحی (L = 64، مثل 64-QAM) استفاده کنیم، حداکثر ظرفیت نایکوئیست چقدر است؟ آیا این نرخ در حضور نویز 30 dB دست‌یافتنی است؟",
          "solution": "الف) محاسبه با قضیه شانون (C = B × log₂(1 + SNR)):\n۱) تبدیل دسی‌بل به نسبت خطی:\n   SNR_dB = 10 × log₁₀(SNR) = 30  ⇒  log₁₀(SNR) = 3  ⇒  SNR = 10³ = 1000\n۲) جایگذاری در فرمول شانون:\n   C = 4000 × log₂(1 + 1000) = 4000 × log₂(1001)\n   چون log₂(1001) ≈ 9.9672 (نزدیک به log₂(1024) = 10):\n   C ≈ 4000 × 9.9672 ≈ 39,869 bps ≈ 39.87 kbps (در گزینه‌های تستی تقریباً 40 kbps)\n\nب) محاسبه با قضیه نایکوئیست (C = 2 × B × log₂(L)):\n۱) تعداد بیت هر نماد: log₂(64) = 6 بیت\n۲) جایگذاری:\n   C = 2 × 4000 × 6 = 48,000 bps = 48 kbps\n\nجمع‌بندی امکان‌پذیری: خیر؛ چون 48 kbps از سقف تئوری شانون (≈ 39.87 kbps) بزرگ‌تر است، ارسال بدون خطا با ۶۴ سطح در کانال دارای نویز 30 dB ممکن نیست.",
          "takeaway": "خطای مهلک داوطلبان جایگذاری مستقیم عدد دسی‌بل (30) داخل لگاریتم شانون است! همیشه اول dB را به عدد خطی تبدیل کنید (30 dB = 1000، 20 dB = 100، 10 dB = 10) و برای ولتاژ ضریب 20 و برای توان ضریب 10 را به یاد داشته باشید."
        },
        {
          "title": "کد تصحیح خطای همینگ (Hamming) و سربار ارسال آسنکرون",
          "problem": "(الف) برای کدگذاری m = 11 بیت داده با کد تصحیح خطای همینگ، حداقل چند بیت توازن (r) لازم است و طول کل فریم چند بیت می‌شود؟ (همچنین حالت m = 7 را بررسی کنید.) (ب) در ارسال آسنکرون با قالب ۸ بیت داده + ۱ بیت Start + ۱ بیت Stop + ۱ بیت Parity، برای انتقال 4 KB داده خالص، در مجموع چند کیلوبایت روی خط ارسال می‌شود؟",
          "solution": "الف) نامساوی همینگ: m + r + 1 ≤ 2^r\n• برای m = 11:\n  - آزمایش r = 3: 11 + 3 + 1 = 15 ≤ 2³ = 8  (نادرست)\n  - آزمایش r = 4: 11 + 4 + 1 = 16 ≤ 2⁴ = 16 (درست!)\n  پس حداقل r = 4 بیت توازن لازم است و طول کل کلمه کد = 11 + 4 = 15 بیت.\n• برای m = 7 (تست بسیار پرتکرار):\n  - آزمایش r = 3: 7 + 3 + 1 = 11 ≤ 8 (نادرست)\n  - آزمایش r = 4: 7 + 4 + 1 = 12 ≤ 16 (درست!)\n  پس r = 4 و طول کل فریم = 7 + 4 = 11 بیت.\n\nب) محاسبه حجم واقعی ارسال آسنکرون:\n• تعداد بیت ارسالی به ازای هر بایت (۸ بیت داده): 8 + 1 + 1 + 1 = 11 بیت\n• نسبت افزایش حجم: 11 / 8\n• حجم کل ارسالی برای 4 KB داده:\n  4 × (11 / 8) = 44 / 8 = 5.5 KB (دقیقاً 4096 × 11 = 45,056 بیت = 5,632 بایت = 5.5 KB)",
          "takeaway": "در تست همینگ همیشه «m + r + 1 ≤ 2^r» را چک کنید و حواستان باشد صورت سوال «تعداد بیت توازن (r)» را می‌خواهد یا «طول کل فریم (m + r)» را!"
        }
      ],
      "recap": [
        "اتصال دستگاه‌های هم‌نام (PC↔PC، Switch↔Switch، PC↔Router) با کابل Crossover، دستگاه‌های ناهم‌نام با Straight-Through و پورت Console با Rollover است.",
        "در نمونه‌برداری صوتی تلفن با حداکثر فرکانس 4 kHz: نرخ نمونه = 8000 نمونه/ثانیه (فاصله زمانی 125 µs)؛ کانال T1 شامل 24 کانال صوتی و سرعت 1.544 Mbps است.",
        "کد 10Base5 حداکثر ۵۰۰ متر و 10Base2 حداکثر ۱۸۵ متر برد دارد؛ 1U رک برابر 4.445 سانتی‌متر است."
      ]
    },
    {
      "topicId": "physical-datalink",
      "lessonId": "datalink-ethernet",
      "title": "۳. لایه پیوند داده: MAC، ARP، CSMA/CD در برابر CSMA/CA، VLAN و STP",
      "summary": "زیرلایه‌های LLC و MAC، کنترل خطا (CRC)، مقایسه دسترسی به رسانه اترنت و وای‌فای و جلوگیری از حلقه.",
      "readTime": "۷ دقیقه",
      "content": "<h4>زیرلایه‌های لایه پیوند داده</h4><ul><li><strong><span dir=\"ltr\">LLC</span> (802.2):</strong> واسط با لایه شبکه، کنترل جریان و خطا.</li><li><strong><span dir=\"ltr\">MAC</span>:</strong> مدیریت دسترسی به رسانه فیزیکی و آدرس‌دهی فیزیکی.</li><li><strong>آدرس <span dir=\"ltr\">MAC</span>:</strong> طول <strong>۴۸ بیت (۶ بایت)</strong> نمایش‌داده‌شده در هگزادسیمال؛ ۲۴ بیت اول شناسه سازنده (<strong>OUI</strong>) و ۲۴ بیت دوم شماره سریال کارت شبکه.</li></ul><h4>پروتکل <span dir=\"ltr\">ARP</span> در برابر <span dir=\"ltr\">RARP</span></h4><ul><li><strong><span dir=\"ltr\">ARP</span>:</strong> یافتن آدرس <strong>MAC از روی آدرس IP</strong> (درخواست Broadcast، پاسخ Unicast).</li><li><strong><span dir=\"ltr\">RARP</span>:</strong> یافتن IP از روی MAC (قدیمی؛ امروزه <strong>DHCP</strong> جایگزین شده است).</li></ul><h4>مقایسه <span dir=\"ltr\">CSMA/CD</span> (اترنت) و <span dir=\"ltr\">CSMA/CA</span> (وای‌فای)</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>ویژگی</th><th><span dir=\"ltr\">CSMA/CD</span> (تشخیص تصادم)</th><th><span dir=\"ltr\">CSMA/CA</span> (اجتناب از تصادم)</th></tr></thead><tbody><tr><td>کاربرد</td><td>اترنت سیمی (<span dir=\"ltr\">IEEE 802.3</span>)</td><td>شبکه بی‌سیم (<span dir=\"ltr\">IEEE 802.11</span>)</td></tr><tr><td>نحوه عملکرد</td><td>ارسال و گوش دادن؛ در صورت تصادم ارسال سیگنال <strong>Jam</strong> و انتظار تصادفی (Binary Exponential Backoff)</td><td>اجتناب قبل از ارسال با <strong>ACK</strong> و فریم‌های اختیاری <strong>RTS/CTS</strong> (حل مشکل ایستگاه پنهان)</td></tr><tr><td>دلیل تفاوت</td><td>در سیم می‌توان تصادم را حین ارسال تشخیص داد</td><td>در رادیویی به‌دلیل قدرت بالای ارسال خود گره، تشخیص تصادم ممکن نیست</td></tr></tbody></table></div><h4>قابلیت‌های کلیدی سوئیچ: <span dir=\"ltr\">VLAN</span> و <span dir=\"ltr\">STP</span></h4><ul><li><strong><span dir=\"ltr\">VLAN</span> (شبکه محلی مجازی — <span dir=\"ltr\">802.1Q</span>):</strong> بخش‌بندی منطقی یک سوئیچ به چند <strong>Broadcast Domain</strong> مجزا (افزایش امنیت و کاهش ترافیک برودکست).</li><li><strong><span dir=\"ltr\">STP</span> (<span dir=\"ltr\">Spanning Tree Protocol — 802.1D</span>):</strong> جلوگیری از <strong>حلقه (Loop)</strong> و طوفان برودکست در شبکه‌های دارای لینک افزونه با مسدود کردن موقت برخی پورت‌ها.</li><li><strong>روش‌های سوئیچینگ:</strong> <span dir=\"ltr\">Store-and-Forward</span> (خواندن کل فریم و بررسی CRC — امن‌تر) و <span dir=\"ltr\">Cut-Through</span> (ارسال بلافاصله پس از خواندن آدرس MAC مقصد — سریع‌تر).</li><li><strong>قاب‌بندی (Framing):</strong> <em>Byte Stuffing</em> (کاراکتر ESC در لایه کاراکتری) در برابر <em>Bit Stuffing</em> (درج بیت ۰ پس از پنج بیت ۱ متوالی در HDLC).</li></ul>",
      "intro": "لایه پیوند داده پل میان بیت‌های فیزیکی و بسته‌های IP است. در آزمون استخدامی تقریباً در هر بسته سوالی حداقل ۲ تست از MAC/ARP، مقایسه CSMA/CD با CSMA/CA، شمارش دامنه‌های سوئیچ/هاب و VLAN/STP طرح می‌شود.",
      "objectives": [
        "تشخیص ساختار ۴۸ بیتی آدرس MAC (OUI + شماره سریال) و تمایز دقیق ARP و RARP",
        "مقایسه عملکرد CSMA/CD در اترنت سیمی با CSMA/CA و RTS/CTS در وای‌فای",
        "شمارش دقیق Collision Domain و Broadcast Domain با حضور VLAN و انجام Bit Stuffing در HDLC"
      ],
      "diagrams": [],
      "examples": [
        {
          "title": "شمارش دامنه‌های Collision و Broadcast در حضور Hub، Switch، VLAN و Router",
          "problem": "یک روتر R1 دارای دو اینترفیس است:\n• اینترفیس Fa0/0 به سوئیچ S1 (تک‌VLAN) متصل است. به S1 سه کامپیوتر مستقیم و یک هاب H1 (شامل ۴ کامپیوتر) وصل شده‌اند.\n• اینترفیس Fa0/1 به سوئیچ S2 متصل است که روی آن دو VLAN تعریف شده: VLAN 10 (دارای ۳ کامپیوتر) و VLAN 20 (دارای ۲ کامپیوتر) و هیچ مسیریابی بین‌VLAN داخل خود S2 فعال نیست.\nکل شبکه چند Broadcast Domain و چند Collision Domain دارد؟",
          "solution": "۱) شمارش Broadcast Domain (دامنه پخش همگانی):\n• روتر هر اینترفیس را در یک Broadcast Domain مجزا قرار می‌دهد و هر VLAN نیز یک Broadcast Domain مستقل است:\n  - سمت Fa0/0 (S1 + H1 + همه ۷ کامپیوتر، یک VLAN): ۱ دامنه برودکست\n  - سمت Fa0/1 (S2 با VLAN 10 و VLAN 20): ۲ دامنه برودکست مجزا\n  - جمع کل Broadcast Domainها = 1 + 2 = 3\n\n۲) شمارش Collision Domain (دامنه تصادم):\n• در سوئیچ هر پورت متصل به دستگاه تکی یا روتر یک CD مجزا می‌سازد؛ اما هاب تمام پورت‌هایش را در ۱ CD مشترک ادغام می‌کند:\n  - سمت S1: سه کامپیوتر مستقیم (3 CD) + هاب H1 همراه ۴ کامپیوتر و لینک اتصالش به S1 (1 CD) + لینک S1 به Fa0/0 روتر (1 CD) = 5 CD\n  - سمت S2: سه کامپیوتر VLAN 10 (3 CD) + دو کامپیوتر VLAN 20 (2 CD) + لینک S2 به Fa0/1 روتر (1 CD) = 6 CD\n  - جمع کل Collision Domainها = 5 + 6 = 11",
          "takeaway": "قانون طلایی: Router و VLAN هر دو Broadcast Domain را می‌شکنند؛ Switch و Router هر دو Collision Domain را می‌شکنند؛ اما Hub هیچ‌کدام را نمی‌شکند (تمام پورت‌هایش به اضافه پورت آپ‌لینک سوئیچ = فقط ۱ دامنه تصادم)!"
        },
        {
          "title": "درج بیت (Bit Stuffing) در قاب‌بندی HDLC",
          "problem": "در پروتکل HDLC برای جلوگیری از شباهت داده به فلگ ابتدا/انتهای فریم (01111110) از Bit Stuffing استفاده می‌شود. اگر جریان بیت داده ورودی برابر 011111101111101 باشد، خروجی پس از Bit Stuffing چه خواهد بود و چند بیت اضافه شده است؟",
          "solution": "قاعده Bit Stuffing در HDLC: فرستنده بلافاصله پس از مشاهده هر ۵ بیت «1» متوالی، یک بیت «0» در جریان داده درج می‌کند.\n\nردگیری گام‌به‌گام رشته ورودی (15 بیت):\n• 0 → 0\n• 11111 (۵ یک متوالی!) → 11111 + [0 درج‌شده]\n• 1 (ششمین یکِ داده ورودی) → 1\n• 0 → 0\n• 11111 (۵ یک متوالی دیگر!) → 11111 + [0 درج‌شده]\n• 01 → 01\n\nرشته ارسالی نهایی (17 بیت): 01111101011111001\nتعداد بیت‌های اضافه‌شده (Stuffed Bits): 2 بیت",
          "takeaway": "در Bit Stuffing پس از ۵ یکِ متوالی، چه بیت ششم «1» باشد چه «0»، بیت «0» حتماً درج می‌شود! (در گیرنده هم پس از هر ۵ یکِ متوالی، بیت «0» بعدی بدون بررسی حذف می‌شود.)"
        }
      ],
      "recap": [
        "ARP از روی IP آدرس MAC را پیدا می‌کند (درخواست Broadcast و پاسخ Unicast)؛ DHCP جایگزین RARP قدیمی شده است.",
        "پروتکل STP (802.1D) از ایجاد حلقه (Loop) و طوفان برودکست در لینک‌های افزونه لایه ۲ جلوگیری می‌کند.",
        "سوئیچینگ Store-and-Forward امن‌تر است (بررسی CRC کل فریم) و Cut-Through سریع‌تر است (ارسال بلافاصله پس از خواندن MAC مقصد)."
      ]
    },
    {
      "topicId": "network-ip-subnetting",
      "lessonId": "network-ip-subnetting",
      "title": "۴. لایه شبکه، کلاس‌های IPv4، سابنتینگ گام‌به‌گام (CIDR/VLSM)، IPv6 و NAT",
      "summary": "آموزش سریع و کاربردی حل تست‌های Subnetting در زیر ۳۰ ثانیه، محدوده‌های IP خصوصی، ICMP و تفاوت IPv4/IPv6.",
      "readTime": "۱۰ دقیقه",
      "content": "<h4>کلاس‌های آدرس‌دهی <span dir=\"ltr\">IPv4</span> (طول: ۳۲ بیت = ۴ اکتت)</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>کلاس</th><th>بازه اکتت اول</th><th>سابنت ماسک پیش‌فرض</th><th>محدوده IP خصوصی (RFC 1918)</th><th>تعداد میزبان در هر شبکه</th></tr></thead><tbody><tr><td><strong>A</strong></td><td dir=\"ltr\">1 – 126</td><td dir=\"ltr\">255.0.0.0 (/8)</td><td dir=\"ltr\">10.0.0.0 – 10.255.255.255</td><td><span dir=\"ltr\">2<sup>24</sup> - 2</span></td></tr><tr><td><strong>B</strong></td><td dir=\"ltr\">128 – 191</td><td dir=\"ltr\">255.255.0.0 (/16)</td><td dir=\"ltr\">172.16.0.0 – 172.31.255.255</td><td><span dir=\"ltr\">2<sup>16</sup> - 2</span></td></tr><tr><td><strong>C</strong></td><td dir=\"ltr\">192 – 223</td><td dir=\"ltr\">255.255.255.0 (/24)</td><td dir=\"ltr\">192.168.0.0 – 192.168.255.255</td><td><span dir=\"ltr\">2<sup>8</sup> - 2 = 254</span></td></tr><tr><td><strong>D</strong></td><td dir=\"ltr\">224 – 239</td><td>Multicast (چندپخشی)</td><td>—</td><td>—</td></tr><tr><td><strong>E</strong></td><td dir=\"ltr\">240 – 255</td><td>تحقیقاتی</td><td>—</td><td>—</td></tr></tbody></table></div><ul><li><strong>آدرس‌های خاص حیاتی:</strong> <span dir=\"ltr\">127.0.0.0/8</span> = <strong>Loopback</strong> (تست کارت شبکه/پشته TCP/IP روی خود سیستم). | <span dir=\"ltr\">169.254.x.x</span> = <strong>APIPA</strong> (وقتی کلاینت DHCP پیدا نکند). | <span dir=\"ltr\">255.255.255.255</span> = Limited Broadcast.</li></ul><h4>روش طلایی و سریع <span dir=\"ltr\">Subnetting</span> در امتحان</h4><div class=\"exam-tip\"><strong>🎯 سه فرمولی که تمام تست‌های Subnetting را حل می‌کند:</strong><ol style=\"margin:6px 0 0;padding-right:20px\"><li><strong>تعداد بیت میزبان (<span dir=\"ltr\">h</span>):</strong> <span dir=\"ltr\">h = 32 - Prefix</span></li><li><strong>تعداد کل IPها (Block Size):</strong> <span dir=\"ltr\">2<sup>h</sup></span> &nbsp;و&nbsp; <strong>تعداد میزبان‌های قابل استفاده (Valid Hosts):</strong> <strong><span dir=\"ltr\">2<sup>h</sup> - 2</span></strong> (یکی برای آدرس شبکه، یکی برای Broadcast).</li><li><strong>تعداد زیرشبکه‌ها (وقتی <span dir=\"ltr\">s</span> بیت از بخش میزبان قرض می‌گیریم):</strong> <strong><span dir=\"ltr\">2<sup>s</sup></span></strong>.</li></ol></div><p><strong>مثال حل‌شده:</strong> برای <code dir=\"ltr\">192.168.1.0/26</code>: تعداد بیت میزبان = <span dir=\"ltr\">32-26 = 6</span>؛ پس اندازه بلاک = <span dir=\"ltr\">2<sup>6</sup> = 64</span>، تعداد میزبان معتبر = <strong>۶۲</strong>، ماسک = <code dir=\"ltr\">255.255.255.192</code> (چون <span dir=\"ltr\">128+64=192</span>) و زیرشبکه‌ها عبارت‌اند از: <code>.0</code> تا <code>.63</code>، <code>.64</code> تا <code>.127</code>، <code>.128</code> تا <code>.191</code> و <code>.192</code> تا <code>.255</code>!</p><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>مقدار CIDR</th><th>اکتت آخر ماسک</th><th>اندازه بلاک</th><th>تعداد میزبان معتبر</th></tr></thead><tbody><tr><td dir=\"ltr\">/25</td><td dir=\"ltr\">128</td><td>128</td><td>126</td></tr><tr><td dir=\"ltr\">/26</td><td dir=\"ltr\">192</td><td>64</td><td>62</td></tr><tr><td dir=\"ltr\">/27</td><td dir=\"ltr\">224</td><td>32</td><td>30</td></tr><tr><td dir=\"ltr\">/28</td><td dir=\"ltr\">240</td><td>16</td><td>14</td></tr><tr><td dir=\"ltr\">/29</td><td dir=\"ltr\">248</td><td>8</td><td>6</td></tr><tr><td dir=\"ltr\">/30</td><td dir=\"ltr\">252</td><td>4</td><td>2 (لینک نقطه به نقطه)</td></tr></tbody></table></div><h4><span dir=\"ltr\">IPv6</span>، <span dir=\"ltr\">NAT</span> و <span dir=\"ltr\">ICMP</span></h4><ul><li><strong><span dir=\"ltr\">IPv6</span>:</strong> طول <strong>۱۲۸ بیت</strong> (۸ گروه ۴ رقمی هگزادسیمال)؛ بدون Broadcast (جایگزین با Multicast و Anycast)؛ دارای IPSec بومی.</li><li><strong><span dir=\"ltr\">NAT / PAT</span>:</strong> ترجمه IPهای خصوصی به IP عمومی؛ نوع <strong>PAT (Overload)</strong> با کمک <em>شماره پورت</em> امکان اتصال هزاران کاربر داخلی با یک IP عمومی را می‌دهد.</li><li><strong><span dir=\"ltr\">ICMP</span>:</strong> پروتکل گزارش خطا و عیب‌یابی لایه شبکه (ابزار <strong><span dir=\"ltr\">ping</span></strong> با <em>Echo Request/Reply</em> و <strong><span dir=\"ltr\">tracert</span></strong> با کمک فیلد <strong><span dir=\"ltr\">TTL</span></strong>!).</li><li><strong>فیلد <span dir=\"ltr\">TTL</span> (Time To Live):</strong> در هر روتر ۱ واحد کم می‌شود تا از چرخش بی‌نهایت بسته‌ها (Routing Loop) جلوگیری شود.</li></ul>",
      "intro": "محاسبات Subnetting و VLSM بدون اغراق مهم‌ترین مهارت سرعتی آزمون استخدامی شبکه است. تسلط بر سه فرمول ساده h = 32 - Prefix، اندازه بلاک 2^h و میزبان معتبر 2^h - 2 باعث می‌شود هیچ تست IPv4 را از دست ندهید.",
      "objectives": [
        "تشخیص سریع کلاس‌های IPv4، محدوده‌های خصوصی RFC 1918، Loopback (127.x) و APIPA (169.254.x)",
        "یافتن آدرس شبکه، اولین و آخرین میزبان معتبر، Broadcast و Subnet Mask برای هر CIDR در زیر ۳۰ ثانیه",
        "طراحی VLSM بهینه بدون هدررفت آدرس و درک تفاوت‌های کلیدی IPv6، NAT/PAT و ICMP/TTL"
      ],
      "diagrams": [
        "subnetting-blocks"
      ],
      "examples": [
        {
          "title": "تحلیل کامل یک آدرس IPv4 زیرشبکه‌بندی‌شده (/27)",
          "problem": "برای آدرس 192.168.45.138/27 موارد زیر را به‌دست آورید: (۱) Subnet Mask، (۲) اندازه بلاک و تعداد میزبان‌های قابل استفاده، (۳) تعداد زیرشبکه‌های حاصل از تقسیم شبکه پیش‌فرض کلاس C، (۴) آدرس شبکه، محدوده میزبان معتبر و آدرس Broadcast.",
          "solution": "۱) تعداد بیت میزبان و ماسک:\n   • h = 32 - 27 = 5 بیت میزبان\n   • ماسک دارای ۲۷ بیت یک است: 11111111.11111111.11111111.11100000\n   • اکتت چهارم = 128 + 64 + 32 = 224  ⇒  Subnet Mask = 255.255.255.224\n\n۲) اندازه بلاک و میزبان معتبر:\n   • Block Size = 2⁵ = 32 آدرس در هر زیرشبکه\n   • Valid Hosts = 2⁵ - 2 = 30 میزبان قابل استفاده\n\n۳) تعداد زیرشبکه‌ها (نسبت به کلاس C پیش‌فرض /24):\n   • بیت‌های قرض‌گرفته‌شده: s = 27 - 24 = 3  ⇒  2³ = 8 زیرشبکه\n\n۴) تعیین زیرشبکه شامل اکتت 138 (مضارب 32: 0, 32, 64, 96, 128, 160, ...):\n   • 128 ≤ 138 < 160\n   • Network Address: 192.168.45.128\n   • First Usable Host: 192.168.45.129\n   • Last Usable Host: 192.168.45.158\n   • Broadcast Address: 192.168.45.159",
          "takeaway": "برای پیدا کردن سریع آدرس شبکه، کافی است بزرگ‌ترین مضرب «Block Size» که کوچک‌تر یا مساوی اکتت مربوطه است را پیدا کنید؛ آدرس Broadcast هم همیشه ۱ واحد کمتر از مضرب بعدی است!"
        },
        {
          "title": "طراحی VLSM برای سه بخش با نیازهای متفاوت",
          "problem": "شبکه 172.16.10.0/24 در اختیار شماست. آن را با روش VLSM طوری تقسیم کنید که نیاز واحد فنی (100 میزبان)، واحد مالی (50 میزبان) و یک لینک WAN نقطه‌به‌نقطه (2 میزبان) را پوشش دهد. چه تعداد آدرس آزاد باقی می‌ماند؟",
          "solution": "قانون طلایی VLSM: همیشه از بزرگ‌ترین زیرشبکه شروع کنید!\n\n۱) واحد فنی (نیاز: 100 میزبان):\n   • کوچک‌ترین h که 2^h - 2 ≥ 100: h = 7 (126 میزبان، بلاک 128، ماسک /25 = 255.255.255.128)\n   • شبکه: 172.16.10.0/25 | معتبر: .1 تا .126 | Broadcast: .127\n\n۲) واحد مالی (نیاز: 50 میزبان):\n   • کوچک‌ترین h که 2^h - 2 ≥ 50: h = 6 (62 میزبان، بلاک 64، ماسک /26 = 255.255.255.192)\n   • شبکه: 172.16.10.128/26 | معتبر: .129 تا .190 | Broadcast: .191\n\n۳) لینک WAN نقطه‌به‌نقطه (نیاز: 2 میزبان):\n   • کوچک‌ترین h که 2^h - 2 ≥ 2: h = 2 (2 میزبان، بلاک 4، ماسک /30 = 255.255.255.252)\n   • شبکه: 172.16.10.192/30 | معتبر: .193 تا .194 | Broadcast: .195\n\n۴) آدرس‌های آزاد باقی‌مانده:\n   • بازه 172.16.10.196 تا 172.16.10.255 = 256 - (128 + 64 + 4) = 60 آدرس آزاد.",
          "takeaway": "برای لینک نقطه‌به‌نقطه بین دو روتر همیشه از /30 (بلاک ۴، ۲ میزبان معتبر) استفاده می‌شود و حفظ جدول سریع /25=128 تا /30=4 سرعت شما را در آزمون چند برابر می‌کند."
        }
      ],
      "recap": [
        "سه محدوده IP خصوصی RFC 1918: کلاس A (10.x.x.x)، کلاس B (172.16.0.0 تا 172.31.255.255) و کلاس C (192.168.x.x).",
        "IPv6 طول ۱۲۸ بیتی دارد، Broadcast ندارد (جایگزین با Multicast/Anycast) و IPSec به‌صورت بومی در آن تعریف شده است.",
        "فیلد TTL از حلقه بی‌نهایت بسته‌ها جلوگیری می‌کند و پایه عملکرد tracert است؛ PAT از شماره پورت برای اشتراک یک IP عمومی استفاده می‌کند."
      ]
    },
    {
      "topicId": "routing",
      "lessonId": "routing",
      "title": "۵. مسیریابی و مقایسه پروتکل‌های RIP، OSPF، EIGRP و BGP",
      "summary": "مقایسه Distance Vector در برابر Link State، الگوریتم دایجسترا و بلمن‌فورد و مسیریابی داخلی/خارجی (IGP/EGP).",
      "readTime": "۷ دقیقه",
      "content": "<h4>طبقه‌بندی الگوریتم‌های مسیریابی</h4><ul><li><strong>مسیریابی ایستا (<span dir=\"ltr\">Static</span>) / غیراتطبیقی:</strong> مسیرها دستی تنظیم می‌شوند (یا محاسبه بر اساس توپولوژی ثابت مثل <strong>دایجسترا</strong>).</li><li><strong>مسیریابی پویا (<span dir=\"ltr\">Dynamic</span>) / تطبیقی:</strong> روترها تغییرات توپولوژی را به‌صورت خودکار یاد می‌گیرند.</li><li><strong>درون‌سیستم‌مستقل (<span dir=\"ltr\">IGP</span>):</strong> مانند <span dir=\"ltr\">RIP, OSPF, EIGRP, IS-IS</span>.</li><li><strong>بین‌سیستم‌مستقل (<span dir=\"ltr\">EGP</span>):</strong> مانند <strong><span dir=\"ltr\">BGP</span></strong> (پروتکل ستون فقرات اینترنت).</li></ul><h4>جدول طلایی مقایسه پروتکل‌های مسیریابی</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>پروتکل</th><th>دسته / الگوریتم</th><th>معیار (Metric)</th><th>فاصله اداری (AD)</th><th>پروتکل انتقال و نکته کلیدی</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>RIP (v1/v2)</strong></td><td>Distance Vector (بلمن-فورد)</td><td>تعداد گام (<strong>Hop Count</strong>، حداکثر ۱۵؛ ۱۶=غیرقابل دسترس)</td><td>۱۲۰</td><td>UDP 520؛ v2 از VLSM/CIDR پشتیبانی می‌کند</td></tr><tr><td dir=\"ltr\"><strong>OSPF</strong></td><td>Link State (<strong>Dijkstra / SPF</strong>)</td><td>هزینه (<strong>Cost</strong> بر اساس پهنای باند)</td><td>۱۱۰</td><td>مستقیماً روی IP (پروتکل ۸۹)؛ سلسله‌مراتبی (Area 0)؛ همگرایی سریع</td></tr><tr><td dir=\"ltr\"><strong>EIGRP</strong></td><td>Hybrid / Advanced DV (DUAL)</td><td>پهنای باند + تأخیر (پیش‌فرض)</td><td>۹۰</td><td>مبتنی بر سیسکو؛ همگرایی بسیار سریع</td></tr><tr><td dir=\"ltr\"><strong>BGP</strong></td><td>Path Vector</td><td>صفات مسیر (AS-Path و سیاست‌ها)</td><td>20 (eBGP) / 200 (iBGP)</td><td><strong>TCP 179</strong>؛ تنها EGP رایج اینترنت</td></tr></tbody></table></div><ul><li><strong>مسیریابی سیل‌آسا (<span dir=\"ltr\">Flooding</span>):</strong> ارسال هر بسته ورودی روی <em>تمام</em> خطوط خروجی (به‌جز خطی که از آن رسیده)؛ کنترل با شمارنده Hop.</li><li><strong><span dir=\"ltr\">Split Horizon</span>:</strong> روتر اطلاعات مسیری را که از یک اینترفیس یاد گرفته دوباره از همان اینترفیس تبلیغ نمی‌کند (ضد حلقه در Distance Vector).</li></ul>",
      "intro": "فصل مسیریابی یکی از نقاط تمایز داوطلبان قوی در آزمون استخدامی است؛ ترکیب یک سوال تئوری درباره AD/Metric/پورت پروتکل‌ها (RIP, OSPF, EIGRP, BGP) با یک سوال گراف دایجسترا تقریباً پای ثابت آزمون‌هاست.",
      "objectives": [
        "مقایسه دقیق RIP، OSPF، EIGRP و BGP از نظر دسته (DV/LS/Hybrid/Path Vector)، Metric، AD و پورت انتقال",
        "اجرای سریع و بدون خطای الگوریتم کوتاه‌ترین مسیر دایجسترا (Dijkstra / SPF) روی گراف وزن‌دار",
        "تشخیص اولویت انتخاب مسیر (Longest Prefix Match ← Administrative Distance ← Metric) و مفهوم Split Horizon"
      ],
      "diagrams": [],
      "examples": [
        {
          "title": "یافتن کوتاه‌ترین مسیر با الگوریتم دایجسترا (Dijkstra / SPF)",
          "problem": "در یک شبکه با گره‌های A, B, C, D, E لینک‌های دوطرفه و وزن‌های زیر برقرار است:\nA–B=4، A–C=2، C–B=1، B–D=5، C–D=8، C–E=10، D–E=2.\nکوتاه‌ترین مسیر و کمترین هزینه از گره مبدأ A به مقصد E را با الگوریتم دایجسترا به‌دست آورید.",
          "solution": "مقداردهی اولیه: A=0 و سایر گره‌ها ∞.\n\nگام ۱) انتخاب A (هزینه 0) و به‌روزرسانی همسایه‌ها:\n   • B = 4 (از طریق A)\n   • C = 2 (از طریق A)\n   مجموعه نهایی‌شده‌ها: {A}\n\nگام ۲) انتخاب کمترین گره باقی‌مانده یعنی C (هزینه 2):\n   • B = min(4, 2 + 1) = 3 (از طریق C)  ← مسیر کوتاه‌تر شد!\n   • D = 2 + 8 = 10 (از طریق C)\n   • E = 2 + 10 = 12 (از طریق C)\n   مجموعه نهایی‌شده‌ها: {A, C}\n\nگام ۳) انتخاب کمترین گره باقی‌مانده یعنی B (هزینه 3):\n   • D = min(10, 3 + 5) = 8 (از طریق B)  ← مسیر کوتاه‌تر شد!\n   مجموعه نهایی‌شده‌ها: {A, C, B}\n\nگام ۴) انتخاب D (هزینه 8):\n   • E = min(12, 8 + 2) = 10 (از طریق D)  ← مسیر کوتاه‌تر شد!\n   مجموعه نهایی‌شده‌ها: {A, C, B, D}\n\nنتیجه نهایی: کوتاه‌ترین مسیر برابر A → C → B → D → E با هزینه کل 2 + 1 + 5 + 2 = 10 است.",
          "takeaway": "تله کلاسیک دایجسترا انتخاب زودهنگام لینک مستقیم است! در این گراف مسیر مستقیم A→C→E هزینه 12 دارد اما مسیر چندگامه A→C→B→D→E با هزینه 10 برنده می‌شود."
        },
        {
          "title": "انتخاب مسیر بر اساس فاصله اداری (AD)، متریک RIP و Cost پروتکل OSPF",
          "problem": "یک روتر برای رسیدن به مقصد 10.20.0.0/16 سه مسیر با یک Prefix یکسان یاد می‌گیرد:\n• از RIP با Hop Count = 2\n• از OSPF با Cost = 65\n• از EIGRP با Metric = 28160\n(الف) کدام مسیر وارد جدول مسیریابی می‌شود و چرا؟ (ب) در RIP عدد Hop Count = 16 چه معنایی دارد؟ (ج) با پهنای باند مرجع پیش‌فرض 100 Mbps، هزینه OSPF برای لینک 100 Mbps و لینک 10 Mbps چقدر است؟",
          "solution": "الف) انتخاب مسیر میان پروتکل‌های مختلف:\n• چون Prefixها یکسان هستند (/16)، متریک‌ها با یکدیگر قابل مقایسه نیستند (واحدشان فرق دارد). روتر فقط به Administrative Distance (AD) نگاه می‌کند:\n  - EIGRP: AD = 90\n  - OSPF: AD = 110\n  - RIP: AD = 120\n• هرچه AD کمتر باشد، پروتکل قابل اعتمادتر است؛ پس مسیر EIGRP (با AD=90) انتخاب و در جدول مسیریابی نصب می‌شود.\n(توجه: اگر یکی از مسیرها Prefix طولانی‌تری داشت، مثلاً 10.20.1.0/24، هنگام ارسال بسته Longest Prefix Match بر AD اولویت داشت.)\n\nب) در RIP حداکثر گام معتبر ۱۵ است؛ Hop Count = 16 به معنای «غیرقابل دسترس (Unreachable / Infinity)» است.\n\nج) فرمول Cost در OSPF = پهنای باند مرجع / پهنای باند لینک:\n• لینک 100 Mbps: 100 / 100 = 1\n• لینک 10 Mbps: 100 / 10 = 10",
          "takeaway": "ترتیب طلایی AD را حفظ کنید: Static (1) < EIGRP (90) < OSPF (110) < RIP (120)؛ و BGP روی TCP پورت 179 (eBGP=20، iBGP=200) کار می‌کند."
        }
      ],
      "recap": [
        "RIP از بلمن-فورد (UDP 520) و حداکثر 15 Hop استفاده می‌کند؛ فقط RIPv2 از VLSM/CIDR پشتیبانی می‌کند.",
        "OSPF از دایجسترا (SPF)، مستقیماً روی IP (پروتکل ۸۹) و سلسله‌مراتب مبتنی بر Area 0 بهره می‌برد.",
        "Split Horizon از حلقه در Distance Vector جلوگیری می‌کند؛ تنها پروتکل EGP رایج اینترنت BGP است."
      ]
    },
    {
      "topicId": "transport-layer",
      "lessonId": "transport-layer",
      "title": "۶. لایه انتقال: TCP در برابر UDP، دست‌تکانی سه‌مرحله‌ای و کنترل ازدحام",
      "summary": "تفاوت دقیق TCP و UDP، فلگ‌ها (SYN/ACK/FIN/RST)، سوکت، پنجره لغزان، Slow Start و TIME_WAIT.",
      "readTime": "۷ دقیقه",
      "content": "<h4>مقایسه کامل <span dir=\"ltr\">TCP</span> و <span dir=\"ltr\">UDP</span></h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>ویژگی</th><th><span dir=\"ltr\">TCP</span></th><th><span dir=\"ltr\">UDP</span></th></tr></thead><tbody><tr><td>نوع ارتباط</td><td><strong>اتصال‌گرا (<span dir=\"ltr\">Connection-Oriented</span>)</strong></td><td><strong>بدون اتصال (<span dir=\"ltr\">Connectionless</span>)</strong></td></tr><tr><td>قابلیت اطمینان</td><td>قابل اطمینان (ترتیب‌دار، ACK، ارسال مجدد)</td><td>غیرقابل اطمینان (Best-Effort)</td></tr><tr><td>اندازه هدر پایه</td><td><strong>۲۰ بایت</strong></td><td><strong>۸ بایت</strong></td></tr><tr><td>کنترل جریان و ازدحام</td><td><strong>دارد</strong> (Sliding Window, Slow Start)</td><td>ندارد</td></tr><tr><td>کاربردهای پرتکرار</td><td>HTTP/HTTPS, FTP, SSH, Telnet, SMTP, POP3, IMAP, BGP</td><td>DNS (معمولاً)، DHCP, SNMP, TFTP، استریم صدا/تصویر، VoIP</td></tr></tbody></table></div><h4>سوکت و دست‌تکانی سه‌مرحله‌ای (<span dir=\"ltr\">Three-Way Handshake</span>)</h4><ul><li><strong>سوکت (<span dir=\"ltr\">Socket</span>):</strong> ترکیب <strong>آدرس IP + شماره پورت</strong>.</li><li><strong>برقراری اتصال TCP:</strong> (۱) کلاینت: <code dir=\"ltr\">SYN=1, ACK=0</code> ← (۲) سرور: <code dir=\"ltr\">SYN=1, ACK=1</code> ← (۳) کلاینت: <code dir=\"ltr\">SYN=0, ACK=1</code>.</li><li><strong>قطع اتصال:</strong> با فلگ <strong><span dir=\"ltr\">FIN</span></strong>؛ وضعیت <strong><span dir=\"ltr\">TIME_WAIT</span></strong> برای تخلیه بسته‌های سرگردان قدیمی در شبکه استفاده می‌شود.</li><li><strong>کنترل جریان (<span dir=\"ltr\">Flow Control</span>):</strong> جلوگیری از سرریز شدن بافر گیرنده (با کمک فیلد <em>Window Size</em>).</li><li><strong>کنترل ازدحام (<span dir=\"ltr\">Congestion Control</span>):</strong> جلوگیری از اشباع شدن شبکه میانی (مراحل: <strong><span dir=\"ltr\">Slow Start</span></strong> رشد نمایی → <strong><span dir=\"ltr\">Congestion Avoidance</span></strong> رشد خطی؛ الگوریتم Nagle و جلوگیری از سندرم پنجره احمقانه).</li></ul>",
      "intro": "لایه انتقال قلب ارتباط قابل اطمینان بین فرآیندهاست. سوالات محاسباتی شماره‌های Seq/Ack در دست‌تکانی سه‌مرحله‌ای TCP و رفتار پنجره ازدحام (Slow Start و Congestion Avoidance) از شیرین‌ترین و قطعی‌ترین تست‌های آزمون هستند.",
      "objectives": [
        "تفکیک دقیق TCP (اتصال‌گرا، هدر ۲۰ بایتی، قابل اطمینان) از UDP (بدون اتصال، هدر ۸ بایتی، Best-Effort)",
        "ردگیری دقیق فلگ‌ها (SYN/ACK/FIN/RST) و محاسبه اعداد Seq و Ack در حین برقراری اتصال و تبادل داده",
        "تحلیل رفتار کنترل ازدحام TCP (تفاوت Timeout با 3 Duplicate ACK در الگوریتم Slow Start و Congestion Avoidance)"
      ],
      "diagrams": [
        "tcp-handshake"
      ],
      "examples": [
        {
          "title": "محاسبه دقیق Seq و Ack در دست‌تکانی سه‌مرحله‌ای TCP و انتقال داده",
          "problem": "کلاینت با عدد ترتیب اولیه Seq = 1000 اتصال TCP را به سرور آغاز می‌کند و سرور با Seq = 5000 پاسخ می‌دهد. پس از برقراری اتصال، کلاینت یک سگمنت با 400 بایت داده HTTP می‌فرستد و سرور در پاسخ، علاوه بر تأیید آن، 250 بایت داده ارسال می‌کند. مقادیر دقیق Seq و Ack را در هر ۶ گام بنویسید.",
          "solution": "نکته پایه: فلگ‌های SYN و FIN هرکدام ۱ واحد شماره ترتیب مجازی مصرف می‌کنند؛ اما ACK خالص (بدون داده) مصرف نمی‌کند.\n\n۱) Client → Server (SYN): SYN=1, ACK=0, Seq=1000\n۲) Server → Client (SYN-ACK): SYN=1, ACK=1, Seq=5000, Ack=1001  (تأیید 1000+1)\n۳) Client → Server (ACK): SYN=0, ACK=1, Seq=1001, Ack=5001  (تأیید 5000+1؛ داده=۰)\n۴) Client → Server (ارسال 400 بایت): Seq=1001, Ack=5001, Len=400  (بایت‌های 1001 تا 1400)\n۵) Server → Client (تأیید + ارسال 250 بایت): Seq=5001, Ack=1401, Len=250  (1001+400=1401؛ ارسال بایت‌های 5001 تا 5250)\n۶) Client → Server (تأیید داده سرور): Seq=1401, Ack=5251, Len=0  (5001+250=5251)",
          "takeaway": "فرمول همیشگی Ack: «مقدار Ack ارسالی = آخرین Seq دریافتی + طول داده دریافتی (یا +1 برای SYN/FIN)» و این عدد دقیقاً اولین بایتی است که طرف مقابل منتظر دریافت آن است."
        },
        {
          "title": "تحلیل کنترل ازدحام TCP (Slow Start و مقایسه Timeout با 3 Dup ACK)",
          "problem": "در یک اتصال TCP Reno، اندازه MSS = 1 KB، مقدار اولیه cwnd = 1 MSS و آستانه ssthresh = 16 MSS است. (الف) اندازه cwnd را در پایان هر RTT تا RTT 7 بنویسید. (ب) اگر در حالت cwnd = 18 MSS رویداد Timeout رخ دهد، مقدار جدید ssthresh و cwnd چه می‌شود؟ (ج) اگر به‌جای Timeout رویداد 3 Duplicate ACK رخ می‌داد چه تفاوتی داشت؟",
          "solution": "الف) روند رشد پنجره ازدحام (cwnd):\n• RTT 1: cwnd = 1 MSS (شروع Slow Start — رشد نمایی دو برابر)\n• RTT 2: cwnd = 2 MSS\n• RTT 3: cwnd = 4 MSS\n• RTT 4: cwnd = 8 MSS\n• RTT 5: cwnd = 16 MSS (رسیدن به ssthresh ← تغییر فاز به Congestion Avoidance خطی!)\n• RTT 6: cwnd = 17 MSS (+1 MSS در هر RTT)\n• RTT 7: cwnd = 18 MSS (+1 MSS در هر RTT)\n\nب) در صورت رخ دادن Timeout در cwnd = 18:\n• ssthresh جدید = 18 / 2 = 9 MSS\n• cwnd جدید = 1 MSS (بازگشت کامل به فاز Slow Start)\n\nج) در صورت رخ دادن 3 Duplicate ACK در TCP Reno در cwnd = 18:\n• ssthresh جدید = 18 / 2 = 9 MSS\n• cwnd جدید = 9 MSS (نصف می‌شود و مستقیماً وارد رشد خطی Congestion Avoidance می‌گردد — بدون سقوط به 1 MSS!)",
          "takeaway": "Timeout نشانه ازدحام شدید است (سقوط cwnd به 1 MSS و شروع مجدد Slow Start)، اما 3 Duplicate ACK نشانه ازدحام خفیف است (در TCP Reno پنجره فقط نصف می‌شود و رشد خطی ادامه می‌یابد)."
        }
      ],
      "recap": [
        "سوکت (Socket) ترکیب «آدرس IP + شماره پورت» است و یک اتصال TCP به‌طور یکتا با جفت سوکت مبدأ و مقصد مشخص می‌شود.",
        "کنترل جریان (Flow Control) با Window Size جلوی سرریز بافر گیرنده را می‌گیرد؛ کنترل ازدحام (Congestion Control) جلوی اشباع شبکه میانی را می‌گیرد.",
        "وضعیت TIME_WAIT پس از ارسال FIN برای تخلیه بسته‌های سرگردان قدیمی در شبکه استفاده می‌شود."
      ]
    },
    {
      "topicId": "application-layer",
      "lessonId": "application-layer",
      "title": "۷. لایه کاربرد، سرویس‌های حیاتی و جدول جامع شماره پورت‌های آزمون",
      "summary": "عملکرد DNS، DHCP (DORA)، HTTP، ایمیل و پورت‌های پرتکرار آزمون‌های استخدامی.",
      "readTime": "۷ دقیقه",
      "content": "<h4>جدول طلایی شماره پورت‌های معروف (حتمی در آزمون!)</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>پورت</th><th>پروتکل</th><th>لایه انتقال</th><th>کاربرد اصلی</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>20 / 21</strong></td><td dir=\"ltr\">FTP</td><td>TCP</td><td>انتقال فایل (<strong>20 = داده</strong>، <strong>21 = کنترل</strong>)</td></tr><tr><td dir=\"ltr\"><strong>22</strong></td><td dir=\"ltr\">SSH / SFTP</td><td>TCP</td><td>دسترسی و انتقال امن (رمزنگاری‌شده)</td></tr><tr><td dir=\"ltr\"><strong>23</strong></td><td dir=\"ltr\">Telnet</td><td>TCP</td><td>دسترسی از راه دور <strong>متن ساده (ناامن!)</strong></td></tr><tr><td dir=\"ltr\"><strong>25</strong></td><td dir=\"ltr\">SMTP</td><td>TCP</td><td><strong>ارسال</strong> ایمیل</td></tr><tr><td dir=\"ltr\"><strong>53</strong></td><td dir=\"ltr\">DNS</td><td>UDP / TCP</td><td>ترجمه نام دامنه به IP (TCP برای Zone Transfer و پیام بزرگ)</td></tr><tr><td dir=\"ltr\"><strong>67 / 68</strong></td><td dir=\"ltr\">DHCP</td><td>UDP</td><td>تخصیص خودکار IP (<strong>67 = سرور</strong>، <strong>68 = کلاینت</strong>)</td></tr><tr><td dir=\"ltr\"><strong>69</strong></td><td dir=\"ltr\">TFTP</td><td>UDP</td><td>انتقال فایل ساده بدون احراز هویت</td></tr><tr><td dir=\"ltr\"><strong>80</strong></td><td dir=\"ltr\">HTTP</td><td>TCP</td><td>وب غیرامن</td></tr><tr><td dir=\"ltr\"><strong>110</strong></td><td dir=\"ltr\">POP3</td><td>TCP</td><td><strong>دریافت</strong> ایمیل (معمولاً دانلود و حذف از سرور)</td></tr><tr><td dir=\"ltr\"><strong>143</strong></td><td dir=\"ltr\">IMAP</td><td>TCP</td><td>دریافت و <strong>مدیریت/همگام‌سازی</strong> ایمیل روی سرور</td></tr><tr><td dir=\"ltr\"><strong>161 / 162</strong></td><td dir=\"ltr\">SNMP</td><td>UDP</td><td>مدیریت و مانیتورینگ شبکه (<strong>162 = Trap</strong>)</td></tr><tr><td dir=\"ltr\"><strong>443</strong></td><td dir=\"ltr\">HTTPS</td><td>TCP</td><td>وب امن (HTTP روی SSL/TLS)</td></tr><tr><td dir=\"ltr\"><strong>3389</strong></td><td dir=\"ltr\">RDP</td><td>TCP/UDP</td><td>میزکار راه دور ویندوز</td></tr></tbody></table></div><h4>سرویس‌های کلیدی لایه کاربرد</h4><ul><li><strong><span dir=\"ltr\">DHCP</span> — فرآیند ۴ مرحله‌ای <span dir=\"ltr\">DORA</span>:</strong> <strong>D</strong>iscover → <strong>O</strong>ffer → <strong>R</strong>equest → <strong>A</strong>cknowledge.</li><li><strong><span dir=\"ltr\">DNS</span> و رکوردهای معروف:</strong> <strong>A</strong> (دامنه به IPv4)، <strong>AAAA</strong> (به IPv6)، <strong>PTR</strong> (معکوس: IP به نام)، <strong>MX</strong> (سرور ایمیل)، <strong>CNAME</strong> (نام مستعار)، <strong>NS</strong> (سرور نام).</li><li><strong><span dir=\"ltr\">HTTP</span>:</strong> پروتکل بی‌حالت (Stateless)؛ متدها: <code>GET</code> (دریافت)، <code>POST</code> (ارسال داده)، <code>PUT</code>/<code>DELETE</code>. کدهای وضعیت: <code>2xx</code> موفق، <code>3xx</code> تغییر مسیر، <code>4xx</code> خطای کلاینت (مثل 404)، <code>5xx</code> خطای سرور.</li><li><strong>ایمیل و <span dir=\"ltr\">MIME</span>:</strong> فیلد <strong>BCC</strong> گیرندگان پنهان (بدون اطلاع یکدیگر)؛ کدگذاری <strong>Base64</strong> برای ارسال فایل‌های باینری در ایمیل.</li></ul>",
      "intro": "لایه کاربرد ساده‌ترین بخش برای جمع‌آوری نمره‌های سریع آزمون است؛ حفظ جدول پورت‌های معروف، فرآیند DORA در DHCP و رکوردهای اصلی DNS می‌تواند در عرض چند ثانیه چندین تست قطعی برای شما تضمین کند.",
      "objectives": [
        "حفظ کامل پورت و پروتکل انتقال سرویس‌های کلیدی (FTP 20/21، SSH 22، Telnet 23، SMTP 25، DNS 53، DHCP 67/68، TFTP 69، HTTP 80، POP3 110، IMAP 143، SNMP 161/162، HTTPS 443، RDP 3389)",
        "تسلط بر مراحل ۴گانه DORA در DHCP و تمایز رکوردهای A، AAAA، PTR، MX، CNAME و NS در DNS",
        "تشخیص متدها و دسته‌های کد وضعیت HTTP (2xx/3xx/4xx/5xx) و تفاوت POP3 با IMAP و BCC/MIME در ایمیل"
      ],
      "diagrams": [],
      "examples": [
        {
          "title": "تحلیل فرآیند DHCP (DORA) و رکوردهای DNS در یک سناریوی سازمانی",
          "problem": "یک لپ‌تاپ جدید به شبکه اداره متصل می‌شود و پس از دریافت IP، می‌خواهد به وب‌سرور و سرور ایمیل دامنه company.ir دسترسی یابد. (الف) دقیقاً کدام پیام‌های DHCP با چه پورتی تبادل می‌شوند؟ (ب) برای یافتن IPv4 وب‌سرور، IPv6 آن، نام دامنه از روی IP و سرور ایمیل، به ترتیب کدام رکوردهای DNS پرس‌وجو می‌شوند؟",
          "solution": "الف) مراحل ۴گانه DORA در پروتکل DHCP (روی UDP؛ پورت 67 سرور و پورت 68 کلاینت):\n۱) Discover: کلاینت درخواست IP را به‌صورت Broadcast می‌فرستد (پورت مقصد 67).\n۲) Offer: سرور DHCP یک IP آزاد را پیشنهاد می‌دهد.\n۳) Request: کلاینت پیشنهاد یک سرور را انتخاب و رسماً درخواست می‌کند.\n۴) Acknowledge: سرور تخصیص IP، سابنت ماسک، گیت‌وی و DNS را نهایی می‌کند.\n\nب) رکوردهای موردنیاز در DNS (پورت 53؛ معمولاً UDP و برای Zone Transfer یا پیام بزرگ TCP):\n• نام دامنه به IPv4 ← رکورد A\n• نام دامنه به IPv6 ← رکورد AAAA\n• ترجمه معکوس (IP به نام دامنه) ← رکورد PTR\n• یافتن سرور ایمیل دامنه ← رکورد MX\n(و برای نام مستعار: CNAME؛ برای سرورهای نام دامنه: NS)",
          "takeaway": "پورت 67 همیشه برای «سرور» DHCP و 68 برای «کلاینت» است؛ همچنین در FTP پورت 20 برای «داده (Data)» و 21 برای «کنترل (Control)» است و هر دو با TCP کار می‌کنند."
        },
        {
          "title": "ردگیری پروتکل‌ها و کدهای وضعیت HTTP در باز کردن یک سایت HTTPS",
          "problem": "کاربری نشانی https://portal.org را در مرورگر وارد می‌کند. به‌ترتیب از نظر پورت/لایه انتقال چه سرویس‌هایی درگیر می‌شوند و اگر در مرورگر خطاهای 301، 403، 404 و 503 نمایش داده شوند، هر کدام دقیقاً چه معنایی دارند؟",
          "solution": "۱) سرویس‌ها و پورت‌های درگیر:\n• ترجمه نام portal.org به IP ← پروتکل DNS روی UDP/53\n• برقراری نشست امن وب (TLS روی TCP) ← پروتکل HTTPS روی TCP/443 (در HTTP غیرامن TCP/80)\n• (نکته: اگر سیستم با Telnet روی TCP/23 به دستگاهی وصل شود ناامن است، اما با SSH روی TCP/22 رمزنگاری‌شده است.)\n\n۲) معنای کدهای وضعیت HTTP:\n• 301 (دسته 3xx - تغییر مسیر): منبع به‌طور دائم به نشانی جدید منتقل شده است.\n• 403 (دسته 4xx - خطای کلاینت): Forbidden — سرور درخواست را فهمیده اما دسترسی مجاز نیست.\n• 404 (دسته 4xx - خطای کلاینت): Not Found — منبع درخواستی روی سرور وجود ندارد.\n• 503 (دسته 5xx - خطای سرور): Service Unavailable — سرور موقتاً قادر به پاسخ‌گویی نیست (شلوغی یا تعمیر).",
          "takeaway": "در HTTP همیشه: 2xx = موفقیت، 3xx = تغییر مسیر، 4xx = خطای سمت کلاینت/درخواست، و 5xx = خطای سمت سرور."
        }
      ],
      "recap": [
        "SMTP (TCP 25) برای «ارسال»، POP3 (TCP 110) برای «دریافت و معمولاً حذف از سرور» و IMAP (TCP 143) برای «مدیریت و همگام‌سازی ایمیل روی سرور» است.",
        "در SNMP (UDP) پورت 161 برای پرس‌وجوی معمولی و پورت 162 برای پیام هشدار خودکار (Trap) به کار می‌رود.",
        "فیلد BCC گیرندگان را از یکدیگر پنهان می‌کند و MIME با کدگذاری Base64 امکان ارسال فایل‌های باینری در ایمیل را فراهم می‌سازد."
      ]
    },
    {
      "topicId": "wireless-network",
      "lessonId": "wireless-network",
      "title": "۸. شبکه‌های بی‌سیم (Wi-Fi 802.11)، بلوتوث و پروتکل‌های امنیتی وای‌فای",
      "summary": "مقایسه 802.11a/b/g/n/ac/ax، باندهای فرکانسی، مدهای Infrastructure/Ad-hoc و امنیت WEP تا WPA3.",
      "readTime": "۶ دقیقه",
      "content": "<h4>استانداردهای وای‌فای (<span dir=\"ltr\">IEEE 802.11</span>)</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>استاندارد</th><th>باند فرکانسی</th><th>حداکثر سرعت تقریبی</th><th>نکته تستی</th></tr></thead><tbody><tr><td dir=\"ltr\">802.11a</td><td>5 GHz</td><td>54 Mbps</td><td>تداخل کمتر، برد کوتاه‌تر</td></tr><tr><td dir=\"ltr\">802.11b</td><td>2.4 GHz</td><td>11 Mbps</td><td>برد بیشتر نسبت به a</td></tr><tr><td dir=\"ltr\">802.11g</td><td>2.4 GHz</td><td>54 Mbps</td><td>سازگار با b</td></tr><tr><td dir=\"ltr\">802.11n (Wi-Fi 4)</td><td>2.4 / 5 GHz</td><td>~600 Mbps</td><td>معرفی فناوری <strong>MIMO</strong></td></tr><tr><td dir=\"ltr\">802.11ac (Wi-Fi 5)</td><td>5 GHz</td><td>چند گیگابیت</td><td>MU-MIMO</td></tr><tr><td dir=\"ltr\">802.11ax (Wi-Fi 6)</td><td>2.4 / 5 / 6 GHz</td><td>~9.6 Gbps</td><td>OFDMA و کارایی بالا در محیط شلوغ</td></tr></tbody></table></div><ul><li><strong>معماری وای‌فای:</strong> <strong><span dir=\"ltr\">Infrastructure</span></strong> (با Access Point / BSS) در برابر <strong><span dir=\"ltr\">Ad-hoc</span></strong> (نقطه‌به‌نقطه مستقیم بدون AP).</li><li><strong>سایر استانداردهای بی‌سیم:</strong> <strong><span dir=\"ltr\">802.15</span>:</strong> WPAN / بلوتوث. | <strong><span dir=\"ltr\">802.16</span>:</strong> WiMAX (برد شهری).</li></ul><h4>تکامل امنیت وای‌فای</h4><ul><li><strong><span dir=\"ltr\">WEP</span>:</strong> RC4 با IV ۲۴ بیتی — بسیار ناامن و منسوخ (به‌سرعت شکسته می‌شود).</li><li><strong><span dir=\"ltr\">WPA</span>:</strong> جایگزین موقت با <strong>TKIP</strong>.</li><li><strong><span dir=\"ltr\">WPA2</span>:</strong> استاندارد قوی با <strong>AES-CCMP</strong> (نسخه Personal=PSK و Enterprise=802.1X + RADIUS).</li><li><strong><span dir=\"ltr\">WPA3</span>:</strong> جدیدترین و امن‌ترین با پروتکل <strong>SAE</strong> (مقاوم در برابر حملات واژه‌نامه‌ای آفلاین).</li><li><strong>نکته امنیتی از <code>jozve 50</code>:</strong> فریم‌های <em>Beacon</em> وای‌فای رمزنگاری نمی‌شوند؛ همچنین مخفی‌کردن SSID به‌تنهایی امنیت واقعی نیست (Security through Obscurity).</li></ul>",
      "intro": "استانداردهای IEEE 802.11 و سیر تکامل امنیت وای‌فای از WEP منسوخ تا WPA3 در آزمون‌های استخدامی بسیار خوش‌سؤال هستند؛ بیشتر تست‌ها روی مقایسه باند فرکانسی، فناوری‌های کلیدی (MIMO/OFDMA) و حفره‌های امنیتی تمرکز دارند.",
      "objectives": [
        "مقایسه سریع 802.11a/b/g/n/ac/ax از نظر باند فرکانسی (2.4/5/6 GHz)، سرعت تقریبی و فناوری شاخص",
        "تشخیص تفاوت مدهای Infrastructure و Ad-hoc و سایر استانداردهای بی‌سیم (802.15 بلوتوث و 802.16 وایمکس)",
        "تسلط بر مقایسه WEP (RC4)، WPA (TKIP)، WPA2 (AES-CCMP) و WPA3 (SAE) و درک ضعف امنیتی مخفی‌کردن SSID"
      ],
      "diagrams": [],
      "examples": [
        {
          "title": "انتخاب استاندارد و امنیت مناسب برای شبکه بی‌سیم سازمانی",
          "problem": "یک اداره پرتراکم با ۱۵۰ کاربر هم‌زمان می‌خواهد شبکه وای‌فای جدیدی راه‌اندازی کند که حداکثر سرعت و کارایی را در محیط شلوغ داشته باشد، مشکل ایستگاه پنهان (Hidden Node) را کنترل کند و از نظر امنیتی در برابر حملات واژه‌نامه‌ای آفلاین و شنود مقاوم باشد. کدام استاندارد 802.11، مکانیزم دسترسی و پروتکل امنیتی باید انتخاب شود؟ چرا مخفی‌کردن SSID کافی نیست؟",
          "solution": "۱) استاندارد وای‌فای مناسب:\n• انتخاب بهینه: IEEE 802.11ax (Wi-Fi 6) — پشتیبانی از باندهای 2.4/5/6 GHz، سرعت تئوری تا ~9.6 Gbps و فناوری OFDMA برای افزایش چشمگیر کارایی در محیط‌های شلوغ با تعداد کاربر بالا.\n(یادآوری: 802.11n فناوری MIMO و 802.11ac فناوری MU-MIMO را معرفی کردند.)\n\n۲) کنترل دسترسی و حل مشکل ایستگاه پنهان:\n• در شبکه بی‌سیم از CSMA/CA با تأییدیه ACK و تبادل اختیاری فریم‌های RTS/CTS استفاده می‌شود تا دو گره‌ای که همدیگر را نمی‌بینند ولی هر دو AP را می‌بینند (Hidden Node) تداخل ایجاد نکنند.\n\n۳) پروتکل امنیتی مناسب:\n• بهترین گزینه: WPA3 (مبتنی بر پروتکل SAE) که در برابر حملات واژه‌نامه‌ای آفلاین مقاوم است.\n• در صورت نبود سخت‌افزار WPA3: WPA2-Enterprise (مبتنی بر AES-CCMP همراه با 802.1X و سرور RADIUS).\n• WEP (مبتنی بر RC4 و IV ۲۴ بیتی) و WPA (TKIP) منسوخ و ناامن‌اند.\n\n۴) چرا مخفی‌کردن SSID امنیت واقعی نیست؟\n• این کار صرفاً «امنیت از طریق ابهام (Security through Obscurity)» است؛ چون کلاینت‌ها و فریم‌های مدیریتی Probe/Beacon به‌سادگی با ابزارهای شنود قابل مشاهده‌اند و فریم‌های Beacon رمزنگاری نمی‌شوند.",
          "takeaway": "کلیدواژه‌های تستی وای‌فای: WEP→RC4 (منسوخ) | WPA→TKIP | WPA2→AES-CCMP | WPA3→SAE | 802.11n→MIMO | 802.11ac→MU-MIMO | 802.11ax→OFDMA."
        }
      ],
      "recap": [
        "استاندارد 802.11a فقط روی 5 GHz (برد کمتر، تداخل کمتر) و 802.11b/g روی 2.4 GHz (برد بیشتر، تداخل بیشتر) کار می‌کنند.",
        "در معماری Infrastructure از Access Point (BSS) استفاده می‌شود، ولی در Ad-hoc ارتباط نقطه‌به‌نقطه مستقیم بدون AP است.",
        "IEEE 802.15 متعلق به بلوتوث/WPAN و IEEE 802.16 متعلق به WiMAX (برد شهری) است."
      ]
    },
    {
      "topicId": "network-security-attacks",
      "lessonId": "network-security-attacks",
      "title": "۹. حملات شبکه، بدافزارها و طبقه‌بندی تهدیدات امنیتی",
      "summary": "مقایسه حملات فعال/غیرفعال، DoS/DDoS، Spoofing، MitM، DNS Poisoning، بدافزارها و راهکارهای مقابله.",
      "readTime": "۷ دقیقه",
      "content": "<h4>حملات غیرفعال (<span dir=\"ltr\">Passive</span>) در برابر فعال (<span dir=\"ltr\">Active</span>)</h4><ul><li><strong>غیرفعال (تهدید محرمانگی):</strong> بدون تغییر داده — مانند <strong>استراق سمع (<span dir=\"ltr\">Sniffing / Eavesdropping</span>)</strong> و <strong>تحلیل ترافیک</strong>. کشف آن دشوار است، پس راهکار اصلی <strong>پیشگیری با رمزنگاری</strong> است.</li><li><strong>فعال (تهدید یکپارچگی و دسترس‌پذیری):</strong> شامل تغییر/جعل/قطع داده — مانند جعل هویت (<strong>Masquerade / Spoofing</strong>)، بازپخش (<strong>Replay</strong>)، تغییر پیام و <strong>DoS/DDoS</strong>.</li></ul><h4>جدول حملات پرتکرار آزمون استخدامی</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>نام حمله</th><th>مکانیزم حمله</th><th>مهم‌ترین راهکار دفاعی</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>DoS / DDoS / SYN Flood</strong></td><td>مصرف منابع و قطع <strong>دسترس‌پذیری</strong> (SYN Flood جدول اتصال نیمه‌باز TCP را پر می‌کند)</td><td>CDN، Rate Limiting، SYN Cookies، فیلترینگ</td></tr><tr><td dir=\"ltr\"><strong>Man-in-the-Middle (MitM)</strong></td><td>قرار گرفتن مهاجم بین دو طرف و شنود/تغییر ارتباط (آسیب کلاسیک <em>Diffie-Hellman</em> بدون احراز هویت)</td><td>رمزنگاری قوی + <strong>تأیید اعتبار گواهینامه SSL/TLS</strong></td></tr><tr><td dir=\"ltr\"><strong>ARP Spoofing / Poisoning</strong></td><td>ارسال پاسخ‌های ARP جعلی برای نگاشت IP قربانی/گیت‌وی به MAC مهاجم</td><td>DAI (Dynamic ARP Inspection)، جدول ARP ایستا</td></tr><tr><td dir=\"ltr\"><strong>DNS Cache Poisoning</strong></td><td>تزریق آدرس IP جعلی در کش DNS برای هدایت کاربر به سایت فیشینگ</td><td>DNSSEC</td></tr><tr><td dir=\"ltr\"><strong>Phishing</strong></td><td>فریب کاربر با وب‌سایت/ایمیل جعلی برای سرقت اطلاعات حساس</td><td>آموزش کاربران و MFA</td></tr><tr><td dir=\"ltr\"><strong>Brute Force</strong></td><td>امتحان کردن تمام رمزها/کلیدهای ممکن</td><td>سیاست رمز قوی، Lockout و محدودیت تلاش</td></tr></tbody></table></div><h4>انواع بدافزارها</h4><ul><li><strong>ویروس (<span dir=\"ltr\">Virus</span>):</strong> نیازمند فایل میزبان و اجرای کاربر؛ بخش مخرب آن <strong><span dir=\"ltr\">Payload</span></strong> نام دارد.</li><li><strong>کرم (<span dir=\"ltr\">Worm</span>):</strong> خودتکثیرشونده در شبکه <strong>بدون نیاز به فایل میزبان</strong> (مثال: Code Red, Nimda, Sasser).</li><li><strong>تروجان (<span dir=\"ltr\">Trojan</span>):</strong> در ظاهر برنامه مفید ولی دارای عملکرد مخرب پنهان.</li><li><strong>باج‌افزار (<span dir=\"ltr\">Ransomware</span>):</strong> رمزگذاری فایل‌های قربانی؛ <strong>بهترین دفاع: پشتیبان‌گیری منظم و آفلاین!</strong></li><li><strong>بمب منطقی (<span dir=\"ltr\">Logic Bomb</span>):</strong> فعال شدن کد مخرب با یک شرط/تاریخ/رویداد خاص (مثلاً باز کردن یک فایل خاص).</li></ul>",
      "intro": "این فصل نقطه تلاقی شبکه با اصول CIA (محرمانگی، یکپارچگی و دسترس‌پذیری) است. طراحان آزمون بسیار علاقه دارند یک نشانه یا سناریوی حمله بدهند و از شما نوع حمله (فعال/غیرفعال)، اصل نقض‌شده و بهترین راهکار مقابله را بپرسند.",
      "objectives": [
        "تفکیک دقیق حملات غیرفعال (Passive: Sniffing، تحلیل ترافیک) از فعال (Active: Spoofing، Replay، DoS/DDoS، تغییر پیام)",
        "شناخت مکانیزم و راهکار دفاعی حملات SYN Flood، MitM، ARP Spoofing، DNS Cache Poisoning، Phishing و Brute Force",
        "تمایز دقیق ویروس، کرم، تروجان، باج‌افزار و بمب منطقی و شناخت بهترین دفاع هرکدام"
      ],
      "diagrams": [],
      "examples": [
        {
          "title": "تحلیل ۴ رخداد امنیتی: نام حمله، اصل نقض‌شده CIA و راهکار دفاعی",
          "problem": "در گزارش SOC چهار رخداد ثبت شده است:\n(۱) جدول اتصالات نیمه‌باز TCP روی وب‌سرور از درخواست‌های بدون ACK پر شده و سرویس از دسترس خارج شده است.\n(۲) سیستم کاربری پاسخ‌های جعلی نگاشت IP گیت‌وی به MAC یک دستگاه ناشناس را دریافت می‌کند.\n(۳) کاربران پس از تایپ آدرس واقعی بانک به یک صفحه فیشینگ هدایت می‌شوند.\n(۴) فردی فقط در حال شنود ترافیک رمزنشده شبکه بدون تغییر هیچ بسته‌ای است.\nهر رخداد را نام‌گذاری کرده، فعال/غیرفعال بودن، اصل CIA تهدیدشده و بهترین راهکار دفاعی را مشخص کنید.",
          "solution": "۱) پر شدن جدول اتصالات نیمه‌باز TCP:\n   • حمله: SYN Flood (نوعی DoS/DDoS) — حمله فعال\n   • اصل CIA نقض‌شده: دسترس‌پذیری (Availability)\n   • دفاع: SYN Cookies، Rate Limiting، CDN و فیلترینگ\n\n۲) ارسال پاسخ نگاشت جعلی IP به MAC:\n   • حمله: ARP Spoofing / Poisoning (زمینه‌ساز MitM) — حمله فعال\n   • اصل CIA نقض‌شده: محرمانگی و یکپارچگی (Confidentiality & Integrity)\n   • دفاع: Dynamic ARP Inspection (DAI) و جدول ARP ایستا\n\n۳) هدایت به IP جعلی با دستکاری کش نام دامنه:\n   • حمله: DNS Cache Poisoning — حمله فعال\n   • اصل CIA نقض‌شده: یکپارچگی (Integrity)\n   • دفاع: استقرار DNSSEC\n\n۴) شنود صرف ترافیک بدون دستکاری:\n   • حمله: استراق سمع (Sniffing / Eavesdropping) — حمله غیرفعال (Passive)\n   • اصل CIA نقض‌شده: محرمانگی (Confidentiality)\n   • دفاع: چون کشف آن دشوار است، پیشگیری با رمزنگاری (SSL/TLS, IPSec, SSH).",
          "takeaway": "حملات غیرفعال (Passive) روی محرمانگی اثر می‌گذارند و کشف آن‌ها سخت است؛ پس راهکار اصلی آن‌ها «پیشگیری با رمزنگاری» است. در مقابل حملات فعال (Active) یکپارچگی یا دسترس‌پذیری را هدف می‌گیرند."
        },
        {
          "title": "تشخیص تفاوت بدافزارها و انتخاب بهترین دفاع عملیاتی",
          "problem": "سه حادثه بدافزاری رخ داده است: (الف) فایلی پس از اجرای کاربر به فایل‌های دیگر می‌چسبد و در تاریخ اول سال بخش مخرب (Payload) خود را اجرا می‌کند. (ب) کد مخربی بدون نیاز به فایل میزبان و بدون تعامل کاربر از طریق یک آسیب‌پذیری شبکه خودش را روی صدها سرور تکثیر می‌کند. (ج) تمام اسناد سازمان رمزگذاری شده و درخواست وجه می‌شود. نام هر بدافزار و بهترین راهکار دفاعی در برابر مورد (ج) چیست؟",
          "solution": "الف) ویروس (Virus) دارای بمب منطقی (Logic Bomb):\n   • ویروس برای انتشار نیازمند فایل میزبان و اجرای کاربر است و بخش مخرب آن Payload نام دارد.\n   • فعال‌شدن آن در یک تاریخ یا شرط مشخص، ویژگی بمب منطقی است.\n\nب) کرم (Worm):\n   • خودتکثیرشونده در شبکه است و برخلاف ویروس به فایل میزبان نیاز ندارد (مثال‌های مشهور: Code Red، Nimda، Sasser).\n\nج) باج‌افزار (Ransomware):\n   • فایل‌های قربانی را رمزگذاری می‌کند.\n   • بهترین و قطعی‌ترین دفاع: پشتیبان‌گیری منظم و آفلاین (Offline Backup)!\n(یادآوری: تروجان نیز برنامه‌ای در ظاهر مفید اما دارای عملکرد مخرب پنهان است.)",
          "takeaway": "در تست‌های استخدامی فرق طلایی «ویروس» و «کرم» نیاز به فایل میزبان است (ویروس نیازمند است، کرم مستقل است) و پاسخ استاندارد دفاع در برابر باج‌افزار همیشه «پشتیبان‌گیری منظم» است."
        }
      ],
      "recap": [
        "پروتکل Diffie-Hellman بدون احراز هویت در برابر حمله Man-in-the-Middle (MitM) آسیب‌پذیر است؛ راهکار: گواهینامه دیجیتال SSL/TLS.",
        "در برابر حمله Brute Force بهترین دفاع سیاست رمز عبور قوی، محدودیت تلاش و قفل حساب (Lockout) است.",
        "در برابر Phishing مؤثرترین ترکیب آموزش کاربران و احراز هویت چندعاملی (MFA) است."
      ]
    },
    {
      "topicId": "defense-firewall-ids",
      "lessonId": "defense-firewall-ids",
      "title": "۱۰. دفاع در عمق، فایروال، DMZ، IDS در برابر IPS، VPN و IPSec",
      "summary": "معماری ۵ لایه امنیتی (از jozve 50)، تفاوت فایروال‌ها، تله‌گذاری (Honeypot) و مقایسه AH/ESP در حالت Transport و Tunnel.",
      "readTime": "۸ دقیقه",
      "content": "<h4>دفاع در عمق (<span dir=\"ltr\">Defense in Depth</span> — ۵ لایه از <code>jozve 50</code>)</h4><ol><li><strong>مرزی (<span dir=\"ltr\">Perimeter</span>):</strong> فایروال، <strong>DMZ</strong> (ناحیه غیرنظامی برای سرورهای عمومی مثل Web/DNS/Mail)، VPN.</li><li><strong>شبکه (<span dir=\"ltr\">Network</span>):</strong> سوئیچینگ امن، <strong>IDS/IPS</strong>، اسکن آسیب‌پذیری.</li><li><strong>میزبان (<span dir=\"ltr\">Host</span>):</strong> آنتی‌ویروس، HIDS، سخت‌سازی سیستم‌عامل.</li><li><strong>برنامه (<span dir=\"ltr\">Application</span>):</strong> اعتبارسنجی ورودی، WAF.</li><li><strong>داده (<span dir=\"ltr\">Data</span>):</strong> رمزنگاری، PKI، کنترل دسترسی و بکاپ.</li></ol><h4>مقایسه نسل‌های فایروال و تجهیزات امنیتی</h4><ul><li><strong>Packet Filtering (بدون حالت):</strong> بررسی فقط IP، پورت و پروتکل هر بسته به‌تنهایی (سریع ولی ناآگاه از نشست).</li><li><strong>Stateful Inspection (حالت‌گرا):</strong> ردیابی وضعیت اتصالات TCP/UDP در جدول State.</li><li><strong>Application / Proxy Firewall:</strong> بازرسی عمیق لایه ۷ (پروکسی به‌عنوان واسطه ارتباطی و کش‌کننده).</li><li><strong><span dir=\"ltr\">UTM</span>:</strong> ترکیب فایروال، IDS/IPS، آنتی‌ویروس، فیلترینگ وب و VPN در یک دستگاه واحد.</li><li><strong><span dir=\"ltr\">IDS</span> در برابر <span dir=\"ltr\">IPS</span>:</strong> <strong>IDS</strong> خارج از مسیر (Out-of-Band) قرار می‌گیرد و <em>فقط شناسایی/هشدار</em> می‌دهد؛ <strong>IPS</strong> درون مسیر (In-Line) است و <em>ترافیک مخرب را مسدود</em> می‌کند.</li><li><strong><span dir=\"ltr\">Honeypot</span> (کندوی عسل):</strong> سیستم فریب‌دهنده برای جذب مهاجمان و تحلیل رفتار آن‌ها.</li></ul><h4>پروتکل <span dir=\"ltr\">IPSec</span> (مهم‌ترین تست امنیتی لایه ۳!)</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>پروتکل / حالت</th><th>محرمانگی (رمزنگاری)؟</th><th>یکپارچگی و احراز هویت؟</th><th>چه چیزی رمز/احراز می‌شود؟</th></tr></thead><tbody><tr><td dir=\"ltr\"><strong>AH</strong> (پروتکل ۵۱)</td><td><strong>خیر</strong></td><td>بله</td><td>فقط احراز هویت و یکپارچگی کل بسته</td></tr><tr><td dir=\"ltr\"><strong>ESP</strong> (پروتکل ۵۰)</td><td><strong>بله</strong></td><td>بله (اختیاری)</td><td>رمزنگاری + یکپارچگی</td></tr><tr><td><strong>حالت <span dir=\"ltr\">Transport</span></strong></td><td colspan=\"2\">فقط <strong>بخش داده (Payload)</strong></td><td>ارتباط میزبان‌به‌میزبان (Host-to-Host)؛ هدر IP اصلی دست‌نخورده می‌ماند</td></tr><tr><td><strong>حالت <span dir=\"ltr\">Tunnel</span></strong></td><td colspan=\"2\"><strong>کل بسته IP اصلی (هدر + داده)</strong></td><td>VPN درگاه‌به‌درگاه (Site-to-Site) با افزودن یک هدر IP جدید</td></tr></tbody></table></div><ul><li><strong>پروتکل‌های رایج VPN:</strong> <strong>PPTP</strong> (قدیمی و ضعیف)، <strong>L2TP/IPSec</strong> (ترکیب امن L2TP و IPSec روی UDP)، <strong>SSL/TLS VPN</strong>.</li></ul>",
      "intro": "معماری دفاع در عمق (۵ لایه)، مقایسه دقیق نسل‌های فایروال، جایگاه DMZ و Honeypot، تفاوت عملی IDS و IPS و به‌ویژه ماتریس IPSec (AH/ESP در دو حالت Transport و Tunnel) جزو پایه‌ای‌ترین سوالات بخش امنیت آزمون است.",
      "objectives": [
        "درک ۵ لایه دفاع در عمق (مرزی، شبکه، میزبان، برنامه، داده) و نقش DMZ و Honeypot",
        "مقایسه فایروال Packet Filtering، Stateful و Proxy/Application و تفکیک IDS (Out-of-Band) از IPS (In-Line)",
        "تسلط کامل بر ماتریس IPSec: تفاوت AH (پروتکل ۵۱) و ESP (پروتکل ۵۰) در دو حالت Transport و Tunnel"
      ],
      "diagrams": [
        "firewall-dmz"
      ],
      "examples": [
        {
          "title": "طراحی معماری DMZ و انتخاب صحیح حالت IPSec برای VPN شعبه به دفتر مرکزی",
          "problem": "سازمانی می‌خواهد (الف) سرورهای وب، DNS و ایمیل عمومی خود را با کمترین خطر برای شبکه داخلی میزبانی کند؛ (ب) سیستمی برای «مسدودسازی خودکار» حملات درون مسیر شبکه داشته باشد؛ و (ج) دو شعبه را از بستر اینترنت عمومی با VPN درگاه‌به‌درگاه (Site-to-Site) به‌گونه‌ای متصل کند که هم محتوا و هم آدرس‌های IP داخلی مخفی بمانند. کدام معماری، تجهیز و حالت IPSec انتخاب می‌شود؟",
          "solution": "الف) استقرار سرورهای عمومی در DMZ (ناحیه غیرنظامی):\n• سرورهای Web/DNS/Mail در DMZ بین فایروال بیرونی و درونی قرار می‌گیرند تا اگر از اینترنت هک شدند، مهاجم دسترسی مستقیم به شبکه LAN داخلی نداشته باشد.\n\nب) انتخاب IPS به‌جای IDS:\n• چون نیاز به «مسدودسازی خودکار» است، باید از IPS استفاده شود که به‌صورت درون‌مسیر (In-Line) قرار می‌گیرد. (IDS خارج از مسیر یا Out-of-Band است و فقط هشدار می‌دهد.)\n\nج) انتخاب پروتکل و حالت IPSec:\n• از نظر پروتکل: باید ESP (پروتکل ۵۰) انتخاب شود، چون محرمانگی (رمزنگاری) + یکپارچگی/احراز هویت را ارائه می‌دهد. (AH با پروتکل ۵۱ هیچ رمزنگاری ندارد!)\n• از نظر حالت: باید Tunnel Mode انتخاب شود، چون «کل بسته IP اصلی (هدر + داده)» را داخل یک بسته با هدر IP جدید کپسوله و رمز می‌کند که ویژه ارتباط Site-to-Site است. (Transport Mode فقط Payload را پوشش می‌دهد و برای Host-to-Host است.)",
          "takeaway": "رمز سریع IPSec: اگر «رمزنگاری» لازم است → فقط ESP (۵۰)؛ اگر «ارتباط Gateway-to-Gateway / پنهان‌کردن هدر IP اصلی» لازم است → فقط Tunnel Mode!"
        }
      ],
      "recap": [
        "فایروال Packet Filtering فقط هدر هر بسته را بدون اطلاع از نشست بررسی می‌کند؛ Stateful جدول وضعیت اتصال دارد؛ Proxy/Application تا لایه ۷ را بازرسی می‌کند و UTM همه این قابلیت‌ها را یکجا دارد.",
        "Honeypot (کندوی عسل) سیستمی فریب‌دهنده برای جذب مهاجمان و تحلیل رفتار آن‌هاست.",
        "در VPNها: PPTP قدیمی و ضعیف است، اما L2TP/IPSec و SSL/TLS VPN امن و پرکاربردند."
      ]
    },
    {
      "topicId": "cryptography-pki",
      "lessonId": "cryptography-pki",
      "title": "۱۱. رمزنگاری، امضای دیجیتال، PKI/X.509، SSL/TLS و پروتکل‌های احراز هویت",
      "summary": "از jozve 17.pdf: مقایسه دقیق متقارن/نامتقارن/هش، حمله روز تولد، فرمول امضا-سپس-رمز، CRL، S/MIME و CHAP/Kerberos/RADIUS.",
      "readTime": "۹ دقیقه",
      "content": "<h4>مقایسه الگوریتم‌های رمزنگاری و هش</h4><div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>خانواده</th><th>الگوریتم‌های معروف</th><th>اندازه کلید / خروجی</th><th>ویژگی کلیدی</th></tr></thead><tbody><tr><td><strong>متقارن (<span dir=\"ltr\">Symmetric</span>)</strong></td><td dir=\"ltr\">DES, 3DES, AES, Blowfish, RC4, Serpent</td><td>DES: ۵۶ بیت (۱۶ دور)<br>AES: 128/192/256 بیت</td><td>سریع و مناسب حجم بالا؛ مشکل تبادل امن کلید مشترک</td></tr><tr><td><strong>نامتقارن (<span dir=\"ltr\">Asymmetric</span>)</strong></td><td dir=\"ltr\">RSA, Diffie-Hellman, DSA, ElGamal, ECC</td><td>RSA: 2048+ بیت</td><td>کندتر؛ مناسب تبادل کلید، امضای دیجیتال و احراز هویت</td></tr><tr><td><strong>توابع هش (<span dir=\"ltr\">Hash</span>)</strong></td><td dir=\"ltr\">MD5, SHA-1, RIPEMD, SHA-256</td><td>MD5: 128 بیت<br>SHA-1: 160 بیت<br>SHA-256: 256 بیت</td><td>یک‌طرفه (غیرقابل بازگشت)؛ تضمین <strong>یکپارچگی</strong> (MD5 و SHA-1 امروزه ناامن‌اند)</td></tr></tbody></table></div><div class=\"exam-tip\"><strong>🎯 دو فرمول طلایی امتحانی:</strong><br>۱) <strong>حمله روز تولد (<span dir=\"ltr\">Birthday Attack</span>):</strong> برای یافتن تصادم روی تابع هش <span dir=\"ltr\">n</span> بیتی، تقریباً <strong><span dir=\"ltr\">2<sup>n/2</sup></span></strong> تلاش لازم است (مثلاً برای MD5 با ۱۲۸ بیت ← <strong><span dir=\"ltr\">2<sup>64</sup></span></strong>!).<br>۲) <strong>امضا و رمزنگاری پیام <span dir=\"ltr\">P</span> از <span dir=\"ltr\">A</span> به <span dir=\"ltr\">B</span>:</strong> ابتدا امضا با <strong>کلید خصوصی A</strong> و سپس رمزنگاری با <strong>کلید عمومی B</strong>!</div><h4><span dir=\"ltr\">PKI</span>، گواهینامه <span dir=\"ltr\">X.509</span> و <span dir=\"ltr\">CRL</span></h4><ul><li><strong><span dir=\"ltr\">CA</span> (مرجع صدور گواهینامه):</strong> تأیید هویت موجودیت و امضای گواهینامه دیجیتال (در سرور ویندوز: <em>Enterprise CA</em> در برابر <em>Stand-alone CA</em>؛ پسوند کلید خصوصی/گواهینامه: <code>.pfx</code>).</li><li><strong><span dir=\"ltr\">CRL</span> (فهرست گواهینامه‌های باطل‌شده):</strong> شامل دو نوع <em>Complete</em> و <em>Delta CRL</em> برای اعلام گواهینامه‌های لغوشده پیش از انقضا.</li><li><strong><span dir=\"ltr\">SSL/TLS</span>:</strong> ترکیب رمزنگاری نامتقارن (در Handshake برای تبادل کلید جلسه) + متقارن (انتقال داده) + MAC (یکپارچگی). در <em>Record Protocol</em> ترتیب مراحل: <strong>تکه‌تکه‌سازی → فشرده‌سازی → افزودن MAC → رمزنگاری</strong>!</li><li><strong><span dir=\"ltr\">S/MIME</span>:</strong> ایمن‌سازی ایمیل (امضا با SHA-1/SHA-256 و رمزنگاری با 3DES/AES).</li></ul><h4>احراز هویت: <span dir=\"ltr\">PAP</span>، <span dir=\"ltr\">CHAP</span>، <span dir=\"ltr\">RADIUS</span>، <span dir=\"ltr\">TACACS+</span> و <span dir=\"ltr\">Kerberos</span></h4><ul><li><strong><span dir=\"ltr\">PAP</span>:</strong> ارسال نام کاربری و رمز عبور به‌شکل <strong>متن ساده (ناامن)</strong>.</li><li><strong><span dir=\"ltr\">CHAP</span>:</strong> احراز هویت <strong>چالش-پاسخ (Challenge-Response)</strong> سه‌مرحله‌ای با هش رمز عبور (رمز روی شبکه ارسال نمی‌شود!).</li><li><strong><span dir=\"ltr\">RADIUS</span>:</strong> پروتکل AAA روی <strong>UDP</strong>؛ فقط رمز عبور را رمزنگاری می‌کند.</li><li><strong><span dir=\"ltr\">TACACS+</span>:</strong> پروتکل AAA روی <strong>TCP</strong>؛ <strong>کل بسته</strong> را رمزنگاری می‌کند و A-A-A را از هم جدا می‌سازد.</li><li><strong><span dir=\"ltr\">Kerberos</span>:</strong> احراز هویت مبتنی بر <strong>بلیت (<span dir=\"ltr\">Ticket</span>)</strong> و رمزنگاری متقارن با مرکز <strong>KDC</strong> (شامل AS و TGS) — پایه احراز هویت در Active Directory.</li></ul>",
      "intro": "فصل رمزنگاری و PKI (مبتنی بر jozve 17.pdf) بالاترین چگالی نکات کلیدی و سوالات محاسباتی امنیتی را دارد: حمله روز تولد، تعداد دور DES، ترتیب امضا-سپس-رمز، محاسبات پایه‌ای RSA، مراحل Record Protocol در SSL/TLS و مقایسه PAP/CHAP/RADIUS/TACACS+/Kerberos.",
      "objectives": [
        "مقایسه سریع رمزنگاری متقارن (DES/AES)، نامتقارن (RSA/DH/ECC) و توابع هش (MD5/SHA-1/SHA-256)",
        "محاسبه پیچیدگی حمله روز تولد (2^(n/2))، حمله Meet-in-the-Middle و اجرای یک مثال عددی RSA",
        "درک دقیق PKI (CA/X.509/CRL)، امضا-سپس-رمز، SSL/TLS، S/MIME و پروتکل‌های احراز هویت AAA و Kerberos"
      ],
      "diagrams": [
        "crypto-signature"
      ],
      "examples": [
        {
          "title": "حمله روز تولد (Birthday Attack) روی هش‌ها و حمله Meet-in-the-Middle روی 2DES",
          "problem": "(الف) برای یافتن یک تصادم (Collision) در توابع هش MD5 (128 بیتی)، SHA-1 (160 بیتی) و SHA-256 (256 بیتی) با حمله روز تولد تقریباً چند تلاش لازم است؟ (ب) آیا استفاده از Double DES (کلید مؤثر ظاهری 112 بیت) امنیت را از 2^56 به 2^112 می‌رساند؟",
          "solution": "الف) فرمول حمله روز تولد برای یافتن تصادم روی تابع هش n بیتی ≈ 2^(n/2):\n• MD5 (n = 128): 2^(128/2) = 2⁶⁴ تلاش  (در مقایسه با یافتن Preimage که ~ 2¹²⁸ تلاش می‌خواهد!)\n• SHA-1 (n = 160): 2^(160/2) = 2⁸⁰ تلاش  (امروزه به‌دلیل حملات عملی‌تر نیز ناامن است)\n• SHA-256 (n = 256): 2^(256/2) = 2¹²⁸ تلاش  (استاندارد امن فعلی)\n\nب) بررسی امنیت Double DES:\n• خیر! هرچند طول کلید ظاهراً 56 + 56 = 112 بیت است، با حمله Meet-in-the-Middle (ذخیره رمزنگاری‌های میانی 2^56 و مقایسه با رمزگشایی‌های میانی 2^56):\n  کل کار لازم ≈ 2⁵⁶ + 2⁵⁶ = 2⁵⁷ عملیات است!\n• یعنی Double DES فقط حدود ۱ بیت امنیت اضافه نسبت به تک‌DES می‌دهد؛ به همین دلیل از Triple DES (3DES) استفاده می‌شود.",
          "takeaway": "تله پرتکرار تست‌ها: تعداد تلاش برای «یافتن تصادم (Collision)» با حمله روز تولد همیشه «نصف توان» یعنی 2^(n/2) است (مثلاً MD5 برابر 2^64)، نه 2^n!"
        },
        {
          "title": "محاسبه عددی کلیدهای RSA و ترتیب امضا-سپس-رمز (A → B)",
          "problem": "(الف) در الگوریتم RSA با دو عدد اول p = 5 و q = 11 و توان عمومی e = 3، مقدار n، کلید خصوصی d، متن رمزشده برای پیام M = 4 و بررسی رمزگشایی را به‌دست آورید. (ب) اگر آلیس (A) بخواهد پیام P را هم محرمانه و هم دارای احراز هویت/عدم انکار برای باب (B) بفرستد، از کدام کلیدها و با چه ترتیبی استفاده می‌کند؟",
          "solution": "الف) محاسبات RSA:\n۱) n = p × q = 5 × 11 = 55\n۲) تابع فی اویلر: φ(n) = (p - 1)(q - 1) = 4 × 10 = 40\n۳) بررسی شرط e = 3: gcd(3, 40) = 1 (معتبر)\n۴) یافتن d به‌طوری که (e × d) mod 40 = 1:\n   3 × 27 = 81 = (2 × 40) + 1 ≡ 1 (mod 40)  ⇒  d = 27\n   کلید عمومی: (e=3, n=55) | کلید خصوصی: (d=27, n=55)\n۵) رمزنگاری پیام M = 4:\n   C = M^e mod n = 4³ mod 55 = 64 mod 55 = 9\n۶) رمزگشایی C = 9 (تأیید صحت با مربع‌سازی مکرر):\n   9² ≡ 26، 9⁴ ≡ 16، 9⁸ ≡ 36، 9¹⁶ ≡ 31 (mod 55)\n   9²⁷ = 9¹⁶·9⁸·9²·9¹ ≡ 31×36×26×9 ≡ 16×26×9 ≡ 31×9 = 279 ≡ 4 (mod 55) ✓\n\nب) ارسال پیام P از A به B (امضا + رمزنگاری):\n• در مبدأ (A): ابتدا امضای هش/پیام با «کلید خصوصی A» (احراز هویت و عدم انکار)، سپس رمزنگاری کل بسته با «کلید عمومی B» (محرمانگی).\n• در مقصد (B): ابتدا رمزگشایی با «کلید خصوصی B»، سپس تأیید امضا با «کلید عمومی A».",
          "takeaway": "قاعده حفظی بی‌نقص: «امضا همیشه با کلید خصوصی فرستنده (A)، رمزنگاری محرمانگی همیشه با کلید عمومی گیرنده (B)» — یعنی در A: اول خصوصی A، بعد عمومی B!"
        }
      ],
      "recap": [
        "DES دارای کلید مؤثر ۵۶ بیتی و ۱۶ دور است؛ AES با کلیدهای 128/192/256 بیتی جایگزین امن آن است.",
        "در Record Protocol پروتکل SSL/TLS ترتیب دقیق مراحل: تکه‌تکه‌سازی → فشرده‌سازی → افزودن MAC → رمزنگاری.",
        "در احراز هویت: PAP متن ساده است، CHAP چالش-پاسخ با هش است، RADIUS روی UDP فقط رمز را رمز می‌کند، TACACS+ روی TCP کل بسته را رمز می‌کند و Kerberos بر پایه Ticket و KDC (AS+TGS) کار می‌کند."
      ]
    },
    {
      "topicId": "application-layer",
      "lessonId": "net-flashcards",
      "title": "۱۲. مرور سریع طلایی: نکات پرتکرار و اصلاحات کلیدی (soal 70 + جمع‌بندی)",
      "summary": "چک‌لیست مرور شب امتحان برگرفته از ۷۳ نکته soal 70..pdf و اشتباهات رایج در فایل‌های PDF منبع.",
      "readTime": "۵ دقیقه",
      "content": "<h4>نکات سرعتی شب امتحان (برگرفته از <code>soal 70..pdf</code>)</h4><ul><li>تنظیم دستی یا خودکار IP ← <strong>DHCP</strong> (پورت ۶۷ و ۶۸) | ترجمه IP به MAC ← <strong>ARP</strong>.</li><li>پروتکل <strong>Telnet</strong> در لایه کاربرد و روی پورت <strong>۲۳</strong> (ناامن) است؛ جایگزین امن: <strong>SSH</strong> (پورت ۲۲).</li><li><strong>DES</strong> دارای <strong>۱۶ دور</strong> است که هر دور کلید فرعی خود را دارد.</li><li>بهترین دفاع در برابر باج‌افزار ← <strong>پشتیبان‌گیری</strong> | بدترین راه ذخیره رمز عبور در دیتابیس ← <strong>MD5</strong> (بدون Salt و ضعیف).</li><li>اگر مصرف دیسک سخت ناگهان بیش از حد شود ← مشکوک به گسترش ویروس.</li><li>کابل مناسب برای سرعت بالاتر از ۱ گیگابیت بر ثانیه ← <strong>Cat6 / Cat6A</strong>.</li><li>مهم‌ترین روش جلوگیری از تزریق پیام در شبکه ← <strong>اعتبارسنجی داده‌های ورودی</strong>.</li><li>در TCP، کنترل ازدحام به فرستنده بر اساس وضعیت شبکه دستور کاهش سرعت می‌دهد.</li><li>روش‌های رمزنگاری کلید عمومی (نامتقارن) مانند <strong>RSA / Diffie-Hellman</strong> کلید عمومی را به اشتراک می‌گذارند؛ مشکل ذاتی DH بدون احراز هویت: <strong>Man-in-the-Middle</strong>.</li><li>احراز هویت بر پایه ویژگی فیزیکی (اثر انگشت/عنبیه) ← <strong>بیومتریک</strong>.</li></ul><div class=\"exam-tip\"><strong>⚠️ هشدار بسیار مهم درباره کلیدهای غلط در فایل‌های PDF منبع!</strong><br>در سه فایل <code>soal 85..pdf</code>، <code>soal 60..pdf</code> و <code>soal 25..pdf</code> تعداد قابل توجهی از خط‌کشیدگی‌های پاسخنامه در منبع اصلی اشتباه علمی دارند (مثلاً پورت/لایه، `64-QAM = 6 bit`، `T1 = 24 channel`، `125 µs`، `Hamming 7-bit = 11`، `MD5 birthday = 2^64`، `ESP Tunnel` و تعریف `Firewall`!). در تمام این سوالات، هم کلید منبع حفظ شده و هم <strong>توضیح اصلاحی دقیق علمی</strong> در کادر هشدار زرد زیر سوال قرار داده شده است.</div>",
      "intro": "این فصل جمع‌بندی سرعتی شب امتحان بر پایه ۷۳ نکته soal 70..pdf و مهم‌ترین دام‌های کلیدهای اشتباه در فایل‌های PDF منبع است. مرور آن درست پیش از آزمون، از افتادن در تله پاسخنامه‌های غلط قدیمی جلوگیری می‌کند.",
      "objectives": [
        "مرور سریع نکات تک‌خطی و پرتکرارترین عبارات کلیدی آزمون‌های استخدامی شبکه و امنیت",
        "شناسایی و اصلاح تله‌های علمی رایج در کلید فایل‌های منبع (soal 85 / soal 60 / soal 25)",
        "تثبیت ارتباط مستقیم میان هر نشانه/مسئله و پاسخ علمی قطعی در زیر ۵ ثانیه"
      ],
      "diagrams": [],
      "examples": [
        {
          "title": "خنثی‌سازی ۴ تله مشهور فایل‌های PDF منبع در مرور شب امتحان",
          "problem": "در یک مرور سرعتی شب امتحان، به ۴ عبارت پرتکرار می‌رسید که در برخی جزوه‌ها یا کلیدهای PDF اشتباه درج شده‌اند:\n(۱) تعداد بیت در هر نماد 64-QAM؟\n(۲) طول کل فریم همینگ برای 7 بیت داده؟\n(۳) تعداد تلاش حمله روز تولد روی MD5 (128 بیت)؟\n(۴) تعداد کانال و فاصله زمانی نمونه‌برداری در T1؟\nپاسخ علمی دقیق هر ۴ مورد چیست؟",
          "solution": "۱) مدولاسیون 64-QAM:\n   • پاسخ علمی دقیق: log₂(64) = 6 بیت به ازای هر نماد (نه ۳ یا ۸ بیت!).\n\n۲) کد تصحیح خطای همینگ برای m = 7 بیت داده:\n   • بررسی m + r + 1 ≤ 2^r: برای r = 4 می‌شود 7 + 4 + 1 = 12 ≤ 16 ✓\n   • پاسخ علمی دقیق: r = 4 بیت توازن و طول کل فریم = 7 + 4 = 11 بیت.\n\n۳) حمله روز تولد (Birthday Attack) روی MD5 (128 بیتی):\n   • پاسخ علمی دقیق: 2^(128/2) = 2⁶⁴ تلاش (عدد 2¹²⁸ برای حمله Preimage است، نه روز تولد).\n\n۴) کانال مخابراتی T1:\n   • پاسخ علمی دقیق: شامل 24 کانال صوتی 64 kbps؛ هر فریم 193 بیت در فاصله زمانی 125 µs ارسال می‌شود (1 / 8000 = 0.000125 s) و نرخ کل = 1.544 Mbps است.",
          "takeaway": "همیشه پیش از حفظ کردن یک عدد از کلید PDF قدیمی، آن را با فرمول مرجع چک کنید؛ همین ۴ نکته بارها در اصلاحات علمی آزمون‌ها نمره‌ساز بوده‌اند."
        }
      ],
      "recap": [
        "بهترین دفاع در برابر باج‌افزار «پشتیبان‌گیری آفلاین»، بهترین دفاع در برابر تزریق پیام «اعتبارسنجی ورودی» و کابل مناسب بالاتر از 1 Gbps «Cat6 / Cat6A» است.",
        "Telnet (پورت 23) متن ساده و ناامن است؛ جایگزین امن آن SSH (پورت 22) است.",
        "بدترین روش ذخیره رمز عبور در دیتابیس MD5 خام (بدون Salt) است؛ احراز هویت اثر انگشت/عنبیه «بیومتریک» نامیده می‌شود."
      ]
    },
    {
      "topicId": "network-ip-subnetting",
      "lessonId": "net-layer-diagnostics",
      "title": "۱۳. پروتکل‌های لایه شبکه، MTU/Fragmentation و ابزارهای عیب‌یابی (اولویت بالا)",
      "summary": "ICMP و پیام‌های خطا، تفاوت دقیق Ping و Traceroute، مقایسه HTTP/HTTPS، تقطیع بسته (MTU/Fragmentation) و کاربرد عملی ipconfig، nslookup، netstat، arp و tracert.",
      "readTime": "۹ دقیقه",
      "intro": "در آزمون‌های استخدامی فناوری اطلاعات و مصاحبه‌های فنی شبکه، سوالات عملی عیب‌یابی (ابزارهای خط فرمان و پیام‌های ICMP) و تقطیع بسته‌ها (MTU و Fragment Offset) همواره جزو پرتکرارترین و ساده‌ترین سوالات برای کسب درصد بالا هستند. این فصل تمام این مباحث را به‌صورت یکجا و کاربردی جمع‌بندی می‌کند.",
      "objectives": [
        "شناخت انواع پیام‌های خطای ICMP (Type/Code) و تفاوت مکانیسم Ping و Traceroute",
        "درک دقیق HTTP در برابر HTTPS و نحوه محاسبه Fragmentation و Offset در IPv4",
        "تسلط بر خروجی و سوئیچ‌های پرکاربرد ipconfig، nslookup، netstat، arp و tracert"
      ],
      "diagrams": [
        "net-mtu-fragment"
      ],
      "content": "<h4>۱. پروتکل <span dir=\"ltr\">ICMP</span> و پیام‌های خطای کلیدی</h4>\n<p>پروتکل <span dir=\"ltr\">ICMP</span> (در لایه شبکه — شماره پروتکل <strong>۱</strong>) برای گزارش خطا و عیب‌یابی بین میزبان‌ها و روترها به کار می‌رود و داده کاربر حمل نمی‌کند.</p>\n<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>نوع پیام (Type)</th><th>معنی / کاربرد</th><th>کدهای پرتکرار آزمون</th></tr></thead><tbody>\n<tr><td dir=\"ltr\"><strong>Type 8 / Type 0</strong></td><td><strong>Echo Request / Echo Reply</strong></td><td>اساس دستور <code>ping</code></td></tr>\n<tr><td dir=\"ltr\"><strong>Type 3</strong></td><td><strong>Destination Unreachable</strong></td><td>Code 0: شبکه، Code 1: میزبان، Code 3: پورت، <strong>Code 4: نیاز به Fragmentation ولی DF=1</strong></td></tr>\n<tr><td dir=\"ltr\"><strong>Type 11</strong></td><td><strong>Time Exceeded</strong></td><td>وقتی <code>TTL = 0</code> شود (اساس دستور <code>tracert</code>!)</td></tr>\n<tr><td dir=\"ltr\"><strong>Type 5</strong></td><td><strong>Redirect</strong></td><td>اعلام مسیر بهتر توسط روتر به میزبان</td></tr>\n</tbody></table></div>\n\n<h4>۲. تفاوت <span dir=\"ltr\">Ping</span> و <span dir=\"ltr\">Traceroute (tracert)</span></h4>\n<ul>\n<li><strong><span dir=\"ltr\">Ping</span>:</strong> بررسی <em>دسترسی‌پذیری</em> مقصد و اندازه‌گیری تأخیر رفت‌وبرگشت (<strong>RTT</strong>) و درصد Packet Loss با ارسال <code>ICMP Echo Request</code> و دریافت <code>Echo Reply</code>.</li>\n<li><strong><span dir=\"ltr\">Traceroute / tracert</span>:</strong> کشف <em>تک‌تک روترهای (Hopهای) مسیر</em> تا مقصد با افزایش تدریجی <strong><span dir=\"ltr\">TTL</span></strong> (ابتدا ۱، سپس ۲، ۳ و...) و ثبت پیام‌های <code>ICMP Time Exceeded</code> برگشتی از هر روتر. <em>(در ویندوز با ICMP و در لینوکس به‌طور پیش‌فرض با پورت‌های بالای UDP ارسال می‌شود.)</em></li>\n</ul>\n\n<h4>۳. پروتکل‌های <span dir=\"ltr\">HTTP</span> و <span dir=\"ltr\">HTTPS</span></h4>\n<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>ویژگی</th><th><span dir=\"ltr\">HTTP</span></th><th><span dir=\"ltr\">HTTPS</span></th></tr></thead><tbody>\n<tr><td>پورت پیش‌فرض</td><td dir=\"ltr\">TCP 80</td><td dir=\"ltr\"><strong>TCP 443</strong></td></tr>\n<tr><td>امنیت داده</td><td>متن ساده (Plaintext) — آسیب‌پذیر به Sniffing/MITM</td><td>رمزنگاری‌شده با <strong>SSL/TLS</strong> (محرمانگی + تمامیت + احراز هویت سرور)</td></tr>\n<tr><td>گواهینامه دیجیتال</td><td>ندارد</td><td>نیازمند گواهینامه <strong>X.509</strong> امضاشده توسط CA</td></tr>\n<tr><td>سربار / سرعت</td><td>بدون دست‌تکانی TLS</td><td>اندکی سربار اولیه TLS Handshake (در TLS 1.3 بسیار سریع)</td></tr>\n</tbody></table></div>\n\n<h4>۴. مفهوم <span dir=\"ltr\">MTU</span> و تقطیع بسته (<span dir=\"ltr\">Fragmentation</span>)</h4>\n<ul>\n<li><strong><span dir=\"ltr\">MTU</span> (<span dir=\"ltr\">Maximum Transmission Unit</span>):</strong> بیشترین اندازه بسته لایه ۳ (شامل هدر IP + داده) که یک لینک لایه ۲ بدون تقطیع می‌تواند حمل کند. مقدار استاندارد در <strong>اترنت = ۱۵۰۰ بایت</strong>.</li>\n<li><strong>بیت‌های کنترلی هدر IPv4:</strong> <strong><code>DF</code> (Don't Fragment):</strong> اگر ۱ باشد روتر اجازه تقطیع ندارد (خطای ICMP 3/4). <strong><code>MF</code> (More Fragments):</strong> برای همه قطعات به‌جز قطعه آخر برابر ۱ است.</li>\n<li><strong>فیلد <span dir=\"ltr\">Fragment Offset</span>:</strong> موقعیت شروع داده هر قطعه در بسته اصلی، تقسیم بر <strong>۸</strong>! (پس اندازه Payload قطعات غیراختتامی باید حتماً مضرب ۸ باشد؛ برای MTU=1500 و هدر 20B ← حداکثر Payload = <strong>1480B = 185 × 8</strong>).</li>\n</ul>\n\n<h4>۵. جدول طلایی ابزارهای عیب‌یابی خط فرمان</h4>\n<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>دستور</th><th>کاربرد اصلی</th><th>سوئیچ‌های مهم آزمون</th></tr></thead><tbody>\n<tr><td dir=\"ltr\"><strong>ipconfig</strong></td><td>مشاهده و مدیریت تنظیمات IPv4/IPv6، Gateway و DNS (در لینوکس: <code>ip a</code>)</td><td dir=\"ltr\">/all, /release, /renew, /flushdns</td></tr>\n<tr><td dir=\"ltr\"><strong>nslookup</strong></td><td>پرس‌وجوی مستقیم از DNS Server و بررسی رکوردها (نام ↔ IP)</td><td dir=\"ltr\">set type=MX, set type=PTR</td></tr>\n<tr><td dir=\"ltr\"><strong>netstat</strong></td><td>نمایش اتصالات فعال TCP/UDP، پورت‌های در حال گوش‌دادن و جدول مسیریابی</td><td dir=\"ltr\">-a, -n, -o (PID), -r (routing table)</td></tr>\n<tr><td dir=\"ltr\"><strong>arp</strong></td><td>مشاهده و مدیریت جدول نگاشت موقت IP به MAC در کش سیستم</td><td dir=\"ltr\">-a (نمایش), -d (حذف), -s (ایستا)</td></tr>\n<tr><td dir=\"ltr\"><strong>tracert</strong></td><td>ردیابی مسیر بسته و یافتن نقطه قطع ارتباط در بین روترها</td><td dir=\"ltr\">-d (عدم ترجمه نام برای سرعت بیشتر), -h</td></tr>\n</tbody></table></div>",
      "examples": [
        {
          "title": "محاسبه دقیق Fragmentation یک بسته ۴۰۰۰ بایتی روی MTU=1500",
          "problem": "یک بسته IPv4 با اندازه کل ۴۰۰۰ بایت (هدر استاندارد ۲۰ بایت و DF=0) از لینکی با MTU=1500 عبور می‌کند. تعداد قطعات، اندازه کل، بیت MF و مقدار Fragment Offset هر قطعه را بیابید.",
          "solution": "گام ۱: داده خالص (Payload) بسته اصلی = 4000 − 20 = 3980 بایت.\nگام ۲: حداکثر داده در هر قطعه = 1500 − 20 = 1480 بایت. بررسی بخش‌پذیری بر ۸: 1480 ÷ 8 = 185 (دقیقاً بخش‌پذیر است).\nگام ۳: تقسیم 3980 بایت داده:\n• قطعه ۱: 1480B داده (کل: 1500B) | MF = 1 | Offset = 0 ÷ 8 = 0\n• قطعه ۲: 1480B داده (کل: 1500B) | MF = 1 | Offset = 1480 ÷ 8 = 185\n• قطعه ۳: 3980 − 2960 = 1020B داده (کل: 1040B) | MF = 0 | Offset = 2960 ÷ 8 = 370",
          "takeaway": "در همه قطعات به‌جز قطعه آخر MF=1 است و همیشه Offset از تقسیم «شروع بایت داده» بر ۸ به‌دست می‌آید (نه کل بسته با هدر!)."
        },
        {
          "title": "انتخاب ابزار عیب‌یابی درست در ۴ سناریوی واقعی",
          "problem": "برای هر مورد ابزار مناسب را انتخاب کنید:\nالف) کش DNS قدیمی شده و سایت روی IP جدید باز نمی‌شود.\nب) می‌خواهیم بفهمیم کدام برنامه (PID) روی پورت ۸۰۸۰ در حال گوش دادن است.\nج) مشکوک به حمله ARP Spoofing و تغییر MAC درگاه هستیم.\nد) پینگ ۸.۸.۸.۸ تایم‌اوت می‌دهد و می‌خواهیم بفهمیم ارتباط دقیقاً در کدام روتر قطع شده است.",
          "solution": "الف) ipconfig /flushdns (پاک‌سازی کش DNS محلی).\nب) netstat -ano (نمایش پورت‌های عددی فعال همراه با PID فرآیند).\nج) arp -a (مشاهده جدول IP→MAC و بررسی تکرار یک MAC برای دو IP).\nد) tracert -d 8.8.8.8 (یافتن آخرین Hop پاسخگو قبل از قطع شدن).",
          "takeaway": "نام هر ابزار کلید پاسخ است: DNS ← nslookup/flushdns | پورت و اتصال ← netstat | IP↔MAC ← arp | مسیر روترها ← tracert."
        }
      ],
      "recap": [
        "Ping از ICMP Type 8/0 برای بررسی دسترسی‌پذیری و Traceroute از TTL و ICMP Type 11 برای کشف مسیر استفاده می‌کند.",
        "HTTPS همان HTTP روی لایه امن TLS (پورت ۴۴۳) است و محرمانگی، یکپارچگی و احراز هویت سرور را تضمین می‌کند.",
        "در تقطیع بسته IPv4 با هدر ۲۰ بایت و MTU=1500، حداکثر داده هر قطعه ۱۴۸۰ بایت است و Fragment Offset همیشه مضرب ۸ بایتی است.",
        "چهار سوئیچ طلایی آزمون: ipconfig /flushdns، netstat -ano، arp -a و tracert -d."
      ]
    },
    {
      "topicId": "physical-datalink",
      "lessonId": "net-switching-vlan",
      "title": "۱۴. Switching و Ethernet: ساختار فریم، Access/Trunk و Inter-VLAN (اولویت بالا)",
      "summary": "جزئیات کامل فریم اترنت و تگ 802.1Q، یادگیری MAC Table، دامنه‌های تصادم/برودکست، پورت‌های Access در برابر Trunk و روش‌های Inter-VLAN Routing.",
      "readTime": "۸ دقیقه",
      "intro": "سوئیچینگ و VLAN قلب شبکه محلی (LAN) در سازمان‌ها هستند. شناخت ساختار فریم اترنت، نحوه پر شدن جدول MAC و تفاوت پورت‌های Access و Trunk تقریباً در تمام آزمون‌های استخدامی کارشناس شبکه و IT تکرار می‌شود.",
      "objectives": [
        "شناخت فیلدهای فریم Ethernet II (حداقل ۶۴ و حداکثر ۱۵۱۸/۱۵۲۲ بایت) و عملکرد جدول MAC",
        "تفاوت دقیق دامنه‌های تصادم و برودکست در Hub، Switch و Router",
        "تشخیص کاربرد Access Port در برابر Trunk Port و ۳ روش Inter-VLAN Routing"
      ],
      "diagrams": [
        "net-ethernet-vlan"
      ],
      "content": "<h4>۱. ساختار فریم <span dir=\"ltr\">Ethernet II</span></h4>\n<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>فیلد</th><th>اندازه</th><th>توضیح کلیدی</th></tr></thead><tbody>\n<tr><td dir=\"ltr\">Preamble + SFD</td><td>7 + 1 = 8 B</td><td>همگام‌سازی کلاک گیرنده و اعلام شروع فریم (در محاسبه ۶۴–۱۵۱۸ بایت شمرده <em>نمی‌شود</em>)</td></tr>\n<tr><td dir=\"ltr\">Destination / Source MAC</td><td>6 + 6 = 12 B</td><td>آدرس‌های فیزیکی ۴۸ بیتی مقصد و مبدأ</td></tr>\n<tr><td dir=\"ltr\">802.1Q Tag (اختیاری)</td><td>4 B</td><td>در لینک‌های <strong>Trunk</strong> برای حمل شناسه VLAN (۱۲ بیت ← حداکثر ۴۰۹۴ VLAN قابل استفاده)</td></tr>\n<tr><td dir=\"ltr\">EtherType / Length</td><td>2 B</td><td>نوع پروتکل لایه ۳ (مثلاً <code>0x0800</code>=IPv4، <code>0x0806</code>=ARP، <code>0x86DD</code>=IPv6)</td></tr>\n<tr><td dir=\"ltr\">Payload (Data + Padding)</td><td>46 – 1500 B</td><td>اگر داده کمتر از ۴۶ بایت باشد برای رسیدن فریم به ۶۴ بایت Padding اضافه می‌شود</td></tr>\n<tr><td dir=\"ltr\">FCS (CRC-32)</td><td>4 B</td><td>کشف خطای فریم (اصلاح خطا نمی‌کند؛ فریم خراب دور ریخته می‌شود!)</td></tr>\n</tbody></table></div>\n\n<h4>۲. جدول <span dir=\"ltr\">MAC Address Table</span> در سوئیچ</h4>\n<ul>\n<li><strong>یادگیری (<span dir=\"ltr\">Learning</span>):</strong> سوئیچ با دیدن <em>آدرس <strong>Source MAC</strong></em> فریم ورودی، نگاشت <code>MAC → Port</code> را در جدول CAM می‌نویسد.</li>\n<li><strong>ارسال (<span dir=\"ltr\">Forwarding</span>):</strong> اگر <em>Destination MAC</em> در جدول باشد، فریم فقط از همان پورت خارج می‌شود (Unicast).</li>\n<li><strong>سیل‌ارسال (<span dir=\"ltr\">Flooding</span>):</strong> اگر مقصد در جدول نباشد (Unknown Unicast) یا آدرس Broadcast باشد (<code>FF:FF:FF:FF:FF:FF</code>)، فریم به <em>تمام پورت‌ها به‌جز پورت ورودی</em> ارسال می‌شود.</li>\n<li><strong>کهنه‌شدن (<span dir=\"ltr\">Aging</span>):</strong> مدخل‌های غیرفعال پس از مدت مشخص (پیش‌فرض سیسکو: <strong>۳۰۰ ثانیه / ۵ دقیقه</strong>) پاک می‌شوند.</li>\n</ul>\n\n<h4>۳. مقایسه <span dir=\"ltr\">Hub</span>، <span dir=\"ltr\">Switch</span> و <span dir=\"ltr\">Router</span></h4>\n<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>ویژگی</th><th>Hub (لایه ۱)</th><th>Switch (لایه ۲)</th><th>Router (لایه ۳)</th></tr></thead><tbody>\n<tr><td>آدرس مورداستفاده</td><td>ندارد (فقط سیگنال/بیت)</td><td>آدرس فیزیکی <strong>MAC</strong></td><td>آدرس منطقی <strong>IP</strong></td></tr>\n<tr><td>Collision Domain</td><td>۱ مشترک</td><td>به ازای هر پورت ۱ مجزا</td><td>به ازای هر پورت ۱ مجزا</td></tr>\n<tr><td>Broadcast Domain</td><td>۱ مشترک</td><td>۱ مشترک (مگر با <strong>VLAN</strong>)</td><td>به ازای هر پورت ۱ مجزا</td></tr>\n</tbody></table></div>\n\n<h4>۴. تفاوت <span dir=\"ltr\">Access Port</span> و <span dir=\"ltr\">Trunk Port</span></h4>\n<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>ویژگی</th><th><span dir=\"ltr\">Access Port</span></th><th><span dir=\"ltr\">Trunk Port</span></th></tr></thead><tbody>\n<tr><td>تعداد VLAN عبوری</td><td>فقط <strong>یک VLAN</strong> (معمولاً به PC یا پرینتر)</td><td><strong>چند VLAN هم‌زمان</strong> (بین دو سوئیچ یا سوئیچ به روتر)</td></tr>\n<tr><td>تگ‌گذاری فریم (802.1Q)</td><td>خیر — فریم‌های <strong>بدون تگ (Untagged)</strong></td><td>بله — افزودن تگ ۴ بایتی (به‌جز <strong>Native VLAN</strong> که بدون تگ است!)</td></tr>\n</tbody></table></div>\n\n<h4>۵. مسیریابی بین <span dir=\"ltr\">VLAN</span>ها (<span dir=\"ltr\">Inter-VLAN Routing</span>)</h4>\n<p>چون هر VLAN یک Broadcast Domain و یک Subnet مجزاست، برای ارتباط بین دو VLAN مختلف حتماً به <strong>تجهیز لایه ۳</strong> نیاز است:</p>\n<ol>\n<li><strong>روش قدیمی (<span dir=\"ltr\">Legacy</span>):</strong> یک اینترفیس فیزیکی مجزا روی روتر به ازای هر VLAN (غیرمقیاس‌پذیر).</li>\n<li><strong>روتر روی چوب (<span dir=\"ltr\">Router-on-a-Stick</span>):</strong> یک لینک <strong>Trunk</strong> بین سوئیچ و روتر همراه با چند <strong><span dir=\"ltr\">Subinterface</span></strong> منطقی (مثل <code>g0/0.10</code> و <code>g0/0.20</code>) با کپسوله‌سازی <code>dot1q</code>.</li>\n<li><strong>سوئیچ لایه ۳ (<span dir=\"ltr\">SVI</span>):</strong> سریع‌ترین و رایج‌ترین روش در سازمان‌ها با ساخت رابط‌های مجازی <code>interface vlan 10</code> روی خود سوئیچ لایه ۳ و فعال‌سازی <code>ip routing</code>.</li>\n</ol>",
      "examples": [
        {
          "title": "ردیابی دقیق یادگیری جدول MAC در سوئیچ خام",
          "problem": "سوئیچ ۴ پورتی جدول MAC خالی دارد. ابتدا PC-A (پورت ۱) فریمی به PC-B (پورت ۲) می‌فرستد، سپس PC-B پاسخ می‌دهد. رفتار سوئیچ در هر فریم چیست؟",
          "solution": "فریم ۱ (A → B):\n• Learning: ثبت (MAC-A → Port 1).\n• Forwarding: MAC-B هنوز ناشناخته است ← Flooding به پورت‌های ۲، ۳ و ۴ (به پورت ۱ برنمی‌گردد!).\nفریم ۲ (B → A):\n• Learning: ثبت (MAC-B → Port 2).\n• Forwarding: MAC-A در جدول روی پورت ۱ موجود است ← ارسال مستقیم (Unicast) فقط به پورت ۱.",
          "takeaway": "سوئیچ همیشه از آدرس «مبدأ (Source MAC)» یاد می‌گیرد و بر اساس آدرس «مقصد (Destination MAC)» تصمیم به ارسال یا Flooding می‌گیرد!"
        },
        {
          "title": "انتخاب روش مناسب Inter-VLAN در یک سازمان بزرگ",
          "problem": "سازمانی با ۲۰ VLAN و ترافیک بالا بین سرورها و کاربران می‌خواهد ارتباط بین VLANها را بدون گلوگاه لینک واحد برقرار کند. چه نوع پورتی بین سوئیچ‌های دسترسی و مرکز باید باشد و بهترین روش Inter-VLAN چیست؟",
          "solution": "• پورت‌های بین سوئیچ‌ها: Trunk Port (با استاندارد IEEE 802.1Q برای حمل هر ۲۰ VLAN).\n• بهترین روش Inter-VLAN: استفاده از سوئیچ لایه ۳ و رابط‌های مجازی SVI به‌جای Router-on-a-Stick، زیرا در سخت‌افزار (ASIC) با سرعت سیم مسیریابی می‌کند و گلوگاه تک‌لینک روتر ندارد.",
          "takeaway": "PCها همیشه به Access Port وصل می‌شوند؛ ارتباط بین سوئیچ‌ها و Router-on-a-Stick نیازمند Trunk Port است."
        }
      ],
      "recap": [
        "اندازه مجاز فریم Ethernet II بدون تگ ۶۴ تا ۱۵۱۸ بایت و با تگ ۴ بایتی 802.1Q برابر ۱۵۲۲ بایت است.",
        "سوئیچ با Source MAC یاد می‌گیرد، با Destination MAC ارسال می‌کند و در صورت نبودن مقصد Flooding انجام می‌دهد.",
        "Access Port ویژه یک VLAN و بدون تگ است؛ Trunk Port چند VLAN را با تگ 802.1Q (به‌جز Native VLAN) منتقل می‌کند.",
        "ارتباط بین VLANها نیازمند لایه ۳ است: Legacy، Router-on-a-Stick (Trunk + Subinterface) یا سوئیچ لایه ۳ (SVI — بهترین)."
      ]
    },
    {
      "topicId": "application-layer",
      "lessonId": "net-services-deep",
      "title": "۱۵. سرویس‌های حیاتی شبکه: DHCP، DNS، Proxy، NTP/SNMP و AD/LDAP (اولویت بالا)",
      "summary": "مراحل DORA در DHCP، انواع رکوردهای DNS و Forward/Reverse Lookup، تفاوت Proxy/Reverse Proxy، پروتکل‌های NTP/SNMP و مبانی Active Directory و LDAP.",
      "readTime": "۸ دقیقه",
      "intro": "یک شبکه حتی با بهترین کابل‌کشی و روترها بدون سرویس‌های بنیادی (DHCP، DNS، NTP، SNMP و Active Directory) عملاً غیرقابل مدیریت است. سوالات این بخش هم در آزمون‌های کتبی و هم در مصاحبه‌های فنی استخدامی سهم بسیار بالایی دارند.",
      "objectives": [
        "مسلط‌شدن بر مراحل ۴گانه DORA در DHCP و انواع رکوردهای حیاتی DNS",
        "تشخیص دقیق Forward/Reverse Lookup و تفاوت Forward Proxy و Reverse Proxy",
        "شناخت پورت و کاربرد NTP، SNMP، Active Directory و LDAP"
      ],
      "diagrams": [
        "net-dhcp-dora"
      ],
      "content": "<h4>۱. سرویس <span dir=\"ltr\">DHCP</span> و فرآیند ۴ مرحله‌ای <span dir=\"ltr\">DORA</span></h4>\n<p>تخصیص خودکار آدرس IP، Subnet Mask، Default Gateway و آدرس DNS Server به کلاینت‌ها (سرور: <strong>UDP 67</strong>، کلاینت: <strong>UDP 68</strong>).</p>\n<ol>\n<li><strong><span dir=\"ltr\">Discover</span>:</strong> کلاینت با ارسال Broadcast (مقصد <code>255.255.255.255</code>) به دنبال سرور DHCP می‌گردد.</li>\n<li><strong><span dir=\"ltr\">Offer</span>:</strong> سرورهای DHCP یک آدرس IP و تنظیمات پیشنهادی برمی‌گردانند.</li>\n<li><strong><span dir=\"ltr\">Request</span>:</strong> کلاینت به‌صورت Broadcast اعلام می‌کند کدام پیشنهاد را پذیرفته است (تا بقیه سرورها پیشنهادشان را آزاد کنند).</li>\n<li><strong><span dir=\"ltr\">ACK</span> (<span dir=\"ltr\">Acknowledge</span>):</strong> سرور تخصیص را نهایی می‌کند و مدت اجاره (<strong>Lease Time</strong>) آغاز می‌شود. <em>(تمدید خودکار در ۵۰٪ و سپس ۸۷.۵٪ زمان اجاره؛ در صورت نبود سرور DHCP ← آدرس <code>169.254.x.x</code> یا APIPA!)</em></li>\n</ol>\n\n<h4>۲. سرویس <span dir=\"ltr\">DNS</span>، انواع رکوردها و <span dir=\"ltr\">Forward / Reverse Lookup</span></h4>\n<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>رکورد</th><th>وظیفه اصلی</th><th>مثال کاربرد</th></tr></thead><tbody>\n<tr><td dir=\"ltr\"><strong>A</strong></td><td>نگاشت نام دامنه به آدرس <strong>IPv4</strong></td><td><code>site.ir → 185.10.1.5</code></td></tr>\n<tr><td dir=\"ltr\"><strong>AAAA</strong></td><td>نگاشت نام دامنه به آدرس <strong>IPv6</strong></td><td>آدرس ۱۲۸ بیتی</td></tr>\n<tr><td dir=\"ltr\"><strong>CNAME</strong></td><td>نام مستعار (Alias) به نام دامنه دیگر</td><td><code>www.site.ir → site.ir</code></td></tr>\n<tr><td dir=\"ltr\"><strong>MX</strong></td><td>مشخص‌کردن سرور دریافت ایمیل (Mail Exchanger) + اولویت</td><td>مسیر ایمیل‌های سازمانی</td></tr>\n<tr><td dir=\"ltr\"><strong>PTR</strong></td><td>نگاشت معکوس <strong>IP به نام دامنه</strong></td><td><strong>Reverse Lookup</strong> (ناحیه <code>in-addr.arpa</code>)</td></tr>\n<tr><td dir=\"ltr\"><strong>NS / SOA</strong></td><td>سرور نام معتبر / اطلاعات اصلی و زمان‌بندی Zone</td><td>مدیریت زون DNS</td></tr>\n<tr><td dir=\"ltr\"><strong>TXT</strong></td><td>متن دلخواه برای اعتبارسنجی دامنه و ضداسپم</td><td>رکوردهای <strong>SPF / DKIM / DMARC</strong></td></tr>\n</tbody></table></div>\n<p><strong>Forward Lookup:</strong> تبدیل <em>نام دامنه ← آدرس IP</em> (رکوردهای A/AAAA). &nbsp;|&nbsp; <strong>Reverse Lookup:</strong> تبدیل <em>آدرس IP ← نام دامنه</em> (رکورد <strong>PTR</strong>؛ پرکاربرد در ضداسپم ایمیل و عیب‌یابی).</p>\n\n<h4>۳. تفاوت <span dir=\"ltr\">Forward Proxy</span> و <span dir=\"ltr\">Reverse Proxy</span></h4>\n<ul>\n<li><strong><span dir=\"ltr\">Forward Proxy</span>:</strong> جلوی <em>کلاینت‌ها</em> قرار می‌گیرد؛ هویت کلاینت را از سرور مقصد مخفی می‌کند، کش وب انجام می‌دهد و دسترسی کاربران به سایت‌ها را فیلتر می‌کند (مانند Squid).</li>\n<li><strong><span dir=\"ltr\">Reverse Proxy</span>:</strong> جلوی <em>سرورهای وب</em> قرار می‌گیرد؛ هویت و IP واقعی سرورها را از کلاینت مخفی می‌کند و برای <strong>توازن بار (Load Balancing)</strong>، <strong>TLS Termination</strong>، کش و محافظت در برابر DDoS/WAF استفاده می‌شود (مانند Nginx، HAProxy، Cloudflare).</li>\n</ul>\n\n<h4>۴. <span dir=\"ltr\">NTP</span>، <span dir=\"ltr\">SNMP</span>، <span dir=\"ltr\">Active Directory</span> و <span dir=\"ltr\">LDAP</span></h4>\n<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>سرویس / پروتکل</th><th>پورت پیش‌فرض</th><th>مفاهیم کلیدی آزمون</th></tr></thead><tbody>\n<tr><td dir=\"ltr\"><strong>NTP</strong></td><td dir=\"ltr\">UDP 123</td><td>همگام‌سازی ساعت تمام سرورها و تجهیزات شبکه (حیاتی برای <strong>لاگ‌های SIEM و Kerberos</strong>!)؛ سطح دقت: <strong>Stratum 0</strong> (ساعت اتمی) تا ۱۵ (۱۶=ناهمگام)</td></tr>\n<tr><td dir=\"ltr\"><strong>SNMP</strong></td><td dir=\"ltr\">UDP 161 / 162 (Trap)</td><td>پایش و مدیریت تجهیزات (Manager ↔ Agent)؛ اطلاعات در <strong>MIB / OID</strong>؛ نسخه <strong>SNMPv3</strong> دارای احراز هویت و رمزنگاری است</td></tr>\n<tr><td dir=\"ltr\"><strong>Active Directory (AD)</strong></td><td dir=\"ltr\">Kerberos 88, DNS 53, LDAP 389</td><td>سرویس دایرکتوری مایکروسافت؛ اجزا: <strong>Domain Controller (DC)</strong>، <strong>OU</strong> (واحد سازمانی)، <strong>GPO</strong> (اعمال سیاست متمرکز)، <strong>Domain / Tree / Forest</strong></td></tr>\n<tr><td dir=\"ltr\"><strong>LDAP / LDAPS</strong></td><td dir=\"ltr\">TCP/UDP 389 / 636</td><td>پروتکل استاندارد پرس‌وجو و احراز هویت از سرویس دایرکتوری (متن ساده در ۳۸۹؛ رمزنگاری با TLS در ۶۳۶)؛ ساختار درختی <code>CN, OU, DC</code></td></tr>\n</tbody></table></div>",
      "examples": [
        {
          "title": "تشخیص رکورد DNS و نوع Lookup در یک سازمان",
          "problem": "مدیر شبکه می‌خواهد: (۱) ایمیل‌های @company.ir را به mail.company.ir هدایت کند، (۲) چک کند آیا سرور ارسال‌کننده ایمیل با IP برابر 185.10.20.30 واقعاً نام معتبر دارد یا نه، (۳) آدرس blog.company.ir را به سرور اصلی اشاره دهد. کدام رکوردها لازم است؟",
          "solution": "(۱) رکورد MX با اولویت مناسب (همراه با رکورد A برای mail.company.ir).\n(۲) Reverse Lookup با رکورد PTR در ناحیه معکوس 20.10.185.in-addr.arpa (معکوس اکتت‌ها!).\n(۳) رکورد CNAME (نام مستعار) از blog.company.ir به دامنه هدف.",
          "takeaway": "در Reverse Lookup ترتیب اکتت‌های IPv4 معکوس نوشته می‌شود و همیشه از رکورد PTR استفاده می‌شود."
        },
        {
          "title": "تأثیر قطع شدن NTP روی امنیت و احراز هویت شبکه",
          "problem": "اگر ساعت یکی از کلاینت‌های عضو Active Directory به اندازه ۱۰ دقیقه از Domain Controller عقب بماند، چه مشکلی رخ می‌دهد و کدام سرویس پورت UDP 123 باید بررسی شود؟",
          "solution": "پروتکل احراز هویت Kerberos (پورت 88) نسبت به اختلاف زمان حساس است (تحمل پیش‌فرض: حداکثر ۵ دقیقه). بنابراین لاگین کاربر با خطای Clock Skew ناموفق می‌شود و همچنین ترتیب زمانی لاگ‌ها در SIEM به‌هم می‌ریزد. باید سرویس NTP (پورت UDP 123) را بررسی و همگام‌سازی کرد.",
          "takeaway": "همگام‌سازی ساعت با NTP هم شرط عملکرد Kerberos در Active Directory و هم شرط صحت هم‌بستگی لاگ‌ها در SIEM است."
        }
      ],
      "recap": [
        "مراحل DHCP به ترتیب DORA (Discover → Offer → Request → ACK) روی پورت‌های UDP 68/67 است.",
        "Forward Lookup از نام به IP (رکورد A/AAAA) و Reverse Lookup از IP به نام (رکورد PTR) تبدیل انجام می‌دهد.",
        "Forward Proxy پشت کلاینت (فیلترینگ/مخفی‌سازی کاربر) و Reverse Proxy جلوی سرور (Load Balancing/TLS/WAF) می‌ایستد.",
        "پورت‌های کلیدی: NTP=UDP 123 | SNMP=UDP 161 و Trap=162 | LDAP=389 و LDAPS=636 | Kerberos در AD=88."
      ]
    },
    {
      "topicId": "network-security-attacks",
      "lessonId": "net-security-deep",
      "title": "۱۶. امنیت شبکه تکمیلی: ACL، حملات DoS/ARP/DNS/MITM و WPA2/WPA3 (اولویت متوسط)",
      "summary": "قوانین ACL و Wildcard Mask، تفاوت DoS/DDoS، سازوکار و دفاع در برابر ARP/DNS Spoofing و MITM، مقایسه WPA2 و WPA3 و اصول تقسیم‌بندی شبکه.",
      "readTime": "۷ دقیقه",
      "intro": "در بخش امنیت عملی شبکه، دانستن اینکه یک حمله چگونه رخ می‌دهد (مثل ARP Spoofing و MITM) و دقیقاً با کدام کنترل فنی مهار می‌شود (ACL، DAI، DNSSEC، WPA3 و Segmentation) امتیاز مستقیم آزمون استخدامی و مصاحبه تخصصی را تضمین می‌کند.",
      "objectives": [
        "درک قواعد طلایی ACL (Standard/Extended، Wildcard Mask، Implicit Deny Any و محل استقرار)",
        "تشخیص دقیق حملات DoS/DDoS، ARP/DNS Spoofing و MITM همراه با راهکار دفاعی هرکدام",
        "مقایسه فنی WPA2 و WPA3 و اصول تقسیم‌بندی امن شبکه (Segmentation)"
      ],
      "diagrams": [
        "net-arp-mitm"
      ],
      "content": "<h4>۱. فهرست کنترل دسترسی (<span dir=\"ltr\">ACL</span>) روی روتر</h4>\n<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>نوع ACL</th><th>شماره (سیسکو)</th><th>معیار فیلترینگ</th><th>محل استقرار بهینه</th></tr></thead><tbody>\n<tr><td><strong>استاندارد (<span dir=\"ltr\">Standard</span>)</strong></td><td>۱–۹۹ (و ۱۳۰۰–۱۹۹۹)</td><td>فقط <strong>آدرس IP مبدأ</strong></td><td><strong>نزدیک‌ترین</strong> اینترفیس به <strong>مقصد</strong></td></tr>\n<tr><td><strong>توسعه‌یافته (<span dir=\"ltr\">Extended</span>)</strong></td><td>۱۰۰–۱۹۹ (و ۲۰۰۰–۲۶۹۹)</td><td>IP مبدأ + IP مقصد + پروتکل (TCP/UDP/ICMP) + <strong>شماره پورت</strong></td><td><strong>نزدیک‌ترین</strong> اینترفیس به <strong>مبدأ</strong> (جلوگیری از ترافیک اضافه!)</td></tr>\n</tbody></table></div>\n<ul>\n<li><strong>۳ قانون طلایی اجرای ACL:</strong> (۱) بررسی ترتیبی از بالا به پایین (<strong>Top-Down</strong>)؛ (۲) توقف در <strong>اولین تطابق (First Match)</strong>؛ (۳) وجود قانون پنهان <strong><code>Implicit Deny Any</code></strong> در انتهای هر ACL (پس اگر هیچ <code>permit</code> نباشد کل ترافیک قطع می‌شود!).</li>\n<li><strong>ماسک جایگزین (<span dir=\"ltr\">Wildcard Mask</span>):</strong> معکوس بیتی Subnet Mask = <code>255.255.255.255 − Subnet Mask</code>. (بیت <code>0</code> یعنی «حتماً مطابقت کند»، بیت <code>1</code> یعنی «مهم نیست»!)</li>\n</ul>\n\n<h4>۲. حملات پرتکرار شبکه و راهکارهای دفاعی</h4>\n<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>حمله</th><th>نحوه عملکرد</th><th>راهکار دفاعی کلیدی</th></tr></thead><tbody>\n<tr><td><strong>DoS / DDoS</strong></td><td>از کار انداختن سرویس با سیل ترافیک؛ در <strong>DDoS</strong> از شبکه آلوده <strong>Botnet</strong> استفاده می‌شود (حجمی، پروتکلی مثل SYN Flood، لایه کاربرد HTTP Flood)</td><td>Rate Limiting، SYN Cookies، CDN/WAF، Anycast، تمیزسازی ترافیک (Scrubbing)</td></tr>\n<tr><td><strong>ARP Spoofing</strong></td><td>ارسال پاسخ ARP جعلی در LAN برای جایگزینی MAC مهاجم به‌جای Gateway</td><td><strong>DAI (Dynamic ARP Inspection)</strong> روی سوئیچ + DHCP Snooping + Static ARP</td></tr>\n<tr><td><strong>DNS Spoofing / Poisoning</strong></td><td>تزریق رکورد IP جعلی در کش DNS برای هدایت کاربر به سایت فیشینگ</td><td><strong>DNSSEC</strong> (امضای دیجیتال پاسخ‌های DNS) + DoH/DoT + محدودیت Recursive Query</td></tr>\n<tr><td><strong>MITM (مرد میانی)</strong></td><td>قرار گرفتن مهاجم بین دو طرف برای شنود یا تغییر داده‌ها (اغلب پس از ARP/DNS Spoofing)</td><td>رمزنگاری سرتاسری <strong>TLS/HTTPS</strong> + <strong>HSTS</strong> + SSH + VPN/IPSec</td></tr>\n</tbody></table></div>\n\n<h4>۳. مقایسه امنیتی <span dir=\"ltr\">WPA2</span> و <span dir=\"ltr\">WPA3</span></h4>\n<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>ویژگی</th><th><span dir=\"ltr\">WPA2</span></th><th><span dir=\"ltr\">WPA3</span></th></tr></thead><tbody>\n<tr><td>احراز هویت (Personal)</td><td><strong>PSK</strong> (آسیب‌پذیر به حمله دیکشنری آفلاین!)</td><td><strong>SAE / Dragonfly</strong> (مقاوم در برابر حمله دیکشنری آفلاین + Forward Secrecy)</td></tr>\n<tr><td>رمزنگاری داده</td><td>AES-CCMP (۱۲۸ بیت)</td><td>AES-CCMP و <strong>GCMP-256</strong> در نسخه Enterprise (۱۹۲ بیت)</td></tr>\n<tr><td>محافظت فریم‌های مدیریت (PMF)</td><td>اختیاری</td><td><strong>اجباری</strong> (ضد حمله Deauthentication!)</td></tr>\n<tr><td>وای‌فای عمومی (بدون رمز)</td><td>کاملاً متن ساده</td><td><strong>OWE (Enhanced Open)</strong> با رمزنگاری خودکار</td></tr>\n</tbody></table></div>\n\n<h4>۴. اصول امنیت و تقسیم‌بندی شبکه (<span dir=\"ltr\">Segmentation</span>)</h4>\n<ul>\n<li><strong>دفاع در عمق (<span dir=\"ltr\">Defense in Depth</span>):</strong> لایه‌های مستقل امنیتی (فایروال + IPS + ACL + MFA + بکاپ).</li>\n<li><strong>حداقل دسترسی (<span dir=\"ltr\">Least Privilege</span>):</strong> اعطای فقط مجوزهای ضروری برای انجام وظیفه.</li>\n<li><strong>اعتماد صفر (<span dir=\"ltr\">Zero Trust</span>):</strong> «هرگز اعتماد نکن، همیشه احراز هویت کن» حتی درون شبکه داخلی!</li>\n<li><strong>تقسیم‌بندی شبکه (<span dir=\"ltr\">Segmentation / Micro-segmentation</span>):</strong> جداسازی شبکه کاربران، سرورها، DMZ، دوربین‌ها/IoT و شبکه مدیریت با VLAN و فایروال تا مهاجم پس از نفوذ به یک دستگاه نتواند در شبکه <em>حرکت عرضی (Lateral Movement)</em> کند.</li>\n</ul>",
      "examples": [
        {
          "title": "محاسبه Wildcard Mask و ترتیب صحیح دستورات ACL",
          "problem": "می‌خواهیم یک Extended ACL بنویسیم که فقط دسترسی کاربر 192.168.10.5 را به پورت 80 سرور وب 10.0.0.10 مسدود کند و بقیه ترافیک آزاد باشد. Wildcard Mask هر شبکه مثل /24 و ترتیب دستورات چیست؟",
          "solution": "• Wildcard برای یک تک‌میزبان (/32): 0.0.0.0 (یا کلیدواژه host).\n• Wildcard برای شبکه /24 (ماسک 255.255.255.0): 255.255.255.255 − 255.255.255.0 = 0.0.0.255.\n• ترتیب صحیح (First Match + جلوگیری از Implicit Deny Any):\n  1) deny tcp host 192.168.10.5 host 10.0.0.10 eq 80\n  2) permit ip any any\n• محل استقرار: نزدیک‌ترین اینترفیس به 192.168.10.5 (مبدأ) به‌صورت inbound.",
          "takeaway": "اگر خط permit ip any any را در انتها نگذارید، Implicit Deny Any کل ترافیک شبکه را قطع خواهد کرد!"
        },
        {
          "title": "تمایز حمله DoS/DDoS و انتخاب راهکار ضد ARP Spoofing",
          "problem": "در یک شرکت، کاربران با وجود سالم‌بودن روتر، هنگام بازکردن یک سایت بانکی به صفحه جعلی هدایت می‌شوند و بررسی جدول arp -a نشان می‌دهد MAC درگاه با MAC یک لپ‌تاپ ناشناس یکی است. نام حمله و کنترل پیشگیرانه چیست؟",
          "solution": "• نام حمله: ARP Spoofing / ARP Poisoning (منجر به حمله مرد میانی MITM).\n• کنترل پیشگیرانه در لایه ۲: فعال‌سازی Dynamic ARP Inspection (DAI) روی سوئیچ‌های مدیریتی (همراه با DHCP Snooping تا پورت‌های غیرقابل‌اعتماد نتوانند پاسخ ARP جعلی بفرستند).\n• کنترل مکمل لایه بالا: استفاده از HTTPS/TLS با اعتبارسنجی گواهینامه تا حتی در صورت شنود، داده قابل خواندن یا جعل نباشد.",
          "takeaway": "ARP فاقد احراز هویت است؛ فقط DAI روی سوئیچ و رمزنگاری TLS جلوی آسیب واقعی آن را می‌گیرند."
        }
      ],
      "recap": [
        "Standard ACL نزدیک مقصد (فقط IP مبدأ) و Extended ACL نزدیک مبدأ (IP مبدأ/مقصد + پروتکل/پورت) قرار می‌گیرد.",
        "ACL همیشه از بالا به پایین اجرا می‌شود، در اولین تطابق متوقف می‌شود و در انتها Implicit Deny Any دارد.",
        "WPA3 با پروتکل SAE جایگزین PSK شد تا حمله دیکشنری آفلاین را مهار کند و PMF را اجباری کرد.",
        "تقسیم‌بندی شبکه (VLAN + DMZ + Firewall) مهم‌ترین راهکار جلوگیری از حرکت عرضی مهاجم (Lateral Movement) است."
      ]
    },
    {
      "topicId": "network-ip-subnetting",
      "lessonId": "net-calculations-workshop",
      "title": "۱۷. کارگاه جامع محاسبات شبکه: Subnet Mask، CIDR، VLSM و تشخیص IP معتبر (اولویت بالا)",
      "summary": "روش گام‌به‌گام محاسبه Subnet Mask، Network ID، Broadcast، تعداد میزبان، CIDR/Supernetting، VLSM و تله‌های تشخیص IP معتبر و نامعتبر.",
      "readTime": "۱۰ دقیقه",
      "intro": "تقریباً در هیچ آزمون استخدامی کامپیوتری نمی‌توان بدون تسلط بر محاسبات IPv4 درصد عالی گرفت. این فصل مثل یک کارگاه عملی گام‌به‌گام طراحی شده است تا تمام محاسبات Subnetting، VLSM و تشخیص IPهای نامعتبر را در کمتر از ۳۰ ثانیه و بدون اشتباه انجام دهید.",
      "objectives": [
        "تبدیل سریع CIDR ↔ Subnet Mask و محاسبه دقیق Network ID، Broadcast و اولین/آخرین IP معتبر",
        "انجام کامل تخصیص VLSM با قاعده مرتب‌سازی از بزرگ‌ترین نیاز به کوچک‌ترین",
        "تشخیص فوری آدرس‌های IP نامعتبر و آدرس‌های رزروشده/خاص در تست‌های تله‌دار"
      ],
      "diagrams": [
        "net-vlsm-pie"
      ],
      "content": "<h4>۱. جعبه ابزار سریع محاسبه <span dir=\"ltr\">Subnet Mask</span> و <span dir=\"ltr\">CIDR</span></h4>\n<p>یک آدرس IPv4 دقیقاً <strong>۳۲ بیت</strong> (۴ اکتت ۸ بیتی) دارد. عدد پس از اسلش (Prefix مثل <code>/26</code>) نشان‌دهنده تعداد بیت‌های <strong>۱ متوالی</strong> از سمت چپ در Subnet Mask است.</p>\n<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>مقدار اکتت ماسک</th><th>بیت‌های ۱ در اکتت</th><th>ارزش مکانی (Magic Number / Block Size)</th><th>CIDR در اکتت ۴ام</th></tr></thead><tbody>\n<tr><td dir=\"ltr\">128</td><td dir=\"ltr\">10000000</td><td><strong>128</strong></td><td dir=\"ltr\">/25 (126 host)</td></tr>\n<tr><td dir=\"ltr\">192</td><td dir=\"ltr\">11000000</td><td><strong>64</strong></td><td dir=\"ltr\">/26 (62 host)</td></tr>\n<tr><td dir=\"ltr\">224</td><td dir=\"ltr\">11100000</td><td><strong>32</strong></td><td dir=\"ltr\">/27 (30 host)</td></tr>\n<tr><td dir=\"ltr\">240</td><td dir=\"ltr\">11110000</td><td><strong>16</strong></td><td dir=\"ltr\">/28 (14 host)</td></tr>\n<tr><td dir=\"ltr\">248</td><td dir=\"ltr\">11111000</td><td><strong>8</strong></td><td dir=\"ltr\">/29 (6 host)</td></tr>\n<tr><td dir=\"ltr\">252</td><td dir=\"ltr\">11111100</td><td><strong>4</strong></td><td dir=\"ltr\">/30 (2 host — P2P)</td></tr>\n<tr><td dir=\"ltr\">254</td><td dir=\"ltr\">11111110</td><td><strong>2</strong></td><td dir=\"ltr\">/31 (RFC 3021 P2P)</td></tr>\n<tr><td dir=\"ltr\">255</td><td dir=\"ltr\">11111111</td><td><strong>1</strong></td><td dir=\"ltr\">/32 (Host Route)</td></tr>\n</tbody></table></div>\n\n<h4>۲. الگوریتم ۳۰ ثانیه‌ای یافتن <span dir=\"ltr\">Network ID</span>، <span dir=\"ltr\">Broadcast</span> و <span dir=\"ltr\">Host Range</span></h4>\n<ol>\n<li><strong>تعداد بیت میزبان:</strong> <code dir=\"ltr\">h = 32 − Prefix</code></li>\n<li><strong>تعداد میزبان‌های قابل استفاده:</strong> <strong dir=\"ltr\">2<sup>h</sup> − 2</strong> (یکی Network ID، یکی Broadcast Address).</li>\n<li><strong>یافتن «اکتت جالب» (جایی که ماسک نه 255 است نه 0) و <span dir=\"ltr\">Block Size = 256 − octet_mask</span>.</strong></li>\n<li><strong>Network ID:</strong> بزرگ‌ترین مضرب <code>Block Size</code> که کمتر یا مساوی مقدار آن اکتت در IP باشد! (اکتت‌های سمت راست = <code>0</code>).</li>\n<li><strong>Broadcast Address:</strong> Network ID بعدی منهای ۱ (اکتت‌های سمت راست = <code>255</code>).</li>\n<li><strong>محدوده میزبان‌های معتبر:</strong> از <code>Network ID + 1</code> تا <code>Broadcast − 1</code>.</li>\n</ol>\n\n<h4>۳. <span dir=\"ltr\">VLSM</span> (<span dir=\"ltr\">Variable Length Subnet Mask</span>) و <span dir=\"ltr\">Supernetting</span></h4>\n<ul>\n<li><strong>قاعده طلایی VLSM:</strong> همیشه زیرشبکه‌ها را از <strong>بیشترین تعداد میزبان به کمترین</strong> مرتب کنید! سپس برای هر واحد کوچک‌ترین <code>h</code> را بیابید که <code>2<sup>h</sup> − 2 ≥ نیاز</code> باشد و بلوک‌ها را به‌صورت پیوسته و بدون هم‌پوشانی اختصاص دهید.</li>\n<li><strong>تجمیع مسیر (<span dir=\"ltr\">CIDR Summarization</span>):</strong> نوشتن شبکه‌ها در باینری، پیداکردن <em>بیت‌های مشترک از سمت چپ</em> = پیشوند جدید (<code>/new</code>) و صفرکردن بقیه بیت‌ها.</li>\n</ul>\n\n<h4>۴. چک‌لیست تشخیص IP معتبر و نامعتبر (تله‌های محبوب طراحان!)</h4>\n<div class=\"table-wrap\"><table class=\"study-table\"><thead><tr><th>آدرس نمونه</th><th>وضعیت برای میزبان (Host)</th><th>دلیل علمی</th></tr></thead><tbody>\n<tr><td dir=\"ltr\"><code>192.168.1.256</code></td><td>❌ نامعتبر</td><td>مقدار هر اکتت باید بین <strong>0 تا 255</strong> باشد</td></tr>\n<tr><td dir=\"ltr\"><code>10.0.5</code></td><td>❌ نامعتبر</td><td>باید دقیقاً ۴ اکتت داشته باشد</td></tr>\n<tr><td dir=\"ltr\"><code>192.168.1.0/24</code></td><td>❌ نامعتبر برای Host</td><td>این <strong>Network ID</strong> است (قابل تخصیص به کارت شبکه نیست)</td></tr>\n<tr><td dir=\"ltr\"><code>192.168.1.63/26</code></td><td>❌ نامعتبر برای Host</td><td>این <strong>Broadcast Address</strong> زیرشبکه <code>.0/26</code> است!</td></tr>\n<tr><td dir=\"ltr\"><code>127.0.0.1</code></td><td>⚠️ رزروشده (Loopback)</td><td>محدوده <code>127.0.0.0/8</code> برای تست کارت شبکه محلی است</td></tr>\n<tr><td dir=\"ltr\"><code>169.254.12.5</code></td><td>⚠️ رزروشده (APIPA)</td><td>وقتی کلاینت DHCP پیدا نکند، خودکار می‌گیرد</td></tr>\n<tr><td dir=\"ltr\"><code>224.0.0.9</code> / <code>240.0.0.1</code></td><td>❌ نامعتبر برای Host</td><td>کلاس D (Multicast) و کلاس E (آزمایشی) قابل تخصیص به Host نیستند</td></tr>\n<tr><td dir=\"ltr\"><code>172.16.1.0/16</code></td><td>✅ <strong>معتبر برای Host!</strong></td><td>تله کلاسیک! با ماسک <code>/16</code>، آدرس <code>172.16.1.0</code> نه Network (<code>.0.0</code>) است و نه Broadcast (<code>.255.255</code>)!</td></tr>\n</tbody></table></div>",
      "examples": [
        {
          "title": "محاسبه کامل زیرشبکه برای 172.20.135.200/20",
          "problem": "برای آدرس 172.20.135.200/20 مقدار Subnet Mask، Network ID، Broadcast Address، محدوده میزبان معتبر و تعداد Hostهای قابل استفاده را پیدا کنید.",
          "solution": "گام ۱: /20 = 255.255.240.0 (۲ اکتت کامل + ۴ بیت از اکتت سوم: 128+64+32+16 = 240).\nگام ۲: Block Size در اکتت سوم = 256 − 240 = 16.\nگام ۳: مضرب‌های ۱۶ نزدیک به 135: 128 (8×16) ≤ 135 < 144 (9×16).\n• Network ID = 172.20.128.0\n• Broadcast = 172.20.143.255\n• اولین Host معتبر = 172.20.128.1\n• آخرین Host معتبر = 172.20.143.254\n• تعداد Host معتبر = 2^(32−20) − 2 = 2^12 − 2 = 4096 − 2 = 4094 میزبان.",
          "takeaway": "هرجا Prefix بین /17 تا /24 بود، تمام محاسبات روی اکتت سوم انجام می‌شود و اکتت چهارم از 0 تا 255 کامل پر می‌شود!"
        },
        {
          "title": "طراحی کامل VLSM روی 192.168.10.0/24",
          "problem": "شبکه 192.168.10.0/24 را بین واحدهای A (100 میزبان)، B (50 میزبان)، C (25 میزبان)، D (10 میزبان) و یک لینک P2P (2 میزبان) تقسیم کنید.",
          "solution": "مرتب‌سازی از بزرگ به کوچک:\n• A (100): نیاز به h=7 (2^7−2=126 ≥ 100) → /25 | 192.168.10.0/25 (.0 تا .127)\n• B (50): نیاز به h=6 (2^6−2=62 ≥ 50) → /26 | 192.168.10.128/26 (.128 تا .191)\n• C (25): نیاز به h=5 (2^5−2=30 ≥ 25) → /27 | 192.168.10.192/27 (.192 تا .223)\n• D (10): نیاز به h=4 (2^4−2=14 ≥ 10) → /28 | 192.168.10.224/28 (.224 تا .239)\n• P2P (2): نیاز به h=2 (2^2−2=2 ≥ 2) → /30 | 192.168.10.240/30 (.240 تا .243)\nباقی‌مانده آزاد: .244 تا .255 (۱۲ آدرس).",
          "takeaway": "هرگز VLSM را از کوچک به بزرگ شروع نکنید؛ مثلاً اگر واحد D را در .0/28 بگذارید، دیگر نمی‌توانید واحد A (/25) را تراز (align) کنید!"
        }
      ],
      "recap": [
        "Block Size = 256 − octet_mask و تعداد میزبان‌های معتبر = 2^(32−Prefix) − 2 است.",
        "همیشه در VLSM واحدها را از بزرگ‌ترین تعداد میزبان به کوچک‌ترین مرتب کنید تا تداخل و هدررفت نداشته باشید.",
        "در تشخیص IP معتبر برای میزبان مراقب تله‌های Network ID، Broadcast، Loopback (127.x)، APIPA (169.254.x) و کلاس D/E باشید.",
        "آدرس‌هایی مثل 172.16.1.0/16 که در میانه یک بلوک بزرگ‌اند و به صفر ختم می‌شوند کاملاً معتبرند!"
      ]
    }
  ],
  "questions": [
    {
      "id": 1,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 1,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "مجموعه قوانینی است که برای سرویس دهی در شبکه برقرار می شود؟",
      "options": [
        "client",
        "server",
        "protocol",
        "communication"
      ],
      "answer": 2,
      "explanation": "پروتکل (Protocol) مجموعه قوانین، قالب‌ها و استانداردهایی است که نحوه برقراری ارتباط، ارسال، دریافت و تفسیر داده‌ها میان تجهیزات شبکه را تعیین می‌کند."
    },
    {
      "id": 2,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 2,
      "page": 1,
      "topic": "physical-datalink",
      "question": "حداقل سرعت در شبکه های LAN چقدر است؟",
      "options": [
        "10 Mbps",
        "400 Kbps",
        "40 Kbps",
        "100 Mbps"
      ],
      "answer": 0,
      "explanation": "در استاندارد کلاسیک اترنت (مانند 10Base-T و 10Base2)، حداقل سرعت رایج شبکه‌های محلی (LAN) برابر با 10 مگابیت بر ثانیه است."
    },
    {
      "id": 3,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 3,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "کدام یک از مشخصات شبکه (peer to peer) نیست؟",
      "options": [
        "به این شبکه ptp گفته می شود",
        "هر کامپیوتر هم سرویس می دهد و هم سرویس می گیرد",
        "مدیر شبکه منابع را به اشتراک می گذارد",
        "هر کاربر منابع اشتراکی خودش را می تواند از حالت اشتراک خارج کند"
      ],
      "answer": 2,
      "explanation": "در شبکه‌های همتا به همتا (Peer-to-Peer) مدیریت متمرکز و مدیر شبکه مرکزی وجود ندارد؛ بلکه هر کاربر مستقیماً منابع سیستم خود را مدیریت و به اشتراک می‌گذارد."
    },
    {
      "id": 4,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 4,
      "page": 1,
      "topic": "application-layer",
      "question": "کدام سیستم عامل برای نصب روی سرویس دهنده است؟",
      "options": [
        "DOS",
        "Win 3x",
        "Win 9x",
        "Win 2003 Server"
      ],
      "answer": 3,
      "explanation": "سیستم‌عامل Windows Server 2003 مخصوص نصب روی سرورها (سرویس‌دهندگان) و ارائه سرویس‌هایی مانند Active Directory، DNS و DHCP طراحی شده است؛ سایر گزینه‌ها سیستم‌عامل‌های دسکتاپ/قدیمی هستند."
    },
    {
      "id": 5,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 5,
      "page": 1,
      "topic": "defense-firewall-ids",
      "question": "در مورد backup utilities کدام درست است؟",
      "options": [
        "تهیه نسخه پشتیبان از اطلاعات است",
        "باعث کاهش ریسک در استفاده از نرم افزار می شود",
        "کاربران با تجربه آن را بسیار مهم و اساسی میدانند",
        "هر سه مورد"
      ],
      "answer": 3,
      "explanation": "ابزارهای پشتیبان‌گیری (Backup Utilities) با تهیه نسخه پشتیبان از داده‌ها و تنظیمات، ریسک از دست رفتن اطلاعات را کاهش می‌دهند و یکی از ارکان اصلی مدیریت و دسترس‌پذیری در شبکه‌ها به شمار می‌آیند."
    },
    {
      "id": 6,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 6,
      "page": 1,
      "topic": "physical-datalink",
      "question": "در شبکه ........ نقطه مرکزی .......... گفته می شود؟",
      "options": [
        "خطی-هاب",
        "ستاره ای-rack",
        "ستاره ای-هاب",
        "خطی-rack"
      ],
      "answer": 2,
      "explanation": "در توپولوژی ستاره‌ای (Star Topology) تمامی ایستگاه‌ها از طریق کابل مجزا به یک دستگاه مرکزی مانند هاب (Hub) یا سوئیچ (Switch) متصل می‌شوند."
    },
    {
      "id": 7,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 7,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "در شبکه کامپیوتری اگر ارسال به سمت همه سیستم ها باشد.........گفته می شود؟",
      "options": [
        "broadcast",
        "multicast",
        "unicast",
        "TokenRing"
      ],
      "answer": 0,
      "explanation": "ارسال پیام به صورت یک‌به‌همه (برای تمام گره‌های داخل شبکه) Broadcast نام دارد؛ Unicast یک‌به‌یک و Multicast یک‌به‌گروه است."
    },
    {
      "id": 8,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 8,
      "page": 1,
      "topic": "routing",
      "question": "کدام مورد درباره Router غلط است؟",
      "options": [
        "جهت کاهش ترافیک در شبکه استفاده میشود",
        "دارای نرم افزار مسیریاب است",
        "انتخاب مسیر بهینه را برعهده دارد",
        "عملیات filtering و firewall را انجام می دهد"
      ],
      "answer": 0,
      "explanation": "بر اساس کلید فایل PDF گزینه ۱ انتخاب شده است؛ با این حال از نظر فنی روترها با جداسازی دامنه‌های Broadcast باعث کاهش ترافیک انتشار همگانی می‌شوند و وظیفه اصلی آن‌ها مسیریابی و انتخاب مسیر بهینه است.",
      "note": "کلید PDF گزینه ۱ را علامت زده است؛ در عمل روتر با تقسیم Broadcast Domain به کاهش ترافیک Broadcast کمک می‌کند، اما در منابع قدیمی Network+ ممکن است کاهش ترافیک به سوئیچ/بریج نسبت داده شده باشد."
    },
    {
      "id": 9,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 9,
      "page": 1,
      "topic": "physical-datalink",
      "question": "کدام یک از مشخصات کابل کواکسیال ضخیم نیست؟",
      "options": [
        "سنگین وزن است و قابل انعطاف است",
        "در فواصل طولانی استفاده می شود",
        "گران قیمت است",
        "دارای سه نوع در خانواده RG58 است"
      ],
      "answer": 3,
      "explanation": "خانواده RG-58 مربوط به کابل کواکسیال نازک (Thinnet / 10Base2) است، در حالی که کابل کواکسیال ضخیم (Thicknet / 10Base5) از نوع RG-8 است.",
      "note": "گزینه ۱ در PDF نوشته «قابل انعطاف است» در حالی که کابل کواکسیال ضخیم در عمل انعطاف‌پذیری کمی دارد؛ کلید مشخص‌شده PDF گزینه ۴ است."
    },
    {
      "id": 10,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 10,
      "page": 1,
      "topic": "physical-datalink",
      "question": "کابل فیبر نوری از جنس ........ ساخته می شود؟",
      "options": [
        "پلاستیک فشرده یا سیلیس",
        "مس یا آهن",
        "مس یا آلومینیوم",
        "سیلیس یا ژرمانیوم"
      ],
      "answer": 0,
      "explanation": "هسته کابل فیبر نوری برای هدایت پالس‌های نوری معمولاً از شیشه خالص (سیلیس/سیلیکا) یا پلاستیک شفاف فشرده (در فیبرهای پلاستیکی ارزان‌تر) ساخته می‌شود."
    },
    {
      "id": 11,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 12,
      "page": 1,
      "topic": "application-layer",
      "question": "کدام مجوز به کاربر اجازه می دهد مدیریت کامل چاپگر را بر عهده بگیرد؟",
      "options": [
        "manage document",
        "manage printers",
        "print",
        "sharing"
      ],
      "answer": 1,
      "explanation": "مجوز Manage Printers در ویندوز سرور کامل‌ترین سطح دسترسی به چاپگر است و اجازه تغییر تنظیمات، اشتراک‌گذاری، کنترل صف و حذف چاپگر را می‌دهد."
    },
    {
      "id": 12,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 13,
      "page": 2,
      "topic": "application-layer",
      "question": "در صورت راه اندازی ............. یک نفر بقیه کاربران شبکه و منابع شبکه را مدیریت می کند؟",
      "options": [
        "domain",
        "workgroup",
        "policy",
        "هر سه مورد"
      ],
      "answer": 0,
      "explanation": "در معماری Domain مدیریت کاربران، رایانه‌ها، مجوزها و منابع شبکه به صورت متمرکز توسط مدیر شبکه و از طریق Domain Controller انجام می‌شود."
    },
    {
      "id": 13,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 14,
      "page": 2,
      "topic": "application-layer",
      "question": "برای راه اندازی ................کامپوننتی بنام ............. را باید روی یک سرور نصب کرد؟",
      "options": [
        "domain-workgroup",
        "workgroup-policy",
        "domain-active directory",
        "workgroup-active directory"
      ],
      "answer": 2,
      "explanation": "برای ایجاد یک Domain در شبکه‌های ویندوزی، سرویس/کامپوننت Active Directory باید روی یک ویندوز سرور نصب و پیکربندی شود."
    },
    {
      "id": 14,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 15,
      "page": 2,
      "topic": "application-layer",
      "question": "بعد از نصب active directory روی یک سرور آن سرور به ...................تبدیل می شود؟",
      "options": [
        "IP",
        "policy",
        "workgroup",
        "domain controller"
      ],
      "answer": 3,
      "explanation": "پس از نصب و ارتقای (Promote) یک سرور با سرویس Active Directory، آن سرور به کنترل‌کننده دامنه (Domain Controller یا DC) تبدیل می‌شود که وظیفه احراز هویت و مدیریت دایرکتوری را بر عهده دارد."
    },
    {
      "id": 15,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 16,
      "page": 2,
      "topic": "application-layer",
      "question": "هر forest در active directory از یک مجموعه بنام ................. تشکیل شده است؟",
      "options": [
        "child domain",
        "root domain",
        "forect domain",
        "Tree domain"
      ],
      "answer": 3,
      "explanation": "در ساختار منطقی Active Directory، یک Forest (جنگل) شامل یک یا چند Tree (درخت) دامنه است که در یک Schema و Global Catalog مشترک هستند.",
      "note": "در گزینه ۳ فایل اصلی غلط املایی «forect domain» وجود دارد."
    },
    {
      "id": 16,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 17,
      "page": 2,
      "topic": "application-layer",
      "question": "ابزار...............برای مدیریت کاربرها استفاده می شود؟",
      "options": [
        "active directory sites and service",
        "active directory user and computer",
        "active directory domain and Trusts",
        "active administrative"
      ],
      "answer": 1,
      "explanation": "کنسول Active Directory Users and Computers (ADUC) ابزار اصلی مدیران شبکه برای ساخت، ویرایش و مدیریت حساب‌های کاربری، گروه‌ها، رایانه‌ها و OUها در دامنه است."
    },
    {
      "id": 17,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 18,
      "page": 2,
      "topic": "osi-tcpip",
      "question": "سیستمی که در شبکه سرویس می دهد..........نام دارد؟",
      "options": [
        "client",
        "server",
        "LAN",
        "router"
      ],
      "answer": 1,
      "explanation": "سرور (Server) یا سرویس‌دهنده سیستمی است که منابع، فایل‌ها یا خدمات مختلف را به کلاینت‌ها (سرویس‌گیرنده‌ها) در شبکه ارائه می‌دهد."
    },
    {
      "id": 18,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 19,
      "page": 2,
      "topic": "application-layer",
      "question": "واژه ی DNS مخفف چه کلمه هایی می باشد؟",
      "options": [
        "Domain Name Server",
        "Domain Name Service",
        "Domain Name Site",
        "هیچکدام"
      ],
      "answer": 1,
      "explanation": "در برخی منابع آموزشی مایکروسافت/فارسی DNS را Domain Name Service معرفی می‌کنند که در این PDF به عنوان کلید انتخاب شده است؛ تعریف استاندارد RFC آن Domain Name System است.",
      "note": "کلید PDF گزینه ۲ (Domain Name Service) است؛ معادل دقیق استاندارد RFC عبارت Domain Name System است."
    },
    {
      "id": 19,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 20,
      "page": 2,
      "topic": "application-layer",
      "question": "وظیفه ی اصلی DNS چیست؟",
      "options": [
        "تبدیل Host Name به DH",
        "تبدیل Host Name به Host Name دیگر",
        "تبدیل Domain Name به IP Address",
        "تبدیل IP Address به Host Name"
      ],
      "answer": 2,
      "explanation": "وظیفه اصلی سرویس DNS نگاشت و ترجمه نام‌های دامنه (Domain Name / Host Name) قابل‌فهم برای انسان به آدرس‌های IP عددی برای مسیریابی در شبکه است."
    },
    {
      "id": 20,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 21,
      "page": 2,
      "topic": "application-layer",
      "question": "FQDN مخفف چیست و از چند قسمت تشکیل شده است؟",
      "options": [
        "Free Quality Domain Name – دو قسمت",
        "Full Quality Domain Name – سه قسمت",
        "Fully Qualified Domain Names – دو قسمت",
        "هیچکدام"
      ],
      "answer": 2,
      "explanation": "FQDN مخفف Fully Qualified Domain Name است که نام کامل و یکتای یک میزبان در سلسله‌مراتب DNS را نشان می‌دهد (معمولاً متشکل از نام میزبان و نام دامنه).",
      "note": "در عبارت صحیح مفرد آن «Name» است نه «Names»."
    },
    {
      "id": 21,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 22,
      "page": 2,
      "topic": "application-layer",
      "question": "کدام یک از Record های زیر عضو Resource Record مربوط به DNS می باشد؟",
      "options": [
        "A-PTR-MX",
        "XM-TPR-B",
        "A-B",
        "MX-TPR-B"
      ],
      "answer": 0,
      "explanation": "رکوردهای A (نگاشت نام به IPv4)، PTR (نگاشت معکوس IP به نام) و MX (مشخص‌کننده سرور پست الکترونیک) همگی از رکوردهای معتبر DNS (Resource Records) هستند."
    },
    {
      "id": 22,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 23,
      "page": 2,
      "topic": "application-layer",
      "question": "مزایای استفاده از Cache Server کدام است؟",
      "options": [
        "کنترل IP Address",
        "کنترل Host Name",
        "افزایش سرعت دسترسی و کاهش ترافیک شبکه",
        "افزایش امنیت شبکه"
      ],
      "answer": 2,
      "explanation": "سرور کش (Cache Server) با نگهداری محلی پاسخ‌ها و محتوای پرکاربرد، نیاز به ارسال مکرر درخواست به سرورهای بیرونی را کم می‌کند و موجب افزایش سرعت پاسخ‌دهی و کاهش ترافیک شبکه می‌شود.",
      "note": "در PDF اصلی با غلط املایی «Cash Server» تایپ شده است."
    },
    {
      "id": 23,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 24,
      "page": 2,
      "topic": "application-layer",
      "question": "اجزای dhcp کدامیک هستند؟",
      "options": [
        "dhcp client",
        "dhcp server",
        "scope",
        "1,2"
      ],
      "answer": 3,
      "explanation": "اجزای اصلی در معماری سرویس DHCP شامل سرویس‌دهنده (DHCP Server) و سرویس‌گیرنده (DHCP Client) هستند؛ Scope محدوده‌ای از آدرس‌ها است که روی سرور تعریف می‌شود.",
      "note": "صورت سوال در انتهای صفحه ۲ و گزینه‌ها در ابتدای صفحه ۳ قرار دارند."
    },
    {
      "id": 24,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 25,
      "page": 3,
      "topic": "application-layer",
      "question": "در یک شبکه پس از فعال شدن dhcp client روی ایستگاهها آنها از چه طریق سرویس دهنده را پیدا کرده و تقاضای IP می کنند؟",
      "options": [
        "Broad Cast",
        "Unicast",
        "Multicast",
        "از طریق سرویس DRA و بصورت Unicast"
      ],
      "answer": 0,
      "explanation": "در مرحله اول فرآیند DORA، کلاینت DHCP هنوز آدرس IP ندارد و نمی‌داند سرور DHCP کجاست؛ بنابراین بسته DHCPDISCOVER را به صورت Broadcast در شبکه محلی ارسال می‌کند."
    },
    {
      "id": 25,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 26,
      "page": 3,
      "topic": "application-layer",
      "question": "مهمترین قسمت در پیکربندی سرویس دهنده dhcp چیست؟",
      "options": [
        "تعریف محدوده ایست که در آن Ip Address به همراه سایر پارامترها مشخص شده.",
        "تعریف محدوده ایست که اصطلاحا به آن scope می گویند.",
        "غیر فعال کردن نرم افزارها و سرویس های غیر ضروری و تخصیص Ip Address به سرویس دهنده بصورت static .",
        "موارد الف و ب ."
      ],
      "answer": 3,
      "explanation": "مهم‌ترین بخش پیکربندی سرور DHCP تعریف Scope است؛ یعنی تعیین بازه‌ای از آدرس‌های IP به همراه پارامترهایی مانند Subnet Mask، Gateway و DNS برای تخصیص خودکار به کلاینت‌ها."
    },
    {
      "id": 26,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 27,
      "page": 3,
      "topic": "application-layer",
      "question": "برای پیکربندی scope به چه روشی به آن دستیابی داریم؟",
      "options": [
        "کنسول dhcp را از بخش Administrative اجرا کرده.",
        "دستور dhcpmgmt.msc را در Run اجرا کرده .",
        "دستور services.msc را در Run اجرا کرده .",
        "موارد الف یا ب."
      ],
      "answer": 3,
      "explanation": "برای باز کردن کنسول مدیریت DHCP و تعریف یا ویرایش Scope در ویندوز سرور، هم می‌توان از منوی Administrative Tools اقدام کرد و هم دستور dhcpmgmt.msc را در Run اجرا نمود."
    },
    {
      "id": 27,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 28,
      "page": 3,
      "topic": "application-layer",
      "question": "مشخصه اولیه Lease Duration برای تعریف یک scope در سرویس دهنده dhcp به چه منظور است؟",
      "options": [
        "مدت زمانی است که آدرس به همراه سایر پارامترهای دیگر احیا (تمدید) می شود.",
        "Ip Address هائی که به ایستگاهها برای مدتی مقرر اجاره داده میشود.",
        "همان (TTL) یا مدت زمانی که یک packet در شبکه وجود دارد و هنوز از بین نرفته است.",
        "موارد الف و ب."
      ],
      "answer": 3,
      "explanation": "مدت زمان اجاره (Lease Duration) مشخص می‌کند یک آدرس IP تا چه مدتی به کلاینت اجاره داده می‌شود و کلاینت پیش از پایان آن باید آدرس را تمدید (Renew) کند."
    },
    {
      "id": 28,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 29,
      "page": 3,
      "topic": "defense-firewall-ids",
      "question": "USER ACCOUNT دارای چه توانایی هست؟",
      "options": [
        "اجازه استفاده از منابع",
        "منع استفاده افراد غیر مجاز",
        "تعیین حدود دسترسی",
        "تمامی موارد صحیح است"
      ],
      "answer": 3,
      "explanation": "حساب‌های کاربری (User Accounts) با احراز هویت و اعمال مجوزها، اجازه دسترسی به منابع را به افراد مجاز می‌دهند، از ورود کاربران غیرمجاز جلوگیری می‌کنند و حدود دسترسی هر کاربر را معین می‌سازند."
    },
    {
      "id": 29,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 30,
      "page": 3,
      "topic": "defense-firewall-ids",
      "question": "کدام یک از کاربران زیر توانایی انجام هر کاری را دارد؟",
      "options": [
        "WORKGROUP",
        "BILTE",
        "ADMINSTRATOR",
        "Super Users"
      ],
      "answer": 2,
      "explanation": "در سیستم‌عامل‌های ویندوز، حساب کاربری Administrator بالاترین سطح دسترسی مدیریتی را دارد و مجاز به انجام تمام تنظیمات و تغییرات سیستمی است.",
      "note": "در PDF اصلی با غلط املایی «ADMINSTRATOR» تایپ شده است."
    },
    {
      "id": 30,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 31,
      "page": 3,
      "topic": "osi-tcpip",
      "question": "کدام لایه در مدل OSI با مشخصاتی از قبیل کانکتورها و کابلها در شبکه در ارتباط است؟",
      "options": [
        "Transport",
        "Network",
        "Data Link",
        "Physical"
      ],
      "answer": 3,
      "explanation": "لایه فیزیکی (Physical Layer - لایه ۱) مدل OSI مشخصات الکتریکی، مکانیکی، نوع کابل‌ها، کانکتورها و نحوه انتقال بیت‌های خام روی رسانه را تعریف می‌کند."
    },
    {
      "id": 31,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 32,
      "page": 3,
      "topic": "osi-tcpip",
      "question": "مسیریابی و هدایت داده بین مسیرهای مختلف تا رسیدن آن به مقصد کار کدام لایه در مدل OSI است.",
      "options": [
        "Application",
        "Session",
        "Network",
        "Presentation"
      ],
      "answer": 2,
      "explanation": "لایه شبکه (Network Layer - لایه ۳) مدل OSI مسئول آدرس‌دهی منطقی (مانند IP) و مسیریابی (Routing) بسته‌ها میان شبکه‌های مختلف تا رسیدن به مقصد است.",
      "note": "صورت سوال در انتهای صفحه ۳ و گزینه‌ها در ابتدای صفحه ۴ قرار دارند."
    },
    {
      "id": 32,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 33,
      "page": 4,
      "topic": "osi-tcpip",
      "question": "اطمینان از رسیدن داده ها به مقصد در مدل OSI کار کدام لایه است.",
      "options": [
        "Transport",
        "Network",
        "Data Link",
        "Session"
      ],
      "answer": 0,
      "explanation": "لایه انتقال (Transport Layer - لایه ۴) با پروتکل‌هایی مانند TCP، تحویل مطمئن و مرتب داده‌ها به صورت سرتاسری (End-to-End)، کنترل خطا و ارسال مجدد بسته‌های گمشده را تضمین می‌کند."
    },
    {
      "id": 33,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 34,
      "page": 4,
      "topic": "osi-tcpip",
      "question": "اگر در مدل OSI ارتباط در حین انتقال قطع شود ارتباط مجدد به عهده کدام لایه است.",
      "options": [
        "Transport",
        "Network",
        "Data Link",
        "Session"
      ],
      "answer": 3,
      "explanation": "لایه نشست (Session Layer - لایه ۵) مسئول ایجاد، مدیریت، همگام‌سازی (Checkpointing) و بازگردانی یا برقراری مجدد نشست‌های ارتباطی بین برنامه‌ها در صورت قطع شدن ارتباط است."
    },
    {
      "id": 34,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 35,
      "page": 4,
      "topic": "osi-tcpip",
      "question": "در مدل OSI رمزگذاری و فشرده سازی توسط کدام لایه صورت می گیرد.",
      "options": [
        "Application",
        "Presentation",
        "Session",
        "Transport"
      ],
      "answer": 1,
      "explanation": "لایه نمایش (Presentation Layer - لایه ۶) مسئول قالب‌بندی و ترجمه داده‌ها، رمزگذاری/رمزگشایی (Encryption/Decryption) و فشرده‌سازی (Compression) داده‌ها است."
    },
    {
      "id": 35,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 36,
      "page": 4,
      "topic": "osi-tcpip",
      "question": "برنامه های کاربردی که کاربر با آنها در ارتباط است در مدل OSI در کدام لایه قرار دارد.",
      "options": [
        "Application",
        "Physical",
        "Session",
        "Transport"
      ],
      "answer": 0,
      "explanation": "لایه کاربرد (Application Layer - لایه ۷) نزدیک‌ترین لایه به کاربر نهایی است و رابط میان برنامه‌های کاربردی و سرویس‌های شبکه را فراهم می‌کند."
    },
    {
      "id": 36,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 37,
      "page": 4,
      "topic": "osi-tcpip",
      "question": "روتر در کدام لایه از استاندارد OSI عمل میکند ؟",
      "options": [
        "Application",
        "Physical",
        "Network",
        "Transport"
      ],
      "answer": 2,
      "explanation": "روتر (Router) یک تجهیز لایه ۳ (Network Layer) است که بر اساس آدرس‌های منطقی IP تصمیم به هدایت و مسیریابی بسته‌ها می‌گیرد."
    },
    {
      "id": 37,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 38,
      "page": 4,
      "topic": "osi-tcpip",
      "question": "Switch ها در کدام لایه از استاندارد OSI عمل میکنند ؟",
      "options": [
        "Application",
        "Physical",
        "Data Link",
        "Transport"
      ],
      "answer": 2,
      "explanation": "سوئیچ‌های معمولی شبکه محلی در لایه ۲ (Data Link Layer) عمل می‌کنند و فریم‌ها را بر اساس آدرس‌های فیزیکی (MAC Address) فوروارد می‌کنند."
    },
    {
      "id": 38,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 39,
      "page": 4,
      "topic": "osi-tcpip",
      "question": "مدیریت بر ارتباط بین کامپیوترها در استاندارد OSI از وظایف کدام لایه است.",
      "options": [
        "Application",
        "Physical",
        "Session",
        "Transport"
      ],
      "answer": 2,
      "explanation": "مدیریت، کنترل دیالوگ، برقراری و خاتمه دادن به نشست‌های ارتباطی بین سیستم‌ها از وظایف لایه Session (لایه ۵) مدل OSI است."
    },
    {
      "id": 39,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 40,
      "page": 4,
      "topic": "physical-datalink",
      "question": "مهمترین مزیت Switch در چیست ؟",
      "options": [
        "کاهش ترافیک شبکه",
        "ارسال اطلاعات بصورت Broad Cast",
        "افزایش سرعت",
        "مسیریابی"
      ],
      "answer": 0,
      "explanation": "برخلاف هاب که فریم‌ها را برای همه پورت‌ها ارسال می‌کند، سوئیچ با تفکیک دامنه‌های برخورد (Collision Domains) و ارسال فریم تنها به پورت مقصد، ترافیک اضافی شبکه را به شدت کاهش می‌دهد."
    },
    {
      "id": 40,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 41,
      "page": 4,
      "topic": "application-layer",
      "question": "در کدام گزینه ذیل Zone تعریف می گردد؟",
      "options": [
        "Dhcp",
        "Dns",
        "Change Ip Class",
        "Domain"
      ],
      "answer": 1,
      "explanation": "در سرویس DNS، پایگاه‌داده مربوط به رکوردهای یک بخش از فضای نام دامنه در قالب Zone (مانند Forward و Reverse Lookup Zone) تعریف و نگهداری می‌شود."
    },
    {
      "id": 41,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 42,
      "page": 4,
      "topic": "physical-datalink",
      "question": "به کانالهای پلاستیکی جهت عبور سیم می گویند.",
      "options": [
        "wire",
        "duct",
        "LAN",
        "USB"
      ],
      "answer": 1,
      "explanation": "داکت (Duct) یا ترانکینگ کانال‌های پلاستیکی/فلزی محافظی هستند که برای عبور، نظم‌دهی و حفاظت فیزیکی کابل‌های شبکه و برق روی دیوار یا سقف به کار می‌روند."
    },
    {
      "id": 42,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 43,
      "page": 4,
      "topic": "application-layer",
      "question": "با کدام سرویس می توان وب سایت درون شبکه ای ایجاد نمود؟",
      "options": [
        "IIS",
        "Ftp",
        "Ics",
        "Vpn"
      ],
      "answer": 0,
      "explanation": "IIS (Internet Information Services) وب‌سرور اختصاصی مایکروسافت روی ویندوز سرور است که برای میزبانی وب‌سایت‌ها و اپلیکیشن‌های اینترانت/اینترنت استفاده می‌شود."
    },
    {
      "id": 43,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 44,
      "page": 4,
      "topic": "application-layer",
      "question": "کدام فرمان Ip داینامیکی را از نو درخواست میکند؟",
      "options": [
        "Ipconfig /All",
        "Ipconfig /Release",
        "Ipconfig /Renew",
        "Dhcpnak"
      ],
      "answer": 2,
      "explanation": "دستور ipconfig /renew در خط فرمان ویندوز باعث می‌شود کلاینت مجدداً از سرور DHCP درخواست دریافت یا تمدید آدرس IP پویا کند؛ دستور /release آدرس فعلی را آزاد می‌کند."
    },
    {
      "id": 44,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 45,
      "page": 4,
      "topic": "application-layer",
      "question": "جهت اشتراک اینترنت در شبکه کدام گزینه می بایستی Config گردد؟",
      "options": [
        "Iis",
        "Ftp",
        "ICS",
        "Vpn"
      ],
      "answer": 2,
      "explanation": "سرویس ICS (Internet Connection Sharing) قابلیت داخلی ویندوز است که امکان به اشتراک‌گذاری یک اتصال اینترنتی را با سایر رایانه‌های شبکه محلی (از طریق NAT و DHCP ساده) فراهم می‌کند."
    },
    {
      "id": 45,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 46,
      "page": 4,
      "topic": "network-ip-subnetting",
      "question": "کدام Ip برای ارسال پیام فراگیر استفاده دارد؟",
      "options": [
        "127.0.0.1",
        "255.255.255.0",
        "0.0.0.0",
        "255.255.255.255"
      ],
      "answer": 3,
      "explanation": "آدرس 255.255.255.255 آدرس Broadcast محدود (Limited Broadcast) در IPv4 است که برای ارسال یک پیام فراگیر به تمام میزبان‌های داخل شبکه محلی استفاده می‌شود."
    },
    {
      "id": 46,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 47,
      "page": 5,
      "topic": "application-layer",
      "question": "کدام پورت جهت TELNET به router کاربرد دارد؟",
      "options": [
        "80",
        "8080",
        "3128",
        "23"
      ],
      "answer": 3,
      "explanation": "پروتکل Telnet برای دسترسی متنی از راه دور به روترها و تجهیزات شبکه به صورت پیش‌فرض از پورت 23 پروتکل TCP استفاده می‌کند (پورت 80 برای HTTP و 8080/3128 معمولاً برای پروکسی است)."
    },
    {
      "id": 47,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 48,
      "page": 5,
      "topic": "physical-datalink",
      "question": "کدام سوکت در Cat 1 کاربرد دارد؟",
      "options": [
        "Rj11",
        "Rj45",
        "A23",
        "A11"
      ],
      "answer": 0,
      "explanation": "کابل رده ۱ (Cat 1) برای خطوط تلفن آنالوگ طراحی شده و با کانکتور RJ-11 استفاده می‌شود، در حالی که کابل‌های شبکه اترنت (مانند Cat 5e/6) از کانکتور RJ-45 استفاده می‌کنند.",
      "note": "در PDF اصلی با غلط املایی «Cate 1» تایپ شده است."
    },
    {
      "id": 48,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 49,
      "page": 5,
      "topic": "network-ip-subnetting",
      "question": "این شماره Ip مربوط به کدام کلاس میباشد؟ (134.64.143.24)",
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "answer": 1,
      "explanation": "در آدرس‌دهی کلاس‌دار IPv4، کلاس B بازه 128 تا 191 را در اکتت اول شامل می‌شود؛ چون اکتت اول 134 است، این آدرس متعلق به کلاس B است."
    },
    {
      "id": 49,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 50,
      "page": 5,
      "topic": "physical-datalink",
      "question": "در کدام توپولوژی از Token استفاده می گردد؟",
      "options": [
        "Ring",
        "Bus",
        "Switch",
        "Hub"
      ],
      "answer": 0,
      "explanation": "در توپولوژی حلقه‌ای (Token Ring)، برای کنترل دسترسی به رسانه و جلوگیری از برخورد، یک بسته ویژه به نام Token درون حلقه چرخش می‌کند و تنها گرهی که توکن را در اختیار دارد مجاز به ارسال داده است."
    },
    {
      "id": 50,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 51,
      "page": 5,
      "topic": "physical-datalink",
      "question": "برد کابل کواکسیال نازک چند متر میباشد؟",
      "options": [
        "100 متر",
        "500 متر",
        "185 متر",
        "300 متر"
      ],
      "answer": 2,
      "explanation": "حداکثر طول مجاز یک سگمنت کابل کواکسیال نازک (Thinnet / 10Base2 / RG-58) برابر با 185 متر است (در مقابل 500 متر برای کواکسیال ضخیم 10Base5)."
    },
    {
      "id": 51,
      "exam": 1,
      "source": "25 soal..pdf",
      "qNum": 52,
      "page": 5,
      "topic": "physical-datalink",
      "question": "کدام کابل در برابر نوسانات الکتریکی دارای محافظ است؟",
      "options": [
        "Utp",
        "Unplug",
        "Stp",
        "Cate 2"
      ],
      "answer": 2,
      "explanation": "کابل STP (Shielded Twisted Pair) علاوه بر به‌هم‌تابیدگی زوج سیم‌ها، دارای لایه محافظ (فویل یا بافت فلزی) در برابر تداخل الکترومغناطیسی (EMI) و نویزهای الکتریکی است."
    },
    {
      "id": 52,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 1,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "کدام گزینه در مورد مزایای شبکه صحیح نیست؟",
      "options": [
        "اشتراک منابع",
        "ارتباط بر خط",
        "افزایش هزینه",
        "مدیریت و پشتیبانی مرکز"
      ],
      "answer": 2,
      "explanation": "هدف از راه‌اندازی شبکه کاهش هزینه‌ها از طریق اشتراک‌گذاری سخت‌افزار و نرم‌افزار است، بنابراین «افزایش هزینه» جزو مزایای شبکه محسوب نمی‌شود."
    },
    {
      "id": 53,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 2,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "سرویس دهی در یک شبکه توسط کدام سیستم ها صورت می گیرد؟",
      "options": [
        "Peer-to-Peer",
        "سرویس گیرنده (Client)",
        "Workstation",
        "سرویس دهنده (Server)"
      ],
      "answer": 3,
      "explanation": "در مدل Client-Server، وظیفه ارائه خدمات و منابع به درخواست‌های کاربران بر عهده سیستم سرویس‌دهنده (Server) است."
    },
    {
      "id": 54,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 3,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "شبکه کامپیوتری در یک سازمان که ۵۰۰ گره فعال نزدیک به هم در آن قرار دارد، کدام نوع شبکه است؟",
      "options": [
        "CAN",
        "MAN",
        "LAN",
        "WAN"
      ],
      "answer": 2,
      "explanation": "یک شبکه درون یک ساختمان یا سازمان با گره‌های نزدیک به هم، صرف‌نظر از تعداد نسبتاً زیاد گره‌ها (۵۰۰ گره)، یک شبکه محلی (LAN) محسوب می‌شود.",
      "note": "صورت سوال در انتهای صفحه ۱ و گزینه‌ها در ابتدای صفحه ۲ قرار دارند."
    },
    {
      "id": 55,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 4,
      "page": 2,
      "topic": "osi-tcpip",
      "question": "کدامیک از موارد زیر از نمونه های شبکه گسترده (WAN) می باشد؟",
      "options": [
        "شبکه کامپیوتری شعبه های مختلف یک بانک در شهر",
        "شبکه اینترنت",
        "مجموع دو شبکه محلی",
        "هر سه گزینه"
      ],
      "answer": 3,
      "explanation": "طبق کلید پاسخنامه PDF، گزینه ۴ انتخاب شده است؛ از نظر علمی، شبکه اینترنت بارزترین نمونه WAN است، در حالی که شعب یک بانک در سطح شهر معمولاً MAN محسوب می‌شود و اتصال دو شبکه محلی نزدیک نیز الزاماً WAN نیست.",
      "note": "کلید PDF گزینه ۴ (هر سه گزینه) را تعیین کرده است، اما از نظر علمی شعب درون یک شهر بیشتر MAN هستند و فقط اینترنت نمونه دقیق WAN است."
    },
    {
      "id": 56,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 5,
      "page": 2,
      "topic": "osi-tcpip",
      "question": "شبکه ..... به شبکه های شهری نیز معروف است.",
      "options": [
        "NAM",
        "MAN",
        "LAN",
        "WAN"
      ],
      "answer": 1,
      "explanation": "MAN مخفف Metropolitan Area Network یا شبکه کلان‌شهری است که محدوده جغرافیایی یک شهر یا منطقه شهری بزرگ را پوشش می‌دهد."
    },
    {
      "id": 57,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 6,
      "page": 2,
      "topic": "wireless-network",
      "question": "کدامیک از شبکه های زیر جزء شبکه های بی سیم نیست؟",
      "options": [
        "WPANS- WLANS",
        "WANS , WPANS , WLANS",
        "WMANS , WWANS",
        "گزینه ۱ و ۲"
      ],
      "answer": 1,
      "explanation": "عبارت WAN (برخلاف WPAN، WLAN، WMAN و WWAN که با حرف W به معنای Wireless آغاز می‌شوند) مخفف Wide Area Network است و ذاتاً اشاره به شبکه بی‌سیم ندارد.",
      "note": "گزینه‌های ۱ و ۲ در صفحه ۲ و گزینه‌های ۳ و ۴ در صفحه ۳ قرار دارند."
    },
    {
      "id": 58,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 7,
      "page": 3,
      "topic": "wireless-network",
      "question": "سیستم ارتباطی تلفن های همراه بر اساس کدام نوع از شبکه های زیر است؟",
      "options": [
        "WMAN",
        "WLAN",
        "WPAN",
        "WWAN"
      ],
      "answer": 3,
      "explanation": "شبکه‌های تلفن همراه سلولی (مانند 3G/4G/5G) گستره جغرافیایی وسیعی را به صورت بی‌سیم پوشش می‌دهند و در دسته WWAN (Wireless Wide Area Network) قرار می‌گیرند."
    },
    {
      "id": 59,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 8,
      "page": 3,
      "topic": "wireless-network",
      "question": "کدام گزینه از کاربرد های بلوتوث نیست؟",
      "options": [
        "هدست بلوتوث",
        "پل ارتباطی اینترنت",
        "اسکن اطلاعات",
        "چاپ"
      ],
      "answer": 2,
      "explanation": "بلوتوث برای ارتباطات کوتاه‌برد مانند اتصال هدست، چاپگر بی‌سیم و اشتراک‌گذاری اینترنت (Tethering) استفاده می‌شود، اما «اسکن اطلاعات» از کاربردهای ذاتی بلوتوث نیست."
    },
    {
      "id": 60,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 9,
      "page": 3,
      "topic": "physical-datalink",
      "question": "در توپولوژی خطی ، نکته اصلی برای ارتباط سیستم ها با یکدیگر چیست؟",
      "options": [
        "اتصال کامپیوتر ها در یک حلقه ارتباطی",
        "ارتباط کامپیوتر ها از طریق بی سیم",
        "اتصال کامپیوتر ها از طریق شبکه ماهواره ای",
        "ارتباط کامپیوتر ها با یک قطعه کابل"
      ],
      "answer": 3,
      "explanation": "در توپولوژی خطی (Bus Topology) تمام گره‌ها به یک کابل اصلی مشترک (Backbone) متصل می‌شوند و از طریق همین یک قطعه کابل با یکدیگر ارتباط برقرار می‌کنند."
    },
    {
      "id": 61,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 10,
      "page": 4,
      "topic": "osi-tcpip",
      "question": "سرویس دهی در شبکه توسط کدام عامل برقرار می شود؟",
      "options": [
        "Server",
        "Protocol",
        "Client",
        "Topology"
      ],
      "answer": 0,
      "explanation": "در معماری کلاینت-سرور، عامل اصلی ارائه‌دهنده سرویس‌ها و منابع در شبکه، سرور (Server) است."
    },
    {
      "id": 62,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 11,
      "page": 4,
      "topic": "physical-datalink",
      "question": "سرعت در شبکه های LAN و WAN به کدام عامل بستگی ندارد؟",
      "options": [
        "تعداد سرویس گیرنده",
        "محیط انتقال",
        "ابعاد و گستردگی شبکه",
        "توپولوژی"
      ],
      "answer": 2,
      "explanation": "بر اساس کلید پاسخنامه PDF، گزینه ۳ انتخاب شده است؛ منظور آن است که صرف بزرگی جغرافیایی شبکه به خودی خود نرخ انتقال بیتی (Bandwidth) را تعیین نمی‌کند، هرچند در عمل بر تأخیر انتشار اثر مستقیم دارد.",
      "note": "کلید PDF گزینه ۳ است؛ از نظر علمی گستردگی جغرافیایی تأخیر (Latency) را افزایش می‌دهد اما مستقیماً برابر با پهنای باند نیست."
    },
    {
      "id": 63,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 12,
      "page": 4,
      "topic": "osi-tcpip",
      "question": "اگر در شبکه ای بعضی از کامپیوترها فقط سرویس گیرنده و بعضی دیگر سرویس دهنده باشند، این شبکه را به طور اختصار چه می نامند؟",
      "options": [
        "SB",
        "LAN",
        "PTP",
        "Workgroup"
      ],
      "answer": 0,
      "explanation": "SB مخفف Server-Based (شبکه مبتنی بر سرور) است که در آن نقش‌های سرور و کلاینت به صورت مجزا تعریف شده‌اند (در برابر PTP یا Peer-to-Peer)."
    },
    {
      "id": 64,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 13,
      "page": 4,
      "topic": "osi-tcpip",
      "question": "اجزای یک شبکه رایانه ای کدامند؟",
      "options": [
        "Server – Topology - Protocols",
        "Client – Topology – Cable - Server",
        "Server - Client - Protocol - Media",
        "Server – Client – Hub/Switch - Protocol"
      ],
      "answer": 2,
      "explanation": "ارکان اصلی و پایه‌ای هر شبکه رایانه‌ای عبارتند از: سرویس‌دهنده (Server)، سرویس‌گیرنده (Client)، محیط انتقال (Media) و قوانین ارتباطی (Protocol).",
      "note": "صورت سوال در انتهای صفحه ۴ و گزینه‌ها در ابتدای صفحه ۵ قرار دارند."
    },
    {
      "id": 65,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 14,
      "page": 5,
      "topic": "osi-tcpip",
      "question": "کدامیک از مشخصه های شبکه peer-to-peer است؟",
      "options": [
        "امنیت بالا",
        "مدیریت متمرکز",
        "قابلیت کاربرد در شبکه های بزرگ",
        "سرویس دهی توزیعی"
      ],
      "answer": 3,
      "explanation": "در شبکه‌های همتا به همتا (P2P)، به دلیل نبود سرور مرکزی، سرویس‌دهی و اشتراک منابع به صورت توزیع‌شده میان تمام گره‌ها انجام می‌شود."
    },
    {
      "id": 66,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 15,
      "page": 5,
      "topic": "wireless-network",
      "question": "کدام فناوری به کاربران امکان می دهد که به صورت Adhoc بایکدیگر در ارتباط باشند؟",
      "options": [
        "WWANs",
        "WGAN",
        "WPANs",
        "WLANs"
      ],
      "answer": 2,
      "explanation": "بر اساس کلید PDF، شبکه‌های شخصی بی‌سیم (WPANs) مانند بلوتوث امکان برقراری ارتباط مستقیم بدون زیرساخت (Ad-hoc) را فراهم می‌کنند؛ البته WLANs نیز حالت IBSS/Ad-hoc دارد.",
      "note": "کلید PDF گزینه ۳ (WPANs) است؛ اما WLANs (استاندارد 802.11) نیز حالت ارتباطی Ad-hoc را پشتیبانی می‌کند."
    },
    {
      "id": 67,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 16,
      "page": 5,
      "topic": "defense-firewall-ids",
      "question": "سطوح امنیتی که یک مدیر شبکه برای محدود کردن کاربران غیر مجاز استفاده می کند، کدام است؟",
      "options": [
        "نام کاربری",
        "گذر واژه",
        "نصب دیواره آتش",
        "هر سه مورد"
      ],
      "answer": 3,
      "explanation": "برای جلوگیری از دسترسی کاربران غیرمجاز، ترکیبی از احراز هویت با نام کاربری و گذرواژه و کنترل ترافیک با دیواره آتش (Firewall) به کار گرفته می‌شود.",
      "note": "گزینه ۱ در صفحه ۵ و گزینه‌های ۲ تا ۴ در صفحه ۶ قرار دارند."
    },
    {
      "id": 68,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 17,
      "page": 6,
      "topic": "defense-firewall-ids",
      "question": "وظیفه دیواره آتش چیست؟",
      "options": [
        "کنترل و فیلتر کردن اطلاعات ارسالی بین دو شبکه",
        "نوعی روش برای ارسال E-mail است",
        "امکان برقراری ارتباط از راه دور با کامپیوتر",
        "ایجاد محدودیت برای دادن مجوز های یکسان برای ورود کاربران"
      ],
      "answer": 1,
      "explanation": "کلید درج‌شده در PDF گزینه ۲ را مشخص کرده که قطعاً اشتباه چاپی است. وظیفه واقعی دیواره آتش (Firewall) کنترل و فیلتر کردن ترافیک و اطلاعات ارسالی بین دو شبکه (گزینه ۱) است.",
      "note": "خطای قطعی در کلید PDF: هم در متن (زیرخط) و هم در پاسخنامه انتهای فایل گزینه ۲ علامت خورده است، در حالی که پاسخ علمی صحیح قطعاً گزینه ۱ (ایندکس 0) است."
    },
    {
      "id": 69,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 18,
      "page": 6,
      "topic": "defense-firewall-ids",
      "question": "برای بالا بردن سطح امنیتی بین کاربران شبکه داخلی و اینترنت از کدام گزینه استفاده می شود؟",
      "options": [
        "Domain",
        "Firewall",
        "Password",
        "Username"
      ],
      "answer": 1,
      "explanation": "دیواره آتش (Firewall) میان شبکه داخلی و اینترنت قرار می‌گیرد و با بررسی و فیلتر کردن بسته‌ها بر اساس قوانین امنیتی، سطح امنیت مرز شبکه را افزایش می‌دهد."
    },
    {
      "id": 70,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 19,
      "page": 6,
      "topic": "defense-firewall-ids",
      "question": "به دیواره آتش نرم افزاری ................. نیز می گویند.",
      "options": [
        "دیواره آتش داخلی",
        "دیواره آتش خارجی",
        "دیواره آتش میانی",
        "دیواره آتش امنیتی"
      ],
      "answer": 0,
      "explanation": "دیواره آتش نرم‌افزاری که مستقیماً روی سیستم‌عامل یا میزبان داخلی نصب و اجرا می‌شود، در ادبیات آموزشی فارسی اغلب دیواره آتش داخلی (یا میزبانی) نامیده می‌شود.",
      "note": "گزینه‌های ۱ تا ۳ در صفحه ۶ و گزینه ۴ در صفحه ۷ قرار دارند."
    },
    {
      "id": 71,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 20,
      "page": 7,
      "topic": "defense-firewall-ids",
      "question": "در چه مواردی از دیواره آتش سخت افزاری استفاده می شود؟",
      "options": [
        "برقراری امنیت داخلی",
        "برقراری امنیت با شبکه دیگر یا اینترنت",
        "برقراری لایه امنیتی",
        "گزینه ۱ و ۲"
      ],
      "answer": 1,
      "explanation": "فایروال‌های سخت‌افزاری معمولاً در مرز شبکه قرار می‌گیرند تا ارتباط بین شبکه داخلی سازمان و شبکه‌های بیرونی یا اینترنت را کنترل و امن‌سازی کنند."
    },
    {
      "id": 72,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 21,
      "page": 7,
      "topic": "defense-firewall-ids",
      "question": "با استفاده از دیواره آتش می توان از ............................ جلوگیری کرد.",
      "options": [
        "ورود هکرها به رایانه",
        "اجرای یک برنامه خاص",
        "دسترسی برنامه های مخرب",
        "هر سه مورد"
      ],
      "answer": 3,
      "explanation": "فایروال‌ها (به‌ویژه ترکیب فایروال شبکه و میزبان) می‌توانند دسترسی غیرمجاز هکرها، برقراری ارتباط برنامه‌های خاص و دسترسی برنامه‌های مخرب به شبکه را مسدود کنند."
    },
    {
      "id": 73,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 22,
      "page": 7,
      "topic": "defense-firewall-ids",
      "question": "وظیفه دیواره آتش رومیزی چیست؟",
      "options": [
        "محافظت از شبکه دربرابر حملات",
        "محافظت از میزبان",
        "ارائه سطح حفاظتی",
        "جلوگیری از فعالیت ویروس ها"
      ],
      "answer": 1,
      "explanation": "دیواره آتش رومیزی یا شخصی (Personal/Desktop Firewall) روی یک کامپیوتر منفرد نصب می‌شود و وظیفه اصلی آن محافظت از همان میزبان (Host) است."
    },
    {
      "id": 74,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 23,
      "page": 8,
      "topic": "defense-firewall-ids",
      "question": "کدامیک از گزینه های زیر جزء ویژگی های دیواره آتش سروری نیست؟",
      "options": [
        "محدود کردن سطح دسترسی",
        "امنیت مرکزی",
        "مدیریت مرکزی",
        "محافظت از شبکه در برابر حملات"
      ],
      "answer": 1,
      "explanation": "طبق کلید PDF گزینه ۲ (امنیت مرکزی) جزو ویژگی‌های فایروال سروری ذکر نشده است، در حالی که مدیریت مرکزی، محدودیت دسترسی و محافظت از شبکه از ویژگی‌های آن برشمرده شده‌اند.",
      "note": "سوال دارای عبارت‌بندی مبهم است؛ کلید هم در متن و هم در جدول پاسخنامه گزینه ۲ است."
    },
    {
      "id": 75,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 24,
      "page": 8,
      "topic": "defense-firewall-ids",
      "question": "دیواره آتش برای مقابله با چه خطراتی طراحی شده است؟",
      "options": [
        "ورود ویروس ها",
        "خطرات امنیتی",
        "خطرات ناشناخته",
        "خطرات شناخته شده"
      ],
      "answer": 3,
      "explanation": "بر اساس کلید PDF، فایروال‌های مبتنی بر قوانین از پیش تعریف‌شده (Rule-based / Stateful) برای مقابله با الگوها و خطرات شناخته‌شده طراحی شده‌اند."
    },
    {
      "id": 76,
      "exam": 2,
      "source": "soal 25..pdf",
      "qNum": 25,
      "page": 8,
      "topic": "defense-firewall-ids",
      "question": "مهمترین وظیفه دیواره آتش چیست؟",
      "options": [
        "ثبت و گزارش وقایع",
        "امکان برقراری ارتباط از راه دور",
        "مدیریت و کنترل ترافیک شبکه",
        "ایجاد محدودیت در دادن مجوز به کاربران"
      ],
      "answer": 2,
      "explanation": "مهم‌ترین و اصلی‌ترین وظیفه دیواره آتش، مدیریت، بازرسی و کنترل ترافیک ورودی و خروجی شبکه مطابق سیاست‌های امنیتی تعریف‌شده است."
    },
    {
      "id": 77,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 1,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "نام دیگر \"سیستم انتهایی\" چیست؟",
      "options": [
        "میزبان",
        "سرویس دهنده",
        "سوئیچ",
        "مسیریاب"
      ],
      "answer": 0,
      "explanation": "در ادبیات شبکه‌های کامپیوتری (مانند کتاب کروز و راس)، سیستم‌های انتهایی (End Systems) که برنامه‌های کاربردی را اجرا می‌کنند، میزبان (Host) نیز نامیده می‌شوند."
    },
    {
      "id": 78,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 2,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "در ورودی سوئیچ های بسته ای از چه روش انتقالی استفاده می شود؟",
      "options": [
        "اندازه پنجره گیرنده",
        "انتقال به شیوه مسیریابی",
        "انتقال به شیوه ذخیره سازی و جلو رانی",
        "طول صف گیرنده"
      ],
      "answer": 2,
      "explanation": "اکثر سوئیچ‌های بسته‌ای از روش ذخیره و ارسال (Store-and-Forward) استفاده می‌کنند که در آن سوئیچ ابتدا تمام بسته را دریافت و ذخیره کرده و سپس روی لینک خروجی جلو می‌راند.",
      "note": "کلید در PDF علامت نخورده بود؛ پاسخ علمی قرار داده شد."
    },
    {
      "id": 79,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 3,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "زمان مورد نیاز برای جلو بردن تمام بیت های بسته در لینک چه نام دارد؟",
      "options": [
        "تاخیر پردازش",
        "انتقال انتشار",
        "زمان انتقال",
        "تاخیر انتقال"
      ],
      "answer": 3,
      "explanation": "مدت زمانی که طول می‌کشد تا تمام بیت‌های یک بسته از صف خروجی روی لینک قرار گیرند، تأخیر انتقال (Transmission Delay) نام دارد که برابر با نسبت طول بسته به نرخ انتقال لینک (L/R) است."
    },
    {
      "id": 80,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 4,
      "page": 1,
      "topic": "physical-datalink",
      "question": "انتقال کل فریم ها از یک عنصر شبکه به یک عنصر شبکه مجاور کار کدام لایه است؟",
      "options": [
        "لایه انتقال",
        "لایه پیوند داده",
        "لایه فیزیکی",
        "لایه شبکه"
      ],
      "answer": 1,
      "explanation": "لایه پیوند داده (Data Link Layer) مسئولیت انتقال یک فریم کامل را از یک گره به گره مجاور در طول یک لینک واحد بر عهده دارد.",
      "note": "در PDF اصلی با غلط املایی «پیونده داده» تایپ شده است."
    },
    {
      "id": 81,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 5,
      "page": 1,
      "topic": "application-layer",
      "question": "در کدام معماری حداقل اتکا به سرورهای اختصاصی در مراکز داده وجود دارد؟",
      "options": [
        "کلاینت سرور",
        "corei7",
        "p2p",
        "کلاینت سرور و corei7"
      ],
      "answer": 2,
      "explanation": "در معماری همتا به همتا (P2P)، سیستم‌های انتهایی (Peers) مستقیماً با هم ارتباط برقرار می‌کنند و نیاز به سرورهای اختصاصی همیشه روشن در مراکز داده به حداقل می‌رسد."
    },
    {
      "id": 82,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 6,
      "page": 1,
      "topic": "application-layer",
      "question": "در کاربرد ایمیل نیازمندی های اتلاف داده، بازده عملیاتی و حساسیت به زمان به ترتیب چگونه هستند؟",
      "options": [
        "بدون اتلاف – ارتجاعی – بله، چند دقیقه",
        "بدون اتلاف – ارتجاعی – خیر",
        "دارای تحمل خطا – ارتجاعی – خیر",
        "دارای تحمل خطا – ارتجاعی (چند کیلو بیت بر ثانیه) – خیر"
      ],
      "answer": 1,
      "explanation": "ایمیل تحمل اتلاف داده ندارد (No Loss)، از نظر پهنای باند ارتجاعی (Elastic) است و حساسیت سخت‌گیرانه‌ای به تأخیر زمانی ندارد (Not Time-Sensitive).",
      "note": "در PDF اصلی کلمه «اتلاف» با غلط املایی «ائتلاف» تایپ شده است."
    },
    {
      "id": 83,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 7,
      "page": 1,
      "topic": "application-layer",
      "question": "اولین دستور در پیام درخواست HTTP چیست؟",
      "options": [
        "GET",
        "PUT",
        "HOST",
        "CONNECTION"
      ],
      "answer": 0,
      "explanation": "خط درخواست (Request Line) در پیام درخواست HTTP برای بازیابی یک شیء وب معمولاً با متد GET آغاز می‌شود (مثل GET /index.html HTTP/1.1)."
    },
    {
      "id": 84,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 8,
      "page": 1,
      "topic": "application-layer",
      "question": "نام دیگر کش وب (Web Cache) چیست؟",
      "options": [
        "سرور پروکسی",
        "وب سرور",
        "کش سرور",
        "DNS سرور"
      ],
      "answer": 0,
      "explanation": "کش وب (Web Cache) به عنوان سرور پروکسی (Proxy Server) نیز شناخته می‌شود که به نمایندگی از سرور اصلی به درخواست‌های HTTP پاسخ می‌دهد.",
      "note": "در PDF اصلی با غلط املایی «Web Cash» تایپ شده است."
    },
    {
      "id": 85,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 9,
      "page": 1,
      "topic": "application-layer",
      "question": "یک پیام درخواست HTTP در چه صورتی پیام GET شرطی نامیده می شود؟",
      "options": [
        "در صورتیکه در ابتدای صفحه وب نام کاربری و رمز عبور درخواست شود.",
        "پیام درخواست از متد GET استفاده کند.",
        "پیام درخواست حاوی یک خط سرآیند If-Modified-Since باشد.",
        "پیام درخواست از متد GET استفاده کند و پیام درخواست حاوی یک خط سرآیند If-Modified-Since باشد."
      ],
      "answer": 3,
      "explanation": "پیام Conditional GET در HTTP زمانی رخ می‌دهد که هم از متد GET استفاده شده باشد و هم در سرآیند آن فیلد If-Modified-Since وجود داشته باشد تا سرور تنها در صورت تغییر شیء آن را ارسال کند."
    },
    {
      "id": 86,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 10,
      "page": 2,
      "topic": "application-layer",
      "question": "کدام گزینه در مورد BitTorrent صحیح است؟",
      "options": [
        "یک نرم افزار چت است.",
        "یک پروتکل کلاینت سرور برای توزیع فایل است.",
        "یک پروتکل P2P برای توزیع فایل است.",
        "یک پروتکل ارسال داده است."
      ],
      "answer": 2,
      "explanation": "BitTorrent یکی از معروف‌ترین پروتکل‌های همتا به همتا (P2P) برای توزیع و اشتراک‌گذاری فایل در اینترنت است.",
      "note": "در PDF اصلی با غلط املایی «BiTorrent» تایپ شده است."
    },
    {
      "id": 87,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 11,
      "page": 2,
      "topic": "transport-layer",
      "question": "آدرس سوکت چیست؟",
      "options": [
        "ترکیب آدرس IP و آدرس فیزیکی",
        "نام دیگر آدرس IP میزبان سرور",
        "ترکیب آدرس IP میزبان سرور و شماره پورت",
        "ترکیب آدرس سایت و آدرس IP میزبان سرور"
      ],
      "answer": 2,
      "explanation": "سوکت (Socket) نقطه انتهایی یک ارتباط در لایه انتقال است و با ترکیب آدرس IP میزبان و شماره پورت (Port Number) به‌صورت یکتا شناسایی می‌شود."
    },
    {
      "id": 88,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 12,
      "page": 2,
      "topic": "transport-layer",
      "question": "بسط دادن تحویل میزبان به میزبان به تحویل فرایند به فرایند یعنی چه؟",
      "options": [
        "یعنی مولتی پلکس کردن لایه انتقال و دی مولتی پلکس کردن",
        "یعنی تحویل بسته به مقصد",
        "یعنی دریافت بسته از لایه کاربرد و تحویل آن به لایه شبکه",
        "یعنی تحویل دادن سالم بسته به مقصد"
      ],
      "answer": 0,
      "explanation": "لایه شبکه تحویل میزبان به میزبان را انجام می‌دهد؛ لایه انتقال با استفاده از شماره پورت‌ها (Multiplexing و Demultiplexing) این تحویل را به سطح فرایند به فرایند (Process-to-Process) گسترش می‌دهد."
    },
    {
      "id": 89,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 13,
      "page": 2,
      "topic": "transport-layer",
      "question": "کدام یک از پروتکل های زیر کنترل ازدحام را انجام می دهند؟",
      "options": [
        "ICMP",
        "IP",
        "UDP",
        "TCP"
      ],
      "answer": 3,
      "explanation": "پروتکل TCP مکانیزم کنترل ازدحام (Congestion Control) شامل Slow Start، Congestion Avoidance و Fast Recovery را پیاده‌سازی می‌کند؛ UDP و IP فاقد کنترل ازدحام هستند."
    },
    {
      "id": 90,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 14,
      "page": 2,
      "topic": "transport-layer",
      "question": "اندازه شماره پورت مقصد در ساختار قطعه UDP چند بیتی است؟",
      "options": [
        "8",
        "16",
        "32",
        "24"
      ],
      "answer": 1,
      "explanation": "در سرآیند UDP (و همچنین TCP)، فیلدهای پورت مبدأ و پورت مقصد هر کدام 16 بیت طول دارند (بازه 0 تا 65535)."
    },
    {
      "id": 91,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 15,
      "page": 2,
      "topic": "transport-layer",
      "question": "مجموع کنترلی UDP برای چه فراهم شده است؟",
      "options": [
        "کنترل کردن مجموع اندازه بسته و سرآیند بسته",
        "کنترل کردن اندازه سرآیند بسته",
        "تصحیح خطا",
        "تشخیص خطا"
      ],
      "answer": 3,
      "explanation": "فیلد Checksum در UDP برای تشخیص خطا (Error Detection) در بیت‌های قطعه حین انتقال طراحی شده است و قابلیت تصحیح خطا ندارد."
    },
    {
      "id": 92,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 16,
      "page": 2,
      "topic": "transport-layer",
      "question": "هنگام شروع اتصال TCP مقدار cwnd معمولا چند است؟",
      "options": [
        "مقدار 5MSS",
        "مقدار 10MSS",
        "مقدار کوچک 1MSS",
        "مقدار کوچک 20MSS"
      ],
      "answer": 2,
      "explanation": "در توصیف کلاسیک الگوریتم Slow Start در کتاب کروز و راس، پنجره ازدحام (cwnd) هنگام شروع اتصال TCP از مقدار کوچک 1 MSS آغاز می‌شود (در استانداردهای جدیدتر RFC 6928 از 10 MSS نیز استفاده می‌شود).",
      "note": "پاسخ بر اساس متن کلاسیک کروز و راس 1 MSS است؛ در استاندارد جدید RFC 6928 مقدار اولیه 10 MSS رایج است."
    },
    {
      "id": 93,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 17,
      "page": 2,
      "topic": "transport-layer",
      "question": "کدام سرویس بسته ها را \"به ترتیب\" به مقصد می رساند؟",
      "options": [
        "ATM CBR",
        "ATM ABR",
        "اینترنت TCP",
        "اینترنت UDP"
      ],
      "answer": 1,
      "explanation": "بر اساس کلید زیرخط‌دار PDF گزینه ۲ (ATM ABR) انتخاب شده است؛ با این حال در عمل سرویس‌های ATM CBR و اینترنت TCP نیز تحویل مرتب بسته‌ها (In-Order Delivery) را تضمین می‌کنند.",
      "note": "کلید PDF گزینه ۲ (ATM ABR) را مشخص کرده است، در حالی که TCP و ATM CBR نیز بسته‌ها را به ترتیب تحویل می‌دهند."
    },
    {
      "id": 94,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 18,
      "page": 3,
      "topic": "transport-layer",
      "question": "حداکثر اندازه قطعه (MSS) چگونه مشخص می شود؟",
      "options": [
        "در ابتدا با تعیین طول بزرگترین فریم لایه پیوند که می تواند توسط میزبان فرستنده ارسال شود، تعیین می گردد.",
        "در ابتدا با تعیین طول کوچکترین فریم لایه پیوند که می تواند توسط میزبان فرستنده ارسال شود، تعیین می گردد.",
        "در ابتدا با تعیین طول بزرگترین فریم لایه پیوند که می تواند توسط میزبان گیرنده دریافت گردد، تعیین می شود.",
        "در ابتدا با تعیین طول بزرگترین فریم لایه پیوند که می تواند توسط میزبان گیرنده دریافت گردد، تعیین می شود."
      ],
      "answer": 0,
      "explanation": "مقدار MSS (Maximum Segment Size) در ابتدا بر اساس MTU محلی (طول بزرگ‌ترین فریم لایه پیوند که میزبان فرستنده می‌تواند ارسال کند) منهای اندازه سرآیندهای TCP و IP محاسبه می‌شود.",
      "note": "در PDF اصلی گزینه‌های ۳ و ۴ کاملاً تکراری چاپ شده‌اند."
    },
    {
      "id": 95,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 19,
      "page": 3,
      "topic": "routing",
      "question": "کدام گزینه جزو راه های سوئیچینگ نیست؟",
      "options": [
        "سوئیچینگ از طریق حافظه",
        "سوئیچینگ از طریق گذرگاه",
        "سوئیچینگ از طریق یک شبکه میانی",
        "سوئیچینگ از طریق پردازنده"
      ],
      "answer": 3,
      "explanation": "سه معماری اصلی بافت سوئیچینگ (Switching Fabric) در روترها عبارتند از: از طریق حافظه (Memory)، از طریق گذرگاه (Bus) و از طریق شبکه اتصالی/میانی (Interconnection Network).",
      "note": "در PDF اصلی صورت سوال با غلط تایپی «کدا گزینه» چاپ شده است."
    },
    {
      "id": 96,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 20,
      "page": 3,
      "topic": "routing",
      "question": "کار \"زمان بند بسته\" در پورت خروجی چیست؟",
      "options": [
        "بسته ها را بر اساس مسیر خروجی صف بندی کند.",
        "زمان ارسال یک بسته از میان بسته هایی که برای انتقال در صف هستند را محاسبه نماید.",
        "یک بسته از میان بسته هایی که برای انتقال در صف هستند انتخاب نماید.",
        "بسته ها را از لحاظ امنیتی کنترل کند."
      ],
      "answer": 2,
      "explanation": "زمان‌بند بسته (Packet Scheduler) در پورت خروجی روتر، بسته بعدی را که باید از میان بسته‌های منتظر در صف روی لینک ارسال شود انتخاب می‌کند (مثلاً با سیاست FIFO، Priority یا WFQ)."
    },
    {
      "id": 97,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 21,
      "page": 3,
      "topic": "network-ip-subnetting",
      "question": "طول فیلد داده نگار IP چند بیت است؟",
      "options": [
        "20",
        "32",
        "16",
        "64"
      ],
      "answer": 2,
      "explanation": "منظور فیلد Total Length (طول کل داده‌نگار) در سرآیند IPv4 است که 16 بیت طول دارد."
    },
    {
      "id": 98,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 22,
      "page": 3,
      "topic": "network-ip-subnetting",
      "question": "حداکثر اندازه تئوری داده نگار IP چند بایت است؟",
      "options": [
        "254",
        "65536",
        "64000",
        "20000"
      ],
      "answer": 1,
      "explanation": "چون فیلد طول داده‌نگار IPv4 شانزده بیتی است، در منابع درسی حداکثر اندازه تئوری آن 65536 بایت بیان می‌شود (مقدار دقیق ریاضی 2^16 - 1 = 65535 بایت است).",
      "note": "مقدار دقیق حداکثر در IPv4 برابر 65535 بایت است؛ کلید PDF مقدار 65536 (برگرفته از گرد کردن 2^16 در کتاب کروز) است."
    },
    {
      "id": 99,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 23,
      "page": 3,
      "topic": "physical-datalink",
      "question": "فریم های اترنت حداکثر چند بایت را می توانند حمل کنند؟",
      "options": [
        "65536",
        "1500",
        "64000",
        "53"
      ],
      "answer": 1,
      "explanation": "حداکثر اندازه محموله داده (MTU / Payload) در فریم استاندارد اترنت (IEEE 802.3) برابر با 1500 بایت است."
    },
    {
      "id": 100,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 24,
      "page": 3,
      "topic": "network-ip-subnetting",
      "question": "کدام مورد جزو اجزاء اصلی لایه شبکه اینترنت نیست؟",
      "options": [
        "پروتکل ICMP",
        "پروتکل های مسیریابی اینترنت",
        "پروتکل IP",
        "پروتکل ARP"
      ],
      "answer": 3,
      "explanation": "اجزای اصلی لایه شبکه اینترنت شامل IP، پروتکل‌های مسیریابی و ICMP هستند؛ پروتکل ARP (نگاشت IP به MAC) در مرز میان لایه ۲ و ۳ قرار می‌گیرد و جزو سه جزء اصلی معرفی‌شده در کتاب کروز نیست."
    },
    {
      "id": 101,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 25,
      "page": 4,
      "topic": "routing",
      "question": "کدام \"الگوریتم مسیریابی\" حساس به بار است؟",
      "options": [
        "BGP",
        "OSPF",
        "RIP",
        "هیچکدام"
      ],
      "answer": 3,
      "explanation": "پروتکل‌های مسیریابی رایج اینترنت (BGP، OSPF و RIP) به‌صورت پیش‌فرض بر اساس بار لحظه‌ای ترافیک لینک‌ها (Load-sensitive) تصمیم‌گیری نمی‌کنند."
    },
    {
      "id": 102,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 26,
      "page": 4,
      "topic": "physical-datalink",
      "question": "لایه پیوند عمدتا در کدام سخت افزار پیاده سازی می شود؟",
      "options": [
        "تکرار کننده",
        "کارت شبکه",
        "دروازه",
        "مسیریاب"
      ],
      "answer": 1,
      "explanation": "عمده قابلیت‌های لایه پیوند داده (Data Link Layer) در هر میزبان روی کارت شبکه (NIC - Network Interface Card) پیاده‌سازی می‌شود."
    },
    {
      "id": 103,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 27,
      "page": 4,
      "topic": "physical-datalink",
      "question": "توانایی گیرنده در تشخیص و تصحیح خطاها چه نامیده میشود؟",
      "options": [
        "تصحیح خطای پیشرو",
        "تصحیح خطای بیت توازن",
        "بررسی بیت های افزونه",
        "کد توازن N بیتی"
      ],
      "answer": 0,
      "explanation": "تصحیح خطای پیشرو (FEC - Forward Error Correction) قابلیتی است که به گیرنده اجازه می‌دهد خطاهای رخ‌داده را بدون درخواست ارسال مجدد از فرستنده، خودش تشخیص و تصحیح کند."
    },
    {
      "id": 104,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 28,
      "page": 4,
      "topic": "physical-datalink",
      "question": "کدام گزینه در دسته بندی \"پروتکل دسترسی چند گانه\" قرار نمی گیرد؟",
      "options": [
        "پروتکل های افراز بندی کانال",
        "پروتکل های زمانبند اولویت دار",
        "پروتکل های دسترسی تصادفی",
        "پروتکل های نوبت دهی"
      ],
      "answer": 1,
      "explanation": "سه دسته اصلی پروتکل‌های دسترسی چندگانه (MAC) عبارتند از: افرازبندی کانال (Channel Partitioning)، دسترسی تصادفی (Random Access) و نوبت‌دهی (Taking-Turns)."
    },
    {
      "id": 105,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 29,
      "page": 4,
      "topic": "physical-datalink",
      "question": "الگوریتم بازگشت نمایی دودویی برای چه کاری به کار می رود؟",
      "options": [
        "همزمانی",
        "مسیریابی",
        "کم کردن احتمال برخورد در لایه پیوند",
        "کم کردن احتمال برخورد در لایه شبکه"
      ],
      "answer": 2,
      "explanation": "در اترنت (CSMA/CD)، پس از وقوع برخورد در لایه پیوند، الگوریتم Binary Exponential Backoff بازه انتظار تصادفی را به صورت نمایی افزایش می‌دهد تا احتمال برخورد مجدد کاهش یابد."
    },
    {
      "id": 106,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 30,
      "page": 4,
      "topic": "routing",
      "question": "فیلد برچسب در MPLS چه نقشی برعهده دارد؟",
      "options": [
        "نوع داده",
        "شناسه رکورد مسیریابی",
        "شناسه مسیرمجازی",
        "شناسه مداری مجازی"
      ],
      "answer": 3,
      "explanation": "برچسب (Label) در MPLS همانند شناسه مدار مجازی (Virtual Circuit Identifier) در شبکه‌های سوئیچینگ مداری مجازی عمل می‌کند تا روترهای میانی بسته را سریعاً و بدون نیاز به بررسی عمیق IP هدایت کنند."
    },
    {
      "id": 107,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 31,
      "page": 4,
      "topic": "application-layer",
      "question": "کدام گزینه از موارد قوانین جدید برای نظام اقتصادی جدید از کوین کلی نمی باشد؟",
      "options": [
        "پیوستن به جمع",
        "بازده صعودی",
        "کمیابی",
        "رایگان سازی"
      ],
      "answer": 2,
      "explanation": "در نظریه کوین کلی (Kevin Kelly)، اقتصاد دیجیتال بر فراوانی و کاهش هزینه استوار است و «کمیابی» (Scarcity) جزو قوانین اقتصاد سنتی است نه نظام اقتصادی جدید.",
      "note": "این سوال مربوط به مباحث تجارت الکترونیک/اقتصاد فناوری اطلاعات (خارج از هسته شبکه) است و در فایل PDF با غلط املایی «کمپایی» تایپ شده بود."
    },
    {
      "id": 108,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 32,
      "page": 4,
      "topic": "application-layer",
      "question": "کدام یک از گزینه های زیر نمودار یادگیری را با سرعت بیشتری به حرکت در می آورد؟",
      "options": [
        "تراشه های رایانه ای",
        "اتوماسیون اداری",
        "انرژی ارزان",
        "محاسبات نرم"
      ],
      "answer": 0,
      "explanation": "بر اساس قانون مور و مباحث اقتصاد فناوری اطلاعات، پیشرفت سریع و کاهش هزینه تراشه‌های رایانه‌ای بیشترین شتاب را به منحنی یادگیری داده است.",
      "note": "این سوال مربوط به مباحث عمومی فناوری اطلاعات/تجارت الکترونیک است و خارج از سرفصل مستقیم شبکه می‌باشد."
    },
    {
      "id": 109,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 33,
      "page": 5,
      "topic": "osi-tcpip",
      "question": "کدام گزینه جزء اهداف سیستم های باز نمی باشد؟",
      "options": [
        "هزینه کمتر",
        "توانایی بیشتر",
        "آسانی بیشتر",
        "قابلیت عملیات متقابل بین سازندگان مختلف"
      ],
      "answer": 2,
      "explanation": "اهداف کلاسیک سیستم‌های باز (Open Systems) شامل هزینه کمتر، توانایی بیشتر و قابلیت عملیات متقابل (Interoperability) بین سازندگان مختلف است و «آسانی بیشتر» جزو اهداف تعریف‌شده اصلی آن نیست.",
      "note": "کلید در PDF علامت نخورده بود؛ پاسخ علمی قرار داده شد."
    },
    {
      "id": 110,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 34,
      "page": 5,
      "topic": "osi-tcpip",
      "question": "به مجموعه لایه ها و پروتکل های شبکه چه گفته می شود؟",
      "options": [
        "همتای شبکه",
        "زیرساخت شبکه",
        "معماری شبکه",
        "ستون فقرات شبکه"
      ],
      "answer": 2,
      "explanation": "در تعریف استاندارد تننباوم، مجموعه لایه‌ها و پروتکل‌های تشکیل‌دهنده یک شبکه، معماری شبکه (Network Architecture) نامیده می‌شود."
    },
    {
      "id": 111,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 35,
      "page": 5,
      "topic": "osi-tcpip",
      "question": "فرستادن بیت های پردازش نشده (خام) روی کانال ارتباطی وظیفه کدام لایه شبکه می باشد؟",
      "options": [
        "لایه فیزیکی",
        "لایه پیوند داده ها",
        "لایه شبکه",
        "لایه انتقال"
      ],
      "answer": 0,
      "explanation": "لایه فیزیکی (Physical Layer) وظیفه ارسال و دریافت بیت‌های خام (صفر و یک) به شکل سیگنال‌های الکتریکی، نوری یا رادیویی روی کانال ارتباطی را بر عهده دارد."
    },
    {
      "id": 112,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 36,
      "page": 5,
      "topic": "physical-datalink",
      "question": "وظیفه \"چگونگی کنترل دستیابی به کانال مشترک\" مربوط به کدام لایه شبکه است؟",
      "options": [
        "لایه فیزیکی",
        "لایه پیوند داده ها",
        "لایه شبکه",
        "لایه انتقال"
      ],
      "answer": 1,
      "explanation": "زیرلایه MAC (Medium Access Control) که بخشی از لایه پیوند داده (Data Link Layer) است، مسئول کنترل دسترسی چند گره به یک کانال ارتباطی مشترک است."
    },
    {
      "id": 113,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 37,
      "page": 5,
      "topic": "application-layer",
      "question": "کدام گزینه یک پروتکل لایه کاربرد می باشد؟",
      "options": [
        "TELNET",
        "TCP",
        "SATNET",
        "ARPANET"
      ],
      "answer": 0,
      "explanation": "پروتکل Telnet یک پروتکل لایه کاربرد (Application Layer) برای ورود و مدیریت ترمینال از راه دور است؛ TCP مربوط به لایه انتقال است.",
      "note": "در PDF اصلی با غلط‌های تایپی «TELENT» و «SATENT» نوشته شده است."
    },
    {
      "id": 114,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 38,
      "page": 5,
      "topic": "physical-datalink",
      "question": "علت اصلی بهم تابیده شدن سیم ها در کابل جفت تابیده چیست؟",
      "options": [
        "کوتاه شدن طول سیم",
        "کم کردن در صد خطا در کانال",
        "کاهش تداخل الکتریکی سیم های نزدیک به هم",
        "تقویت سیگنال ها"
      ],
      "answer": 2,
      "explanation": "به‌هم‌تابیدن زوج سیم‌ها باعث می‌شود امواج مغناطیسی و نویزهای القایی دو سیم یکدیگر را خنثی کنند و هم‌شنوایی (Crosstalk) و تداخل الکترومغناطیسی کاهش یابد.",
      "note": "در PDF اصلی با غلط املایی «بهم تاییده» تایپ شده است."
    },
    {
      "id": 115,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 39,
      "page": 5,
      "topic": "wireless-network",
      "question": "کدام گزینه ماهواره مدار متوسط می باشد؟",
      "options": [
        "GEO",
        "MEO",
        "LEO",
        "NEO"
      ],
      "answer": 1,
      "explanation": "MEO مخفف Medium Earth Orbit (مدار میانی زمین) است؛ GEO مدار زمین‌ثابت (بالا) و LEO مدار پایین زمین است."
    },
    {
      "id": 116,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 40,
      "page": 5,
      "topic": "wireless-network",
      "question": "کدام گزینه از ویژگی های ماهواره های مدار پایین نمی باشد؟",
      "options": [
        "زیاد بودن سرعت گردش",
        "ارتفاع کم",
        "بازگشت سریع سیگنال ارسالی",
        "نیاز به توان زیاد"
      ],
      "answer": 3,
      "explanation": "ماهواره‌های مدار پایین (LEO) به دلیل نزدیکی به سطح زمین تأخیر رفت‌وبرگشت کمی دارند و برای برقراری ارتباط نیاز به توان ارسال زیاد ندارند (برخلاف ماهواره‌های GEO)."
    },
    {
      "id": 117,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 41,
      "page": 5,
      "topic": "physical-datalink",
      "question": "عبارت \"تعداد نمونه های ارسالی در ثانیه\" معرف کدام واحد در شبکه کامپیوتری است؟",
      "options": [
        "نرخ بیتی",
        "نرخ باود",
        "نرخ مدولاسیون",
        "نرخ تسهیم"
      ],
      "answer": 1,
      "explanation": "نرخ باود (Baud Rate یا Symbol Rate) تعداد تغییرات سیگنال یا نمونه‌های ارسالی در ثانیه را نشان می‌دهد؛ نرخ بیتی تعداد بیت‌های ارسالی در ثانیه است."
    },
    {
      "id": 118,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 42,
      "page": 5,
      "topic": "osi-tcpip",
      "question": "کدام نوع راه گزینی به برقراری تماس نیاز دارد؟",
      "options": [
        "راه گزینی مداری",
        "راه گزینی بسته ای",
        "راگزینی پیام",
        "راه گزینی داده گرام"
      ],
      "answer": 0,
      "explanation": "در راه‌گزینی مداری (Circuit Switching) پیش از انتقال داده، باید یک مسیر اختصاصی از طریق فاز برقراری تماس (Call Setup) ایجاد و رزرو شود."
    },
    {
      "id": 119,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 43,
      "page": 6,
      "topic": "osi-tcpip",
      "question": "کدام گزینه در رابطه به پهنای باند موجود در راه گزینی بسته ای صحیح می باشد؟",
      "options": [
        "متغیر",
        "ثابت",
        "صفر",
        "زیاد"
      ],
      "answer": 0,
      "explanation": "در راه‌گزینی بسته‌ای (Packet Switching)، منابع لینک به صورت اشتراکی و پویا مصرف می‌شوند؛ بنابراین پهنای باند در دسترس هر جریان متغیر است."
    },
    {
      "id": 120,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 44,
      "page": 6,
      "topic": "physical-datalink",
      "question": "کدام گزینه جزء خدمات ارائه شده لایه پیوند داده به لایه شبکه نمی باشد؟",
      "options": [
        "خدمات بی اتصال بدون اعلام وصول",
        "خدمات بی اتصال با اعلام وصول",
        "خدمات اتصال گرای بدون اعلام وصول",
        "خدمات اتصال گرای با اعلام وصول"
      ],
      "answer": 2,
      "explanation": "سه نوع خدمت لایه پیوند داده (طبق تننباوم) عبارتند از: بی‌اتصال بدون تأیید، بی‌اتصال با تأیید و اتصال‌گرای با تأیید. خدمت «اتصال‌گرای بدون اعلام وصول» وجود ندارد.",
      "note": "در PDF اصلی با غلط املایی «آرایه شده» تایپ شده است."
    },
    {
      "id": 121,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 45,
      "page": 6,
      "topic": "physical-datalink",
      "question": "برای یافتن d خطای کد به چه فاصله ای همینگی نیاز است؟",
      "options": [
        "d",
        "d+1",
        "d+2",
        "2d+1"
      ],
      "answer": 1,
      "explanation": "برای تشخیص (یافتن) حداکثر d خطای تکی در یک کد، فاصله همینگ حداقل باید d+1 باشد (و برای تصحیح d خطا، حداقل 2d+1 لازم است)."
    },
    {
      "id": 122,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 46,
      "page": 6,
      "topic": "physical-datalink",
      "question": "کارایی کانال در الوهای برهه ای نسبت به الوهای محض چگونه است؟",
      "options": [
        "2 برابر",
        "1 برابر",
        "1/2 برابر",
        "e برابر"
      ],
      "answer": 0,
      "explanation": "حداکثر بازده Slotted ALOHA برابر 1/e ≈ 0.368 و حداکثر بازده Pure ALOHA برابر 1/(2e) ≈ 0.184 است؛ بنابراین کارایی آلوهای برهه‌ای دقیقاً ۲ برابر آلوهای محض است."
    },
    {
      "id": 123,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 47,
      "page": 6,
      "topic": "physical-datalink",
      "question": "کدام دوره جزء دوره های پروتکل CSMA/CD نمی باشد؟",
      "options": [
        "دوره رقابت",
        "دوره بیکار",
        "دوره انتقال",
        "دوره دریافت"
      ],
      "answer": 3,
      "explanation": "در تحلیل پروتکل CSMA/CD سه دوره اصلی وجود دارد: دوره رقابت (Contention)، دوره انتقال (Transmission) و دوره بیکار (Idle)."
    },
    {
      "id": 124,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 48,
      "page": 6,
      "topic": "wireless-network",
      "question": "کدام روش دستیابی چندگانه به رسانه زیر در شبکه های بی سیم استفاده می شود؟",
      "options": [
        "Pure ALOHA",
        "Slotted ALOHA",
        "MACA",
        "Bitmap"
      ],
      "answer": 2,
      "explanation": "پروتکل MACA (Multiple Access with Collision Avoidance) با استفاده از فریم‌های RTS و CTS برای مقابله با مشکل ایستگاه پنهان در شبکه‌های بی‌سیم طراحی شده است."
    },
    {
      "id": 125,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 49,
      "page": 6,
      "topic": "physical-datalink",
      "question": "نوع کابل در کابل کشی اترنت 10Base-T چیست؟",
      "options": [
        "زوج سیم بهم تابیده",
        "فیبرنوری",
        "کواکسیال ضخیم",
        "کواکسیال نازک"
      ],
      "answer": 0,
      "explanation": "حرف T در استاندارد 10Base-T به معنای Twisted Pair (کابل زوج سیم به‌هم‌تابیده) با سرعت 10 مگابیت بر ثانیه در انتقال باند پایه است."
    },
    {
      "id": 126,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 50,
      "page": 6,
      "topic": "physical-datalink",
      "question": "بزرگترین مزیت شبکه های اترنت 10Base-T چیست؟",
      "options": [
        "ارزان ترین سیستم",
        "عدم نیاز به هاب",
        "پیاده سازی ساده",
        "بهترین انتخاب برای مابین ساختمان ها"
      ],
      "answer": 1,
      "explanation": "کلید زیرخط‌دار PDF گزینه ۲ (عدم نیاز به هاب) است که از نظر علمی اشتباه است؛ اترنت 10Base-T از توپولوژی ستاره‌ای استفاده می‌کند و الزاماً به هاب/سوئیچ نیاز دارد. مزیت واقعی آن سادگی پیاده‌سازی و عیب‌یابی (گزینه ۳) است.",
      "note": "خطای قطعی در کلید PDF: گزینه ۲ (عدم نیاز به هاب) زیرخط دارد که نادرست است؛ 10Base-T به هاب نیاز دارد و پاسخ علمی صحیح گزینه ۳ (پیاده‌سازی ساده) است."
    },
    {
      "id": 127,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 51,
      "page": 6,
      "topic": "physical-datalink",
      "question": "بایت SOF (بایت هشتم Preamble) در قالب فریم اترنت با استاندارد IEEE802.3 چه وظیفه ای دارد؟",
      "options": [
        "مشخص کننده آدرس مبدا",
        "مشخص کننده آدرس مقصد",
        "مشخص کننده طول فریم",
        "مشخص کننده ابتدای فریم"
      ],
      "answer": 3,
      "explanation": "بایت هشتم (SFD / SOF - Start Frame Delimiter) با الگوی 10101011 دقیقاً شروع رسمی فریم اترنت (ابتدای فیلد آدرس مقصد) را برای گیرنده مشخص می‌کند."
    },
    {
      "id": 128,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 52,
      "page": 7,
      "topic": "physical-datalink",
      "question": "استاندارد IEEE802.3U معرف کدام نوع اترنت است؟",
      "options": [
        "اترنت جدید",
        "اترنت سریع",
        "اترنت گیگابایت",
        "اترنت گیگا بیت"
      ],
      "answer": 1,
      "explanation": "استاندارد IEEE 802.3u معرف اترنت سریع (Fast Ethernet) با سرعت 100 مگابیت بر ثانیه است.",
      "note": "در PDF اصلی گزینه‌های ۳ و ۴ تکراری (با اختلاف فاصله) چاپ شده‌اند."
    },
    {
      "id": 129,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 53,
      "page": 7,
      "topic": "wireless-network",
      "question": "پل ارتباطی بین شبکه های محلی سیمی (LAN) و بی سیم (WLAN) چیست؟",
      "options": [
        "ACCESS POINT",
        "BRIDGE",
        "HUB",
        "ROUTER"
      ],
      "answer": 0,
      "explanation": "اکسس‌پوینت (Access Point) نقش پل ارتباطی میان ایستگاه‌های بی‌سیم (WLAN) و زیرساخت شبکه محلی سیمی (LAN) را ایفا می‌کند.",
      "note": "در PDF اصلی گزینه ۲ با غلط تایپی «BIRDGE» چاپ شده است."
    },
    {
      "id": 130,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 54,
      "page": 7,
      "topic": "network-ip-subnetting",
      "question": "در کدام زیر شبکه به تنظیم مدار نیاز نیست؟",
      "options": [
        "زیر شبکه داده گرام",
        "زیر شبکه مدار مجازی",
        "زیر شبکه مداری",
        "زیر شبکه پیامی"
      ],
      "answer": 0,
      "explanation": "در زیرشبکه داده‌گرام (Datagram Subnet) مانند شبکه IP، هیچ مداری از پیش تنظیم نمی‌شود و هر بسته به صورت مستقل مسیریابی می‌شود."
    },
    {
      "id": 131,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 55,
      "page": 7,
      "topic": "routing",
      "question": "در زیر شبکه مدار مجازی، مسیریابی چگونه انجام می شود؟",
      "options": [
        "هر بسته به طور مستقل مسیریابی می شود.",
        "همواره در حال مسیریابی و انتخاب مسیر بهینه می باشد.",
        "مسیر فقط یک بار و آن هم در هنگام تنظیم مدار مجازی انتخاب می شود.",
        "بستگی به تعداد مسیریاب ها دارد."
      ],
      "answer": 2,
      "explanation": "در شبکه‌های مدار مجازی (Virtual Circuit)، مسیر تنها یک‌بار در فاز برقراری ارتباط تعیین می‌شود و سپس تمامی بسته‌های همان اتصال از همان مسیر عبور می‌کنند."
    },
    {
      "id": 132,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 56,
      "page": 7,
      "topic": "routing",
      "question": "کدام الگوریتم مسیریابی زیر مبتنی بر الگوریتم دایجسترا است؟",
      "options": [
        "سلسله مراتبی",
        "سیل آسا",
        "کوتاه ترین مسیر",
        "بردار فاصله"
      ],
      "answer": 2,
      "explanation": "مسیریابی کوتاه‌ترین مسیر (Shortest Path / Link-State) از الگوریتم دایکسترا (Dijkstra) برای یافتن کم‌هزینه‌ترین مسیر بین گره‌ها استفاده می‌کند.",
      "note": "در PDF اصلی گزینه ۱ با غلط تایپی «سلسه مراتبی» چاپ شده است."
    },
    {
      "id": 133,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 57,
      "page": 7,
      "topic": "routing",
      "question": "در کدام الگوریتم مسیریابی، بسته ورودی روی تمام خطوط خروجی فرستاده میشود؟",
      "options": [
        "دایجسترا",
        "بردار فاصله",
        "سیل آسا",
        "سلسله مراتبی"
      ],
      "answer": 2,
      "explanation": "در الگوریتم مسیریابی سیل‌آسا (Flooding)، هر بسته ورودی بر روی تمام خطوط خروجی روتر (به جز خطی که از آن وارد شده) تکثیر و ارسال می‌شود."
    },
    {
      "id": 134,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 58,
      "page": 7,
      "topic": "network-ip-subnetting",
      "question": "آدرس های IP که برای Loop back کردن استفاده می شوند با چه عددی شروع می شوند؟",
      "options": [
        "صفر",
        "1",
        "128",
        "127"
      ],
      "answer": 3,
      "explanation": "رنج آدرس‌های 127.0.0.0/8 (معروف‌ترین آن‌ها 127.0.0.1) در IPv4 برای تست و ارجاع داخلی (Loopback) رزرو شده است."
    },
    {
      "id": 135,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 59,
      "page": 7,
      "topic": "routing",
      "question": "کدام پروتکل مسیریابی درون یک AS را برعهده دارد؟",
      "options": [
        "BOOTP",
        "DHCP",
        "OSPF",
        "BGP"
      ],
      "answer": 2,
      "explanation": "پروتکل OSPF یک پروتکل مسیریابی درون‌سامانه‌ای (IGP / Intra-AS) از نوع Link-State است؛ BGP برای مسیریابی میان سامانه‌های مستقل (Inter-AS) به کار می‌رود."
    },
    {
      "id": 136,
      "exam": 3,
      "source": "60 soal..pdf",
      "qNum": 60,
      "page": 7,
      "topic": "network-ip-subnetting",
      "question": "عملکرد پیام ECHO در پروتکل ICMP کدام است؟",
      "options": [
        "بسته دعوت به آرامش",
        "در خواست از ماشین تا اگر فعال است، پاسخ دهد.",
        "به پایان رسیدن زمان حیات بسته",
        "نامعتبر بودن پیام."
      ],
      "answer": 1,
      "explanation": "پیام Echo Request در پروتکل ICMP (مبنای دستور ping) برای بررسی در دسترس و فعال بودن یک میزبان مقصد ارسال می‌شود تا در صورت فعال بودن با Echo Reply پاسخ دهد.",
      "note": "کلید در PDF علامت نخورده بود؛ پاسخ علمی قرار داده شد."
    },
    {
      "id": 137,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 1,
      "page": 1,
      "topic": "physical-datalink",
      "question": "برای دسترسی به اینترنت کابلی چه نوع مودمی لازم است؟",
      "options": [
        "مودم dial up",
        "مودم کابلی",
        "مودم DSL",
        "مودم خارجی"
      ],
      "answer": 1,
      "explanation": "برای اتصال به اینترنت کابلی (Cable Internet) که از زیرساخت تلویزیون کابلی و کابل کواکسیال استفاده می‌کند، به مودم کابلی (Cable Modem) نیاز است."
    },
    {
      "id": 138,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 2,
      "page": 1,
      "topic": "wireless-network",
      "question": "فاصله زیاد ماهواره LEO از ایستگاه زمینی چه عارضه‌ای را به همراه دارد؟",
      "options": [
        "تاخیر انتشار سیگنال",
        "افت شدید سیگنال",
        "تغییر محور کانونی ماهواره",
        "افت شدید سیگنال و تغییر محور کانونی ماهواره"
      ],
      "answer": 0,
      "explanation": "فاصله فیزیکی بین ایستگاه زمینی و ماهواره باعث افزایش تاخیر انتشار سیگنال (Propagation Delay) می‌شود؛ البته ماهواره‌های مدار نزدیک (LEO) نسبت به GEO تاخیر انتشار بسیار کمتری دارند.",
      "note": "کلید PDF گزینه ۱ است. به طور دقیق، فاصله ماهواره تا ایستگاه زمینی هم باعث تاخیر انتشار و هم تضعیف سیگنال می‌شود، اما در مقایسه، ماهواره LEO نسبت به GEO فاصله و تاخیر کمتری دارد."
    },
    {
      "id": 139,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 3,
      "page": 1,
      "topic": "physical-datalink",
      "question": "در سوئیچینگ بسته‌ای اگر یک سیستم انتهایی بسته‌ای 100 بیت بر ثانیه ارسال کند، زمان انتقال بسته چند ثانیه می‌شود؟",
      "options": [
        "100",
        "1",
        "10",
        "01"
      ],
      "answer": 2,
      "explanation": "زمان انتقال بسته از رابطه L / R (طول بسته تقسیم بر نرخ انتقال لینک) به دست می‌آید؛ طبق کلید PDF گزینه ۳ (10) انتخاب شده است.",
      "note": "صورت سؤال ناقص است و مقدار طول بسته و نرخ انتقال لینک جداگانه ذکر نشده است (احتمالاً منظور بسته ۱۰۰۰ بیتی با نرخ ۱۰۰ بیت بر ثانیه بوده)؛ همچنین گزینه ۴ به‌صورت «01» درج شده که احتمالاً خطای تایپی «0.1» است."
    },
    {
      "id": 140,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 4,
      "page": 1,
      "topic": "physical-datalink",
      "question": "تاخیر انتقال تابعی از چیست؟",
      "options": [
        "طول صف و تغییرات طول صف",
        "از تاخیر انتشار لینک",
        "از تاخیر صف و طول بسته",
        "از طول بسته و نرخ انتقال لینک"
      ],
      "answer": 3,
      "explanation": "تاخیر انتقال (Transmission Delay) برابر با نسبت طول بسته (L) به نرخ انتقال لینک (R) یعنی L/R است و تنها به این دو پارامتر وابسته است."
    },
    {
      "id": 141,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 5,
      "page": 1,
      "topic": "transport-layer",
      "question": "سوکت رابط بین لایه کاربرد و انتقال، در یک میزبان چه نام دارد؟",
      "options": [
        "رابط برنامه نویسی کاربردی",
        "پورت",
        "پروتکل ARP",
        "پروتکل TCP"
      ],
      "answer": 0,
      "explanation": "سوکت (Socket) به‌عنوان رابط برنامه‌نویسی کاربردی (API) بین لایه کاربرد و لایه انتقال در یک میزبان عمل می‌کند تا پردازش‌ها بتوانند داده ارسال و دریافت کنند.",
      "note": "در PDF واژه «پروتکل» در گزینه‌های ۳ و ۴ به‌صورت «پروتکا» تایپ شده است."
    },
    {
      "id": 142,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 6,
      "page": 1,
      "topic": "application-layer",
      "question": "کاربردهایی که دارای نیازمندی‌های بازه عملیاتی هستند چه نام دارند؟",
      "options": [
        "حساس به تاخیر",
        "حساس به پهنای باند",
        "مبتنی بر کیفیت سرویس",
        "مفید به بازه عملیاتی"
      ],
      "answer": 1,
      "explanation": "در طبقه‌بندی نیازمندی‌های کاربردهای شبکه (مانند کتاب Kurose-Ross)، کاربردهایی که به نرخ گذردهی یا بازه عملیاتی (Throughput) مشخصی نیاز دارند، حساس به پهنای باند (Bandwidth-Sensitive) نامیده می‌شوند."
    },
    {
      "id": 143,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 7,
      "page": 1,
      "topic": "transport-layer",
      "question": "کدام گزینه صحیح است؟",
      "options": [
        "در UDP عملیات مولتی پلکس و دی مالتی پلکس انجام نمی‌شود",
        "DNS نمونه‌ای از یک پروتکل لایه کاربرد است که معمولاً از UDP استفاده می‌کند.",
        "UDP تمام وظایف لایه انتقال را می‌تواند انجام دهد.",
        "همه موارد"
      ],
      "answer": 1,
      "explanation": "پروتکل DNS برای پرس‌وجوهای سبک و سریع لایه کاربرد معمولاً از پروتکل بدون اتصال UDP (پورت 53) استفاده می‌کند. در UDP نیز عملیات مولتی‌پلکس و دی‌مالتی‌پلکس از طریق شماره پورت انجام می‌شود و قابلیت‌هایی مثل تحویل مطمئن و کنترل ازدحام ندارد.",
      "note": "در PDF نام پروتکل UDP در گزینه‌های ۱ تا ۳ به‌اشتباه «UPD» تایپ شده است."
    },
    {
      "id": 144,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 8,
      "page": 2,
      "topic": "osi-tcpip",
      "question": "«ویژگی مشترک» لایه انتقال و پیوند داده و کاربرد چیست؟",
      "options": [
        "برقراری مسیر اتصال گرا",
        "پیاده سازی انتقال داده مطمئن",
        "برقراری مسیر بدون اتصال",
        "ویژگی مشترکی ندارند"
      ],
      "answer": 1,
      "explanation": "انتقال داده مطمئن (Reliable Data Transfer) مفهومی است که می‌تواند در لایه‌های مختلفی از جمله پیوند داده، انتقال (مانند TCP) و حتی لایه کاربرد پیاده‌سازی شود.",
      "note": "در PDF واژه «مشترکی» در گزینه ۴ به‌صورت «مشتکی» تایپ شده است."
    },
    {
      "id": 145,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 9,
      "page": 2,
      "topic": "application-layer",
      "question": "در معماری P2P زمان توزیع چیست؟",
      "options": [
        "زمانی که سیستم‌های همتا ساعت‌شان را با هم هماهنگ می‌کنند",
        "مدت زمانی که هر سیستم در حال دریافت یک کپی از فایل است",
        "زمان شروع کپی برای اولین همتا",
        "زمانی که طول می‌کشد تا یک کپی از فایل، به همه N همتا برسد"
      ],
      "answer": 3,
      "explanation": "در تحلیل کارایی معماری‌های کلاینت-سرور و P2P، زمان توزیع (Distribution Time) برابر مدت زمانی است که طول می‌کشد یک نسخه از فایل به تمامی N همتا (peer) برسد.",
      "note": "در PDF واژه «از» در گزینه ۴ به‌صورت «ار» تایپ شده است."
    },
    {
      "id": 146,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 10,
      "page": 2,
      "topic": "transport-layer",
      "question": "کدام گزینه در خصوص TCP صحیح است؟ الف- کنترل ازدحام در TCP به طور کلی سرویسی برای اینترنت است. ب- TCP در خصوص صحت داده‌های ارسالی فرستنده تضمین می‌دهد. ج- TCP تنها در خصوص ترتیب درست داده‌های ارسالی فرستنده تضمین می‌دهد.",
      "options": [
        "گزینه الف",
        "گزینه ب",
        "گزینه ج",
        "گزینه الف و ج"
      ],
      "answer": 0,
      "explanation": "کنترل ازدحام در TCP برای محافظت از کل شبکه اینترنت در برابر اشباع و ازدحام طراحی شده است. عبارت ج به‌دلیل واژه «تنها» نادرست است زیرا TCP علاوه بر ترتیب، تحویل مطمئن و بدون خطا را نیز تضمین می‌کند."
    },
    {
      "id": 147,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 11,
      "page": 2,
      "topic": "application-layer",
      "question": "کدام گزینه در خصوص فرامین FTP صحیح است؟",
      "options": [
        "به منظور تامین فرامین پشت سر هم یک Carriage Return و یک Line Feed به هر فرمان پایان می‌دهد",
        "هر فرمان شامل چهار کاراکتر ASCII با حروف کوچک است",
        "هر فرمان شامل چهار کاراکتر ASCII با حروف کوچک و تعدادی آرگومان الزامی است",
        "فرمان PETR برای ذخیره یک فایل در دایرکتوری استفاده می‌شود"
      ],
      "answer": 0,
      "explanation": "در پروتکل FTP هر فرمان و پاسخ کنترلی با دنباله CRLF (Carriage Return و Line Feed) پایان می‌یابد تا مرز فرامین متوالی مشخص شود. فرامین FTP از حروف بزرگ ASCII تشکیل شده‌اند (و دستور ذخیره فایل STOR است نه PETR/RETR).",
      "note": "در PDF واژه‌های Carriage به‌صورت cariage، ASCII به‌صورت ADCII و فرمان RETR/STOR به‌صورت PETR تایپ شده‌اند."
    },
    {
      "id": 148,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 12,
      "page": 2,
      "topic": "transport-layer",
      "question": "حداکثر اندازه سگمنت (MSS) چگونه مشخص می‌شود؟",
      "options": [
        "در ابتدا با تعیین طول بزرگترین فریم لایه پیوند که می‌تواند توسط میزبان فرستنده ارسال شود، تعیین می‌گردد.",
        "در ابتدا با تعیین طول کوچکترین فریم لایه پیوند که می‌تواند توسط میزبان فرستنده ارسال شود، تعیین می‌گردد.",
        "در ابتدا با تعیین طول بزرگترین فریم لایه پیوند که می‌تواند توسط میزبان فرستنده دریافت شود، تعیین می‌گردد.",
        "در ابتدا با تعیین طول کوچکترین فریم لایه پیوند که می‌تواند توسط میزبان فرستنده دریافت شود، تعیین می‌گردد."
      ],
      "answer": 0,
      "explanation": "حداکثر اندازه سگمنت (MSS) بر اساس بزرگترین فریم لایه پیوند قابل ارسال توسط میزبان فرستنده (MTU محلی) و کسر اندازه سرآیندهای IP و TCP تعیین می‌شود."
    },
    {
      "id": 149,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 13,
      "page": 3,
      "topic": "network-ip-subnetting",
      "question": "کار «زمان‌بند بسته» در پورت خروجی چیست؟",
      "options": [
        "بسته‌ها را بر اساس مسیر خروجی صف‌بندی کند.",
        "زمان ارسال یک بسته از میان بسته‌هایی که برای انتقال در صف هستند را محاسبه نماید.",
        "یک بسته از میان بسته‌هایی که برای انتقال در صف هستند انتخاب نماید",
        "بسته‌ها را از لحاظ امنیتی کنترل کند"
      ],
      "answer": 2,
      "explanation": "زمان‌بند بسته (Packet Scheduler) در پورت خروجی مسیریاب وظیفه دارد بر اساس سیاست صف‌بندی (مانند FIFO، اولویت یا WFQ) بسته بعدی را برای ارسال از میان بسته‌های موجود در صف انتخاب کند."
    },
    {
      "id": 150,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 14,
      "page": 3,
      "topic": "application-layer",
      "question": "چه نوع کاربردهایی حساس به پهنای باند هستند؟",
      "options": [
        "نوع کاربردهایی که دارای نیازمندی‌های بازه عملیاتی هستند",
        "کاربردهایی که دارای نیازمندی‌های کیفیت سرویس حداقلی هستند",
        "کاربردهایی که حداقل تاخیر نیاز دارند",
        "کاربردهایی که باید حداکثر پهنای باند شبکه به آن‌ها تخصیص یابد."
      ],
      "answer": 0,
      "explanation": "کاربردهای حساس به پهنای باند (Bandwidth-Sensitive) مانند کاربردهای چندرسانه‌ای بلادرنگ، نیازمند حداقل نرخ بازه عملیاتی (Throughput) مشخص برای عملکرد مطلوب هستند."
    },
    {
      "id": 151,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 15,
      "page": 3,
      "topic": "application-layer",
      "question": "چرا HTTP یک پروتکل بدون حالت است؟",
      "options": [
        "چون سرور HTTP حالت آینده را پیش‌بینی نمی‌کند",
        "چون سرور HTTP هیچ اطلاعاتی درباره کلاینت‌ها نگهداری نمی‌کند.",
        "چون سرور HTTP هیچ اطلاعاتی درباره گذشته خود نگهداری نمی‌کند.",
        "چون اینترنت بدون حالت است"
      ],
      "answer": 1,
      "explanation": "HTTP یک پروتکل Stateless (بدون حالت) است زیرا سرور HTTP هیچ اطلاعاتی درباره کلاینت‌ها و درخواست‌های قبلی آن‌ها میان درخواست‌های متوالی نگهداری نمی‌کند.",
      "note": "در PDF گزینه ۲ با خطای تایپی «درباره کلاینت های نگهداری نمی‌کند» درج شده است."
    },
    {
      "id": 152,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 16,
      "page": 3,
      "topic": "transport-layer",
      "question": "مشکل اساسی در مورد بسته‌های تکراری لایه انتقال چیست و چگونه این مشکل حل می‌شود؟",
      "options": [
        "سرعت شبکه را کم می‌کند - با افزایش پهنای باند شبکه",
        "گیرنده نمی‌تواند بداند که آیا یک بسته ورودی حاوی داده جدید است یا انتقال مجدد - شماره توالی",
        "باعث ایجاد ویروس شبکه می‌شود - ضدویروس به‌روز شده",
        "زمان سرویس‌دهی پردازنده گیرنده را کند می‌کند - افزایش RAM در سیستم گیرنده"
      ],
      "answer": 1,
      "explanation": "در صورت گم‌شدن ACK و ارسال مجدد بسته، گیرنده بدون شماره توالی (Sequence Number) نمی‌تواند تشخیص دهد بسته دریافتی حاوی داده جدید است یا نسخه تکراری؛ شماره توالی این ابهام را برطرف می‌کند."
    },
    {
      "id": 153,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 17,
      "page": 3,
      "topic": "application-layer",
      "question": "کدام گزینه صحیح است؟",
      "options": [
        "محل ذخیره شدن ایمیل در پروتکل POP3 سرویس‌دهنده است.",
        "کوکی‌های یک فایل کوچک اجرائی است",
        "زبان XML محتویات صفحه وب را به صورت ساخت یافته توصیف می‌کند",
        "کوچکی یا بزرگی حروف در نام ناحیه موثر است"
      ],
      "answer": 1,
      "explanation": "بر اساس کلید PDF گزینه ۲ خط کشیده شده است؛ اما از نظر فنی کوکی‌ها فایل‌های متنی کوچک هستند (نه اجرایی)، POP3 ایمیل را به کلاینت دانلود می‌کند، نام‌های دامنه به بزرگی و کوچکی حروف حساس نیستند و این زبان XML است که محتویات صفحه وب را به‌صورت ساخت‌یافته توصیف می‌کند (گزینه ۳).",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۲ است که از نظر فنی نادرست به نظر می‌رسد؛ گزینه صحیح فنی گزینه ۳ است."
    },
    {
      "id": 154,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 18,
      "page": 3,
      "topic": "application-layer",
      "question": "در کدام یک از تکنیک‌های زیر سرویس‌دهنده وب یک ماژول جلودار و K ماژول پردازش‌کننده دارد؟",
      "options": [
        "تکنیک سلسله مراتبی",
        "تکنیک آیینه‌ای کردن",
        "تکنیک حافظه نهان",
        "تکنیک چندریسمانی"
      ],
      "answer": 2,
      "explanation": "در این سؤال (متن برگرفته از کتاب شبکه تننباوم)، گزینه‌ها روی صفحات ۳ و ۴ قرار دارند و زیر گزینه ۳ (تکنیک حافظه نهان) خط کشیده شده است؛ هرچند از نظر فنی وجود یک ماژول جلودار (Front-end) و k ماژول پردازش‌کننده معماری سرور خوشه‌ای/آیینه‌ای یا پردازش موازی را توصیف می‌کند.",
      "note": "ادامه گزینه‌ها در صفحه ۴ است. صورت سؤال دارای خطای تایپی «وبیک... Kوماژول» است و کلید PDF (گزینه ۳) از نظر فنی مشکوک است."
    },
    {
      "id": 155,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 19,
      "page": 4,
      "topic": "application-layer",
      "question": "کدام یک از متدهای HTTP در حال حاضر استفاده نمی‌شود و برای آینده پیش‌بینی شده است؟",
      "options": [
        "CONNECT",
        "GET",
        "OPTIONS",
        "TRACE"
      ],
      "answer": 2,
      "explanation": "در کلید PDF گزینه ۳ (OPTIONS) خط کشیده شده است؛ در برخی منابع قدیمی فارسی ترجمه تننباوم به رزرو بودن آن اشاره شده، اما در HTTP/1.1 مدرن متد OPTIONS به‌طور فعال برای پرس‌وجوی قابلیت‌های سرور و درخواست‌های CORS preflight استفاده می‌شود (و CONNECT نیز برای تونل‌سازی پراکسی به کار می‌رود).",
      "note": "سؤال برگرفته از ویرایش قدیمی کتاب مرجع است؛ در HTTP/1.1 فعلی متد OPTIONS کاربرد فعال دارد."
    },
    {
      "id": 156,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 20,
      "page": 4,
      "topic": "application-layer",
      "question": "برچسب caption در زبان HTML چه عملی را انجام می‌دهد؟",
      "options": [
        "محتویات سرصفحه را مشخص می‌کند",
        "یک تیتر کلی به جدول اضافه می‌کند",
        "محتویات برچسب را وسط صفحه وب قرار می‌دهد",
        "صفحه وب را تعریف می‌کند"
      ],
      "answer": 2,
      "explanation": "کلید PDF گزینه ۳ را مشخص کرده است؛ اما از نظر فنی در استاندارد HTML تگ <caption> برای افزودن عنوان (تیتر کلی) به یک جدول (<table>) استفاده می‌شود (گزینه ۲).",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۳ است که از نظر فنی نادرست است؛ پاسخ صحیح فنی گزینه ۲ است."
    },
    {
      "id": 157,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 21,
      "page": 4,
      "topic": "application-layer",
      "question": "فیلد Received در سرآیند ایمیل‌های با فرمت RFC 822 شامل چه اطلاعاتی می‌باشد؟",
      "options": [
        "نام عامل گیرنده - زمان دریافت پیام",
        "نام عامل فرستنده - تاریخ دریافت پیام",
        "نام عامل گیرنده - نام عامل فرستنده",
        "نام عامل فرستنده - زمان دریافت پیام"
      ],
      "answer": 1,
      "explanation": "فیلد Received در سرآیند RFC 822 برای ردیابی مسیر ایمیل توسط هر سرور میانی اضافه می‌شود و اطلاعاتی درباره عامل ارسال‌کننده/دریافت‌کننده و تاریخ و زمان دریافت پیام را ثبت می‌کند.",
      "note": "در PDF نام فیلد به‌صورت «Recived» تایپ شده است (صحیح: Received)."
    },
    {
      "id": 158,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 22,
      "page": 4,
      "topic": "application-layer",
      "question": "دسته‌بندی و نمایش پیام‌های رسیده برحسب فرستنده ایمیل از قابلیت‌های کدام پروتکل می‌باشد؟",
      "options": [
        "POP3",
        "IMAP",
        "TELNET",
        "SMTP"
      ],
      "answer": 3,
      "explanation": "کلید PDF گزینه ۴ (SMTP) را علامت زده است؛ اما از نظر فنی SMTP پروتکل ارسال ایمیل است و امکانات پیشرفته مدیریت، پوشه‌بندی و دسته‌بندی ایمیل‌های رسیده روی سرور از ویژگی‌های پروتکل IMAP (گزینه ۲) است.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۴ (SMTP) است که از نظر فنی نادرست است؛ پاسخ صحیح فنی گزینه ۲ (IMAP) است."
    },
    {
      "id": 159,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 23,
      "page": 4,
      "topic": "application-layer",
      "question": "اصلی‌ترین وظیفه DNS چیست؟",
      "options": [
        "تبدیل نام ناحیه به رکوردهای منابع",
        "تبدیل نام ناحیه به نام سرویس‌دهنده ناحیه",
        "تبدیل نام ناحیه به نام مستعار",
        "تبدیل نام ناحیه به متن تفسیرشده"
      ],
      "answer": 3,
      "explanation": "کلید PDF گزینه ۴ را مشخص کرده است؛ اما از نظر فنی اصلی‌ترین وظیفه سیستم نام دامنه (DNS) تبدیل نام دامنه/ناحیه به رکوردهای منابع (Resource Records مانند رکورد A برای آدرس IP) است (گزینه ۱).",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۴ است که از نظر فنی نادرست است؛ پاسخ صحیح فنی گزینه ۱ است."
    },
    {
      "id": 160,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 24,
      "page": 4,
      "topic": "application-layer",
      "question": "کدام یک از جملات زیر صحیح است؟",
      "options": [
        "نظام اقتصاد شبکه‌ای وابسته به اشیاء و امور ملموس است",
        "در نظام اقتصادی شبکه‌های جدید به سمت تمرکزگرایی پیش می‌رویم",
        "ارزش از کمیابی پدید می‌آید",
        "برای دستیابی به بیشترین موفقیت ابتدا باید وب را تغذیه کرد"
      ],
      "answer": 1,
      "explanation": "طبق کلید PDF گزینه ۲ انتخاب شده است. این سؤال از مباحث عمومی اقتصاد شبکه‌ای/تجارت الکترونیک در منابع قدیمی است (در اقتصاد شبکه‌ای جدید معمولاً تمرکززدایی و ارزش ناشی از فراوانی/اثر شبکه مطرح می‌شود).",
      "note": "در PDF واژه «سمت» در گزینه ۲ به‌صورت «شمت» تایپ شده است و کلید PDF گزینه ۲ با اصول رایج اقتصاد شبکه‌ای (تمرکززدایی) مغایرت دارد."
    },
    {
      "id": 161,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 25,
      "page": 5,
      "topic": "application-layer",
      "question": "نظام اقتصاد شبکه‌ای از چه سمتی منتقل می‌شود؟",
      "options": [
        "از فضاها به مکان‌ها",
        "از مکان‌ها به فضاها",
        "از اعتماد به اجتماع",
        "از تجارت به اجتماع"
      ],
      "answer": 2,
      "explanation": "کلید PDF گزینه ۳ («از اعتماد به اجتماع») را مشخص کرده است. این سؤال برگرفته از مباحث مفهومی اقتصاد شبکه‌ای است (در متون مرجع معمولاً انتقال از مکان‌های فیزیکی به فضاهای مجازی نیز مطرح می‌شود).",
      "note": "سؤال از مباحث عمومی اقتصاد شبکه‌ای است؛ کلید خط‌کشیده‌شده در PDF گزینه ۳ است."
    },
    {
      "id": 162,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 26,
      "page": 5,
      "topic": "wireless-network",
      "question": "تفاوت WAN بی‌سیم با LAN بی‌سیم در چیست؟",
      "options": [
        "برد بیشتر حجم انتقال داده بیشتر",
        "برد بیشتر حجم انتقال داده کمتر",
        "برد کمتر حجم انتقال داده بیشتر",
        "برد کمتر حجم انتقال داده کمتر"
      ],
      "answer": 3,
      "explanation": "کلید PDF گزینه ۴ را خط کشیده است؛ اما از نظر فنی شبکه‌های گسترده بی‌سیم (WWAN مانند شبکه‌های سلولی) نسبت به شبکه‌های محلی بی‌سیم (WLAN مانند Wi-Fi) برد پوشش بسیار بیشتر و معمولاً نرخ/حجم انتقال داده کمتری دارند (گزینه ۲).",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۴ است که از نظر فنی نادرست است؛ پاسخ صحیح فنی گزینه ۲ است."
    },
    {
      "id": 163,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 27,
      "page": 5,
      "topic": "osi-tcpip",
      "question": "به قواعد برقراری ارتباط بین یک لایه با لایه همتای آن چه می‌گویند؟",
      "options": [
        "واسط",
        "پروتکل",
        "خدمات",
        "معماری شبکه"
      ],
      "answer": 3,
      "explanation": "کلید PDF گزینه ۴ («معماری شبکه») را خط کشیده است؛ اما از نظر فنی مجموعه قواعد و قراردادهای ارتباط بین یک لایه و لایه همتای آن در میزبان دیگر «پروتکل» (Protocol، گزینه ۲) نامیده می‌شود.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۴ است که از نظر فنی نادرست است؛ پاسخ صحیح فنی گزینه ۲ (پروتکل) است."
    },
    {
      "id": 164,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 28,
      "page": 5,
      "topic": "physical-datalink",
      "question": "کنترل دسترسی به رسانه از وظایف کدام لایه است؟",
      "options": [
        "فیزیکی",
        "پیوند داده‌ها",
        "شبکه",
        "انتقال"
      ],
      "answer": 2,
      "explanation": "کلید PDF گزینه ۳ («شبکه») را خط کشیده است؛ اما از نظر فنی کنترل دسترسی به رسانه مشترک (Medium Access Control / MAC) از وظایف زیرلایه MAC در لایه پیوند داده‌ها (گزینه ۲) است.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۳ است که از نظر فنی نادرست است؛ پاسخ صحیح فنی گزینه ۲ (پیوند داده‌ها) است."
    },
    {
      "id": 165,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 29,
      "page": 5,
      "topic": "osi-tcpip",
      "question": "وظیفه سازمان IEEE چیست؟",
      "options": [
        "توسعه و همانندسازی استانداردهای ملی",
        "تعریف و تدوین استانداردهای مخابراتی و ارتباط داده‌ای",
        "تدوین استانداردهای بین‌المللی الکترونیکی و الکتریکی",
        "تحقیق در زمینه فناوری‌های جدید اینترنت"
      ],
      "answer": 2,
      "explanation": "مؤسسه مهندسان برق و الکترونیک (IEEE) یک سازمان بین‌المللی است که استانداردهای حوزه مهندسی برق، الکترونیک و شبکه‌ها (مانند سری 802 شامل اترنت 802.3 و وای‌فای 802.11) را تدوین می‌کند."
    },
    {
      "id": 166,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 30,
      "page": 5,
      "topic": "physical-datalink",
      "question": "کدام همبندی از همبندی‌های شبکه‌های محلی است؟",
      "options": [
        "Bus",
        "STAR",
        "RING",
        "همه موارد"
      ],
      "answer": 1,
      "explanation": "کلید PDF گزینه ۲ (STAR) را خط کشیده است؛ اما از نظر فنی هر سه توپولوژی خطی (Bus)، ستاره‌ای (Star) و حلقوی (Ring) از همبندی‌های شناخته‌شده شبکه‌های محلی (LAN) هستند و گزینه ۴ (همه موارد) کامل و صحیح است.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۲ است؛ پاسخ صحیح فنی گزینه ۴ (همه موارد) است."
    },
    {
      "id": 167,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 31,
      "page": 5,
      "topic": "physical-datalink",
      "question": "هزینه الگوریتم راه‌گزینی مداری بر اساس چیست؟",
      "options": [
        "فاصله",
        "ترافیک",
        "زمان",
        "فاصله و زمان"
      ],
      "answer": 3,
      "explanation": "در راه‌گزینی مداری (Circuit Switching) که یک مسیر فیزیکی اختصاصی برای طول مدت مکالمه یا ارتباط رزرو می‌شود، هزینه معمولاً بر اساس فاصله و مدت زمان برقراری اتصال محاسبه می‌گردد.",
      "note": "در PDF زیر هیچ‌یک از گزینه‌ها خط کشیده نشده است (کلید نامشخص)؛ پاسخ (گزینه ۴) بر اساس دانش فنی انتخاب شده است."
    },
    {
      "id": 168,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 32,
      "page": 5,
      "topic": "physical-datalink",
      "question": "کدام تسهیم‌سازی با الکترونیک دیجیتال کنترل می‌شود؟",
      "options": [
        "FDM",
        "TDM",
        "WDM",
        "FDM, WDM"
      ],
      "answer": 1,
      "explanation": "تسهیم‌سازی تقسیم زمانی (TDM) بر پایه اختصاص بازه‌های زمانی دیجیتال به هر کانال بوده و با مدارهای الکترونیک دیجیتال کنترل می‌شود، در حالی که FDM آنالوگ و WDM نوری است.",
      "note": "در PDF واژه «تسهیم‌سازی» به‌صورت «تسهیل سازی» تایپ شده و زیر هیچ‌یک از گزینه‌ها خط کشیده نشده است (کلید نامشخص)؛ پاسخ (گزینه ۲) بر اساس دانش فنی انتخاب شده است."
    },
    {
      "id": 169,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 33,
      "page": 6,
      "topic": "wireless-network",
      "question": "کدام نوع خدمات برای سیستم‌های بی‌سیم مناسب است؟",
      "options": [
        "اتصال‌گرا با اعلام وصول",
        "غیر اتصال‌گرا با اعلام وصول",
        "اتصال‌گرا بدون اعلام وصول",
        "غیر اتصال‌گرا بدون اعلام وصول"
      ],
      "answer": 1,
      "explanation": "به دلیل نرخ خطای بالای محیط بی‌سیم و نیاز به ارسال مجدد سریع در سطح پیوند داده بدون سربار ایجاد اتصال، خدمت غیر اتصال‌گرا با اعلام وصول (Acknowledged Connectionless) برای سیستم‌های بی‌سیم مناسب است.",
      "note": "در PDF زیر هیچ‌یک از گزینه‌ها خط کشیده نشده است (کلید نامشخص)؛ پاسخ (گزینه ۲) بر اساس دانش فنی انتخاب شده است."
    },
    {
      "id": 170,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 34,
      "page": 6,
      "topic": "physical-datalink",
      "question": "اگر کد همینگ 31 بیت باشد تعداد بیت‌های کنترلی آن چند بیت است؟",
      "options": [
        "5",
        "4",
        "7",
        "6"
      ],
      "answer": 3,
      "explanation": "کلید PDF گزینه ۴ (6) را خط کشیده است؛ اما در کد همینگ برای طول کل 31 بیت با شرط (m + r + 1 ≤ 2^r) داریم 31 + 1 = 32 = 2^5، بنابراین تعداد بیت‌های کنترلی (r) برابر 5 بیت است (گزینه ۱).",
      "note": "در PDF واژه «همینگ» به‌صورت «همینکی» تایپ شده و کلید خط‌کشیده‌شده (گزینه ۴: 6) از نظر ریاضی نادرست است؛ پاسخ صحیح فنی گزینه ۱ (5) است."
    },
    {
      "id": 171,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 35,
      "page": 6,
      "topic": "physical-datalink",
      "question": "زمان قاب برابر است با...",
      "options": [
        "زمان مورد نیاز برای انتقال قابی استاندارد با طول ثابت",
        "طول قاب تقسیم بر سرعت بیت",
        "زمان تولید یک قاب در فرستنده",
        "زمان مورد نیاز برای انتقال قابی استاندارد با طول ثابت و طول قاب تقسیم بر سرعت بیت"
      ],
      "answer": 1,
      "explanation": "زمان قاب (Frame Time یا زمان انتقال یک فریم) برابر است با طول فریم به بیت تقسیم بر نرخ بیت لینک (L / R).",
      "note": "در PDF واژه «برابر» به‌صورت «براب» و «مورد» در گزینه ۱ به‌صورت «مور» تایپ شده است."
    },
    {
      "id": 172,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 36,
      "page": 6,
      "topic": "wireless-network",
      "question": "به اتصال چند piconet چه می‌گویند؟",
      "options": [
        "LAN",
        "PAN",
        "Scatternet",
        "SIG"
      ],
      "answer": 2,
      "explanation": "در استاندارد بلوتوث (IEEE 802.15.1)، اتصال چند پیکونت (Piconet) به یکدیگر از طریق گره‌های مشترک (Bridge) یک شبکه پراکنده‌بافت یا Scatternet می‌سازد."
    },
    {
      "id": 173,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 37,
      "page": 6,
      "topic": "osi-tcpip",
      "question": "کدام لایه پایین‌ترین لایه‌ای است که با انتقال انتها به انتها سروکار دارد؟",
      "options": [
        "فیزیکی",
        "پیوند داده",
        "شبکه",
        "انتقال"
      ],
      "answer": 2,
      "explanation": "کلید PDF گزینه ۳ («شبکه») را خط کشیده است؛ اما در مدل‌های OSI و TCP/IP لایه شبکه انتقال بسته به‌صورت هاپ‌به‌هاب/میزبان‌به‌میزبان را مدیریت می‌کند و پایین‌ترین لایه‌ای که با انتقال انتها به انتها (End-to-End) بین پردازش‌ها سروکار دارد، لایه انتقال (Transport، گزینه ۴) است.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۳ است که از نظر فنی نادرست است؛ پاسخ صحیح فنی گزینه ۴ (انتقال) است. همچنین در انتهای صورت سؤال در PDF عدد اضافه «1» دیده می‌شود."
    },
    {
      "id": 174,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 38,
      "page": 6,
      "topic": "network-ip-subnetting",
      "question": "آدرس IP 127.XX.YY.ZZ به چه منظوری به کار می‌رود؟",
      "options": [
        "پخش همگانی",
        "تست حلقه برگشت",
        "پخش همگانی در شبکه راه دور",
        "راه‌اندازی"
      ],
      "answer": 3,
      "explanation": "کلید PDF گزینه ۴ («راه‌اندازی») را خط کشیده است؛ اما از نظر فنی محدوده آدرس 127.0.0.0/8 برای تست حلقه برگشت (Loopback، گزینه ۲) رزرو شده است و آدرس 0.0.0.0 برای راه‌اندازی به کار می‌رود.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۴ است که از نظر فنی نادرست است؛ پاسخ صحیح فنی گزینه ۲ (تست حلقه برگشت) است."
    },
    {
      "id": 175,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 39,
      "page": 6,
      "topic": "routing",
      "question": "برای مسیریابی بین ASها از چه پروتکلی استفاده می‌شود؟",
      "options": [
        "OSPF",
        "BGP",
        "سیل آسا",
        "مسیریابی حالت پیوند"
      ],
      "answer": 2,
      "explanation": "کلید PDF گزینه ۳ («سیل آسا») را خط کشیده است؛ اما از نظر فنی پروتکل استاندارد مسیریابی بین سیستم‌های مستقل (Inter-AS / Inter-domain) در اینترنت پروتکل BGP (Border Gateway Protocol، گزینه ۲) است.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۳ است که از نظر فنی نادرست است؛ پاسخ صحیح فنی گزینه ۲ (BGP) است."
    },
    {
      "id": 176,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 40,
      "page": 6,
      "topic": "transport-layer",
      "question": "کدام گزینه نشان‌دهنده تکنیک‌های محدود کردن طول عمر بسته‌ها است؟",
      "options": [
        "شمارنده گام، شناسه اتصال",
        "مهرزمانی، آدرس‌های انتقال یکبار مصرف",
        "دقت در طراحی شبکه، شناسه اتصال",
        "شمارنده گام، دقت در طراحی شبکه"
      ],
      "answer": 2,
      "explanation": "کلید PDF گزینه ۳ را خط کشیده است؛ اما در کتاب تننباوم تکنیک‌های اصلی محدود کردن طول عمر بسته‌ها عبارت‌اند از: طراحی دقیق شبکه (Restricted Subnet Design)، شمارنده گام (Hop Counter) و مهرزمانی (Timestamping) که گزینه ۴ دقیق‌تر است.",
      "note": "گزینه ۴ در صفحه ۷ ادامه یافته است؛ کلید خط‌کشیده‌شده در PDF گزینه ۳ است در حالی که پاسخ فنی دقیق‌تر گزینه ۴ است."
    },
    {
      "id": 177,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 41,
      "page": 7,
      "topic": "transport-layer",
      "question": "در روش تاملینسون که برای حذف قطعه‌های تکراری ارائه شده است، کدام گزینه نشان‌دهنده زمان‌هایی است که استفاده مجدد از یک شماره توالی غیرمجاز است؟",
      "options": [
        "دور تسلسل",
        "منطقه ممنوعه",
        "نقطه کار",
        "نقطه پخش"
      ],
      "answer": 2,
      "explanation": "کلید PDF گزینه ۳ («نقطه کار») را خط کشیده است؛ اما در الگوریتم تاملینسون بازه زمانی که در آن استفاده مجدد از شماره توالی به‌دلیل احتمال بقای بسته‌های قدیمی غیرمجاز است، «منطقه ممنوعه» (Forbidden Region، گزینه ۲) نام دارد.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۳ است که از نظر فنی نادرست است؛ پاسخ صحیح فنی گزینه ۲ (منطقه ممنوعه) است."
    },
    {
      "id": 178,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 42,
      "page": 7,
      "topic": "transport-layer",
      "question": "کدام گزینه صحیح است؟",
      "options": [
        "کنترل ازدحام وظیفه مشترک لایه‌های انتقال و شبکه است",
        "ازدحام در لایه انتقال تشخیص داده می‌شود",
        "علت اصلی ازدحام ترافیک ارسالی از لایه کاربرد به لایه انتقال است",
        "اینترنت از لحاظ کنترل ازدحام وابستگی زیادی به لایه شبکه دارد"
      ],
      "answer": 3,
      "explanation": "کلید PDF گزینه ۴ را خط کشیده است؛ اما از نظر فنی کنترل ازدحام وظیفه مشترک لایه‌های انتقال و شبکه است (گزینه ۱) و در اینترنت TCP بخش عمده کنترل ازدحام را در لایه انتقال (انتها به انتها) انجام می‌دهد.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۴ است که از نظر فنی محل بحث/نادرست است؛ گزینه ۱ صحیح‌تر است."
    },
    {
      "id": 179,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 43,
      "page": 7,
      "topic": "transport-layer",
      "question": "در پروتکل TCP از تایمر TIME_WAIT به چه منظوری استفاده می‌شود؟",
      "options": [
        "پیشگیری از بن‌بست",
        "ارسال مجدد قطعاتی که تایمر آن‌ها منقضی شده است",
        "وقتی یک اتصال قطع می‌شود بسته‌های ایجاد شده توسط آن از بین بروند",
        "فعال نگه داشتن یک اتصال"
      ],
      "answer": 0,
      "explanation": "کلید PDF گزینه ۱ («پیشگیری از بن‌بست») را خط کشیده است؛ اما در استاندارد TCP هدف از وضعیت و تایمر TIME_WAIT (به مدت 2MSL) آن است که پس از بستن اتصال، تمام بسته‌های سرگردان قدیمی در شبکه از بین بروند و تداخلی با اتصال جدید ایجاد نکنند (گزینه ۳).",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۱ است که از نظر فنی نادرست است؛ پاسخ صحیح فنی گزینه ۳ است."
    },
    {
      "id": 180,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 44,
      "page": 7,
      "topic": "cryptography-pki",
      "question": "کدام گزینه در رابطه با سیستم ایمیل امن PGP صحیح است؟",
      "options": [
        "PGP برای رمزگذاری از الگوریتم IDEA در حالت شمارنده استفاده می‌کند",
        "PGP از فشرده‌سازی متن پشتیبانی می‌کند اما امکانی برای ارسال ایمیل ندارد",
        "در PGP برای مدیریت کلید از RSA و برای یکپارچگی داده از SHA استفاده می‌شود",
        "PGP ابتدا پیام ارسالی را با کلید خصوصی امضا و سپس آن را با یک تابع درهم‌سازی، درهم می‌کند"
      ],
      "answer": 1,
      "explanation": "کلید PDF گزینه ۲ را خط کشیده است. PGP پیام را فشرده (ZIP) و رمزگذاری می‌کند و خودش پروتکل انتقال ایمیل ندارد (ارسال از طریق SMTP انجام می‌شود)؛ البته گزینه ۳ نیز درباره استفاده از RSA و SHA در PGP صحیح است (و در امضا ابتدا درهم‌سازی سپس امضا انجام می‌شود).",
      "note": "در PDF گزینه ۳ دارای خطای تایپی «می شو» به‌جای «می‌شود» است؛ گزینه ۲ و گزینه ۳ هر دو می‌توانند صحیح تلقی شوند."
    },
    {
      "id": 181,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 45,
      "page": 7,
      "topic": "network-security-attacks",
      "question": "کدام گزینه نشان‌دهنده یک حافظه نهان مسموم در سرویس‌دهنده های نام ناحیه DNS است؟",
      "options": [
        "حافظه نهان با آدرس‌های IP تکراری",
        "حافظه نهان با آدرس‌های IP جعلی",
        "حافظه نهان با نام ناحیه تکراری",
        "حافظه نهان با نام ناحیه جعلی"
      ],
      "answer": 0,
      "explanation": "کلید PDF گزینه ۱ را خط کشیده است؛ اما حمله مسموم‌سازی حافظه نهان DNS (DNS Cache Poisoning) به تزریق و ذخیره شدن آدرس‌های IP جعلی (گزینه ۲) در حافظه نهان سرور DNS اشاره دارد.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۱ است که از نظر فنی نادرست است؛ پاسخ صحیح فنی گزینه ۲ (آدرس‌های IP جعلی) است."
    },
    {
      "id": 182,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 46,
      "page": 8,
      "topic": "cryptography-pki",
      "question": "در لایه سوکت امن SSL برای انتقال داده، پس از مرحله قطعه‌سازی کدام یک از مراحل زیر انجام می‌گیرد؟",
      "options": [
        "اضافه کردن کد احرازهویت",
        "رمزگذاری",
        "فشرده‌سازی",
        "اضافه کردن سرآیند"
      ],
      "answer": 0,
      "explanation": "کلید PDF گزینه ۱ را خط کشیده است؛ اما در پروتکل رکورد SSL ترتیب دقیق مراحل عبارت است از: ۱- قطعه‌سازی (Fragmentation)، ۲- فشرده‌سازی (Compression، گزینه ۳)، ۳- افزودن کد احراز هویت پیام (MAC)، ۴- رمزگذاری و ۵- افزودن سرآیند.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۱ است که از نظر فنی نادرست است؛ پاسخ صحیح فنی گزینه ۳ (فشرده‌سازی) است."
    },
    {
      "id": 183,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 47,
      "page": 8,
      "topic": "cryptography-pki",
      "question": "کدام گزینه معرف سیستم مایکروسافت برای بررسی اعتبار کنترل‌های ActiveX است؟",
      "options": [
        "قالب شنی",
        "کد موثق",
        "ناظر امنیت",
        "کیوبیت"
      ],
      "answer": 1,
      "explanation": "فناوری امضای دیجیتال مایکروسافت برای بررسی هویت ناشر و اعتبار کنترل‌های ActiveX و کدهای دانلودی، Authenticode (کد موثق) نام دارد.",
      "note": "در PDF زیر هیچ‌یک از گزینه‌ها خط کشیده نشده است (کلید نامشخص)؛ پاسخ (گزینه ۲: کد موثق / Authenticode) بر اساس دانش فنی انتخاب شده است."
    },
    {
      "id": 184,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 48,
      "page": 8,
      "topic": "application-layer",
      "question": "در ویدئوی دیجیتال وقتی یک ویدئوی خط‌درمیانی با سرعت زیاد بر روی نمایشگر در می‌آید در جاهایی که تغییر رنگ شدید و ناگهانی وجود دارد خطوط کوتاه افقی دیده خواهد شد؛ این پدیده معرف کدام گزینه است؟",
      "options": [
        "نسبت ظاهری",
        "نویز کوانتش",
        "شانه‌زنی",
        "پرش"
      ],
      "answer": 1,
      "explanation": "کلید PDF گزینه ۲ («نویز کوانتش») را خط کشیده است؛ اما پدید آمدن خطوط افقی دندانه‌دار در صحنه‌های سریع ویدئوی خط‌درمیانی (Interlaced) «شانه‌زنی» (Combing، گزینه ۳) نامیده می‌شود.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۲ است که از نظر فنی نادرست است؛ پاسخ صحیح فنی گزینه ۳ (شانه‌زنی) است."
    },
    {
      "id": 185,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 49,
      "page": 8,
      "topic": "application-layer",
      "question": "فشرده‌سازی ویدئو در کدگذاری MPEG با بهره‌گیری از کدام گزینه انجام می‌شود؟",
      "options": [
        "افزونگی فضایی و زمانی",
        "ماسک فرکانسی و زمانی",
        "تاخیر و لرزش",
        "محوشدگی و جاگذاری"
      ],
      "answer": 1,
      "explanation": "کلید PDF گزینه ۲ («ماسک فرکانسی و زمانی») را خط کشیده است؛ اما ماسک فرکانسی و زمانی مربوط به فشرده‌سازی صدا (مثل MP3) است و فشرده‌سازی ویدئو در MPEG با حذف «افزونگی فضایی و زمانی» (گزینه ۱) انجام می‌شود.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۲ است که از نظر فنی نادرست است؛ پاسخ صحیح فنی گزینه ۱ (افزونگی فضایی و زمانی) است."
    },
    {
      "id": 186,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 50,
      "page": 8,
      "topic": "application-layer",
      "question": "کدام گزینه صحیح است؟",
      "options": [
        "قابلیت جابه‌جایی برنامه‌های جاوا-اسکریپت از اپلت‌های جاوا بیشتر است.",
        "برای تولید صفحات وب دینامیک کار با CGI ساده‌تر از PHP است.",
        "PHP و JSP برای پردازش اطلاعات پایگاه داده بر روی وب مناسب هستند.",
        "برای تولید برنامه‌های تعاملی، PHP نسبت به جاوا-اسکریپت برتری دارد."
      ],
      "answer": 2,
      "explanation": "زبان‌های سمت سرور مانند PHP و JSP ابزارهای مناسبی برای اتصال به پایگاه داده، پردازش اطلاعات و تولید صفحات وب پویا هستند.",
      "note": "در PDF زیر هیچ‌یک از گزینه‌ها خط کشیده نشده است (کلید نامشخص)؛ پاسخ (گزینه ۳) بر اساس دانش فنی انتخاب شده است."
    },
    {
      "id": 187,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 51,
      "page": 9,
      "topic": "routing",
      "question": "کدام گزینه در رابطه با شبکه‌های تاخیرپذیر DTN صحیح است؟",
      "options": [
        "شبکه‌های DTN مبتنی بر سوئیچینگ مداری عمل می‌کنند.",
        "گره‌های DTN همانند مسیریاب‌های اینترنت مجاز نیستند جابه‌جا شوند",
        "استفاده از مدل DTN می‌تواند در اغلب مواقع ظرفیت شبکه را تقریباً دو برابر کند",
        "در مدل DTN پروتکل خوشه تنها بر روی TCP اجرا می‌شود"
      ],
      "answer": 1,
      "explanation": "کلید PDF گزینه ۲ را خط کشیده است؛ در حالی که شبکه‌های تاخیرپذیر (DTN) برای محیط‌های با قطع‌ووصل مکرر و گره‌های متحرک طراحی شده‌اند و از معماری ذخیره-و-ارسال با Bundle Protocol روی لایه‌های انتقال مختلف استفاده می‌کنند.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۲ است که از نظر فنی نادرست است (گره‌های DTN می‌توانند جابه‌جا شوند). هیچ‌یک از گزینه‌های ۱، ۲ و ۴ دقیق نیستند؛ در برخی نسخه‌های ترجمه‌شده این سؤال گزینه ۳ به‌عنوان کلید آمده است."
    },
    {
      "id": 188,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 52,
      "page": 9,
      "topic": "application-layer",
      "question": "کدام گزینه در رابطه با سیستم نام ناحیه DNS صحیح است؟",
      "options": [
        "هر جزء از نام دامنه می‌تواند حداکثر 64 حرف داشته باشد",
        "نام‌های دامنه نسبت به کوچکی یا بزرگی حروف حساس هستند",
        "در DNS پیام‌های پرس‌وجو در قالب بسته‌های TCP مبادله می‌شوند.",
        "نام‌گذاری دامنه‌ها ارتباط چندانی به شبکه‌های فیزیکی ندارد"
      ],
      "answer": 1,
      "explanation": "کلید PDF گزینه ۲ را خط کشیده است؛ اما از نظر فنی نام‌های دامنه حساس به بزرگی و کوچکی حروف نیستند (Case-insensitive)، حداکثر طول هر برچسب 63 کاراکتر است، پرس‌وجوهای عادی از UDP استفاده می‌کنند و نام‌گذاری سلسله‌مراتبی دامنه‌ها ارتباط مستقیمی با ساختار شبکه فیزیکی ندارد (گزینه ۴ صحیح است).",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۲ است که از نظر فنی نادرست است؛ پاسخ صحیح فنی گزینه ۴ است."
    },
    {
      "id": 189,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 53,
      "page": 9,
      "topic": "cryptography-pki",
      "question": "برای شکستن یک خلاصه پیام به طول 128 بیت با استفاده از حمله روز تولد تعداد عملیات مورد نیاز کدام است؟",
      "options": [
        "2^64",
        "2^128",
        "2^32",
        "2^123"
      ],
      "answer": 1,
      "explanation": "کلید PDF گزینه ۲ (2^128) را خط کشیده است؛ اما بر اساس پارادوکس و حمله روز تولد (Birthday Attack) برای یافتن تصادم در یک تابع هش n-بیتی حدود 2^(n/2) عملیات نیاز است، بنابراین برای خلاصه پیام 128 بیتی پاسخ صحیح 2^64 (گزینه ۱) است.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۲ (2^128) است که از نظر ریاضی نادرست است؛ پاسخ صحیح فنی گزینه ۱ (2^64) است."
    },
    {
      "id": 190,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 54,
      "page": 9,
      "topic": "cryptography-pki",
      "question": "در کدام سرآیند IPsec کل داده‌ها همراه با سرآیند IP رمزگذاری می‌گردد؟",
      "options": [
        "AH در حالت انتقال",
        "AH در حالت تونل",
        "ESP در حالت انتقال",
        "ESP در حالت تونل"
      ],
      "answer": 0,
      "explanation": "کلید PDF گزینه ۱ (AH در حالت انتقال) را خط کشیده است؛ اما پروتکل AH اصلاً رمزگذاری (Confidentiality) ارائه نمی‌دهد و تنها احراز هویت و یکپارچگی را تامین می‌کند. برای رمزگذاری کل بسته شامل سرآیند اصلی IP و داده‌ها از ESP در حالت تونل (Tunnel Mode، گزینه ۴) استفاده می‌شود.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۱ است که از نظر فنی نادرست است؛ پاسخ صحیح فنی گزینه ۴ (ESP در حالت تونل) است."
    },
    {
      "id": 191,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 55,
      "page": 9,
      "topic": "transport-layer",
      "question": "در لایه انتقال در چه صورتی از مالتی‌پلکسینگ استفاده می‌شود؟",
      "options": [
        "اگر در مسیریاب‌ها مستعد خرابی و از کارافتادگی باشند",
        "اگر کاربر به پهنای باند بیشتری نسبت به نرخ حداکثر هر مدار مجازی نیاز داشته باشد",
        "اگر اندازه پنجره فرستنده از گیرنده بیشتر باشد",
        "اگر فضای بافر گیرنده محدود باشد"
      ],
      "answer": 0,
      "explanation": "کلید PDF گزینه ۱ را خط کشیده است. در واقع مالتی‌پلکسینگ معمولی برای اشتراک یک اتصال شبکه میان چند اتصال انتقال (کاهش هزینه) به کار می‌رود و نیاز به پهنای باند بیش از یک مدار مجازی (گزینه ۲) مربوط به مالتی‌پلکس معکوس (Inverse Multiplexing) است.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۱ است؛ همچنین در گزینه ۲ واژه «اگر» به‌صورت «ار» تایپ شده است."
    },
    {
      "id": 192,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 56,
      "page": 10,
      "topic": "osi-tcpip",
      "question": "لایه پیوند داده و لایه انتقال در کدام مورد زیر متفاوت‌اند؟",
      "options": [
        "کنترل جریان",
        "نظارت بر خطا",
        "میزان انتظارات",
        "حفظ ترتیب داده"
      ],
      "answer": 1,
      "explanation": "کلید PDF گزینه ۲ («نظارت بر خطا») را خط کشیده است؛ اما در کتاب تننباوم هر دو لایه پیوند داده و انتقال وظایفی مانند کنترل جریان، نظارت بر خطا و حفظ ترتیب را دارند و تفاوت آن‌ها در محیط عملیاتی و «میزان انتظارات» (گزینه ۳) و نیز نیاز به مسیریابی و تاخیر متغیر است.",
      "note": "کلید خط‌کشیده‌شده در PDF گزینه ۲ است که از نظر فنی محل بحث/نادرست است؛ پاسخ صحیح در منبع مرجع گزینه ۳ است."
    },
    {
      "id": 193,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 57,
      "page": 10,
      "topic": "application-layer",
      "question": "پروتکل FTP به منظور انتقال فایل از کدام پورت استفاده می‌کند؟",
      "options": [
        "21",
        "23",
        "69",
        "79"
      ],
      "answer": 0,
      "explanation": "پروتکل FTP از پورت 21 برای کانال کنترل و از پورت 20 برای انتقال داده استفاده می‌کند؛ از میان گزینه‌ها پورت 21 مربوط به FTP است (23 برای Telnet، 69 برای TFTP و 79 برای Finger)."
    },
    {
      "id": 194,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 58,
      "page": 10,
      "topic": "transport-layer",
      "question": "کدام گزینه زیر در مورد پروتکل اتصال اولیه صحیح است؟",
      "options": [
        "هر سرویس‌دهنده به یک TSAP شناخته شده گوش می‌دهد",
        "پردازش خاصی به نام سرویس‌دهنده پردازش (process server) اجرا می‌شود.",
        "پردازش خاصی به نام پورت‌نگار وجود دارد",
        "سرویس‌دهنده های فایل نیز می‌توانند از این روش استفاده کنند"
      ],
      "answer": 1,
      "explanation": "در پروتکل اتصال اولیه (Initial Connection Protocol در کتاب تننباوم)، به‌جای آنکه تمام سرویس‌دهنده‌ها همیشه فعال باشند و به یک TSAP گوش دهند، یک پردازش خاص به نام process server (مانند inetd) به درخواست‌ها گوش می‌دهد و در صورت نیاز سرویس‌دهنده مربوطه را ایجاد می‌کند.",
      "note": "در PDF واژه «شناخته» در گزینه ۱ به‌صورت «شناحته» و «زیر در» در صورت سؤال به‌صورت «زیردر» تایپ شده است."
    },
    {
      "id": 195,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 59,
      "page": 10,
      "topic": "transport-layer",
      "question": "کدام گزینه در مورد مالتی‌پلکس معکوس صحیح است؟",
      "options": [
        "با K اتصال شبکه باز، پهنای باند مؤثر می‌تواند با ضریب k افزایش یابد.",
        "TCP از تکنیک مالتی‌پلکس معکوس استفاده می‌کند.",
        "اتصالات مستقل در لایه انتقال همگی از یک اتصال شبکه استفاده می‌کنند",
        "این تکنیک تنها در لایه انتقال استفاده می‌شود"
      ],
      "answer": 0,
      "explanation": "در مالتی‌پلکس معکوس (Inverse Multiplexing)، یک اتصال لایه انتقال روی چندین اتصال شبکه مجزا (K اتصال) توزیع می‌شود تا پهنای باند مؤثر تقریباً با ضریب K افزایش یابد."
    },
    {
      "id": 196,
      "exam": 4,
      "source": "soal 60..pdf",
      "qNum": 60,
      "page": 10,
      "topic": "transport-layer",
      "question": "کدام روش زیر یک قانون کنترل مناسب برای رسیدن به نقطه کار مؤثر و عادلانه در کنترل ازدحام است؟",
      "options": [
        "افزایش و کاهش جمعی",
        "افزایش و کاهش ضربی",
        "افزایش جمعی و کاهش ضربی",
        "افزایش ضربی و کاهش جمعی"
      ],
      "answer": 2,
      "explanation": "روش افزایش جمعی و کاهش ضربی (AIMD: Additive Increase, Multiplicative Decrease) قانون کنترل ازدحام استاندارد در TCP است که همگرایی به نقطه کار کارآمد و عادلانه میان جریان‌ها را تضمین می‌کند."
    },
    {
      "id": 197,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 1,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "کدام یک از اهداف برقراری شبکه های رایانه ای نیست؟",
      "options": [
        "اشتراک منابع",
        "برقراری ارتباط اینترنت",
        "تبادل پیغام",
        "مدیریت از راه دور"
      ],
      "answer": 1,
      "explanation": "اهداف اصلی ایجاد شبکه های رایانه ای شامل اشتراک گذاری منابع، تبادل پیام و اطلاعات، افزایش قابلیت اطمینان و مدیریت متمرکز/از راه دور است؛ برقراری ارتباط اینترنت یک خدمت بیرونی است نه هدف ذاتی تشکیل شبکه محلی."
    },
    {
      "id": 198,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 2,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "از اجزای اصلی شبکه های رایانه ای نیست؟",
      "options": [
        "پروتکل",
        "توپولوژی",
        "سرور",
        "سرویس گیرنده"
      ],
      "answer": 1,
      "explanation": "اجزای اصلی یک شبکه شامل سرور، سرویس گیرنده (Client)، محیط انتقال، کارت شبکه و پروتکل هستند. توپولوژی نحوه چیدمان و اتصال گره ها را توصیف می کند و جزو اجزای سخت افزاری/نرم افزاری شبکه محسوب نمی شود."
    },
    {
      "id": 199,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 3,
      "page": 1,
      "topic": "physical-datalink",
      "question": "کدام مورد جز محیط انتقال نیست؟",
      "options": [
        "infrared",
        "twisted pair",
        "point to point",
        "radio waves"
      ],
      "answer": 2,
      "explanation": "کابل زوج به هم تابیده (twisted pair)، امواج رادیویی (radio waves) و مادون قرمز (infrared) همگی محیط یا رسانه انتقال هستند، اما point to point یک نوع اتصال یا پیکربندی لینک است."
    },
    {
      "id": 200,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 4,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "دو کامپیوتر کنار یکدیگر که از تلفن جهت برقراری ارتباط با یکدیگر استفاده می کنند جز کدام تقسیم بندی شبکه های رایانه ای هستند؟",
      "options": [
        "MAN",
        "CAN",
        "LAN",
        "WAN"
      ],
      "answer": 3,
      "explanation": "حتی اگر دو رایانه از نظر فیزیکی کنار هم باشند، چون ارتباط آن ها از طریق شبکه مخابراتی و خطوط تلفن عمومی برقرار می شود، در دسته شبکه های گسترده (WAN) قرار می گیرند."
    },
    {
      "id": 201,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 5,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "از مزایای PTP کدام است؟",
      "options": [
        "مدیریت جامع",
        "پشتیبانی تعداد سیستم بالا",
        "اهمیت در ارسال اطلاعات",
        "عدم ایجاد مشکل با به وجود آمدن مشکل در سرور"
      ],
      "answer": 3,
      "explanation": "در شبکه نظیر به نظیر (Peer-to-Peer / P2P) سرور مرکزی وجود ندارد، بنابراین از کار افتادن یک سیستم باعث از کار افتادن کل شبکه نمی شود و نقطه خرابی واحد (Single Point of Failure) حذف می گردد.",
      "note": "در صورت سوال PTP به معنی Peer-to-Peer (P2P) است؛ در گزینه ۳ احتمالاً «اهمیت» تایپی به جای «امنیت» است و در PDF شماره گزینه ۲ به صورت ۲)) چاپ شده است."
    },
    {
      "id": 202,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 6,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "شبکه تلفن همراه جزء کدامیک از شبکه های زیر محسوب می شود؟",
      "options": [
        "WAN",
        "MAN",
        "LAN",
        "SAN"
      ],
      "answer": 0,
      "explanation": "شبکه تلفن همراه (Cellular) گستره جغرافیایی بسیار وسیعی (در مقیاس شهرها و کشورها) را پوشش می دهد و جزء شبکه های گسترده (WAN) دسته بندی می شود."
    },
    {
      "id": 203,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 7,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "کدامیک از لایه های OSI پاسخگوی وظایف زیر است؟\n* تعیین بهترین مسیر برای حرکت بسته ها\n* کنترل ازدحام در زیر شبک",
      "options": [
        "لایه فیزیکی",
        "لایه شبکه",
        "لایه کاربرد",
        "لایه انتقال"
      ],
      "answer": 1,
      "explanation": "مسیریابی (انتخاب بهترین مسیر برای بسته ها) و کنترل ازدحام در زیرشبکه از وظایف اصلی لایه شبکه (Network Layer) در مدل مرجع OSI هستند.",
      "note": "در صورت سوال «زیر شبک» تایپی «زیرشبکه» است."
    },
    {
      "id": 204,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 8,
      "page": 2,
      "topic": "transport-layer",
      "question": "لایه انتقال در مدل TCP/IP:",
      "options": [
        "به صورت غیر قابل اعتماد و بدون اتصال UDP و قابل اعتماد و با اتصال TCP است",
        "به صورت غیر قابل اعتماد و بدون اتصال UDP است",
        "به صورت قابل اعتماد و با اتصال TCP است",
        "به صورت غیر قابل اعتماد و بدون اتصال TCP و قابل اعتماد و با اتصال UDP است."
      ],
      "answer": 0,
      "explanation": "در لایه انتقال مدل TCP/IP دو پروتکل اصلی وجود دارد: TCP که اتصال گرا (Connection-oriented) و قابل اعتماد است، و UDP که بدون اتصال (Connectionless) و غیرقابل اعتماد است."
    },
    {
      "id": 205,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 9,
      "page": 2,
      "topic": "application-layer",
      "question": "پروتکل های انتقال فایل و پست الکترونیکی مربوط به کدام لایه از مدل TCP/IP می باشد؟",
      "options": [
        "واسط شبکه",
        "اینترنت",
        "انتقال",
        "کاربرد"
      ],
      "answer": 3,
      "explanation": "پروتکل های انتقال فایل (مانند FTP) و پست الکترونیکی (مانند SMTP، POP3 و IMAP) همگی در لایه کاربرد (Application Layer) مدل TCP/IP قرار دارند.",
      "note": "در PDF گزینه ۴ (کاربرد) به جای خط زیر، با فونت پررنگ (Bold) مشخص شده است."
    },
    {
      "id": 206,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 10,
      "page": 2,
      "topic": "physical-datalink",
      "question": "در کدام توپولوژی همه ایستگاه ها به یک دستگاه مرکزی به نام HUB متصل هستند؟",
      "options": [
        "گذرگاه",
        "ستاره",
        "حلقوی",
        "حلقوی نشانه دار"
      ],
      "answer": 1,
      "explanation": "در توپولوژی ستاره (Star)، تمام ایستگاه های شبکه به صورت مستقیم به یک گره یا دستگاه مرکزی مانند Hub یا Switch متصل می شوند."
    },
    {
      "id": 207,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 11,
      "page": 2,
      "topic": "application-layer",
      "question": "پروتکل سیستم نامگذاری دامنه کدام است و در چه لایه ای از مدل مرجع TCP/IP استفاده می شود؟",
      "options": [
        "HTTP و نمایش",
        "HTTP و کاربرد",
        "DNS و کاربرد",
        "DNS و نمایش"
      ],
      "answer": 2,
      "explanation": "سیستم نامگذاری دامنه توسط پروتکل DNS (Domain Name System) پیاده سازی می شود که نام های دامنه را به آدرس IP ترجمه می کند و در لایه کاربرد (Application) مدل TCP/IP قرار دارد."
    },
    {
      "id": 208,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 12,
      "page": 2,
      "topic": "physical-datalink",
      "question": "نام دیگر تکرارگر چند پورتی چیست؟",
      "options": [
        "مسیر یاب",
        "هاب اترنت",
        "آشکارساز",
        "آداپتورهای رابط شبکه"
      ],
      "answer": 1,
      "explanation": "هاب (Hub) یک تکرارگر (Repeater) چندپورتی است که در لایه فیزیکی عمل می کند و سیگنال دریافتی از یک پورت را بازسازی و به سایر پورت ها ارسال می کند."
    },
    {
      "id": 209,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 13,
      "page": 2,
      "topic": "physical-datalink",
      "question": "در کدام نوع از راه گزینی قبل از آنکه داده ای ارسال شود باید یک مسیر بین دو انتها ایجاد شود؟",
      "options": [
        "راه گزینی پیام",
        "راه گزینی بسته ای",
        "راه گزینی مداری",
        "راه گزینی دیتاگرام"
      ],
      "answer": 2,
      "explanation": "در راه گزینی مداری (Circuit Switching) مانند شبکه تلفن کلاسیک، پیش از شروع انتقال داده باید یک مدار/مسیر فیزیکی اختصاصی بین مبدا و مقصد ایجاد و رزرو شود."
    },
    {
      "id": 210,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 14,
      "page": 2,
      "topic": "physical-datalink",
      "question": "از بین رفتن انرژی براثر انتشار سیگنال به خارج چه نام دارد؟",
      "options": [
        "اعوجاج",
        "اختلال",
        "تضعیف",
        "نویز"
      ],
      "answer": 2,
      "explanation": "کاهش دامنه و انرژی سیگنال در اثر طی مسافت یا مقاومت محیط انتقال، تضعیف (Attenuation) نامیده می شود."
    },
    {
      "id": 211,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 15,
      "page": 3,
      "topic": "physical-datalink",
      "question": "کدام گزینه صحیح است؟",
      "options": [
        "الو های محض نیاز به هم زمان سازی زمانی دارند",
        "الو های برهه ای نیاز به هم زمان سازی زمانی دارند.",
        "در الوهای محض اگر قابی از بین رفت، فرستنده آن قاب را به طور منظم دوباره ارسال می کند.",
        "در الوهای برهه ای کاربران اجازه دارند درهر زمان که بخواهند داده ها را ارسال کنند"
      ],
      "answer": 1,
      "explanation": "در پروتکل Slotted ALOHA (الوهای برهه ای) زمان به بازه های مساوی (Slot) تقسیم می شود و ایستگاه ها فقط در ابتدای هر بازه مجاز به ارسال هستند، بنابراین به همگام سازی زمانی نیاز دارند. در Pure ALOHA کاربران در هر زمانی ارسال می کنند و ارسال مجدد پس از برخورد تصادفی است."
    },
    {
      "id": 212,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 16,
      "page": 3,
      "topic": "physical-datalink",
      "question": "پهنای باند مورد نیاز در روش کد کردن منچستر چند برابر روش کد کردن معمولی است؟",
      "options": [
        "1",
        "2",
        "4",
        "8"
      ],
      "answer": 1,
      "explanation": "در کدگذاری منچستر (Manchester) به ازای هر بیت داده یک تغییر ولتاژ در میانه بازه بیت رخ می دهد که باعث دو برابر شدن نرخ انتقال سیگنال (Baud Rate) و در نتیجه دو برابر شدن پهنای باند مورد نیاز نسبت به NRZ می شود."
    },
    {
      "id": 213,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 17,
      "page": 3,
      "topic": "wireless-network",
      "question": "یک روش انتقال رادیویی است که در آن سیگنالهای خروجی با استفاده از یک کد دیجیتال مدوله می شوند؟",
      "options": [
        "AM",
        "FM",
        "DSSS",
        "FHSS"
      ],
      "answer": 2,
      "explanation": "در روش DSSS (Direct Sequence Spread Spectrum) سیگنال داده با یک کد دیجیتال شبه تصادفی (Chipping Code) ترکیب و گسترده می شود، در حالی که FHSS بر پایه پرش فرکانسی عمل می کند."
    },
    {
      "id": 214,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 18,
      "page": 3,
      "topic": "wireless-network",
      "question": "پل ارتباطی بین WLAN و LAN چیست؟",
      "options": [
        "نقطه دسترسی",
        "مسیریاب",
        "پل",
        "هاب"
      ],
      "answer": 0,
      "explanation": "نقطه دسترسی بی سیم (Access Point / AP) دستگاهی است که نقش پل ارتباطی را بین شبکه محلی بی سیم (WLAN) و شبکه محلی سیمی (LAN) ایفا می کند."
    },
    {
      "id": 215,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 19,
      "page": 3,
      "topic": "routing",
      "question": "کدام گزینه صحیح است؟",
      "options": [
        "کنترل ازدحام در زیر شبکه داده گرام به آسانی انجام می شود.",
        "در زیر شبکه داده گرام هر بسته به طور مستقل مسیر یابی می شود.",
        "در زیر شبکه مدار مجازی هر بسته آدرس دقیق مبدأ و مقصد را با خود حمل می کند.",
        "در زیرشبکه مدار مجازی تضمین کیفیت خدمات به دشواری انجام می پذیرد."
      ],
      "answer": 1,
      "explanation": "در زیرشبکه داده گرام (Datagram) هیچ مدار از پیش تعیین شده ای وجود ندارد و هر بسته به صورت مستقل بر اساس جدول مسیریابی هدایت می شود؛ برخلاف آن، در مدار مجازی بسته فقط شناسه کوتاه VC را حمل می کند و QoS ساده تر است."
    },
    {
      "id": 216,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 20,
      "page": 3,
      "topic": "wireless-network",
      "question": "پهنای باند بلوتوث از لحاظ نظری چند مگابایت بر ثانیه است؟",
      "options": [
        "1",
        "2",
        "4",
        "10"
      ],
      "answer": 0,
      "explanation": "نرخ داده نظری در استاندارد پایه بلوتوث کلاسیک (نسخه 1.x) برابر 1 مگابیت بر ثانیه (1 Mbps) است.",
      "note": "در صورت سوال «مگابایت بر ثانیه» تایپ شده اما منظور «مگابیت بر ثانیه» (Mbps) است."
    },
    {
      "id": 217,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 21,
      "page": 3,
      "topic": "routing",
      "question": "کدام گزینه از اعمالی که باید مسیر یاب حالت پیوند انجام دهد نیست؟",
      "options": [
        "شناخت همسایه ها و آدرس آنها",
        "محاسبه تأخیر یا هزینه تا همسایه ها",
        "بدست آوردن آدرس شبکه همسایه های ماشین مقصد",
        "ایجاد بسته های گویای تمام اطلاعات بدست آمده"
      ],
      "answer": 2,
      "explanation": "در الگوریتم مسیریابی حالت پیوند (Link State)، هر مسیریاب همسایه های خود را شناسایی می کند، تاخیر/هزینه تا آن ها را می سنجد، بسته حالت پیوند (LSP) می سازد، آن را برای همه پخش می کند و کوتاه ترین مسیر را محاسبه می کند؛ به دست آوردن مستقیم آدرس شبکه همسایه های ماشین مقصد جزو این مراحل نیست."
    },
    {
      "id": 218,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 22,
      "page": 4,
      "topic": "network-ip-subnetting",
      "question": "نقش فیلد Time to Live در سرایند بسته های IP چیست؟",
      "options": [
        "مشخص کننده حداکثر زمانی که گیرنده باید به فرستنده پاسخ دهد.",
        "مشخص کننده حداکثر تعداد گامی که بسته می تواند در شبکه طی کند تا به مقصد برسد.",
        "مشخص کننده حداکثر زمانی که مسیریاب های میانی باید بسته را به سمت مقصد ارسال کند.",
        "مشخص کننده حداکثر زمانی که در صورت از بین رفتن بسته , مسیر یاب میانی باید آن را به مبدأ اطلاع دهد."
      ],
      "answer": 1,
      "explanation": "فیلد TTL (Time to Live) در عمل شمارنده تعداد گام ها (Hop Count) است؛ هر مسیریاب مقدار آن را یک واحد کاهش می دهد و با رسیدن به صفر بسته را دور می ریزد تا از حلقه های مسیریابی بی نهایت جلوگیری شود.",
      "note": "در PDF نام فیلد به صورت به هم ریخته و تکراری «Live to Time to Time» چاپ شده است."
    },
    {
      "id": 219,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 23,
      "page": 4,
      "topic": "network-ip-subnetting",
      "question": "Echo در پروتکل ICMP حاوی چه نوع پیامی است؟",
      "options": [
        "حاوی اطلاعاتی در خصوص جغرافیای مسیر",
        "زمان حیات بسته به پایان رسیده است",
        "درخواست از ماشین تا اگر فعال است پاسخ دهد",
        "بسته دعوت به آرامش"
      ],
      "answer": 2,
      "explanation": "پیام ICMP Echo Request (نوع ۸) برای بررسی فعال بودن و دسترسی پذیری میزبان مقصد (مثلاً در دستور ping) فرستاده می شود و ماشین فعال با Echo Reply پاسخ می دهد."
    },
    {
      "id": 220,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 24,
      "page": 4,
      "topic": "routing",
      "question": "کدام گزینه پروتکل مسیر یابی درونی است؟",
      "options": [
        "OSPF",
        "ICMP",
        "BootP",
        "BGP"
      ],
      "answer": 0,
      "explanation": "OSPF یک پروتکل مسیریابی درونی (IGP - Interior Gateway Protocol) برای استفاده درون یک سیستم خودگردان (AS) است، در حالی که BGP پروتکل مسیریابی بیرونی (EGP) است."
    },
    {
      "id": 221,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 25,
      "page": 4,
      "topic": "network-ip-subnetting",
      "question": "192.168.1.1 جزء کدامیک از قالب های آدرس IP می باشد؟",
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "answer": 2,
      "explanation": "در رده بندی کلاسی IPv4، بازه اکتت اول برای کلاس C از 192 تا 223 است؛ بنابراین آدرس 192.168.1.1 متعلق به کلاس C است."
    },
    {
      "id": 222,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 26,
      "page": 4,
      "topic": "routing",
      "question": "در کدام الگوریتم مسیر یابی بسته ورودی روی همه خطوط خروجی فرستاده می شود؟",
      "options": [
        "حالت پیوند",
        "بردارفاصله",
        "سیل آسا",
        "دایجسترا"
      ],
      "answer": 2,
      "explanation": "در الگوریتم مسیریابی سیل آسا (Flooding)، هر بسته ورودی روی تمام خطوط خروجی به جز خطی که از آن وارد شده ارسال می شود."
    },
    {
      "id": 223,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 27,
      "page": 4,
      "topic": "physical-datalink",
      "question": "اگر کد همینگی 31 بیت باشد تعداد بیت های کنترلی آن چند بیت است؟",
      "options": [
        "5",
        "4",
        "7",
        "6"
      ],
      "answer": 0,
      "explanation": "در کد همینگ با طول کل 31 بیت (m + r = 31)، شرط $2^r \\ge m + r + 1 = 32$ باید برقرار باشد که کوچک ترین مقدار صحیح r برابر 5 است (26 بیت داده + 5 بیت کنترلی)."
    },
    {
      "id": 224,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 28,
      "page": 4,
      "topic": "transport-layer",
      "question": "کدام گزینه از الگوریتم های کنترل ازدحام است؟",
      "options": [
        "سطل سوراخ دار",
        "فلوید",
        "کروسکال",
        "بردار فاصله"
      ],
      "answer": 0,
      "explanation": "الگوریتم سطل سوراخ دار (Leaky Bucket) برای کنترل ازدحام و شکل دهی ترافیک (Traffic Shaping) به کار می رود، در حالی که فلوید و کروسکال الگوریتم های گراف و بردار فاصله الگوریتم مسیریابی هستند."
    },
    {
      "id": 225,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 29,
      "page": 5,
      "topic": "osi-tcpip",
      "question": "کدام گزینه در خصوص شبکه های پخشی و شبکه های نظیر به نظیر صدق میکند؟",
      "options": [
        "در شبکه های پخشی بین تک تک رایانه ها مسیر جداگانه وجود دارد.",
        "در شبکه های نظیر به نظیر با قرار دادن کد خاصی در فیلد آدرس پیام امکان ارسال آن برای تمام رایانه ها وجود دارد.",
        "درشبکه های نظیر به نظیر بین تک تک رایانه ها مسیر جداگانه وجود دارد.",
        "شبکه های نظیر به نظیر دارای یک کانال مشترک بین همه رایانه ها می باشد."
      ],
      "answer": 2,
      "explanation": "در شبکه های نقطه به نقطه/نظیر به نظیر (Point-to-Point)، ارتباطات از طریق پیوندهای جداگانه بین جفت ماشین ها برقرار می شود؛ در مقابل، شبکه های پخشی (Broadcast) دارای یک کانال مشترک بین همه ماشین ها هستند."
    },
    {
      "id": 226,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 30,
      "page": 5,
      "topic": "osi-tcpip",
      "question": "کدام سازمان خصوصی و غیر انتفاعی وظیفه توسعه و هماهنگ سازی استانداردهای ملی را دارا است؟",
      "options": [
        "IEC",
        "ISO",
        "IEEE",
        "ANSI"
      ],
      "answer": 3,
      "explanation": "موسسه ANSI (American National Standards Institute) یک سازمان خصوصی و غیرانتفاعی است که مسئول توسعه و هماهنگ سازی استانداردهای ملی در ایالات متحده است."
    },
    {
      "id": 227,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 31,
      "page": 5,
      "topic": "osi-tcpip",
      "question": "در لایه بندی شبکه ها به اجزایی که در یک لایه قرار دارند چه می گویند؟",
      "options": [
        "واسط",
        "همتا",
        "پروتکل",
        "میزبان"
      ],
      "answer": 1,
      "explanation": "به موجودیت ها یا لایه های متناظر در دو ماشین مختلف که در یک سطح (لایه) قرار دارند و از طریق پروتکل آن لایه با هم ارتباط می گیرند، همتا (Peer) گفته می شود."
    },
    {
      "id": 228,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 32,
      "page": 5,
      "topic": "osi-tcpip",
      "question": "مدل مرجع OSI شامل چند لایه است؟",
      "options": [
        "5",
        "6",
        "7",
        "8"
      ],
      "answer": 2,
      "explanation": "مدل مرجع OSI شامل ۷ لایه است: فیزیکی، پیوند داده، شبکه، انتقال، جلسه، نمایش و کاربرد."
    },
    {
      "id": 229,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 33,
      "page": 5,
      "topic": "osi-tcpip",
      "question": "کنترل گفتگو، مدیریت نشانه و همگام سازی از وظایف مهم کدام لایه است؟",
      "options": [
        "لایه فیزیکی",
        "لایه جلسه",
        "لایه شبکه",
        "لایه نمایش"
      ],
      "answer": 1,
      "explanation": "کنترل گفتگو (Dialog Control)، مدیریت نشانه (Token Management) و همگام سازی (Synchronization) از خدمات اصلی لایه جلسه (Session Layer) در مدل OSI هستند."
    },
    {
      "id": 230,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 34,
      "page": 5,
      "topic": "physical-datalink",
      "question": "در یک کانال بدون اختلال با فرکانس ۳ کیلو هرتز حداکثر سرعت داده برحسب بایت در ثانیه کدام است؟",
      "options": [
        "6000",
        "9000",
        "3000",
        "12000"
      ],
      "answer": 2,
      "explanation": "طبق قضیه نایکوئیست برای کانال بدون نویز، حداکثر نرخ داده برابر $2B \\log_2 V$ بیت بر ثانیه است. برای $B=3000\\text{ Hz}$ اگر سیگنال دودویی (V=2) باشد سرعت 6000 bps (معادل 750 بایت بر ثانیه) و تنها در صورت فرض 16 سطح سیگنال (4 بیت در هر سمبل) مقدار آن به 24000 bps معادل 3000 بایت بر ثانیه می رسد.",
      "note": "در صورت سوال تعداد سطوح سیگنال (V) ذکر نشده و کلمه «برحس» تایپی «برحسب» است. کلید PDF گزینه ۲ (3000) است که احتمالاً فرض سیگنال ۱۶ سطحی دارد یا واحد بایت/بیت اشتباه ذکر شده است."
    },
    {
      "id": 231,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 35,
      "page": 5,
      "topic": "physical-datalink",
      "question": "دریک کانال اگر سیگنال به نویز 20DB باشد آنگاه قدرت سیگنال چند برابر قدرت نویز است؟",
      "options": [
        "20",
        "100",
        "200",
        "2"
      ],
      "answer": 1,
      "explanation": "بر اساس فرمول نسبت سیگنال به نویز برحسب دسی بل، $10\\log_{10}(S/N) = 20$ نتیجه می دهد $\\log_{10}(S/N) = 2$ و بنابراین $S/N = 10^2 = 100$ است."
    },
    {
      "id": 232,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 36,
      "page": 6,
      "topic": "physical-datalink",
      "question": "علت اصلی تابیدن سیم های به هم در کابل جفت تابیده چیست؟",
      "options": [
        "افزایش پهنای باند",
        "افزایش سرعت انتقال داده",
        "کاهش تداخل الکتریکی",
        "حفاظت سیم"
      ],
      "answer": 2,
      "explanation": "تاباندن دو سیم به دور یکدیگر باعث می شود نویز و تداخل الکترومغناطیسی خارجی به شکل یکسان روی هر دو سیم اثر بگذارد و در گیرنده تفاضلی خنثی شود، بنابراین تداخل الکتریکی و هم شنوایی (Crosstalk) کاهش می یابد.",
      "note": "در PDF برچسب گزینه دوم به اشتباه «۳» چاپ شده است."
    },
    {
      "id": 233,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 37,
      "page": 6,
      "topic": "physical-datalink",
      "question": "کدام نوع از کابلهای هم محور کواکسیال معمولا برای انتقال دیجیتال به کار می رود؟",
      "options": [
        "30 اهم",
        "50 اهم",
        "75 اهم",
        "90 اهم"
      ],
      "answer": 1,
      "explanation": "کابل کواکسیال 50 اهمی معمولاً برای انتقال دیجیتال باندپایه (Baseband) مانند شبکه های اترنت قدیمی و کابل 75 اهمی برای انتقال آنالوگ و تلویزیون کابلی استفاده می شود."
    },
    {
      "id": 234,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 38,
      "page": 6,
      "topic": "physical-datalink",
      "question": "هر سیگنال در مدولاسیون QAM-64 چند بیت را در هر نشانه منتقل می کند؟",
      "options": [
        "8",
        "3",
        "6",
        "12"
      ],
      "answer": 1,
      "explanation": "در مدولاسیون QAM-64 تعداد حالت ها ۶۴ است، بنابراین هر نشانه (Symbol) برابر $\\log_2(64) = 6$ بیت داده را منتقل می کند. پاسخ فنی صحیح گزینه ۲ (6) است نه گزینه ۱ (3).",
      "note": "کلید PDF مشکوک/اشتباه است: در PDF زیر گزینه ۲ (3) خط کشیده شده، اما پاسخ صحیح ۶ بیت است (گزینه ۳ به ترتیب ۱ تا ۴ یعنی اندیس 2)."
    },
    {
      "id": 235,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 39,
      "page": 6,
      "topic": "physical-datalink",
      "question": "در سیستم QAM-64 با baud rate=4000 برای ارسال ۲۴ بیت داده چه میزان زمان نیاز است؟",
      "options": [
        "یک میکرو ثانیه",
        "یک میلی ثانیه",
        "۲۵۰ میکرو ثانیه",
        "۲۵۰ میلی ثانیه"
      ],
      "answer": 1,
      "explanation": "هر نشانه در QAM-64 برابر ۶ بیت است، پس ارسال ۲۴ بیت نیاز به ۴ نشانه دارد. با نرخ ۴۰۰۰ نشانه در ثانیه، زمان لازم برابر $4 / 4000 = 0.001$ ثانیه یعنی ۱ میلی ثانیه است."
    },
    {
      "id": 236,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 40,
      "page": 6,
      "topic": "physical-datalink",
      "question": "یک اتصال T1 دارای چند کانال است؟",
      "options": [
        "20",
        "24",
        "28",
        "32"
      ],
      "answer": 0,
      "explanation": "یک خط مخابراتی T1 دارای ۲۴ کانال صوتی ۶۴ کیلوبیت بر ثانیه (DS0) با نرخ کل 1.544 Mbps است (در حالی که E1 دارای ۳۲ اسلات زمانی است). بنابراین پاسخ صحیح فنی ۲۴ (گزینه دوم) است.",
      "note": "در PDF عبارت T1 به صورت «ti» تایپ شده و زیر گزینه ۱ (20) خط کشیده شده است که اشتباه است؛ پاسخ فنی صحیح ۲۴ (اندیس 1) است."
    },
    {
      "id": 237,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 41,
      "page": 6,
      "topic": "physical-datalink",
      "question": "برای جمع اوری اطلاعات حاصل از پهنای باند چهار کیلو هرتزی کانال تلفن تمام فواصل زمانی داخل سیستم تلفن باید مضربی از چند باشند؟",
      "options": [
        "75 میکروثانیه",
        "125 میکروثانیه",
        "200 میکروثانیه",
        "2500 میکروثانیه"
      ],
      "answer": 2,
      "explanation": "طبق قضیه نایکوئیست برای کانال صوتی با پهنای باند ۴ کیلوهرتز، نرخ نمونه برداری برابر ۸۰۰۰ نمونه در ثانیه است؛ بنابراین فاصله زمانی بین هر دو نمونه برابر $1/8000 = 125$ میکروثانیه است.",
      "note": "کلید PDF اشتباه است: در PDF زیر گزینه ۳ (200 میکروثانیه) خط کشیده شده، اما پاسخ فنی صحیح 125 میکروثانیه (اندیس 1) است."
    },
    {
      "id": 238,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 42,
      "page": 6,
      "topic": "physical-datalink",
      "question": "در روش مدولاسیون کد پالس اضافی چند بیت استفاده می شود؟",
      "options": [
        "5",
        "6",
        "7",
        "8"
      ],
      "answer": 2,
      "explanation": "در استاندارد قدیمی PCM در سیستم T1 آمریکای شمالی از ۷ بیت برای هر نمونه صوتی (و ۱ بیت برای سیگنالینگ) استفاده می شد و در استاندارد G.711 / E1 از ۸ بیت استفاده می شود.",
      "note": "عبارت «اضافی» احتمالاً تایپی به جای «تفاضلی» (DPCM) یا ترجمه نادقیق است؛ در صفحه ۶ شماره ۴۲ دو بار تکرار شده است."
    },
    {
      "id": 239,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 42,
      "page": 6,
      "topic": "physical-datalink",
      "question": "یک کاراکتر ۷ بیتی پس از اعمال کد همینگ برای تصحیح خطاهای منفرد به چند بیت تبدیل می شود؟",
      "options": [
        "9",
        "10",
        "11",
        "12"
      ],
      "answer": 3,
      "explanation": "برای داده ۷ بیتی (m=7)، کوچک ترین تعداد بیت کنترلی r که در شرط $m + r + 1 \\le 2^r$ صدق کند برابر r=4 است ($12 \\le 16$). بنابراین طول کل کد همینگ برابر $7 + 4 = 11$ بیت است.",
      "note": "شماره ۴۲ در صفحه ۶ دو بار تکرار شده است. همچنین کلید PDF اشتباه است: زیر گزینه ۴ (12) خط کشیده شده، اما پاسخ صحیح فنی ۱۱ بیت (اندیس 2) است."
    },
    {
      "id": 240,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 43,
      "page": 7,
      "topic": "physical-datalink",
      "question": "در کدام روش تخصیص کانال یک ایستگاه بعد از تشخیص وقوع برخورد بلافاصله عمل انتقال را متوقف می کند و یک مدت زمان تصادفی را برای ارسال مجدد قاب منتظر می ماند؟",
      "options": [
        "الوهای محض",
        "شمارش معکوس دودویی",
        "CSMA/CD",
        "الوهای برهه ای"
      ],
      "answer": 2,
      "explanation": "در پروتکل CSMA/CD (تشخیص برخورد)، ایستگاه هنگام ارسال به کانال گوش می دهد و به محض تشخیص برخورد، ارسال را متوقف کرده و پس از یک وقفه تصادفی (Binary Exponential Backoff) مجدداً تلاش می کند.",
      "note": "در PDF «تخصصی» و «انتقا» تایپی «تخصیص» و «انتقال را» هستند و برچسب گزینه دوم به اشتباه «۳» چاپ شده است."
    },
    {
      "id": 241,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 44,
      "page": 7,
      "topic": "physical-datalink",
      "question": "بهره وری کانال در کدام روش بیشتر از سایر روش ها است؟",
      "options": [
        "الوهای محض",
        "الوهای برهه ای",
        "CSMA ناپایدار",
        "CSMA پایدار با احتمال یک صدم"
      ],
      "answer": 2,
      "explanation": "در میان پروتکل های مبتنی بر رقابت، CSMA ناپایدار (Non-persistent) و CSMA با احتمال 0.01 (0.01-persistent) بسیار بهتر از ALOHA عمل می کنند؛ در بار ترافیکی بالا، 0.01-persistent CSMA به حداکثر بهره وری بالاتری می رسد.",
      "note": "در PDF گزینه ۳ به صورت «CSM ناپایدار» تایپ و خط کشیده شده است؛ با این حال از نظر مقایسه فنی در بار ترافیکی زیاد، CSMA پایدار با احتمال ۰.۰۱ (اندیس 3) بهره وری حداکثری بالاتری دارد."
    },
    {
      "id": 242,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 45,
      "page": 7,
      "topic": "routing",
      "question": "کدام یک از موارد زیر از خصوصیات زیر شبکه مجازی است؟",
      "options": [
        "هربسته مستقل مسیریابی می شود.",
        "به تنظیم مداری نیازی نیست.",
        "هر بسته فقط یک شماره کوتاه مدار مجازی با خود دارد.",
        "خرابی مسیریاب بجز در مورد بسته هایی که در حین خرابی از بین رفته اند، بی تاثیر است"
      ],
      "answer": 0,
      "explanation": "در زیرشبکه مدار مجازی (Virtual Circuit)، پیش از ارسال مدار برقرار می شود و هر بسته تنها یک شناسه کوتاه مدار مجازی (VC ID) با خود دارد. سایر گزینه ها همگی ویژگی زیرشبکه داده گرام هستند.",
      "note": "در گزینه ۳ «فقظ» تایپی «فقط» است. کلید PDF اشتباه است: زیر گزینه ۱ خط کشیده شده، اما پاسخ فنی صحیح گزینه ۳ (اندیس 2) است."
    },
    {
      "id": 243,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 46,
      "page": 7,
      "topic": "routing",
      "question": "در صورتی که یک زیرشبکه ۷۲۰ مسیریاب به ۲۴ ناحیه تقسیم شود و هرناحیه دارای ۳۰ مسیریاب باشد، هر مسیریاب به چند ورودی برای جدول مسیریابی نیاز دارد؟",
      "options": [
        "24",
        "30",
        "53",
        "40"
      ],
      "answer": 2,
      "explanation": "در مسیریابی سلسله مراتبی (طبق فرمول کتاب تننبام)، هر مسیریاب نیاز به ورودی برای ۳۰ مسیریاب درون ناحیه خود به علاوه ۲۳ ناحیه دیگر دارد که مجموعاً برابر $30 + 23 = 53$ ورودی می شود."
    },
    {
      "id": 244,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 47,
      "page": 7,
      "topic": "routing",
      "question": "با توجه به شکل زیر در صورت استفاده از الگوریتم بردار فاصله برای مسیریابی، در جدول مسیریاب J کوتاه ترین مسیر به گره C از طریق کدام گره و با چه هزینه ای است (در جداول هزینه مسیر از گره های مجاور با گره J تا سایر گره ها و در زیر هر جدول فاصله گره J و گره مجاور داده شده است)؟",
      "options": [
        "I-28",
        "I-26",
        "A-28",
        "A-26"
      ],
      "answer": 0,
      "explanation": "بر اساس شکل (ماتریس بردار فاصله همسایه های J)، هزینه تا گره C از طریق هر همسایه عبارت است از: از A برابر 25+8=33، از I برابر 18+10=28، از H برابر 19+12=31 و از K برابر 36+6=42. بنابراین کوتاه ترین مسیر از طریق I با هزینه 28 است.",
      "note": "شکل این سوال در صفحه ۷ و گزینه های آن در ابتدای صفحه ۸ قرار دارند. در PDF حرف I در گزینه های ۱ و ۲ به صورت عدد 1 («1-28» و «1-26») تایپ شده است."
    },
    {
      "id": 245,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 48,
      "page": 8,
      "topic": "network-ip-subnetting",
      "question": "کدام گزینه نشان دهنده وظیفه بیت DF در سرایند پروتکل IP است؟",
      "options": [
        "اگر مقدار آن برابر یک باشد، از تکه تکه شدن بسته های اطلاعاتی جلوگیری می کند.",
        "اگر مقدار آن صفر باشد، برای شناسایی آخرین بسته تکه تکه شده بکار می رود.",
        "اگر مقدار آن یک باشد، بیانگر قطعات بیشتر است.",
        "برای اولویت دهی بسته از نظر تاخیر بکار میرود."
      ],
      "answer": 0,
      "explanation": "بیت DF (Don't Fragment) در هدر IPv4 وقتی برابر ۱ باشد به مسیریاب ها دستور می دهد بسته را قطعه بندی نکنند و اگر بسته از MTU لینک بزرگ تر بود آن را دور بیندازند."
    },
    {
      "id": 246,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 49,
      "page": 8,
      "topic": "network-ip-subnetting",
      "question": "در رده بندی کلاس های شبکه، چند بیت از شبکه کلاس A اختصاص به NETWORK دارد؟",
      "options": [
        "7",
        "14",
        "21",
        "28"
      ],
      "answer": 0,
      "explanation": "در آدرس دهی کلاسی IPv4، در کلاس A بیت اول ثابت و برابر ۰ است و ۷ بیت باقی مانده از بایت اول به شناسه شبکه (Network ID) اختصاص دارد."
    },
    {
      "id": 247,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 50,
      "page": 8,
      "topic": "network-ip-subnetting",
      "question": "کدام یک از آدرس های IP زیر به کلاس B تعلق دارند؟",
      "options": [
        "150.168.121.15",
        "121.168.2.15",
        "249.255.255.21",
        "223.12.32.249"
      ],
      "answer": 0,
      "explanation": "در آدرس دهی کلاسی IPv4، بازه اکتت اول برای کلاس B از 128 تا 191 است؛ بنابراین تنها آدرس 150.168.121.15 در کلاس B قرار دارد.",
      "note": "در PDF گزینه ۱ به صورت «150,168.121.15» (با کاما به جای نقطه اول) تایپ شده است."
    },
    {
      "id": 248,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 51,
      "page": 8,
      "topic": "network-ip-subnetting",
      "question": "عملکرد غیرمنتظره در اینترنت توسط کدام پروتکل گزارش می شود؟",
      "options": [
        "ICMP",
        "BGP",
        "bootp",
        "ARP"
      ],
      "answer": 1,
      "explanation": "پروتکل ICMP (Internet Control Message Protocol) وظیفه گزارش خطاها و رویدادهای غیرمنتظره در لایه شبکه اینترنت را بر عهده دارد؛ BGP یک پروتکل مسیریابی بیرونی است.",
      "note": "کلید PDF اشتباه است: زیر گزینه ۲ (BGP) خط کشیده شده، اما پاسخ فنی صحیح ICMP (اندیس 0) است."
    },
    {
      "id": 249,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 52,
      "page": 8,
      "topic": "network-ip-subnetting",
      "question": "پروتکل ARP چه وظیفه ای برعهده دارد؟",
      "options": [
        "ادرس IP را از روی ادرس فیزیکی بدست می اورد.",
        "ادرس فیزیکی را از روی ادرس IP به دست می اورد.",
        "کنترل جریان",
        "کنترل خطا"
      ],
      "answer": 1,
      "explanation": "پروتکل ARP (Address Resolution Protocol) با داشتن آدرس IP منطقی یک میزبان در شبکه محلی، آدرس فیزیکی (MAC Address) متناظر با آن را به دست می آورد."
    },
    {
      "id": 250,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 53,
      "page": 8,
      "topic": "osi-tcpip",
      "question": "در نظام اقتصادی شبکه ای کدام گزینه صحیح نمی باشد؟",
      "options": [
        "فراوانی باعث افزایش فرصت ها می شود",
        "فراوانی سیستم های بسته را باز می نماید",
        "ارزش ها از کمیابی نشات می گیرند",
        "چیزهای فراوان تر، باارزش ترند."
      ],
      "answer": 1,
      "explanation": "در ادبیات اقتصاد شبکه ای (مبتنی بر اثر شبکه ای)، فراوانی فرصت ها را افزایش می دهد، سیستم های بسته را به سمت باز شدن سوق می دهد و بر خلاف اقتصاد سنتی که ارزش از کمیابی ناشی می شود، فراوانی موجب افزایش ارزش شبکه می شود.",
      "note": "گزینه های ۳ و ۴ این سوال در ابتدای صفحه ۹ قرار دارند. کلید PDF مشکوک است: زیر گزینه ۲ خط کشیده شده، در حالی که معمولاً در اقتصاد شبکه ای گزینه ۳ («ارزش ها از کمیابی نشات می گیرند» - اندیس 2) به عنوان ویژگی اقتصاد سنتی نادرست دانسته می شود."
    },
    {
      "id": 251,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 54,
      "page": 9,
      "topic": "osi-tcpip",
      "question": "کدام مرحله جز چرخه طبیعی حیات در شبکه نمی باشد؟",
      "options": [
        "بعد استاندارد",
        "انتخاب استاندارد",
        "قبل از استاندارد",
        "تثبیت استاندارد"
      ],
      "answer": 0,
      "explanation": "چرخه طبیعی حیات استاندارد در شبکه شامل مراحل پیش از استاندارد، انتخاب/تدوین استاندارد و تثبیت استاندارد است و مرحله ای به عنوان «بعد استاندارد» در این دسته بندی مطرح نمی شود."
    },
    {
      "id": 252,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 55,
      "page": 9,
      "topic": "osi-tcpip",
      "question": "کدام سازمان مسئول تعریف و تدوین استانداردهای مخابراتی و ارتباطات داده ای است؟",
      "options": [
        "ISO",
        "ANSI",
        "IEC",
        "IEEE"
      ],
      "answer": 3,
      "explanation": "در میان گزینه های داده شده، سازمان IEEE مسئول تدوین بسیاری از استانداردهای ارتباطات داده ای و شبکه های محلی/بی سیم (خانواده IEEE 802) است.",
      "note": "در PDF «مسیول» و «مخابرانی» تایپی «مسئول» و «مخابراتی» هستند. از نظر فنی استانداردهای مخابراتی عمدتاً در حوزه ITU-T قرار دارند که در گزینه ها نیست."
    },
    {
      "id": 253,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 56,
      "page": 9,
      "topic": "wireless-network",
      "question": "کدام نوع شبکه بی سیم از فناوری بلوتوث استفاده میکند؟",
      "options": [
        "ارتباطات داخل سیستمی",
        "LAN بی سیم",
        "MAN بی سیم",
        "WAN بی سیم"
      ],
      "answer": 3,
      "explanation": "فناوری بلوتوث یک استاندارد برد کوتاه برای ارتباط دستگاه های نزدیک به هم (ارتباطات داخل سیستمی / System Interconnection یا PAN) است، نه WAN بی سیم.",
      "note": "در PDF برچسب گزینه دوم به اشتباه «۳» چاپ شده است. همچنین کلید PDF اشتباه است: زیر گزینه ۴ (WAN بی سیم) خط کشیده شده، اما پاسخ فنی صحیح گزینه ۱ («ارتباطات داخل سیستمی» - اندیس 0) است."
    },
    {
      "id": 254,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 57,
      "page": 9,
      "topic": "transport-layer",
      "question": "کدام نوع خدمت در شبکه شامل کنترل ازدحام می باشد؟",
      "options": [
        "بدون اعلام وصول",
        "با اعلام وصول",
        "اتصالگرا",
        "بدون اتصال"
      ],
      "answer": 0,
      "explanation": "سرویس های اتصال گرا (Connection-oriented) مانند TCP معمولاً سازوکارهای کنترل جریان، کنترل خطا و کنترل ازدحام را ارائه می دهند؛ سرویس بدون اعلام وصول فاقد این کنترل هاست.",
      "note": "کلید PDF اشتباه است: زیر گزینه ۱ (بدون اعلام وصول) خط کشیده شده، اما پاسخ فنی صحیح گزینه ۳ (اتصالگرا - اندیس 2) است."
    },
    {
      "id": 255,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 58,
      "page": 9,
      "topic": "physical-datalink",
      "question": "مسئله چگونگی کنترل دسترسی به کانال های مشترک در لایه پیوند داده توسط کدام زیرلایه مدیریت می شود؟",
      "options": [
        "DLL",
        "MAC",
        "LLC",
        "TCP"
      ],
      "answer": 2,
      "explanation": "در لایه پیوند داده (Data Link Layer)، زیرلایه MAC (Medium Access Control) وظیفه مدیریت دسترسی به رسانه/کانال مشترک را بر عهده دارد، در حالی که LLC ارتباط منطقی و کنترل جریان/خطا را مدیریت می کند.",
      "note": "کلید PDF اشتباه است: زیر گزینه ۳ (LLC) خط کشیده شده، اما پاسخ فنی صحیح MAC (اندیس 1) است."
    },
    {
      "id": 256,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 59,
      "page": 9,
      "topic": "osi-tcpip",
      "question": "کدام لایه در مدل OSI وظیفه مدیریت نشانه را برعهده دارد؟",
      "options": [
        "لایه جلسه",
        "لایه پیوند داده",
        "لایه شبکه",
        "لایه نمایش"
      ],
      "answer": 0,
      "explanation": "مدیریت نشانه (Token Management) برای جلوگیری از اجرای همزمان یک عملیات بحرانی توسط دو طرف ارتباط، از وظایف لایه جلسه (Session Layer) است.",
      "note": "در صورت سوال «لابه» تایپی «لایه» است."
    },
    {
      "id": 257,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 60,
      "page": 9,
      "topic": "network-ip-subnetting",
      "question": "کدام پروتکل در لایه اینترنت مدل TCP/IP به کار می رود؟",
      "options": [
        "TCP",
        "FTP",
        "IP",
        "UDP"
      ],
      "answer": 3,
      "explanation": "پروتکل اصلی لایه اینترنت (Internet Layer) در مدل TCP/IP، پروتکل IP است؛ TCP و UDP متعلق به لایه انتقال و FTP متعلق به لایه کاربرد هستند.",
      "note": "در صورت سوال «پروتکا» تایپی «پروتکل» است. کلید PDF اشتباه است: زیر گزینه ۴ (UDP) خط کشیده شده، اما پاسخ فنی صحیح IP (اندیس 2) است."
    },
    {
      "id": 258,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 61,
      "page": 9,
      "topic": "physical-datalink",
      "question": "کابل زوج به هم تابیده شامل چند زوج سیم می باشد؟",
      "options": [
        "12",
        "8",
        "4",
        "2"
      ],
      "answer": 2,
      "explanation": "کابل های متداول شبکه اترنت از نوع زوج به هم تابیده (مانند Cat5e و Cat6) دارای ۴ زوج سیم (در مجموع ۸ رشته سیم مسی) هستند.",
      "note": "کلید پاسخ در فایل PDF علامت گذاری نشده است؛ مقدار ۲ (۴ زوج سیم) بر اساس استاندارد متداول کابل شبکه درج شده است. همچنین شماره سوال ۶۱ در PDF دو بار تکرار شده است."
    },
    {
      "id": 259,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 61,
      "page": 9,
      "topic": "physical-datalink",
      "question": "خط سیر مستقیم ویژگی کدام نوع فیبر نوری است؟",
      "options": [
        "تک حالته",
        "دوحالته",
        "چهارحالته",
        "چندحالته"
      ],
      "answer": 0,
      "explanation": "در فیبر نوری تک حالته (Single-mode)، قطر هسته بسیار کوچک است به طوری که نور عملاً در یک خط سیر مستقیم بدون بازتاب های متعدد حرکت می کند و پراکندگی مودی (Modal Dispersion) حذف می شود.",
      "note": "شماره سوال ۶۱ در PDF دو بار تکرار شده و گزینه های این سوال در بالای صفحه ۱۰ آمده اند؛ در صورت سوال «ویژکی» و «کداک» تایپی «ویژگی» و «کدام» هستند."
    },
    {
      "id": 260,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 62,
      "page": 10,
      "topic": "wireless-network",
      "question": "علت تفاوت فرکانس دریافت و ارسال در ماهواره ها کدام است؟",
      "options": [
        "افزایش محدوده پوشش",
        "افزایش سرعت ارسال",
        "تقویت سیگنال",
        "جلوگیری از تداخل سیگنال ها"
      ],
      "answer": 2,
      "explanation": "در ارتباطات ماهواره ای، فرکانس Uplink و Downlink متفاوت انتخاب می شوند تا سیگنال ارسالی پرقدرت ماهواره با سیگنال دریافتی ضعیف تداخل نکند.",
      "note": "کلید PDF اشتباه است: زیر گزینه ۳ (تقویت سیگنال) خط کشیده شده، اما پاسخ فنی صحیح گزینه ۴ (جلوگیری از تداخل سیگنال ها - اندیس 3) است."
    },
    {
      "id": 261,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 63,
      "page": 10,
      "topic": "physical-datalink",
      "question": "کدام گزینه نوع کابل و سیگنال در حلقه های محلی را بیان می کند؟",
      "options": [
        "زوج تابیده، دیجیتال",
        "زوج تابیده، آنالوگ",
        "فیبرنوری، دیجیتال",
        "فیبرنوری، آنالوگ"
      ],
      "answer": 3,
      "explanation": "در سیستم تلفن سنتی، حلقه محلی (Local Loop) که مشترک را به مرکز تلفن محلی متصل می کند از کابل زوج به هم تابیده و سیگنال آنالوگ استفاده می کند.",
      "note": "در صورت سوال «گدام» تایپی «کدام» است. کلید PDF اشتباه است: زیر گزینه ۴ (فیبرنوری، آنالوگ) خط کشیده شده، اما پاسخ فنی صحیح گزینه ۲ (زوج تابیده، آنالوگ - اندیس 1) است."
    },
    {
      "id": 262,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 64,
      "page": 10,
      "topic": "physical-datalink",
      "question": "در کدام روش راه گزینی پهنای باند رزرو می گردد؟",
      "options": [
        "مداری",
        "بسته ای",
        "پیام",
        "بسته ای و پیام"
      ],
      "answer": 2,
      "explanation": "تنها در راه گزینی مداری (Circuit Switching) پیش از انتقال داده یک مسیر اختصاصی ایجاد شده و پهنای باند مشخصی برای طول ارتباط رزرو می شود.",
      "note": "در صورت سوال «رزور» تایپی «رزرو» است. کلید PDF اشتباه است: زیر گزینه ۳ (پیام) خط کشیده شده، اما پاسخ فنی صحیح گزینه ۱ (مداری - اندیس 0) است."
    },
    {
      "id": 263,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 65,
      "page": 10,
      "topic": "physical-datalink",
      "question": "در کدام روش قاب بندی، از بایت گریز ویژه استفاده می شود؟",
      "options": [
        "شمارش کاراکترها",
        "بایت های نشانگر با درج بایت",
        "نشانگرهای ابتدایی و انتهایی با درج بیت",
        "تخطی از رمزگذاری لایه فیزیکی"
      ],
      "answer": 2,
      "explanation": "در روش قاب بندی بایت های نشانگر با درج بایت (Byte Stuffing)، برای جلوگیری از اشتباه گرفتن الگوی پرچم (FLAG) درون داده، یک بایت گریز ویژه (ESC) پیش از آن درج می شود.",
      "note": "کلید PDF اشتباه است: زیر گزینه ۳ (درج بیت) خط کشیده شده، اما پاسخ فنی صحیح گزینه ۲ (بایت های نشانگر با درج بایت - اندیس 1) است."
    },
    {
      "id": 264,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 66,
      "page": 10,
      "topic": "physical-datalink",
      "question": "برای تشخیص ۵ بیت خطا به کد با چه فاصله همینگی نیاز است؟",
      "options": [
        "4",
        "5",
        "6",
        "7"
      ],
      "answer": 2,
      "explanation": "برای تشخیص حداکثر d خطای بیتی، حداقل فاصله همینگ کد باید برابر $d + 1$ باشد؛ بنابراین برای تشخیص ۵ بیت خطا به فاصله همینگ $5 + 1 = 6$ نیاز است."
    },
    {
      "id": 265,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 67,
      "page": 10,
      "topic": "physical-datalink",
      "question": "کدام یک از پروتکل های دستیابی چندگانه زیر یک قرارداد رزرو سازی است؟",
      "options": [
        "Bitmap",
        "CSMA/CD",
        "Slotted ALOHA",
        "Pure ALOHA"
      ],
      "answer": 3,
      "explanation": "پروتکل Bitmap یک روش بدون برخورد و مبتنی بر رزرو سازی است که در آن ایستگاه ها قبل از ارسال نوبت خود را در بازه رقابت اعلام می کنند؛ ALOHA و CSMA/CD مبتنی بر رقابت هستند.",
      "note": "در صورت سوال «چنذگانه» و «رزور» تایپی «چندگانه» و «رزرو» هستند. کلید PDF اشتباه است: زیر گزینه ۴ (Pure ALOHA) خط کشیده شده، اما پاسخ فنی صحیح Bitmap (اندیس 0) است."
    },
    {
      "id": 266,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 68,
      "page": 10,
      "topic": "wireless-network",
      "question": "در پروتکل MACA دستگاهی که فقط در برد گیرنده قراردارد، کدام قاب را می شنود؟",
      "options": [
        "RTS",
        "ACK",
        "DATA",
        "CTS"
      ],
      "answer": 3,
      "explanation": "در پروتکل MACA، ایستگاهی که فقط در محدوده پوشش گیرنده است قاب RTS فرستنده را نمی شنود، بلکه قاب CTS (Clear to Send) ارسالی از گیرنده را دریافت می کند و تا پایان انتقال سکوت می کند.",
      "note": "در PDF «\\روتکل» و «دستگاهس» تایپی «پروتکل» و «دستگاهی» هستند."
    },
    {
      "id": 267,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 69,
      "page": 10,
      "topic": "physical-datalink",
      "question": "استاندارد اترنت 10Base5 از کدام نوع کابل استفاده می کند؟",
      "options": [
        "زوج تابیده",
        "فیبرنوری",
        "کواکسیال ضخیم",
        "کواکسیال نازک"
      ],
      "answer": 1,
      "explanation": "استاندارد اترنت 10Base5 (معروف به Thicknet) از کابل کواکسیال ضخیم با حداکثر طول سگمنت ۵۰۰ متر استفاده می کند.",
      "note": "گزینه های این سوال در بالای صفحه ۱۱ قرار دارند. کلید PDF اشتباه است: زیر گزینه ۲ (فیبرنوری) خط کشیده شده، اما پاسخ فنی صحیح گزینه ۳ (کواکسیال ضخیم - اندیس 2) است."
    },
    {
      "id": 268,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 70,
      "page": 11,
      "topic": "physical-datalink",
      "question": "در کدام گزینه اختلاف کدینگ منچستر و منچستر تفاضلی صحیح بیان شده است؟",
      "options": [
        "پهنای باند دو برابری منچستر تفاضلی نسبت به منچستر",
        "ایمنی بیشتر منچستر تفاضلی نسبت به منچستر",
        "نرخ ارسال دو برابری منچستر نسبت به منچستر تفاضلی",
        "تجهیزات پیچیده تر منچستر نسبت به منچستر تفاضلی"
      ],
      "answer": 2,
      "explanation": "منچستر و منچستر تفاضلی پهنای باند و نرخ ارسال یکسانی دارند؛ مزیت منچستر تفاضلی نسبت به منچستر معمولی، مصونیت/ایمنی بیشتر در برابر نویز و عدم حساسیت به معکوس شدن قطبیت سیم است.",
      "note": "در PDF «اخالف»، «منچسر» و «بیتشر» تایپی «اختلاف»، «منچستر» و «بیشتر» هستند. کلید PDF اشتباه است: زیر گزینه ۳ خط کشیده شده، اما پاسخ فنی صحیح گزینه ۲ (اندیس 1) است."
    },
    {
      "id": 269,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 80,
      "page": 11,
      "topic": "wireless-network",
      "question": "فناوری بلوتوث کدام نوع شبکه را تشکیل می دهد؟",
      "options": [
        "WAN",
        "LAN",
        "MAN",
        "PAN"
      ],
      "answer": 3,
      "explanation": "فناوری بلوتوث برای اتصال بی سیم دستگاه های شخصی در فاصله کوتاه طراحی شده و شبکه شخصی (PAN - Personal Area Network) تشکیل می دهد.",
      "note": "شماره گذاری سوالات در PDF از ۷۰ مستقیماً به ۸۰ پریده است."
    },
    {
      "id": 270,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 81,
      "page": 11,
      "topic": "routing",
      "question": "کدام الگوریتم مسیریابی زیر یک الگوریتم ایستا است؟",
      "options": [
        "بردار فاصله",
        "حالت پیوند",
        "دایجسترا",
        "سلسله مراتبی"
      ],
      "answer": 1,
      "explanation": "بردار فاصله (Distance Vector) و حالت پیوند (Link State) الگوریتم های مسیریابی پویا (تطبیقی) هستند، در حالی که الگوریتم کوتاه ترین مسیر دایجسترا (بر روی گراف ثابت، طبق تقسیم بندی کتاب تننبام) جزو الگوریتم های ایستا (غیرتطبیقی) دسته بندی می شود.",
      "note": "در صورت سوال «الگوزیتم» تایپی «الگوریتم» است. کلید PDF اشتباه است: زیر گزینه ۲ (حالت پیوند) خط کشیده شده، اما پاسخ فنی صحیح دایجسترا (اندیس 2) است."
    },
    {
      "id": 271,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 82,
      "page": 11,
      "topic": "routing",
      "question": "درخت حاصل از اصل بهینگی در الگوریتم های مسیر یابی کدام است؟",
      "options": [
        "sink",
        "dv",
        "Ls",
        "echo"
      ],
      "answer": 1,
      "explanation": "بر اساس اصل بهینگی (Optimality Principle)، اجتماع کوتاه ترین مسیرها از تمام مسیریاب ها به یک مقصد مشخص، درختی بدون حلقه به نام درخت فروکافت یا Sink Tree تشکیل می دهد.",
      "note": "در صورت سوال «الکوریتم» تایپی «الگوریتم» است. کلید PDF اشتباه است: زیر گزینه ۲ (dv) خط کشیده شده، اما پاسخ فنی صحیح sink (اندیس 0) است."
    },
    {
      "id": 272,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 83,
      "page": 11,
      "topic": "routing",
      "question": "در الگوریتم مسیریابی حالت پیوند، تاخیر هر مسیریاب تا همسایه اش چگونه اندازه گیری می شود؟",
      "options": [
        "با ارسال بسته hello",
        "با فرستادن بسته echo",
        "با ایجاد بسته های حالت پیوند",
        "با استفاده از الگوریتم سیل آسا"
      ],
      "answer": 0,
      "explanation": "در الگوریتم حالت پیوند (طبق مدل تننبام)، از بسته HELLO برای کشف و شناسایی همسایه ها و از بسته ECHO برای اندازه گیری زمان رفت و برگشت (تاخیر/هزینه) تا همسایه ها استفاده می شود.",
      "note": "کلید PDF اشتباه است: زیر گزینه ۱ (با ارسال بسته hello) خط کشیده شده، اما پاسخ فنی صحیح گزینه ۲ (با فرستادن بسته echo - اندیس 1) است."
    },
    {
      "id": 273,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 84,
      "page": 11,
      "topic": "network-ip-subnetting",
      "question": "کدام بیت در سرایند پروتکل IP بیانگر عدم قطعه بندی است؟",
      "options": [
        "DF",
        "MF",
        "Fragment offset",
        "Type of service"
      ],
      "answer": 0,
      "explanation": "بیت DF (Don't Fragment) در سرایند بسته IPv4 در صورت برابر ۱ بودن نشان دهنده مجاز نبودن قطعه بندی بسته است."
    },
    {
      "id": 274,
      "exam": 5,
      "source": "soal 85..pdf",
      "qNum": 85,
      "page": 11,
      "topic": "network-ip-subnetting",
      "question": "در کدام پروتکل زیر، امکان تنظیم خودکار آدرس IP در شبکه وجود دارد؟",
      "options": [
        "ARP",
        "RARP",
        "DHCP",
        "BOOTP"
      ],
      "answer": 1,
      "explanation": "پروتکل DHCP (Dynamic Host Configuration Protocol) امکان تخصیص و تنظیم خودکار و پویای آدرس IP و سایر پارامترهای شبکه را برای میزبان ها فراهم می کند، در حالی که RARP تنها نگاشت ایستا از MAC به IP انجام می دهد.",
      "note": "در صورت سوال «پر.تکل» تایپی «پروتکل» است. کلید PDF اشتباه است: زیر گزینه ۲ (RARP) خط کشیده شده، اما پاسخ فنی صحیح DHCP (اندیس 2) است."
    },
    {
      "id": 275,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 1,
      "page": 2,
      "topic": "physical-datalink",
      "question": "پهنای باند مورد نیاز در روش کد کردن منچستر چند برابر روش کد کردن معمولی است؟",
      "options": [
        "1",
        "2",
        "4",
        "8"
      ],
      "answer": 1,
      "explanation": "در کدگذاری منچستر به ازای هر بیت دو تغییر سیگنال (در میانه بازه بیت) وجود دارد، بنابراین پهنای باند مورد نیاز دو برابر کدگذاری معمولی (NRZ) است."
    },
    {
      "id": 276,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 2,
      "page": 2,
      "topic": "wireless-network",
      "question": "شبکه تلفن همراه جزء کدامیک از شبکه های زیر محسوب می شود؟",
      "options": [
        "WAN",
        "MAN",
        "LAN",
        "SAN"
      ],
      "answer": 0,
      "explanation": "شبکه تلفن همراه گستره جغرافیایی وسیع (در حد شهرها و کشورها) را پوشش می‌دهد و از این نظر جزء شبکه‌های گسترده (WAN) طبقه‌بندی می‌شود."
    },
    {
      "id": 277,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 3,
      "page": 2,
      "topic": "osi-tcpip",
      "question": "پروتکل های انتقال فایل (FTP) و پست الکترونیک (SMTP) مربوط به کدام لایه از مدل TCP/IP می باشند؟",
      "options": [
        "واسط شبکه",
        "اینترنت",
        "انتقال",
        "کاربرد"
      ],
      "answer": 3,
      "explanation": "پروتکل‌های FTP (انتقال فایل) و SMTP (ارسال ایمیل) هر دو در لایه کاربرد (Application) مدل TCP/IP قرار دارند."
    },
    {
      "id": 278,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 4,
      "page": 2,
      "topic": "physical-datalink",
      "question": "در کدام توپولوژی همه ایستگاه ها به یک دستگاه مرکزی به نام HUB متصل هستند؟",
      "options": [
        "گذرگاه",
        "ستاره (BUS)",
        "حلقوی (Star)",
        "حلقوی نشانه دار (Ring) (Token Ring)"
      ],
      "answer": 1,
      "explanation": "در توپولوژی ستاره (Star) تمام ایستگاه‌ها به یک گره مرکزی مانند Hub یا Switch متصل می‌شوند.",
      "note": "در PDF به دلیل قالب‌بندی راست‌به‌چپ، نام‌های انگلیسی (BUS، Star و Ring) با یک گزینه جابه‌جا چاپ شده‌اند."
    },
    {
      "id": 279,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 5,
      "page": 2,
      "topic": "physical-datalink",
      "question": "فاصله همینگ دو کد 10001001 و 10110001 کدام است؟",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "answer": 2,
      "explanation": "فاصله همینگ برابر تعداد بیت‌های متفاوت است. این دو رشته در ۳ بیت (موقعیت‌های ۳، ۴ و ۵ از چپ) با هم اختلاف دارند."
    },
    {
      "id": 280,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 6,
      "page": 2,
      "topic": "physical-datalink",
      "question": "در این نوع از پروتکل CSMA: \"اگر کانال آزاد بود عمل انتقال را با احتمال P انجام داده و با احتمال q=1-p آن را تا مقطع زمانی بعدی به تاخیر می اندازیم.\"",
      "options": [
        "CSMA ناپایدار",
        "CSMA پایدار",
        "CSMA پایدار p",
        "CSMA ناپایدار p"
      ],
      "answer": 2,
      "explanation": "این تعریف مربوط به پروتکل p-persistent CSMA (پایدار p) است که در کانال‌های اسلات‌شده به کار می‌رود.",
      "note": "در PDF عبارت q=1-p به شکل q=1)p و ترتیب حروف انگلیسی گزینه‌های ۳ و ۴ بر اثر چیدمان راست‌به‌چپ به‌هم‌ریخته چاپ شده است."
    },
    {
      "id": 281,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 7,
      "page": 2,
      "topic": "routing",
      "question": "کدام گزینه پروتکل مسیریابی درونی است؟",
      "options": [
        "OSPF",
        "ICMP",
        "BootP",
        "BGP"
      ],
      "answer": 0,
      "explanation": "OSPF یک پروتکل مسیریابی داخلی (IGP) مبتنی بر حالت پیوند برای مسیریابی درون یک سیستم مستقل (AS) است؛ BGP پروتکل بیرونی است."
    },
    {
      "id": 282,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 8,
      "page": 2,
      "topic": "routing",
      "question": "در کدام الگوریتم مسیر یابی بسته ورودی روی همه خطوط خروجی فرستاده می شود؟",
      "options": [
        "حالت پیوند",
        "بردار فاصله",
        "سیل آسا",
        "دایجسترا"
      ],
      "answer": 2,
      "explanation": "در الگوریتم سیل آسا (Flooding)، هر بسته ورودی از تمام خطوط خروجی به جز خطی که از آن وارد شده ارسال می‌شود."
    },
    {
      "id": 283,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 9,
      "page": 2,
      "topic": "osi-tcpip",
      "question": "کدام گزینه از اهداف سیستم های باز است؟",
      "options": [
        "هزینه بیشتر",
        "توانایی کمتر",
        "قابلیت میان عملیاتی بین سازندگان وسایل مختلف",
        "توان مصرفی بیشتر"
      ],
      "answer": 3,
      "explanation": "هدف اصلی سیستم‌های باز (Open Systems) ایجاد قابلیت میان‌عملیاتی (Interoperability) بین تجهیزات سازندگان مختلف است (گزینه ۳).",
      "note": "کلید PDF گزینه ۴ (توان مصرفی بیشتر) را اعلام کرده که نادرست است؛ پاسخ صحیح فنی گزینه ۳ است."
    },
    {
      "id": 284,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 10,
      "page": 3,
      "topic": "osi-tcpip",
      "question": "کدام لایه در مدل TCP/IP شباهت زیادی به لایه شبکه در مدل OSI دارد؟",
      "options": [
        "انتقال",
        "کاربرد",
        "اینترنت",
        "میزبان شبکه"
      ],
      "answer": 2,
      "explanation": "لایه اینترنت (Internet) در مدل TCP/IP معادل و بسیار مشابه لایه شبکه (Network) در مدل OSI است و وظیفه آدرس‌دهی منطقی و مسیریابی را برعهده دارد."
    },
    {
      "id": 285,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 11,
      "page": 3,
      "topic": "application-layer",
      "question": "کدام گزینه از راهبردهای نهمین قانون برای نظام اقتصادی جدید (فناوری اطلاعات) به روایت کوین کلی نمی باشد؟",
      "options": [
        "مشتریان را مانند کارمندانتان تصور کنید",
        "مشتریان را از یکدیگر جدا نگهدارید",
        "مشتریان را به اندازه خودتان باهوش کنید",
        "به مشتریان آموزش دهید"
      ],
      "answer": 1,
      "explanation": "در کتاب قوانین جدید برای اقتصاد جدید کوین کلی، تاکید بر ارتباط، آموزش و توانمندسازی مشتریان است نه جدا نگه داشتن آن‌ها از یکدیگر."
    },
    {
      "id": 286,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 12,
      "page": 3,
      "topic": "osi-tcpip",
      "question": "مدل مرجع OSI به وسیله کدام سازمان تدوین شده است؟",
      "options": [
        "IEEE",
        "ANSI",
        "ISO",
        "IAB"
      ],
      "answer": 2,
      "explanation": "مدل مرجع هفت‌لایه OSI توسط سازمان بین‌المللی استانداردسازی (ISO) تدوین و معرفی شده است."
    },
    {
      "id": 287,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 13,
      "page": 3,
      "topic": "wireless-network",
      "question": "ماهواره‌های مدار متوسط به کدام نام معروف اند؟",
      "options": [
        "GEO",
        "MEO",
        "GPS",
        "LEO"
      ],
      "answer": 1,
      "explanation": "MEO مخفف Medium Earth Orbit و نام ماهواره‌های مدار متوسط زمین است."
    },
    {
      "id": 288,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 14,
      "page": 3,
      "topic": "transport-layer",
      "question": "کدام گزینه در مورد پروتکل TCP صحیح است؟",
      "options": [
        "یک پروتکل بدون اتصال است.",
        "غیر قابل اعتماد است.",
        "این پروتکل در لایه اینترنت از مدل TCP/IP استفاده می شود.",
        "کنترل جریان را مدیریت می کند."
      ],
      "answer": 3,
      "explanation": "TCP یک پروتکل اتصال‌گرا و قابل اعتماد در لایه انتقال است که از مکانیزم پنجره لغزان برای کنترل جریان (Flow Control) استفاده می‌کند."
    },
    {
      "id": 289,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 15,
      "page": 3,
      "topic": "network-ip-subnetting",
      "question": "ترجمه آدرس IP به آدرس فیزیکی در LAN توسط کدام پروتکل انجام می شود؟",
      "options": [
        "BGP",
        "ICMP",
        "RARP",
        "ARP"
      ],
      "answer": 3,
      "explanation": "پروتکل ARP (Address Resolution Protocol) آدرس منطقی IP را به آدرس فیزیکی (MAC) در شبکه محلی تبدیل می‌کند."
    },
    {
      "id": 290,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 16,
      "page": 3,
      "topic": "physical-datalink",
      "question": "کنترل دسترسی به رسانه از وظایف کدام لایه است؟",
      "options": [
        "فیزیکی",
        "پیوند داده ها",
        "شبکه",
        "انتقال"
      ],
      "answer": 1,
      "explanation": "کنترل دسترسی به رسانه (MAC) زیرلایه پایینی لایه پیوند داده (Data Link) در مدل OSI است."
    },
    {
      "id": 291,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 17,
      "page": 3,
      "topic": "physical-datalink",
      "question": "کدام هم بندی از هم بندی های شبکه های محلی است؟",
      "options": [
        "BUS",
        "STAR",
        "RING",
        "همه موارد"
      ],
      "answer": 3,
      "explanation": "گذرگاه (BUS)، ستاره (STAR) و حلقه (RING) همگی از توپولوژی‌های متداول در شبکه‌های محلی (LAN) هستند."
    },
    {
      "id": 292,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 18,
      "page": 4,
      "topic": "physical-datalink",
      "question": "منبع سیگنال در فیبر نوری کدام موج است؟",
      "options": [
        "الکتریکی",
        "نور",
        "مادون قرمز",
        "رادیویی"
      ],
      "answer": 1,
      "explanation": "در فیبر نوری اطلاعات به صورت پالس‌های نوری (تولید شده توسط LED یا لیزر) انتقال می‌یابند."
    },
    {
      "id": 293,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 19,
      "page": 4,
      "topic": "physical-datalink",
      "question": "کدام گزینه صحیح می باشد؟",
      "options": [
        "کابل جفت تابیده نوع پنج دارای تداخل بیشتر نسبت به کابل جفت تابیده نوع سه می باشد.",
        "کابل جفت تابیده نوع سه توانایی انتقال بهتر سیگنال در مسافتهای طولانی تر را نسبت به نوع پنج دارد.",
        "تعداد پیچ سیم در هر سانتیمتر در کابل جفت به هم تابیده نوع پنج نسبت به نوع سه بیشتر می باشد.",
        "علت اصلی به هم تابیده شدن سیم ها در کابلهای جفت به هم تابیده نوع سه و پنج کوتاه شدن طول سیم می باشد."
      ],
      "answer": 2,
      "explanation": "در کابل Cat5 تعداد پیچ‌ها در واحد طول بیشتر از Cat3 است که باعث کاهش تداخل الکترومغناطیسی و هم‌شنوایی (Crosstalk) می‌شود."
    },
    {
      "id": 294,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 20,
      "page": 4,
      "topic": "physical-datalink",
      "question": "کدام گزینه در مورد راه گزینی مداری صحیح است؟",
      "options": [
        "از روش انتقال ذخیره و هدایت استفاده می کند.",
        "زمان اتصال موضوع مهمی نیست",
        "تمام بسته ها از یک مسیر عبور می کنند",
        "پهنای باندی رزرو نمی شود."
      ],
      "answer": 2,
      "explanation": "در سوئیچینگ مداری (Circuit Switching)، پیش از ارسال داده یک مسیر اختصاصی با پهنای باند ثابت برقرار می‌شود و تمام داده‌ها از همان مسیر عبور می‌کنند.",
      "note": "در PDF گزینه ۲ به صورت «زمانن اتصال موضوع مهمی نیست» تایپ شده است."
    },
    {
      "id": 295,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 21,
      "page": 4,
      "topic": "routing",
      "question": "کدام یک از گزینه های زیر در مورد روش راه گزینی بسته صحیح است؟",
      "options": [
        "در روش راه گزینی بسته ای به ایجاد یک مسیر از قبل نیاز است.",
        "در روش راه گزینی بسته ای تمامی بسته ها از یک مسیر عبور می کند.",
        "در روش راه گزینی بسته ای شفافیت وجود ندارد.",
        "در روش راه گزینی بسته ای پهنای باند به صورت ثابت در نظر گرفته می شود."
      ],
      "answer": 2,
      "explanation": "گزینه‌های ۱، ۲ و ۴ ویژگی‌های سوئیچینگ مداری هستند؛ در سوئیچینگ بسته‌ای (داده‌گرام) به علت تاخیر متغیر و صف‌بندی، شفافیت زمانی (Transparency) وجود ندارد."
    },
    {
      "id": 296,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 22,
      "page": 4,
      "topic": "application-layer",
      "question": "در روش جدول در هم توزیع شده (DHT) یک گره برای ایجاد یک دسته جدید باید یک زوج کلید-مقدار به صورت (torrent, my-IP-address) را در نمایه درج نماید. کدام گزینه نشان دهنده نحوه محاسبه مقدار my-IP-address است؟",
      "options": [
        "hash(torrent)",
        "hash(successor(torrent))",
        "successor(hash(torrent))",
        "predecessor(hash(torrent))"
      ],
      "answer": 2,
      "explanation": "در الگوریتم‌های DHT مانند Chord، کلید ابتدا هش می‌شود و سپس گره جانشین (successor) آن مقدار هش، مسئول نگهداری جفت کلید-مقدار است.",
      "note": "در PDF گزینه ۳ با غلط املایی succcssor و پرانتزهای گزینه‌های ۲ و ۴ بر اثر چیدمان راست‌به‌چپ جابه‌جا چاپ شده‌اند."
    },
    {
      "id": 297,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 23,
      "page": 5,
      "topic": "transport-layer",
      "question": "در پروتکل TCP به چه منظور از تصدیق دریافت گزینشی (SACK) استفاده می شود؟",
      "options": [
        "شمارش تعداد ACK های تکراری",
        "تشخیص بهتر بسته هایی که باید مجددا ارسال گردند",
        "تعیین مقدار بهینه برای اندازه پنجره گیرنده",
        "تعیین مقدار بهینه برای پارامتر آستانه"
      ],
      "answer": 1,
      "explanation": "قابلیت SACK در TCP به گیرنده اجازه می‌دهد دقیقاً مشخص کند کدام بلوک‌های غیرمتوالی دریافت شده‌اند تا فرستنده فقط بسته‌های گم‌شده را مجدداً ارسال کند."
    },
    {
      "id": 298,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 24,
      "page": 5,
      "topic": "application-layer",
      "question": "کدام گزینه صحیح است؟",
      "options": [
        "POP3 امکان دسته بندی و نمایش پیام های رسیده را در سرویس دهنده فراهم می کند.",
        "در IMAP هدف کاستن از باز سرویس دهنده است.",
        "POP3 پیام ها را برای همیشه در سرویس دهنده نگه می دارد.",
        "IMAP امکان مدیریت پیام ها بر روی سرویس دهنده را فراهم می کند."
      ],
      "answer": 3,
      "explanation": "برخلاف POP3 که معمولاً پیام‌ها را دانلود و از سرور حذف می‌کند، IMAP امکان نگهداری، پوشه‌بندی و مدیریت پیام‌ها روی سرور را فراهم می‌سازد.",
      "note": "در PDF گزینه ۲ کلمه «بار» به اشتباه «باز» تایپ شده است."
    },
    {
      "id": 299,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 25,
      "page": 5,
      "topic": "application-layer",
      "question": "کدام گزینه در رابطه با پروتکل های تلفن اینترنتی (Voip) صحیح است؟",
      "options": [
        "H.323 از انعطاف پذیری بیشتری نسبت به SIP برخوردار است.",
        "معماری H.323 ماژولار است در حالی که SIP از معماری یکپارچه ای برخوردار است.",
        "SIP از پشته پروتکلی کامل تری نسبت به H.323 برخوردار است.",
        "نقطه ضعف SIP مشکلات ناشی از ناسازگاری های بین سیستمی است."
      ],
      "answer": 3,
      "explanation": "SIP انعطاف‌پذیرتر و ماژولارتر از H.323 است و H.323 مجموعه کامل‌تری از پروتکل‌ها را دارد؛ از این رو در مقایسه منابع درسی گزینه ۴ صحیح انتخاب شده است."
    },
    {
      "id": 300,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 26,
      "page": 5,
      "topic": "cryptography-pki",
      "question": "در حالت رمزنگاری کتابچه کد الکترونیک (ECB) کدام مشکل امکان حمله را برا مهاجم فراهم می نماید؟",
      "options": [
        "تقسیم نمودن پیام به بلوک های با طول یکسان",
        "عدم رمزنگاری بلوک ها به طور مستقل",
        "امکان جا به جایی دو بلوک داده با اندازه یکسان و مقادیرهم نوع",
        "امکان استفاده مجدد از یک بردار آماده سازی (IV)"
      ],
      "answer": 2,
      "explanation": "در حالت ECB چون هر بلوک مستقل از سایر بلوک‌ها رمز می‌شود، مهاجم می‌تواند بلوک‌های رمز مشابه یا هم‌اندازه را جابه‌جا کند یا جایگزین نماید.",
      "note": "در PDF کلمه «برای» در صورت سوال به شکل «برا» تایپ شده است."
    },
    {
      "id": 301,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 27,
      "page": 6,
      "topic": "cryptography-pki",
      "question": "با استفاده از حمله روز تولد (birthday attack) تعداد عملیات مورد نیاز برای شکستن یک خلاصه پیام به طول 128 بیت کدام است؟",
      "options": [
        "2^128",
        "2^64",
        "2^32",
        "2^127"
      ],
      "answer": 2,
      "explanation": "در حمله روز تولد برای یافتن تصادم در یک تابع هش n بیتی، پیچیدگی عملیات تقریباً 2^(n/2) است؛ بنابراین برای ۱۲۸ بیت برابر 2^64 عملیات است.",
      "note": "کلید PDF گزینه ۳ (2^32) را اعلام کرده که نادرست است؛ پاسخ صحیح برای خلاصه پیام ۱۲۸ بیتی گزینه ۲ (2^64) است. توان‌ها در PDF بدون بالانویس چاپ شده‌اند."
    },
    {
      "id": 302,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 28,
      "page": 6,
      "topic": "cryptography-pki",
      "question": "توضیح زیر کدام یک از تکنیک های تحلیل رمزهای بلوکی را توصیف می کند؟ «در این روش با یک زوج بلوک فاش نوشته که فقط در تعداد کمی بیت اختلاف دارند آغاز کرده و در هر دور تکرار داخلی فرآیند رمزگذاری بررسی می شود.»",
      "options": [
        "تحلیل رمز تفاضلی",
        "تحلیل رمز خطی",
        "تحلیل زمانی رمز",
        "تحلیل ترافیمکی رمز"
      ],
      "answer": 0,
      "explanation": "تحلیل رمز تفاضلی (Differential Cryptanalysis) با بررسی نحوه انتشار اختلاف بین زوج متن‌های آشکار نزدیک به هم در دورهای رمزگذاری عمل می‌کند.",
      "note": "در PDF عبارت «متن آشکار» به صورت «فاش نوشته» و «ترافیکی» به صورت «ترافیمکی» تایپ شده‌اند."
    },
    {
      "id": 303,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 29,
      "page": 6,
      "topic": "cryptography-pki",
      "question": "کدام گزینه در رابطه با پروتکل IPsec در حالت های انتقال و تونل صحیح است؟",
      "options": [
        "عیب اصلی حالت انتقال افزودن یک سرآیند اضافی به بسته است.",
        "در حالت تونل کل بسته داخل یک بسته IP جدید با سرآیند مشابه بسته اولیه قرار می گیرد.",
        "حالت انتقال می تواند از تحلیل ترافیک ارسالی جلوگیری نماید.",
        "حالت های انتقال و تونل هر دو می توانند برای حفظ محرمانگی بسته های IP استفاده شوند."
      ],
      "answer": 3,
      "explanation": "هر دو حالت انتقال (Transport) و تونل (Tunnel) در پروتکل ESP از IPsec می‌توانند برای تامین محرمانگی بسته‌ها به کار روند."
    },
    {
      "id": 304,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 30,
      "page": 6,
      "topic": "physical-datalink",
      "question": "فرض کنید اطلاعاتی را می خواهیم ارسال کنیم که تنها از چهار کلمه ده بیتی زیر تشکیل شده است. تا چند بیت خطا را می توان در گیرنده تصحیح کرد؟\n11111 11111\n00000 11111\n00000 00000\n11111 00000",
      "options": [
        "2 بیت",
        "3 بیت",
        "4 بیت",
        "5 بیت"
      ],
      "answer": 0,
      "explanation": "حداقل فاصله همینگ بین این چهار کلمه‌کد ۵ است (d=5). طبق رابطه d ≥ 2t + 1، حداکثر می‌توان t = 2 بیت خطا را تصحیح کرد.",
      "note": "در PDF عبارت «که تنها از چهار» به شکل «کهنتها از چها» تایپ شده است."
    },
    {
      "id": 305,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 31,
      "page": 6,
      "topic": "physical-datalink",
      "question": "کدام گزینه در مورد روش TDM صحیح است؟",
      "options": [
        "نیازمند مدارهای آنالوگ است",
        "یک تسهیم سازی تقسیم طول موج است.",
        "تمام بسته ها از یک مسیر عبور می کنند",
        "پهنای باند رزرو نمی شود"
      ],
      "answer": 2,
      "explanation": "در تسهیم‌سازی تقسیم زمانی (TDM) بر پایه مدارهای دیجیتال، بازه‌های زمانی ثابتی رزرو می‌شود و داده‌ها از یک مسیر مشترک عبور می‌کنند."
    },
    {
      "id": 306,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 32,
      "page": 7,
      "topic": "physical-datalink",
      "question": "زیر لایه کنترل دستیابی به رسانه (MAC) مربوط به کدام لایه از مدل مرجع OSI می باشد؟",
      "options": [
        "فیزیکی",
        "پیوند داده",
        "شبکه",
        "انتقال"
      ],
      "answer": 1,
      "explanation": "لایه پیوند داده (Data Link) در استاندارد IEEE به دو زیرلایه LLC و MAC تقسیم می‌شود."
    },
    {
      "id": 307,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 33,
      "page": 7,
      "topic": "transport-layer",
      "question": "کدام گزینه از الگوریتم های کنترل ازدحام می باشد؟",
      "options": [
        "بردار فاصله",
        "سیل آسا",
        "سطل نشانه",
        "حالت پیوند"
      ],
      "answer": 2,
      "explanation": "سطل نشانه (Token Bucket) یکی از الگوریتم‌های شکل‌دهی ترافیک و کنترل ازدحام است؛ سایر گزینه‌ها الگوریتم‌های مسیریابی هستند."
    },
    {
      "id": 308,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 34,
      "page": 7,
      "topic": "routing",
      "question": "کدام مورد در رابطه با مدار مجازی صحیح می باشد؟",
      "options": [
        "هر بسته آدرس دقیق و کامل مبدا و مقصد را با خود حمل می کند",
        "هر بسته به طور مستقل مسیریابی می شود",
        "قبل از ارسال بسته ها، یک مسیر از مبدا به مقصد باید انجام شود",
        "مسیریاب نیازی به نگهداری اطلاعات در خصوص وضعیت مدار مجازی ندارند"
      ],
      "answer": 2,
      "explanation": "در شبکه‌های مدار مجازی (Virtual Circuit)، پیش از شروع انتقال بسته‌ها یک مسیر مشخص از مبدا تا مقصد برقرار می‌شود و روترها وضعیت آن را نگه می‌دارند."
    },
    {
      "id": 309,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 35,
      "page": 7,
      "topic": "routing",
      "question": "الگوریتم مسیریابی که به دایجسترا نسبت داده می شود کدام است؟",
      "options": [
        "حالت پیوند",
        "سیل آسا",
        "بردار فاصله",
        "کوتاهترین مسیر"
      ],
      "answer": 3,
      "explanation": "الگوریتم دایجسترا (Dijkstra) الگوریتم کلاسیک یافتن کوتاه‌ترین مسیر (Shortest Path) در گراف شبکه است."
    },
    {
      "id": 310,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 36,
      "page": 7,
      "topic": "wireless-network",
      "question": "شبکه تلفن همراه از کدام نوع شبکه می باشد؟",
      "options": [
        "ارتباطات داخل سیستمی",
        "شبکه گسترده بی سیم",
        "شبکه شهری",
        "شبکه محلی"
      ],
      "answer": 1,
      "explanation": "شبکه تلفن همراه (سلولی) یک شبکه گسترده بی‌سیم (Wireless WAN) محسوب می‌شود."
    },
    {
      "id": 311,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 37,
      "page": 7,
      "topic": "osi-tcpip",
      "question": "شبکه تلویزیون کابلی بهترین نمونه از کدام نوع شبکه است؟",
      "options": [
        "شبکه شهری",
        "شبکه گسترده بی سیم",
        "شبکه محلی بی سیم",
        "ارتباطات داخل سیستمی"
      ],
      "answer": 0,
      "explanation": "شبکه تلویزیون کابلی (CATV) نمونه کلاسیک یک شبکه شهری (MAN) است.",
      "note": "در PDF کلمه «تلویزیون» به صورت «تلوزیون» تایپ شده است."
    },
    {
      "id": 312,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 38,
      "page": 8,
      "topic": "osi-tcpip",
      "question": "کنترل گفتگو و مدیریت نشانه از وظایف کدام لایه مدل مرجع OSI می باشد؟",
      "options": [
        "پیوند داده ها",
        "انتقال",
        "فیزیکی",
        "جلسه"
      ],
      "answer": 3,
      "explanation": "کنترل دیالوگ (Dialog Control)، مدیریت نشانه (Token Management) و همگام‌سازی از وظایف اصلی لایه جلسه (Session) در مدل OSI هستند."
    },
    {
      "id": 313,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 39,
      "page": 8,
      "topic": "physical-datalink",
      "question": "کدامیک از گزینه های زیر جز الگوریتم های کنترل ازدحام با برخورد در شبکه های سیمی محسوب می شوند؟",
      "options": [
        "ALLOHA",
        "bitmap",
        "binary bitmap",
        "MACA"
      ],
      "answer": 0,
      "explanation": "ALOHA یک پروتکل دسترسی تصادفی مبتنی بر رقابت و برخورد است؛ bitmap و binary bitmap بدون برخورد هستند و MACA ویژه شبکه‌های بی‌سیم است.",
      "note": "در PDF نام ALOHA با غلط املایی ALLOHA چاپ شده است."
    },
    {
      "id": 314,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 40,
      "page": 8,
      "topic": "application-layer",
      "question": "کدام پروتکل این امکان را می دهد که آدرسش های IP را هم بصورت خودکار و هم به صورت دستی تنظیم کرد؟",
      "options": [
        "ARP",
        "DHCP",
        "ICMP",
        "RARP"
      ],
      "answer": 1,
      "explanation": "پروتکل DHCP می‌تواند تخصیص آدرس IP را به صورت پویا (خودکار) یا دستی/رزروشده انجام دهد.",
      "note": "در PDF کلمه «آدرس» به شکل «آدرسش» تایپ شده است."
    },
    {
      "id": 315,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 41,
      "page": 8,
      "topic": "transport-layer",
      "question": "کدام گزینه صحیح است؟",
      "options": [
        "در الگوریتم سطل نشانه وقتی صف پر باشد بسته ها حذف می شود",
        "هدف اصلی الگوریتم سطل سوراخ دار مسیریابی می باشد",
        "در الگوریتم سطل نشانه وقتی صف پر باشد بسته ها و نشانه ها حذف می شوند",
        "سطل سوراخ دار الگوی خروجی ثابتی را با سرعت میانگین و بدون توجه به میزان ترافیک اجرا می کند"
      ],
      "answer": 3,
      "explanation": "الگوریتم سطل سوراخ‌دار (Leaky Bucket) جریان ترافیک ورودی متغیر و انفجاری را به یک نرخ خروجی ثابت و یکنواخت تبدیل می‌کند."
    },
    {
      "id": 316,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 42,
      "page": 8,
      "topic": "application-layer",
      "question": "نظام اقتصاد شبکه ای از چه سمتی منتقل می شود؟",
      "options": [
        "از فضاها به مکانها",
        "از مکانها به فضاها",
        "از اعتماد به اجتماع",
        "از تجارت به اجتماع"
      ],
      "answer": 1,
      "explanation": "بر اساس دیدگاه کوین کلی، اقتصاد شبکه‌ای از مکان‌های فیزیکی به سمت فضاهای مجازی و شبکه‌ای منتقل می‌شود."
    },
    {
      "id": 317,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 43,
      "page": 8,
      "topic": "osi-tcpip",
      "question": "وظیفه سازمان IEEE چیست؟",
      "options": [
        "توسعه و هماهنگ سازی استانداردهای ملی",
        "تعریف و تدوین استانداردهای مخابراتی و ارتباطات داده ای",
        "تدوین استانداردهای بین المللی الکتریکی و الکترونیکی",
        "تحقیق در زمینه فناوری های جدید اینترنت"
      ],
      "answer": 1,
      "explanation": "انجمن IEEE مسئول تدوین استانداردهای بین‌المللی مهندسی برق و الکترونیک (از جمله سری 802) است؛ گزینه ۲ بیشتر توصیف‌کننده ITU-T است.",
      "note": "کلید PDF گزینه ۲ را اعلام کرده اما توصیف دقیق‌تر IEEE گزینه ۳ است."
    },
    {
      "id": 318,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 44,
      "page": 8,
      "topic": "osi-tcpip",
      "question": "کدام مورد وظیفه اصلی لایه شبکه در مدل OSI می باشد؟",
      "options": [
        "کنترل جریان",
        "مدیریت نشانه",
        "کنترل خطا",
        "مسیریابی"
      ],
      "answer": 3,
      "explanation": "مسیریابی (Routing) بسته‌ها از مبدا به مقصد اصلی‌ترین وظیفه لایه شبکه در مدل OSI است."
    },
    {
      "id": 319,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 45,
      "page": 9,
      "topic": "physical-datalink",
      "question": "کدام قرارداد از نوع قراردادهای بدون برخورد می باشد؟",
      "options": [
        "بیت نگاشت (bitmap)",
        "الوهای محض (Pure ALOHA)",
        "الوهای برهه ای (Slotted ALOHA)",
        "CSMA/CD"
      ],
      "answer": 0,
      "explanation": "پروتکل bitmap (بیت‌نگاشت) یک پروتکل بدون برخورد (Collision-Free) مبتنی بر رزرو نوبت است."
    },
    {
      "id": 320,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 46,
      "page": 9,
      "topic": "routing",
      "question": "کدام مورد نقطه ضعف مسیریابی سلسله مراتبی می باشد؟",
      "options": [
        "افزایش حافظه مصرفی",
        "افزایش زمان جستجو در جدول مسیریابی",
        "افزایش میانگین طول مسیر",
        "افزایش ورودی های جدول مسیریابی"
      ],
      "answer": 2,
      "explanation": "مسیریابی سلسله‌مراتبی اندازه جدول مسیریابی و حافظه مصرفی را کاهش می‌دهد، اما ممکن است باعث غیربهینه شدن و افزایش میانگین طول مسیر شود."
    },
    {
      "id": 321,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 47,
      "page": 9,
      "topic": "application-layer",
      "question": "کدامیک از جملات زیر صحیح است؟",
      "options": [
        "نظام اقتصاد شبکهای وابسته به اشیاء و امور ملموس است",
        "در نظام اقتصاد شبکهای جدید به سمت تمرکزگرایی پیش می رویم",
        "ارزش از کمیابی پدید می آید",
        "برای دستیابی به بیشترین موفقیت ابتدا باید وب را تغذیه کرد"
      ],
      "answer": 3,
      "explanation": "در قوانین اقتصاد شبکه‌ای کوین کلی، «ابتدا وب را تغذیه کن» (Feed the Web First) یکی از اصول کلیدی موفقیت است."
    },
    {
      "id": 322,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 48,
      "page": 9,
      "topic": "wireless-network",
      "question": "تفاوت WAN بی سیم با LAN بی سیم در چیست؟",
      "options": [
        "برد بیشتر، حجم انتقال داده بیشتر",
        "برد بیشتر، حجم انتقال داده کمتر",
        "برد کمتر، حجم انتقال داده بیشتر",
        "برد کمتر، حجم انتقال داده کمتر"
      ],
      "answer": 1,
      "explanation": "شبکه‌های بی‌سیم گسترده (WWAN) برد پوشش بسیار بیشتری نسبت به شبکه‌های محلی بی‌سیم (WLAN) دارند اما معمولاً نرخ انتقال داده آن‌ها کمتر است."
    },
    {
      "id": 323,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 49,
      "page": 9,
      "topic": "physical-datalink",
      "question": "در یک کانال با نسبت سیگنال به اختلال گرمایی 30 db و پهنای باند 3000 Hz حداکثر سرعت داده چقدر است؟",
      "options": [
        "30 Kbps",
        "3000 bps",
        "30000 kbps",
        "3 Mbps"
      ],
      "answer": 0,
      "explanation": "طبق قضیه شانون: از 30 dB داریم S/N = 1000. پس C = 3000 × log2(1001) ≈ 3000 × 9.97 ≈ 30 Kbps."
    },
    {
      "id": 324,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 50,
      "page": 9,
      "topic": "osi-tcpip",
      "question": "به قواعد برقراری ارتباط بین یک لایه با لایه ی همتای آن چه می گویند؟",
      "options": [
        "واسط",
        "پروتکل",
        "خدمات",
        "معماری شبکه"
      ],
      "answer": 1,
      "explanation": "مجموعه قواعد و قراردادهای ارتباطی بین دو لایه همتا (Peer Layers) در دو میزبان، پروتکل نامیده می‌شود."
    },
    {
      "id": 325,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 51,
      "page": 10,
      "topic": "wireless-network",
      "question": "کدام نوع خدمات برای سیستم های بی سیم مناسب است؟",
      "options": [
        "اتصال گرا با اعلام وصول",
        "غیر اتصال گرا با اعلام وصول",
        "اتصال گرا بدون اعلام وصول",
        "غیر اتصال گرا بدون اعلام وصول"
      ],
      "answer": 1,
      "explanation": "در سیستم‌های بی‌سیم به دلیل نرخ خطای بالاتر کانال رادیویی، سرویس غیر‌اتصال‌گرا با اعلام وصول (Acknowledged Connectionless) مناسب است.",
      "note": "در PDF گزینه ۲ کلمه «اتصال» به اشتباه «اصال» تایپ شده است."
    },
    {
      "id": 326,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 52,
      "page": 10,
      "topic": "osi-tcpip",
      "question": "Telnet جزء پروتکل های کدام لایه از مدل TCP/IP است؟",
      "options": [
        "کاربرد",
        "انتقال",
        "اینترنت",
        "میزبان به شبکه"
      ],
      "answer": 0,
      "explanation": "پروتکل دسترسی از راه دور Telnet در لایه کاربرد مدل TCP/IP قرار دارد."
    },
    {
      "id": 327,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 53,
      "page": 10,
      "topic": "physical-datalink",
      "question": "زمان قاب برابر ........ است",
      "options": [
        "زمان مورد نیاز برای انتقال قابی استاندارد با طول ثابت",
        "طول قاب تقسیم بر سرعت بیت",
        "زمان تولید یک قاب در فرستنده",
        "زمان مورد نیاز برای انتقال قابی استاندارد با طول قاب تقسیم بر سرعت بیت"
      ],
      "answer": 3,
      "explanation": "زمان قاب (Frame Time) مدت زمان لازم برای قرار دادن یک قاب استاندارد روی لینک است که برابر با طول قاب تقسیم بر نرخ بیت است."
    },
    {
      "id": 328,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 54,
      "page": 10,
      "topic": "wireless-network",
      "question": "GPS جزء کدام دسته ا ماهواره هاست؟",
      "options": [
        "LEO",
        "MEO",
        "GEO",
        "MEO و LEO"
      ],
      "answer": 1,
      "explanation": "ماهواره‌های سامانه موقعیت‌یاب جهانی (GPS) در مدار متوسط زمین (MEO) قرار دارند.",
      "note": "در PDF کلمه «از» به صورت «ا» تایپ شده است."
    },
    {
      "id": 329,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 55,
      "page": 10,
      "topic": "physical-datalink",
      "question": "برای تصحیح d خطا به چه فاصله همینگی نیاز است؟",
      "options": [
        "d",
        "d+1",
        "d+2",
        "2d+1"
      ],
      "answer": 3,
      "explanation": "برای تشخیص d خطا فاصله همینگ d+1 و برای تصحیح d خطا فاصله همینگ حداقل 2d+1 لازم است.",
      "note": "در PDF شماره‌گذاری گزینه‌های ۱ و ۴ بر اثر چیدمان راست‌به‌چپ جابه‌جا چاپ شده است (پاسخ صحیح 2d+1 است)."
    },
    {
      "id": 330,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 56,
      "page": 10,
      "topic": "routing",
      "question": "کدام گزینه از اعمالی که باید مسیریاب حالت پیوند انجام دهد نیست؟",
      "options": [
        "شناخت همسایه ها و آدرس آنها",
        "محاسبه تاخیر یا هزینه تا همسایه ها",
        "بدست آوردن آدرس شبکه همسایه های ماشین مقصد",
        "ایجاد بسته های گویای تمام اطلاعات بدست آمده"
      ],
      "answer": 2,
      "explanation": "هر مسیریاب حالت پیوند (Link State) همسایه‌های خودش را کشف کرده، هزینه تا آن‌ها را می‌سنجد و در بسته LSP منتشر می‌کند و نیازی به کشف مستقیم همسایه‌های ماشین مقصد ندارد."
    },
    {
      "id": 331,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 57,
      "page": 11,
      "topic": "transport-layer",
      "question": "لایه انتقال در مدل TCP/IP:",
      "options": [
        "به صورت غیر قابل اعتماد و بدون اتصال UDP و قابل اعتماد و با اتصال TCP است.",
        "به صورت غیر قابل اعتماد و بدون اتصال UDP است.",
        "به صورت قابل اعتماد و با اتصال TCP است.",
        "به صورت غیر قابل اعتماد و بدون اتصال TCP و قابل اعتماد و با اتصال UDP است."
      ],
      "answer": 0,
      "explanation": "لایه انتقال TCP/IP دو پروتکل اصلی ارائه می‌دهد: TCP (اتصال‌گرا و قابل اعتماد) و UDP (بدون اتصال و غیرقابل اعتماد)."
    },
    {
      "id": 332,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 58,
      "page": 11,
      "topic": "application-layer",
      "question": "پروتکل سیستم نامگذاری دامنه کدام است و در چه لایه ای از مدل مرجع TCP/IP استفاده می شود؟",
      "options": [
        "HTTP و نمایش",
        "HTTP و کاربرد",
        "DNS و کاربرد",
        "DNS و نمایش"
      ],
      "answer": 2,
      "explanation": "سامانه نام‌گذاری دامنه توسط پروتکل DNS در لایه کاربرد (Application) مدل TCP/IP پیاده‌سازی می‌شود."
    },
    {
      "id": 333,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 59,
      "page": 11,
      "topic": "wireless-network",
      "question": "در چه باندهایی امواج رادیویی از زمین تبعیت کرده و از انحنای زمین الگو می گیرند؟",
      "options": [
        "HF و HF",
        "LF و VHF",
        "VLF و MF و LF",
        "MF و LF و HF"
      ],
      "answer": 3,
      "explanation": "در کتاب تننباوم، امواج رادیویی در باندهای VLF، LF و MF از انحنای زمین پیروی می‌کنند (گزینه ۳) و امواج HF از یونوسفر بازتاب می‌شوند.",
      "note": "در PDF شماره گزینه ۴ به اشتباه «۳)» و گزینه ۱ به صورت «HF و HF» چاپ شده است؛ همچنین کلید PDF گزینه ۴ را اعلام کرده که با منابع علمی (گزینه ۳: VLF، LF و MF) مغایرت دارد."
    },
    {
      "id": 334,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 60,
      "page": 11,
      "topic": "physical-datalink",
      "question": "کدام تسهیم سازی با الکترونیک دیجیتال کنترل می شود؟",
      "options": [
        "FDM",
        "TDM",
        "WDM",
        "WDM و FDM"
      ],
      "answer": 1,
      "explanation": "تسهیم‌سازی تقسیم زمانی (TDM) با استفاده از مدارات و الکترونیک دیجیتال کنترل می‌شود؛ FDM و WDM ذاتاً آنالوگ/نوری هستند."
    },
    {
      "id": 335,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 61,
      "page": 11,
      "topic": "wireless-network",
      "question": "به اتصال چند Piconet چه می گویند؟",
      "options": [
        "LAN",
        "PAN",
        "Scatternet",
        "SIG"
      ],
      "answer": 2,
      "explanation": "در فناوری بلوتوث، از اتصال چند شبکه کوچک (Piconet) به یکدیگر یک Scatternet تشکیل می‌شود."
    },
    {
      "id": 336,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 62,
      "page": 11,
      "topic": "physical-datalink",
      "question": "حداکثر طول قطعه، در شبکه ای که از کابل کواکسیال نازک استفاده می کند چند متر است و مزیت آن کدام است؟",
      "options": [
        "500، ارزان بودن سیستم",
        "185، عدم نیاز به هاب",
        "100، کارآیی و سرعت بسیار بالا",
        "10، مناسبترین انتخاب برای بین ساختمانها"
      ],
      "answer": 1,
      "explanation": "در استاندارد 10Base2 (کواکسیال نازک یا Thinnet)، حداکثر طول هر قطعه ۱۸۵ متر است و ایستگاه‌ها بدون نیاز به هاب به صورت زنجیره‌ای متصل می‌شوند."
    },
    {
      "id": 337,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 63,
      "page": 11,
      "topic": "network-ip-subnetting",
      "question": "پیام Echo جزء کدام پروتکل است؟",
      "options": [
        "ARP",
        "ICMP",
        "ARAP",
        "DHCP"
      ],
      "answer": 1,
      "explanation": "پیام‌های Echo Request و Echo Reply (که در دستور ping استفاده می‌شوند) جزء پروتکل ICMP هستند."
    },
    {
      "id": 338,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 64,
      "page": 12,
      "topic": "wireless-network",
      "question": "نام شبکه ای پویا بدون هیچ زیر ساخت و یا کنترل مرکزی چیست؟",
      "options": [
        "ad hoc",
        "LAN",
        "WAN",
        "WAN و ad hoc"
      ],
      "answer": 0,
      "explanation": "شبکه Ad-hoc یک شبکه بی‌سیم پویا و بدون نیاز به زیرساخت ثابت (مانند اکسس‌پوینت) یا کنترل مرکزی است."
    },
    {
      "id": 339,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 65,
      "page": 12,
      "topic": "network-ip-subnetting",
      "question": "آدرس IP 127.xx.yy.zz به چه منظوری به کار می رود؟",
      "options": [
        "بخش همگانی",
        "تست حلقه برگشت",
        "پخش همگانی در شبکه راه دور",
        "راه اندازی"
      ],
      "answer": 1,
      "explanation": "بازه 127.0.0.0/8 در IPv4 برای تست حلقه برگشت (Loopback) داخلی میزبان رزرو شده است.",
      "note": "در PDF گزینه ۱ «پخش همگانی» به شکل «بخش همگانی» تایپ شده است."
    },
    {
      "id": 340,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 66,
      "page": 12,
      "topic": "physical-datalink",
      "question": "از کدام کابل در اترنت گیگابایت استفاده نمی شود؟",
      "options": [
        "UTP CAT3",
        "STP",
        "فیبر نوری 10 میکرونی",
        "فیبرنوری 50 میکرونی"
      ],
      "answer": 0,
      "explanation": "کابل UTP رده ۳ (Cat3) پهنای باند کافی برای اترنت گیگابیتی ندارد و در آن استفاده نمی‌شود.",
      "note": "در PDF واژه «گیگابیت» به اشتباه «گیگابایت» تایپ شده است."
    },
    {
      "id": 341,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 67,
      "page": 12,
      "topic": "wireless-network",
      "question": "پل ارتباطی بین WLAN و LAN چیست؟",
      "options": [
        "Bridge",
        "AP",
        "HUB",
        "Router"
      ],
      "answer": 1,
      "explanation": "نقطه دسترسی بی‌سیم (AP یا Access Point) نقش پل ارتباطی بین شبکه محلی بی‌سیم (WLAN) و شبکه محلی سیمی (LAN) را ایفا می‌کند."
    },
    {
      "id": 342,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 68,
      "page": 12,
      "topic": "physical-datalink",
      "question": "اگر کد همینگی 31 بیت باشد، تعداد بیت های کنترلی آن چند بیت است؟",
      "options": [
        "5",
        "4",
        "7",
        "6"
      ],
      "answer": 0,
      "explanation": "در کد همینگ، برای طول کل n = 31 داریم: 2^r ≥ n + 1 = 32 که نتیجه می‌دهد تعداد بیت‌های کنترلی r = 5 است."
    },
    {
      "id": 343,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 69,
      "page": 12,
      "topic": "routing",
      "question": "هزینه الگوریتم راه گزینی مداری براساس چیست؟",
      "options": [
        "فاصله",
        "ترافیک",
        "زمان",
        "فاصله و زمان"
      ],
      "answer": 3,
      "explanation": "در راه‌گزینی مداری، چون منابع مسیر برای کل مدت نشست رزرو می‌شوند، هزینه معمولاً بر اساس فاصله و زمان برقراری اتصال محاسبه می‌شود."
    },
    {
      "id": 344,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 70,
      "page": 12,
      "topic": "physical-datalink",
      "question": "اگر پهنای باند یک رسانه انتقال بین 4 فرستنده تسهیم سازی شود نام روش و میزان تاخیر کدام است؟",
      "options": [
        "FDM، دو برابر",
        "TDM، دو برابر",
        "FDM، چهار برابر",
        "TDM، چهار برابر"
      ],
      "answer": 2,
      "explanation": "در تسهیم‌سازی تقسیم فرکانسی (FDM) پهنای باند بین ۴ فرستنده تقسیم می‌شود و در نتیجه نرخ ارسال هر فرستنده یک‌چهارم و تاخیر ارسال چهار برابر می‌شود."
    },
    {
      "id": 345,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 71,
      "page": 12,
      "topic": "osi-tcpip",
      "question": "کدام لایه پایین ترین لایه ای است که با انتقال انتها به انتها سروکار دارد؟",
      "options": [
        "فیزیکی",
        "پیوند داده ها",
        "شبکه",
        "انتقال"
      ],
      "answer": 2,
      "explanation": "طبق متن کلاسیک تننباوم (فصل لایه شبکه)، لایه شبکه پایین‌ترین لایه‌ای است که با انتقال انتها‌به‌انتها (از میزبان مبدا به میزبان مقصد) سروکار دارد."
    },
    {
      "id": 346,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 72,
      "page": 12,
      "topic": "routing",
      "question": "برای مسیریابی بین ASها از چه پروتکلی استفاده می شود؟",
      "options": [
        "BGP",
        "OSPF",
        "سیل آسا",
        "مسیریابی حالت پیوند"
      ],
      "answer": 0,
      "explanation": "پروتکل BGP (Border Gateway Protocol) پروتکل استاندارد مسیریابی بیرونی برای تبادل مسیر بین سیستم‌های مستقل (AS) است."
    },
    {
      "id": 347,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 73,
      "page": 13,
      "topic": "transport-layer",
      "question": "کدام گزینه صحیح است؟",
      "options": [
        "با میل کردن بار به سمت ظرفیت شبکه، ظرفیت مفید با سرعت بیشتری افزایش می یابد.",
        "تاخیر تابعی از بار عرضه شده است.",
        "بار موثر واحد انتقال باری است که در آن تاخیر بیشینه باشد.",
        "با میل کردن بار به سمت ظرفیت شبکه توان همواره افزایش می یابد."
      ],
      "answer": 1,
      "explanation": "با افزایش بار عرضه‌شده به شبکه و نزدیک شدن به ظرفیت، صف‌ها پر شده و تاخیر به‌صورت تابعی از بار عرضه‌شده افزایش می‌یابد."
    },
    {
      "id": 348,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 74,
      "page": 13,
      "topic": "application-layer",
      "question": "در سرویس دهنده های نام (DNS) کدام نوع از رکوردهای منبع مشخص کننده ماشین هایی از دامنه است که اجازه ارسال ایمیل را دارند؟",
      "options": [
        "SRV",
        "MX",
        "SPF",
        "SOA"
      ],
      "answer": 2,
      "explanation": "رکورد SPF مشخص می‌کند کدام سرورها مجاز به ارسال ایمیل از طرف یک دامنه هستند (برخلاف MX که سرورهای دریافت‌کننده ایمیل را معرفی می‌کند)."
    },
    {
      "id": 349,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 75,
      "page": 13,
      "topic": "transport-layer",
      "question": "در پروتکل TCP از کدام تایمر برای پیشگیری از بن بست استفاده می شود؟",
      "options": [
        "تایمر مداومت",
        "تایمر پایداری",
        "TIME WAIT",
        "تایمر ارسال مجدد"
      ],
      "answer": 0,
      "explanation": "تایمر مداومت (Persistence Timer) برای جلوگیری از بن‌بست در زمانی که پیام باز شدن پنجره صفر گم شود به کار می‌رود."
    },
    {
      "id": 350,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 76,
      "page": 13,
      "topic": "osi-tcpip",
      "question": "کدام گزینه در رابطه با پروتکل خوشه در پشته پروتکلی شبکه های تاخیر پذیر (DTN) صحیح است؟",
      "options": [
        "پروتکل خوشه بر روی TCP/IP اجرا می شود.",
        "پروتکل خوشه برای شناسایی ماشین های مبدا و مقصد از آدرس های IP استفاده می کند.",
        "پروتکل خوشه یک پروتکل لایه کاربرد است که در لایه انتقال پیاده سازی شده است.",
        "در پروتکل خوشه منظور از نایب همان مبدا است که بر تحویل صحیح خوشه نظارت می کند."
      ],
      "answer": 0,
      "explanation": "پروتکل خوشه (Bundle Protocol) در شبکه‌های تاخیرپذیر (DTN) به عنوان یک لایه پوششی بر روی پروتکل‌های زیرین مانند TCP/IP اجرا می‌شود."
    },
    {
      "id": 351,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 77,
      "page": 13,
      "topic": "application-layer",
      "question": "کدام پروتکل ارتباطی با آوردن و نمایش صفحات وب ندارد اما به کاربر اجازه می دهد تا از داخل مرورگر ایمیل بفرستند؟",
      "options": [
        "sip",
        "mailto",
        "rtsp",
        "ftp"
      ],
      "answer": 1,
      "explanation": "طرحواره URI به نام mailto برای آغاز ارسال ایمیل از داخل مرورگر وب استفاده می‌شود و ارتباطی با واکشی صفحات وب ندارد."
    },
    {
      "id": 352,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 78,
      "page": 13,
      "topic": "application-layer",
      "question": "کدام یک از انواع MIME به ترتیب برای ارسال داده هائی از نوع اسناد PDF و ادغام چندین پیام در یک پیام واحد به کار می روند؟ (گزینه ها را از راست به چپ بخوانید)",
      "options": [
        "message, model",
        "multipart/alternative, model",
        "message, application",
        "multipart/digest, application"
      ],
      "answer": 3,
      "explanation": "نوع application (مانند application/pdf) برای اسناد PDF و نوع multipart/digest برای تجمیع چند پیام در یک پیام واحد به کار می‌رود.",
      "note": "گزینه‌های ۳ و ۴ این سوال در صفحه ۱۴ PDF قرار دارند."
    },
    {
      "id": 353,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 79,
      "page": 14,
      "topic": "application-layer",
      "question": "در شبکه های تحویل محتوا (CDN) کدام یک از تکنیک های زیر برای توزیع محتویات وب مستقل از تصمیم و انتخاب کاربران عمل می کند؟",
      "options": [
        "رهیافت آینه ای کردن",
        "رهیافت هدایت DNS",
        "رهیافت مزرعه سرویس دهنده",
        "رهیافت درخت توزیع با پروکسی وب"
      ],
      "answer": 1,
      "explanation": "در روش هدایت DNS (DNS Redirection)، سرور DNS به صورت شفاف و مستقل از تصمیم کاربر، او را به نزدیک‌ترین سرور CDN هدایت می‌کند."
    },
    {
      "id": 354,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 80,
      "page": 14,
      "topic": "transport-layer",
      "question": "کدام گزینه صحیح است؟",
      "options": [
        "از TSAP برای تمایز چند نقطه پایانی استفاده می شود که یک NSAP مشترک دارند.",
        "از NSAP برای تمایز چند ماشین استفاده می شود که یک آدرس IP مشترک دارند.",
        "آدرس های پورت نمونه ای از NSAP هستند.",
        "TSAP یک ماشین را به طور منحصر به فرد در کل شبکه مشخص می کند."
      ],
      "answer": 0,
      "explanation": "نقطه دسترسی سرویس انتقال (TSAP، مانند پورت در TCP/IP) چند فرآیند یا نقطه پایانی روی یک میزبان با NSAP (آدرس IP) مشترک را از هم متمایز می‌کند."
    },
    {
      "id": 355,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 81,
      "page": 14,
      "topic": "transport-layer",
      "question": "در پروتکل انتقال بی درنگ (RTP) کدام فیلد از سرآیند بسته این امکان را فراهم می آورد که در هر لحظه بتوان الگوریتم کدگذاری بسته ها را تغییر داد؟",
      "options": [
        "فیلد شناسه همزمان سازی مبدا",
        "فیلد شناسه مبدا مشارکت",
        "فیلد نوع محموله",
        "فیلد CC"
      ],
      "answer": 2,
      "explanation": "فیلد نوع محموله (Payload Type) در سرآیند RTP نوع کدگذاری رسانه را مشخص می‌کند و اجازه تغییر کدک را در طول ارسال می‌دهد."
    },
    {
      "id": 356,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 82,
      "page": 14,
      "topic": "cryptography-pki",
      "question": "در روش رمزگذاری DES سه گانه کدام حالت رمزنگاری/رمزگشایی امکان برقراری ارتباط با ماشین های DES معمولی را با انتخاب k1=k2 فراهم می کند (E به معنای رمزنگاری و D به معنای رمزگشایی است)؟",
      "options": [
        "حالت EEE",
        "حالت EDE",
        "حالت DDE",
        "حالت DED"
      ],
      "answer": 1,
      "explanation": "در حالت EDE، با قرار دادن k1 = k2 دو مرحله اول و دوم اثر یکدیگر را خنثی می‌کنند و خروجی برابر با DES ساده با کلید k1 خواهد بود."
    },
    {
      "id": 357,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 83,
      "page": 14,
      "topic": "cryptography-pki",
      "question": "حمله مرد-در-وسط (man-in-the-middle) از مشکلات اساسی کدام روش محسوب می گردد؟",
      "options": [
        "پروتکل احراز هویت کربروز",
        "الگوریتم RSA",
        "مبادله کلید دیفی هلمن",
        "احراز هویت نیدهام-شرودر"
      ],
      "answer": 1,
      "explanation": "پروتکل تبادل کلید دیفی‌هلمن (Diffie-Hellman) به دلیل نداشتن احراز هویت ذاتی طرفین، به طور کلاسیک در برابر حمله مرد در وسط آسیب‌پذیر است (گزینه ۳).",
      "note": "کلید PDF گزینه ۲ (الگوریتم RSA) را اعلام کرده که نادرست است؛ آسیب‌پذیری کلاسیک حمله مرد در وسط مربوط به مبادله کلید دیفی‌هلمن (گزینه ۳) است."
    },
    {
      "id": 358,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 84,
      "page": 15,
      "topic": "wireless-network",
      "question": "کدام گزینه در رابطه با امنیت شبکه های بی سیم صحیح است؟",
      "options": [
        "یک شبکه بی سیم را می توان با استفاده VPN با دیوار آتش به طور قابل قبولی امن نمود.",
        "در پروتکل WPA2 استفاده از گذرواژه مشترک بین ماشین ها به جای سرور احراز هویت مجزا امنیت کمتری دارد",
        "در 802.11i پروتکل TKIP نسبت به پروتکل CCMP امنیت بیشتری را فراهم می کند.",
        "در WPA2 با روش گذرواژه مشترک بین ماشین ها از کلید اصلی برای رمزنگاری بسته ها استفاده می شود."
      ],
      "answer": 1,
      "explanation": "حالت WPA2-Personal که از گذرواژه مشترک (PSK) استفاده می‌کند، نسبت به WPA2-Enterprise دارای سرور احراز هویت مجزا امنیت کمتری دارد."
    },
    {
      "id": 359,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 85,
      "page": 15,
      "topic": "transport-layer",
      "question": "UDP کدام قابلیت زیر را دارا می باشد؟",
      "options": [
        "کنترل جریان داده ها و جلوگیری از ازدحام",
        "کنترل خطای انتقال و ارسال مجدد",
        "حفظ ترتیب بسته ها",
        "واسط بین برنامه های کاربردی و IP"
      ],
      "answer": 3,
      "explanation": "UDP یک پروتکل ساده لایه انتقال است که بدون کنترل جریان، کنترل ازدحام یا تضمین ترتیب، فقط به عنوان واسطی بین برنامه‌های کاربردی و IP عمل می‌کند."
    },
    {
      "id": 360,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 86,
      "page": 15,
      "topic": "transport-layer",
      "question": "از مالتی پلکس رو به پایین در لایه انتقال با چه هدفی استفاده می شود؟",
      "options": [
        "ایجاد چند اتصال از طریق یک اتصال لایه شبکه",
        "افزایش پهنای باند موثر یک اتصال",
        "ایجاد مدارهای مجازی در شبکه های داده گرام",
        "کاهش سرعت اتصال با افزایش ازدحام"
      ],
      "answer": 1,
      "explanation": "مالتی‌پلکس رو به پایین (Splitting) ترافیک یک اتصال انتقال را بین چند اتصال لایه شبکه تقسیم می‌کند تا پهنای باند موثر افزایش یابد.",
      "note": "در PDF گزینه ۴ کلمه «ازدحام» به شکل «ازذحام» تایپ شده است."
    },
    {
      "id": 361,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 87,
      "page": 15,
      "topic": "transport-layer",
      "question": "برای افزایش کارآیی یک برنامه سرویس دهنده با پروتکل TCP، پروسه فرزند یا ریسمان جدید پس از اجرای کدام تابع زیر ایجاد می شود؟",
      "options": [
        "ACCEPT",
        "LISTEN",
        "SOCKET",
        "BIND"
      ],
      "answer": 0,
      "explanation": "در سرورهای همروند TCP، پس از پذیرش درخواست اتصال جدید توسط تابع ACCEPT، معمولاً یک فرآیند یا نخ جدید برای رسیدگی به آن کلاینت ایجاد می‌شود."
    },
    {
      "id": 362,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 88,
      "page": 15,
      "topic": "transport-layer",
      "question": "در برنامه واحد انتقال، تابع clock یک روتین وقفه است که با هر تیک ساعت فعال می شود. وظیفه اصلی این تابع چیست؟",
      "options": [
        "کم کردن یک واحد از تایمرهای مربوط به اتصال",
        "بررسی صف درخواستها برای پردازش درخواست جدید",
        "بررسی انقضای زمان درخواستهای اتصال وارد صف شده",
        "بررسی صف بسته های دریافتی و پردازش پیام جدید"
      ],
      "answer": 2,
      "explanation": "در روال وقفه clock واحد انتقال، تایمرها به‌روزرسانی شده و انقضای زمان انتظار درخواست‌ها و ارسال‌های معوق بررسی می‌شود.",
      "note": "در PDF گزینه ۳ کلمه «بررسی» به شکل «ببرسی» تایپ شده است؛ همچنین گزینه ۱ نیز با عملکرد کاهش تایمر در روال ساعت مرتبط است."
    },
    {
      "id": 363,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 89,
      "page": 16,
      "topic": "transport-layer",
      "question": "یکی از راهکارهای مسئله طول بافر در لایه انتقال، تخصیص یک بافر چرخه ای بزرگ به ازای هر اتصال است. این روش تحت چه شرایطی کارآیی خوبی نشان می دهد؟",
      "options": [
        "حجم مبادله بار کم باشد",
        "حجم مبادله بار زیاد باشد.",
        "طول بسته ها تغییرات زیادی داشته باشد",
        "طول بسته ها تقریبا ثابت (وحداکثر) باشد"
      ],
      "answer": 1,
      "explanation": "تخصیص یک بافر حلقوی بزرگ برای هر اتصال زمانی کارآمد است که حجم مبادله داده بالا باشد تا فضای رزروشده بلااستفاده نماند.",
      "note": "در PDF عبارت «لایه انتقال» به صورت «بلیه لنتقال» تایپ شده است."
    },
    {
      "id": 364,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 90,
      "page": 16,
      "topic": "transport-layer",
      "question": "پروتکل TCP کدام ویژگی زیر را دارا است؟",
      "options": [
        "پشتیبانی چندبخشی",
        "تعریف روش کدینگ انواع داده",
        "ایجاد اتصالات نقطه به نقطه",
        "حفظ مرز پیامها"
      ],
      "answer": 2,
      "explanation": "TCP اتصالات نقطه‌به‌نقطه (Point-to-Point) و جریانی (Byte-Stream) ایجاد می‌کند و از چندپخشی یا حفظ مرز پیام‌ها پشتیبانی نمی‌کند."
    },
    {
      "id": 365,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 91,
      "page": 16,
      "topic": "transport-layer",
      "question": "عکس العمل فرستنده در شبکه های مختلف (بی سیم و سیمی) در مقابل از دست رفتن یک بسته و انقضای مهلت دریافت ACK چیست؟",
      "options": [
        "در هر دو سرعت ارسال کاهش می یابد.",
        "در هر دو سرعت ارسال افزایش می یابد.",
        "در سیمی ارسال مجدد تسریع و در بی سیم کاهش می یابد.",
        "در بی سیم ارسال مجدد تسریع و در سیمی کاهش می یابد."
      ],
      "answer": 3,
      "explanation": "از دست رفتن بسته در شبکه‌های سیمی معمولاً نشانه ازدحام است (کاهش نرخ ارسال)، ولی در شبکه‌های بی‌سیم اغلب ناشی از خطای انتقال است (ارسال مجدد سریع‌تر)."
    },
    {
      "id": 366,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 92,
      "page": 16,
      "topic": "transport-layer",
      "question": "از کدام فیلد TCP برای ارسال وقفه (سگنال) به گیرنده از راه دور استفاده می شود؟",
      "options": [
        "SYN",
        "RST",
        "URG",
        "PSH"
      ],
      "answer": 2,
      "explanation": "پرچم URG (Urgent) در سرآیند TCP نشان‌دهنده وجود داده فوری و نیاز به ارسال سریع‌تر وقفه/اخطار به برنامه گیرنده است.",
      "note": "در PDF کلمه «سیگنال» به صورت «سگنال» تایپ شده است."
    },
    {
      "id": 367,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 93,
      "page": 16,
      "topic": "transport-layer",
      "question": "عملکرد اصلی پروتکل انتقال بی درنگ (RTP) چیست؟",
      "options": [
        "مالتی پلکس کردن چندین استریم از داده های بی درنگ در یک استریم از سیستم های UDP",
        "جبران خطای احتمالی UDP با ارسال مجدد بسته گم شده",
        "مدیریت عملیات فیدبک و سنکرون سازی",
        "تضمین کیفیت خدمات (QoS)"
      ],
      "answer": 0,
      "explanation": "وظیفه اصلی RTP ترکیب (مالتی‌پلکس کردن) چند جریان داده بی‌درنگ درون یک جریان از بسته‌های UDP است؛ بازخورد و همگام‌سازی برعهده RTCP است.",
      "note": "در PDF گزینه ۳ کلمه «فیدبک» به صورت «فیدیک» تایپ شده است."
    },
    {
      "id": 368,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 94,
      "page": 17,
      "topic": "transport-layer",
      "question": "فرض کنید در یک اتصال برقرار (TCP Established) مشتری تصمیم بگیرد اتصال را ببندد. سرویس دهنده پس از دریافت FIN وارد کدام حالت زیر خواهد شد؟",
      "options": [
        "FIN WAIT 1",
        "CLOSED",
        "LISTEN",
        "CLOSE WAIT"
      ],
      "answer": 3,
      "explanation": "در فرآیند پایان اتصال TCP، سمتی که پیام FIN را از حالت ESTABLISHED دریافت می‌کند، پس از ارسال ACK وارد حالت CLOSE WAIT می‌شود."
    },
    {
      "id": 369,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 95,
      "page": 17,
      "topic": "application-layer",
      "question": "از رکورد PTR در عمل برای چه استفاده می شود؟",
      "options": [
        "برای برگرداندن اطلاعات متنی اضافی به کاربران",
        "برای جستجوی معکوس (تبدیل IP به نام)",
        "برای جستجوی بازگشتی",
        "برای قراردادن اشاره گر به رکورد NS ریشه"
      ],
      "answer": 1,
      "explanation": "رکورد PTR در DNS برای نگاشت معکوس آدرس IP به نام دامنه (Reverse DNS Lookup) به کار می‌رود."
    },
    {
      "id": 370,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 96,
      "page": 17,
      "topic": "application-layer",
      "question": "کدام روش زیر برای کدگذاری و ارسال صحیح پیامهای باینری در MIME بکار می رود؟",
      "options": [
        "base64",
        "Base32",
        "Unicode",
        "Extended ASCII"
      ],
      "answer": 0,
      "explanation": "استاندارد MIME برای تبدیل داده‌های باینری به نویسه‌های متنی ASCII قابل انتقال از طریق ایمیل از کدگذاری Base64 استفاده می‌کند."
    },
    {
      "id": 371,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 97,
      "page": 17,
      "topic": "application-layer",
      "question": "مرورگر وب چگونه می تواند نوع صفحه دریافتی از سرویس دهنده (اینکه متن، صدا یا تصویر و مربوط به کدام برنامه است) را تعیین نماید؟",
      "options": [
        "بررسی سرآیند MIME",
        "اسکریپت موجود در صفحه",
        "به کمک واسط افزودنی",
        "بررسی کد HTML"
      ],
      "answer": 0,
      "explanation": "مرورگر با خواندن فیلد Content-Type در سرآیند MIME پاسخ HTTP، نوع محتوای دریافتی (متن، تصویر، صدا و غیره) را تشخیص می‌دهد.",
      "note": "در PDF کلمه «دریافتی» به شکل «دریلفتی» تایپ شده است."
    },
    {
      "id": 372,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 98,
      "page": 17,
      "topic": "application-layer",
      "question": "کدام پروتکل برای دریافت پیامهای الکترونیکی از عامل انتقال مستقر در ISP استفاده می شود؟",
      "options": [
        "SMTP",
        "POP3",
        "MIME",
        "LDAP"
      ],
      "answer": 1,
      "explanation": "پروتکل POP3 (یا IMAP) برای دریافت ایمیل‌ها از سرور ایمیل ISP به کلاینت کاربر استفاده می‌شود؛ SMTP برای ارسال به کار می‌رود."
    },
    {
      "id": 373,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 99,
      "page": 17,
      "topic": "application-layer",
      "question": "کدام رکورد DNS حاوی آدرس IP متناظر با یک نام ناحیه می باشد؟",
      "options": [
        "A",
        "SOA",
        "NS",
        "PTR"
      ],
      "answer": 0,
      "explanation": "رکورد A در DNS نگاشت نام دامنه یا میزبان به آدرس IPv4 را نگهداری می‌کند."
    },
    {
      "id": 374,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 100,
      "page": 17,
      "topic": "application-layer",
      "question": "در کدامیک از کاربردهای زیر استفاده از جاوا اسکریپت بر PHP ارجحیت دارد؟",
      "options": [
        "لیست گیری از دانشجویان ممتاز دانشگاه",
        "جستجوی پروازها به یک مقصد مشخص",
        "نمایش تقویم",
        "ثبت نام دانشجویان"
      ],
      "answer": 2,
      "explanation": "نمایش یک تقویم تعاملی در سمت کلاینت نیاز به پایگاه‌داده یا پردازش سمت سرور ندارد و انجام آن با جاوااسکریپت سریع‌تر و به‌صرفه‌تر از PHP است."
    },
    {
      "id": 375,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 101,
      "page": 18,
      "topic": "application-layer",
      "question": "کدام گزینه درباره کوکی صحیح است؟",
      "options": [
        "اسکریپتی برای اجرا توسط مرورگر است",
        "روی کامپیوتر مشتری ذخیره نمیشود",
        "مشکلی برای حریم شخصی ایجاد نمیکند",
        "استفاده از آن برای کار با برخی سایت ها لازم است"
      ],
      "answer": 3,
      "explanation": "کوکی‌ها داده‌های متنی کوچک ذخیره‌شده روی رایانه کلاینت برای نگهداری وضعیت نشست هستند و بسیاری از وب‌سایت‌ها برای احراز هویت و عملکرد صحیح به آن‌ها نیاز دارند."
    },
    {
      "id": 376,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 102,
      "page": 18,
      "topic": "application-layer",
      "question": "کدام گزینه درباره IMAP صحیح است؟",
      "options": [
        "برای کاربران سیار مناسب نیست",
        "پیاده سازی آن ساده است",
        "زمان (لازم برای) اتصال زیاد است",
        "محدودیت (فضای) دیسک گاهی وجود دارد"
      ],
      "answer": 2,
      "explanation": "در IMAP به علت برقراری ارتباط مداوم و همگام‌سازی پوشه‌ها روی سرور، پیاده‌سازی پیچیده‌تر بوده و زمان اتصال و مصرف منابع سرور بیشتر از POP3 است."
    },
    {
      "id": 377,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 103,
      "page": 18,
      "topic": "application-layer",
      "question": "وقتی نامه الکترونیکی از واسطهای مختلفی عبور می کند تا به گیرنده برسد نام هر واسطه در کدام فیلد ثبت می شود؟",
      "options": [
        "References",
        "Received",
        "Return-Path",
        "Reply-To"
      ],
      "answer": 1,
      "explanation": "هر سرور واسط (MTA) هنگام عبور ایمیل، یک فیلد Received حاوی نام و زمان عبور به سرآیند پیام اضافه می‌کند."
    },
    {
      "id": 378,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 104,
      "page": 18,
      "topic": "transport-layer",
      "question": "حداکثر اندازه بسته IP برابر با 65535 و سرآیند TCP برابر 20 بایت است. اگر طول سرآیندهای بسته IP و لایه پیوند داده هر کدام را نیز 20 بایت فرض کنیم، حداکثر طول فیلد داده قطعه TCP چیست؟",
      "options": [
        "65555",
        "65515",
        "65495",
        "65475"
      ],
      "answer": 2,
      "explanation": "طول سرآیند لایه پیوند داده جزو حداکثر اندازه بسته IP محسوب نمی‌شود. پس حداکثر داده TCP برابر 65535 − 20 (IP) − 20 (TCP) = 65495 بایت است."
    },
    {
      "id": 379,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 105,
      "page": 18,
      "topic": "application-layer",
      "question": "کدام گزینه در سمت مشتری توسط ماشین مجازی جاوا اجرا می شود؟",
      "options": [
        "جاوا اسکریپت",
        "اپلت",
        "کنترل اکتیوایکس",
        "اسکریپت jsp"
      ],
      "answer": 1,
      "explanation": "اپلت‌های جاوا (Java Applets) برنامه‌هایی هستند که در مرورگر سمت کلاینت توسط ماشین مجازی جاوا (JVM) اجرا می‌شوند."
    },
    {
      "id": 380,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 106,
      "page": 18,
      "topic": "application-layer",
      "question": "صفحات یک سایت وب توسط یک شبکه تحویل محتوا (CDN) پردازش و تغییرات لازم در لینک ها برای اشاره به سرویس دهنده CDN به وجود می آید. مشتری آخرین درخواست خود را (که پس از آن فایل مورد نظر به او تحویل داده می شود را) به کجا ارسال می نماید؟",
      "options": [
        "سرویس دهنده DSN",
        "سرویس دهنده HTTP (CDN مجازی)",
        "پروکسی CDN",
        "حافظه نهان روی دیسک"
      ],
      "answer": 2,
      "explanation": "در ساختار CDN پس از بازنویسی لینک‌ها و هدایت به آدرس نزدیک‌ترین نود، آخرین درخواست کاربر برای دریافت محتوا به پروکسی CDN ارسال می‌شود.",
      "note": "در PDF گزینه ۱ نام DNS به اشتباه DSN چاپ شده است."
    },
    {
      "id": 381,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 107,
      "page": 18,
      "topic": "application-layer",
      "question": "کدام متد HTTP برای درخواست یک صفحه وب از سرویس دهنده به کار میرود؟",
      "options": [
        "PUT",
        "POST",
        "COPY",
        "GET"
      ],
      "answer": 3,
      "explanation": "متد GET متداول‌ترین متد HTTP برای درخواست و دریافت یک منبع یا صفحه وب از سرویس‌دهنده است."
    },
    {
      "id": 382,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 108,
      "page": 19,
      "topic": "application-layer",
      "question": "تاخیر انتشار در یک سرویس دهنده جویباری 120 میلی ثانیه و سرعت ارسال آن 2 مگابیت بر ثانیه است. اگر ظرفیت بافر پخش کننده 480 کیلوبایت باشد، برای لبریز نشدن بافر، حد بالایی آن باید حداکثر چند کیلوبایت باشد؟",
      "options": [
        "450",
        "400",
        "280",
        "240"
      ],
      "answer": 0,
      "explanation": "سرعت ارسال برابر 250 کیلوبایت بر ثانیه است. در مدت تاخیر انتشار 0.12 ثانیه، حجم داده در مسیر برابر 250 × 0.12 = 30 کیلوبایت است؛ بنابراین حد بالا برابر 480 − 30 = 450 کیلوبایت است.",
      "note": "اگر تاخیر رفت‌وبرگشت (RTT = 240 ms) لحاظ می‌شد جواب 420 کیلوبایت بود که در گزینه‌ها وجود ندارد."
    },
    {
      "id": 383,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 109,
      "page": 19,
      "topic": "application-layer",
      "question": "کدام فریم MPEG-1 حاوی تصاویر ثابت JPEG می باشد؟",
      "options": [
        "فریم I (Intracoded)",
        "فریم P (Predictive)",
        "فریم B (Bidirectional)",
        "فریم D (DC-Coded)"
      ],
      "answer": 0,
      "explanation": "فریم‌های I (Intracoded) در استاندارد MPEG-1 به صورت مستقل و مشابه یک تصویر ثابت فشرده‌شده با JPEG کدگذاری می‌شوند."
    },
    {
      "id": 384,
      "exam": 6,
      "source": "soal 110..pdf",
      "qNum": 110,
      "page": 19,
      "topic": "application-layer",
      "question": "کدام گزینه از ویژگی های H.323 به شمار می آید؟",
      "options": [
        "پیام رسانی فوری",
        "پیاده سازی ساده",
        "سازگاری با اینترنت",
        "رمزنگاری"
      ],
      "answer": 3,
      "explanation": "پروتکل H.323 (از طریق استاندارد H.235) از قابلیت‌های امنیتی و رمزنگاری برای ایمن‌سازی ارتباطات صوتی و تصویری پشتیبانی می‌کند."
    },
    {
      "id": 385,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 1,
      "page": 2,
      "topic": "defense-firewall-ids",
      "question": "وظیفه دیواره آتش رومیزی چیست؟",
      "options": [
        "محافظت از شبکه در برابر حملات",
        "محافظت از میزبان",
        "ارائه سطح حفاظتی",
        "جلوگیری از فعالیت ویروس ها"
      ],
      "answer": 1,
      "explanation": "دیواره آتش رومیزی (Host-based / Desktop Firewall) روی یک رایانه منفرد نصب می‌شود و وظیفه آن محافظت از همان میزبان (Host) در برابر ترافیک و دسترسی‌های غیرمجاز است."
    },
    {
      "id": 386,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 2,
      "page": 2,
      "topic": "defense-firewall-ids",
      "question": "دیواره آتش برای مقابله با چه خطراتی طراحی شده؟",
      "options": [
        "ورود ویروس ها",
        "خطرات امنیتی",
        "خطرات ناشناخته",
        "خطرات شناخته شده"
      ],
      "answer": 3,
      "explanation": "بر اساس کلید آزمون، فایروال بر پایه قوانین از پیش تعریف‌شده عمل می‌کند و برای مقابله با خطرات شناخته‌شده طراحی شده است."
    },
    {
      "id": 387,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 3,
      "page": 2,
      "topic": "defense-firewall-ids",
      "question": "مهمترین ویژگی سیستم عامل های شبکه چیست؟",
      "options": [
        "Backup Utilities",
        "Support",
        "Multitasking",
        "Security"
      ],
      "answer": 3,
      "explanation": "در سیستم‌عامل‌های شبکه (NOS)، امنیت (Security) مهم‌ترین ویژگی است زیرا منابع و داده‌ها میان کاربران متعدد به اشتراک گذاشته می‌شوند و کنترل دسترسی حیاتی است."
    },
    {
      "id": 388,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 4,
      "page": 2,
      "topic": "routing",
      "question": "استفاده از مسیریاب Router در کدام پیکربندی لازم است؟",
      "options": [
        "bus",
        "Star",
        "Ring",
        "Mesh"
      ],
      "answer": 3,
      "explanation": "در توپولوژی Mesh (توری)، به دلیل وجود چندین مسیر بین گره‌ها، برای انتخاب بهترین مسیر و هدایت بسته‌ها به مسیریاب (Router) نیاز است."
    },
    {
      "id": 389,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 5,
      "page": 2,
      "topic": "physical-datalink",
      "question": "در کدام نوع هم بندی، اگر کابل بین دو نود قطع شود باز هم نود های شبکه می توانند به تبادل اطلاعات بپردازند؟",
      "options": [
        "حلقه های یک طرفه – دو طرفه",
        "حلقه های یک طرفه",
        "حلقه های دو طرفه",
        "خطی"
      ],
      "answer": 2,
      "explanation": "در حلقه دوطرفه (Dual Ring) دو مسیر ارتباطی در خلاف جهت هم وجود دارد؛ بنابراین در صورت قطع یک کابل، ترافیک از مسیر جایگزین منتقل می‌شود."
    },
    {
      "id": 390,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 6,
      "page": 2,
      "topic": "osi-tcpip",
      "question": "پروتکل چه نوع قوانینی است؟",
      "options": [
        "سخت افزاری",
        "نرم افزاری",
        "سیستم عامل",
        "تکنولوژی مدرن"
      ],
      "answer": 1,
      "explanation": "پروتکل مجموعه‌ای از قوانین و استانداردهای نرم‌افزاری است که نحوه قالب‌بندی، ارسال و دریافت داده‌ها میان دستگاه‌های شبکه را تعیین می‌کند."
    },
    {
      "id": 391,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 7,
      "page": 2,
      "topic": "osi-tcpip",
      "question": "کدام یک از گزینه های زیر پروتکل در رایانه ارسال کننده نیست؟",
      "options": [
        "تقسیم داده ها به بخش هایی به نام بسته",
        "افزودن آدرس مقصد به بسته",
        "افزودن آدرس مبدأ به بسته",
        "آماده سازی داده ها برای انتقال بر روی کابل شبکه"
      ],
      "answer": 2,
      "explanation": "کلید منبع گزینه ۳ (افزودن آدرس مبدأ به بسته) را انتخاب کرده است، هرچند از نظر فنی پروتکل‌های لایه شبکه در مبدأ آدرس مبدأ و مقصد را هر دو اضافه می‌کنند.",
      "note": "عبارت سؤال احتمالاً باید «وظیفه پروتکل در رایانه ارسال‌کننده نیست» باشد؛ همچنین کلید آزمون (گزینه ۳) از نظر فنی بحث‌برانگیز است."
    },
    {
      "id": 392,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 8,
      "page": 3,
      "topic": "osi-tcpip",
      "question": "کدامیک از موارد زیر به عنوان مفاهیم کارآمد مطرح می شود؟",
      "options": [
        "تجارت جهانی اینترنتی و شبکه های کامپیوتری",
        "شبکه های کامپیوتری و تبادل اطلاعات",
        "تبادل حفاظت شده ارزی",
        "تجارت جهانی و پول الکترونیکی"
      ],
      "answer": 0,
      "explanation": "در متن منبع این مجموعه، تجارت جهانی اینترنتی و شبکه‌های کامپیوتری به عنوان مفاهیم کارآمد در عصر ارتباطات مطرح شده‌اند."
    },
    {
      "id": 393,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 9,
      "page": 3,
      "topic": "osi-tcpip",
      "question": "کدام گزینه در مورد مزایای شبکه صحیح نیست؟",
      "options": [
        "اشتراک منابع",
        "ارتباط برخط",
        "افزایش هزینه",
        "مدیریت و پشتیبانی متمرکز"
      ],
      "answer": 2,
      "explanation": "کاهش هزینه‌ها (به‌ویژه در اشتراک منابع سخت‌افزاری و نرم‌افزاری) از مزایای شبکه است، نه افزایش هزینه."
    },
    {
      "id": 394,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 10,
      "page": 3,
      "topic": "physical-datalink",
      "question": "محیط انتقال در کدام گزینه بیان شده است؟",
      "options": [
        "(کابل) Wired و (بی سیم) Wireless",
        "مودم و کارت شبکه",
        "کابل و کارت شبکه",
        "امواج رادیویی و سخت افزار ارتباطی"
      ],
      "answer": 0,
      "explanation": "محیط انتقال (Transmission Media) بستری است که سیگنال‌ها را منتقل می‌کند و به دو دسته باسیم (Wired) و بی‌سیم (Wireless) تقسیم می‌شود."
    },
    {
      "id": 395,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 11,
      "page": 3,
      "topic": "osi-tcpip",
      "question": "مجموعه قوانینی که با رعایت آنها سرویس دهی در شبکه انجام می شود ......... در شبکه می گویند.",
      "options": [
        "Protocol",
        "Topology",
        "قوانین اتصال",
        "Client"
      ],
      "answer": 0,
      "explanation": "پروتکل (Protocol) مجموعه قواعدی است که نحوه ارتباط و سرویس‌دهی بین دستگاه‌های شبکه را استاندارد می‌کند."
    },
    {
      "id": 396,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 12,
      "page": 3,
      "topic": "wireless-network",
      "question": "کدام یک از گزینه های زیر جزء کاربردهای بلوتوث نیست؟",
      "options": [
        "هدست بلوتوث",
        "پل ارتباطی اینترنت",
        "اسکن اطلاعات",
        "چاپ"
      ],
      "answer": 2,
      "explanation": "هدست، چاپ بی‌سیم و اتصال به اینترنت (Tethering/PAN) از کاربردهای بلوتوث هستند؛ اسکن اطلاعات معمولاً جزء کاربردهای متداول آن محسوب نمی‌شود."
    },
    {
      "id": 397,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 13,
      "page": 3,
      "topic": "physical-datalink",
      "question": "مفهومی را که به انتقال اطلاعات از نقطه ای به نقطه دیگر و هم چنین به یک سری از پالس ها در کامپیوتر اشاره می نماید ....... می نامند.",
      "options": [
        "سیگنال",
        "مگابیت در ثانیه",
        "پهنای باند",
        "بسته اطلاعاتی"
      ],
      "answer": 0,
      "explanation": "سیگنال (Signal) نمایش الکتریکی، نوری یا الکترومغناطیسی داده‌ها و پالس‌هایی است که برای انتقال اطلاعات بین دو نقطه استفاده می‌شود."
    },
    {
      "id": 398,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 14,
      "page": 3,
      "topic": "network-ip-subnetting",
      "question": "برای آنکه بتوان از یک TCP/IP Host در یک شبکه استفاده کرد حداقل چه موردی را برای آن تعریف می کنید؟",
      "options": [
        "IP Address",
        "Subnet Mask",
        "موارد 1 و 2",
        "Node Type"
      ],
      "answer": 2,
      "explanation": "برای ارتباط یک میزبان TCP/IP در شبکه محلی، حداقل به IP Address و Subnet Mask نیاز است تا شناسه شبکه و میزبان مشخص شود."
    },
    {
      "id": 399,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 15,
      "page": 3,
      "topic": "network-ip-subnetting",
      "question": "اگر یک Host با شبکه های دیگری در ارتباط باشد کدام پارامتر روی آن تعریف می شود؟",
      "options": [
        "Router",
        "DNS Server IP Address",
        "DHCP Server",
        "موارد 1 و 2"
      ],
      "answer": 3,
      "explanation": "برای ارتباط با شبکه‌های دیگر علاوه بر آدرس دروازه پیش‌فرض (Router / Default Gateway)، معمولاً آدرس DNS Server برای ترجمه نام دامنه‌ها نیز تعریف می‌شود."
    },
    {
      "id": 400,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 16,
      "page": 4,
      "topic": "application-layer",
      "question": "کدام گزینه مربوط به فایده DHCP نیست؟",
      "options": [
        "پرهیز از تداخل پیکر بندی",
        "ارتباط Client با سرور DHCP در هنگام راه اندازی و تنظیم پیکربندی شخصی",
        "سادگی و تمرکز در مدیریت Host Configuration",
        "اجتناب از IP Conflict"
      ],
      "answer": 1,
      "explanation": "پیکربندی دستی/شخصی توسط کلاینت جزو مزایای DHCP نیست؛ مزیت اصلی DHCP تخصیص خودکار، متمرکز و جلوگیری از تداخل IP است."
    },
    {
      "id": 401,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 17,
      "page": 4,
      "topic": "application-layer",
      "question": "در Address Leases چه نوع آدرس هایی وجود دارند؟",
      "options": [
        "آدرس های اختصاص یافته به سرویس گیرنده ها",
        "آدرس های فیلتر شده",
        "آدرس های دائمی",
        "هیچ کدام"
      ],
      "answer": 0,
      "explanation": "در بخش Address Leases سرور DHCP، فهرست آدرس‌های IP که به‌صورت موقت (اجاره‌ای) به سرویس‌گیرنده‌ها اختصاص یافته‌اند نمایش داده می‌شود."
    },
    {
      "id": 402,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 18,
      "page": 4,
      "topic": "defense-firewall-ids",
      "question": "کدام مورد از عملیات زیر در حوزه امنیتی سیستم عامل است؟",
      "options": [
        "تغییر ساعت سیستم",
        "نصب نرم افزار و سخت افزار و انجام تنظیمات",
        "اجرای برنامه ها و تغییر در پارامترهای مربوطه",
        "همه موارد"
      ],
      "answer": 3,
      "explanation": "همه این عملیات می‌توانند بر یکپارچگی، گزارش‌گیری (Log/Time) و کنترل دسترسی سیستم‌عامل اثر بگذارند و در حوزه امنیتی آن کنترل می‌شوند."
    },
    {
      "id": 403,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 19,
      "page": 4,
      "topic": "physical-datalink",
      "question": "کدام یک از موارد زیر از نمونه های شبکه گسترده Wan هستند؟",
      "options": [
        "شبکه کامپیوتری شعبه های مختلف یک بانک در شهر",
        "شبکه اینترنت",
        "مجموع دو شبکه محلی",
        "هر سه گزینه"
      ],
      "answer": 3,
      "explanation": "طبق کلید PDF هر سه گزینه در دسته‌بندی شبکه گسترده لحاظ شده‌اند.",
      "note": "از نظر استاندارد، اتصال شعب یک بانک در سطح یک شهر بیشتر مثال MAN است تا WAN، ولی کلید آزمون گزینه ۴ است."
    },
    {
      "id": 404,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 20,
      "page": 4,
      "topic": "physical-datalink",
      "question": "شبکه ای که از چند شبکه محلی مجاور هم تشکیل شده است را ............ می نامند.",
      "options": [
        "CAN",
        "MAN",
        "WAN",
        "LAN"
      ],
      "answer": 0,
      "explanation": "شبکه پردیسی یا Campus Area Network (CAN) از اتصال چند شبکه محلی (LAN) مجاور در یک مجموعه مانند دانشگاه یا مجتمع سازمانی تشکیل می‌شود."
    },
    {
      "id": 405,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 21,
      "page": 4,
      "topic": "wireless-network",
      "question": "در کدام نوع شبکه از تکنولوژی های IR و Bluetooth استفاده می شود؟",
      "options": [
        "WWANs",
        "WMANs",
        "WPANs",
        "WLANS"
      ],
      "answer": 2,
      "explanation": "فناوری‌های کوتاه‌برد مانند Bluetooth و مادون‌قرمز (IR) در شبکه‌های شخصی بی‌سیم (WPANs) کاربرد دارند."
    },
    {
      "id": 406,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 22,
      "page": 4,
      "topic": "wireless-network",
      "question": "سیستم ارتباطی تلفن های همراه بر اساس کدام نوع شبکه های زیر است؟",
      "options": [
        "WWAN",
        "WMAN",
        "WPAN",
        "WLAN"
      ],
      "answer": 0,
      "explanation": "شبکه‌های سلولی تلفن همراه پوشش جغرافیایی گسترده‌ای دارند و جزء شبکه‌های گسترده بی‌سیم (WWAN) محسوب می‌شوند."
    },
    {
      "id": 407,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 23,
      "page": 5,
      "topic": "physical-datalink",
      "question": "کدام عبارت در مورد سیگنال آنالوگ صحیح است؟",
      "options": [
        "از زمان شروع موج به جلو، مقدار موج در هر لحظه با لحظه قبلی تفاوت ندارد",
        "شبیه موج هستند که در زمان های مختلف مقادیر مختلفی دارند",
        "نمونه ای از سیگنال آنالوگ، لامپ است.",
        "این سیگنال در واحد های زمانی مختلف فقط دو حالت دارد"
      ],
      "answer": 1,
      "explanation": "سیگنال آنالوگ پیوسته است و مانند موج در لحظه‌های مختلف مقادیر متفاوت و پیوسته‌ای اختیار می‌کند."
    },
    {
      "id": 408,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 24,
      "page": 5,
      "topic": "physical-datalink",
      "question": "سیگنال های اطلاعاتی به چند صورت می توانند باشند؟",
      "options": [
        "2، ماهواره ای و غیر ماهواره ای",
        "3، خطی و دو طرفه و یک طرفه",
        "2، دیجیتال و آنالوگ",
        "1، عددی"
      ],
      "answer": 2,
      "explanation": "سیگنال‌های اطلاعاتی به دو صورت کلی آنالوگ (پیوسته) و دیجیتال (گسسته / صفر و یک) وجود دارند."
    },
    {
      "id": 409,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 25,
      "page": 5,
      "topic": "physical-datalink",
      "question": "کدام یک از سیگنال ها دارای ارزش عددی صفر و یک است؟",
      "options": [
        "دو طرفه هم زمان",
        "دو طرفه غیر همزمان",
        "آنالوگ",
        "دیجیتال"
      ],
      "answer": 3,
      "explanation": "سیگنال دیجیتال گسسته است و اطلاعات را در قالب دو حالت باینری صفر و یک (بیت) نمایش می‌دهد."
    },
    {
      "id": 410,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 26,
      "page": 5,
      "topic": "osi-tcpip",
      "question": "کدام یک از سیستم عامل های زیر ویژگی Multi tasking را ندارد؟",
      "options": [
        "Windows 98",
        "Windows 3.X",
        "DOS",
        "Windows XP"
      ],
      "answer": 2,
      "explanation": "سیستم‌عامل DOS تک‌وظیفه‌ای (Single-tasking) است و قابلیت اجرای همزمان چند وظیفه (Multitasking) را ندارد."
    },
    {
      "id": 411,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 27,
      "page": 5,
      "topic": "osi-tcpip",
      "question": "منظور از Graphic Workstations چیست؟",
      "options": [
        "کامپیوترهایی که از ویژگی Multi Tasking استفاده می کنند",
        "کامپیوترهایی که دارای سیستم عامل چند کاربره هستند",
        "کامپیوترهایی که عملیات سنگین گرافیکی و پویا را انجام می دهند",
        "کامپیوترهایی که کارت گرافیکی دارند"
      ],
      "answer": 2,
      "explanation": "ایستگاه‌های کاری گرافیکی (Graphic Workstations) سیستم‌هایی با سخت‌افزار قدرتمند برای پردازش‌های سنگین گرافیکی، رندرینگ و مدل‌سازی پویا هستند."
    },
    {
      "id": 412,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 28,
      "page": 5,
      "topic": "osi-tcpip",
      "question": "کدام یک از سیستم عامل های خانواده مایکروسافت قادر به شناسایی و استفاده از چندین CPU هستند؟",
      "options": [
        "NT",
        "Me",
        "DOS",
        "98"
      ],
      "answer": 0,
      "explanation": "معماری Windows NT از پردازش چندتایی متقارن (SMP) و استفاده همزمان از چندین CPU پشتیبانی می‌کند."
    },
    {
      "id": 413,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 29,
      "page": 6,
      "topic": "wireless-network",
      "question": "کدام گزینه در مورد انتقال از طریق بی سیم (Wireless) درست نیست؟",
      "options": [
        "نور مادون قرمز",
        "نور لیزر",
        "هوا",
        "امواج رادیویی"
      ],
      "answer": 2,
      "explanation": "مادون قرمز، لیزر و امواج رادیویی انواع سیگنال/روش انتقال بی‌سیم هستند، اما هوا خود بستر (محیط) انتقال است نه روش/نوع موج انتقال."
    },
    {
      "id": 414,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 30,
      "page": 6,
      "topic": "physical-datalink",
      "question": "کدام کابل در سرعت های زیاد کاربرد دارد و نویز روی آن اثر ندارد؟",
      "options": [
        "کابل هم محور (Coaxial)",
        "کابل فیبر نوری (Fiberoptic)",
        "زوج بهم تابیده (Twisted Pair)",
        "کابل آلومینیومی (Alu)"
      ],
      "answer": 1,
      "explanation": "فیبر نوری داده را با پالس‌های نور منتقل می‌کند؛ بنابراین سرعت و پهنای باند بسیار بالایی دارد و در برابر نویز الکترومغناطیسی مقاوم است.",
      "note": "در PDF املای گزینه ۳ به صورت «Twised Pair» تایپ شده است."
    },
    {
      "id": 415,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 31,
      "page": 6,
      "topic": "physical-datalink",
      "question": "در شبکه های رایانه ای 3 نوع سیم متداول است به جز؟",
      "options": [
        "کابل هم محور (Coaxial)",
        "زوج بهم تابیده (Twisted Pair)",
        "کابل فیبر نوری (Fiberoptic)",
        "کابل کیفیت بالا (HDMI)"
      ],
      "answer": 3,
      "explanation": "سه کابل متداول شبکه Coaxial، Twisted Pair و Fiber Optic هستند؛ HDMI برای انتقال تصویر و صدا کاربرد دارد.",
      "note": "در PDF املای گزینه ۲ به صورت «Twised Pair» تایپ شده است."
    },
    {
      "id": 416,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 32,
      "page": 6,
      "topic": "physical-datalink",
      "question": "کابل هم محور (Coaxial) از چند بخش تشکیل شده است؟",
      "options": [
        "دو بخش: هسته – حفاظ",
        "سه بخش: هسته – عایق PVC – حفاظ",
        "چهار بخش: هسته – عایق PVC – حفاظ – روکش",
        "چهار بخش: هسته – Shield – حفاظ – روکش"
      ],
      "answer": 2,
      "explanation": "کابل کواکسیال از چهار لایه تشکیل می‌شود: هسته مسی (Core)، عایق داخلی (PVC/Dielectric)، حفاظ فلزی بافته شده (Shield) و روکش بیرونی."
    },
    {
      "id": 417,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 33,
      "page": 6,
      "topic": "physical-datalink",
      "question": "کابل TP که دارای حفاظ است به ........... معروف است.",
      "options": [
        "STP",
        "UTP",
        "CAT",
        "FO"
      ],
      "answer": 0,
      "explanation": "کابل زوج به‌هم‌تابیده دارای حفاظ فلزی (Shielded Twisted Pair) با نام اختصاری STP شناخته می‌شود."
    },
    {
      "id": 418,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 34,
      "page": 6,
      "topic": "physical-datalink",
      "question": "کابل زوج به هم تابیده بر چه اساسی طبقه بندی می شود؟",
      "options": [
        "کاربرد",
        "سرعت",
        "اندازه",
        "گزینه 1 و 2"
      ],
      "answer": 3,
      "explanation": "رده‌بندی (Category) کابل‌های زوج به‌هم‌تابیده بر اساس حداکثر سرعت انتقال داده و کاربرد آن‌ها (تلفن، داده و…) انجام می‌شود."
    },
    {
      "id": 419,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 35,
      "page": 6,
      "topic": "physical-datalink",
      "question": "کدام عبارت از مزایای کابل نوری نیست؟",
      "options": [
        "عدم نویزپذیری نسبت به میدان های الکترومغناطیسی",
        "بروز پدیده Ground Loop",
        "امنیت بیشتر و امکان استفاده در فواصل طولانی تر",
        "نرخ انتقال بیشتر"
      ],
      "answer": 1,
      "explanation": "فیبر نوری غیرفلزی است و جریان الکتریکی عبور نمی‌دهد، پس پدیده Ground Loop در آن رخ نمی‌دهد و این مورد جزو مزایای آن نیست."
    },
    {
      "id": 420,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 36,
      "page": 7,
      "topic": "physical-datalink",
      "question": "کدام یک از رسانه های ارتباطی و شبکه ای زیر، تأثیر نویز بیشتری را می پذیرد؟",
      "options": [
        "Fiber Optic",
        "Twisted Pair",
        "Thick Coaxial Cable",
        "Thin Coaxial Cable"
      ],
      "answer": 1,
      "explanation": "کابل زوج به‌هم‌تابیده (به‌ویژه نوع بدون حفاظ UTP) در مقایسه با کابل کواکسیال و فیبر نوری بیشترین تأثیرپذیری را از نویز دارد."
    },
    {
      "id": 421,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 37,
      "page": 7,
      "topic": "application-layer",
      "question": "اکتیودایرکتوری به کمک ............ تحلیل نام رایانه و پیدا کردن آنها در شبکه انجام می دهد.",
      "options": [
        "FQDN",
        "Host",
        "IP",
        "DNS"
      ],
      "answer": 3,
      "explanation": "سرویس Active Directory برای ترجمه و یافتن نام دامنه‌ها، رایانه‌ها و سرویس‌دهنده‌ها در شبکه به DNS وابسته است.",
      "note": "در متن PDF به اشتباه «کتیودایرکتوری» تایپ شده است."
    },
    {
      "id": 422,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 38,
      "page": 7,
      "topic": "osi-tcpip",
      "question": "تبادل اطلاعات دیسک سخت اول به دیسک سخت دوم توسط سیستم عامل چه نامیده می شود؟",
      "options": [
        "Fault",
        "AMP",
        "SMP",
        "Disk Fault Tolerance"
      ],
      "answer": 3,
      "explanation": "تحمل خطای دیسک (Disk Fault Tolerance) مانند Mirroring/RAID اطلاعات را بین چند دیسک همگام‌سازی می‌کند تا با خرابی یک دیسک داده از بین نرود."
    },
    {
      "id": 423,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 39,
      "page": 7,
      "topic": "osi-tcpip",
      "question": "کدامیک از موارد زیر از قابلیت های Fault Tolerance نیست؟",
      "options": [
        "زمینه clustering",
        "زمینه فایل",
        "زمینه NIC",
        "زمینه دیسک"
      ],
      "answer": 1,
      "explanation": "افزونگی و تحمل خطا در سرورها معمولاً در سطح Clustering، کارت شبکه (NIC Teaming) و دیسک (RAID) پیاده‌سازی می‌شود."
    },
    {
      "id": 424,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 40,
      "page": 7,
      "topic": "osi-tcpip",
      "question": "کدام یک از سیستم های خانواده NT فاقد قابلیت Cluster هستند؟",
      "options": [
        "2000 Advanced Server",
        "2000 Data Center Service",
        "2000 Service",
        "موارد 1 و 2"
      ],
      "answer": 2,
      "explanation": "نسخه استاندارد Windows 2000 Server برخلاف نسخه‌های Advanced Server و Datacenter Server فاقد قابلیت Failover Clustering است.",
      "note": "در PDF کلمه «Server» در گزینه‌های ۲ و ۳ به اشتباه «Service» تایپ شده است."
    },
    {
      "id": 425,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 41,
      "page": 7,
      "topic": "osi-tcpip",
      "question": "کدام سیستم عامل پس از نصب چندین برنامه مختلف بهم می ریزد؟",
      "options": [
        "NT",
        "Linux",
        "Unix",
        "ویندوز 98"
      ],
      "answer": 3,
      "explanation": "ویندوز ۹۸ به دلیل عدم جداسازی مناسب هسته و فضای برنامه‌ها و مشکلاتی مانند تداخل کتابخانه‌ها (DLL Hell)، پس از نصب برنامه‌های متعدد دچار ناپایداری می‌شد."
    },
    {
      "id": 426,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 42,
      "page": 7,
      "topic": "osi-tcpip",
      "question": "عمل بروزرسانی سیستم عامل های NT 5.X از طریق کدام برنامه صورت می گیرد؟",
      "options": [
        "Computer Management",
        "Automatic Update",
        "Help & Support",
        "Setup"
      ],
      "answer": 1,
      "explanation": "در سیستم‌عامل‌های مبتنی بر NT 5.x (مانند Windows 2000 و XP)، دریافت و نصب به‌روزرسانی‌ها از طریق سرویس Automatic Update انجام می‌شود."
    },
    {
      "id": 427,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 43,
      "page": 7,
      "topic": "application-layer",
      "question": "تمام اسامی اینترنتی به یک نقطه ختم می شوند که درج آن الزامی ........ و بخشی از نام آدرس اینترنتی ..........",
      "options": [
        "است - است",
        "است – نیست",
        "نیست – است",
        "نیست – نیست"
      ],
      "answer": 2,
      "explanation": "در FQDN نقطه انتهایی نشانگر Root Domain است و بخشی از ساختار نام محسوب می‌شود، اما تایپ آن در مرورگرها توسط کاربر الزامی نیست.",
      "note": "در متن PDF حرف «و» به اشتباه «ی» تایپ شده است."
    },
    {
      "id": 428,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 44,
      "page": 8,
      "topic": "application-layer",
      "question": "کدام گزینه Generic TLD نیست؟",
      "options": [
        "com",
        "uk",
        "edu",
        "ac"
      ],
      "answer": 1,
      "explanation": "پسوند uk یک دامنه سطح بالای کشوری (ccTLD) مربوط به بریتانیا است، نه یک دامنه عمومی (gTLD).",
      "note": "در PDF به اشتباه «TDL» به‌جای «TLD» تایپ شده است. همچنین گزینه ۴ (ac) هم می‌تواند مربوط به ccTLD جزیره اسنشن باشد، ولی کلید آزمون گزینه ۲ (uk) است."
    },
    {
      "id": 429,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 45,
      "page": 8,
      "topic": "application-layer",
      "question": "پسوند اسامی اینترنتی بیانگر کدام مورد است؟",
      "options": [
        "نوع فعالیت Domain",
        "محل جغرافیایی آن Domain",
        "1 و 2",
        "Root Level"
      ],
      "answer": 2,
      "explanation": "پسوند دامنه‌ها (TLD) یا بیانگر نوع فعالیت سازمان (مانند com، edu) یا نشان‌دهنده موقعیت جغرافیایی/کشور (مانند ir، uk) هستند."
    },
    {
      "id": 430,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 46,
      "page": 8,
      "topic": "application-layer",
      "question": "edu بیانگر فعالیت های ........... است.",
      "options": [
        "کامپیوتری",
        "آموزشی",
        "تجارتی",
        "کشور ایران"
      ],
      "answer": 1,
      "explanation": "دامنه سطح بالای edu (مخفف Education) مخصوص مراکز و فعالیت‌های آموزشی است."
    },
    {
      "id": 431,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 47,
      "page": 8,
      "topic": "application-layer",
      "question": "کدام بخش تعیین کننده حوزه فعالیت می باشد؟",
      "options": [
        "ccTLD",
        "gTLD",
        "TLD",
        "FQDN"
      ],
      "answer": 2,
      "explanation": "در پاسخنامه PDF گزینه ۳ (TLD) انتخاب شده است.",
      "note": "در PDF به اشتباه «TDL / gTDL / ccTDL» تایپ شده است. به‌طور دقیق‌تر gTLD نوع/حوزه فعالیت را مشخص می‌کند."
    },
    {
      "id": 432,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 48,
      "page": 8,
      "topic": "application-layer",
      "question": "در آدرس [مفقود در PDF]، Host کدام است؟",
      "options": [
        "co",
        "www",
        "Com",
        "(خالی)"
      ],
      "answer": 1,
      "explanation": "در آدرس‌های وب استاندارد، نام میزبان (Host Name) معمولاً بخش ابتدایی مانند www است.",
      "note": "در فایل PDF اصلی متن آدرس در صورت سؤال و همچنین متن گزینه ۴ جا افتاده/حذف شده است."
    },
    {
      "id": 433,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 49,
      "page": 8,
      "topic": "application-layer",
      "question": "کاربرد DNS سرور در کدام گزینه ذکر شده است؟",
      "options": [
        "به کاربرانی که با آنها ارتباط دارند، سرویس می دهد",
        "اطلاعات مربوط به Domain های مختلف را نگهداری می کند",
        "موارد 1 و 2",
        "بانک اطلاعاتی کاربران در آنها ذخیره می شود"
      ],
      "answer": 2,
      "explanation": "DNS Server هم اطلاعات دامنه‌های مختلف را در رکوردهای خود نگهداری می‌کند و هم به درخواست‌های کاربران برای ترجمه نام به IP سرویس می‌دهد."
    },
    {
      "id": 434,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 50,
      "page": 8,
      "topic": "application-layer",
      "question": "بانک اطلاعاتی DNS سرور همان ............ می باشد.",
      "options": [
        "IP",
        "Zone",
        "FQDN",
        "NS"
      ],
      "answer": 1,
      "explanation": "بانک اطلاعاتی DNS Server که شامل رکوردهای مربوط به یک یا چند دامنه است، Zone نامیده می‌شود."
    },
    {
      "id": 435,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 51,
      "page": 8,
      "topic": "application-layer",
      "question": "کدام گزینه از انواع رکوردهای Zone نمی باشد؟",
      "options": [
        "Zone Record",
        "Point Record",
        "NS Record",
        "SOA Record"
      ],
      "answer": 0,
      "explanation": "رکوردهایی مانند SOA، NS و PTR (اشاره‌گر) جزو رکوردهای DNS Zone هستند، اما چیزی با عنوان Zone Record وجود ندارد.",
      "note": "در PDF به‌جای «Pointer (PTR) Record»، عبارت «Point Record» درج شده است."
    },
    {
      "id": 436,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 52,
      "page": 9,
      "topic": "application-layer",
      "question": "وظیفه Forward Lookup Query چیست؟",
      "options": [
        "تبدیل IP به نام",
        "تبدیل نام به IP",
        "پیدا کردن نام کامپیوتر",
        "پیدا کردن IP کامپیوتر"
      ],
      "answer": 1,
      "explanation": "در پرس‌وجوی Forward Lookup در DNS، نام دامنه یا میزبان به آدرس IP متناظر تبدیل می‌شود."
    },
    {
      "id": 437,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 53,
      "page": 9,
      "topic": "application-layer",
      "question": "کدام نوع از رکوردها بیشترین استفاده از DNS را دارد؟",
      "options": [
        "SOA Record",
        "NS Record",
        "Host Record",
        "SRV Record"
      ],
      "answer": 2,
      "explanation": "رکورد Host (رکورد A و AAAA) پرکاربردترین رکورد DNS است که نام میزبان را به آدرس IP نگاشت می‌کند.",
      "note": "منظور صورت سؤال «بیشترین استفاده را در DNS دارد» است."
    },
    {
      "id": 438,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 54,
      "page": 9,
      "topic": "application-layer",
      "question": "تمامی اسامی اینترنتی با کدام علامت ختم می شوند؟",
      "options": [
        "\\",
        "/",
        "$",
        "."
      ],
      "answer": 3,
      "explanation": "تمام نام‌های کامل دامنه (FQDN) به یک نقطه (.) ختم می‌شوند که نماینده دامنه ریشه (Root) است."
    },
    {
      "id": 439,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 55,
      "page": 9,
      "topic": "application-layer",
      "question": "جهت تبدیل اسامی حوزه به آدرس IP توسط کدام مورد انجام می شود؟",
      "options": [
        "Email",
        "WWW",
        "HTTP",
        "DNS"
      ],
      "answer": 3,
      "explanation": "سرویس DNS (Domain Name System) وظیفه ترجمه اسامی دامنه به آدرس‌های IP را بر عهده دارد."
    },
    {
      "id": 440,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 56,
      "page": 9,
      "topic": "application-layer",
      "question": "کدام یک از اجزا DNS وظیفه تبدیل اسم به IP و برعکس را دارد؟",
      "options": [
        "Zone",
        "Name Server",
        "Resource Record",
        "Host Record"
      ],
      "answer": 2,
      "explanation": "طبق کلید PDF، رکوردهای منبع (Resource Records) مانند A و PTR نگاشت بین نام و IP و برعکس را نگه می‌دارند."
    },
    {
      "id": 441,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 57,
      "page": 9,
      "topic": "osi-tcpip",
      "question": "کدام سیستم عامل است که نسخه Client ندارد؟",
      "options": [
        "ویندوز 98",
        "ویندوز 2003",
        "ویندوز XP",
        "چنین سیستم عاملی وجود ندارد"
      ],
      "answer": 1,
      "explanation": "ویندوز ۲۰۰۳ صرفاً به‌عنوان نسخه سرور (Windows Server 2003) عرضه شد و نسخه Client مجزا نداشت."
    },
    {
      "id": 442,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 58,
      "page": 9,
      "topic": "osi-tcpip",
      "question": "............ یعنی استفاده از چند سرور به طور همزمان جهت فراهم آوردن قابلیت تحمل خطا (Fault Tolerance) در شبکه.",
      "options": [
        "Clustering",
        "Caching",
        "Load Balancing",
        "Mirroring"
      ],
      "answer": 0,
      "explanation": "کلاسترینگ (Clustering) به معنای اتصال چند سرور برای ارائه سرویس پیوسته و تحمل خطا در صورت از کار افتادن یکی از سرورها است.",
      "note": "در PDF عبارت‌ها به صورت «Full Tolerance»، «Clastring» و «Miroring» تایپ شده‌اند."
    },
    {
      "id": 443,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 59,
      "page": 9,
      "topic": "osi-tcpip",
      "question": "با استفاده از کدام گزینه چند فرستنده می توانند اطلاعات را همزمان در یک محیط انتقال ارسال کنند؟",
      "options": [
        "چند وظیفه ای",
        "امنیت",
        "پشتیبانی از چندین پردازنده",
        "ابزارهای مدیریتی"
      ],
      "answer": 0,
      "explanation": "پاسخنامه PDF گزینه ۱ (چند وظیفه‌ای) را انتخاب کرده است.",
      "note": "از نظر فنی ارسال همزمان چند فرستنده روی یک محیط انتقال با مالتی‌پلکسینگ انجام می‌شود، نه Multitasking؛ کلید PDF گزینه ۱ است."
    },
    {
      "id": 444,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 60,
      "page": 10,
      "topic": "physical-datalink",
      "question": "به هر رسانه ای که بتواند اطلاعات را به گردش درآورده و هدایت کند چه می گویند؟",
      "options": [
        "محیط انتقال",
        "توپولوژی",
        "کارت شبکه",
        "مسیریاب"
      ],
      "answer": 0,
      "explanation": "رسانه‌ای که داده‌ها را منتقل و هدایت می‌کند، محیط انتقال (Transmission Medium) نامیده می‌شود."
    },
    {
      "id": 445,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 61,
      "page": 10,
      "topic": "application-layer",
      "question": "در چه مواردی بیشتر از DNS استفاده می گردد؟",
      "options": [
        "تبدیل آدرس منطقی به فیزیکی",
        "تبدیل نام به IP و تبدیل IP به نام",
        "تبدیل آدرس فیزیکی به منطقی",
        "تبدیل IP به نام"
      ],
      "answer": 1,
      "explanation": "DNS هم برای تبدیل نام به IP (Forward Lookup) و هم برای تبدیل IP به نام (Reverse Lookup) به کار می‌رود."
    },
    {
      "id": 446,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 62,
      "page": 10,
      "topic": "physical-datalink",
      "question": "سرویس دهنده ها و سرویس گیرنده ها باید طبق طرح و نقشه ی مشخص به نام ............ به یکدیگر متصل باشند.",
      "options": [
        "محیط انتقال",
        "پروتکل",
        "توپولوژی",
        "قوانین اتصال"
      ],
      "answer": 2,
      "explanation": "توپولوژی (Topology) طرح و نقشه فیزیکی یا منطقی نحوه اتصال دستگاه‌ها در شبکه است."
    },
    {
      "id": 447,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 63,
      "page": 10,
      "topic": "physical-datalink",
      "question": "کدام گزینه از انواع توپولوژی های شبکه نیست؟",
      "options": [
        "Mesh",
        "Ring",
        "Infra Red",
        "Star"
      ],
      "answer": 2,
      "explanation": "مادون قرمز (Infrared) یک محیط/فناوری انتقال بی‌سیم است و جزء توپولوژی‌های شبکه نیست."
    },
    {
      "id": 448,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 64,
      "page": 10,
      "topic": "physical-datalink",
      "question": "وظیفه Terminator (ترمیناتور) چیست؟",
      "options": [
        "برای جلوگیری از اختلال (ورود نویز) به مسیر داده ها می باشد",
        "برای جلوگیری از برگشت سیگنال به کابل در توپولوژی خطی است",
        "ترمیناتور همان Repeater (تکرار کننده) است",
        "تضعیف کننده سیگنال است"
      ],
      "answer": 1,
      "explanation": "ترمیناتور در دو انتهای کابل توپولوژی خطی (Bus) قرار می‌گیرد تا سیگنال‌ها را جذب کرده و از انعکاس (برگشت) آن‌ها جلوگیری کند."
    },
    {
      "id": 449,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 65,
      "page": 10,
      "topic": "physical-datalink",
      "question": "کدام توپولوژی ، حالت خاصی از Mesh محسوب می شود؟",
      "options": [
        "خطی",
        "حلقه ای دو طرفه",
        "حلقه ای یک طرفه",
        "ستاره ای"
      ],
      "answer": 1,
      "explanation": "بر اساس کلید منبع، توپولوژی حلقه‌ای دوطرفه حالت خاصی از پیکربندی Mesh در نظر گرفته شده است."
    },
    {
      "id": 450,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 66,
      "page": 10,
      "topic": "physical-datalink",
      "question": "در توپولوژی ستاره ای ، کلیه کامپیوتر ها به یک نقطه مرکزی به نام ............. متصل می شوند.",
      "options": [
        "Hub",
        "Terminator",
        "Ring",
        "Server"
      ],
      "answer": 0,
      "explanation": "در توپولوژی ستاره‌ای، تمام دستگاه‌ها به یک گره مرکزی مانند Hub یا Switch متصل می‌شوند."
    },
    {
      "id": 451,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 67,
      "page": 11,
      "topic": "osi-tcpip",
      "question": "کدام یک از مشخصه های شبکه peer-to-peer است؟",
      "options": [
        "امنیت بالا",
        "مدیریت متمرکز",
        "قابلیت کاربرد در شبکه های بزرگ",
        "سرویس دهی توزیعی"
      ],
      "answer": 3,
      "explanation": "در شبکه‌های نظیربه‌نظیر (Peer-to-Peer) سرور متمرکز وجود ندارد و هر رایانه هم سرویس‌دهنده و هم سرویس‌گیرنده است (سرویس‌دهی توزیعی)."
    },
    {
      "id": 452,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 68,
      "page": 11,
      "topic": "wireless-network",
      "question": "کدام فن آوری به کاربران امکان می دهد که به صورت Adhoc با یکدیگر در ارتباط باشند؟",
      "options": [
        "WWANs",
        "WGAN",
        "WPANs",
        "WLANs"
      ],
      "answer": 2,
      "explanation": "طبق کلید PDF، WPANs امکان ارتباط Ad-hoc کوتاه‌برد میان دستگاه‌های کاربران را فراهم می‌کند.",
      "note": "حالت Ad-hoc هم در WPAN (مانند Bluetooth) و هم در WLAN (802.11 IBSS) وجود دارد؛ کلید آزمون گزینه ۳ (WPANs) است."
    },
    {
      "id": 453,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 69,
      "page": 11,
      "topic": "defense-firewall-ids",
      "question": "سطوح امنیتی که یک مدیر شبکه برای محدود کردن کاربران غیرمجاز استفاده میکند، کدام است؟",
      "options": [
        "نام کاربری",
        "گذرواژه",
        "نصب دیواره آتش",
        "هر سه مورد"
      ],
      "answer": 3,
      "explanation": "احراز هویت (نام کاربری و گذرواژه) و کنترل ترافیک (دیواره آتش) همگی از ابزارها و سطوح امنیتی برای محدود کردن دسترسی غیرمجاز هستند."
    },
    {
      "id": 454,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 70,
      "page": 11,
      "topic": "defense-firewall-ids",
      "question": "برای بالا بردن سطح امنیتی بین کاربران شبکه داخلی و اینترنت از کدام گزینه استفاده می شود؟",
      "options": [
        "Domain",
        "FireWall",
        "Password",
        "Username"
      ],
      "answer": 1,
      "explanation": "فایروال (Firewall) بین شبکه داخلی و اینترنت قرار می‌گیرد تا ترافیک ورودی و خروجی را فیلتر و کنترل کند."
    },
    {
      "id": 455,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 71,
      "page": 11,
      "topic": "physical-datalink",
      "question": "امروزه در شبکه های کامپیوتری با توپولوژی Star از چه وسیله ای استفاده می شود؟",
      "options": [
        "Unicast",
        "Multicast",
        "Hub",
        "Switch"
      ],
      "answer": 3,
      "explanation": "امروزه در توپولوژی ستاره‌ای به جای Hub، از Switch استفاده می‌شود زیرا بسته‌ها را هوشمندانه تنها به پورت مقصد ارسال می‌کند."
    },
    {
      "id": 456,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 72,
      "page": 11,
      "topic": "physical-datalink",
      "question": "Hub Switch چیست؟",
      "options": [
        "همان هاب معمولی است.",
        "نوعی سوئیچ است که بین هاب و کامپیوتر مقصد قرار می گیرد",
        "نوعی هاب است که عملکرد هوشمندانه ای در پیدا کردن مقصد دارد",
        "وسیله ای است که اجازه عبور را به دیگر خطوط نمی دهد مگر گیرنده مورد نظر"
      ],
      "answer": 2,
      "explanation": "در این منبع، منظور از Hub Switch (یا Switching Hub) دستگاهی هوشمند است که داده را به مقصد مورد نظر هدایت می‌کند."
    },
    {
      "id": 457,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 73,
      "page": 11,
      "topic": "physical-datalink",
      "question": "در توپولوژی ستاره ای اگر از هاب معمولی استفاده گردد مانند ............ می شود.",
      "options": [
        "برخورد",
        "توپولوژی خطی",
        "توپولوژی حلقوی دو طرفه",
        "هم شنوایی"
      ],
      "answer": 1,
      "explanation": "هاب تمام داده‌ها را به همه پورت‌ها پخش (Broadcast) می‌کند؛ بنابراین رفتار منطقی شبکه ستاره‌ای دارای هاب مشابه توپولوژی خطی (Bus) است."
    },
    {
      "id": 458,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 74,
      "page": 12,
      "topic": "physical-datalink",
      "question": "در چه صورت در شبکه ستاره ای ، کل شبکه از کار می افتد؟",
      "options": [
        "قطع شدن خط شبکه",
        "از کار افتادن کامپیوترهای شبکه",
        "قطع شدن ارتباط دو کامپیوتر موجود در شبکه",
        "از کار افتادن نقطه مرکزی"
      ],
      "answer": 3,
      "explanation": "در توپولوژی ستاره‌ای، خرابی کابل یا یک میزبان تنها همان دستگاه را قطع می‌کند، اما از کار افتادن دستگاه مرکزی (Hub/Switch) کل شبکه را متوقف می‌سازد."
    },
    {
      "id": 459,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 75,
      "page": 12,
      "topic": "physical-datalink",
      "question": "مزیت روش Token Passing کدام است؟",
      "options": [
        "اتصال آدرس به بسته های اطلاعاتی برای انتقال",
        "عدم برخورد و کشمکش",
        "انتقال داده ها به صورت بسته ها",
        "ایجاد ترافیک شبکه"
      ],
      "answer": 1,
      "explanation": "در روش عبور نشانه (Token Passing)، فقط ایستگاهی که توکن را در اختیار دارد مجاز به ارسال است؛ بنابراین برخورد (Collision) رخ نمی‌دهد."
    },
    {
      "id": 460,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 76,
      "page": 12,
      "topic": "physical-datalink",
      "question": "Terminator (ترمیناتور) چیست و در کجا نصب می شود؟",
      "options": [
        "سیم – به پشت Case کامپیوتر",
        "Resistor – به تمام کارت های کارت شبکه",
        "کابل – در ابتدا و انتهای کابل شبکه",
        "مقاومت – در دو انتهای کابل اصلی شبکه"
      ],
      "answer": 3,
      "explanation": "ترمیناتور یک مقاومت الکتریکی (معمولاً ۵۰ اهم) است که در دو انتهای کابل اصلی (Backbone) شبکه خطی نصب می‌شود."
    },
    {
      "id": 461,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 77,
      "page": 12,
      "topic": "physical-datalink",
      "question": "در کدام توپولوژی آخرین کامپیوتر به اولین کامپیوتر متصل می شود؟",
      "options": [
        "خطی",
        "حلقوی",
        "ستاره ای",
        "مش"
      ],
      "answer": 1,
      "explanation": "در توپولوژی حلقوی (Ring)، گره‌ها در یک حلقه بسته قرار دارند و آخرین دستگاه به اولین دستگاه متصل می‌شود."
    },
    {
      "id": 462,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 78,
      "page": 12,
      "topic": "physical-datalink",
      "question": "انواع توپولوژی حلقوی کدام است؟",
      "options": [
        "توپولوژی حلقوی یک طرفه",
        "توپولوژی حلقوی دو طرفه",
        "موارد 1 و 2",
        "حلقوی ساده"
      ],
      "answer": 2,
      "explanation": "توپولوژی حلقوی در دو نوع یک‌طرفه (Single Ring) و دوطرفه (Dual Ring) طراحی می‌شود."
    },
    {
      "id": 463,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 79,
      "page": 12,
      "topic": "physical-datalink",
      "question": "کدام گزینه از معایب توپولوژی حلقوی یک طرفه است؟",
      "options": [
        "اولویت بندی و زمان بندی در آن وجود ندارد",
        "مصرف کابل آن نسبت به خطی بیشتر است",
        "اگر یک قسمت از حلقه قطع شود کل حلقه از کار می افتد",
        "موارد 2 و 3"
      ],
      "answer": 3,
      "explanation": "مصرف کابل بیشتر نسبت به خطی و از کار افتادن کل شبکه در صورت قطع یک بخش از حلقه، از معایب حلقه یک‌طرفه هستند."
    },
    {
      "id": 464,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 80,
      "page": 13,
      "topic": "physical-datalink",
      "question": "به عمل تشخیص آزاد بودن خط توسط کامپیوتر فرستنده اطلاعات در شبکه چه می گویند؟",
      "options": [
        "Collision",
        "Sense",
        "Transceiver",
        "Binding"
      ],
      "answer": 1,
      "explanation": "در مکانیزم CSMA/CD، عمل شنود و بررسی آزاد بودن کانال ارتباطی قبل از ارسال، Sense (Carrier Sense) نامیده می‌شود.",
      "note": "در PDF املای گزینه ۳ به صورت «Transciever» تایپ شده است."
    },
    {
      "id": 465,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 81,
      "page": 13,
      "topic": "physical-datalink",
      "question": "در کدام روش دسترسی، رایانه ها به طور همزمان به ارسال و دریافت داده می پردازند؟",
      "options": [
        "روش اولویت تقاضا",
        "روش عبور نشانه",
        "روش CSMA/CD",
        "روش تشخیص برخورد"
      ],
      "answer": 0,
      "explanation": "بر اساس کلید آزمون PDF، روش اولویت تقاضا (Demand Priority) انتخاب شده است.",
      "note": "کلید آزمون (گزینه ۱) قابل بحث است؛ ارسال و دریافت همزمان مربوط به حالت Full-Duplex است، در حالی که Demand Priority یک روش دسترسی در 100VG-AnyLAN بود."
    },
    {
      "id": 466,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 82,
      "page": 13,
      "topic": "physical-datalink",
      "question": "کدام پیکربندی حالت خاصی از پیکربندی Mesh می باشد؟",
      "options": [
        "bus",
        "Star",
        "Ring یک طرفه",
        "Ring دو طرفه"
      ],
      "answer": 3,
      "explanation": "مشابه سؤال ۶۵، این منبع توپولوژی Ring دوطرفه را حالت خاصی از Mesh معرفی کرده است."
    },
    {
      "id": 467,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 83,
      "page": 13,
      "topic": "osi-tcpip",
      "question": "پذیرش داده ها به شکل برنامه قابل استفاده از نقش های پروتکل در:",
      "options": [
        "رایانه ارسال کننده",
        "رایانه دریافت کننده",
        "سرور",
        "1 و 3"
      ],
      "answer": 1,
      "explanation": "تبدیل بسته‌های دریافتی از شبکه به داده قابل استفاده برای برنامه کاربردی، وظیفه پروتکل در رایانه دریافت‌کننده است."
    },
    {
      "id": 468,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 84,
      "page": 13,
      "topic": "osi-tcpip",
      "question": "برای ارتباط بین چند شبکه Lan مختلف از هماهنگ کننده ای به نام ........... استفاده می شود.",
      "options": [
        "لایه بندی",
        "سرویس",
        "توپولوژی",
        "پروتکل"
      ],
      "answer": 0,
      "explanation": "پاسخنامه PDF گزینه ۱ (لایه‌بندی) را به عنوان پاسخ صحیح آورده است.",
      "note": "از نظر فنی برای اتصال شبکه‌های مختلف معمولاً از Router/Gateway و پروتکل‌های مشترک استفاده می‌شود."
    },
    {
      "id": 469,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 85,
      "page": 13,
      "topic": "routing",
      "question": "در شبکه های WAN اغلب توپولوژی از نوع ......... است و در نقاط مرزی ما بین شبکه ها از .......... استفاده می شود.",
      "options": [
        "STAR – Sense",
        "Bus – مسیریاب",
        "حلقوی – BC",
        "Mesh – Router"
      ],
      "answer": 3,
      "explanation": "در شبکه‌های گسترده (WAN) برای افزایش پایداری و تعدد مسیر از توپولوژی Mesh و در نقاط مرزی بین شبکه‌ها از Router استفاده می‌شود."
    },
    {
      "id": 470,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 86,
      "page": 13,
      "topic": "network-ip-subnetting",
      "question": "معنی واژه MultiCasting چیست؟",
      "options": [
        "ارسال برای همه تا محدوده مجاز",
        "ارسال برای یک نفر",
        "ارسال برای شبکه های گروهی",
        "ارسال اطلاعات برای گروهی از استفاده کنندگان تا محدوده مجاز"
      ],
      "answer": 3,
      "explanation": "Multicasting به ارسال همزمان داده به گروه مشخصی از گیرندگان (نه همه و نه فقط یک نفر) در محدوده مجاز شبکه اطلاق می‌شود."
    },
    {
      "id": 471,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 87,
      "page": 14,
      "topic": "application-layer",
      "question": "سرویس HTTP از چه بخش هایی تشکیل شده؟",
      "options": [
        "HTTP Server",
        "HTTP Client",
        "موارد 1 و 2",
        "HTTP Request"
      ],
      "answer": 2,
      "explanation": "سرویس HTTP بر پایه مدل کلاینت-سرور عمل می‌کند و شامل دو بخش اصلی HTTP Server و HTTP Client است."
    },
    {
      "id": 472,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 88,
      "page": 14,
      "topic": "physical-datalink",
      "question": "از نظر فیزیکی Hub در کجا نصب می گردد؟",
      "options": [
        "روی دیوار",
        "کابل شبکه",
        "محل مناسب",
        "Rack"
      ],
      "answer": 3,
      "explanation": "تجهیزات فعال شبکه مانند Hub و Switch معمولاً به‌صورت استاندارد داخل رک (Rack) نصب می‌شوند."
    },
    {
      "id": 473,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 89,
      "page": 14,
      "topic": "physical-datalink",
      "question": "در شبکه ستاره ای هزینه پیاده سازی آن نسبت به خطی ......... و هزینه نگهداری و رفع عیب آن ......... است. (از راست به چپ)",
      "options": [
        "بیشتر – پایین تر",
        "پایین تر – بالا تر",
        "کمتر – بیشتر",
        "بیشتر – بیشتر"
      ],
      "answer": 0,
      "explanation": "شبکه ستاره‌ای به دلیل کابل‌کشی مجزا و تجهیزات مرکزی هزینه پیاده‌سازی بیشتری دارد، اما عیب‌یابی و نگهداری آن بسیار ساده‌تر و کم‌هزینه‌تر است."
    },
    {
      "id": 474,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 90,
      "page": 14,
      "topic": "physical-datalink",
      "question": "در شبکه های WAN معمولا از توپولوژی ......... استفاده می شود.",
      "options": [
        "Bus",
        "Mesh",
        "Ring",
        "Star"
      ],
      "answer": 1,
      "explanation": "شبکه‌های WAN به دلیل نیاز به افزونگی مسیر و قابلیت اطمینان بالا، معمولاً از توپولوژی Mesh استفاده می‌کنند."
    },
    {
      "id": 475,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 91,
      "page": 14,
      "topic": "physical-datalink",
      "question": "کدام روش دسترسی به عنوان روش کشمکش شناخته می شود؟",
      "options": [
        "Token Ring",
        "Token Passing",
        "CSMA/CD",
        "Sense"
      ],
      "answer": 2,
      "explanation": "در CSMA/CD گره‌ها برای دسترسی به رسانه مشترک با هم رقابت (Contention / کشمکش) می‌کنند و در صورت برخورد ارسال را تکرار می‌نمایند."
    },
    {
      "id": 476,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 92,
      "page": 14,
      "topic": "physical-datalink",
      "question": "در روش دسترسی عبور نشانه، بسته خاصی به نام ......... دور کابل حلقوی کامپیوتر ها گردش می کند.",
      "options": [
        "Signal",
        "Ring",
        "Token",
        "Package"
      ],
      "answer": 2,
      "explanation": "در روش Token Passing یک فریم ویژه به نام Token (نشانه) در حلقه می‌چرخد و حق ارسال را به گره‌ها می‌دهد."
    },
    {
      "id": 477,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 93,
      "page": 14,
      "topic": "application-layer",
      "question": "مسئولیت بخش SNMP Agent چیست؟",
      "options": [
        "دریافت و ارسال اطلاعات به شبکه",
        "گردآوری و تجزیه و تحلیل اطلاعات جمع آوری شده",
        "جمع آوری اطلاعات که باید روی هر سیستم تک به تک فعال شود",
        "اطلاعات جمع آوری شده توسط Agent ها را تجزیه و تحلیل می کند"
      ],
      "answer": 2,
      "explanation": "در پروتکل SNMP، بخش Agent باید روی هر دستگاه تحت مدیریت فعال باشد تا اطلاعات عملکردی آن را جمع‌آوری و در اختیار Manager قرار دهد."
    },
    {
      "id": 478,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 94,
      "page": 15,
      "topic": "application-layer",
      "question": "نرم افزار Solar Winds جزء کدام بخش از SNMP می باشد؟",
      "options": [
        "SNMP Manager",
        "SNMP Agent",
        "SNMP Client",
        "موارد 1 و 3"
      ],
      "answer": 0,
      "explanation": "نرم‌افزار SolarWinds به عنوان SNMP Manager عمل می‌کند و اطلاعات جمع‌آوری‌شده توسط Agentها را پایش و تحلیل می‌کند."
    },
    {
      "id": 479,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 95,
      "page": 15,
      "topic": "application-layer",
      "question": "اطلاعات مدیریتی توسط Agent جمع آوری و در یک بانک اطلاعاتی محلی به نام ........... ذخیره می شود.",
      "options": [
        "Data Base",
        "Local DB",
        "MIB",
        "Viewer"
      ],
      "answer": 2,
      "explanation": "در SNMP، اطلاعات مدیریتی در پایگاه داده ساختاریافته‌ای به نام MIB (Management Information Base) نگهداری می‌شود.",
      "note": "در PDF گزینه ۱ به صورت «Date Base» تایپ شده است."
    },
    {
      "id": 480,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 96,
      "page": 15,
      "topic": "network-ip-subnetting",
      "question": "هر Host چه مشخصه هایی دارد؟",
      "options": [
        "Host Name",
        "Host Address",
        "IP Address",
        "همه موارد"
      ],
      "answer": 3,
      "explanation": "هر میزبان در شبکه می‌تواند دارای نام میزبان (Host Name)، آدرس میزبان (Host Address) و آدرس منطقی (IP Address) باشد."
    },
    {
      "id": 481,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 97,
      "page": 15,
      "topic": "application-layer",
      "question": "کدام مورد زیر از قسمت های یک اسم Host در قالب FQDN نیست ؟",
      "options": [
        "نام یا سرویسی که Host ارائه میدهد",
        "نام شرکت یا مجموعه ای که Host بدان تعلق دارد",
        "آدرس سخت افزار مربوط به سیستم",
        "حوزه فعالیت میزبان و وابستگی منطقه ای و محلی"
      ],
      "answer": 2,
      "explanation": "آدرس سخت‌افزار (MAC Address) در قالب نام کامل دامنه (FQDN) قرار نمی‌گیرد؛ FQDN شامل نام میزبان، نام دامنه و پسوند TLD است."
    },
    {
      "id": 482,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 98,
      "page": 15,
      "topic": "application-layer",
      "question": "Domain شامل چه بخش هایی است؟",
      "options": [
        "نام شرکت",
        "حوزه فعالیت",
        "کشور",
        "همه موارد"
      ],
      "answer": 3,
      "explanation": "یک نام دامنه می‌تواند شامل نام شرکت/سازمان، حوزه فعالیت (مانند co/com/ac) و کد کشور (مانند ir/uk) باشد."
    },
    {
      "id": 483,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 99,
      "page": 15,
      "topic": "application-layer",
      "question": "کدام یک از گزینه های زیر در مورد پروتکل HTTP نادرست است؟",
      "options": [
        "HTTP Client به Web Client یا Browser مشهور است",
        "سرور درخواست را در قالب FTP به سمت سرویس گیرنده ارسال می کند",
        "HTTP Server همان Web Server است",
        "کاربران می توانند درخواست خود را از طریق نرم افزاری مانند IE به سرور ارسال کنند."
      ],
      "answer": 1,
      "explanation": "وب‌سرور پاسخ درخواست‌های HTTP را در قالب پروتکل HTTP ارسال می‌کند، نه FTP."
    },
    {
      "id": 484,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 100,
      "page": 15,
      "topic": "application-layer",
      "question": "کدام پروتکل یک نامه (E-mail) را به سمت Mail Server ارسال می کند؟",
      "options": [
        "NNTP",
        "POP3",
        "FTP",
        "SMTP"
      ],
      "answer": 3,
      "explanation": "پروتکل SMTP (Simple Mail Transfer Protocol) وظیفه ارسال ایمیل به سمت Mail Server و بین سرورهای ایمیل را بر عهده دارد."
    },
    {
      "id": 485,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 101,
      "page": 16,
      "topic": "network-ip-subnetting",
      "question": "با توجه به انواع مخاطبین در شبکه، اگر ارسال اطلاعات برای گروهی از استفاده کنندگان باشد به این عمل چه می گویند؟",
      "options": [
        "Unicast",
        "BroadCast",
        "Multicast",
        "Senddata"
      ],
      "answer": 2,
      "explanation": "ارسال داده برای گروه مشخصی از مخاطبان Multicast نامیده می‌شود (یک‌به‌یک: Unicast، یک‌به‌همه: Broadcast)."
    },
    {
      "id": 486,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 102,
      "page": 16,
      "topic": "application-layer",
      "question": "هنگام نصب OS به نامی که در محدوده شبکه داخلی منحصر به فرد بوده و تکراری نیست چه می گویند؟",
      "options": [
        "Host Name",
        "NetBIOS Name",
        "Name",
        "TCP/IP Name"
      ],
      "answer": 1,
      "explanation": "در شبکه‌های داخلی ویندوزی، نام یکتای اختصاص‌یافته به سیستم برای شناسایی در شبکه محلی NetBIOS Name نامیده می‌شود."
    },
    {
      "id": 487,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 103,
      "page": 16,
      "topic": "application-layer",
      "question": "برای نشان دادن شرکتها، زیر گروه ها یا ساختارهای فرعی در مجموعه بزرگ، کدام گزینه را به کار می برند؟",
      "options": [
        "Subscribe",
        "SubDomain",
        "Domain",
        "Subcode"
      ],
      "answer": 1,
      "explanation": "زیردامنه (SubDomain) برای تقسیم‌بندی یک دامنه اصلی به زیرمجموعه‌ها و ساختارهای فرعی استفاده می‌شود."
    },
    {
      "id": 488,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 104,
      "page": 16,
      "topic": "network-ip-subnetting",
      "question": "آدرس های Unicast محل چه چیزی را تعیین میکنند؟",
      "options": [
        "ارتباط 1:n",
        "ارتباط 1:1",
        "محل قرار گرفتن مخاطب در شبکه",
        "محل قرار گرفتن سرور در شبکه"
      ],
      "answer": 2,
      "explanation": "هر آدرس Unicast به‌صورت منحصربه‌فرد محل یک مقصد/مخاطب خاص را در شبکه مشخص می‌کند.",
      "note": "در PDF گزینه ۲ به صورت «ارتباط I:1» تایپ شده است."
    },
    {
      "id": 489,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 105,
      "page": 16,
      "topic": "network-ip-subnetting",
      "question": "به هر سیستم در شبکه که از پروتکل TCP/IP برای ارتباط استفاده کند ........... می گویند.",
      "options": [
        "TCP/IP Host",
        "TCP/IP UPS",
        "IP Address",
        "FQDN"
      ],
      "answer": 0,
      "explanation": "هر دستگاه متصل به شبکه که از پشته پروتکل TCP/IP استفاده کند، یک TCP/IP Host نامیده می‌شود."
    },
    {
      "id": 490,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 106,
      "page": 16,
      "topic": "network-ip-subnetting",
      "question": "شبکه ای متشکل از 120 Host است، با توجه به توسعه آن تا 250 Host از کدام کلاس می توان استفاده کرد؟",
      "options": [
        "فقط A",
        "A یا B",
        "A یا B یا C",
        "D"
      ],
      "answer": 2,
      "explanation": "کلاس C تا ۲۵۴ میزبان قابل استفاده، کلاس B تا ۶۵۵۳۴ و کلاس A تا بیش از ۱۶ میلیون میزبان را پشتیبانی می‌کنند؛ پس ۲۵۰ میزبان در هر سه کلاس جا می‌شود."
    },
    {
      "id": 491,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 107,
      "page": 16,
      "topic": "network-ip-subnetting",
      "question": "تعیین کلاس در یک شبکه با توجه به کدام عامل صورت می گیرد؟",
      "options": [
        "Net ID های شبکه",
        "شماره شبکه معتبر",
        "حداکثر تعداد Host",
        "تعیین Broadcast Address"
      ],
      "answer": 2,
      "explanation": "در طراحی شبکه، انتخاب کلاس آدرس IP بر اساس حداکثر تعداد میزبان‌های (Host) مورد نیاز (و توسعه آتی آن) انجام می‌شود."
    },
    {
      "id": 492,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 108,
      "page": 17,
      "topic": "physical-datalink",
      "question": "کدام عبارت در مورد روش های ارسال اطلاعات نادرست می باشد؟",
      "options": [
        "در روش موازی بیت ها به صورت گروهی ارسال می شوند",
        "در روش سریال بیت ها تک به تک و پشت سر هم ارسال می شوند",
        "ارسال موازی از دو روش ارسال هم زمان و غیر هم زمان استفاده می کند",
        "نحوه ارسال به صورت موازی فقط یک شیوه دارد"
      ],
      "answer": 2,
      "explanation": "دسته‌بندی هم‌زمان (Synchronous) و غیرهم‌زمان (Asynchronous) مربوط به روش ارسال سریال است، نه ارسال موازی."
    },
    {
      "id": 493,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 109,
      "page": 17,
      "topic": "physical-datalink",
      "question": "وسیله ای که به عنوان ورودی و خروجی استفاده می شود ولی هیچگونه پردازشی روی اطلاعات انجام نمی دهد چیست؟",
      "options": [
        "مسیریاب",
        "کنترلر",
        "ترمینال",
        "Telnet"
      ],
      "answer": 2,
      "explanation": "ترمینال (Dumb Terminal) صرفاً برای ورود و نمایش اطلاعات به کار می‌رود و پردازش توسط سیستم مرکزی انجام می‌شود."
    },
    {
      "id": 494,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 110,
      "page": 17,
      "topic": "physical-datalink",
      "question": "کدام گزینه از تجهیزات فعال و سیستم مرکزی نیست؟",
      "options": [
        "مسیریاب",
        "ترمینال",
        "Main frame",
        "Hub یا Switch"
      ],
      "answer": 1,
      "explanation": "مسیریاب، هاب/سوئیچ و Mainframe تجهیزات فعال یا سیستم مرکزی هستند، اما ترمینال دستگاه جانبی ورودی/خروجی کاربر است."
    },
    {
      "id": 495,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 111,
      "page": 17,
      "topic": "application-layer",
      "question": "برای Mail از کدام پروتکل استفاده نمی شود؟",
      "options": [
        "POP3",
        "SMTP",
        "HTTP",
        "SNMP"
      ],
      "answer": 3,
      "explanation": "SNMP پروتکل مدیریت و پایش شبکه است و برای ارسال یا دریافت ایمیل (برخلاف SMTP، POP3 و Webmail روی HTTP) استفاده نمی‌شود."
    },
    {
      "id": 496,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 112,
      "page": 17,
      "topic": "application-layer",
      "question": "برنامه Remote DeskTop از کدام سرویس استفاده می کند و کار آن چیست؟",
      "options": [
        "RDP ، تبدیل کامپیوتر شخصی به یک ترمینال گرافیکی",
        "Telnet ، استفاده از کامپیوتر شخصی به جای ترمینال",
        "HTTP ، یکی از راه های مدیریت سوئیچ است",
        "SNMP ، ایجاد یک مدیریت یکپارچه در شبکه"
      ],
      "answer": 0,
      "explanation": "برنامه Remote Desktop از پروتکل RDP استفاده می‌کند تا دسترسی و کنترل گرافیکی از راه دور روی سیستم مقصد را فراهم کند."
    },
    {
      "id": 497,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 113,
      "page": 17,
      "topic": "application-layer",
      "question": "برنامه ........... در ویندوز Server 2003 به عنوان RDP Server به کار می رود.",
      "options": [
        "System properties",
        "Terminal client",
        "Terminal Service",
        "Telnet.exe"
      ],
      "answer": 2,
      "explanation": "در Windows Server 2003 سرویس Terminal Services نقش سرور RDP را برای اتصال‌های دسکتاپ از راه دور ایفا می‌کند."
    },
    {
      "id": 498,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 114,
      "page": 18,
      "topic": "osi-tcpip",
      "question": "ترافیک شبکه مربوط به کدام خصوصیت پروتکل TCP/IP می باشد؟",
      "options": [
        "مسیریابی",
        "حق انتخاب در انتقال اطلاعات",
        "پشتیبانی از انواع شبکه",
        "پیکربندی پیچیده"
      ],
      "answer": 2,
      "explanation": "کلید PDF گزینه ۳ (پشتیبانی از انواع شبکه) را صحیح اعلام کرده است.",
      "note": "صورت سؤال ابهام دارد و کلید آزمون (گزینه ۳) قابل بحث است."
    },
    {
      "id": 499,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 115,
      "page": 18,
      "topic": "network-ip-subnetting",
      "question": "در کدام کلاس تعداد Host بیشترین خواهد بود؟",
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "answer": 0,
      "explanation": "در کلاس A سه بایت (۲۴ بیت) به شناسه Host اختصاص دارد که بیشترین تعداد میزبان (۱۶,۷۷۷,۲۱۴ میزبان) را ممکن می‌سازد."
    },
    {
      "id": 500,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 116,
      "page": 18,
      "topic": "application-layer",
      "question": "در یک فروشگاه مشتریان با وارد کردن نام کالا در یک رایانه مشخصات و قیمت آن را مشاهده می کنند برای ایجاد این سیستم از کدام پروتکل استفاده شده است؟",
      "options": [
        "Telnet",
        "RDP",
        "SNMP",
        "SNTP"
      ],
      "answer": 1,
      "explanation": "طبق کلید PDF، RDP برای ایجاد رابط گرافیکی ترمینالی روی سرور فروشگاه استفاده شده است.",
      "note": "در عمل این کاربرد می‌تواند روی وب یا پروتکل‌های دیگر هم باشد؛ در اینجا کلید آزمون گزینه ۲ (RDP) است."
    },
    {
      "id": 501,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 117,
      "page": 18,
      "topic": "application-layer",
      "question": "کدام پروتکل وظیفه ی ارسال اطلاعات از کامپیوتر فرستنده ی نامه به سمت Mail server را برعهده دارد؟",
      "options": [
        "SMNP",
        "SMTP",
        "POP3",
        "NNTP"
      ],
      "answer": 1,
      "explanation": "SMTP وظیفه ارسال پیام‌های ایمیل از کلاینت فرستنده به سرور ایمیل (و میان سرورها) را بر عهده دارد.",
      "note": "در PDF گزینه ۱ به اشتباه «SMNP» تایپ شده است."
    },
    {
      "id": 502,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 118,
      "page": 18,
      "topic": "physical-datalink",
      "question": "انتقال اطلاعات بر اساس پارامترهای مختلفی دسته بندی میشود به جز؟",
      "options": [
        "سرعت انتقال",
        "مد انتقال",
        "همزمانی و غیر همزمانی",
        "جهت انتقال"
      ],
      "answer": 0,
      "explanation": "روش‌های انتقال داده بر اساس مد انتقال (سریال/موازی)، همزمانی (سنکرون/آسنکرون) و جهت انتقال (Simplex/Half/Full Duplex) دسته‌بندی می‌شوند، نه سرعت انتقال."
    },
    {
      "id": 503,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 119,
      "page": 18,
      "topic": "physical-datalink",
      "question": "در روش ارسال موازی به صورت پیش فرض ....... برای ارسال در نظر گرفته شده یعنی می توانیم حداکثر ....... را هم زمان ارسال کنیم.",
      "options": [
        "10 کد – 10 خط",
        "8 خط – 8 کد",
        "1 خط – 1 کد",
        "چند کد – چند خط"
      ],
      "answer": 1,
      "explanation": "در ارسال موازی به‌صورت پیش‌فرض ۸ خط مجزا وجود دارد و می‌توان حداکثر ۸ بیت/کد (یک بایت) را به‌طور همزمان ارسال کرد.",
      "note": "در PDF ترتیب کلمات «کد» و «خط» در گزینه‌های ۱ و ۴ برعکس گزینه‌های ۲ و ۳ تایپ شده است."
    },
    {
      "id": 504,
      "exam": 7,
      "source": "soal 120..pdf",
      "qNum": 120,
      "page": 18,
      "topic": "application-layer",
      "question": "در کدام مرحله از درخواست و دریافت IP و DHCP آدرس IP سرویس گیرنده 0.0.0.0 می شود؟",
      "options": [
        "DHCP Discover",
        "DHCP Offer",
        "DHCP Request",
        "DHCP Ack"
      ],
      "answer": 0,
      "explanation": "در مرحله اول فرآیند DORA یعنی DHCP Discover، سرویس‌گیرنده هنوز آدرس IP ندارد و پیام را با آدرس مبدأ 0.0.0.0 ارسال (Broadcast) می‌کند."
    },
    {
      "id": 505,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 1,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "در نظام اقتصادی شبکه‌ای کدام گزینه صحیح نمی‌باشد؟",
      "options": [
        "فراوانی باعث افزایش فرصت‌ها می‌شود.",
        "فراوانی سیستم‌های بسته را باز می‌نماید.",
        "ارزش‌ها از کمیابی نشأت می‌گیرند.",
        "چیزهای فراوان‌تر، با ارزش‌ترند."
      ],
      "answer": 2,
      "explanation": "در اقتصاد شبکه‌ای (قوانین کوین کلی) برخلاف اقتصاد سنتی که ارزش از کمیابی ناشی می‌شد، ارزش از فراوانی و اثر شبکه‌ای نشأت می‌گیرد؛ بنابراین گزینه ۳ نادرست است."
    },
    {
      "id": 506,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 2,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "کدام مرحله جزء چرخه طبیعی حیات در شبکه نمی‌باشد؟",
      "options": [
        "بعد از استاندارد",
        "انتخاب استاندارد",
        "قبل از استاندارد",
        "تثبیت استاندارد"
      ],
      "answer": 0,
      "explanation": "چرخه طبیعی حیات فناوری‌های شبکه شامل سه مرحله قبل از استاندارد، انتخاب استاندارد و تثبیت استاندارد است؛ «بعد از استاندارد» جزو این چرخه نیست."
    },
    {
      "id": 507,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 3,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "کدام سازمان مسئول تعریف و تدوین استانداردهای مخابراتی و ارتباطات داده‌ای است؟",
      "options": [
        "ISO",
        "ANSI",
        "IEC",
        "IEEE"
      ],
      "answer": 3,
      "explanation": "طبق کلید فایل منبع، IEEE به‌عنوان پاسخ انتخاب شده است؛ IEEE به‌ویژه در تدوین استانداردهای شبکه محلی (خانواده 802) و ارتباطات داده‌ای نقش اصلی دارد.",
      "note": "در منابع کلاسیک شبکه، ITU-T مسئول اصلی استانداردهای مخابراتی و IEEE مسئول استانداردهای شبکه محلی (802) و مهندسی برق/الکترونیک است."
    },
    {
      "id": 508,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 4,
      "page": 1,
      "topic": "wireless-network",
      "question": "کدام نوع شبکه بی‌سیم از فناوری بلوتوث استفاده می‌کند؟",
      "options": [
        "ارتباطات داخل سیستمی",
        "LAN بی‌سیم",
        "MAN بی‌سیم",
        "WAN بی‌سیم"
      ],
      "answer": 0,
      "explanation": "بلوتوث در دسته‌بندی تننباوم به‌عنوان نمونه ارتباطات داخل سیستمی (System Interconnection) یا شبکه شخصی (PAN) برای اتصال کوتاه‌برد دستگاه‌های نزدیک به هم معرفی می‌شود."
    },
    {
      "id": 509,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 5,
      "page": 1,
      "topic": "transport-layer",
      "question": "کدام نوع خدمت در شبکه شامل کنترل ازدحام می‌باشد؟",
      "options": [
        "بدون اعلام وصول",
        "با اعلام وصول",
        "اتصال‌گرا",
        "بدون اتصال"
      ],
      "answer": 2,
      "explanation": "خدمات اتصال‌گرا (مانند TCP) علاوه بر برقراری و خاتمه اتصال، سازوکارهایی نظیر کنترل جریان و کنترل ازدحام را ارائه می‌دهند."
    },
    {
      "id": 510,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 6,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "در طراحی لایه‌ای شبکه‌ها، قواعد برقراری ارتباط یک لایه با لایه دیگر چه نام دارد؟",
      "options": [
        "همتا",
        "پروتکل",
        "واسط",
        "معماری شبکه"
      ],
      "answer": 1,
      "explanation": "طبق کلید فایل منبع، گزینه ۲ (پروتکل) مشخص شده است. پروتکل مجموعه‌ای از قواعد و قراردادها برای ارتباط بین لایه‌های همتا در ماشین‌های مختلف است.",
      "note": "دقت مفهومی: در مدل OSI، ارتباط یک لایه با لایه مجاورش در همان ماشین از طریق «واسط (Interface)» و ارتباط لایه‌های همتا بین دو ماشین از طریق «پروتکل (Protocol)» انجام می‌شود."
    },
    {
      "id": 511,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 7,
      "page": 1,
      "topic": "physical-datalink",
      "question": "مسئله «چگونگی کنترل دسترسی به کانال‌های مشترک» در لایه پیوند داده توسط کدام زیرلایه مدیریت می‌شود؟",
      "options": [
        "DLL",
        "MAC",
        "LLC",
        "TCP"
      ],
      "answer": 1,
      "explanation": "زیرلایه MAC (Medium Access Control) در لایه پیوند داده مسئول کنترل دسترسی چندگانه ایستگاه‌ها به کانال مشترک انتقال است."
    },
    {
      "id": 512,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 8,
      "page": 1,
      "topic": "osi-tcpip",
      "question": "کدام لایه در مدل OSI وظیفه مدیریت نشانه را برعهده دارد؟",
      "options": [
        "لایه جلسه",
        "لایه پیوند داده",
        "لایه شبکه",
        "لایه نمایش"
      ],
      "answer": 0,
      "explanation": "کنترل گفتگو (Dialog Control)، مدیریت نشانه (Token Management) و همگام‌سازی (Synchronization) از وظایف اصلی لایه جلسه (Session Layer) هستند."
    },
    {
      "id": 513,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 9,
      "page": 1,
      "topic": "network-ip-subnetting",
      "question": "کدام پروتکل در لایه اینترنت مدل TCP/IP به کار می‌رود؟",
      "options": [
        "TCP",
        "FTP",
        "IP",
        "UDP"
      ],
      "answer": 2,
      "explanation": "پروتکل IP (Internet Protocol) پروتکل اصلی لایه اینترنت در مدل TCP/IP است؛ TCP و UDP در لایه انتقال و FTP در لایه کاربرد قرار دارند."
    },
    {
      "id": 514,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 10,
      "page": 1,
      "topic": "physical-datalink",
      "question": "برای کانال با پهنای باند 5 KHz و سرعت ارسال 2 Kbps، حداکثر تعداد هارمونیک‌های عبوری از این کانال برای ارسال 8 بیت کدام است؟",
      "options": [
        "250",
        "30",
        "200",
        "20"
      ],
      "answer": 3,
      "explanation": "زمان ارسال ۸ بیت برابر T = 8 / 2000 = 0.004 ثانیه است؛ بنابراین فرکانس هارمونیک اول f = 1/T = 250 Hz بوده و حداکثر تعداد هارمونیک عبوری n = 5000 / 250 = 20 است."
    },
    {
      "id": 515,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 11,
      "page": 1,
      "topic": "physical-datalink",
      "question": "کابل زوج تابیده شامل چند زوج سیم می‌باشد؟",
      "options": [
        "12",
        "8",
        "4",
        "2"
      ],
      "answer": 2,
      "explanation": "کابل‌های زوج تابیده رایج در شبکه‌های اترنت (مانند Cat5/Cat6) شامل ۴ زوج سیم (۸ رشته سیم) به هم تابیده هستند."
    },
    {
      "id": 516,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 12,
      "page": 2,
      "topic": "physical-datalink",
      "question": "خط سیر مستقیم ویژگی کدام نوع فیبر نوری است؟",
      "options": [
        "تک حالته",
        "دو حالته",
        "چهار حالته",
        "چند حالته"
      ],
      "answer": 0,
      "explanation": "در فیبر نوری تک‌حالته (Single-Mode)، قطر هسته بسیار باریک است و نور در یک خط سیر مستقیم بدون بازتاب‌های متعدد منتشر می‌شود که تضعیف را کاهش می‌دهد."
    },
    {
      "id": 517,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 13,
      "page": 2,
      "topic": "wireless-network",
      "question": "علت تفاوت فرکانس دریافت و ارسال در ماهواره‌ها کدام است؟",
      "options": [
        "افزایش محدوده پوشش",
        "افزایش سرعت ارسال",
        "تقویت سیگنال‌ها",
        "جلوگیری از تداخل سیگنال‌ها"
      ],
      "answer": 3,
      "explanation": "برای جلوگیری از تداخل بین سیگنال قوی خروجی (Downlink) و سیگنال ضعیف ورودی (Uplink) در فرستنده‌گیرنده (Transponder) ماهواره، از دو باند فرکانسی متفاوت استفاده می‌شود."
    },
    {
      "id": 518,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 14,
      "page": 2,
      "topic": "physical-datalink",
      "question": "کدام گزینه نوع کابل و سیگنال در حلقه‌های محلی را بیان می‌کند؟",
      "options": [
        "زوج تابیده، دیجیتال",
        "زوج تابیده، آنالوگ",
        "فیبرنوری، دیجیتال",
        "فیبرنوری، آنالوگ"
      ],
      "answer": 1,
      "explanation": "حلقه‌های محلی (Local Loops) در شبکه تلفن سنتی از کابل مسی زوج تابیده و سیگنال‌دهی آنالوگ برای اتصال مشترک به مرکز مخابراتی استفاده می‌کنند."
    },
    {
      "id": 519,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 15,
      "page": 2,
      "topic": "physical-datalink",
      "question": "در مدولاسیون QAM-32 به ازای هر نشانه چند بیت ارسال می‌گردد؟",
      "options": [
        "8",
        "4",
        "5",
        "6"
      ],
      "answer": 2,
      "explanation": "تعداد بیت در هر نشانه برابر log₂(M) است؛ در QAM-32 مقدار M = 32 بوده و بنابراین log₂(32) = 5 بیت به ازای هر نشانه ارسال می‌شود."
    },
    {
      "id": 520,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 16,
      "page": 2,
      "topic": "physical-datalink",
      "question": "کدام روش تسهیم‌سازی برای فیبر نوری به کار می‌رود؟",
      "options": [
        "FDM",
        "PCM",
        "WDM",
        "TDM"
      ],
      "answer": 2,
      "explanation": "تسهیم‌سازی تقسیم طول موج (WDM - Wavelength Division Multiplexing) ویژه فیبر نوری است و چندین سیگنال نوری با طول موج‌های متفاوت را همزمان از یک فیبر عبور می‌دهد."
    },
    {
      "id": 521,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 17,
      "page": 2,
      "topic": "physical-datalink",
      "question": "در کدام روش راه‌گزینی پهنای باند رزرو می‌گردد؟",
      "options": [
        "مداری",
        "بسته‌ای",
        "پیام",
        "بسته‌ای و پیام"
      ],
      "answer": 0,
      "explanation": "در راه‌گزینی مداری (Circuit Switching)، پیش از انتقال داده یک مسیر اختصاصی با پهنای باند رزروشده بین مبدأ و مقصد برقرار می‌شود."
    },
    {
      "id": 522,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 18,
      "page": 2,
      "topic": "physical-datalink",
      "question": "در کدام روش قاب‌بندی، از بایت گریز ویژه (FSC) استفاده می‌شود؟",
      "options": [
        "شمارش کاراکترها",
        "بایت‌های نشانگر با درج بایت",
        "نشانگرهای ابتدایی و انتهایی با درج بیت",
        "تخطی از رمزگذاری لایه فیزیکی"
      ],
      "answer": 1,
      "explanation": "در روش قاب‌بندی با بایت‌های نشانگر و درج بایت (Byte Stuffing)، اگر بایت نشانگر درون داده ظاهر شود یک بایت گریز (ESC؛ در متن اصلی به اشتباه FSC تایپ شده) پیش از آن درج می‌گردد.",
      "note": "در متن سوال «FSC» تایپ شده که اشتباه تایپی «ESC» است."
    },
    {
      "id": 523,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 19,
      "page": 2,
      "topic": "physical-datalink",
      "question": "برای تشخیص 5 بیت خطا به کد با چه فاصله همینگی نیاز است؟",
      "options": [
        "4",
        "5",
        "6",
        "7"
      ],
      "answer": 2,
      "explanation": "برای تشخیص d بیت خطا، حداقل فاصله همینگ موردنیاز برابر d + 1 است؛ بنابراین برای تشخیص ۵ بیت خطا به فاصله همینگ ۶ نیاز است."
    },
    {
      "id": 524,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 20,
      "page": 2,
      "topic": "physical-datalink",
      "question": "کدام یک از پروتکل‌های دستیابی چندگانه زیر، یک قرارداد رزروسازی است؟",
      "options": [
        "بیت نگاشت (Bitmap)",
        "CSMA/CD",
        "Slotted ALOHA",
        "Pure ALOHA"
      ],
      "answer": 0,
      "explanation": "پروتکل بیت نگاشت (Bitmap) یک پروتکل بدون برخورد مبتنی بر رزروسازی است که در آن ایستگاه‌ها پیش از ارسال داده در بازه رقابت، درخواست خود را اعلام می‌کنند."
    },
    {
      "id": 525,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 21,
      "page": 2,
      "topic": "wireless-network",
      "question": "در پروتکل MACA دستگاهی که فقط در برد گیرنده قرار دارد، کدام قاب را می‌شنود؟",
      "options": [
        "RTS",
        "ACK",
        "DATA",
        "CTS"
      ],
      "answer": 3,
      "explanation": "در پروتکل MACA، گیرنده در پاسخ به RTS قاب CTS (Clear To Send) را پخش می‌کند؛ دستگاه‌هایی که فقط در برد گیرنده هستند تنها CTS را می‌شنوند و تا پایان انتقال سکوت می‌کنند."
    },
    {
      "id": 526,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 22,
      "page": 2,
      "topic": "physical-datalink",
      "question": "استاندارد اترنت 10Base5 از کدام نوع کابل استفاده می‌کند؟",
      "options": [
        "زوج تابیده",
        "فیبر نوری",
        "کواکسیال ضخیم",
        "کواکسیال نازک"
      ],
      "answer": 2,
      "explanation": "اترنت 10Base5 (Thicknet) از کابل کواکسیال ضخیم با حداکثر طول هر سگمنت ۵۰۰ متر استفاده می‌کند (10Base2 از کواکسیال نازک استفاده می‌کند)."
    },
    {
      "id": 527,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 23,
      "page": 2,
      "topic": "physical-datalink",
      "question": "در کدام گزینه اختلاف کدینگ منچستر و منچستر تفاضلی صحیح بیان شده است؟",
      "options": [
        "پهنای باند دوبرابری منچستر تفاضلی نسبت به منچستر",
        "ایمنی بیشتر (در مقابل نویز) منچستر تفاضلی نسبت به منچستر",
        "نرخ ارسال دوبرابری منچستر نسبت به منچستر تفاضلی",
        "تجهیزات پیچیده‌تر منچستر نسبت به منچستر تفاضلی"
      ],
      "answer": 1,
      "explanation": "در کدینگ منچستر تفاضلی، بیت‌ها بر اساس تغییر یا عدم تغییر سطح در ابتدای بازه کدگذاری می‌شوند و به همین دلیل نسبت به جابه‌جایی قطبیت و نویز ایمنی بیشتری دارد."
    },
    {
      "id": 528,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 24,
      "page": 3,
      "topic": "wireless-network",
      "question": "فناوری بلوتوث کدام نوع شبکه را تشکیل می‌دهد؟",
      "options": [
        "WAN",
        "LAN",
        "MAN",
        "PAN"
      ],
      "answer": 3,
      "explanation": "بلوتوث یک شبکه شخصی بی‌سیم (WPAN / PAN) برای ارتباط کوتاه‌برد میان دستگاه‌های نزدیک به یکدیگر ایجاد می‌کند."
    },
    {
      "id": 529,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 25,
      "page": 3,
      "topic": "routing",
      "question": "کدام الگوریتم مسیریابی زیر، یک الگوریتم ایستا است؟",
      "options": [
        "بردار فاصله",
        "حالت پیوند",
        "دایجسترا",
        "سلسله مراتبی"
      ],
      "answer": 2,
      "explanation": "در دسته‌بندی تننباوم، الگوریتم کوتاه‌ترین مسیر دایجسترا (Dijkstra) زمانی که وزن لینک‌ها ثابت باشد به‌عنوان الگوریتم مسیریابی غیرتطبیقی (ایستا) مطرح می‌شود؛ در حالی که بردار فاصله و حالت پیوند تطبیقی هستند.",
      "note": "در متن سوال «الگوریستم» تایپ شده است."
    },
    {
      "id": 530,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 26,
      "page": 3,
      "topic": "routing",
      "question": "درخت حاصل از اصل بهینگی در الگوریتم‌های مسیریابی کدام است؟",
      "options": [
        "SINK",
        "DV",
        "IS",
        "ECHO"
      ],
      "answer": 0,
      "explanation": "مجموعه مسیرهای بهینه از تمام مسیریاب‌ها به یک مقصد مشخص، درختی بدون حلقه به نام درخت فرورفت (Sink Tree) تشکیل می‌دهد."
    },
    {
      "id": 531,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 27,
      "page": 3,
      "topic": "routing",
      "question": "در الگوریتم مسیریابی حالت پیوند، تأخیر هر مسیریاب تا همسایه‌اش چگونه اندازه‌گیری می‌شود؟",
      "options": [
        "با ارسال بسته HELLO",
        "با فرستادن بسته ECHO",
        "با ایجاد بسته‌های حالت جدید",
        "با استفاده از الگوریتم سیل‌آسا"
      ],
      "answer": 1,
      "explanation": "در الگوریتم Link State (طبق کتاب تننباوم)، هر مسیریاب با ارسال بسته ECHO به همسایه و اندازه‌گیری زمان رفت‌وبرگشت (RTT) و تقسیم آن بر ۲، تأخیر لینک را محاسبه می‌کند."
    },
    {
      "id": 532,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 28,
      "page": 3,
      "topic": "routing",
      "question": "در مسیریابی سلسله‌مراتبی، بهترین تعداد سطوح در زیرشبکه‌ای با N مسیریاب کدام است؟",
      "options": [
        "Log2(N+1)",
        "Log2 N",
        "eLn N",
        "Ln N"
      ],
      "answer": 3,
      "explanation": "بر اساس اثبات کاموک و کلینراک (در کتاب تننباوم)، تعداد بهینه سطوح سلسله‌مراتبی برای زیرشبکه‌ای با N مسیریاب برابر ln N است."
    },
    {
      "id": 533,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 29,
      "page": 3,
      "topic": "network-ip-subnetting",
      "question": "کدام بیت در سرآیند پروتکل IP بیانگر عدم قطعه‌بندی است؟",
      "options": [
        "DF",
        "MF",
        "Fragment offset",
        "Type of service"
      ],
      "answer": 0,
      "explanation": "بیت DF (Don't Fragment) در سرآیند IPv4 هنگامی که برابر ۱ باشد به مسیریاب‌ها دستور می‌دهد بسته را قطعه‌بندی نکنند."
    },
    {
      "id": 534,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 30,
      "page": 3,
      "topic": "network-ip-subnetting",
      "question": "در کدام پروتکل زیر، امکان تنظیم خودکار آدرس IP در شبکه وجود دارد؟",
      "options": [
        "ARP",
        "RARP",
        "DHCP",
        "BOOTP"
      ],
      "answer": 3,
      "explanation": "طبق کلید فایل منبع، BOOTP انتخاب شده است. BOOTP پروتکل قدیمی‌تری برای تخصیص خودکار IP و بوت شبکه‌ای است که بعداً با DHCP تکامل یافت.",
      "note": "هر دو پروتکل BOOTP و DHCP تنظیم خودکار IP را فراهم می‌کنند (DHCP تخصیص پویا و دستی را کامل‌تر پشتیبانی می‌کند)، اما در فایل منبع گزینه ۴ (BOOTP) خط‌کشی شده است."
    },
    {
      "id": 535,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 31,
      "page": 3,
      "topic": "osi-tcpip",
      "question": "کدام گزینه زیر نشان‌دهنده مراحل چرخه طبیعی حیات هر فناوری شبکه است؟",
      "options": [
        "قبل از استاندارد، انتخاب استاندارد، بعد از استاندارد",
        "انتخاب استاندارد، تثبیت استاندارد، بعد از استاندارد",
        "قبل از استاندارد، انتخاب استاندارد، تثبیت استاندارد",
        "قبل از استاندارد، تثبیت استاندارد، بعد از استاندارد"
      ],
      "answer": 2,
      "explanation": "مراحل چرخه طبیعی حیات فناوری‌های شبکه به ترتیب عبارتند از: قبل از استاندارد، انتخاب استاندارد و تثبیت استاندارد."
    },
    {
      "id": 536,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 32,
      "page": 3,
      "topic": "osi-tcpip",
      "question": "کدام یک از گزینه‌های زیر یکی از موارد تقسیم‌بندی شبکه‌ها از نقطه نظر فناوری انتقال است؟",
      "options": [
        "شبکه‌های محلی",
        "شبکه شبکه‌ها",
        "شبکه‌های نظیر به نظیر",
        "شبکه‌های شهری"
      ],
      "answer": 2,
      "explanation": "از دیدگاه فناوری انتقال، شبکه‌ها به دو دسته پخشی (Broadcast) و نقطه‌به‌نقطه (Point-to-Point) تقسیم می‌شوند که شبکه‌های نظیربه‌نظیر از این دسته‌بندی است؛ سایر گزینه‌ها بر اساس مقیاس هستند."
    },
    {
      "id": 537,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 33,
      "page": 4,
      "topic": "osi-tcpip",
      "question": "کدام گزینه در مورد IAB صحیح است؟",
      "options": [
        "شامل دو کمیته IEEE و IRTF است.",
        "IRTF در مورد تکنولوژی‌های گذشته و بهبود آنها فعالیت می‌کند.",
        "اینترنت را کنترل می‌کند.",
        "IRTF مسئول تدوین استانداردهای تکنولوژی اینترنت است."
      ],
      "answer": 2,
      "explanation": "طبق کلید فایل منبع، گزینه ۳ انتخاب شده است؛ هیئت معماری اینترنت (IAB) بر معماری و نهادهای فنی استانداردسازی اینترنت (IETF و IRTF) نظارت دارد.",
      "note": "IETF مسئول تدوین استانداردهای اینترنت است و IRTF بر پژوهش‌های بلندمدت تمرکز دارد؛ گزینه ۱ به اشتباه IEEE را آورده و گزینه ۲/۴ نادرست هستند."
    },
    {
      "id": 538,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 34,
      "page": 4,
      "topic": "osi-tcpip",
      "question": "کدام گزینه نشان‌دهنده سه پارامتر مهم در شبکه‌های محلی است؟",
      "options": [
        "اندازه، فناوری انتقال، هم‌بندی",
        "اندازه، multicasting، معماری",
        "Broadcasting، فناوری انتقال، معماری",
        "نظیر به نظیر، Token Ring، هم‌بندی"
      ],
      "answer": 0,
      "explanation": "طبق کتاب تننباوم، شبکه‌های محلی (LAN) با سه ویژگی کلیدی اندازه (Size)، فناوری انتقال (Transmission Technology) و هم‌بندی یا توپولوژی (Topology) شناخته می‌شوند."
    },
    {
      "id": 539,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 35,
      "page": 4,
      "topic": "physical-datalink",
      "question": "کدام یک از گزینه‌های زیر در مورد شبکه‌های ذخیره – هدایت صحیح است؟",
      "options": [
        "به این شبکه‌ها سوئیچ داده نیز گفته می‌شود.",
        "در این شبکه‌ها اندازه تمامی بسته‌ها باید حتماً یکسان باشد.",
        "در این شبکه‌ها اگر اندازه بسته‌ها کوچک و یکسان باشد به آن‌ها سلول می‌گویند.",
        "در این شبکه‌ها نیازی به دریافت کامل بسته نیست و بسته به محض دریافت به صورت بایت به بایت بر روی خط خروجی قرار می‌گیرد."
      ],
      "answer": 2,
      "explanation": "در شبکه‌های Store-and-Forward، بسته ابتدا به‌طور کامل دریافت و بررسی شده و سپس ارسال می‌شود؛ اگر بسته‌ها کوچک و هم‌اندازه باشند (مانند ATM) به آن‌ها سلول (Cell) می‌گویند."
    },
    {
      "id": 540,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 36,
      "page": 4,
      "topic": "osi-tcpip",
      "question": "کدام یک از گزینه‌های زیر در مورد طراحی لایه‌ای شبکه‌های کامپیوتری صحیح است؟",
      "options": [
        "وظیفه هر لایه در طراحی لایه‌ای ارائه سرویس به لایه‌های پایین‌تر است.",
        "طراحی لایه‌ای باعث افزایش پیچیدگی در طراحی خواهد شد.",
        "در طراحی لایه‌ای ارتباط بین لایه‌های همتا به طور مستقیم برقرار می‌شود.",
        "در طراحی لایه‌ای هر لایه یک ماشین مجازی است که سرویس‌های خاصی را در اختیار لایه‌های بالاتر می‌گذارد."
      ],
      "answer": 3,
      "explanation": "در معماری لایه‌ای، هر لایه به‌عنوان یک ماشین مجازی عمل کرده و سرویس‌های مشخصی را به لایه بالاتر ارائه می‌دهد و جزئیات پیاده‌سازی را از آن پنهان می‌کند."
    },
    {
      "id": 541,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 37,
      "page": 4,
      "topic": "transport-layer",
      "question": "کدام گزینه در رابطه با سیستم‌های اتصال‌گرا صحیح است؟",
      "options": [
        "تمام خدمات اتصال‌گرا در شبکه‌های کامپیوتری لزوماً قابل اطمینان هستند.",
        "در خدمات اتصال‌گرا از دست‌تکانی استفاده می‌شود.",
        "UDP نمونه‌ای از خدمات اتصال‌گرا است.",
        "سرویس اتصال‌گرا در کاربردهایی که نیازمند سرعت هستند مفید می‌باشد."
      ],
      "answer": 1,
      "explanation": "در خدمات اتصال‌گرا (مانند TCP) پیش از تبادل داده، از فرایند دست‌تکانی (Handshaking) برای برقراری و توافق بر سر پارامترهای اتصال استفاده می‌شود."
    },
    {
      "id": 542,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 38,
      "page": 5,
      "topic": "osi-tcpip",
      "question": "کدام گزینه در مورد لایه جلسه در مدل OSI صحیح است؟",
      "options": [
        "کنترل گفتگو، مدیریت نشانه و همگام‌سازی از وظایف لایه جلسه است.",
        "مدیریت ساختمان داده‌های انتزاعی از وظایف لایه جلسه است.",
        "لایه جلسه به قواعد و معنای اطلاعات فرستاده شده مربوط می‌شود.",
        "لایه جلسه چهارمین لایه از مدل OSI است."
      ],
      "answer": 0,
      "explanation": "لایه جلسه (لایه پنجم مدل OSI) وظایف کنترل گفتگو (Dialog Control)، مدیریت نشانه (Token Management) و همگام‌سازی (Synchronization) را برعهده دارد."
    },
    {
      "id": 543,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 39,
      "page": 5,
      "topic": "physical-datalink",
      "question": "در یک کانال با پهنای باند 200 Hz و نسبت سیگنال به اختلال گرمایی 20 dB حداکثر سرعت داده‌ها کدام است؟",
      "options": [
        "20000 بیت در ثانیه",
        "3000 بیت در ثانیه",
        "10000 بیت در ثانیه",
        "40000 بیت در ثانیه"
      ],
      "answer": 1,
      "explanation": "طبق کلید فایل منبع، گزینه ۲ (۳۰۰۰ بیت در ثانیه) خط‌کشی شده است.",
      "note": "با فرمول شانون برای H=200 Hz و SNR=20 dB (S/N=100)، ظرفیت برابر 200×log₂(101) ≈ 1332 bps است؛ احتمالاً در صورت سوال مقدار پهنای باند یا SNR اشتباه تایپی دارد."
    },
    {
      "id": 544,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 40,
      "page": 5,
      "topic": "physical-datalink",
      "question": "کدام گزینه زیر مؤلفه‌های اصلی سیستم انتقال نور در فیبرهای نوری را نشان می‌دهد؟",
      "options": [
        "منبع نور، رسانه انتقال، شکست نور",
        "منبع نور، رسانه انتقال، آشکارساز",
        "منبع نور، آشکارساز، شکست نور",
        "رسانه انتقال، شکست نور، آشکارساز"
      ],
      "answer": 1,
      "explanation": "یک سیستم انتقال نوری از سه جزء اصلی منبع نور (LED یا لیزر)، رسانه انتقال (فیبر نوری فوق باریک) و آشکارساز (فوتودیود) تشکیل شده است."
    },
    {
      "id": 545,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 41,
      "page": 5,
      "topic": "physical-datalink",
      "question": "روش مدولاسیون QAM-64 در هر نشانه چند بیت را انتقال می‌دهد؟",
      "options": [
        "2",
        "6",
        "8",
        "16"
      ],
      "answer": 1,
      "explanation": "تعداد بیت‌ها در هر نشانه برابر log₂(64) = 6 بیت است."
    },
    {
      "id": 546,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 42,
      "page": 5,
      "topic": "physical-datalink",
      "question": "کدام گزینه زیر در مورد ADSL صحیح است؟",
      "options": [
        "در ADSL پهنای باند به 256 کانال مستقل تقسیم خواهد شد.",
        "در ADSL کانال 0 تا 5 به عنوان POTS در نظر گرفته می‌شوند.",
        "در ADSL، ۶ کانال به صورت خالی در نظر گرفته می‌شوند.",
        "در ADSL، داده و صدا از یک کانال عبور داده می‌شوند."
      ],
      "answer": 0,
      "explanation": "در استاندارد ADSL مبتنی بر DMT، طیف فرکانسی ۱.۱ مگاهرتز به ۲۵۶ کانال مستقل هر یک به عرض ۴.۳۱۲۵ کیلوهرتز تقسیم می‌شود (کانال ۰ برای POTS و کانال‌های ۱ تا ۵ خالی هستند).",
      "note": "در متن سوال گزینه ۲ «کانا» (کانال) تایپ شده و گزینه ۳ «در ،۶ ADSL کانال» دچار جابه‌جایی نگارشی است."
    },
    {
      "id": 547,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 43,
      "page": 5,
      "topic": "physical-datalink",
      "question": "کدام گزینه در مورد روش‌های تسهیم‌سازی صحیح است؟",
      "options": [
        "FDM تنها می‌تواند برای داده‌های دیجیتال به کار رود.",
        "در FDM کاربران به صورت نوبتی و برای مدت‌های کوتاهی کل پهنای باند را در اختیار می‌گیرند.",
        "در TDM طیف فرکانسی به باندهای فرکانسی تقسیم می‌شود.",
        "TDM با الکترونیک دیجیتالی کنترل می‌شود."
      ],
      "answer": 3,
      "explanation": "تسهیم‌سازی تقسیم زمانی (TDM) با مدارهای الکترونیک دیجیتال کنترل می‌شود؛ در حالی که FDM برای سیگنال‌های آنالوگ است و طیف را به باندهای فرکانسی تقسیم می‌کند.",
      "note": "در متن اصلی گزینه ۴ «یا» به جای «با» تایپ شده است."
    },
    {
      "id": 548,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 44,
      "page": 5,
      "topic": "physical-datalink",
      "question": "کدام گزینه زیر بیانگر تسهیم‌سازی تقسیم طول موج است؟",
      "options": [
        "FDM",
        "TDM",
        "WDM",
        "LDM"
      ],
      "answer": 2,
      "explanation": "WDM مخفف Wavelength Division Multiplexing یا تسهیم‌سازی تقسیم طول موج است که در فیبرهای نوری کاربرد دارد."
    },
    {
      "id": 549,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 45,
      "page": 6,
      "topic": "physical-datalink",
      "question": "در کدام گزینه پس از برقراری تماس، مسیری بین دو انتها به وجود می‌آید و تا پایان تماس مسیر وجود خواهد داشت؟",
      "options": [
        "راه‌گزینی پیام",
        "راه‌گزینی بسته‌ای",
        "راه‌گزینی مداری",
        "راه‌گزینی سلولی"
      ],
      "answer": 2,
      "explanation": "در راه‌گزینی مداری (Circuit Switching) مانند شبکه تلفن، پیش از ارسال داده مسیر ثابتی ایجاد شده و تا پایان تماس در اختیار دو طرف باقی می‌ماند."
    },
    {
      "id": 550,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 46,
      "page": 6,
      "topic": "physical-datalink",
      "question": "کدام گزینه صحیح است؟",
      "options": [
        "در راه‌گزینی مداری زمان ازدحام احتمالی در لحظه شروع و در راه‌گزینی بسته‌ای در هر بسته است.",
        "پهنای باند در راه‌گزینی مداری متغیر و در راه‌گزینی بسته‌ای ثابت است.",
        "شفافیت در راه‌گزینی بسته‌ای وجود دارد اما در راه‌گزینی مداری وجود ندارد.",
        "در راه‌گزینی بسته‌ای خرابی سوئیچ فاجعه‌بار است اما در راه‌گزینی مداری تأثیری ندارد."
      ],
      "answer": 0,
      "explanation": "در راه‌گزینی مداری، ازدحام تنها هنگام برقراری تماس رخ می‌دهد و پس از آن پهنای باند ثابت است؛ در راه‌گزینی بسته‌ای، هر بسته به‌صورت مستقل ممکن است با ازدحام مواجه شود."
    },
    {
      "id": 551,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 47,
      "page": 6,
      "topic": "wireless-network",
      "question": "کدام گزینه زیر تکامل‌یافته‌ترین نسل از تلفن‌های همراه است؟",
      "options": [
        "صدای آنالوگ",
        "صدای دیجیتالی",
        "صدای آنالوگ و دیجیتال",
        "صدای دیجیتال و داده"
      ],
      "answer": 3,
      "explanation": "در طبقه‌بندی تننباوم، نسل اول صدای آنالوگ، نسل دوم صدای دیجیتال و نسل سوم و بعدتر انتقال صدای دیجیتال و داده (Digital Voice and Data) است."
    },
    {
      "id": 552,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 48,
      "page": 6,
      "topic": "physical-datalink",
      "question": "کدام گزینه زیر از وظایف لایه پیوند داده محسوب می‌شود؟",
      "options": [
        "برخورد با خطاهای انتقال، کنترل ازدحام",
        "رابط مناسب لایه کاربرد، کنترل جریان",
        "کنترل جریان داده، برخورد با خطاهای انتقال",
        "کنترل ازدحام، رابط مناسب لایه شبکه"
      ],
      "answer": 2,
      "explanation": "سه وظیفه اصلی لایه پیوند داده عبارتند از: ارائه رابط مناسب به لایه شبکه، برخورد با خطاهای انتقال و کنترل جریان داده."
    },
    {
      "id": 553,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 49,
      "page": 6,
      "topic": "physical-datalink",
      "question": "کدام یک از روش‌های قاب‌بندی در شبکه‌های کامپیوتری فقط از کاراکترهای 8 بیتی استفاده می‌کند؟",
      "options": [
        "شمارش کاراکترها",
        "نشانگرهای ابتدایی و انتهایی با درج بیت",
        "بایت‌های نشانگر با درج بایت",
        "خطی از رمزگذاری لایه فیزیکی"
      ],
      "answer": 2,
      "explanation": "روش بایت‌های نشانگر با درج بایت (Byte Stuffing) وابسته به کاراکترهای ۸ بیتی است و از این رو با طرح‌های کدگذاری با طول‌های غیر ۸ بیتی ناسازگار است."
    },
    {
      "id": 554,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 50,
      "page": 6,
      "topic": "physical-datalink",
      "question": "در روش قاب‌بندی نشانگرهای ابتدایی و انتهایی با درج بیت اگر داده کاربر به صورت 01101111111111011110 باشد، پس از درج بیتی (bit stuffing) داده به چه صورتی در می‌آید؟",
      "options": [
        "0110111110111110011110",
        "011011111011111011110",
        "011011111111110011110",
        "0110111101111011011110"
      ],
      "answer": 0,
      "explanation": "در درج بیتی، پس از هر ۵ بیت «۱» متوالی یک بیت «۰» درج می‌شود. در رشته ورودی ۱۰ بیت «۱» متوالی وجود دارد که به 111110111110 تبدیل شده و همراه با صفر بعدی رشته 0110111110111110011110 را می‌سازد.",
      "note": "در متن اصلی PDF عبارت «but stuffing» به جای «bit stuffing» تایپ شده است."
    },
    {
      "id": 555,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 51,
      "page": 6,
      "topic": "physical-datalink",
      "question": "اگر کدهای 01100111 و 01110011 دو کلمه کد باشند، به ترتیب از راست به چپ فاصله همینگ بین این دو کلمه کد، تعداد بیت‌های تشخیص خطا و تعداد بیت‌های تصحیح خطا کدام است؟",
      "options": [
        "۲، ۱، ۰",
        "۲، ۲، ۱",
        "۱، ۰، ۱",
        "۱، ۱، ۱"
      ],
      "answer": 0,
      "explanation": "این دو کلمه کد در ۲ موقعیت بیتی (مکان‌های ۴ و ۶ از چپ) متفاوتند، پس فاصله همینگ d = 2 است. بنابراین تعداد بیت‌های قابل تشخیص d - 1 = 1 و تعداد بیت‌های قابل تصحیح ⌊(d - 1)/2⌋ = 0 است (به ترتیب از راست به چپ: ۲، ۱، ۰).",
      "note": "در متن اصلی «تعداد بیت‌های صحیح خطا» به جای «تعداد بیت‌های تصحیح خطا» تایپ شده است."
    },
    {
      "id": 556,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 52,
      "page": 6,
      "topic": "physical-datalink",
      "question": "کارایی کانال در روش آلوهای برهه‌ای در بهترین وضعیت کدام گزینه است؟",
      "options": [
        "57 درصد",
        "37 درصد",
        "18 درصد",
        "40 درصد"
      ],
      "answer": 1,
      "explanation": "حداکثر توان عملیاتی (کارایی) آلوهای برهه‌ای (Slotted ALOHA) در G = 1 برابر 1/e ≈ 0.368 یا حدود ۳۷ درصد است (آلوهای محض برابر 1/(2e) ≈ 18%)."
    },
    {
      "id": 557,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 53,
      "page": 7,
      "topic": "physical-datalink",
      "question": "کدام یک از الگوریتم‌های تخصیص کانال در قراردادهای دستیابی چندگانه از توان عملیاتی بیشتری برخوردار است؟",
      "options": [
        "آلوهای محض",
        "آلوهای برهه‌ای",
        "CSMA ناپایدار",
        "CSMA پایدار 0.01"
      ],
      "answer": 3,
      "explanation": "در میان گزینه‌های داده‌شده، 0.01-persistent CSMA به دلیل کاهش شدید برخوردها در ترافیک بالا نسبت به ALOHA و حتی CSMA ناپایدار توان عملیاتی بیشتری دارد."
    },
    {
      "id": 558,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 54,
      "page": 7,
      "topic": "physical-datalink",
      "question": "کدام یک از گزینه‌های زیر از قراردادهای بدون برخورد به منظور تخصیص کانال محسوب می‌شود؟",
      "options": [
        "MACA",
        "CSMA",
        "آلوها",
        "بیت نگاشت"
      ],
      "answer": 3,
      "explanation": "پروتکل بیت نگاشت (Bitmap) یک پروتکل تخصیص کانال بدون برخورد (Collision-Free) است که از طریق مرحله رزرو نوبت ارسال را مشخص می‌کند."
    },
    {
      "id": 559,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 55,
      "page": 7,
      "topic": "routing",
      "question": "کدام یک از الگوریتم‌های مسیریابی زیر تمام مسیرهای ممکن را همزمان به طور موازی در بر می‌گیرد و کمترین میزان تأخیر ممکن را دارد؟",
      "options": [
        "سیل‌آسا",
        "دایجسترا",
        "بردار فاصله",
        "حالت پیوند"
      ],
      "answer": 0,
      "explanation": "در مسیریابی سیل‌آسا (Flooding) هر بسته از تمام خطوط خروجی (به‌جز خط ورودی) ارسال می‌شود؛ در نتیجه کوتاه‌ترین مسیر با کمترین تأخیر همواره انتخاب می‌شود."
    },
    {
      "id": 560,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 56,
      "page": 7,
      "topic": "network-ip-subnetting",
      "question": "کدام گزینه زیر صحیح است؟",
      "options": [
        "در زیرشبکه مدار مجازی نیازی به تنظیم مدار نیست.",
        "در زیرشبکه داده‌گرام تمام بسته‌ها از یک مسیر عبور می‌کنند.",
        "در زیرشبکه داده‌گرام خرابی مسیریاب‌ها بی‌تأثیر است.",
        "در زیرشبکه مدار مجازی هر بسته آدرس دقیق مبدأ و مقصد را دارد."
      ],
      "answer": 2,
      "explanation": "در شبکه‌های داده‌گرام (Datagram)، هر بسته مستقل مسیریابی می‌شود؛ بنابراین در صورت خرابی یک مسیریاب، بسته‌های بعدی از مسیرهای جایگزین هدایت شده و شبکه مقاوم‌تر است."
    },
    {
      "id": 561,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 57,
      "page": 7,
      "topic": "routing",
      "question": "در الگوریتم مسیریابی حالت پیوند (LS) از کدام روش برای محاسبه مسیرهای جدید استفاده می‌شود؟",
      "options": [
        "سلسله مراتبی",
        "دایجسترا",
        "سطل سوراخ‌دار",
        "سیل‌آسا"
      ],
      "answer": 1,
      "explanation": "در الگوریتم Link State پس از گردآوری توپولوژی شبکه توسط سیل‌آسای LSPها، هر مسیریاب با اجرای الگوریتم دایجسترا کوتاه‌ترین مسیرها را محاسبه می‌کند."
    },
    {
      "id": 562,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 58,
      "page": 7,
      "topic": "routing",
      "question": "کدام گزینه زیر از برتری‌های الگوریتم سطل نشانه نسبت به سطل سوراخ‌دار محسوب می‌شود؟",
      "options": [
        "الگوریتم سطل نشانه نسبت به سطل سوراخ‌دار دارای الگوی خروجی ثابتی است.",
        "الگوریتم سطل نشانه نسبت به سطل سوراخ‌دار از انعطاف‌پذیری بالاتری در برابر ترافیک برخوردار است.",
        "در الگوریتم سطل نشانه بار ترافیک ورودی و خروجی یکسان است و این مزیت آن به حساب می‌آید.",
        "در الگوریتم سطل نشانه به دلیل استفاده از نشانه‌ها و تولید آن‌ها در هر ۱ ثانیه یک بار از الگوریتم سطل سوراخ‌دار بهتر عمل می‌کند."
      ],
      "answer": 1,
      "explanation": "الگوریتم سطل نشانه (Token Bucket) با ذخیره توکن‌ها در دوره‌های کم‌ترافیک اجازه می‌دهد ترافیک انفجاری (Bursty) با سرعت بالاتر عبور کند، لذا از انعطاف‌پذیری بیشتری برخوردار است.",
      "note": "در متن اصلی گزینه ۲ «سطح سوراخ دار» به جای «سطل سوراخ دار» تایپ شده است."
    },
    {
      "id": 563,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 59,
      "page": 8,
      "topic": "network-ip-subnetting",
      "question": "کدام فیلد از سرآیند پروتکل IP بیانگر عدم قطعه‌بندی است و به مسیریاب‌ها دستور می‌دهد که داده‌نگاشت را قطعه‌بندی نکنند؟",
      "options": [
        "DF",
        "MF",
        "Time to live",
        "Type of service"
      ],
      "answer": 0,
      "explanation": "بیت DF (Don't Fragment) در سرآیند IP به مسیریاب‌ها اعلام می‌کند که در صورت بزرگ بودن بسته نسبت به MTU، آن را قطعه‌بندی نکنند."
    },
    {
      "id": 564,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 60,
      "page": 8,
      "topic": "routing",
      "question": "در اینترنت به منظور دستیابی بین سیستم‌های خودمختار (AS) از کدام پروتکل استفاده می‌شود؟",
      "options": [
        "BGP",
        "OSPF",
        "ICMP",
        "DHCP"
      ],
      "answer": 0,
      "explanation": "پروتکل BGP (Border Gateway Protocol) پروتکل استاندارد مسیریابی بیرونی (EGP) برای تبادل مسیر میان سیستم‌های خودمختار (AS) در اینترنت است."
    },
    {
      "id": 565,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 61,
      "page": 8,
      "topic": "osi-tcpip",
      "question": "کدامیک از گزینه‌های زیر جزء اصول کوین کلی برای عصر اقتصادی نمی‌باشد؟",
      "options": [
        "بازده نزولی",
        "فراوانی، نه کمیابی",
        "فناوری اطلاعات",
        "رایگان‌سازی"
      ],
      "answer": 0,
      "explanation": "در نظام اقتصادی جدید کوین کلی قانون «بازده افزایشی» مطرح است نه «بازده نزولی»؛ بنابراین گزینه ۱ جزو اصول او نیست.",
      "note": "در متن اصلی گزینه ۱ به صورت «یازده نزولی» (اشتباه تایپی «بازده نزولی») درج شده است."
    },
    {
      "id": 566,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 62,
      "page": 8,
      "topic": "osi-tcpip",
      "question": "عبارت «چرا شبکه به سخاوت پاداش می‌دهد» به کدامیک از اصول کوین کلی برای عصر اقتصادی جدید اشاره دارد؟",
      "options": [
        "تغذیه ابتدا وب",
        "رایگان‌سازی",
        "پیوستن به جمع",
        "فناوری اطلاعات"
      ],
      "answer": 1,
      "explanation": "این عبارت توصیف اصل «رایگان‌سازی» (Follow the Free) در کتاب قوانین نظام اقتصادی جدید کوین کلی است."
    },
    {
      "id": 567,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 63,
      "page": 8,
      "topic": "osi-tcpip",
      "question": "کدامیک از گزینه‌های زیر از مراحل چرخه طبیعی حیات شبکه نمی‌باشد؟",
      "options": [
        "قبل از استاندارد",
        "انتخاب استاندارد",
        "وفاداری به استاندارد",
        "تثبیت استاندارد"
      ],
      "answer": 2,
      "explanation": "چرخه طبیعی حیات استانداردهای شبکه شامل سه مرحله قبل از استاندارد، انتخاب استاندارد و تثبیت استاندارد است؛ «وفاداری به استاندارد» جزو این مراحل نیست."
    },
    {
      "id": 568,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 64,
      "page": 8,
      "topic": "osi-tcpip",
      "question": "کدامیک از گزینه‌های زیر درباره اصل «واگذاری در اوج» از قوانین نظام اقتصادی جدید کوین کلی نادرست می‌باشد؟",
      "options": [
        "واگذاری در اوج، یا به دنبال اوج تکامل بودن منافاتی ندارد، بلکه عملی علیه کوته‌نظری است.",
        "هرچه شرکت بهتر باشد، تصمیم واگذاری موفقیت برایش دشوارتر است.",
        "برای بیشینه کردن نوآوری، حاشیه‌ها را کمینه کنید.",
        "تا در از میان برداشتن موقعیت‌های امن تبحر نیابید نوآور نمی‌شوید."
      ],
      "answer": 2,
      "explanation": "طبق اصل «واگذاری در اوج» کوین کلی، برای بیشینه کردن نوآوری باید حاشیه‌ها را بیشینه (نه کمینه) کرد؛ لذا گزینه ۳ نادرست است.",
      "note": "در متن اصلی گزینه ۳ «پیشینه» به جای «بیشینه» و در گزینه ۴ «تبحر نیایید» به جای «تبحر نیابید» تایپ شده است."
    },
    {
      "id": 569,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 65,
      "page": 8,
      "topic": "osi-tcpip",
      "question": "عبارت «آماده خدمات‌رسانی به جمعیتی ناگهانی باشید. فضای الکترونیکی با جمعیت تماشاچی انبوه و پراکنده سروکار دارد: ناگهان ظاهر می‌شوند و ناگهان می‌روند» در توصیف کدام اصل از اصول کوین کلی در عصر اقتصادی جدید بیان شده است؟",
      "options": [
        "تغذیه ابتدا وب",
        "از مکان به سوی فضا",
        "هماهنگی؟ خیر، سیلان پی در پی",
        "فناوری ارتباطات"
      ],
      "answer": 2,
      "explanation": "این عبارت در توصیف اصل «هماهنگی؟ خیر، سیلان پی در پی» (No Harmony, All Flux) در اقتصاد شبکه‌ای کوین کلی آمده است."
    },
    {
      "id": 570,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 66,
      "page": 8,
      "topic": "osi-tcpip",
      "question": "کدامیک از گزینه‌های زیر درباره اصل «فرصت‌ها قبل از کارایی» از قوانین نظام اقتصادی جدید کوین کلی نادرست می‌باشد؟",
      "options": [
        "از هر فرصتی که استفاده شود آن فرصت، حداقل دو فرصت جدید می‌آفریند.",
        "مشکلات را حل نکنید، در تعقیب فرصت‌ها باشید.",
        "به جای بهینه‌سازی وضع موجود، با خلق فرصت‌های بیشتر، دستاوردهای بیشتری به دست آورید.",
        "در نظام اقتصادی جدید، اهمیت دادن به بهره‌وری مناسب‌ترین کار است و باید صورت گیرد."
      ],
      "answer": 3,
      "explanation": "در اصل «فرصت‌ها قبل از کارایی»، تأکید بر کشف و خلق فرصت‌های جدید است نه تمرکز صرف بر بهینه‌سازی و بهره‌وری وضع موجود؛ لذا گزینه ۴ نادرست است."
    },
    {
      "id": 571,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 67,
      "page": 9,
      "topic": "osi-tcpip",
      "question": "JTC از ادغام کدام سازمان‌ها تشکیل یافت؟",
      "options": [
        "IEC+ISO",
        "IEC+IAB",
        "IAB+ISO",
        "IAB+IEC"
      ],
      "answer": 0,
      "explanation": "کمیته فنی مشترک JTC 1 حاصل ادغام فعالیت‌های استانداردسازی فناوری اطلاعات دو سازمان ISO و IEC است."
    },
    {
      "id": 572,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 68,
      "page": 9,
      "topic": "osi-tcpip",
      "question": "دسته‌بندی شبکه‌ها از نظر بعد مسافت و وسعت از کوچک‌ترین به بزرگ‌ترین (از راست به چپ) عبارتند از:",
      "options": [
        "Internet - MAN - WAN - LAN",
        "Internet - WAN - MAN - LAN",
        "LAN - MAN - WAN - Internet",
        "LAN - WAN - MAN - Internet"
      ],
      "answer": 1,
      "explanation": "از راست به چپ (کوچک‌ترین به بزرگ‌ترین): شبکه محلی (LAN)، شبکه شهری (MAN)، شبکه گسترده (WAN) و در نهایت اینترنت (Internet)."
    },
    {
      "id": 573,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 69,
      "page": 9,
      "topic": "transport-layer",
      "question": "کدامیک از گزینه‌های زیر صحیح می‌باشد؟",
      "options": [
        "در اینترنت پروتکل‌های TCP و UDP جزء خدمات اتصال‌گرا می‌باشند.",
        "در اینترنت پروتکل‌های TCP و UDP جزء خدمات بدون اتصال می‌باشند.",
        "در اینترنت پروتکل TCP جزء خدمات اتصال‌گرا و UDP جزء خدمات بدون اتصال می‌باشند.",
        "در اینترنت پروتکل UDP جزء خدمات اتصال‌گرا و TCP جزء خدمات بدون اتصال می‌باشند."
      ],
      "answer": 2,
      "explanation": "TCP پروتکل اتصال‌گرا و قابل‌اطمینان و UDP پروتکل بدون اتصال و غیرقابل‌اطمینان در لایه انتقال مدل TCP/IP است."
    },
    {
      "id": 574,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 70,
      "page": 9,
      "topic": "osi-tcpip",
      "question": "این لایه ششمین لایه در مدل مرجع OSI است و به قواعد و معنای اطلاعات فرستاده شده مربوط می‌شود؟",
      "options": [
        "لایه کاربرد",
        "لایه نمایش",
        "لایه انتقال",
        "لایه پیوند داده‌ها"
      ],
      "answer": 1,
      "explanation": "لایه نمایش (Presentation Layer) لایه ششم مدل OSI است و به نحو (Syntax) و معنا (Semantics)ی داده‌های تبادل‌شده، رمزنگاری و فشرده‌سازی می‌پردازد."
    },
    {
      "id": 575,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 71,
      "page": 9,
      "topic": "osi-tcpip",
      "question": "کدام گزینه صحیح می‌باشد؟",
      "options": [
        "در مدل TCP/IP مفاهیم خدمات، رابط و قرارداد به طور واضح قابل تفکیک است.",
        "مدل TCP/IP مدلی عمومی است و برای تشریح هر پشته‌ای از قراردادها مفید است.",
        "در مدل TCP/IP تمایزی بین لایه‌های فیزیکی و پیوند داده‌ها نیست.",
        "مدل TCP/IP عملاً وجود دارد ولی قراردادهای آن به طور گسترده استفاده نمی‌شود."
      ],
      "answer": 2,
      "explanation": "یکی از انتقادات مدل TCP/IP این است که بین لایه‌های فیزیکی و پیوند داده تمایز قائل نشده و هر دو را تحت لایه میزبان به شبکه (Host-to-Network) قرار می‌دهد."
    },
    {
      "id": 576,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 72,
      "page": 9,
      "topic": "physical-datalink",
      "question": "حداکثر سرعت ارسال داده‌ها در یک کانال بی‌اختلال با فرکانس 3 KHz به کمک قضیه نایکویست (2H log₂V) چند bps است؟",
      "options": [
        "600",
        "3000",
        "600",
        "300"
      ],
      "answer": 0,
      "explanation": "طبق کلید فایل منبع، گزینه ۱ خط‌کشی شده است.",
      "note": "ایراد سوال: تعداد سطوح سیگنال (V) در صورت سوال ذکر نشده، گزینه‌های ۱ و ۳ هر دو برابر «۶۰۰» هستند و برای H = 3 kHz مقدار 2H = 6000 است (احتمالاً ۶۰۰۰ به اشتباه ۶۰۰ تایپ شده)."
    },
    {
      "id": 577,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 73,
      "page": 10,
      "topic": "physical-datalink",
      "question": "این دستگاه ابزاری جهت اتصال همه رایانه‌های یک شبکه ستاره‌ای است؟",
      "options": [
        "کابل جفت تابیده",
        "کابل کواکسیال",
        "آداپتورهای رابط شبکه",
        "هاب‌های شبکه"
      ],
      "answer": 3,
      "explanation": "در توپولوژی ستاره‌ای، همه رایانه‌ها به یک نقطه مرکزی مانند هاب (Hub) یا سوئیچ شبکه متصل می‌شوند."
    },
    {
      "id": 578,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 74,
      "page": 10,
      "topic": "wireless-network",
      "question": "کدام گروه از ماهواره‌ها در زیر کمربند وان آلن تحتانی قرار می‌گیرند؟",
      "options": [
        "GPS",
        "GEM",
        "MEO",
        "LEO"
      ],
      "answer": 3,
      "explanation": "ماهواره‌های مدار پایین زمین (LEO - Low Earth Orbit) در ارتفاعی زیر کمربند تابشی وان آلن تحتانی قرار دارند."
    },
    {
      "id": 579,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 75,
      "page": 10,
      "topic": "physical-datalink",
      "question": "کدامیک از گزینه‌های زیر از بخش‌های اصلی سیستم تلفن نمی‌باشد؟",
      "options": [
        "دفاتر راه‌گزینی",
        "حلقه‌های عمومی",
        "حلقه‌های محلی",
        "شاه‌سیم‌ها"
      ],
      "answer": 1,
      "explanation": "سه بخش اصلی شبکه تلفن شامل حلقه‌های محلی (Local Loops)، شاه‌سیم‌ها (Trunks) و دفاتر راه‌گزینی (Switching Offices) است؛ «حلقه‌های عمومی» وجود ندارد.",
      "note": "در متن اصلی «بخشهاص» (بخش‌های) تایپ شده است."
    },
    {
      "id": 580,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 76,
      "page": 10,
      "topic": "physical-datalink",
      "question": "کدامیک از گزینه‌های زیر در مورد خطوط اجاره‌ای صحیح‌تر می‌باشد؟",
      "options": [
        "خطوط اجاره‌ای آنالوگ هستند.",
        "خطوط اجاره‌ای دیجیتال هستند.",
        "یک خط اجاره‌ای یک اتصال ناپایدار بین دو مکان است که مقدار مشخصی از پهنای باند را در زمان اتصال از قبل معین می‌کند.",
        "برای نصب یک خط اجاره‌ای، باید با خدمات‌رسان تلفن قراردادی برای پیوند بین دو مکان مخصوص و با پهنای باند ویژه برقرار کرد."
      ],
      "answer": 2,
      "explanation": "طبق کلید فایل منبع، گزینه ۳ خط‌کشی شده است.",
      "note": "دقت مفهومی: خط اجاره‌ای (Leased Line) در واقع یک اتصال «پایدار/دائمی» بین دو مکان با پهنای باند از پیش تعیین‌شده است و گزینه ۴ نیز از نظر فنی توصیف درستی از تهیه خط اجاره‌ای ارائه می‌دهد."
    },
    {
      "id": 581,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 77,
      "page": 10,
      "topic": "physical-datalink",
      "question": "کدامیک از گزینه‌های زیر از اهداف طراحی SONET نمی‌باشد؟",
      "options": [
        "روشی برای عدم همکاری حامل‌های مختلف را فراهم می‌کند.",
        "فراهم کردن وسایلی برای سازگاری سیستم‌های دیجیتالی مبتنی بر کانال PCM 64kbps که به روش‌های مختلف و ناسازگار به هم وصل شده‌اند.",
        "ارائه روشی برای تسهیم‌سازی چند کانال دیجیتالی به یکدیگر.",
        "اعمال مدیریت و نگهداری OAM را پشتیبانی کند."
      ],
      "answer": 0,
      "explanation": "هدف اصلی SONET ایجاد استاندارد مشترک برای «همکاری و سازگاری» (نه عدم همکاری) حامل‌های مختلف مخابراتی و پشتیبانی از تسهیم‌سازی و OAM است."
    },
    {
      "id": 582,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 78,
      "page": 10,
      "topic": "physical-datalink",
      "question": "کدامیک از گزینه‌های زیر جزء اعمال ویژه لایه پیوند داده‌ها نمی‌باشد؟",
      "options": [
        "تهیه رابط خدمات مناسب برای لایه شبکه",
        "انتقال یک سری بیت خام از یک ماشین به ماشین دیگر",
        "چگونگی برخورد با خطاهای انتقال",
        "کنترل جریان داده به نحوی که فرستنده سریع گرفتار گیرنده کند نشود"
      ],
      "answer": 1,
      "explanation": "انتقال جریان بیت‌های خام روی رسانه فیزیکی وظیفه «لایه فیزیکی» است، نه لایه پیوند داده."
    },
    {
      "id": 583,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 79,
      "page": 10,
      "topic": "transport-layer",
      "question": "در خدمات اتصال‌گرا انتقال دارای چند فاز می‌باشد؟",
      "options": [
        "4 فاز",
        "3 فاز",
        "2 فاز",
        "1 فاز"
      ],
      "answer": 1,
      "explanation": "یک اتصال در خدمات اتصال‌گرا دارای سه فاز است: برقراری اتصال، انتقال داده و خاتمه (آزادسازی) اتصال."
    },
    {
      "id": 584,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 80,
      "page": 11,
      "topic": "physical-datalink",
      "question": "کدامیک از گزینه‌های زیر از روش‌های اصلی کنترل جریان در لایه پیوند داده‌ها می‌باشد؟",
      "options": [
        "کنترل جریان بر مبنای بازخورد – کنترل جریان بدون بازخورد",
        "کنترل جریان بر مبنای بازخورد – کنترل جریان بر مبنای کشف و تصحیح خطا",
        "کنترل جریان بر مبنای کشف و تصحیح خطا – کنترل جریان بر مبنای میزبان",
        "کنترل جریان بر مبنای بازخورد – کنترل جریان بر مبنای میزبان"
      ],
      "answer": 0,
      "explanation": "دو رویکرد اصلی کنترل جریان در لایه پیوند داده (طبق کتاب تننباوم) کنترل جریان مبتنی بر بازخورد (Feedback-based) و مبتنی بر نرخ/بدون بازخورد (Rate-based) هستند."
    },
    {
      "id": 585,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 81,
      "page": 11,
      "topic": "physical-datalink",
      "question": "کدام گزینه در مورد تخصیص کانال به شکل ایستا در شبکه‌های محلی و گسترده صحیح نمی‌باشد؟",
      "options": [
        "اگر تعداد کاربران ثابت و کم باشد و هر کدام بار ترافیکی ثابتی را ایجاد کنند، سازوکار تخصیص تسهیم‌سازی فرکانسی مؤثر نمی‌باشد.",
        "اگر تعداد فرستنده‌ها زیاد و تغییرات آن‌ها نوسان‌دار و دامنه‌دار باشد یا ترافیک زیاد ایجاد کنند، FDM مشکلات عدیده‌ای را ایجاد خواهد کرد.",
        "با استفاده از تسهیم فرکانسی FDM هر کاربر یک باند فرکانسی مخصوص به خود دارد.",
        "با استفاده از تسهیم فرکانسی FDM بین کاربران برخوردی صورت نمی‌گیرد."
      ],
      "answer": 0,
      "explanation": "زمانی که تعداد کاربران ثابت و کم و بار ترافیکی هر کدام ثابت باشد، تسهیم‌سازی فرکانسی (FDM) بسیار کارآمد و مؤثر است؛ لذا ادعای عدم مؤثر بودن آن نادرست است."
    },
    {
      "id": 586,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 82,
      "page": 11,
      "topic": "physical-datalink",
      "question": "کدامیک از گزینه‌های زیر جزء قراردادهای بدون برخورد برای تخصیص کانال با دستیابی چندگانه می‌باشد؟",
      "options": [
        "آلوهای محض",
        "آلوهای برهه‌ای",
        "بیت نگاشت",
        "CSMA/CD"
      ],
      "answer": 2,
      "explanation": "پروتکل بیت نگاشت (Bit-Map) یکی از قراردادهای بدون برخورد (Collision-Free) است که ایستگاه‌ها در آن پیش از ارسال داده نوبت خود را رزرو می‌کنند."
    },
    {
      "id": 587,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 83,
      "page": 11,
      "topic": "wireless-network",
      "question": "کدامیک از گزینه‌های زیر از قراردادهای شبکه‌های محلی بی‌سیم برای تخصیص کانال با دستیابی چندگانه می‌باشد؟",
      "options": [
        "MACAW",
        "CSMA/CD",
        "Slotted ALOHA",
        "Pure ALOHA"
      ],
      "answer": 0,
      "explanation": "MACAW (Multiple Access with Collision Avoidance for Wireless) برای شبکه‌های بی‌سیم و بهبود MACA با افزودن ACK و مدیریت بهتر برخورد طراحی شده است."
    },
    {
      "id": 588,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 84,
      "page": 11,
      "topic": "wireless-network",
      "question": "در شبکه‌های بی‌سیم با معماری Mesh کاربران می‌توانند با .................... از طریق گره‌های دیگر به نقطه مرکزی وصل شوند، بدون اینکه به ایجاد هیچ‌گونه پیوند مستقیم RF نیاز باشد.",
      "options": [
        "Broad-cast",
        "Multi-cast",
        "Multi-Hopping",
        "Uni-cast"
      ],
      "answer": 2,
      "explanation": "در شبکه‌های بی‌سیم مش (Mesh)، از مسیریابی چندپری (Multi-Hopping) برای رساندن داده‌ها از طریق گره‌های میانی به نقطه مرکزی استفاده می‌شود."
    },
    {
      "id": 589,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 85,
      "page": 11,
      "topic": "network-ip-subnetting",
      "question": "کدامیک از گزینه‌های زیر صحیح است؟",
      "options": [
        "اگر خدمات اتصال‌گرا باشند، بسته‌ها به صورت جداگانه وارد شبکه شده و جدا از یکدیگر مسیریابی می‌شوند.",
        "اگر خدمات بدون اتصال استفاده شود، قبل از آنکه بسته‌ها فرستاده شوند، یک مسیر از منبع به مقصد باید ایجاد شود.",
        "در خدمات بدون اتصال بسته‌های پشت سر هم را بسته‌های داده‌گرام و شبکه را نیز شبکه داده‌گرام می‌نامند.",
        "شبکه‌ای که از خدمات بدون اتصال استفاده می‌کند را شبکه مدار مجازی می‌نامند."
      ],
      "answer": 2,
      "explanation": "در سرویس بدون اتصال (Connectionless)، بسته‌ها به‌صورت مستقل ارسال و مسیریابی می‌شوند و به آن‌ها داده‌گرام (Datagram) و به شبکه، شبکه داده‌گرام می‌گویند."
    },
    {
      "id": 590,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 86,
      "page": 12,
      "topic": "routing",
      "question": "کدامیک از گزینه‌های زیر در مورد الگوریتم‌های مسیریابی صحیح می‌باشد؟",
      "options": [
        "درخت sink منفرد می‌باشد.",
        "درخت sink فاقد هرگونه حلقه است.",
        "الگوریتم‌های مسیریابی غیرتطبیقی تصمیمات مسیریابی خود را بر اساس تغییرات در هم‌بندی و ترافیک تغییر می‌دهند.",
        "یک الگوریتم پایدار به هیچ وجه همگرا و متعادل نمی‌شود."
      ],
      "answer": 1,
      "explanation": "درخت فرورفت (Sink Tree) از تعریف درختی بودن فاقد هرگونه حلقه (Loop) است و لزوماً منحصربه‌فرد نیست (چند مسیر هم‌هزینه ممکن است وجود داشته باشد).",
      "note": "در متن اصلی گزینه ۳ «غیروقفی» (اشتباه تایپی «غیرتطبیقی») درج شده است."
    },
    {
      "id": 591,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 87,
      "page": 12,
      "topic": "routing",
      "question": "کدامیک از گزینه‌های زیر جزء الگوریتم‌های مسیریابی لایه شبکه نمی‌باشد؟",
      "options": [
        "الگوریتم سطل نشانه",
        "الگوریتم سیل‌آسا",
        "الگوریتم دایجسترا",
        "الگوریتم بردار فاصله"
      ],
      "answer": 0,
      "explanation": "الگوریتم سطل نشانه (Token Bucket) یک الگوریتم «شکل‌دهی ترافیک و کنترل ازدحام» است، نه الگوریتم مسیریابی."
    },
    {
      "id": 592,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 88,
      "page": 12,
      "topic": "network-ip-subnetting",
      "question": "فیلد DF از سرآیندهای پروتکل IP بیانگر کدام گزینه است؟",
      "options": [
        "بیانگر قطعات بیشتر",
        "بیانگر عدم قطعه‌بندی",
        "بیانگر طول عمر شمارنده",
        "بیانگر نسخه پروتکل"
      ],
      "answer": 1,
      "explanation": "DF مخفف Don't Fragment است و بیانگر عدم اجازه برای قطعه‌بندی بسته IP می‌باشد (MF بیانگر قطعات بیشتر است)."
    },
    {
      "id": 593,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 89,
      "page": 12,
      "topic": "network-ip-subnetting",
      "question": "آدرس IP 192.168.10.1 متعلق به کدام کلاس است؟",
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "answer": 2,
      "explanation": "در آدرس‌دهی کلاسی IPv4، بازه اکتت اول برای کلاس C از 192 تا 223 است؛ بنابراین 192.168.10.1 متعلق به کلاس C است."
    },
    {
      "id": 594,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 90,
      "page": 12,
      "topic": "routing",
      "question": "کدام گزینه جزء کلاس‌های مسیریاب پروتکل OSPF نمی‌باشد؟",
      "options": [
        "مسیریاب‌های درونی",
        "مسیریاب‌های واقع در مرز دو ناحیه",
        "مسیریاب‌های ستون فقرات",
        "مسیریاب‌های بیرونی"
      ],
      "answer": 3,
      "explanation": "در کتاب تننباوم، چهار کلاس مسیریاب در OSPF شامل داخلی، مرز ناحیه، ستون فقرات و مرز AS (ASBR) هستند؛ گزینه ۴ در کلید منبع به‌عنوان پاسخ نادرست مشخص شده است.",
      "note": "در پروتکل OSPF مسیریاب‌های مرزی سیستم خودمختار (ASBR / External) نیز وجود دارند، اما در فایل منبع گزینه ۴ خط‌کشی شده است."
    },
    {
      "id": 595,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 91,
      "page": 12,
      "topic": "osi-tcpip",
      "question": "کدام گزینه از قوانین کوین کلی برای نظام اقتصادی جدید می‌باشد؟",
      "options": [
        "کمیابی، نه فراوانی",
        "بازده نزولی",
        "واگذاری در اوج",
        "افزایش هزینه‌ها، نه رایگان‌سازی"
      ],
      "answer": 2,
      "explanation": "«واگذاری در اوج» (Let Go at the Top) یکی از ۱۲ قانون نظام اقتصادی جدید کوین کلی است."
    },
    {
      "id": 596,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 92,
      "page": 12,
      "topic": "osi-tcpip",
      "question": "کدام گزینه از راهبردهای نهمین قانون برای نظام اقتصادی جدید (فناوری ارتباطات) به روایت کوین کلی نمی‌باشد؟",
      "options": [
        "مشتریان را مانند کارمندانتان تصور کنید.",
        "مشتریان را از یکدیگر جدا نگهدارید.",
        "مشتریان را به اندازه خودتان باهوش کنید.",
        "به مشتریان آموزش دهید."
      ],
      "answer": 1,
      "explanation": "در اقتصاد شبکه‌ای، ارتباط و شبکه‌سازی میان مشتریان ارزش‌آفرین است؛ لذا «جدا نگه داشتن مشتریان از یکدیگر» خلاف راهبردهای کوین کلی است."
    },
    {
      "id": 597,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 93,
      "page": 13,
      "topic": "osi-tcpip",
      "question": "مدل مرجع OSI به وسیله کدام سازمان تدوین شده است؟",
      "options": [
        "IEEE",
        "ANSI",
        "ISO",
        "IAB"
      ],
      "answer": 2,
      "explanation": "مدل مرجع هفت‌لایه OSI (Open Systems Interconnection) توسط سازمان بین‌المللی استانداردسازی (ISO) تدوین شده است."
    },
    {
      "id": 598,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 94,
      "page": 13,
      "topic": "osi-tcpip",
      "question": "کدام گزینه از اهداف سیستم‌های باز است؟",
      "options": [
        "هزینه بیشتر",
        "توانایی کمتر",
        "قابلیت میان‌عملیاتی بین سازندگان وسایل مختلف",
        "توان مصرفی بیشتر"
      ],
      "answer": 2,
      "explanation": "هدف اصلی سیستم‌های باز (Open Systems) ایجاد استانداردهای مشترک برای قابلیت همکاری و میان‌عملیاتی (Interoperability) میان تجهیزات تولیدکنندگان مختلف است."
    },
    {
      "id": 599,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 95,
      "page": 13,
      "topic": "osi-tcpip",
      "question": "شبکه تلویزیون کابلی بهترین نمونه از کدام نوع شبکه است؟",
      "options": [
        "شبکه شهری",
        "شبکه گسترده بی‌سیم",
        "شبکه محلی بی‌سیم",
        "ارتباطات داخل سیستمی"
      ],
      "answer": 0,
      "explanation": "شبکه تلویزیون کابلی (Cable TV / HFC) در کتاب تننباوم به‌عنوان مشهورترین نمونه شبکه شهری (MAN - Metropolitan Area Network) معرفی می‌شود."
    },
    {
      "id": 600,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 96,
      "page": 13,
      "topic": "wireless-network",
      "question": "شبکه تلفن همراه از کدام نوع شبکه است؟",
      "options": [
        "ارتباطات داخل سیستمی",
        "شبکه گسترده بی‌سیم",
        "شبکه شهری",
        "شبکه محلی"
      ],
      "answer": 1,
      "explanation": "شبکه‌های تلفن همراه (Cellular Networks) محدوده جغرافیایی وسیعی را پوشش می‌دهند و نمونه بارز شبکه گسترده بی‌سیم (Wireless WAN) هستند."
    },
    {
      "id": 601,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 97,
      "page": 13,
      "topic": "osi-tcpip",
      "question": "کنترل گفتگو و مدیریت نشانه از وظایف کدام لایه مدل مرجع OSI می‌باشد؟",
      "options": [
        "پیوند داده‌ها",
        "انتقال",
        "فیزیکی",
        "جلسه"
      ],
      "answer": 3,
      "explanation": "کنترل گفتگو، مدیریت نشانه (Token Management) و همگام‌سازی از وظایف لایه پنجم یعنی لایه جلسه (Session Layer) هستند."
    },
    {
      "id": 602,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 98,
      "page": 13,
      "topic": "osi-tcpip",
      "question": "کدام لایه در مدل TCP/IP شباهت زیادی به لایه شبکه در مدل OSI دارد؟",
      "options": [
        "انتقال",
        "کاربرد",
        "اینترنت",
        "میزبان شبکه"
      ],
      "answer": 2,
      "explanation": "لایه اینترنت (Internet Layer) در مدل TCP/IP معادل و بسیار مشابه لایه شبکه (Network Layer) در مدل مرجع OSI است."
    },
    {
      "id": 603,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 99,
      "page": 13,
      "topic": "transport-layer",
      "question": "کدام گزینه در مورد پروتکل TCP صحیح است؟",
      "options": [
        "پروتکل بدون اتصال است.",
        "غیرقابل اعتماد است.",
        "این پروتکل در لایه اینترنت از مدل TCP/IP استفاده می‌شود.",
        "کنترل جریان را مدیریت می‌کند."
      ],
      "answer": 3,
      "explanation": "TCP یک پروتکل اتصال‌گرا و قابل‌اطمینان در لایه انتقال است که از طریق پنجره لغزان، کنترل جریان (Flow Control) و کنترل ازدحام را مدیریت می‌کند."
    },
    {
      "id": 604,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 100,
      "page": 13,
      "topic": "physical-datalink",
      "question": "کدام گزینه صحیح می‌باشد؟",
      "options": [
        "کابل جفت تابیده نوع پنج دارای تداخل بیشتر نسبت به کابل جفت تابیده نوع سه می‌باشد.",
        "کابل جفت تابیده نوع سه توانایی انتقال بهتر سیگنال در مسافت‌های طولانی‌تر را نسبت به نوع پنج دارد.",
        "تعداد پیچ سیم در هر سانتی‌متر در کابل جفت به هم تابیده نوع پنج نسبت به نوع سه بیشتر است.",
        "علت اصلی به هم تابیده شدن سیم‌ها در کابل‌های جفت به هم تابیده نوع سه و پنج کوتاه شدن طول سیم می‌باشد."
      ],
      "answer": 2,
      "explanation": "تعداد پیچ‌ها در واحد طول در کابل Cat5 بیشتر از Cat3 است که باعث کاهش هم‌شنوایی (Crosstalk) و تداخل الکترومغناطیسی و پشتیبانی از پهنای باند بالاتر می‌شود."
    },
    {
      "id": 605,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 101,
      "page": 14,
      "topic": "physical-datalink",
      "question": "بر طبق نظریه شانون حداکثر سرعت داده‌ها در یک کانال اختلال‌دار با پهنای باند H هرتز و نسبت سیگنال به اختلال S/N برابر کدام گزینه است؟",
      "options": [
        "H log2(1+S/N)",
        "H log2(1+S*N)",
        "H log10(1-S/N)",
        "log10(H-S/N)"
      ],
      "answer": 0,
      "explanation": "بر اساس قضیه ظرفیت کانال شانون، حداکثر نرخ داده در یک کانال دارای نویز گوسی سفید با پهنای باند H هرتز برابر C = H · log₂(1 + S/N) بیت بر ثانیه است."
    },
    {
      "id": 606,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 102,
      "page": 14,
      "topic": "physical-datalink",
      "question": "کدام گزینه در مورد خطوط اجاره‌ای صحیح است؟",
      "options": [
        "یک خط اجاره‌ای یک اتصال تلفنی پایدار بین دو مکان می‌باشد که مقدار مشخصی از پهنای باند را برای همه زمان‌ها از قبل معین می‌کند.",
        "یک خط اجاره‌ای یک اتصال تلفنی پایدار بین دو مکان می‌باشد که مقدار نامشخصی از پهنای باند را برای همه زمان‌ها از قبل معین می‌کند.",
        "خطوط اجاره‌ای فقط می‌توانند به صورت آنالوگ باشند.",
        "خطوط اجاره‌ای فقط می‌توانند به صورت دیجیتال باشند."
      ],
      "answer": 0,
      "explanation": "خط اجاره‌ای (Leased Line) یک پیوند اختصاصی و دائمی (پایدار) بین دو نقطه با پهنای باند مشخص و از پیش تعیین‌شده است."
    },
    {
      "id": 607,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 103,
      "page": 14,
      "topic": "physical-datalink",
      "question": "منبع سیگنال در فیبر نوری کدام موج است؟",
      "options": [
        "الکتریکی",
        "نور",
        "مادون قرمز",
        "رادیویی"
      ],
      "answer": 1,
      "explanation": "در فیبر نوری، اطلاعات به صورت پالس‌های نور (معمولاً در طیف نزدیک مادون قرمز توسط LED یا لیزر) منتشر می‌شوند."
    },
    {
      "id": 608,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 104,
      "page": 14,
      "topic": "wireless-network",
      "question": "ماهواره‌های مدار متوسط به کدام نام معروفند؟",
      "options": [
        "GEO",
        "MEO",
        "GPS",
        "LEO"
      ],
      "answer": 1,
      "explanation": "MEO مخفف Medium Earth Orbit (مدار متوسط زمین) است؛ GEO مدار زمین‌ثابت و LEO مدار پایین زمین محسوب می‌شوند."
    },
    {
      "id": 609,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 105,
      "page": 14,
      "topic": "physical-datalink",
      "question": "کدامیک از گزینه‌های زیر در مورد روش راه‌گزینی بسته صحیح است؟",
      "options": [
        "در روش راه‌گزینی بسته‌ای به ایجاد یک مسیر از قبل نیاز است.",
        "در روش راه‌گزینی بسته‌ای تمامی بسته‌ها از یک مسیر عبور می‌کنند.",
        "در روش راه‌گزینی بسته‌ای شفافیت وجود ندارد.",
        "در روش راه‌گزینی بسته‌ای پهنای باند به صورت ثابت در نظر گرفته می‌شود."
      ],
      "answer": 2,
      "explanation": "در مقایسه تننباوم میان راه‌گزینی مداری و بسته‌ای، راه‌گزینی مداری شفاف (Transparent) است ولی راه‌گزینی بسته‌ای شفافیت کامل برای نرخ/زمان انتقال ندارد."
    },
    {
      "id": 610,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 106,
      "page": 14,
      "topic": "physical-datalink",
      "question": "کدام گزینه در مورد روش TDM صحیح است؟",
      "options": [
        "نیازمند مدارهای آنالوگ است.",
        "یک تسهیم‌سازی تقسیم طول موج است.",
        "یک تسهیم‌سازی تقسیم فرکانسی می‌باشد.",
        "یک تسهیم‌ساز زمان فرکانس است."
      ],
      "answer": 3,
      "explanation": "طبق کلید فایل منبع، گزینه ۴ خط‌کشی شده است.",
      "note": "ایراد علمی در صورت سوال: TDM مخفف Time Division Multiplexing (تسهیم‌سازی تقسیم زمانی) است، نه زمان-فرکانس؛ اما هیچ‌یک از گزینه‌ها دقیقاً «تقسیم زمانی» را ذکر نکرده‌اند."
    },
    {
      "id": 611,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 107,
      "page": 14,
      "topic": "physical-datalink",
      "question": "کدام گزینه در مورد راه‌گزینی مداری صحیح است؟",
      "options": [
        "از روش انتقال ذخیره و هدایت استفاده می‌کند.",
        "زمان اتصال موضوع مهمی نیست.",
        "تمام بسته‌ها از یک مسیر عبور می‌کنند.",
        "پهنای باندی رزرو نمی‌شود."
      ],
      "answer": 2,
      "explanation": "در راه‌گزینی مداری، یک مسیر فیزیکی اختصاصی پیش از شروع انتقال ایجاد شده و تمام داده‌ها تا پایان تماس از همان مسیر عبور می‌کنند.",
      "note": "در فایل منبع زیر هیچ‌یک از گزینه‌های سوال ۱۰۷ خط‌کشی نشده است؛ پاسخ صحیح (گزینه ۳) بر اساس مفاهیم استاندارد شبکه ثبت شد."
    },
    {
      "id": 612,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 108,
      "page": 15,
      "topic": "physical-datalink",
      "question": "فرض کنید اطلاعاتی را می‌خواهیم ارسال کنیم که تنها از چهار کلمه ده بیتی زیر تشکیل شده است: 1111111111 ، 0000011111 ، 0000000000 ، 1111100000. تا چند بیت خطا را می‌توان در گیرنده تصحیح کرد؟",
      "options": [
        "2 بیت",
        "3 بیت",
        "4 بیت",
        "5 بیت"
      ],
      "answer": 0,
      "explanation": "حداقل فاصله همینگ میان این چهار کلمه کد برابر d = 5 است. بنابراین حداکثر تعداد بیت خطای قابل تصحیح برابر ⌊(d - 1)/2⌋ = ⌊4/2⌋ = 2 بیت است."
    },
    {
      "id": 613,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 109,
      "page": 15,
      "topic": "physical-datalink",
      "question": "داده‌های زیر پس از اعمال روش bit stuffing به چه صورتی ارسال می‌شوند؟\n111100001111111000011",
      "options": [
        "01111110111100001111101100001101111110",
        "1111000011111011000011",
        "0111111011110000111101011000011011110110",
        "11110000111101011000011011"
      ],
      "answer": 0,
      "explanation": "با درج یک بیت «۰» پس از ۵ بیت «۱» متوالی، داده به 1111000011111011000011 تبدیل می‌شود و با افزودن بایت‌های نشانگر (Flag) برابر 01111110 در ابتدا و انتها، گزینه ۱ به دست می‌آید."
    },
    {
      "id": 614,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 110,
      "page": 15,
      "topic": "physical-datalink",
      "question": "زیرلایه کنترل دستیابی به رسانه (MAC) مربوط به کدام لایه از مدل مرجع OSI می‌باشد؟",
      "options": [
        "فیزیکی",
        "پیوند داده",
        "شبکه",
        "انتقال"
      ],
      "answer": 1,
      "explanation": "لایه پیوند داده (Data Link Layer) از دو زیرلایه LLC و MAC تشکیل می‌شود."
    },
    {
      "id": 615,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 111,
      "page": 15,
      "topic": "physical-datalink",
      "question": "کدام قرارداد از نوع قراردادهای بدون برخورد می‌باشد؟",
      "options": [
        "بیت نگاشت (bitmap)",
        "آلوهای محض (Pure ALOHA)",
        "آلوهای برهه‌ای (Slotted ALOHA)",
        "CSMA/CD"
      ],
      "answer": 0,
      "explanation": "پروتکل بیت نگاشت (Bitmap) یک پروتکل بدون برخورد (Collision-Free) مبتنی بر رزروسازی است."
    },
    {
      "id": 616,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 112,
      "page": 15,
      "topic": "physical-datalink",
      "question": "کدامیک از گزینه‌های زیر جزو الگوریتم‌های کنترل ازدحام با برخورد در شبکه‌های سیمی محسوب می‌شوند؟",
      "options": [
        "ALLOHA",
        "bitmap",
        "binary bitmap",
        "MACA"
      ],
      "answer": 0,
      "explanation": "طبق کلید فایل منبع، گزینه ۱ (ALOHA) خط‌کشی شده است؛ bitmap و binary countdown بدون برخورد هستند و MACA ویژه شبکه‌های بی‌سیم است.",
      "note": "در متن اصلی «ALLOHA» (ALOHA) و «binary bitmpap» (احتمالاً اشاره به binary countdown) تایپ شده است."
    },
    {
      "id": 617,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 113,
      "page": 15,
      "topic": "network-ip-subnetting",
      "question": "کدام مورد در رابطه با مدار مجازی صحیح است؟",
      "options": [
        "هر بسته آدرس دقیق و کامل مبدأ و مقصد را با خود حمل می‌کند.",
        "هر بسته به طور مستقل مسیریابی می‌شود.",
        "قبل از ارسال بسته‌ها، یک مسیر از مبدأ به مقصد باید ایجاد شود.",
        "مسیریاب‌ها نیازی به نگهداری اطلاعات در خصوص وضعیت مدار مجازی ندارند."
      ],
      "answer": 2,
      "explanation": "در زیرشبکه مدار مجازی (Virtual Circuit)، پیش از ارسال داده یک مسیر منطقی بین مبدأ و مقصد برقرار شده و تمام بسته‌ها از همان مسیر عبور می‌کنند."
    },
    {
      "id": 618,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 114,
      "page": 16,
      "topic": "network-ip-subnetting",
      "question": "کدام مورد وظیفه اصلی لایه شبکه در مدل OSI می‌باشد؟",
      "options": [
        "کنترل جریان",
        "مدیریت نشانه",
        "کنترل خطا",
        "مسیریابی"
      ],
      "answer": 3,
      "explanation": "مهم‌ترین وظیفه لایه شبکه (Network Layer) مسیریابی (Routing) بسته‌ها از مبدأ تا مقصد در میان شبکه‌های مختلف است."
    },
    {
      "id": 619,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 115,
      "page": 16,
      "topic": "routing",
      "question": "کدام گزینه از الگوریتم‌های کنترل ازدحام می‌باشد؟",
      "options": [
        "بردار فاصله",
        "سیل‌آسا",
        "سطل نشانه",
        "حالت پیوند"
      ],
      "answer": 2,
      "explanation": "الگوریتم سطل نشانه (Token Bucket) یک الگوریتم کنترل ازدحام و شکل‌دهی ترافیک است؛ سایر گزینه‌ها الگوریتم مسیریابی هستند."
    },
    {
      "id": 620,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 116,
      "page": 16,
      "topic": "routing",
      "question": "الگوریتم مسیریابی که به دایجسترا نسبت داده می‌شود کدام است؟",
      "options": [
        "حالت پیوند",
        "سیل‌آسا",
        "بردار فاصله",
        "کوتاه‌ترین مسیر"
      ],
      "answer": 3,
      "explanation": "الگوریتم دایجسترا (Dijkstra) برای یافتن کوتاه‌ترین مسیر (Shortest Path) در گراف با وزن‌های نامنفی به کار می‌رود."
    },
    {
      "id": 621,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 117,
      "page": 16,
      "topic": "routing",
      "question": "کدام مورد نقطه ضعف مسیریابی سلسله‌مراتبی می‌باشد؟",
      "options": [
        "افزایش حافظه مصرفی",
        "افزایش زمان جستجو در جدول مسیریابی",
        "افزایش میانگین طول مسیر",
        "افزایش ورودی‌های جدول مسیریابی"
      ],
      "answer": 2,
      "explanation": "مسیریابی سلسله‌مراتبی اندازه جدول مسیریابی را کاهش می‌دهد، اما به قیمت افزایش میانگین طول مسیرهای انتخاب‌شده تمام می‌شود."
    },
    {
      "id": 622,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 118,
      "page": 16,
      "topic": "routing",
      "question": "کدام گزینه صحیح است؟",
      "options": [
        "در الگوریتم سطل نشانه وقتی صف پر باشد بسته‌ها حذف می‌شوند.",
        "هدف اصلی الگوریتم سطل سوراخ‌دار مسیریابی می‌باشد.",
        "در الگوریتم سطل نشانه وقتی صف پر باشد بسته‌ها و نشانه‌ها حذف می‌شوند.",
        "سطل سوراخ‌دار الگوی خروجی ثابتی را با سرعت میانگین و بدون توجه به میزان ترافیک اجرا می‌کند."
      ],
      "answer": 3,
      "explanation": "الگوریتم سطل سوراخ‌دار (Leaky Bucket) ترافیک ورودی انفجاری را به یک جریان خروجی صاف و با نرخ ثابت تبدیل می‌کند."
    },
    {
      "id": 623,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 119,
      "page": 16,
      "topic": "network-ip-subnetting",
      "question": "کدام پروتکل این امکان را می‌دهد که آدرس‌های IP را هم به صورت خودکار و هم به صورت دستی تنظیم کرد؟",
      "options": [
        "ARP",
        "DHCP",
        "ICMP",
        "RARP"
      ],
      "answer": 1,
      "explanation": "پروتکل DHCP (Dynamic Host Configuration Protocol) امکان تخصیص پویا، خودکار و همچنین دستی (رزرو استاتیک) آدرس‌های IP را فراهم می‌کند."
    },
    {
      "id": 624,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 120,
      "page": 16,
      "topic": "network-ip-subnetting",
      "question": "ترجمه آدرس IP به آدرس فیزیکی در LAN توسط کدام پروتکل انجام می‌شود؟",
      "options": [
        "BGP",
        "ICMP",
        "RARP",
        "ARP"
      ],
      "answer": 3,
      "explanation": "پروتکل ARP (Address Resolution Protocol) آدرس منطقی IP را به آدرس فیزیکی (MAC) در شبکه محلی تبدیل می‌کند."
    },
    {
      "id": 625,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 121,
      "page": 16,
      "topic": "physical-datalink",
      "question": "در کدام یک از روش‌های تخصیص کانال فرستنده به محض آزادسازی کانال بسته‌های داده را ارسال نمی‌کند بلکه مدت زمان تصادفی صبر می‌کند؟",
      "options": [
        "CSMA/CD",
        "CSMA پایدار",
        "CSMA ناپایدار",
        "CSMA پایدار P"
      ],
      "answer": 2,
      "explanation": "در CSMA ناپایدار (Non-persistent CSMA)، اگر کانال مشغول باشد ایستگاه به‌جای گوش دادن مداوم، یک زمان تصادفی صبر کرده و دوباره کانال را بررسی می‌کند."
    },
    {
      "id": 626,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 122,
      "page": 16,
      "topic": "physical-datalink",
      "question": "کدام گزینه جزء وظایف لایه پیوند داده‌ها نیست؟",
      "options": [
        "نحوه برقراری ارتباط اولیه و خاتمه اولیه",
        "امکان ارسال و وصول صحیح داده‌های ارسالی",
        "کنترل جریان ارسال براساس سرعت گیرنده-فرستنده",
        "ارائه یک ارتباط بدون خطا"
      ],
      "answer": 0,
      "explanation": "برقراری و خاتمه اولیه اتصال (Connection Establishment/Release) از وظایف لایه انتقال یا شبکه است، نه لایه پیوند داده در مدل پایه."
    },
    {
      "id": 627,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 123,
      "page": 17,
      "topic": "osi-tcpip",
      "question": "مشکل «قراردادهای زیاد و پیچیده» مربوط به کدامیک از جنبه‌های مورد نقد در مدل OSI می‌باشد؟",
      "options": [
        "زمان‌بندی نادرست",
        "فن‌آوری نادرست",
        "پیاده‌سازی نادرست",
        "سیاست‌های نادرست"
      ],
      "answer": 1,
      "explanation": "تننباوم چهار انتقاد به OSI وارد می‌کند: زمان‌بندی نادرست، فناوری نادرست (به‌دلیل مدل و پروتکل‌های بسیار پیچیده و ناقص)، پیاده‌سازی نادرست و سیاست‌های نادرست."
    },
    {
      "id": 628,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 124,
      "page": 17,
      "topic": "wireless-network",
      "question": "کدام گزینه از ویژگی‌های امواج مایکروویو نیست؟",
      "options": [
        "تمرکز آن مشکل است.",
        "در مه و بارندگی به خوبی کار می‌کنند.",
        "در اتمسفر می‌شکنند.",
        "عدم عبور از ساختمان‌های سخت"
      ],
      "answer": 1,
      "explanation": "امواج مایکروویو (به‌ویژه فرکانس‌های بالای ۴ گیگاهرتز) توسط قطرات باران و مه جذب می‌شوند و در شرایط جوی نامناسب دچار افت شدید سیگنال می‌شوند."
    },
    {
      "id": 629,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 125,
      "page": 17,
      "topic": "wireless-network",
      "question": "کدام نوع از ماهواره‌ها در زیر کمربند وان آلن تحتانی قرار دارد؟",
      "options": [
        "GEO",
        "MEO",
        "LEO",
        "GPS"
      ],
      "answer": 2,
      "explanation": "ماهواره‌های مدار پایین زمین (LEO) در ارتفاع حدود چند صد تا ۲۰۰۰ کیلومتر یعنی زیر کمربند وان آلن تحتانی قرار دارند.",
      "note": "در متن اصلی «وان آن» به جای «وان آلن» تایپ شده است."
    },
    {
      "id": 630,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 126,
      "page": 17,
      "topic": "network-ip-subnetting",
      "question": "رفع مشکلاتی مانند شیوه آدرس‌دهی در دو شبکه متفاوت متعلق به کدام لایه است؟",
      "options": [
        "پیوند داده‌ها",
        "شبکه",
        "انتقال",
        "نمایش"
      ],
      "answer": 1,
      "explanation": "سازگار کردن ناهمگونی‌ها و طرح‌های آدرس‌دهی میان شبکه‌های مختلف هنگام اتصال آن‌ها (Internetworking) برعهده لایه شبکه است."
    },
    {
      "id": 631,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 127,
      "page": 17,
      "topic": "physical-datalink",
      "question": "کدام تجهیزات زیر شبیه به مودم است؟",
      "options": [
        "DSLAM",
        "Splitter",
        "Router",
        "Switch"
      ],
      "answer": 0,
      "explanation": "DSLAM (Digital Subscriber Line Access Multiplexer) در مرکز مخابراتی عمل دمدولاسیون و تجمیع سیگنال‌های خطوط DSL مشترکین را همانند یک مجموعه مودم انجام می‌دهد."
    },
    {
      "id": 632,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 128,
      "page": 17,
      "topic": "application-layer",
      "question": "کدام پروتکل زیر متعلق به لایه Application در مدل TCP/IP نیست؟",
      "options": [
        "SATNET",
        "TELNET",
        "SMTP",
        "DNS"
      ],
      "answer": 0,
      "explanation": "SATNET یک شبکه ماهواره‌ای (در لایه میزبان به شبکه / زیرشبکه) است؛ در حالی که TELNET، SMTP و DNS پروتکل‌های لایه کاربرد هستند."
    },
    {
      "id": 633,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 129,
      "page": 17,
      "topic": "physical-datalink",
      "question": "به محدوده‌ای از فرکانس‌ها که داده بدون کاهش زیاد منتقل می‌شود چه می‌گویند؟",
      "options": [
        "تبدیل فوریه",
        "هارمونیک",
        "پهنای باند",
        "SNR"
      ],
      "answer": 2,
      "explanation": "محدوده فرکانس‌هایی که از کانال انتقال بدون تضعیف شدید عبور می‌کنند، پهنای باند (Bandwidth) نامیده می‌شود."
    },
    {
      "id": 634,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 130,
      "page": 17,
      "topic": "wireless-network",
      "question": "استاندارد IEEE 802.11 متعلق به چه نوع شبکه‌هایی است؟",
      "options": [
        "LAN",
        "WAN",
        "LAN بی‌سیم",
        "WAN بی‌سیم"
      ],
      "answer": 2,
      "explanation": "خانواده استاندارد IEEE 802.11 (Wi-Fi) مربوط به شبکه‌های محلی بی‌سیم (Wireless LAN / WLAN) است.",
      "note": "در متن اصلی «IEEEE802/11» تایپ شده است."
    },
    {
      "id": 635,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 131,
      "page": 17,
      "topic": "wireless-network",
      "question": "در کدام رسانه بهتر است از تصحیح خطا استفاده شود؟",
      "options": [
        "فیبر نوری",
        "کابل‌های cat",
        "کابل‌های کواکسیال",
        "بی‌سیم"
      ],
      "answer": 3,
      "explanation": "در رسانه‌های پرخطا مانند لینک‌های بی‌سیم (Wireless)، ارسال مجدد بسیار پرهزینه است و بنابراین استفاده از کدهای تصحیح خطای پیشرو (FEC) به‌صرفه‌تر است."
    },
    {
      "id": 636,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 132,
      "page": 17,
      "topic": "transport-layer",
      "question": "خدمات اتصال‌گرا شامل کدام خدمات زیر نمی‌باشد؟",
      "options": [
        "اتصال مطمئن",
        "بسته‌بندی داده‌ها",
        "کنترل جریان",
        "کنترل ازدحام"
      ],
      "answer": 1,
      "explanation": "خدمت اتصال‌گرا (مانند TCP) ویژگی‌های اتصال مطمئن، کنترل جریان و کنترل ازدحام را ارائه می‌دهد؛ بسته‌بندی داده‌ها (قاب‌بندی/بسته‌بندی) ویژگی خاص خدمات اتصال‌گرا نیست."
    },
    {
      "id": 637,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 133,
      "page": 17,
      "topic": "osi-tcpip",
      "question": "کدام سازمان مسئول تعریف استانداردهای الکترونیکی است؟",
      "options": [
        "ISO",
        "IEEE",
        "IAB",
        "IEC"
      ],
      "answer": 3,
      "explanation": "کمیسیون بین‌المللی الکتروتکنیک (IEC - International Electrotechnical Commission) مسئول تدوین استانداردهای بین‌المللی در حوزه الکتروتکنیک و الکترونیک است."
    },
    {
      "id": 638,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 134,
      "page": 17,
      "topic": "application-layer",
      "question": "منظور از web gopher چیست؟",
      "options": [
        "یک سیستم مرورگر اطلاعات است.",
        "زبان طراحی صفحات وب است.",
        "یک موتور جستجو است.",
        "یک پروتکل است."
      ],
      "answer": 0,
      "explanation": "طبق کلید فایل منبع، گزینه ۱ خط‌کشی شده است؛ گوفر (Gopher) یک سیستم بازیابی و مرور اطلاعات منومحور در اینترنت بود که پیش از گسترش وب رواج داشت."
    },
    {
      "id": 639,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 135,
      "page": 18,
      "topic": "osi-tcpip",
      "question": "کدام گزینه در مورد شبکه‌های broadcasting صحیح نیست؟",
      "options": [
        "دارای کانال مشترک بین تمام رایانه‌هاست.",
        "امکان پخش پیام برای گروهی خاص در آن وجود ندارد.",
        "آدرس رایانه گیرنده در بخشی از پیام افزوده می‌شود.",
        "همان شبکه پخشی است."
      ],
      "answer": 1,
      "explanation": "در شبکه‌های پخشی (Broadcast)، علاوه بر ارسال به همه (Broadcasting)، امکان ارسال به یک گروه خاص (Multicasting) نیز وجود دارد؛ لذا گزینه ۲ نادرست است."
    },
    {
      "id": 640,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 136,
      "page": 18,
      "topic": "network-ip-subnetting",
      "question": "کدام گزینه جزء subnet یا زیرشبکه محسوب می‌شود؟",
      "options": [
        "میزبان‌ها یا Host",
        "توپولوژی شبکه",
        "مسیریاب‌ها",
        "Server"
      ],
      "answer": 2,
      "explanation": "در تعریف تننباوم، زیرشبکه ارتباطی (Subnet) شامل خطوط انتقال و عناصر راه‌گزینی (مسیریاب‌ها) است و میزبان‌ها و سرورها خارج از آن قرار می‌گیرند.",
      "note": "در متن اصلی «با» به جای «یا» تایپ شده است."
    },
    {
      "id": 641,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 137,
      "page": 18,
      "topic": "physical-datalink",
      "question": "منظور از انتقال داده Half Duplex چیست؟",
      "options": [
        "مسیر داده‌ها فقط در یک جهت است.",
        "مسیر داده‌ها در دو جهت است اما نه به طور همزمان",
        "مسیر داده‌ها در دو جهت است و به طور همزمان",
        "مسیر داده‌ها چندگانه است اما فقط در یک جهت داده منتقل می‌شود."
      ],
      "answer": 1,
      "explanation": "در انتقال نیمه‌دوطرفه (Half Duplex)، هر دو طرف می‌توانند ارسال و دریافت داشته باشند اما در هر لحظه فقط در یک جهت (غیرهمزمان)."
    },
    {
      "id": 642,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 138,
      "page": 18,
      "topic": "osi-tcpip",
      "question": "«دو طراح وب‌سایت از دو مکان مختلف نمی‌توانند همزمان یک صفحه وب (page) را ویرایش کنند» این خدمت که در لایه جلسه است چه نام دارد؟",
      "options": [
        "انتقال فایل",
        "گفتگو",
        "همگام‌سازی",
        "مدیریت نشانه"
      ],
      "answer": 3,
      "explanation": "مدیریت نشانه (Token Management) در لایه جلسه مانع از تلاش همزمان دو طرف برای انجام یک عملیات بحرانی مشترک می‌شود.",
      "note": "در متن اصلی «صفحکه» به جای «صفحه» تایپ شده است."
    },
    {
      "id": 643,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 139,
      "page": 18,
      "topic": "transport-layer",
      "question": "کدام گزینه از ویژگی‌های پروتکل UDP نیست؟",
      "options": [
        "غیرقابل اعتماد است.",
        "با اعلام وصول است.",
        "برای انتقال صوت و تصویر مناسب است.",
        "در این پروتکل سرعت مهم‌تر از صحت است."
      ],
      "answer": 1,
      "explanation": "UDP پروتکلی بدون اتصال، غیرقابل‌اطمینان و «بدون اعلام وصول» (Unacknowledged) است که سربار کمی دارد و برای کاربردهای بی‌درنگ مانند صوت و تصویر مناسب است."
    },
    {
      "id": 644,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 140,
      "page": 18,
      "topic": "physical-datalink",
      "question": "نسبت s/n چه چیزی را نشان می‌دهد؟",
      "options": [
        "نسبت سیگنال به نویز",
        "حداکثر سرعت داده",
        "حداکثر فرکانس داده",
        "نسبت سیگنال به فرکانس"
      ],
      "answer": 0,
      "explanation": "S/N (SNR - Signal-to-Noise Ratio) نسبت توان سیگنال به توان نویز در کانال ارتباطی را نشان می‌دهد."
    },
    {
      "id": 645,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 141,
      "page": 18,
      "topic": "osi-tcpip",
      "question": "شبکه‌ای که برای ارتباط بین سرورها و وسائل ذخیره‌سازی بیرونی اختصاص دارد چه نام دارد؟",
      "options": [
        "client-server",
        "MAN",
        "SAN",
        "اترنت"
      ],
      "answer": 2,
      "explanation": "SAN مخفف Storage Area Network یا شبکه ذخیره‌سازی است که برای اتصال سرورها به تجهیزات ذخیره‌سازی خارجی با سرعت بالا به کار می‌رود."
    },
    {
      "id": 646,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 142,
      "page": 18,
      "topic": "physical-datalink",
      "question": "کدام گزینه از انواع مدل‌های راه‌گزینی نمی‌باشد؟",
      "options": [
        "مدار",
        "موبایل",
        "بسته",
        "پیام"
      ],
      "answer": 1,
      "explanation": "سه نوع اصلی راه‌گزینی عبارتند از: راه‌گزینی مداری (Circuit)، بسته‌ای (Packet) و پیام (Message)؛ «موبایل» نوعی راه‌گزینی نیست."
    },
    {
      "id": 647,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 143,
      "page": 18,
      "topic": "physical-datalink",
      "question": "در روش همینگ برای تصحیح 4 خطا به کدی با چند فاصله نیاز داریم؟",
      "options": [
        "7 فاصله",
        "6 فاصله",
        "9 فاصله",
        "5 فاصله"
      ],
      "answer": 2,
      "explanation": "برای تصحیح d بیت خطا، حداقل فاصله همینگ برابر 2d + 1 است؛ بنابراین برای تصحیح ۴ خطا به فاصله 2(4) + 1 = 9 نیاز است."
    },
    {
      "id": 648,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 144,
      "page": 19,
      "topic": "wireless-network",
      "question": "مشکل نمایان ایستگاه و مشکل مخفی ایستگاه در شبکه‌های بی‌سیم به چه دلیل رخ می‌دهد؟",
      "options": [
        "استفاده از پروتکل CSMA برای شبکه‌های بی‌سیم",
        "نزدیک بودن ایستگاه‌های بی‌سیم به یکدیگر",
        "دور بودن ایستگاه‌های بی‌سیم از یکدیگر",
        "کم بودن ایستگاه‌های بی‌سیم"
      ],
      "answer": 0,
      "explanation": "به‌دلیل محدودیت برد رادیویی، شنود حامل در فرستنده (CSMA) نمایانگر وضعیت کانال در گیرنده نیست و همین موضوع موجب بروز مشکلات ایستگاه پنهان و نمایان می‌شود."
    },
    {
      "id": 649,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 145,
      "page": 19,
      "topic": "network-ip-subnetting",
      "question": "کدام گزینه در مورد زیرشبکه داده‌گرام صحیح نیست؟",
      "options": [
        "هر بسته مستقلاً مسیریابی می‌شود.",
        "تضمین کیفیت خدمات دشوار است.",
        "کنترل ازدحام آسان است.",
        "هر بسته آدرس مبدأ و مقصد را با خود حمل می‌کند."
      ],
      "answer": 2,
      "explanation": "در شبکه‌های داده‌گرام به دلیل نبود رزرو منبع پیشین و استقلال مسیر بسته‌ها، کنترل ازدحام و تضمین QoS دشوارتر از مدار مجازی است."
    },
    {
      "id": 650,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 146,
      "page": 19,
      "topic": "routing",
      "question": "در الگوریتم مسیریابی کوتاه‌ترین مسیر، کدام گزینه معیار تعیین کوتاه‌ترین مسیر نیست؟",
      "options": [
        "فاصله نزدیکی",
        "تعداد پرش‌ها",
        "میانگین تأخیر صف‌بندی",
        "حداکثر سرعت انتقال داده"
      ],
      "answer": 3,
      "explanation": "معیارهای متداول کوتاه‌ترین مسیر عبارتند از تعداد پرش (Hop count)، فاصله فیزیکی، تأخیر صف‌بندی و پهنای باند/هزینه لینک؛ «حداکثر سرعت انتقال داده» در این سوال معیار نیست."
    },
    {
      "id": 651,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 147,
      "page": 19,
      "topic": "network-ip-subnetting",
      "question": "در پروتکل IP از چه روش خطایابی استفاده می‌شود؟",
      "options": [
        "checksum",
        "کد همینگ",
        "کد توازن",
        "از هیچ روش خطایابی استفاده نمی‌شود."
      ],
      "answer": 0,
      "explanation": "سرآیند IPv4 دارای یک فیلد ۱۶ بیتی Header Checksum برای کشف خطا در سرآیند بسته است."
    },
    {
      "id": 652,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 148,
      "page": 19,
      "topic": "network-ip-subnetting",
      "question": "کدام پروتکل زیر برای آزمایش و رفع عیب در شبکه استفاده می‌شود؟",
      "options": [
        "ARP",
        "ICMP",
        "DHCP",
        "OSPF"
      ],
      "answer": 1,
      "explanation": "پروتکل ICMP (Internet Control Message Protocol) برای گزارش خطا و ابزارهای تست و عیب‌یابی شبکه مانند ping و traceroute به کار می‌رود."
    },
    {
      "id": 653,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 149,
      "page": 19,
      "topic": "physical-datalink",
      "question": "کدام گزینه یکی از روش‌های تسهیم‌سازی کانال مشترک نیست؟",
      "options": [
        "FDM",
        "ADM",
        "TDM",
        "WDM"
      ],
      "answer": 1,
      "explanation": "سه روش اصلی تسهیم‌سازی کانال مشترک FDM، TDM و WDM هستند؛ ADM (Add-Drop Multiplexer) یک تجهیز مخابراتی است نه روش تسهیم‌سازی."
    },
    {
      "id": 654,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 150,
      "page": 19,
      "topic": "physical-datalink",
      "question": "در مودم‌ها برای تصحیح خطای مودم‌هایی با سرعت بالاتر، به هر نمونه بیت‌هایی اضافه می‌شود؛ این تکنیک چه نام دارد؟",
      "options": [
        "TCM",
        "QAM",
        "PCM",
        "CCITT"
      ],
      "answer": 0,
      "explanation": "مدولاسیون کدگذاری شبکه‌ای (TCM - Trellis Coded Modulation) در مودم‌های پرسرعت برای ترکیب مدولاسیون و تصحیح خطا با افزودن بیت‌های افزونگی به کار می‌رود."
    },
    {
      "id": 655,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 151,
      "page": 19,
      "topic": "physical-datalink",
      "question": "در کدام یکی از روش‌های تخصیص کانال فرستنده ممکن است با وجود آزاد بودن کانال ارسال انجام ندهد و ارسال تا مقطع زمانی بعدی به تأخیر بیفتد؟",
      "options": [
        "CSMA/CD",
        "CSMA پایدار",
        "CSMA ناپایدار",
        "CSMA پایدار p"
      ],
      "answer": 3,
      "explanation": "در روش p-persistent CSMA، هنگامی که کانال آزاد است، ایستگاه با احتمال p ارسال می‌کند و با احتمال q = 1 - p ارسال را تا برهه زمانی بعدی به تأخیر می‌اندازد."
    },
    {
      "id": 656,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 152,
      "page": 20,
      "topic": "physical-datalink",
      "question": "کدام گزینه جزء وظایف لایه پیوند داده‌ها است؟",
      "options": [
        "نحوه برقراری ارتباط اولیه و خاتمه ارتباط",
        "امکان ارسال و وصول صحیح داده‌های ارسالی",
        "تعیین مسیر حرکت بسته‌ها",
        "تعیین قواعد و مدیریت فرمت اطلاعات ارسالی"
      ],
      "answer": 1,
      "explanation": "تضمین انتقال و وصول صحیح فریم‌ها میان دو گره مجاور (کنترل خطا و جریان) از وظایف اصلی لایه پیوند داده است؛ مسیریابی کار لایه شبکه و فرمت داده‌ها کار لایه نمایش است."
    },
    {
      "id": 657,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 153,
      "page": 20,
      "topic": "osi-tcpip",
      "question": "کدام مشکل و نقص مدل OSI را می‌توان با نمودار مکاشفه دو فیل تحلیل و بررسی کرد؟",
      "options": [
        "زمان‌بندی نادرست",
        "فن‌آوری نادرست",
        "پیاده‌سازی نادرست",
        "سیاست‌های نادرست"
      ],
      "answer": 0,
      "explanation": "نمودار مکاشفه دو فیل (Apocalypse of the Two Elephants) در کتاب تننباوم برای نشان دادن «زمان‌بندی نادرست» در تدوین استانداردهای OSI (بسیار دیر یا پس از فراگیر شدن TCP/IP) ارائه شده است."
    },
    {
      "id": 658,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 154,
      "page": 20,
      "topic": "wireless-network",
      "question": "کدام ماهواره‌ها سرعت گردششان به دور زمین نسبت به بقیه کندتر است؟",
      "options": [
        "MEO",
        "LEO",
        "GEO",
        "سرعت گردش همه یکسان است."
      ],
      "answer": 2,
      "explanation": "ماهواره‌های مدار زمین‌ثابت (GEO) در ارتفاع حدود ۳۵٬۸۰۰ کیلومتری قرار دارند و دور گردش آن‌ها ۲۴ ساعت است که بسیار کندتر از ماهواره‌های MEO و LEO است."
    },
    {
      "id": 659,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 155,
      "page": 20,
      "topic": "physical-datalink",
      "question": "در کنترل خطا، فرستنده بعد از ارسال بسته تا دریافت سیگنال وصول، چه مدت زمان قفل می‌شود؟",
      "options": [
        "τ + ε",
        "2(τ + ε)",
        "τ + 2ε",
        "2τ + ε"
      ],
      "answer": 3,
      "explanation": "طبق کلید فایل منبع، گزینه ۴ (2τ + ε) انتخاب شده است که شامل زمان تأخیر انتشار رفت و برگشت (2τ) به‌علاوه زمان ارسال/پردازش (ε) در نظر گرفته می‌شود.",
      "note": "اگر زمان ارسال سیگنال وصول (ε) مشابه داده فرض شود، زمان کل برابر 2(τ + ε) است؛ در فایل منبع 2τ + ε خط‌کشی شده است."
    },
    {
      "id": 660,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 156,
      "page": 20,
      "topic": "physical-datalink",
      "question": "کدام گزینه دستگاهی را معرفی می‌کند که عملکرد آن شبیه مودم است؟",
      "options": [
        "Router",
        "Splitter",
        "DSLAM",
        "Switch"
      ],
      "answer": 2,
      "explanation": "DSLAM در مرکز مخابراتی عمل تبدیل سیگنال‌های آنالوگ خطوط DSL مشترکین به جریان داده دیجیتال را مشابه یک بانک مودم انجام می‌دهد."
    },
    {
      "id": 661,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 157,
      "page": 20,
      "topic": "physical-datalink",
      "question": "کدام دسته از خطاها را مشکل‌تر می‌توان تشخیص داد؟",
      "options": [
        "خطاهای مربوط به فواصل زیاد",
        "هم انبوه و هم تک‌بیتی",
        "تک‌بیتی",
        "انبوه"
      ],
      "answer": 3,
      "explanation": "خطاهای انبوه (Burst Errors) که چندین بیت متوالی را تحت تأثیر قرار می‌دهند، در مقایسه با خطاهای تک‌بیتی الگوی پیچیده‌تری دارند و مدیریت و تشخیص/تصحیح کامل آن‌ها دشوارتر است."
    },
    {
      "id": 662,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 158,
      "page": 20,
      "topic": "physical-datalink",
      "question": "کدام گزینه شامل یک روش تخصیص کانال مشترک بدون برخورد است؟",
      "options": [
        "CSMA",
        "شمارش معکوس دودویی",
        "آلوها",
        "CSMA/CD"
      ],
      "answer": 1,
      "explanation": "پروتکل شمارش معکوس دودویی (Binary Countdown) یک روش تخصیص کانال بدون برخورد (Collision-Free) است که بر اساس اولویت آدرس ایستگاه‌ها کار می‌کند.",
      "note": "در متن اصلی گزینه ۳ «اوها» (آلوها) تایپ شده است."
    },
    {
      "id": 663,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 159,
      "page": 20,
      "topic": "osi-tcpip",
      "question": "مسئول هماهنگ کردن استانداردهای ملی کدام سازمان است؟",
      "options": [
        "IEEE",
        "ANSI",
        "IEC",
        "ISO"
      ],
      "answer": 1,
      "explanation": "مؤسسه ملی استانداردهای آمریکا (ANSI - American National Standards Institute) مسئول هماهنگ‌سازی استانداردهای ملی در ایالات متحده و نماینده آن در ISO است."
    },
    {
      "id": 664,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 160,
      "page": 20,
      "topic": "application-layer",
      "question": "کدام پروتکل زیر در مدل TCP/IP شامل قراردادی برای انتقال اخبار به اطراف است؟",
      "options": [
        "SATNET",
        "TELNET",
        "SMTP",
        "NNTP"
      ],
      "answer": 3,
      "explanation": "پروتکل NNTP (Network News Transfer Protocol) برای انتقال، توزیع و دریافت مقالات گروه‌های خبری (Usenet) در اینترنت به کار می‌رود."
    },
    {
      "id": 665,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 161,
      "page": 21,
      "topic": "physical-datalink",
      "question": "در کدام استاندارد سیگنال به 128 سطح تجزیه شده و داده‌ها به صورت هشت بیتی ارسال می‌شود؟",
      "options": [
        "PCM",
        "CCITT",
        "SONET",
        "TDM"
      ],
      "answer": 1,
      "explanation": "طبق کلید فایل منبع، گزینه ۲ (CCITT) خط‌کشی شده است. استانداردهای CCITT (ITU-T کنونی) کدگذاری PCM و انتقال ۸ بیتی در شبکه‌های مخابراتی را تدوین کرده‌اند.",
      "note": "در متن اصلی «SOTNET» به جای «SONET» تایپ شده است؛ همچنین با ۸ بیت می‌توان ۲۵۶ سطح (و با ۷ بیت در سیستم قدیمی T1 مقدار ۱۲۸ سطح) نمایش داد."
    },
    {
      "id": 666,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 162,
      "page": 21,
      "topic": "physical-datalink",
      "question": "در کدام رسانه بهتر است فقط از کشف خطا استفاده شود و تصحیح خطا انجام نشود؟",
      "options": [
        "فیبرنوری",
        "کابل‌های cat",
        "کابل‌های کواکسیال",
        "بی‌سیم"
      ],
      "answer": 0,
      "explanation": "در رسانه‌های بسیار کم‌خطا مانند فیبر نوری (Fiber Optics)، خطا به‌ندرت رخ می‌دهد؛ بنابراین کشف خطا و ارسال مجدد در صورت نیاز به‌صرفه‌تر از سربار تصحیح خطا است.",
      "note": "در متن اصلی گزینه ۳ «کابلهای و سیال» (کواکسیال) تایپ شده است."
    },
    {
      "id": 667,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 163,
      "page": 21,
      "topic": "physical-datalink",
      "question": "کدام لایه در شبکه کنترل جریان انجام می‌دهد؟",
      "options": [
        "نمایش",
        "شبکه",
        "پیوند داده‌ها",
        "انتقال"
      ],
      "answer": 2,
      "explanation": "طبق کلید فایل منبع، لایه پیوند داده‌ها (گزینه ۳) انتخاب شده است که کنترل جریان میان دو گره مجاور را انجام می‌دهد.",
      "note": "لایه انتقال (گزینه ۴) نیز کنترل جریان سرتاسری (End-to-End) انجام می‌دهد، اما در فایل منبع گزینه ۳ خط‌کشی شده است."
    },
    {
      "id": 668,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 164,
      "page": 21,
      "topic": "network-ip-subnetting",
      "question": "subnet یا زیرشبکه شامل کدام گزینه زیر می‌باشد؟",
      "options": [
        "توپولوژی شبکه",
        "مسیریاب‌ها",
        "server",
        "میزبان‌ها یا Host"
      ],
      "answer": 1,
      "explanation": "در معماری شبکه‌های گسترده (تننباوم)، زیرشبکه (Subnet) از دو جزء اصلی خطوط انتقال و عناصر راه‌گزینی (مسیریاب‌ها) تشکیل می‌شود."
    },
    {
      "id": 669,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 165,
      "page": 21,
      "topic": "physical-datalink",
      "question": "منظور از انتقال داده Full Duplex چیست؟",
      "options": [
        "مسیر داده‌ها فقط در یک جهت است.",
        "مسیر داده‌ها در دو جهت است اما نه به طور همزمان.",
        "مسیر داده‌ها در هر دو جهت است و به طور همزمان.",
        "مسیر داده‌ها چندگانه است اما فقط در یک جهت داده منتقل می‌شود."
      ],
      "answer": 2,
      "explanation": "در ارتباط تمام‌دوطرفه (Full Duplex)، انتقال داده می‌تواند همزمان در هر دو جهت بین فرستنده و گیرنده انجام شود."
    },
    {
      "id": 670,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 166,
      "page": 21,
      "topic": "osi-tcpip",
      "question": "«در صورتیکه انتقال یک فایل بزرگ به هر دلیلی قطع شود، ادامه انتقال بعد از رفع مشکل قطعی انجام می‌گیرد و نیازی به ارسال مجدد تمام فایل نیست.» این خدمات که مربوط به پروتکلی در لایه جلسه است چه نام دارد؟",
      "options": [
        "انتقال فایل",
        "همگام‌سازی",
        "مدیریت نشانه",
        "گفتگو"
      ],
      "answer": 1,
      "explanation": "لایه جلسه با درج نقاط بازرسی (Checkpoints) در جریان داده، قابلیت همگام‌سازی (Synchronization) را فراهم می‌کند تا پس از قطعی انتقال از آخرین نقطه معتبر ادامه یابد."
    },
    {
      "id": 671,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 167,
      "page": 21,
      "topic": "transport-layer",
      "question": "ویژگی پروتکل TCP در کدام گزینه آمده است؟",
      "options": [
        "با اعلام وصول است.",
        "برای انتقال صوت و تصویر مناسب است.",
        "در این پروتکل سرعت مهم‌تر از صحت است.",
        "غیرقابل اعتماد است."
      ],
      "answer": 0,
      "explanation": "TCP پروتکلی اتصال‌گرا، قابل‌اطمینان و با اعلام وصول (ACK) است؛ سایر گزینه‌ها ویژگی‌های پروتکل UDP هستند."
    },
    {
      "id": 672,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 168,
      "page": 21,
      "topic": "physical-datalink",
      "question": "کدام گزینه صحیح نیست؟",
      "options": [
        "کابل کواکسیال در گذشته در مسافت‌های طولانی استفاده می‌شده است.",
        "بیشتر بودن تعداد پیچ کابل جفت تابیده باعث افزایش تداخل در انتقال داده می‌شود.",
        "در فیبر نوری آشکارساز نور را به سیگنال الکتریکی تبدیل می‌کند.",
        "تعداد پیچ بیشتر انتقال را با سرعت بیشتری انجام می‌دهد."
      ],
      "answer": 1,
      "explanation": "افزایش تعداد پیچ‌ها در واحد طول کابل زوج تابیده باعث «کاهش» (نه افزایش) تداخل الکترومغناطیسی و هم‌شنوایی می‌شود.",
      "note": "در متن اصلی گزینه ۱ «کابل و سیال» به جای «کابل کواکسیال» تایپ شده است."
    },
    {
      "id": 673,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 169,
      "page": 22,
      "topic": "osi-tcpip",
      "question": "این شبکه بین سرورها و وسائل ذخیره‌سازی ارتباط برقرار می‌کند. این تعریف مربوط به کدام گزینه است؟",
      "options": [
        "MAN",
        "WLAN",
        "WAN",
        "SAN"
      ],
      "answer": 3,
      "explanation": "شبکه ذخیره‌سازی (SAN - Storage Area Network) شبکه‌ای پرسرعت و اختصاصی برای اتصال سرورها به دستگاه‌های ذخیره‌سازی است."
    },
    {
      "id": 674,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 170,
      "page": 22,
      "topic": "physical-datalink",
      "question": "مشکلات خطوط انتقال شامل کدام گزینه نیست؟",
      "options": [
        "انحراف",
        "اعوجاج",
        "اختلال",
        "تضعیف"
      ],
      "answer": 0,
      "explanation": "سه مشکل اصلی در خطوط انتقال عبارتند از: تضعیف (Attenuation)، اعوجاج (Distortion) و اختلال یا نویز (Noise)؛ «انحراف» جزو آن‌ها نیست.",
      "note": "در متن اصلی گزینه ۲ به صورت «اعرجاج» (اشتباه تایپی «اعوجاج») درج شده است."
    },
    {
      "id": 675,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 171,
      "page": 22,
      "topic": "physical-datalink",
      "question": "برای تصحیح خطای مودم‌های با سرعت بالاتر به هر نمونه بیت‌هایی اضافه می‌شود. این تکنیک چه نام دارد؟",
      "options": [
        "PCM",
        "CCITT",
        "TCM",
        "QAM"
      ],
      "answer": 2,
      "explanation": "TCM (Trellis Coded Modulation) تکنیک افزودن بیت‌های افزونگی برای کشف و تصحیح خطا در مودم‌های پرسرعت است."
    },
    {
      "id": 676,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 172,
      "page": 22,
      "topic": "physical-datalink",
      "question": "کدام یک از گزینه‌های زیر جزء پروتکل‌های لایه پیوند داده‌ها نیست؟",
      "options": [
        "کنترل ازدحام",
        "کنترل خطا",
        "کنترل جریان",
        "قاب‌بندی"
      ],
      "answer": 0,
      "explanation": "کنترل ازدحام (Congestion Control) مربوط به لایه‌های شبکه و انتقال است؛ قاب‌بندی، کنترل خطا و کنترل جریان از وظایف اصلی لایه پیوند داده هستند."
    },
    {
      "id": 677,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 173,
      "page": 22,
      "topic": "physical-datalink",
      "question": "در روش‌های تخصیص کانال ایستا چه معایبی وجود دارد؟",
      "options": [
        "پیاده‌سازی آن مشکل است.",
        "قابل پیاده‌سازی نیست.",
        "هزینه‌بر است.",
        "برای تعداد کاربران ثابت و کم مناسب است."
      ],
      "answer": 3,
      "explanation": "طبق کلید فایل منبع، گزینه ۴ انتخاب شده است؛ یعنی روش‌های ایستا تنها برای تعداد کاربران کم و ثابت مناسبند و در شبکه‌های با کاربران متغیر یا ترافیک انفجاری ناکارآمد می‌شوند."
    },
    {
      "id": 678,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 174,
      "page": 22,
      "topic": "wireless-network",
      "question": "در شبکه‌های بی‌سیم مشکل نمایان ایستگاه به چه دلیل رخ می‌دهد؟",
      "options": [
        "نزدیک بودن ایستگاه‌های بی‌سیم به یکدیگر",
        "دور بودن ایستگاه‌های بی‌سیم از یکدیگر",
        "کم بودن ایستگاه‌های بی‌سیم",
        "استفاده از پروتکل CSMA برای شبکه‌های بی‌سیم"
      ],
      "answer": 3,
      "explanation": "در شبکه‌های بی‌سیم به دلیل عدم کارایی شنود حامل در مبدأ (CSMA)، ایستگاه ممکن است به اشتباه گمان کند ارسال او باعث تداخل می‌شود (مشکل ایستگاه نمایان)."
    },
    {
      "id": 679,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 175,
      "page": 22,
      "topic": "network-ip-subnetting",
      "question": "برای آزمایش و رفع عیب در شبکه کدام پروتکل زیر استفاده می‌شود؟",
      "options": [
        "ICMP",
        "DHCP",
        "OSPF",
        "ARP"
      ],
      "answer": 0,
      "explanation": "پروتکل ICMP پیام‌های کنترلی و گزارش خطا را منتقل می‌کند و مبنای ابزارهای عیب‌یابی مانند ping است."
    },
    {
      "id": 680,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 176,
      "page": 22,
      "topic": "network-ip-subnetting",
      "question": "از چه روش خطایابی در پروتکل IP استفاده می‌شود؟",
      "options": [
        "کد توازن",
        "کد همینگ",
        "از هیچ روش خطایابی استفاده نمی‌شود.",
        "checksum"
      ],
      "answer": 3,
      "explanation": "پروتکل IPv4 از فیلد checksum در سرآیند خود برای بررسی صحت سرآیند بسته استفاده می‌کند."
    },
    {
      "id": 681,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 177,
      "page": 23,
      "topic": "routing",
      "question": "کدام گزینه معیار تعیین کوتاه‌ترین مسیر در الگوریتم مسیریابی «کوتاه‌ترین مسیر» نیست؟",
      "options": [
        "تعداد پرش‌ها",
        "حداکثر سرعت انتقال داده",
        "فاصله فیزیکی",
        "میانگین تأخیر صف‌بندی"
      ],
      "answer": 1,
      "explanation": "طبق کلید فایل منبع، «حداکثر سرعت انتقال داده» به‌عنوان معیاری که در این فهرست نیست انتخاب شده است (در برابر پرش‌ها، فاصله فیزیکی و تأخیر صف‌بندی)."
    },
    {
      "id": 682,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 178,
      "page": 23,
      "topic": "physical-datalink",
      "question": "در روش همینگ برای تصحیح 4 خطا کد شامل چند فاصله باید باشد؟",
      "options": [
        "6 فاصله",
        "5 فاصله",
        "7 فاصله",
        "9 فاصله"
      ],
      "answer": 3,
      "explanation": "فرمول حداقل فاصله همینگ برای تصحیح d بیت خطا برابر 2d + 1 است؛ لذا برای d = 4 فاصله برابر ۹ خواهد بود."
    },
    {
      "id": 683,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 179,
      "page": 23,
      "topic": "wireless-network",
      "question": "در مورد سیستم تلفن همراه کدام گزینه صحیح نیست؟",
      "options": [
        "فرکانس سلول‌های همسایه متفاوت است.",
        "فرآیند پاسکاری حدوداً 300 میلی‌ثانیه طول می‌کشد.",
        "هر سلول یک فرکانس خاص دارد.",
        "تلفن‌های نسل اول و دوم فاقد فن‌آوری پاسکاری نرم هستند."
      ],
      "answer": 2,
      "explanation": "هر سلول یک فرکانس کاملاً منحصربه‌فرد ندارد بلکه به‌دلیل استفاده مجدد از فرکانس (Frequency Reuse)، سلول‌های غیرهمسایه از فرکانس‌های مشابه استفاده می‌کنند."
    },
    {
      "id": 684,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 180,
      "page": 23,
      "topic": "physical-datalink",
      "question": "کدام گزینه یکی از روش‌های تسهیم‌سازی کانال را شامل نمی‌شود؟",
      "options": [
        "ADM",
        "TDM",
        "FDM",
        "WDM"
      ],
      "answer": 0,
      "explanation": "روش‌های اصلی تسهیم‌سازی کانال FDM، TDM و WDM هستند و ADM جزو آن‌ها نیست."
    },
    {
      "id": 685,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 181,
      "page": 23,
      "topic": "osi-tcpip",
      "question": "نام دیگر «سیستم انتهایی» چیست؟",
      "options": [
        "میزبان",
        "سرویس‌دهنده",
        "سوئیچ",
        "مسیریاب"
      ],
      "answer": 0,
      "explanation": "در کتاب کروز و راس، سیستم‌های انتهایی (End Systems) که برنامه‌های کاربردی روی آن‌ها اجرا می‌شوند، میزبان (Host) نیز نامیده می‌شوند."
    },
    {
      "id": 686,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 182,
      "page": 23,
      "topic": "physical-datalink",
      "question": "در ورودی سوئیچ‌های بسته‌ای از چه روش انتقالی استفاده می‌شود؟",
      "options": [
        "اندازه پنجره گیرنده",
        "انتقال به شیوه مسیریابی",
        "انتقال به شیوه ذخیره‌سازی و جلورانی",
        "طول صف گیرنده"
      ],
      "answer": 2,
      "explanation": "اکثر سوئیچ‌های بسته‌ای از روش ذخیره‌سازی و جلورانی (Store-and-Forward Transmission) استفاده می‌کنند و پس از دریافت کامل بسته آن را به لینک خروجی می‌فرستند."
    },
    {
      "id": 687,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 183,
      "page": 23,
      "topic": "physical-datalink",
      "question": "زمان مورد نیاز برای جلو بردن تمام بیت‌های بسته در لینک چه نام دارد؟",
      "options": [
        "تأخیر پردازش",
        "انتقال انتشار",
        "زمان انتقال",
        "تأخیر انتقال"
      ],
      "answer": 3,
      "explanation": "تأخیر انتقال (Transmission Delay) برابر L/R است و مدت زمانی است که طول می‌کشد تا تمام L بیت بسته بر روی لینک با نرخ ارسال R قرار گیرند."
    },
    {
      "id": 688,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 184,
      "page": 23,
      "topic": "physical-datalink",
      "question": "انتقال کل فریم‌ها از یک عنصر شبکه به یک عنصر شبکه مجاور کار کدام لایه است؟",
      "options": [
        "لایه انتقال",
        "لایه پیوند داده",
        "لایه فیزیکی",
        "لایه شبکه"
      ],
      "answer": 1,
      "explanation": "انتقال فریم‌ها بین دو گره مجاور (Hop-to-Hop) برعهده لایه پیوند داده (Data Link Layer) است."
    },
    {
      "id": 689,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 185,
      "page": 23,
      "topic": "application-layer",
      "question": "در کدام معماری حداقل اتکا به سرورهای اختصاصی در مراکز داده وجود دارد؟",
      "options": [
        "کلاینت سرور",
        "Coreiv",
        "p2p",
        "کلاینت سرور و Coreiv"
      ],
      "answer": 2,
      "explanation": "در معماری نظیربه‌نظیر (P2P - Peer-to-Peer)، کمترین اتکا یا هیچ اتکایی به سرورهای اختصاصی در مراکز داده وجود ندارد و همتاها مستقیماً با هم ارتباط برقرار می‌کنند.",
      "note": "عبارت «Coreiv» در گزینه‌های ۲ و ۴ احتمالاً خطای تایپی منبع است."
    },
    {
      "id": 690,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 186,
      "page": 24,
      "topic": "application-layer",
      "question": "در کاربرد ایمیل نیازمندی‌های اتلاف داده، بازده عملیاتی و حساسیت به زمان به ترتیب چگونه هستند؟",
      "options": [
        "بدون اتلاف – ارتجاعی – بله، چند دقیقه",
        "بدون اتلاف – ارتجاعی – خیر",
        "دارای تحمل خطا – ارتجاعی – خیر",
        "دارای تحمل خطا – ارتجاعی (چند کیلوبیت بر ثانیه) – خیر"
      ],
      "answer": 1,
      "explanation": "بر اساس جدول نیازمندی‌های کاربردهای شبکه‌ای کروز و راس، ایمیل نیازمند انتقال بدون اتلاف (No loss)، توان عملیاتی ارتجاعی (Elastic) است و حساسیت به زمان ندارد (خیر)."
    },
    {
      "id": 691,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 187,
      "page": 24,
      "topic": "application-layer",
      "question": "اولین دستور در پیام درخواست HTTP چیست؟",
      "options": [
        "GET",
        "PUT",
        "Host",
        "Connection"
      ],
      "answer": 0,
      "explanation": "در یک پیام درخواست رایج HTTP (طبق مثال کتاب کروز و راس)، خط اول (Request Line) معمولاً با متد GET شروع می‌شود."
    },
    {
      "id": 692,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 188,
      "page": 24,
      "topic": "application-layer",
      "question": "نام دیگر کش وب (Web Cache) چیست؟",
      "options": [
        "سرور پروکسی",
        "وب سرور",
        "کش سرور",
        "DNS سرور"
      ],
      "answer": 0,
      "explanation": "کش وب (Web Cache) که درخواست‌های HTTP را به‌جای سرور اصلی پاسخ می‌دهد، سرور پروکسی (Proxy Server) نیز نامیده می‌شود.",
      "note": "در متن اصلی «Web Cashe» تایپ شده است."
    },
    {
      "id": 693,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 189,
      "page": 24,
      "topic": "application-layer",
      "question": "یک پیام درخواست HTTP در چه صورتی پیام GET شرطی نامیده می‌شود؟",
      "options": [
        "در صورتیکه در ابتدای صفحه وب نام کاربری و رمز عبور درخواست شود.",
        "پیام درخواست از متد GET استفاده کند.",
        "پیام درخواست حاوی یک خط سرآیند If-Modified-Since باشد.",
        "پیام درخواست از متد GET استفاده کند و پیام درخواست حاوی یک خط سرآیند If-Modified-Since باشد."
      ],
      "answer": 3,
      "explanation": "یک پیام درخواست HTTP زمانی Conditional GET نامیده می‌شود که هم از متد GET استفاده کند و هم دارای خط سرآیند If-Modified-Since باشد."
    },
    {
      "id": 694,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 190,
      "page": 24,
      "topic": "application-layer",
      "question": "کدام گزینه در مورد BitTorrent صحیح است؟",
      "options": [
        "یک نرم‌افزار چت است.",
        "یک پروتکل کلاینت – سرور برای توزیع فایل است.",
        "یک پروتکل P2P برای توزیع فایل است.",
        "یک پروتکل ارسال داده است."
      ],
      "answer": 2,
      "explanation": "BitTorrent یک پروتکل محبوب نظیربه‌نظیر (P2P) برای توزیع فایل‌های حجیم میان گروهی از کاربران (Torrent) است."
    },
    {
      "id": 695,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 191,
      "page": 24,
      "topic": "transport-layer",
      "question": "آدرس سوکت چیست؟",
      "options": [
        "ترکیب آدرس IP و آدرس فیزیکی",
        "نام دیگر آدرس IP میزبان سرور",
        "ترکیب آدرس IP میزبان سرور و شماره پورت",
        "ترکیب آدرس سایت و آدرس IP میزبان سرور"
      ],
      "answer": 2,
      "explanation": "آدرس سوکت (Socket Address) حاصل ترکیب یک آدرس IP و یک شماره پورت (Port Number) است که یک فرایند را در شبکه به‌طور یکتا مشخص می‌کند."
    },
    {
      "id": 696,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 192,
      "page": 24,
      "topic": "transport-layer",
      "question": "بسط دادن تحویل میزبان به میزبان به تحویل فرایند به فرایند یعنی چه؟",
      "options": [
        "یعنی مولتی‌پلکس کردن لایه انتقال و دی‌مولتی‌پلکس کردن",
        "یعنی تحویل بسته به مقصد",
        "یعنی دریافت بسته از لایه کاربرد و تحویل آن به لایه شبکه",
        "یعنی تحویل دادن سالم بسته به مقصد"
      ],
      "answer": 0,
      "explanation": "در کتاب کروز و راس، گسترش تحویل میزبان‌به‌میزبان (لایه شبکه) به تحویل فرایندبه‌فرایند (لایه انتقال) همان مالتی‌پلکسینگ و دی‌مالتی‌پلکسینگ لایه انتقال است."
    },
    {
      "id": 697,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 193,
      "page": 25,
      "topic": "transport-layer",
      "question": "کدامیک از پروتکل‌های زیر کنترل ازدحام را انجام می‌دهند؟",
      "options": [
        "ICMP",
        "IP",
        "UDP",
        "TCP"
      ],
      "answer": 3,
      "explanation": "پروتکل TCP علاوه بر انتقال قابل‌اطمینان و کنترل جریان، سازوکار کنترل ازدحام (Congestion Control) سرتاسری را نیز پیاده‌سازی می‌کند."
    },
    {
      "id": 698,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 194,
      "page": 25,
      "topic": "transport-layer",
      "question": "اندازه شماره پورت مقصد در ساختار قطعه UDP چند بیتی است؟",
      "options": [
        "8",
        "16",
        "32",
        "24"
      ],
      "answer": 1,
      "explanation": "در سرآیند UDP، هر یک از فیلدهای پورت مبدأ و پورت مقصد ۱۶ بیتی هستند."
    },
    {
      "id": 699,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 195,
      "page": 25,
      "topic": "transport-layer",
      "question": "مجموع کنترلی UDP برای چه فراهم شده است؟",
      "options": [
        "کنترل کردن مجموع اندازه بسته و سرآیند بسته",
        "کنترل کردن اندازه سرآیند بسته",
        "تصحیح خطا",
        "تشخیص خطا"
      ],
      "answer": 3,
      "explanation": "فیلد Checksum (مجموع کنترلی) در UDP برای «تشخیص خطا» (Error Detection) در سرآیند و داده‌ها هنگام انتقال به کار می‌رود."
    },
    {
      "id": 700,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 196,
      "page": 25,
      "topic": "transport-layer",
      "question": "حداکثر اندازه قطعه (MSS) چگونه مشخص می‌شود؟",
      "options": [
        "در ابتدا با تعیین طول بزرگترین فریم لایه پیوند که می‌تواند توسط میزبان فرستنده ارسال شود، تعیین می‌گردد.",
        "در ابتدا با تعیین طول کوچکترین فریم لایه پیوند که می‌تواند توسط میزبان فرستنده ارسال شود، تعیین می‌گردد.",
        "در ابتدا با تعیین طول بزرگترین فریم لایه پیوند که می‌تواند توسط میزبان گیرنده ارسال شود، تعیین می‌گردد.",
        "در ابتدا با تعیین طول کوچکترین فریم لایه پیوند که می‌تواند توسط میزبان گیرنده ارسال شود، تعیین می‌گردد."
      ],
      "answer": 0,
      "explanation": "بر اساس متن کتاب کروز و راس، MSS معمولاً بر اساس طول بزرگترین فریم لایه پیوند (MTU) که میزبان فرستنده محلی می‌تواند ارسال کند و با کسر سرآیندهای TCP/IP تعیین می‌شود."
    },
    {
      "id": 701,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 197,
      "page": 25,
      "topic": "transport-layer",
      "question": "هنگام شروع اتصال TCP مقدار Cwnd معمولاً چند است؟",
      "options": [
        "مقدار 5 MSS",
        "مقدار 10 MSS",
        "مقدار کوچک 1 MSS",
        "مقدار کوچک 20 MSS"
      ],
      "answer": 2,
      "explanation": "در الگوریتم شروع آرام (Slow Start) در TCP کلاسیک (کتاب کروز و راس)، پنجره ازدحام (cwnd) معمولاً با مقدار اولیه کوچک 1 MSS آغاز می‌شود."
    },
    {
      "id": 702,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 198,
      "page": 25,
      "topic": "transport-layer",
      "question": "کدام سرویس بسته‌ها را «به ترتیب» به مقصد می‌رساند؟",
      "options": [
        "ATM CBR",
        "ATM ABR",
        "اینترنت TCP",
        "اینترنت UDP"
      ],
      "answer": 1,
      "explanation": "طبق کلید فایل منبع، گزینه ۲ (ATM ABR) خط‌کشی شده است که تحویل بسته‌ها را به‌ترتیب انجام می‌دهد.",
      "note": "علاوه بر ATM ABR، سرویس‌های ATM CBR و پروتکل اینترنتی TCP نیز بسته‌ها را به‌ترتیب به مقصد تحویل می‌دهند (تنها UDP تضمینی برای ترتیب ندارد)."
    },
    {
      "id": 703,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 199,
      "page": 25,
      "topic": "network-ip-subnetting",
      "question": "کدام گزینه جزو راه‌های سوئیچینگ نیست؟",
      "options": [
        "سوئیچینگ از طریق حافظه",
        "سوئیچینگ از طریق گذرگاه",
        "سوئیچینگ از طریق یک شبکه میانی",
        "سوئیچینگ از طریق پردازنده"
      ],
      "answer": 3,
      "explanation": "طبق کتاب کروز و راس، سه روش اصلی ساختار سوئیچینگ (Switching Fabric) در مسیریاب‌ها عبارتند از: از طریق حافظه، از طریق گذرگاه و از طریق شبکه ارتباطی میانی (Crossbar)."
    },
    {
      "id": 704,
      "exam": 8,
      "source": "soal 200..pdf",
      "qNum": 200,
      "page": 26,
      "topic": "network-ip-subnetting",
      "question": "کار «زمان‌بند بسته» در پورت خروجی چیست؟",
      "options": [
        "بسته‌ها را بر اساس مسیر خروجی صف‌بندی کند.",
        "زمان ارسال یک بسته از میان بسته‌هایی که برای انتقال در صف هستند را محاسبه نماید.",
        "یک بسته از میان بسته‌هایی که برای انتقال در صف هستند انتخاب نماید.",
        "بسته‌ها را از لحاظ امنیتی کنترل کند."
      ],
      "answer": 2,
      "explanation": "زمان‌بند بسته (Packet Scheduler) در پورت خروجی مسیریاب وظیفه دارد بر اساس سیاست صف‌بندی (مانند FIFO، Priority یا WFQ)، بسته بعدی را از میان بسته‌های منتظر در صف برای انتقال انتخاب کند."
    }
  ],
  "courseIntro": "شبکه و امنیت شبکه یکی از پرتکرارترین و امتیازآورترین دروس آزمون‌های استخدامی فناوری اطلاعات است و در ۴ روز اول برنامه مطالعاتی، ستون فقرات تسلط بر مفاهیم ارتباطی و دفاع سایبری شما را می‌سازد. با ترکیب آموزش مصور لایه‌ها و معماری‌ها، حل گام‌به‌گام مثال‌های محاسباتی (نایکوئیست، شانون، همینگ، سابنتینگ، TCP و رمزنگاری) و تمرین تست‌های استاندارد، می‌توانید بیشترین بازده و کمترین خطای محاسباتی را در جلسه آزمون کسب کنید."
};
