// کتابخانه نمودارهای برداری تعاملی (SVG) برای درس‌نامه‌های مصور
// هماهنگ با تم روشن/تاریک، فونت فارسی و قابلیت بزرگ‌نمایی (Lightbox)

window.LESSON_DIAGRAMS = {
  /* ==================== NETWORK & SECURITY ==================== */
  'osi-encapsulation': {
    id: 'osi-encapsulation',
    title: 'تطبیق مدل ۷ لایه OSI و TCP/IP همراه با کپسوله‌سازی (PDU)',
    caption: 'در فرستنده از لایه ۷ به ۱ هدر اضافه می‌شود (Encapsulation) و در گیرنده از لایه ۱ به ۷ برداشته می‌شود. رمز حفظ: D → S → P → F → B.',
    svg: `<svg viewBox="0 0 760 350" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arwBlue" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#2563eb"/>
        </marker>
      </defs>
      <text x="380" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="var(--text)">مقایسه لایه‌های OSI و TCP/IP و واحد داده (PDU)</text>
      <!-- Headers -->
      <text x="155" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-muted)">مدل ۷ لایه OSI</text>
      <text x="395" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-muted)">مدل ۴ لایه TCP/IP</text>
      <text x="595" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-muted)">واحد داده (PDU)</text>
      <!-- OSI 7 rows -->
      <g font-size="12" font-weight="700" text-anchor="middle">
        <rect x="45" y="60" width="220" height="34" rx="7" fill="#3b82f6" fill-opacity="0.18" stroke="#3b82f6" stroke-width="1.5"/>
        <text x="155" y="81" fill="var(--text)">7. Application (کاربرد)</text>
        <rect x="45" y="99" width="220" height="34" rx="7" fill="#3b82f6" fill-opacity="0.15" stroke="#3b82f6" stroke-width="1.5"/>
        <text x="155" y="120" fill="var(--text)">6. Presentation (ارائه)</text>
        <rect x="45" y="138" width="220" height="34" rx="7" fill="#3b82f6" fill-opacity="0.12" stroke="#3b82f6" stroke-width="1.5"/>
        <text x="155" y="159" fill="var(--text)">5. Session (نشست)</text>
        <rect x="45" y="177" width="220" height="34" rx="7" fill="#0d9488" fill-opacity="0.2" stroke="#0d9488" stroke-width="1.5"/>
        <text x="155" y="198" fill="var(--text)">4. Transport (انتقال)</text>
        <rect x="45" y="216" width="220" height="34" rx="7" fill="#f59e0b" fill-opacity="0.2" stroke="#f59e0b" stroke-width="1.5"/>
        <text x="155" y="237" fill="var(--text)">3. Network (شبکه - Router)</text>
        <rect x="45" y="255" width="220" height="34" rx="7" fill="#8b5cf6" fill-opacity="0.2" stroke="#8b5cf6" stroke-width="1.5"/>
        <text x="155" y="276" fill="var(--text)">2. Data Link (پیوند - Switch)</text>
        <rect x="45" y="294" width="220" height="34" rx="7" fill="#ef4444" fill-opacity="0.18" stroke="#ef4444" stroke-width="1.5"/>
        <text x="155" y="315" fill="var(--text)">1. Physical (فیزیکی - Hub)</text>
      </g>
      <!-- TCP/IP 4 blocks -->
      <g font-size="12" font-weight="800" text-anchor="middle">
        <rect x="305" y="60" width="180" height="112" rx="9" fill="#3b82f6" fill-opacity="0.22" stroke="#2563eb" stroke-width="2"/>
        <text x="395" y="112" fill="var(--text)">Application</text>
        <text x="395" y="130" font-size="10.5" font-weight="600" fill="var(--text-muted)">HTTP, DNS, FTP, SMTP</text>

        <rect x="305" y="177" width="180" height="34" rx="7" fill="#0d9488" fill-opacity="0.24" stroke="#0d9488" stroke-width="2"/>
        <text x="395" y="198" fill="var(--text)">Transport (TCP / UDP)</text>

        <rect x="305" y="216" width="180" height="34" rx="7" fill="#f59e0b" fill-opacity="0.24" stroke="#d97706" stroke-width="2"/>
        <text x="395" y="237" fill="var(--text)">Internet (IP / ICMP)</text>

        <rect x="305" y="255" width="180" height="73" rx="9" fill="#8b5cf6" fill-opacity="0.22" stroke="#7c3aed" stroke-width="2"/>
        <text x="395" y="288" fill="var(--text)">Network Access</text>
        <text x="395" y="306" font-size="10.5" font-weight="600" fill="var(--text-muted)">Ethernet, Wi-Fi, MAC</text>
      </g>
      <!-- PDUs -->
      <g font-size="12" font-weight="800" text-anchor="middle">
        <rect x="520" y="99" width="150" height="34" rx="17" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb" stroke-width="1.5"/>
        <text x="595" y="120" fill="var(--text)">Data (D)</text>
        <rect x="520" y="177" width="150" height="34" rx="17" fill="#0d9488" fill-opacity="0.18" stroke="#0d9488" stroke-width="1.5"/>
        <text x="595" y="198" fill="var(--text)">Segment (S)</text>
        <rect x="520" y="216" width="150" height="34" rx="17" fill="#d97706" fill-opacity="0.18" stroke="#d97706" stroke-width="1.5"/>
        <text x="595" y="237" fill="var(--text)">Packet (P)</text>
        <rect x="520" y="255" width="150" height="34" rx="17" fill="#7c3aed" fill-opacity="0.18" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="595" y="276" fill="var(--text)">Frame (F)</text>
        <rect x="520" y="294" width="150" height="34" rx="17" fill="#dc2626" fill-opacity="0.18" stroke="#dc2626" stroke-width="1.5"/>
        <text x="595" y="315" fill="var(--text)">Bit (B)</text>
      </g>
      <!-- Encapsulation vertical arrow -->
      <line x1="708" y1="74" x2="708" y2="316" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arwBlue)"/>
      <text x="726" y="195" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb" transform="rotate(90 726 195)">Encapsulation</text>
      <!-- Connectors -->
      <g stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="4 3">
        <line x1="265" y1="116" x2="305" y2="116"/><line x1="485" y1="116" x2="520" y2="116"/>
        <line x1="265" y1="194" x2="305" y2="194"/><line x1="485" y1="194" x2="520" y2="194"/>
        <line x1="265" y1="233" x2="305" y2="233"/><line x1="485" y1="233" x2="520" y2="233"/>
        <line x1="265" y1="272" x2="305" y2="272"/><line x1="485" y1="272" x2="520" y2="272"/>
        <line x1="265" y1="311" x2="305" y2="311"/><line x1="485" y1="311" x2="520" y2="311"/>
      </g>
    </svg>`
  },

  'collision-broadcast': {
    id: 'collision-broadcast',
    title: 'دامنه تصادم (Collision) و پخش همگانی (Broadcast) در هاب، سوئیچ و روتر',
    caption: 'هاب فقط ۱ دامنه تصادم و ۱ برودکست دارد. سوئیچ دامنه تصادم را جدا می‌کند اما برودکست مشترک است (مگر با VLAN). روتر هر دو را جدا می‌کند.',
    svg: `<svg viewBox="0 0 760 225" xmlns="http://www.w3.org/2000/svg">
      <!-- HUB -->
      <g transform="translate(20,18)">
        <rect width="220" height="190" rx="12" fill="var(--bg-subtle)" stroke="#ef4444" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="110" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#dc2626">هاب (Hub — لایه ۱)</text>
        <rect x="65" y="75" width="90" height="36" rx="8" fill="#ef4444" fill-opacity="0.22" stroke="#dc2626" stroke-width="1.8"/>
        <text x="110" y="98" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">HUB</text>
        <line x1="80" y1="111" x2="45" y2="145" stroke="var(--text-muted)" stroke-width="2"/>
        <line x1="110" y1="111" x2="110" y2="145" stroke="var(--text-muted)" stroke-width="2"/>
        <line x1="140" y1="111" x2="175" y2="145" stroke="var(--text-muted)" stroke-width="2"/>
        <circle cx="45" cy="150" r="8" fill="#64748b"/><circle cx="110" cy="150" r="8" fill="#64748b"/><circle cx="175" cy="150" r="8" fill="#64748b"/>
        <rect x="18" y="164" width="184" height="19" rx="6" fill="#dc2626" fill-opacity="0.14"/>
        <text x="110" y="177" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">1 Collision | 1 Broadcast</text>
      </g>
      <!-- SWITCH -->
      <g transform="translate(270,18)">
        <rect width="220" height="190" rx="12" fill="var(--bg-subtle)" stroke="#8b5cf6" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="110" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#7c3aed">سوئیچ (Switch — لایه ۲)</text>
        <rect x="55" y="70" width="110" height="36" rx="8" fill="#8b5cf6" fill-opacity="0.22" stroke="#7c3aed" stroke-width="1.8"/>
        <text x="110" y="93" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">SWITCH</text>
        <rect x="28" y="114" width="34" height="44" rx="6" fill="#10b981" fill-opacity="0.18" stroke="#10b981" stroke-width="1.4"/>
        <rect x="93" y="114" width="34" height="44" rx="6" fill="#10b981" fill-opacity="0.18" stroke="#10b981" stroke-width="1.4"/>
        <rect x="158" y="114" width="34" height="44" rx="6" fill="#10b981" fill-opacity="0.18" stroke="#10b981" stroke-width="1.4"/>
        <line x1="75" y1="106" x2="45" y2="142" stroke="#10b981" stroke-width="2"/>
        <line x1="110" y1="106" x2="110" y2="142" stroke="#10b981" stroke-width="2"/>
        <line x1="145" y1="106" x2="175" y2="142" stroke="#10b981" stroke-width="2"/>
        <circle cx="45" cy="147" r="7" fill="#0d9488"/><circle cx="110" cy="147" r="7" fill="#0d9488"/><circle cx="175" cy="147" r="7" fill="#0d9488"/>
        <rect x="18" y="164" width="184" height="19" rx="6" fill="#7c3aed" fill-opacity="0.14"/>
        <text x="110" y="177" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c3aed">N Collision | 1 Broadcast</text>
      </g>
      <!-- ROUTER -->
      <g transform="translate(520,18)">
        <rect width="220" height="190" rx="12" fill="var(--bg-subtle)" stroke="#0d9488" stroke-width="2"/>
        <text x="110" y="25" text-anchor="middle" font-size="13" font-weight="800" fill="#0d9488">روتر (Router — لایه ۳)</text>
        <circle cx="110" cy="86" r="26" fill="#0d9488" fill-opacity="0.22" stroke="#0d9488" stroke-width="2"/>
        <text x="110" y="90" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">ROUTER</text>
        <rect x="18" y="114" width="52" height="44" rx="7" fill="#2563eb" fill-opacity="0.18" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 2"/>
        <rect x="84" y="114" width="52" height="44" rx="7" fill="#f59e0b" fill-opacity="0.18" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4 2"/>
        <rect x="150" y="114" width="52" height="44" rx="7" fill="#10b981" fill-opacity="0.18" stroke="#059669" stroke-width="1.4" stroke-dasharray="4 2"/>
        <line x1="88" y1="101" x2="44" y2="140" stroke="#2563eb" stroke-width="2"/>
        <line x1="110" y1="112" x2="110" y2="140" stroke="#d97706" stroke-width="2"/>
        <line x1="132" y1="101" x2="176" y2="140" stroke="#059669" stroke-width="2"/>
        <text x="44" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">LAN A</text>
        <text x="110" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">LAN B</text>
        <text x="176" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">LAN C</text>
        <rect x="18" y="164" width="184" height="19" rx="6" fill="#0d9488" fill-opacity="0.16"/>
        <text x="110" y="177" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0d9488">N Collision | N Broadcast</text>
      </g>
    </svg>`
  },

  'subnetting-blocks': {
    id: 'subnetting-blocks',
    title: 'برش بصری زیرشبکه‌ها (Subnetting) روی 192.168.1.0/24',
    caption: 'با قرض گرفتن هر بیت از بخش میزبان، تعداد زیرشبکه‌ها دو برابر و اندازه هر بلوک نصف می‌شود. همیشه ۲ آدرس (شبکه و Broadcast) کم کنید.',
    svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <text x="380" y="24" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--text)">تقسیم 256 آدرس شبکه 192.168.1.0/24 به بلوک‌های مساوی</text>
      <!-- /24 -->
      <text x="64" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">/24</text>
      <rect x="105" y="44" width="620" height="32" rx="7" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb" stroke-width="1.8"/>
      <text x="415" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">.0 — .255  (256 IP | 254 میزبان معتبر)</text>
      <!-- /25 -->
      <text x="64" y="109" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">/25</text>
      <rect x="105" y="89" width="306" height="32" rx="7" fill="#0d9488" fill-opacity="0.22" stroke="#0d9488" stroke-width="1.6"/>
      <text x="258" y="109" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">.0 — .127  (126 Host)</text>
      <rect x="419" y="89" width="306" height="32" rx="7" fill="#0d9488" fill-opacity="0.14" stroke="#0d9488" stroke-width="1.6"/>
      <text x="572" y="109" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">.128 — .255  (126 Host)</text>
      <!-- /26 -->
      <text x="64" y="154" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">/26</text>
      <g font-size="10.8" font-weight="700" text-anchor="middle">
        <rect x="105" y="134" width="149" height="32" rx="6" fill="#7c3aed" fill-opacity="0.24" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="179" y="154" fill="var(--text)">.0 – .63 (62)</text>
        <rect x="262" y="134" width="149" height="32" rx="6" fill="#7c3aed" fill-opacity="0.15" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="336" y="154" fill="var(--text)">.64 – .127 (62)</text>
        <rect x="419" y="134" width="149" height="32" rx="6" fill="#7c3aed" fill-opacity="0.24" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="493" y="154" fill="var(--text)">.128 – .191 (62)</text>
        <rect x="576" y="134" width="149" height="32" rx="6" fill="#7c3aed" fill-opacity="0.15" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="650" y="154" fill="var(--text)">.192 – .255 (62)</text>
      </g>
      <!-- Formula note -->
      <rect x="105" y="179" width="620" height="28" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
      <text x="415" y="197" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">فرمول سریع: h = 32 − Prefix  |  Block = 2ʰ  |  Valid Hosts = 2ʰ − 2  |  Subnets = 2ˢ</text>
    </svg>`
  },

  'tcp-handshake': {
    id: 'tcp-handshake',
    title: 'دست‌تکانی سه‌مرحله‌ای برقراری اتصال در TCP (3-Way Handshake)',
    caption: 'Client و Server شماره ترتیب‌های اولیه (ISN) را مبادله می‌کنند تا اتصال تمام‌دوطرفه و مطمئن قبل از ارسال داده برقرار شود.',
    svg: `<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arwTeal" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#0d9488"/></marker>
        <marker id="arwOrg" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#ea580c"/></marker>
      </defs>
      <!-- Actors -->
      <rect x="120" y="14" width="140" height="36" rx="10" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb" stroke-width="2"/>
      <text x="190" y="37" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">Client (کلاینت)</text>
      <rect x="500" y="14" width="140" height="36" rx="10" fill="#0d9488" fill-opacity="0.2" stroke="#0d9488" stroke-width="2"/>
      <text x="570" y="37" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">Server (سرور)</text>
      <!-- Lifelines -->
      <line x1="190" y1="50" x2="190" y2="235" stroke="var(--border-strong)" stroke-width="2.5" stroke-dasharray="6 4"/>
      <line x1="570" y1="50" x2="570" y2="235" stroke="var(--border-strong)" stroke-width="2.5" stroke-dasharray="6 4"/>
      <!-- Step 1 -->
      <line x1="195" y1="78" x2="562" y2="112" stroke="#0d9488" stroke-width="2.5" marker-end="url(#arwTeal)"/>
      <rect x="295" y="70" width="175" height="24" rx="6" fill="var(--bg-elevated)" stroke="#0d9488"/>
      <text x="382" y="86" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0d9488">1) SYN = 1, Seq = x</text>
      <text x="115" y="86" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-muted)">SYN_SENT</text>
      <!-- Step 2 -->
      <line x1="565" y1="126" x2="198" y2="160" stroke="#ea580c" stroke-width="2.5" marker-end="url(#arwOrg)"/>
      <rect x="275" y="118" width="215" height="24" rx="6" fill="var(--bg-elevated)" stroke="#ea580c"/>
      <text x="382" y="134" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ea580c">2) SYN=1, ACK=1, Seq=y, Ack=x+1</text>
      <text x="646" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-muted)">SYN_RCVD</text>
      <!-- Step 3 -->
      <line x1="195" y1="176" x2="562" y2="210" stroke="#0d9488" stroke-width="2.5" marker-end="url(#arwTeal)"/>
      <rect x="285" y="168" width="195" height="24" rx="6" fill="var(--bg-elevated)" stroke="#0d9488"/>
      <text x="382" y="184" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0d9488">3) ACK=1, Seq=x+1, Ack=y+1</text>
      <!-- Established badge -->
      <rect x="305" y="213" width="150" height="25" rx="12" fill="#16a34a" fill-opacity="0.2" stroke="#16a34a" stroke-width="1.5"/>
      <text x="380" y="229" text-anchor="middle" font-size="11" font-weight="800" fill="#16a34a">ESTABLISHED ✓</text>
    </svg>`
  },

  'firewall-dmz': {
    id: 'firewall-dmz',
    title: 'معماری دفاع در عمق شبکه با فایروال و منطقه بی‌طرف (DMZ)',
    caption: 'سرورهای عمومی (Web/Mail/DNS) در DMZ ایزوله می‌شوند تا در صورت نفوذ، دسترسی مستقیم به شبکه داخلی (LAN) و پایگاه داده ممکن نباشد.',
    svg: `<svg viewBox="0 0 760 215" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arwNet" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#64748b"/></marker>
      </defs>
      <!-- Internet -->
      <ellipse cx="78" cy="105" rx="56" ry="38" fill="#ef4444" fill-opacity="0.16" stroke="#dc2626" stroke-width="2"/>
      <text x="78" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">اینترنت</text>
      <text x="78" y="118" text-anchor="middle" font-size="10" fill="var(--text-muted)">(Untrusted)</text>
      <!-- Ext FW -->
      <rect x="168" y="55" width="76" height="100" rx="10" fill="#f59e0b" fill-opacity="0.22" stroke="#d97706" stroke-width="2"/>
      <text x="206" y="101" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text)">فایروال</text>
      <text x="206" y="117" text-anchor="middle" font-size="10" font-weight="700" fill="#d97706">خارجی</text>
      <!-- DMZ -->
      <rect x="280" y="24" width="180" height="162" rx="14" fill="#2563eb" fill-opacity="0.12" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 4"/>
      <text x="370" y="45" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb">DMZ (منطقه بی‌طرف)</text>
      <rect x="298" y="60" width="144" height="32" rx="7" fill="var(--bg-elevated)" stroke="#2563eb"/>
      <text x="370" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">Web Server (HTTP/S)</text>
      <rect x="298" y="100" width="144" height="32" rx="7" fill="var(--bg-elevated)" stroke="#2563eb"/>
      <text x="370" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">Mail / Relay Server</text>
      <rect x="298" y="140" width="144" height="32" rx="7" fill="var(--bg-elevated)" stroke="#2563eb"/>
      <text x="370" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">Public DNS Server</text>
      <!-- Int FW + IPS -->
      <rect x="496" y="55" width="84" height="100" rx="10" fill="#0d9488" fill-opacity="0.22" stroke="#0d9488" stroke-width="2"/>
      <text x="538" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text)">فایروال داخلی</text>
      <text x="538" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0d9488">+ IPS</text>
      <!-- LAN -->
      <rect x="614" y="42" width="126" height="126" rx="14" fill="#16a34a" fill-opacity="0.14" stroke="#16a34a" stroke-width="2"/>
      <text x="677" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="#16a34a">شبکه داخلی (LAN)</text>
      <rect x="628" y="84" width="98" height="30" rx="7" fill="var(--bg-elevated)" stroke="#16a34a"/>
      <text x="677" y="103" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">کاربران سازمانی</text>
      <rect x="628" y="122" width="98" height="30" rx="7" fill="var(--bg-elevated)" stroke="#16a34a"/>
      <text x="677" y="141" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">Database (محرمانه)</text>
      <!-- Links -->
      <line x1="134" y1="105" x2="164" y2="105" stroke="#64748b" stroke-width="2.5" marker-end="url(#arwNet)"/>
      <line x1="244" y1="105" x2="276" y2="105" stroke="#64748b" stroke-width="2.5" marker-end="url(#arwNet)"/>
      <line x1="460" y1="105" x2="492" y2="105" stroke="#64748b" stroke-width="2.5" marker-end="url(#arwNet)"/>
      <line x1="580" y1="105" x2="610" y2="105" stroke="#64748b" stroke-width="2.5" marker-end="url(#arwNet)"/>
    </svg>`
  },

  'crypto-signature': {
    id: 'crypto-signature',
    title: 'فرآیند امضای دیجیتال (تضمین تمامیت، اصالت و انکارناپذیری)',
    caption: 'فرستنده با کلید خصوصی خودش روی هش پیام امضا می‌زند و گیرنده با کلید عمومی فرستنده صحت امضا را بررسی می‌کند.',
    svg: `<svg viewBox="0 0 760 205" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arwP" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#7c3aed"/></marker>
      </defs>
      <rect x="20" y="20" width="320" height="165" rx="14" fill="var(--bg-subtle)" stroke="#7c3aed" stroke-width="1.8"/>
      <text x="180" y="42" text-anchor="middle" font-size="12.5" font-weight="800" fill="#7c3aed">فرستنده (Sender)</text>
      <rect x="42" y="60" width="90" height="36" rx="8" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb"/>
      <text x="87" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">پیام اصلی</text>
      <rect x="160" y="60" width="76" height="36" rx="8" fill="#f59e0b" fill-opacity="0.2" stroke="#d97706"/>
      <text x="198" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">Hash</text>
      <rect x="148" y="122" width="166" height="44" rx="8" fill="#7c3aed" fill-opacity="0.2" stroke="#7c3aed"/>
      <text x="231" y="141" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--text)">رمز با کلید خصوصی فرستنده</text>
      <text x="231" y="157" text-anchor="middle" font-size="10" fill="#7c3aed">→ تولید امضای دیجیتال</text>
      <line x1="132" y1="78" x2="156" y2="78" stroke="#7c3aed" stroke-width="2" marker-end="url(#arwP)"/>
      <line x1="198" y1="96" x2="198" y2="118" stroke="#7c3aed" stroke-width="2" marker-end="url(#arwP)"/>

      <!-- Channel -->
      <line x1="340" y1="102" x2="416" y2="102" stroke="#0d9488" stroke-width="3" marker-end="url(#arwP)"/>
      <text x="378" y="92" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0d9488">پیام + امضا</text>

      <rect x="420" y="20" width="320" height="165" rx="14" fill="var(--bg-subtle)" stroke="#0d9488" stroke-width="1.8"/>
      <text x="580" y="42" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0d9488">گیرنده (Receiver)</text>
      <rect x="444" y="60" width="110" height="36" rx="8" fill="#f59e0b" fill-opacity="0.2" stroke="#d97706"/>
      <text x="499" y="82" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--text)">محاسبه هش جدید</text>
      <rect x="444" y="122" width="160" height="44" rx="8" fill="#0d9488" fill-opacity="0.2" stroke="#0d9488"/>
      <text x="524" y="141" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--text)">رمزگشایی با کلید عمومی</text>
      <text x="524" y="157" text-anchor="middle" font-size="10" fill="#0d9488">فرستنده ← هش اصلی</text>
      <rect x="630" y="82" width="90" height="52" rx="10" fill="#16a34a" fill-opacity="0.2" stroke="#16a34a" stroke-width="1.8"/>
      <text x="675" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#16a34a">مقایسه ==</text>
      <text x="675" y="121" text-anchor="middle" font-size="10" fill="var(--text)">معتبر ✓</text>
      <line x1="554" y1="78" x2="626" y2="98" stroke="#16a34a" stroke-width="1.8" marker-end="url(#arwP)"/>
      <line x1="604" y1="144" x2="626" y2="118" stroke="#16a34a" stroke-width="1.8" marker-end="url(#arwP)"/>
    </svg>`
  },

  /* ==================== DATA SECURITY ==================== */
  'cia-triad': {
    id: 'cia-triad',
    title: 'مثلث طلایی امنیت اطلاعات (CIA Triad)',
    caption: 'تمام کنترل‌ها و حملات امنیتی در نهایت یکی از سه ضلع محرمانگی، یکپارچگی یا در دسترس‌پذیری را هدف می‌گیرند.',
    svg: `<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg">
      <polygon points="380,28 190,210 570,210" fill="#0d9488" fill-opacity="0.1" stroke="#0d9488" stroke-width="3"/>
      <circle cx="380" cy="148" r="34" fill="var(--bg-elevated)" stroke="#0d9488" stroke-width="2"/>
      <text x="380" y="145" text-anchor="middle" font-size="12" font-weight="900" fill="#0d9488">CIA</text>
      <text x="380" y="160" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-muted)">اصول امنیت</text>
      <!-- Top: C -->
      <rect x="275" y="10" width="210" height="46" rx="12" fill="#2563eb" fill-opacity="0.18" stroke="#2563eb" stroke-width="1.8"/>
      <text x="380" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb">محرمانگی (Confidentiality)</text>
      <text x="380" y="47" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">رمزنگاری، کنترل دسترسی • ضد استراق سمع</text>
      <!-- Bottom Right: I -->
      <rect x="495" y="186" width="235" height="48" rx="12" fill="#16a34a" fill-opacity="0.18" stroke="#16a34a" stroke-width="1.8"/>
      <text x="612" y="207" text-anchor="middle" font-size="12" font-weight="800" fill="#16a34a">یکپارچگی (Integrity)</text>
      <text x="612" y="224" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">هش (SHA-256)، امضای دیجیتال • ضد دستکاری</text>
      <!-- Bottom Left: A -->
      <rect x="30" y="186" width="235" height="48" rx="12" fill="#ea580c" fill-opacity="0.18" stroke="#ea580c" stroke-width="1.8"/>
      <text x="147" y="207" text-anchor="middle" font-size="12" font-weight="800" fill="#ea580c">در دسترس‌پذیری (Availability)</text>
      <text x="147" y="224" text-anchor="middle" font-size="10.2" fill="var(--text-muted)">RAID، بکاپ، ضد DDoS • تداوم سرویس</text>
    </svg>`
  },

  'symmetric-asymmetric': {
    id: 'symmetric-asymmetric',
    title: 'مقایسه رمزنگاری متقارن (AES) و نامتقارن (RSA)',
    caption: 'رمزنگاری متقارن بسیار سریع‌تر است (برای داده حجیم) و نامتقارن مشکل تبادل کلید را حل می‌کند (برای امضا و تبادل کلید جلسه).',
    svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <!-- Symmetric -->
      <rect x="20" y="16" width="345" height="188" rx="14" fill="var(--bg-subtle)" stroke="#0d9488" stroke-width="1.8"/>
      <text x="192" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="#0d9488">رمزنگاری متقارن (Symmetric)</text>
      <text x="192" y="58" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">مثال: AES, DES, 3DES, ChaCha20 — بسیار سریع</text>
      <rect x="44" y="88" width="84" height="40" rx="8" fill="#0d9488" fill-opacity="0.2" stroke="#0d9488"/>
      <text x="86" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">رمزگذاری</text>
      <rect x="256" y="88" width="84" height="40" rx="8" fill="#0d9488" fill-opacity="0.2" stroke="#0d9488"/>
      <text x="298" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">رمزگشایی</text>
      <line x1="128" y1="108" x2="256" y2="108" stroke="#0d9488" stroke-width="2.5"/>
      <rect x="144" y="142" width="96" height="34" rx="17" fill="#f59e0b" fill-opacity="0.22" stroke="#d97706" stroke-width="1.5"/>
      <text x="192" y="163" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text)">🔑 ۱ کلید مشترک</text>
      <line x1="86" y1="128" x2="152" y2="150" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 2"/>
      <line x1="298" y1="128" x2="232" y2="150" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 2"/>

      <!-- Asymmetric -->
      <rect x="395" y="16" width="345" height="188" rx="14" fill="var(--bg-subtle)" stroke="#7c3aed" stroke-width="1.8"/>
      <text x="567" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="#7c3aed">رمزنگاری نامتقارن (Asymmetric)</text>
      <text x="567" y="58" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">مثال: RSA, ECC, Diffie-Hellman — ایمن برای تبادل کلید</text>
      <rect x="419" y="88" width="84" height="40" rx="8" fill="#7c3aed" fill-opacity="0.2" stroke="#7c3aed"/>
      <text x="461" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">رمزگذاری</text>
      <rect x="631" y="88" width="84" height="40" rx="8" fill="#7c3aed" fill-opacity="0.2" stroke="#7c3aed"/>
      <text x="673" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">رمزگشایی</text>
      <line x1="503" y1="108" x2="631" y2="108" stroke="#7c3aed" stroke-width="2.5"/>
      <rect x="414" y="142" width="118" height="34" rx="17" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb" stroke-width="1.5"/>
      <text x="473" y="163" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--text)">کلید عمومی گیرنده</text>
      <rect x="602" y="142" width="118" height="34" rx="17" fill="#dc2626" fill-opacity="0.18" stroke="#dc2626" stroke-width="1.5"/>
      <text x="661" y="163" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--text)">کلید خصوصی گیرنده</text>
      <line x1="461" y1="128" x2="468" y2="142" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="673" y1="128" x2="665" y2="142" stroke="#dc2626" stroke-width="1.5"/>
    </svg>`
  },

  'siem-soc-flow': {
    id: 'siem-soc-flow',
    title: 'جریان جمع‌آوری لاگ و تحلیل رخداد در SIEM و SOC',
    caption: 'لاگ‌های پراکنده از تجهیزات شبکه و سرورها در SIEM تجمیع، نرمال‌سازی و هم‌بستگی (Correlation) شده و برای تیم SOC هشدار تولید می‌کنند.',
    svg: `<svg viewBox="0 0 760 155" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arwS" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#0d9488"/></marker>
      </defs>
      <g font-size="11.2" font-weight="700" text-anchor="middle">
        <rect x="18" y="34" width="130" height="86" rx="12" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb" stroke-width="1.8"/>
        <text x="83" y="64" fill="var(--text)">منابع لاگ</text>
        <text x="83" y="83" font-size="10" fill="var(--text-muted)">Firewall, IDS, OS</text>
        <text x="83" y="100" font-size="10" fill="var(--text-muted)">DB, Web Apps</text>

        <rect x="196" y="34" width="144" height="86" rx="12" fill="#0d9488" fill-opacity="0.18" stroke="#0d9488" stroke-width="1.8"/>
        <text x="268" y="64" fill="var(--text)">تجمیع و نرمال‌سازی</text>
        <text x="268" y="84" font-size="10" fill="var(--text-muted)">Syslog / Agent</text>
        <text x="268" y="100" font-size="10" fill="var(--text-muted)">Parse & Enrich</text>

        <rect x="388" y="34" width="160" height="86" rx="12" fill="#7c3aed" fill-opacity="0.18" stroke="#7c3aed" stroke-width="1.8"/>
        <text x="468" y="64" fill="var(--text)">موتور SIEM</text>
        <text x="468" y="84" font-size="10" fill="var(--text-muted)">Correlation Rules</text>
        <text x="468" y="100" font-size="10" fill="var(--text-muted)">Threat Detection</text>

        <rect x="596" y="34" width="146" height="86" rx="12" fill="#ea580c" fill-opacity="0.18" stroke="#ea580c" stroke-width="1.8"/>
        <text x="669" y="64" fill="var(--text)">تیم SOC و پاسخ</text>
        <text x="669" y="84" font-size="10" fill="var(--text-muted)">Alert Triage</text>
        <text x="669" y="100" font-size="10" fill="var(--text-muted)">Incident Response</text>
      </g>
      <line x1="148" y1="77" x2="192" y2="77" stroke="#0d9488" stroke-width="2.5" marker-end="url(#arwS)"/>
      <line x1="340" y1="77" x2="384" y2="77" stroke="#0d9488" stroke-width="2.5" marker-end="url(#arwS)"/>
      <line x1="548" y1="77" x2="592" y2="77" stroke="#0d9488" stroke-width="2.5" marker-end="url(#arwS)"/>
    </svg>`
  },

  /* ==================== DATABASE ==================== */
  'db-three-schema': {
    id: 'db-three-schema',
    title: 'معماری سه‌سطحی ANSI/SPARC و استقلال داده‌ها',
    caption: 'تغییر در سطح داخلی بدون تغییر در طرح مفهومی = استقلال فیزیکی. تغییر در سطح مفهومی بدون تغییر در دیدهای خارجی = استقلال منطقی.',
    svg: `<svg viewBox="0 0 760 265" xmlns="http://www.w3.org/2000/svg">
      <g font-weight="700" text-anchor="middle">
        <!-- External -->
        <rect x="90" y="16" width="160" height="44" rx="10" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb" stroke-width="1.8"/>
        <text x="170" y="42" font-size="12" fill="var(--text)">دید خارجی ۱ (کاربر A)</text>
        <rect x="300" y="16" width="160" height="44" rx="10" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb" stroke-width="1.8"/>
        <text x="380" y="42" font-size="12" fill="var(--text)">دید خارجی ۲ (کاربر B)</text>
        <rect x="510" y="16" width="160" height="44" rx="10" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb" stroke-width="1.8"/>
        <text x="590" y="42" font-size="12" fill="var(--text)">دید خارجی ۳ (گزارش)</text>
        <!-- Logical Independence -->
        <line x1="80" y1="78" x2="680" y2="78" stroke="#0d9488" stroke-width="2" stroke-dasharray="6 4"/>
        <rect x="260" y="66" width="240" height="22" rx="11" fill="var(--bg-elevated)" stroke="#0d9488"/>
        <text x="380" y="81" font-size="10.5" fill="#0d9488">استقلال منطقی داده (Logical Independence)</text>
        <!-- Conceptual -->
        <rect x="130" y="102" width="500" height="46" rx="12" fill="#ea580c" fill-opacity="0.2" stroke="#ea580c" stroke-width="2"/>
        <text x="380" y="129" font-size="13" fill="var(--text)">سطح مفهومی / منطقی (Conceptual Schema)</text>
        <!-- Physical Independence -->
        <line x1="80" y1="166" x2="680" y2="166" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6 4"/>
        <rect x="252" y="154" width="256" height="22" rx="11" fill="var(--bg-elevated)" stroke="#7c3aed"/>
        <text x="380" y="169" font-size="10.5" fill="#7c3aed">استقلال فیزیکی داده (Physical Independence)</text>
        <!-- Internal -->
        <rect x="130" y="188" width="500" height="38" rx="12" fill="#7c3aed" fill-opacity="0.2" stroke="#7c3aed" stroke-width="2"/>
        <text x="380" y="211" font-size="12.5" fill="var(--text)">سطح داخلی / فیزیکی (Internal Schema: Index, B+Tree)</text>
        <!-- Storage -->
        <rect x="230" y="234" width="300" height="24" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="380" y="250" font-size="11" fill="var(--text-muted)">💾 ذخیره‌سازی واقعی روی دیسک</text>
      </g>
    </svg>`
  },

  'db-normalization': {
    id: 'db-normalization',
    title: 'مسیر نرمال‌سازی جداول از UNF تا BCNF',
    caption: 'در هر گام یک نوع ناهنجاری وابستگی تابعی حذف می‌شود تا افزونگی و خطاهای درج/حذف/ویرایش از بین بروند.',
    svg: `<svg viewBox="0 0 760 155" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arwDB" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#ea580c"/></marker></defs>
      <g text-anchor="middle" font-weight="700">
        <rect x="16" y="28" width="122" height="96" rx="12" fill="#ef4444" fill-opacity="0.16" stroke="#dc2626" stroke-width="1.8"/>
        <text x="77" y="56" font-size="14" fill="#dc2626">1NF</text>
        <text x="77" y="78" font-size="10.5" fill="var(--text)">حذف گروه‌های</text>
        <text x="77" y="95" font-size="10.5" fill="var(--text)">تکراری و مقادیر</text>
        <text x="77" y="112" font-size="10.5" fill="var(--text)">چندگانه (اتمیک)</text>

        <rect x="172" y="28" width="128" height="96" rx="12" fill="#f59e0b" fill-opacity="0.18" stroke="#d97706" stroke-width="1.8"/>
        <text x="236" y="56" font-size="14" fill="#d97706">2NF</text>
        <text x="236" y="78" font-size="10.5" fill="var(--text)">حذف وابستگی</text>
        <text x="236" y="95" font-size="10.5" fill="var(--text)">جزئی (Partial)</text>
        <text x="236" y="112" font-size="10.5" fill="var(--text)">به کلید مرکب</text>

        <rect x="334" y="28" width="128" height="96" rx="12" fill="#0d9488" fill-opacity="0.18" stroke="#0d9488" stroke-width="1.8"/>
        <text x="398" y="56" font-size="14" fill="#0d9488">3NF</text>
        <text x="398" y="78" font-size="10.5" fill="var(--text)">حذف وابستگی</text>
        <text x="398" y="95" font-size="10.5" fill="var(--text)">تعدی (Transitive)</text>
        <text x="398" y="112" font-size="10.5" fill="var(--text)">بین صفات غیرکلید</text>

        <rect x="496" y="28" width="128" height="96" rx="12" fill="#2563eb" fill-opacity="0.18" stroke="#2563eb" stroke-width="1.8"/>
        <text x="560" y="56" font-size="14" fill="#2563eb">BCNF</text>
        <text x="560" y="78" font-size="10.5" fill="var(--text)">سمت چپ هر FD</text>
        <text x="560" y="95" font-size="10.5" fill="var(--text)">باید حتماً یک</text>
        <text x="560" y="112" font-size="10.5" fill="var(--text)">ابَرکلید باشد</text>

        <rect x="658" y="28" width="88" height="96" rx="12" fill="#7c3aed" fill-opacity="0.18" stroke="#7c3aed" stroke-width="1.8"/>
        <text x="702" y="56" font-size="13.5" fill="#7c3aed">4NF</text>
        <text x="702" y="80" font-size="10" fill="var(--text)">حذف وابستگی</text>
        <text x="702" y="96" font-size="10" fill="var(--text)">چندمقداری</text>
        <text x="702" y="112" font-size="10" fill="var(--text)">(MVD)</text>
      </g>
      <line x1="138" y1="76" x2="168" y2="76" stroke="#ea580c" stroke-width="2.2" marker-end="url(#arwDB)"/>
      <line x1="300" y1="76" x2="330" y2="76" stroke="#ea580c" stroke-width="2.2" marker-end="url(#arwDB)"/>
      <line x1="462" y1="76" x2="492" y2="76" stroke="#ea580c" stroke-width="2.2" marker-end="url(#arwDB)"/>
      <line x1="624" y1="76" x2="654" y2="76" stroke="#ea580c" stroke-width="2.2" marker-end="url(#arwDB)"/>
    </svg>`
  },

  'db-tx-states': {
    id: 'db-tx-states',
    title: 'نمودار انتقال وضعیت یک تراکنش (Transaction States)',
    caption: 'تراکنش تنها زمانی ماندگار (Durable) می‌شود که از Partially Committed با موفقیت به Committed برسد؛ در غیر این صورت Rollback/Aborted می‌شود.',
    svg: `<svg viewBox="0 0 760 225" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arwTx" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#475569"/></marker>
      </defs>
      <g font-size="12" font-weight="800" text-anchor="middle">
        <rect x="40" y="34" width="130" height="44" rx="22" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb" stroke-width="2"/>
        <text x="105" y="61" fill="var(--text)">Active (فعال)</text>

        <rect x="275" y="34" width="190" height="44" rx="22" fill="#f59e0b" fill-opacity="0.2" stroke="#d97706" stroke-width="2"/>
        <text x="370" y="61" fill="var(--text)">Partially Committed</text>

        <rect x="570" y="34" width="150" height="44" rx="22" fill="#16a34a" fill-opacity="0.22" stroke="#16a34a" stroke-width="2"/>
        <text x="645" y="61" fill="#16a34a">Committed ✓</text>

        <rect x="195" y="142" width="145" height="44" rx="22" fill="#ef4444" fill-opacity="0.2" stroke="#dc2626" stroke-width="2"/>
        <text x="267" y="169" fill="#dc2626">Failed (ناموفق)</text>

        <rect x="445" y="142" width="165" height="44" rx="22" fill="#64748b" fill-opacity="0.2" stroke="#475569" stroke-width="2"/>
        <text x="527" y="169" fill="var(--text)">Aborted (لغو/بازگشت)</text>
      </g>
      <line x1="170" y1="56" x2="270" y2="56" stroke="#475569" stroke-width="2.2" marker-end="url(#arwTx)"/>
      <text x="220" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-muted)">آخرین دستور</text>
      <line x1="465" y1="56" x2="565" y2="56" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arwTx)"/>
      <text x="515" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#16a34a">ثبت لاگ و دیسک</text>
      <line x1="125" y1="78" x2="230" y2="140" stroke="#dc2626" stroke-width="2" marker-end="url(#arwTx)"/>
      <line x1="355" y1="78" x2="295" y2="140" stroke="#dc2626" stroke-width="2" marker-end="url(#arwTx)"/>
      <text x="160" y="122" text-anchor="middle" font-size="10" fill="#dc2626">خطا</text>
      <line x1="340" y1="164" x2="440" y2="164" stroke="#475569" stroke-width="2.2" marker-end="url(#arwTx)"/>
      <text x="390" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-muted)">Rollback / Undo</text>
      <text x="380" y="210" text-anchor="middle" font-size="10.8" fill="var(--text-muted)">پس از Commit یا Abort ← تراکنش وارد حالت Terminated (خاتمه) می‌شود.</text>
    </svg>`
  },

  /* ==================== OPERATING SYSTEMS ==================== */
  'os-process-states': {
    id: 'os-process-states',
    title: 'مدل ۷ حالته وضعیت فرآیندها (همراه با حالت‌های تعلیق Swap)',
    caption: 'انتقال از دیسک به RAM توسط زمان‌بند بلندمدت/میان‌مدت، و انتخاب از Ready برای اجرا روی CPU توسط زمان‌بند کوتاه‌مدت انجام می‌شود.',
    svg: `<svg viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arwOS" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#7c3aed"/></marker>
      </defs>
      <g font-size="11.5" font-weight="800" text-anchor="middle">
        <rect x="20" y="42" width="90" height="40" rx="10" fill="#64748b" fill-opacity="0.2" stroke="#475569" stroke-width="1.8"/>
        <text x="65" y="66" fill="var(--text)">New</text>

        <rect x="170" y="42" width="120" height="40" rx="10" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb" stroke-width="1.8"/>
        <text x="230" y="66" fill="var(--text)">Ready (RAM)</text>

        <rect x="370" y="42" width="125" height="40" rx="10" fill="#16a34a" fill-opacity="0.22" stroke="#16a34a" stroke-width="2"/>
        <text x="432" y="66" fill="#16a34a">Running (CPU)</text>

        <rect x="580" y="42" width="110" height="40" rx="10" fill="#0f172a" fill-opacity="0.14" stroke="#334155" stroke-width="1.8"/>
        <text x="635" y="66" fill="var(--text)">Exit / Term</text>

        <rect x="260" y="132" width="140" height="40" rx="10" fill="#ea580c" fill-opacity="0.2" stroke="#ea580c" stroke-width="1.8"/>
        <text x="330" y="156" fill="var(--text)">Blocked (RAM)</text>

        <rect x="145" y="196" width="160" height="38" rx="10" fill="#7c3aed" fill-opacity="0.18" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 3"/>
        <text x="225" y="219" fill="var(--text)">Ready/Suspend (Disk)</text>

        <rect x="435" y="196" width="175" height="38" rx="10" fill="#dc2626" fill-opacity="0.16" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 3"/>
        <text x="522" y="219" fill="var(--text)">Blocked/Suspend (Disk)</text>
      </g>
      <line x1="110" y1="62" x2="165" y2="62" stroke="#7c3aed" stroke-width="2" marker-end="url(#arwOS)"/>
      <text x="137" y="54" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Admit</text>
      <line x1="290" y1="54" x2="365" y2="54" stroke="#7c3aed" stroke-width="2" marker-end="url(#arwOS)"/>
      <text x="328" y="46" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Dispatch</text>
      <line x1="370" y1="72" x2="295" y2="72" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#arwOS)"/>
      <text x="330" y="88" text-anchor="middle" font-size="9.2" fill="var(--text-muted)">Time-out</text>
      <line x1="495" y1="62" x2="575" y2="62" stroke="#7c3aed" stroke-width="2" marker-end="url(#arwOS)"/>
      <text x="535" y="54" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">Release</text>
      <line x1="432" y1="82" x2="365" y2="128" stroke="#7c3aed" stroke-width="2" marker-end="url(#arwOS)"/>
      <text x="415" y="112" text-anchor="middle" font-size="9.2" fill="var(--text-muted)">I/O Wait</text>
      <line x1="295" y1="132" x2="245" y2="86" stroke="#7c3aed" stroke-width="2" marker-end="url(#arwOS)"/>
      <text x="242" y="114" text-anchor="middle" font-size="9.2" fill="var(--text-muted)">Event Done</text>
      <!-- Swap arrows -->
      <line x1="225" y1="82" x2="225" y2="192" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#arwOS)"/>
      <line x1="380" y1="172" x2="465" y2="196" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#arwOS)"/>
      <line x1="435" y1="215" x2="310" y2="215" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#arwOS)"/>
      <text x="372" y="209" text-anchor="middle" font-size="9.2" fill="var(--text-muted)">Event Occurs</text>
    </svg>`
  },

  'os-gantt-compare': {
    id: 'os-gantt-compare',
    title: 'نمودار گانت مقایسه‌ای مثال جزوه: FCFS در برابر Round Robin (q=4)',
    caption: 'برای P1=24, P2=3, P3=3 در t=0: زمان انتظار میانگین در FCFS برابر ۱۷ است، اما در RR با q=4 به ۵٫۶۷ کاهش می‌یابد!',
    svg: `<svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg">
      <!-- FCFS -->
      <text x="20" y="34" font-size="12" font-weight="800" fill="var(--text)">FCFS (میانگین انتظار = 17)</text>
      <g font-size="11.5" font-weight="800" text-anchor="middle">
        <rect x="20" y="44" width="560" height="34" fill="#3b82f6" fill-opacity="0.24" stroke="#2563eb" stroke-width="1.5"/>
        <text x="300" y="65" fill="var(--text)">P1 (0 – 24)</text>
        <rect x="580" y="44" width="70" height="34" fill="#10b981" fill-opacity="0.24" stroke="#059669" stroke-width="1.5"/>
        <text x="615" y="65" fill="var(--text)">P2</text>
        <rect x="650" y="44" width="70" height="34" fill="#f59e0b" fill-opacity="0.24" stroke="#d97706" stroke-width="1.5"/>
        <text x="685" y="65" fill="var(--text)">P3</text>
      </g>
      <g font-size="10.5" font-weight="700" fill="var(--text-muted)" text-anchor="middle">
        <text x="20" y="92">0</text><text x="580" y="92">24</text><text x="650" y="92">27</text><text x="720" y="92">30</text>
      </g>
      <!-- RR q=4 -->
      <text x="20" y="124" font-size="12" font-weight="800" fill="var(--text)">Round Robin, q = 4 (میانگین انتظار = 5.67)</text>
      <g font-size="11" font-weight="800" text-anchor="middle">
        <rect x="20" y="134" width="93" height="34" fill="#3b82f6" fill-opacity="0.24" stroke="#2563eb" stroke-width="1.5"/><text x="66" y="155" fill="var(--text)">P1</text>
        <rect x="113" y="134" width="70" height="34" fill="#10b981" fill-opacity="0.24" stroke="#059669" stroke-width="1.5"/><text x="148" y="155" fill="var(--text)">P2</text>
        <rect x="183" y="134" width="70" height="34" fill="#f59e0b" fill-opacity="0.24" stroke="#d97706" stroke-width="1.5"/><text x="218" y="155" fill="var(--text)">P3</text>
        <rect x="253" y="134" width="93" height="34" fill="#3b82f6" fill-opacity="0.2" stroke="#2563eb" stroke-width="1.5"/><text x="299" y="155" fill="var(--text)">P1</text>
        <rect x="346" y="134" width="93" height="34" fill="#3b82f6" fill-opacity="0.2" stroke="#2563eb" stroke-width="1.5"/><text x="392" y="155" fill="var(--text)">P1</text>
        <rect x="439" y="134" width="93" height="34" fill="#3b82f6" fill-opacity="0.2" stroke="#2563eb" stroke-width="1.5"/><text x="485" y="155" fill="var(--text)">P1</text>
        <rect x="532" y="134" width="94" height="34" fill="#3b82f6" fill-opacity="0.2" stroke="#2563eb" stroke-width="1.5"/><text x="579" y="155" fill="var(--text)">P1</text>
        <rect x="626" y="134" width="94" height="34" fill="#3b82f6" fill-opacity="0.2" stroke="#2563eb" stroke-width="1.5"/><text x="673" y="155" fill="var(--text)">P1</text>
      </g>
      <g font-size="10.2" font-weight="700" fill="var(--text-muted)" text-anchor="middle">
        <text x="20" y="182">0</text><text x="113" y="182">4</text><text x="183" y="182">7</text><text x="253" y="182">10</text>
        <text x="346" y="182">14</text><text x="439" y="182">18</text><text x="532" y="182">22</text><text x="626" y="182">26</text><text x="720" y="182">30</text>
      </g>
    </svg>`
  },

  'os-paging-tlb': {
    id: 'os-paging-tlb',
    title: 'ترجمه آدرس منطقی به فیزیکی با حافظه نهان TLB (Paging)',
    caption: 'در صورت TLB Hit فقط ۱ مراجعه به RAM لازم است؛ در صورت TLB Miss باید ۱ بار جدول صفحه و ۱ بار داده واقعی از RAM خوانده شود.',
    svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arwPT" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#0d9488"/></marker></defs>
      <!-- CPU Logical Address -->
      <rect x="20" y="42" width="142" height="50" rx="10" fill="#2563eb" fill-opacity="0.18" stroke="#2563eb" stroke-width="1.8"/>
      <text x="91" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">آدرس منطقی (CPU)</text>
      <line x1="91" y1="42" x2="91" y2="92" stroke="#2563eb" stroke-width="1.5"/>
      <text x="55" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="var(--text)">p</text>
      <text x="126" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="var(--text)">d</text>
      <!-- TLB -->
      <rect x="220" y="26" width="150" height="74" rx="10" fill="#16a34a" fill-opacity="0.18" stroke="#16a34a" stroke-width="2"/>
      <text x="295" y="48" text-anchor="middle" font-size="12" font-weight="800" fill="#16a34a">TLB (کش سریع)</text>
      <text x="295" y="68" text-anchor="middle" font-size="10.5" fill="var(--text)">p  →  frame f</text>
      <text x="295" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#16a34a">Hit: t + m</text>
      <!-- Page Table -->
      <rect x="220" y="128" width="150" height="68" rx="10" fill="#ea580c" fill-opacity="0.18" stroke="#ea580c" stroke-width="1.8"/>
      <text x="295" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="#ea580c">جدول صفحه (RAM)</text>
      <text x="295" y="172" text-anchor="middle" font-size="10.5" fill="var(--text)">PageTable[p] = f</text>
      <text x="295" y="187" text-anchor="middle" font-size="10" font-weight="700" fill="#ea580c">Miss: t + 2m</text>
      <!-- Physical Address -->
      <rect x="440" y="62" width="142" height="50" rx="10" fill="#7c3aed" fill-opacity="0.2" stroke="#7c3aed" stroke-width="1.8"/>
      <text x="511" y="53" text-anchor="middle" font-size="11" font-weight="800" fill="#7c3aed">آدرس فیزیکی</text>
      <line x1="511" y1="62" x2="511" y2="112" stroke="#7c3aed" stroke-width="1.5"/>
      <text x="475" y="92" text-anchor="middle" font-size="13" font-weight="900" fill="var(--text)">f</text>
      <text x="546" y="92" text-anchor="middle" font-size="13" font-weight="900" fill="var(--text)">d</text>
      <!-- Main Memory -->
      <rect x="625" y="34" width="115" height="145" rx="12" fill="var(--bg-subtle)" stroke="#7c3aed" stroke-width="2"/>
      <text x="682" y="60" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">حافظه اصلی</text>
      <text x="682" y="78" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">(RAM)</text>
      <rect x="640" y="96" width="85" height="34" rx="6" fill="#7c3aed" fill-opacity="0.22" stroke="#7c3aed"/>
      <text x="682" y="117" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">Frame f + d</text>
      <!-- Arrows -->
      <line x1="162" y1="63" x2="216" y2="63" stroke="#0d9488" stroke-width="2" marker-end="url(#arwPT)"/>
      <line x1="295" y1="100" x2="295" y2="124" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#arwPT)"/>
      <line x1="370" y1="63" x2="436" y2="80" stroke="#16a34a" stroke-width="2.2" marker-end="url(#arwPT)"/>
      <line x1="370" y1="160" x2="436" y2="96" stroke="#ea580c" stroke-width="2" marker-end="url(#arwPT)"/>
      <line x1="582" y1="87" x2="622" y2="108" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#arwPT)"/>
      <text x="380" y="212" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text)">EAT = h × (t + m) + (1 − h) × (t + 2m) = t + (2 − h) × m</text>
    </svg>`
  },

  'os-raid-levels': {
    id: 'os-raid-levels',
    title: 'مقایسه تصویری سطوح رایج RAID (تقطیع، آینه‌سازی و Parity)',
    caption: 'RAID 0 افزونگی ندارد. RAID 1 ظرفیت نصف ولی امنیت بالا دارد. RAID 5 با توزیع Parity روی حداقل ۳ دیسک تعادل عالی می‌دهد.',
    svg: `<svg viewBox="0 0 760 205" xmlns="http://www.w3.org/2000/svg">
      <!-- RAID 0 -->
      <g transform="translate(20,16)">
        <rect width="170" height="172" rx="12" fill="var(--bg-subtle)" stroke="#ef4444" stroke-width="1.6"/>
        <text x="85" y="24" text-anchor="middle" font-size="12.5" font-weight="800" fill="#dc2626">RAID 0 (Striping)</text>
        <rect x="26" y="40" width="52" height="90" rx="6" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb"/>
        <rect x="92" y="40" width="52" height="90" rx="6" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb"/>
        <text x="52" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">A1</text>
        <text x="52" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">A3</text>
        <text x="52" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">A5</text>
        <text x="118" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">A2</text>
        <text x="118" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">A4</text>
        <text x="118" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">A6</text>
        <text x="85" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">تحمل خرابی: صفر</text>
        <text x="85" y="164" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">ظرفیت: ۱۰۰٪ (min 2)</text>
      </g>
      <!-- RAID 1 -->
      <g transform="translate(204,16)">
        <rect width="170" height="172" rx="12" fill="var(--bg-subtle)" stroke="#0d9488" stroke-width="1.6"/>
        <text x="85" y="24" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0d9488">RAID 1 (Mirroring)</text>
        <rect x="26" y="40" width="52" height="90" rx="6" fill="#0d9488" fill-opacity="0.18" stroke="#0d9488"/>
        <rect x="92" y="40" width="52" height="90" rx="6" fill="#0d9488" fill-opacity="0.18" stroke="#0d9488"/>
        <text x="52" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">A1</text>
        <text x="52" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">A2</text>
        <text x="52" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">A3</text>
        <text x="118" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">A1</text>
        <text x="118" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">A2</text>
        <text x="118" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">A3</text>
        <text x="85" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#0d9488">تحمل خرابی: ۱ دیسک</text>
        <text x="85" y="164" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">ظرفیت: ۵۰٪ (min 2)</text>
      </g>
      <!-- RAID 5 -->
      <g transform="translate(388,16)">
        <rect width="178" height="172" rx="12" fill="var(--bg-subtle)" stroke="#7c3aed" stroke-width="1.6"/>
        <text x="89" y="24" text-anchor="middle" font-size="12.5" font-weight="800" fill="#7c3aed">RAID 5 (Dist. Parity)</text>
        <rect x="18" y="40" width="42" height="90" rx="6" fill="#7c3aed" fill-opacity="0.16" stroke="#7c3aed"/>
        <rect x="68" y="40" width="42" height="90" rx="6" fill="#7c3aed" fill-opacity="0.16" stroke="#7c3aed"/>
        <rect x="118" y="40" width="42" height="90" rx="6" fill="#7c3aed" fill-opacity="0.16" stroke="#7c3aed"/>
        <text x="39" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">A1</text>
        <text x="89" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">A2</text>
        <text x="139" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#d97706">P1</text>
        <text x="39" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">B1</text>
        <text x="89" y="90" text-anchor="middle" font-size="10" font-weight="800" fill="#d97706">P2</text>
        <text x="139" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">B2</text>
        <text x="39" y="116" text-anchor="middle" font-size="10" font-weight="800" fill="#d97706">P3</text>
        <text x="89" y="116" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">C1</text>
        <text x="139" y="116" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">C2</text>
        <text x="89" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#7c3aed">تحمل خرابی: ۱ دیسک</text>
        <text x="89" y="164" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">ظرفیت: N−1 (min 3)</text>
      </g>
      <!-- RAID 6 -->
      <g transform="translate(580,16)">
        <rect width="162" height="172" rx="12" fill="var(--bg-subtle)" stroke="#16a34a" stroke-width="1.6"/>
        <text x="81" y="24" text-anchor="middle" font-size="12.5" font-weight="800" fill="#16a34a">RAID 6 (Dual P)</text>
        <rect x="14" y="40" width="30" height="90" rx="5" fill="#16a34a" fill-opacity="0.16" stroke="#16a34a"/>
        <rect x="49" y="40" width="30" height="90" rx="5" fill="#16a34a" fill-opacity="0.16" stroke="#16a34a"/>
        <rect x="84" y="40" width="30" height="90" rx="5" fill="#16a34a" fill-opacity="0.16" stroke="#16a34a"/>
        <rect x="119" y="40" width="30" height="90" rx="5" fill="#16a34a" fill-opacity="0.16" stroke="#16a34a"/>
        <text x="29" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">D1</text>
        <text x="64" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text)">D2</text>
        <text x="99" y="88" text-anchor="middle" font-size="9.5" font-weight="800" fill="#d97706">P</text>
        <text x="134" y="88" text-anchor="middle" font-size="9.5" font-weight="800" fill="#d97706">Q</text>
        <text x="81" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#16a34a">تحمل خرابی: ۲ دیسک</text>
        <text x="81" y="164" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">ظرفیت: N−2 (min 4)</text>
      </g>
    </svg>`
  },

  /* ==================== SOFTWARE ENGINEERING ==================== */
  'se-pressman-layers': {
    id: 'se-pressman-layers',
    title: 'هرم ۴ لایه مهندسی نرم‌افزار (مدل پرسمن)',
    caption: 'تکیه‌گاه تمام لایه‌های مهندسی نرم‌افزار «تمرکز بر کیفیت (A Quality Focus)» است و ابزارها در بالاترین لایه قرار می‌گیرند.',
    svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <g text-anchor="middle" font-weight="800">
        <rect x="230" y="18" width="300" height="40" rx="10" fill="#ec4899" fill-opacity="0.24" stroke="#db2777" stroke-width="2"/>
        <text x="380" y="42" font-size="13" fill="var(--text)">۴. ابزارها (Tools — CASE)</text>

        <rect x="180" y="66" width="400" height="40" rx="10" fill="#7c3aed" fill-opacity="0.22" stroke="#7c3aed" stroke-width="2"/>
        <text x="380" y="90" font-size="13" fill="var(--text)">۳. روش‌ها (Methods — تحلیل، طراحی، تست)</text>

        <rect x="130" y="114" width="500" height="40" rx="10" fill="#2563eb" fill-opacity="0.22" stroke="#2563eb" stroke-width="2"/>
        <text x="380" y="138" font-size="13" fill="var(--text)">۲. فرآیند (Process — چسب پیونددهنده و زمان‌بندی)</text>

        <rect x="80" y="162" width="600" height="42" rx="10" fill="#0d9488" fill-opacity="0.26" stroke="#0d9488" stroke-width="2.4"/>
        <text x="380" y="188" font-size="13.5" fill="#0d9488">۱. تمرکز بر کیفیت (A Quality Focus — بستر اصلی و زیربنایی)</text>
      </g>
    </svg>`
  },

  'se-uml-map': {
    id: 'se-uml-map',
    title: 'نقشه طبقه‌بندی نمودارهای UML (ساختاری در برابر رفتاری)',
    caption: 'تست پرتکرار: Deployment و Component ساختاری (ایستا) هستند؛ Sequence، Activity و State رفتاری (پویا) هستند.',
    svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <!-- Root -->
      <rect x="295" y="12" width="170" height="36" rx="18" fill="#db2777" fill-opacity="0.22" stroke="#db2777" stroke-width="2"/>
      <text x="380" y="34" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">نمودارهای UML</text>
      <line x1="340" y1="48" x2="195" y2="74" stroke="#2563eb" stroke-width="2"/>
      <line x1="420" y1="48" x2="565" y2="74" stroke="#0d9488" stroke-width="2"/>
      <!-- Structural -->
      <rect x="30" y="74" width="330" height="132" rx="14" fill="var(--bg-subtle)" stroke="#2563eb" stroke-width="1.8"/>
      <text x="195" y="96" text-anchor="middle" font-size="12.5" font-weight="800" fill="#2563eb">ساختاری / ایستا (Structural)</text>
      <g font-size="11" font-weight="700" text-anchor="middle">
        <rect x="46" y="109" width="142" height="28" rx="7" fill="var(--bg-elevated)" stroke="#2563eb"/><text x="117" y="127" fill="var(--text)">Class Diagram</text>
        <rect x="202" y="109" width="142" height="28" rx="7" fill="var(--bg-elevated)" stroke="#2563eb"/><text x="273" y="127" fill="var(--text)">Object Diagram</text>
        <rect x="46" y="143" width="142" height="28" rx="7" fill="var(--bg-elevated)" stroke="#2563eb"/><text x="117" y="161" fill="var(--text)">Component Diagram</text>
        <rect x="202" y="143" width="142" height="28" rx="7" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb"/><text x="273" y="161" fill="#2563eb">Deployment (محیط)</text>
        <rect x="124" y="176" width="142" height="24" rx="7" fill="var(--bg-elevated)" stroke="#2563eb"/><text x="195" y="192" fill="var(--text)">Package Diagram</text>
      </g>
      <!-- Behavioral -->
      <rect x="400" y="74" width="330" height="132" rx="14" fill="var(--bg-subtle)" stroke="#0d9488" stroke-width="1.8"/>
      <text x="565" y="96" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0d9488">رفتاری / پویا (Behavioral)</text>
      <g font-size="11" font-weight="700" text-anchor="middle">
        <rect x="416" y="109" width="142" height="36" rx="7" fill="var(--bg-elevated)" stroke="#0d9488"/><text x="487" y="131" fill="var(--text)">Use Case Diagram</text>
        <rect x="572" y="109" width="142" height="36" rx="7" fill="#0d9488" fill-opacity="0.16" stroke="#0d9488"/><text x="643" y="131" fill="#0d9488">Sequence (زمانی)</text>
        <rect x="416" y="155" width="142" height="36" rx="7" fill="var(--bg-elevated)" stroke="#0d9488"/><text x="487" y="177" fill="var(--text)">Activity Diagram</text>
        <rect x="572" y="155" width="142" height="36" rx="7" fill="var(--bg-elevated)" stroke="#0d9488"/><text x="643" y="177" fill="var(--text)">State Machine</text>
      </g>
    </svg>`
  },

  'se-cfg-mccabe': {
    id: 'se-cfg-mccabe',
    title: 'گراف جریان کنترل سوال ۲۷ software.pdf و محاسبه V(G) مک‌کیب',
    caption: 'با ۸ گره (N=8)، ۱۰ یال (E=10) و ۳ گره تصمیم (3، 5، 8)، پیچیدگی حلقوی برابر V(G) = 10 − 8 + 2 = 4 مسیر مستقل است.',
    svg: `<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arwCF" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#db2777"/></marker></defs>
      <!-- Graph nodes on left -->
      <g stroke="#db2777" stroke-width="2" fill="none">
        <line x1="210" y1="36" x2="210" y2="56" marker-end="url(#arwCF)"/>
        <line x1="210" y1="84" x2="210" y2="104" marker-end="url(#arwCF)"/>
        <path d="M 228 70 Q 305 70 305 150 Q 305 240 228 240" marker-end="url(#arwCF)"/>
        <line x1="210" y1="132" x2="210" y2="154" marker-end="url(#arwCF)"/>
        <line x1="194" y1="126" x2="128" y2="148" marker-end="url(#arwCF)"/>
        <line x1="210" y1="182" x2="210" y2="202" marker-end="url(#arwCF)"/>
        <line x1="112" y1="168" x2="112" y2="188" marker-end="url(#arwCF)"/>
        <path d="M 128 158 Q 168 175 196 208" marker-end="url(#arwCF)"/>
        <line x1="128" y1="208" x2="192" y2="216" marker-end="url(#arwCF)"/>
        <line x1="210" y1="228" x2="210" y2="232" marker-end="url(#arwCF)"/>
      </g>
      <g font-size="11.5" font-weight="800" text-anchor="middle">
        <circle cx="210" cy="24" r="14" fill="#db2777" fill-opacity="0.2" stroke="#db2777" stroke-width="2"/><text x="210" y="28" fill="var(--text)">1</text>
        <circle cx="210" cy="70" r="14" fill="#f59e0b" fill-opacity="0.26" stroke="#d97706" stroke-width="2"/><text x="210" y="74" fill="var(--text)">3</text>
        <circle cx="210" cy="118" r="14" fill="#f59e0b" fill-opacity="0.26" stroke="#d97706" stroke-width="2"/><text x="210" y="122" fill="var(--text)">5</text>
        <circle cx="210" cy="168" r="14" fill="#db2777" fill-opacity="0.2" stroke="#db2777" stroke-width="2"/><text x="210" y="172" fill="var(--text)">6</text>
        <circle cx="112" cy="154" r="14" fill="#f59e0b" fill-opacity="0.26" stroke="#d97706" stroke-width="2"/><text x="112" y="158" fill="var(--text)">8</text>
        <circle cx="112" cy="202" r="14" fill="#db2777" fill-opacity="0.2" stroke="#db2777" stroke-width="2"/><text x="112" y="206" fill="var(--text)">12</text>
        <circle cx="210" cy="214" r="14" fill="#db2777" fill-opacity="0.2" stroke="#db2777" stroke-width="2"/><text x="210" y="218" fill="var(--text)">15</text>
        <circle cx="210" cy="246" r="14" fill="#16a34a" fill-opacity="0.22" stroke="#16a34a" stroke-width="2"/><text x="210" y="250" fill="var(--text)">16</text>
      </g>
      <!-- Formulas box on right -->
      <rect x="370" y="28" width="360" height="214" rx="14" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.6"/>
      <text x="550" y="58" text-anchor="middle" font-size="13" font-weight="800" fill="#db2777">محاسبه از ۳ روش معادل مک‌کیب</text>
      <g font-size="12" font-weight="700" text-anchor="middle" fill="var(--text)">
        <rect x="394" y="76" width="312" height="38" rx="9" fill="var(--bg-elevated)" stroke="#db2777"/>
        <text x="550" y="99">V(G) = E − N + 2P = 10 − 8 + 2(1) = 4</text>
        <rect x="394" y="128" width="312" height="38" rx="9" fill="var(--bg-elevated)" stroke="#d97706"/>
        <text x="550" y="151">V(G) = D + 1 = 3 + 1 = 4  (گره‌های 3, 5, 8)</text>
        <rect x="394" y="180" width="312" height="38" rx="9" fill="var(--bg-elevated)" stroke="#16a34a"/>
        <text x="550" y="203">V(G) = تعداد ناحیه‌ها (R) = 3 بسته + 1 بیرون = 4</text>
      </g>
    </svg>`
  },

  /* ==================== COMPUTER ARCHITECTURE ==================== */
  'arch-mips-formats': {
    id: 'arch-mips-formats',
    title: 'قالب دقیق ۳۲ بیتی دستورات MIPS (نوع R، I و J)',
    caption: 'عرض هر فیلد ثبات ۵ بیت است چون MIPS دارای ۳۲ ثبات (2⁵) است. طول همه دستورات ثابت و دقیقاً ۳۲ بیت است.',
    svg: `<svg viewBox="0 0 760 225" xmlns="http://www.w3.org/2000/svg">
      <!-- R-Type -->
      <text x="48" y="42" text-anchor="middle" font-size="12.5" font-weight="900" fill="#2563eb">R-Type</text>
      <g font-size="11" font-weight="800" text-anchor="middle">
        <rect x="92" y="20" width="120" height="36" fill="#2563eb" fill-opacity="0.22" stroke="#2563eb" stroke-width="1.6"/><text x="152" y="42" fill="var(--text)">op (6)</text>
        <rect x="212" y="20" width="100" height="36" fill="#0d9488" fill-opacity="0.2" stroke="#0d9488" stroke-width="1.6"/><text x="262" y="42" fill="var(--text)">rs (5)</text>
        <rect x="312" y="20" width="100" height="36" fill="#0d9488" fill-opacity="0.16" stroke="#0d9488" stroke-width="1.6"/><text x="362" y="42" fill="var(--text)">rt (5)</text>
        <rect x="412" y="20" width="100" height="36" fill="#7c3aed" fill-opacity="0.2" stroke="#7c3aed" stroke-width="1.6"/><text x="462" y="42" fill="var(--text)">rd (5)</text>
        <rect x="512" y="20" width="100" height="36" fill="#f59e0b" fill-opacity="0.2" stroke="#d97706" stroke-width="1.6"/><text x="562" y="42" fill="var(--text)">shamt (5)</text>
        <rect x="612" y="20" width="120" height="36" fill="#ec4899" fill-opacity="0.2" stroke="#db2777" stroke-width="1.6"/><text x="672" y="42" fill="var(--text)">funct (6)</text>
      </g>
      <g font-size="9.5" font-weight="700" fill="var(--text-muted)" text-anchor="middle">
        <text x="152" y="68">31:26</text><text x="262" y="68">25:21</text><text x="362" y="68">20:16</text><text x="462" y="68">15:11</text><text x="562" y="68">10:6</text><text x="672" y="68">5:0</text>
      </g>
      <!-- I-Type -->
      <text x="48" y="114" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0d9488">I-Type</text>
      <g font-size="11" font-weight="800" text-anchor="middle">
        <rect x="92" y="92" width="120" height="36" fill="#2563eb" fill-opacity="0.22" stroke="#2563eb" stroke-width="1.6"/><text x="152" y="114" fill="var(--text)">op (6)</text>
        <rect x="212" y="92" width="100" height="36" fill="#0d9488" fill-opacity="0.2" stroke="#0d9488" stroke-width="1.6"/><text x="262" y="114" fill="var(--text)">rs (5)</text>
        <rect x="312" y="92" width="100" height="36" fill="#0d9488" fill-opacity="0.16" stroke="#0d9488" stroke-width="1.6"/><text x="362" y="114" fill="var(--text)">rt (5)</text>
        <rect x="412" y="92" width="320" height="36" fill="#ea580c" fill-opacity="0.22" stroke="#ea580c" stroke-width="1.6"/><text x="572" y="114" fill="var(--text)">immediate / offset address (16)</text>
      </g>
      <g font-size="9.5" font-weight="700" fill="var(--text-muted)" text-anchor="middle">
        <text x="152" y="140">31:26</text><text x="262" y="140">25:21</text><text x="362" y="140">20:16</text><text x="572" y="140">15:0  (lw: op=35, sw: op=43, beq: op=4)</text>
      </g>
      <!-- J-Type -->
      <text x="48" y="186" text-anchor="middle" font-size="12.5" font-weight="900" fill="#7c3aed">J-Type</text>
      <g font-size="11" font-weight="800" text-anchor="middle">
        <rect x="92" y="164" width="120" height="36" fill="#2563eb" fill-opacity="0.22" stroke="#2563eb" stroke-width="1.6"/><text x="152" y="186" fill="var(--text)">op (6)</text>
        <rect x="212" y="164" width="520" height="36" fill="#7c3aed" fill-opacity="0.22" stroke="#7c3aed" stroke-width="1.6"/><text x="472" y="186" fill="var(--text)">target address (26)</text>
      </g>
      <g font-size="9.5" font-weight="700" fill="var(--text-muted)" text-anchor="middle">
        <text x="152" y="212">31:26</text><text x="472" y="212">25:0  (j, jal — Pseudodirect: PC[31:28] || addr || 00)</text>
      </g>
    </svg>`
  },

  'arch-pipeline-5stage': {
    id: 'arch-pipeline-5stage',
    title: 'خط لوله ۵ مرحله‌ای MIPS همراه با مسیر پیش‌فرستادن (Forwarding)',
    caption: 'Forwarding خروجی مرحله EX دستور قبلی را مستقیم به ورودی ALU دستور بعدی می‌رساند تا بدون توقف (Stall)، مخاطره RAW رفع شود.',
    svg: `<svg viewBox="0 0 760 215" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arwPL" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#16a34a"/></marker>
      </defs>
      <text x="380" y="26" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">مراحل ۵گانه خط لوله MIPS و گذرگاه‌های Forwarding</text>
      <g font-size="12" font-weight="800" text-anchor="middle">
        <rect x="30" y="60" width="112" height="58" rx="10" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb" stroke-width="1.8"/>
        <text x="86" y="85" fill="var(--text)">IF</text><text x="86" y="103" font-size="9.8" fill="var(--text-muted)">واکشی دستور</text>

        <rect x="176" y="60" width="112" height="58" rx="10" fill="#0d9488" fill-opacity="0.2" stroke="#0d9488" stroke-width="1.8"/>
        <text x="232" y="85" fill="var(--text)">ID</text><text x="232" y="103" font-size="9.8" fill="var(--text-muted)">رمزگشایی/ثبات</text>

        <rect x="322" y="60" width="116" height="58" rx="10" fill="#ea580c" fill-opacity="0.22" stroke="#ea580c" stroke-width="2"/>
        <text x="380" y="85" fill="var(--text)">EX</text><text x="380" y="103" font-size="9.8" fill="var(--text-muted)">محاسبه (ALU)</text>

        <rect x="472" y="60" width="112" height="58" rx="10" fill="#7c3aed" fill-opacity="0.2" stroke="#7c3aed" stroke-width="1.8"/>
        <text x="528" y="85" fill="var(--text)">MEM</text><text x="528" y="103" font-size="9.8" fill="var(--text-muted)">حافظه داده</text>

        <rect x="618" y="60" width="112" height="58" rx="10" fill="#16a34a" fill-opacity="0.2" stroke="#16a34a" stroke-width="1.8"/>
        <text x="674" y="85" fill="var(--text)">WB</text><text x="674" y="103" font-size="9.8" fill="var(--text-muted)">بازنویسی ثبات</text>
      </g>
      <!-- Pipeline registers -->
      <g fill="var(--text-muted)" font-size="8.5" font-weight="700" text-anchor="middle">
        <rect x="152" y="52" width="14" height="74" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <rect x="298" y="52" width="14" height="74" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <rect x="448" y="52" width="14" height="74" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <rect x="594" y="52" width="14" height="74" rx="3" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
      </g>
      <!-- Forwarding curves -->
      <path d="M 455 126 V 156 H 355 V 122" fill="none" stroke="#16a34a" stroke-width="2.5" marker-end="url(#arwPL)"/>
      <text x="405" y="171" text-anchor="middle" font-size="10.5" font-weight="800" fill="#16a34a">EX/MEM → EX Forwarding</text>
      <path d="M 601 126 V 188 H 335 V 122" fill="none" stroke="#0d9488" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arwPL)"/>
      <text x="468" y="203" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0d9488">MEM/WB → EX Forwarding (Load-Use = ۱ حباب Stall لازم دارد)</text>
    </svg>`
  },

  'arch-cache-mapping': {
    id: 'arch-cache-mapping',
    title: 'تقسیم بیت‌های آدرس حافظه در نگاشت کش (Direct / Set-Associative / Full)',
    caption: 'مجموع عرض سه فیلد Tag + Index + Offset دقیقاً برابر طول کل آدرس حافظه است. در کش کاملاً انجمنی فیلد Index وجود ندارد (۰ بیت).',
    svg: `<svg viewBox="0 0 760 198" xmlns="http://www.w3.org/2000/svg">
      <text x="380" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">شکستن آدرس A بیتی در سه روش نگاشت حافظه نهان</text>
      <!-- Direct Mapped -->
      <text x="84" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2563eb">Direct-Mapped</text>
      <rect x="165" y="42" width="245" height="36" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb" stroke-width="1.6"/>
      <text x="287" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">Tag  (A − b − w)</text>
      <rect x="410" y="42" width="180" height="36" fill="#0d9488" fill-opacity="0.22" stroke="#0d9488" stroke-width="1.6"/>
      <text x="500" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">Line Index (b)</text>
      <rect x="590" y="42" width="140" height="36" fill="#f59e0b" fill-opacity="0.22" stroke="#d97706" stroke-width="1.6"/>
      <text x="660" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">Offset (w)</text>
      <!-- k-Way Set Associative -->
      <text x="84" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c3aed">k-Way Set-Assoc</text>
      <rect x="165" y="92" width="295" height="36" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb" stroke-width="1.6"/>
      <text x="312" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">Tag  (A − s − w)</text>
      <rect x="460" y="92" width="130" height="36" fill="#7c3aed" fill-opacity="0.22" stroke="#7c3aed" stroke-width="1.6"/>
      <text x="525" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">Set Index (s)</text>
      <rect x="590" y="92" width="140" height="36" fill="#f59e0b" fill-opacity="0.22" stroke="#d97706" stroke-width="1.6"/>
      <text x="660" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">Offset (w)</text>
      <!-- Fully Associative -->
      <text x="84" y="164" text-anchor="middle" font-size="11.5" font-weight="800" fill="#16a34a">Fully Assoc</text>
      <rect x="165" y="142" width="425" height="36" fill="#16a34a" fill-opacity="0.2" stroke="#16a34a" stroke-width="1.6"/>
      <text x="377" y="164" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">Tag  (A − w)   [بدون Index]</text>
      <rect x="590" y="142" width="140" height="36" fill="#f59e0b" fill-opacity="0.22" stroke="#d97706" stroke-width="1.6"/>
      <text x="660" y="164" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">Offset (w)</text>
    </svg>`
  },

  'ds-access-models': {
    id: 'ds-access-models',
    title: 'مقایسه بصری مدل‌های کنترل دسترسی (DAC / MAC / RBAC / ABAC)',
    caption: 'DAC بر پایه مالکیت، MAC بر پایه برچسب‌های امنیتی دولتی/نظامی، RBAC بر پایه نقش سازمانی و ABAC بر پایه صفات پویا تصمیم می‌گیرد.',
    svg: `<svg viewBox="0 0 760 170" xmlns="http://www.w3.org/2000/svg">
      <g text-anchor="middle" font-weight="700">
        <rect x="20" y="20" width="168" height="130" rx="12" fill="#2563eb" fill-opacity="0.14" stroke="#2563eb" stroke-width="1.8"/>
        <text x="104" y="48" font-size="14" font-weight="900" fill="#2563eb">DAC</text>
        <text x="104" y="70" font-size="10.8" fill="var(--text)">اختیاری (صاحب داده)</text>
        <text x="104" y="92" font-size="10" fill="var(--text-muted)">ACL / مجوزهای فایل</text>
        <rect x="38" y="110" width="132" height="26" rx="7" fill="var(--bg-elevated)" stroke="#2563eb"/>
        <text x="104" y="127" font-size="10" fill="#2563eb">Windows / Linux chmod</text>

        <rect x="204" y="20" width="168" height="130" rx="12" fill="#dc2626" fill-opacity="0.13" stroke="#dc2626" stroke-width="1.8"/>
        <text x="288" y="48" font-size="14" font-weight="900" fill="#dc2626">MAC</text>
        <text x="288" y="70" font-size="10.8" fill="var(--text)">اجباری (برچسب امنیتی)</text>
        <text x="288" y="92" font-size="10" fill="var(--text-muted)">Top Secret / Secret</text>
        <rect x="222" y="110" width="132" height="26" rx="7" fill="var(--bg-elevated)" stroke="#dc2626"/>
        <text x="288" y="127" font-size="10" fill="#dc2626">BLP / Biba / SELinux</text>

        <rect x="388" y="20" width="168" height="130" rx="12" fill="#0d9488" fill-opacity="0.15" stroke="#0d9488" stroke-width="1.8"/>
        <text x="472" y="48" font-size="14" font-weight="900" fill="#0d9488">RBAC</text>
        <text x="472" y="70" font-size="10.8" fill="var(--text)">مبتنی بر نقش سازمانی</text>
        <text x="472" y="92" font-size="10" fill="var(--text-muted)">کاربر ← نقش ← مجوز</text>
        <rect x="406" y="110" width="132" height="26" rx="7" fill="var(--bg-elevated)" stroke="#0d9488"/>
        <text x="472" y="127" font-size="10" fill="#0d9488">رایج‌ترین در سازمان‌ها</text>

        <rect x="572" y="20" width="168" height="130" rx="12" fill="#7c3aed" fill-opacity="0.15" stroke="#7c3aed" stroke-width="1.8"/>
        <text x="656" y="48" font-size="14" font-weight="900" fill="#7c3aed">ABAC</text>
        <text x="656" y="70" font-size="10.8" fill="var(--text)">مبتنی بر صفات پویا</text>
        <text x="656" y="92" font-size="10" fill="var(--text-muted)">زمان + مکان + دستگاه</text>
        <rect x="590" y="110" width="132" height="26" rx="7" fill="var(--bg-elevated)" stroke="#7c3aed"/>
        <text x="656" y="127" font-size="10" fill="#7c3aed">Cloud / Zero Trust</text>
      </g>
    </svg>`
  },

  'db-2pc-flow': {
    id: 'db-2pc-flow',
    title: 'پروتکل تأیید دوفازی (Two-Phase Commit — 2PC) در پایگاه داده توزیع‌شده',
    caption: 'در فاز ۱ همگی باید READY/YES بدهند تا در فاز ۲ هماهنگ‌کننده فرمان GLOBAL COMMIT صادر کند؛ تنها یک NO کل تراکنش را ABORT می‌کند.',
    svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arw2pc" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#ea580c"/></marker>
        <marker id="arw2ok" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#16a34a"/></marker>
      </defs>
      <rect x="75" y="14" width="170" height="36" rx="10" fill="#ea580c" fill-opacity="0.2" stroke="#ea580c" stroke-width="2"/>
      <text x="160" y="37" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">Coordinator (هماهنگ‌کننده)</text>
      <rect x="515" y="14" width="170" height="36" rx="10" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb" stroke-width="2"/>
      <text x="600" y="37" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">Participants (شرکت‌کنندگان)</text>
      <line x1="160" y1="50" x2="160" y2="204" stroke="var(--border-strong)" stroke-width="2.5" stroke-dasharray="6 4"/>
      <line x1="600" y1="50" x2="600" y2="204" stroke="var(--border-strong)" stroke-width="2.5" stroke-dasharray="6 4"/>
      <!-- Phase 1 -->
      <rect x="20" y="64" width="84" height="24" rx="6" fill="#ea580c" fill-opacity="0.16"/><text x="62" y="80" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ea580c">فاز ۱: آماده‌سازی</text>
      <line x1="164" y1="74" x2="594" y2="88" stroke="#ea580c" stroke-width="2.2" marker-end="url(#arw2pc)"/>
      <text x="380" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ea580c">PREPARE (آیا آماده Commit هستید؟)</text>
      <line x1="596" y1="106" x2="166" y2="122" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arw2pc)"/>
      <text x="380" y="109" text-anchor="middle" font-size="11.2" font-weight="800" fill="#2563eb">VOTE YES (آماده)  /  VOTE NO (لغو)</text>
      <!-- Phase 2 -->
      <rect x="20" y="148" width="84" height="24" rx="6" fill="#16a34a" fill-opacity="0.16"/><text x="62" y="164" text-anchor="middle" font-size="10.5" font-weight="800" fill="#16a34a">فاز ۲: تصمیم</text>
      <line x1="164" y1="154" x2="594" y2="168" stroke="#16a34a" stroke-width="2.4" marker-end="url(#arw2ok)"/>
      <text x="380" y="152" text-anchor="middle" font-size="11.5" font-weight="800" fill="#16a34a">GLOBAL COMMIT (اگر همه YES) / ABORT</text>
      <line x1="596" y1="184" x2="166" y2="196" stroke="#16a34a" stroke-width="2" marker-end="url(#arw2ok)"/>
      <text x="380" y="186" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--text-muted)">ACK (تأیید نهایی اجرای تصمیم)</text>
    </svg>`
  },

  'os-deadlock-coffman': {
    id: 'os-deadlock-coffman',
    title: 'چهار شرط لازم کافمن برای وقوع بن‌بست (Deadlock)',
    caption: 'تنها زمانی بن‌بست رخ می‌دهد که هر ۴ شرط هم‌زمان برقرار باشند؛ با نقض هر یک از این شروط، بن‌بست پیشگیری (Prevent) می‌شود.',
    svg: `<svg viewBox="0 0 760 205" xmlns="http://www.w3.org/2000/svg">
      <circle cx="380" cy="102" r="46" fill="#dc2626" fill-opacity="0.2" stroke="#dc2626" stroke-width="2.5"/>
      <text x="380" y="99" text-anchor="middle" font-size="12.5" font-weight="900" fill="#dc2626">بن‌بست</text>
      <text x="380" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">Deadlock</text>
      <g font-weight="700" text-anchor="middle">
        <rect x="30" y="20" width="265" height="68" rx="12" fill="var(--bg-subtle)" stroke="#7c3aed" stroke-width="1.8"/>
        <text x="162" y="45" font-size="12.5" fill="#7c3aed">۱. انحصار متقابل (Mutual Exclusion)</text>
        <text x="162" y="68" font-size="10.5" fill="var(--text-muted)">منبع هم‌زمان فقط در اختیار یک فرآیند است</text>

        <rect x="465" y="20" width="265" height="68" rx="12" fill="var(--bg-subtle)" stroke="#2563eb" stroke-width="1.8"/>
        <text x="597" y="45" font-size="12.5" fill="#2563eb">۲. نگه‌داری و انتظار (Hold & Wait)</text>
        <text x="597" y="68" font-size="10.5" fill="var(--text-muted)">منبعی را نگه داشته و منتظر منبع دیگری است</text>

        <rect x="30" y="118" width="265" height="68" rx="12" fill="var(--bg-subtle)" stroke="#ea580c" stroke-width="1.8"/>
        <text x="162" y="143" font-size="12.5" fill="#ea580c">۳. عدم قبضه (No Preemption)</text>
        <text x="162" y="166" font-size="10.5" fill="var(--text-muted)">منبع را نمی‌توان به‌زور از فرآیند پس گرفت</text>

        <rect x="465" y="118" width="265" height="68" rx="12" fill="var(--bg-subtle)" stroke="#0d9488" stroke-width="1.8"/>
        <text x="597" y="143" font-size="12.5" fill="#0d9488">۴. انتظار چرخشی (Circular Wait)</text>
        <text x="597" y="166" font-size="10.5" fill="var(--text-muted)">P1 منتظر P2، ... و Pn منتظر P1 است</text>
      </g>
      <g stroke="var(--border-strong)" stroke-width="2">
        <line x1="295" y1="54" x2="342" y2="76"/>
        <line x1="465" y1="54" x2="418" y2="76"/>
        <line x1="295" y1="152" x2="342" y2="128"/>
        <line x1="465" y1="152" x2="418" y2="128"/>
      </g>
    </svg>`
  },

  'se-spiral-v': {
    id: 'se-spiral-v',
    title: 'تناظر مراحل توسعه و تست در مدل V',
    caption: 'در مدل V هر فاز توسعه در سمت چپ مستقیماً با فاز آزمون هم‌سطح خود در سمت راست راستی‌آزمایی می‌شود.',
    svg: `<svg viewBox="0 0 760 225" xmlns="http://www.w3.org/2000/svg">
      <g stroke="var(--border-strong)" stroke-width="1.6" stroke-dasharray="5 3">
        <line x1="210" y1="42" x2="550" y2="42"/>
        <line x1="255" y1="92" x2="505" y2="92"/>
        <line x1="300" y1="142" x2="460" y2="142"/>
      </g>
      <polyline points="140,42 200,92 260,142 380,192 500,142 560,92 620,42" fill="none" stroke="#db2777" stroke-width="3.5" stroke-linejoin="round"/>
      <g font-size="11" font-weight="800" text-anchor="middle">
        <rect x="40" y="24" width="175" height="36" rx="9" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb"/><text x="127" y="46" fill="var(--text)">تحلیل نیازمندی‌ها</text>
        <rect x="85" y="74" width="175" height="36" rx="9" fill="#7c3aed" fill-opacity="0.2" stroke="#7c3aed"/><text x="172" y="96" fill="var(--text)">طراحی سیستم / معماری</text>
        <rect x="130" y="124" width="175" height="36" rx="9" fill="#0d9488" fill-opacity="0.2" stroke="#0d9488"/><text x="217" y="146" fill="var(--text)">طراحی تفصیلی ماژول</text>

        <rect x="305" y="176" width="150" height="36" rx="18" fill="#db2777" fill-opacity="0.24" stroke="#db2777" stroke-width="2"/><text x="380" y="198" fill="#db2777">کدنویسی (Coding)</text>

        <rect x="455" y="124" width="175" height="36" rx="9" fill="#0d9488" fill-opacity="0.2" stroke="#0d9488"/><text x="542" y="146" fill="var(--text)">آزمون واحد (Unit)</text>
        <rect x="500" y="74" width="175" height="36" rx="9" fill="#7c3aed" fill-opacity="0.2" stroke="#7c3aed"/><text x="587" y="96" fill="var(--text)">یکپارچه‌سازی و سیستم</text>
        <rect x="545" y="24" width="175" height="36" rx="9" fill="#16a34a" fill-opacity="0.22" stroke="#16a34a"/><text x="632" y="46" fill="#16a34a">آزمون پذیرش (Acceptance)</text>
      </g>
    </svg>`
  },

  'arch-bus-fetch': {
    id: 'arch-bus-fetch',
    title: 'ریزعملیات‌های چرخه واکشی و وقفه در کامپیوتر پایه مانو',
    caption: 'همیشه در T0 محتوای PC در AR قرار می‌گیرد، در T1 دستور از حافظه به IR می‌آید و PC یکی زیاد می‌شود، و در T2 آپکد رمزگشایی می‌شود.',
    svg: `<svg viewBox="0 0 760 185" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arwAR" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#4f46e5"/></marker></defs>
      <g text-anchor="middle" font-weight="800">
        <rect x="24" y="34" width="160" height="84" rx="12" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb" stroke-width="1.8"/>
        <text x="104" y="58" font-size="13" fill="#2563eb">T0 (واکشی آدرس)</text>
        <text x="104" y="84" font-size="12" fill="var(--text)">AR ← PC</text>
        <text x="104" y="104" font-size="9.8" fill="var(--text-muted)">آدرس دستور روی گذرگاه</text>

        <rect x="218" y="34" width="180" height="84" rx="12" fill="#4f46e5" fill-opacity="0.18" stroke="#4f46e5" stroke-width="1.8"/>
        <text x="308" y="58" font-size="13" fill="#4f46e5">T1 (خواندن دستور)</text>
        <text x="308" y="82" font-size="11.5" fill="var(--text)">IR ← M[AR]</text>
        <text x="308" y="102" font-size="11.5" fill="var(--text)">PC ← PC + 1</text>

        <rect x="432" y="34" width="170" height="84" rx="12" fill="#0d9488" fill-opacity="0.18" stroke="#0d9488" stroke-width="1.8"/>
        <text x="517" y="58" font-size="13" fill="#0d9488">T2 (رمزگشایی)</text>
        <text x="517" y="80" font-size="10.8" fill="var(--text)">D0..D7 ← Decode IR(12:14)</text>
        <text x="517" y="100" font-size="10.8" fill="var(--text)">AR ← IR(0:11), I ← IR(15)</text>

        <rect x="636" y="34" width="102" height="84" rx="12" fill="#ea580c" fill-opacity="0.18" stroke="#ea580c" stroke-width="1.8"/>
        <text x="687" y="58" font-size="12" fill="#ea580c">T3...</text>
        <text x="687" y="82" font-size="10.5" fill="var(--text)">اجرا یا</text>
        <text x="687" y="100" font-size="10.5" fill="var(--text)">AR ← M[AR]</text>
      </g>
      <line x1="184" y1="76" x2="214" y2="76" stroke="#4f46e5" stroke-width="2.5" marker-end="url(#arwAR)"/>
      <line x1="398" y1="76" x2="428" y2="76" stroke="#4f46e5" stroke-width="2.5" marker-end="url(#arwAR)"/>
      <line x1="602" y1="76" x2="632" y2="76" stroke="#4f46e5" stroke-width="2.5" marker-end="url(#arwAR)"/>
      <rect x="24" y="136" width="714" height="34" rx="9" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
      <text x="381" y="158" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--text)">چرخه وقفه (R=1):  T0: AR ← 0, TR ← PC   |   T1: M[0] ← TR, PC ← 0   |   T2: PC ← PC+1, IEN ← 0, R ← 0, SC ← 0</text>
    </svg>`
  },

  'arch-handshaking': {
    id: 'arch-handshaking',
    title: 'انتقال داده غیرهم‌زمان با دست‌تکانی مبدأآغاز (Handshaking) و Daisy-Chain',
    caption: 'دو سیگنال Data Valid (از مبدأ) و Data Accepted (از مقصد) دریافت صحیح داده را در سرعت‌های متفاوت تضمین می‌کنند.',
    svg: `<svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arwH1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#2563eb"/></marker>
        <marker id="arwH2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#16a34a"/></marker>
      </defs>
      <rect x="30" y="34" width="160" height="106" rx="14" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb" stroke-width="2"/>
      <text x="110" y="82" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">واحد مبدأ</text>
      <text x="110" y="102" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">(Source Unit)</text>

      <rect x="570" y="34" width="160" height="106" rx="14" fill="#16a34a" fill-opacity="0.16" stroke="#16a34a" stroke-width="2"/>
      <text x="650" y="82" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">واحد مقصد</text>
      <text x="650" y="102" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">(Destination Unit)</text>

      <line x1="190" y1="54" x2="564" y2="54" stroke="#4f46e5" stroke-width="4" marker-end="url(#arwH1)"/>
      <text x="380" y="45" text-anchor="middle" font-size="11.5" font-weight="800" fill="#4f46e5">گذرگاه داده (Data Bus)</text>

      <line x1="190" y1="88" x2="564" y2="88" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arwH1)"/>
      <text x="380" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">1) Data Valid (اعتبار داده)</text>

      <line x1="570" y1="122" x2="196" y2="122" stroke="#16a34a" stroke-width="2.5" marker-end="url(#arwH2)"/>
      <text x="380" y="114" text-anchor="middle" font-size="11" font-weight="800" fill="#16a34a">2) Data Accepted (پذیرش داده)</text>

      <text x="380" y="160" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--text-muted)">چرخه: قرار دادن داده ← Valid=1 ← پذیرش و Accepted=1 ← Valid=0 ← Accepted=0</text>
    </svg>`
  },

  'math-normal-curve': {
    id: 'math-normal-curve',
    title: 'منحنی توزیع نرمال و قانون تجربی ۶۸ – ۹۵ – ۹۹٫۷',
    caption: 'در توزیع نرمال استاندارد: میانگین، میانه و مد هر سه بر هم منطبق‌اند و ۶۸٪ داده‌ها در بازه یک انحراف معیار از میانگین قرار می‌گیرند.',
    svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <!-- 99.7% -->
      <path d="M 80 176 C 170 176 230 148 270 96 C 310 46 345 28 380 28 C 415 28 450 46 490 96 C 530 148 590 176 680 176 Z" fill="#c026d3" fill-opacity="0.12" stroke="#c026d3" stroke-width="2.5"/>
      <!-- 95% -->
      <path d="M 180 176 C 225 160 250 128 270 96 C 310 46 345 28 380 28 C 415 28 450 46 490 96 C 510 128 535 160 580 176 Z" fill="#7c3aed" fill-opacity="0.18"/>
      <!-- 68% -->
      <path d="M 280 176 L 280 86 C 315 44 348 28 380 28 C 412 28 445 44 480 86 L 480 176 Z" fill="#2563eb" fill-opacity="0.24"/>
      <line x1="60" y1="176" x2="700" y2="176" stroke="var(--text-muted)" stroke-width="2"/>
      <line x1="380" y1="26" x2="380" y2="176" stroke="#d97706" stroke-width="2" stroke-dasharray="6 4"/>
      <g font-size="11" font-weight="800" text-anchor="middle" fill="var(--text)">
        <text x="380" y="194">μ (میانگین)</text>
        <text x="280" y="194">μ − σ</text><text x="480" y="194">μ + σ</text>
        <text x="180" y="194">μ − 2σ</text><text x="580" y="194">μ + 2σ</text>
        <text x="80" y="194">μ − 3σ</text><text x="680" y="194">μ + 3σ</text>
        <text x="380" y="114" fill="#2563eb" font-size="13">۶۸٫۲٪</text>
        <text x="380" y="138" fill="#7c3aed" font-size="11.5">۹۵٫۴٪ (±2σ)</text>
        <text x="380" y="160" fill="#c026d3" font-size="11">۹۹٫۷٪ (±3σ)</text>
      </g>
    </svg>`
  },

  'en-tense-timeline': {
    id: 'en-tense-timeline',
    title: 'خط زمانی ۱۲ زمان اصلی انگلیسی (از گذشته تا آینده)',
    caption: 'کلمه کلیدی جمله (since/for, yesterday, already, by tomorrow) در ۹۰٪ تست‌های گرامر بلافاصله زمان درست را لو می‌دهد.',
    svg: `<svg viewBox="0 0 760 205" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arwEn" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#0891b2"/></marker></defs>
      <line x1="36" y1="96" x2="722" y2="96" stroke="#0891b2" stroke-width="3.5" marker-end="url(#arwEn)"/>
      <!-- Past -->
      <rect x="44" y="28" width="196" height="52" rx="10" fill="#7c3aed" fill-opacity="0.16" stroke="#7c3aed" stroke-width="1.8"/>
      <text x="142" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">PAST (گذشته)</text>
      <text x="142" y="69" text-anchor="middle" font-size="10.2" fill="var(--text)">yesterday, ago, last...</text>
      <circle cx="142" cy="96" r="8" fill="#7c3aed"/>
      <text x="142" y="124" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--text)">Simple: V2 (went)</text>
      <text x="142" y="142" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--text)">Cont: was/were + V-ing</text>
      <text x="142" y="160" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--text)">Perf: had + P.P</text>
      <!-- Present -->
      <rect x="282" y="28" width="196" height="52" rx="10" fill="#0d9488" fill-opacity="0.18" stroke="#0d9488" stroke-width="2"/>
      <text x="380" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#0d9488">NOW / PRESENT (حال)</text>
      <text x="380" y="69" text-anchor="middle" font-size="10.2" fill="var(--text)">since, for, yet, already</text>
      <circle cx="380" cy="96" r="10" fill="#0d9488"/>
      <text x="380" y="124" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--text)">Simple: V / V-s</text>
      <text x="380" y="142" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--text)">Cont: am/is/are + V-ing</text>
      <text x="380" y="160" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--text)">Perf: have/has + P.P</text>
      <!-- Future -->
      <rect x="520" y="28" width="196" height="52" rx="10" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb" stroke-width="1.8"/>
      <text x="618" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb">FUTURE (آینده)</text>
      <text x="618" y="69" text-anchor="middle" font-size="10.2" fill="var(--text)">tomorrow, next, by...</text>
      <circle cx="618" cy="96" r="8" fill="#2563eb"/>
      <text x="618" y="124" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--text)">Simple: will + V</text>
      <text x="618" y="142" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--text)">Going to: be going to + V</text>
      <text x="618" y="160" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--text)">Perf: will have + P.P</text>
      <!-- Perfect bridge -->
      <path d="M 148 92 Q 260 66 372 92" fill="none" stroke="#ea580c" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="260" y="186" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ea580c">Present Perfect = پل ارتباطی بین گذشته تا همین الان (since / for)</text>
    </svg>`
  },

  'pe-negative-marking': {
    id: 'pe-negative-marking',
    title: 'فرمول نمره منفی (۱/۳) و امید ریاضی حدس زدن در آزمون استخدامی',
    caption: 'با حذف ۲ گزینه (حدس ۵۰/۵۰)، امید ریاضی مثبت است (+۱/۳). حدس کاملاً کورکورانه امید ریاضی صفر دارد و ریسک را بالا می‌برد.',
    svg: `<svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="18" width="712" height="40" rx="10" fill="#dc2626" fill-opacity="0.14" stroke="#dc2626" stroke-width="1.8"/>
      <text x="380" y="43" text-anchor="middle" font-size="13.5" font-weight="900" fill="#dc2626">درصد خام = [ (3 × درست − غلط) / (3 × کل سوالات) ] × 100</text>
      <g text-anchor="middle" font-weight="700">
        <rect x="24" y="76" width="222" height="96" rx="12" fill="var(--bg-subtle)" stroke="#64748b" stroke-width="1.6"/>
        <text x="135" y="102" font-size="12" fill="var(--text)">حدس تصادفی (۴ گزینه)</text>
        <text x="135" y="128" font-size="18" font-weight="900" fill="#64748b">E = 0</text>
        <text x="135" y="152" font-size="10.5" fill="var(--text-muted)">سود صفر • ریسک بالا (بزنید: خیر)</text>

        <rect x="269" y="76" width="222" height="96" rx="12" fill="#f59e0b" fill-opacity="0.15" stroke="#d97706" stroke-width="1.8"/>
        <text x="380" y="102" font-size="12" fill="#d97706">حذف ۱ گزینه (۳ گزینه)</text>
        <text x="380" y="128" font-size="18" font-weight="900" fill="#d97706">E = +0.11</text>
        <text x="380" y="152" font-size="10.5" fill="var(--text-muted)">کمی مثبت • فقط در صورت اطمینان نسبی</text>

        <rect x="514" y="76" width="222" height="96" rx="12" fill="#16a34a" fill-opacity="0.16" stroke="#16a34a" stroke-width="2"/>
        <text x="625" y="102" font-size="12" fill="#16a34a">حذف ۲ گزینه (۵۰ / ۵۰)</text>
        <text x="625" y="128" font-size="18" font-weight="900" fill="#16a34a">E = +0.33</text>
        <text x="625" y="152" font-size="10.5" fill="var(--text-muted)">ارزش ریاضی مثبت ← حتماً پاسخ دهید!</text>
      </g>
    </svg>`
  },

  /* ==================== NETWORK EXPANSION DIAGRAMS ==================== */
  'net-mtu-fragment': {
    id: 'net-mtu-fragment',
    title: 'تقطیع (Fragmentation) بسته ۴۰۰۰ بایتی IPv4 روی لینک با MTU = 1500 بایت',
    caption: 'هدر IPv4 برابر ۲۰ بایت است؛ بنابراین حداکثر داده در هر قطعه ۱۴۸۰ بایت (بخش‌پذیر بر ۸) است. فیلد Offset بر حسب واحدهای ۸ بایتی محاسبه می‌شود!',
    svg: `<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <!-- Original Packet -->
      <text x="380" y="22" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--text)">بسته اصلی IPv4 (جمعاً ۴۰۰۰ بایت = ۲۰ بایت هدر + ۳۹۸۰ بایت داده)</text>
      <rect x="60" y="32" width="52" height="32" rx="5" fill="#dc2626" fill-opacity="0.22" stroke="#dc2626" stroke-width="1.6"/>
      <text x="86" y="52" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">20B</text>
      <rect x="112" y="32" width="588" height="32" rx="5" fill="#2563eb" fill-opacity="0.18" stroke="#2563eb" stroke-width="1.6"/>
      <text x="406" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">Payload = 3980 بایت (DF = 0 ← اجازه تقطیع دارد)</text>

      <!-- Arrow down -->
      <text x="380" y="84" text-anchor="middle" font-size="11.2" font-weight="800" fill="#ea580c">⬇ عبور از لینک با MTU = 1500 بایت (حداکثر Payload هر قطعه = 1480 بایت = 185 × 8) ⬇</text>

      <!-- Frag 1 -->
      <g transform="translate(26,98)">
        <rect width="224" height="80" rx="10" fill="var(--bg-subtle)" stroke="#0d9488" stroke-width="1.8"/>
        <rect x="10" y="10" width="38" height="24" rx="4" fill="#dc2626" fill-opacity="0.2" stroke="#dc2626"/>
        <text x="29" y="26" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">20B</text>
        <rect x="48" y="10" width="166" height="24" rx="4" fill="#0d9488" fill-opacity="0.2" stroke="#0d9488"/>
        <text x="131" y="26" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">Data: 1480B (0..1479)</text>
        <text x="112" y="51" text-anchor="middle" font-size="11" font-weight="800" fill="#0d9488">قطعه ۱ (کل: 1500B)</text>
        <text x="112" y="69" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--text-muted)">MF = 1  |  Offset = 0</text>
      </g>
      <!-- Frag 2 -->
      <g transform="translate(268,98)">
        <rect width="224" height="80" rx="10" fill="var(--bg-subtle)" stroke="#2563eb" stroke-width="1.8"/>
        <rect x="10" y="10" width="38" height="24" rx="4" fill="#dc2626" fill-opacity="0.2" stroke="#dc2626"/>
        <text x="29" y="26" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">20B</text>
        <rect x="48" y="10" width="166" height="24" rx="4" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb"/>
        <text x="131" y="26" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">Data: 1480B (1480..2959)</text>
        <text x="112" y="51" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">قطعه ۲ (کل: 1500B)</text>
        <text x="112" y="69" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--text-muted)">MF = 1  |  Offset = 1480÷8 = 185</text>
      </g>
      <!-- Frag 3 -->
      <g transform="translate(510,98)">
        <rect width="224" height="80" rx="10" fill="var(--bg-subtle)" stroke="#7c3aed" stroke-width="1.8"/>
        <rect x="10" y="10" width="38" height="24" rx="4" fill="#dc2626" fill-opacity="0.2" stroke="#dc2626"/>
        <text x="29" y="26" text-anchor="middle" font-size="9.5" font-weight="800" fill="#dc2626">20B</text>
        <rect x="48" y="10" width="166" height="24" rx="4" fill="#7c3aed" fill-opacity="0.2" stroke="#7c3aed"/>
        <text x="131" y="26" text-anchor="middle" font-size="10" font-weight="800" fill="var(--text)">Data: 1020B (2960..3979)</text>
        <text x="112" y="51" text-anchor="middle" font-size="11" font-weight="800" fill="#7c3aed">قطعه ۳ (کل: 1040B)</text>
        <text x="112" y="69" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--text-muted)">MF = 0  |  Offset = 2960÷8 = 370</text>
      </g>
      <text x="380" y="204" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--text-muted)">اگر DF = 1 باشد و بسته از MTU بزرگ‌تر شود ← روتر بسته را دور می‌ریزد و پیام ICMP Type 3 Code 4 برمی‌گرداند.</text>
    </svg>`
  },

  'net-ethernet-vlan': {
    id: 'net-ethernet-vlan',
    title: 'ساختار فریم اترنت (همراه با تگ ۴ بایتی 802.1Q) و پورت‌های Access / Trunk',
    caption: 'حداقل فریم اترنت ۶۴ بایت و حداکثر آن ۱۵۱۸ بایت (بدون تگ) یا ۱۵۲۲ بایت (با تگ 802.1Q) است. لینک Trunk ترافیک چند VLAN را با تگ عبور می‌دهد.',
    svg: `<svg viewBox="0 0 760 225" xmlns="http://www.w3.org/2000/svg">
      <text x="380" y="22" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--text)">فیلدهای فریم Ethernet II همراه با تگ اختیاری IEEE 802.1Q</text>
      <g font-size="10.2" font-weight="800" text-anchor="middle">
        <rect x="20" y="34" width="66" height="42" fill="#64748b" fill-opacity="0.2" stroke="#475569"/><text x="53" y="52" fill="var(--text)">Preamble</text><text x="53" y="67" font-size="9" fill="var(--text-muted)">7 B</text>
        <rect x="86" y="34" width="44" height="42" fill="#64748b" fill-opacity="0.28" stroke="#475569"/><text x="108" y="52" fill="var(--text)">SFD</text><text x="108" y="67" font-size="9" fill="var(--text-muted)">1 B</text>
        <rect x="130" y="34" width="90" height="42" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb"/><text x="175" y="52" fill="var(--text)">Dst MAC</text><text x="175" y="67" font-size="9" fill="var(--text-muted)">6 B</text>
        <rect x="220" y="34" width="90" height="42" fill="#2563eb" fill-opacity="0.14" stroke="#2563eb"/><text x="265" y="52" fill="var(--text)">Src MAC</text><text x="265" y="67" font-size="9" fill="var(--text-muted)">6 B</text>
        <rect x="310" y="34" width="76" height="42" fill="#f59e0b" fill-opacity="0.28" stroke="#d97706" stroke-dasharray="4 2" stroke-width="1.8"/><text x="348" y="52" fill="#d97706">802.1Q</text><text x="348" y="67" font-size="9" fill="#d97706">4 B (تگ)</text>
        <rect x="386" y="34" width="66" height="42" fill="#7c3aed" fill-opacity="0.2" stroke="#7c3aed"/><text x="419" y="52" fill="var(--text)">Type</text><text x="419" y="67" font-size="9" fill="var(--text-muted)">2 B</text>
        <rect x="452" y="34" width="218" height="42" fill="#0d9488" fill-opacity="0.2" stroke="#0d9488"/><text x="561" y="52" fill="var(--text)">Payload (Data + Pad)</text><text x="561" y="67" font-size="9" fill="var(--text-muted)">46 – 1500 B</text>
        <rect x="670" y="34" width="70" height="42" fill="#dc2626" fill-opacity="0.2" stroke="#dc2626"/><text x="705" y="52" fill="#dc2626">FCS</text><text x="705" y="67" font-size="9" fill="var(--text-muted)">4 B (CRC)</text>
      </g>
      <!-- Access vs Trunk -->
      <rect x="30" y="102" width="180" height="92" rx="12" fill="var(--bg-subtle)" stroke="#0d9488" stroke-width="1.8"/>
      <text x="120" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="#0d9488">Switch 1</text>
      <rect x="48" y="138" width="66" height="24" rx="5" fill="#2563eb" fill-opacity="0.2"/><text x="81" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">VLAN 10</text>
      <rect x="124" y="138" width="66" height="24" rx="5" fill="#ea580c" fill-opacity="0.2"/><text x="157" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">VLAN 20</text>
      <text x="120" y="182" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">پورت‌های Access (بدون تگ)</text>

      <line x1="210" y1="148" x2="550" y2="148" stroke="#d97706" stroke-width="6"/>
      <rect x="292" y="122" width="176" height="22" rx="11" fill="var(--bg-elevated)" stroke="#d97706" stroke-width="1.6"/>
      <text x="380" y="137" text-anchor="middle" font-size="10.5" font-weight="800" fill="#d97706">Trunk Port (802.1Q Tagged)</text>
      <text x="380" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-muted)">حمل هم‌زمان VLAN 10, 20, 30 (Native VLAN بدون تگ)</text>

      <rect x="550" y="102" width="180" height="92" rx="12" fill="var(--bg-subtle)" stroke="#7c3aed" stroke-width="1.8"/>
      <text x="640" y="126" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">Router / L3 Switch</text>
      <text x="640" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">Inter-VLAN Routing</text>
      <text x="640" y="172" text-anchor="middle" font-size="9.8" fill="var(--text-muted)">Subinterface (g0/0.10) یا SVI</text>
      <text x="380" y="213" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-muted)">کل فریم بدون Preamble/SFD: حداقل 64B • حداکثر 1518B (با 802.1Q: 1522B)</text>
    </svg>`
  },

  'net-dhcp-dora': {
    id: 'net-dhcp-dora',
    title: 'فرآیند ۴ مرحله‌ای DHCP (DORA) و تفاوت Forward / Reverse Proxy',
    caption: 'در DHCP کلاینت از پورت UDP 68 و سرور از UDP 67 استفاده می‌کند. Forward Proxy پشت کلاینت و Reverse Proxy جلوی سرورها قرار می‌گیرد.',
    svg: `<svg viewBox="0 0 760 225" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arwD1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#2563eb"/></marker>
        <marker id="arwD2" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#0d9488"/></marker>
      </defs>
      <!-- Left: DORA -->
      <rect x="18" y="14" width="356" height="196" rx="14" fill="var(--bg-subtle)" stroke="#2563eb" stroke-width="1.6"/>
      <text x="196" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="#2563eb">DHCP DORA (UDP 68 ↔ 67)</text>
      <text x="86" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text)">Client</text>
      <text x="306" y="58" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text)">DHCP Server</text>
      <line x1="86" y1="66" x2="86" y2="196" stroke="var(--border-strong)" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="306" y1="66" x2="306" y2="196" stroke="var(--border-strong)" stroke-width="2" stroke-dasharray="4 3"/>
      <line x1="90" y1="84" x2="300" y2="96" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arwD1)"/>
      <text x="196" y="80" text-anchor="middle" font-size="10.2" font-weight="800" fill="#2563eb">1. Discover (Broadcast)</text>
      <line x1="302" y1="116" x2="92" y2="128" stroke="#0d9488" stroke-width="2.2" marker-end="url(#arwD2)"/>
      <text x="196" y="112" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0d9488">2. Offer (پیشنهاد IP)</text>
      <line x1="90" y1="148" x2="300" y2="160" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arwD1)"/>
      <text x="196" y="144" text-anchor="middle" font-size="10.2" font-weight="800" fill="#2563eb">3. Request (Broadcast)</text>
      <line x1="302" y1="180" x2="92" y2="192" stroke="#0d9488" stroke-width="2.2" marker-end="url(#arwD2)"/>
      <text x="196" y="176" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0d9488">4. ACK (تأیید و اجاره)</text>

      <!-- Right: Proxy vs Reverse Proxy -->
      <rect x="392" y="14" width="350" height="196" rx="14" fill="var(--bg-subtle)" stroke="#7c3aed" stroke-width="1.6"/>
      <text x="567" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="#7c3aed">Forward Proxy در برابر Reverse Proxy</text>
      <!-- Forward -->
      <text x="567" y="60" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-muted)">Forward Proxy (مخفی کردن کلاینت، فیلتر خروج)</text>
      <rect x="410" y="70" width="76" height="32" rx="7" fill="#2563eb" fill-opacity="0.2" stroke="#2563eb"/><text x="448" y="90" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--text)">Clients</text>
      <rect x="522" y="70" width="90" height="32" rx="7" fill="#f59e0b" fill-opacity="0.22" stroke="#d97706"/><text x="567" y="90" text-anchor="middle" font-size="10.2" font-weight="800" fill="#d97706">F-Proxy</text>
      <rect x="648" y="70" width="76" height="32" rx="7" fill="#64748b" fill-opacity="0.2" stroke="#475569"/><text x="686" y="90" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--text)">Internet</text>
      <line x1="486" y1="86" x2="518" y2="86" stroke="#2563eb" stroke-width="2" marker-end="url(#arwD1)"/>
      <line x1="612" y1="86" x2="644" y2="86" stroke="#2563eb" stroke-width="2" marker-end="url(#arwD1)"/>
      <!-- Reverse -->
      <text x="567" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-muted)">Reverse Proxy (مخفی کردن سرور، Load Balance / SSL)</text>
      <rect x="410" y="148" width="76" height="32" rx="7" fill="#64748b" fill-opacity="0.2" stroke="#475569"/><text x="448" y="168" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--text)">Internet</text>
      <rect x="522" y="148" width="90" height="32" rx="7" fill="#0d9488" fill-opacity="0.22" stroke="#0d9488"/><text x="567" y="168" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0d9488">R-Proxy</text>
      <rect x="648" y="148" width="76" height="32" rx="7" fill="#7c3aed" fill-opacity="0.2" stroke="#7c3aed"/><text x="686" y="168" text-anchor="middle" font-size="10.2" font-weight="800" fill="var(--text)">Servers</text>
      <line x1="486" y1="164" x2="518" y2="164" stroke="#0d9488" stroke-width="2" marker-end="url(#arwD2)"/>
      <line x1="612" y1="164" x2="644" y2="164" stroke="#0d9488" stroke-width="2" marker-end="url(#arwD2)"/>
    </svg>`
  },

  'net-arp-mitm': {
    id: 'net-arp-mitm',
    title: 'نحوه وقوع حمله ARP Spoofing و مرد میانی (Man-in-the-Middle)',
    caption: 'مهاجم با ارسال پاسخ ARP جعلی، خودش را جای روتر (به قربانی) و جای قربانی (به روتر) معرفی می‌کند تا کل ترافیک را شنود/دستکاری کند.',
    svg: `<svg viewBox="0 0 760 198" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arwR" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#dc2626"/></marker>
      </defs>
      <!-- Victim -->
      <rect x="28" y="42" width="170" height="76" rx="12" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb" stroke-width="2"/>
      <text x="113" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--text)">قربانی (Victim)</text>
      <text x="113" y="90" text-anchor="middle" font-size="10" fill="var(--text-muted)">IP: 192.168.1.10</text>
      <text x="113" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">جدول ARP آلوده‌شده!</text>
      <!-- Attacker -->
      <rect x="295" y="96" width="170" height="76" rx="12" fill="#dc2626" fill-opacity="0.18" stroke="#dc2626" stroke-width="2.2"/>
      <text x="380" y="124" text-anchor="middle" font-size="12.5" font-weight="800" fill="#dc2626">مهاجم (MITM)</text>
      <text x="380" y="144" text-anchor="middle" font-size="10" fill="var(--text)">MAC: AA:BB:CC:XX</text>
      <text x="380" y="160" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">شنود و تزریق ترافیک</text>
      <!-- Gateway -->
      <rect x="562" y="42" width="170" height="76" rx="12" fill="#0d9488" fill-opacity="0.16" stroke="#0d9488" stroke-width="2"/>
      <text x="647" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--text)">درگاه (Gateway)</text>
      <text x="647" y="90" text-anchor="middle" font-size="10" fill="var(--text-muted)">IP: 192.168.1.1</text>
      <text x="647" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">جدول ARP آلوده‌شده!</text>
      <!-- Broken direct path -->
      <line x1="202" y1="68" x2="558" y2="68" stroke="var(--border-strong)" stroke-width="2" stroke-dasharray="6 5"/>
      <text x="380" y="58" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--text-muted)">مسیر اصلی دور زده شده (✕)</text>
      <!-- Poisoned arrows -->
      <path d="M 295 128 L 200 100" fill="none" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arwR)"/>
      <text x="236" y="132" text-anchor="middle" font-size="9.6" font-weight="800" fill="#dc2626">«من 192.168.1.1 هستم!»</text>
      <path d="M 465 128 L 560 100" fill="none" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arwR)"/>
      <text x="524" y="132" text-anchor="middle" font-size="9.6" font-weight="800" fill="#dc2626">«من 192.168.1.10 هستم!»</text>
      <text x="380" y="189" text-anchor="middle" font-size="10.5" font-weight="700" fill="#16a34a">راه مقابله: Dynamic ARP Inspection (DAI) روی سوئیچ + Static ARP + رمزنگاری TLS/HTTPS</text>
    </svg>`
  },

  'net-vlsm-pie': {
    id: 'net-vlsm-pie',
    title: 'تخصیص بهینه فضای آدرس 192.168.10.0/24 با روش VLSM (از بزرگ به کوچک)',
    caption: 'قاعده طلایی VLSM: همیشه واحدها را از بیشترین نیاز میزبان به کمترین مرتب کنید تا هیچ هم‌پوشانی و هدررفت فضای آدرس رخ ندهد.',
    svg: `<svg viewBox="0 0 760 165" xmlns="http://www.w3.org/2000/svg">
      <text x="380" y="24" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--text)">چیدمان ۲۵۶ آدرس شبکه 192.168.10.0/24 به روش VLSM</text>
      <!-- Total width = 720px for 256 IPs (~2.8125 px/IP) -->
      <g font-weight="800" text-anchor="middle">
        <rect x="20" y="42" width="360" height="66" rx="6" fill="#2563eb" fill-opacity="0.22" stroke="#2563eb" stroke-width="1.8"/>
        <text x="200" y="68" font-size="12.5" fill="var(--text)">واحد A — نیاز: 100 میزبان → /25</text>
        <text x="200" y="88" font-size="10.5" fill="#2563eb">.0 – .127  (126 معتبر | Block 128)</text>

        <rect x="380" y="42" width="180" height="66" rx="6" fill="#0d9488" fill-opacity="0.22" stroke="#0d9488" stroke-width="1.8"/>
        <text x="470" y="68" font-size="11.5" fill="var(--text)">B (50) → /26</text>
        <text x="470" y="88" font-size="9.8" fill="#0d9488">.128 – .191 (62)</text>

        <rect x="560" y="42" width="90" height="66" rx="6" fill="#7c3aed" fill-opacity="0.22" stroke="#7c3aed" stroke-width="1.8"/>
        <text x="605" y="68" font-size="10.5" fill="var(--text)">C (25)</text>
        <text x="605" y="86" font-size="9.2" fill="#7c3aed">/27 (.192–.223)</text>

        <rect x="650" y="42" width="45" height="66" rx="5" fill="#ea580c" fill-opacity="0.22" stroke="#ea580c" stroke-width="1.6"/>
        <text x="672" y="70" font-size="9.2" fill="var(--text)">D</text>
        <text x="672" y="86" font-size="8.6" fill="#ea580c">/28</text>

        <rect x="695" y="42" width="14" height="66" rx="3" fill="#dc2626" fill-opacity="0.28" stroke="#dc2626"/>
        <rect x="709" y="42" width="31" height="66" rx="4" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-dasharray="3 2"/>
        <text x="724" y="78" font-size="8.5" fill="var(--text-muted)">آزاد</text>
      </g>
      <text x="380" y="132" text-anchor="middle" font-size="10.6" font-weight="700" fill="var(--text-muted)">واحد D: .224–.239 (/28، 14 میزبان)  |  لینک P2P (قرمز): .240–.243 (/30، 2 میزبان)  |  رزرو/آزاد: .244–.255 (12 آدرس)</text>
      <text x="380" y="151" text-anchor="middle" font-size="10.2" font-weight="800" fill="#16a34a">کل مصرف: 128 + 64 + 32 + 16 + 4 = 244 آدرس — بدون هیچ‌گونه تداخل!</text>
    </svg>`
  },

  /* ==================== SOCIAL SECURITY LAW DIAGRAMS ==================== */
  'ss-premium-split': {
    id: 'ss-premium-split',
    title: 'تفکیک نرخ حق بیمه در ماده ۲۸ قانون تأمین اجتماعی (+ ۳٪ بیمه بیکاری)',
    caption: 'پایه قانونی ماده ۲۸ برابر ۳۰٪ است (۷٪ بیمه‌شده + ۲۰٪ کارفرما + ۳٪ دولت). برای کارگران مشمول قانون کار، ۳٪ بیمه بیکاری توسط کارفرما اضافه می‌شود (مجموعاً ۳۳٪).',
    svg: `<svg viewBox="0 0 760 198" xmlns="http://www.w3.org/2000/svg">
      <text x="380" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="var(--text)">نحوه تأمین حق بیمه مزد یا حقوق (ماده ۲۸ + ماده ۵ قانون بیمه بیکاری)</text>
      <!-- Stacked bar width = 660px for 33% (20px per 1%) -->
      <g font-weight="800" text-anchor="middle">
        <rect x="50" y="48" width="140" height="58" rx="6" fill="#2563eb" fill-opacity="0.24" stroke="#2563eb" stroke-width="2"/>
        <text x="120" y="74" font-size="14" fill="#2563eb">۷٪</text>
        <text x="120" y="94" font-size="10.5" fill="var(--text)">سهم بیمه‌شده</text>

        <rect x="190" y="48" width="400" height="58" rx="6" fill="#0d9488" fill-opacity="0.24" stroke="#0d9488" stroke-width="2"/>
        <text x="390" y="74" font-size="14" fill="#0d9488">۲۰٪</text>
        <text x="390" y="94" font-size="10.8" fill="var(--text)">سهم کارفرما (ماده ۲۸)</text>

        <rect x="590" y="48" width="60" height="58" rx="6" fill="#d97706" fill-opacity="0.24" stroke="#d97706" stroke-width="2"/>
        <text x="620" y="74" font-size="13" fill="#d97706">۳٪</text>
        <text x="620" y="94" font-size="9.5" fill="var(--text)">دولت</text>

        <rect x="656" y="48" width="60" height="58" rx="6" fill="#7c3aed" fill-opacity="0.26" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="686" y="74" font-size="13" fill="#7c3aed">۳٪</text>
        <text x="686" y="94" font-size="9.2" fill="var(--text)">بیکاری</text>
      </g>
      <!-- Brackets -->
      <line x1="50" y1="122" x2="650" y2="122" stroke="#0d9488" stroke-width="2.5"/>
      <rect x="235" y="110" width="230" height="24" rx="12" fill="var(--bg-elevated)" stroke="#0d9488"/>
      <text x="350" y="126" text-anchor="middle" font-size="11" font-weight="800" fill="#0d9488">مجموع ماده ۲۸ = ۳۰ درصد</text>
      <rect x="50" y="148" width="666" height="34" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
      <text x="383" y="169" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">پرداخت ۳٪ بیمه بیکاری بر عهده کارفرماست → سهم واقعی کارفرما در مشمولان قانون کار: ۲۳٪ و کل حق بیمه: ۳۳٪</text>
    </svg>`
  },

  'ss-claims-flow': {
    id: 'ss-claims-flow',
    title: 'مسیر قانونی اعتراض به بدهی بیمه‌ای و هیأت‌های تشخیص مطالبات (مواد ۴۲ تا ۵۰)',
    caption: 'مهلت اعتراض به ابلاغ بدهی ۳۰ روز و مهلت تجدیدنظر از رأی هیأت بدوی ۲۰ روز است. رأی هیأت تجدیدنظر قطعی و لازم‌الاجراست.',
    svg: `<svg viewBox="0 0 760 198" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arwSS" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#0e7490"/></marker></defs>
      <g text-anchor="middle" font-weight="700">
        <rect x="18" y="34" width="132" height="82" rx="12" fill="#2563eb" fill-opacity="0.16" stroke="#2563eb" stroke-width="1.8"/>
        <text x="84" y="62" font-size="11.5" font-weight="800" fill="#2563eb">ابلاغ بدهی</text>
        <text x="84" y="82" font-size="10" fill="var(--text)">(ماده ۴۲)</text>
        <text x="84" y="102" font-size="9.5" fill="var(--text-muted)">مهلت: ۳۰ روز</text>

        <rect x="190" y="34" width="150" height="82" rx="12" fill="#0e7490" fill-opacity="0.18" stroke="#0e7490" stroke-width="1.8"/>
        <text x="265" y="60" font-size="11.5" font-weight="800" fill="#0e7490">هیأت بدوی</text>
        <text x="265" y="80" font-size="10" fill="var(--text)">تشخیص مطالبات (م ۴۳)</text>
        <text x="265" y="100" font-size="9.5" fill="var(--text-muted)">۴ عضو • مهلت اعتراض: ۲۰ روز</text>

        <rect x="380" y="34" width="170" height="82" rx="12" fill="#7c3aed" fill-opacity="0.18" stroke="#7c3aed" stroke-width="1.8"/>
        <text x="465" y="60" font-size="11.5" font-weight="800" fill="#7c3aed">هیأت تجدیدنظر</text>
        <text x="465" y="80" font-size="10" fill="var(--text)">(ماده ۴۴ — مرکز استان)</text>
        <text x="465" y="100" font-size="9.5" fill="var(--text-muted)">۵ عضو • رأی قطعی و لازم‌الاجرا</text>

        <rect x="590" y="34" width="152" height="82" rx="12" fill="#dc2626" fill-opacity="0.16" stroke="#dc2626" stroke-width="1.8"/>
        <text x="666" y="62" font-size="11.5" font-weight="800" fill="#dc2626">اجراییات ثبت</text>
        <text x="666" y="82" font-size="10" fill="var(--text)">(ماده ۵۰)</text>
        <text x="666" y="102" font-size="9.5" fill="var(--text-muted)">وصول مطالبات قطعی</text>
      </g>
      <line x1="150" y1="75" x2="186" y2="75" stroke="#0e7490" stroke-width="2.2" marker-end="url(#arwSS)"/>
      <line x1="340" y1="75" x2="376" y2="75" stroke="#0e7490" stroke-width="2.2" marker-end="url(#arwSS)"/>
      <line x1="550" y1="75" x2="586" y2="75" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arwSS)"/>
      <rect x="18" y="138" width="724" height="38" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
      <text x="380" y="161" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--text)">اگر اصل حق‌بیمه بیش از ۱٬۵۰۰٬۰۰۰ ریال باشد رأی بدوی قابل تجدیدنظر است؛ عدم اعتراض در مهلت مقرر = قطعیت و اجرا (م ۵۰)</text>
    </svg>`
  }
};

