(() => {
  'use strict';

  const STORAGE_KEY = 'azmoon_yar_state_v1';
  const OPT_LABELS = ['الف', 'ب', 'ج', 'د'];
  const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

  function toFa(val) {
    return String(val).replace(/\d/g, d => FA_DIGITS[d]);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getLessonData(subjectId) {
    const subj = window.EXAM_SUBJECTS.find(s => s.id === subjectId);
    if (!subj || subj.status !== 'ready' || !subj.dataVar) return null;
    return window[subj.dataVar] || null;
  }

  function getReadySubjects() {
    return window.EXAM_SUBJECTS.filter(s => s.status === 'ready' && getLessonData(s.id));
  }

  function defaultExamDate() {
    const d = new Date();
    d.setDate(d.getDate() + 20);
    return d.toISOString().slice(0, 10);
  }

  function createDefaultState() {
    return {
      theme: 'light',
      fontFamily: 'vazirmatn',
      fontSize: 'md',
      examDate: defaultExamDate(),
      dailyGoal: 30,
      activeSubjectId: getReadySubjects()[0]?.id || 'data-security',
      progress: {
        // [subjectId]: { answered: { [qId]: { selected, correct, ts } }, bookmarks: [qId], readLessons: [topicId], wrongIds: [qId] }
      },
      history: [] // [{ ts, subjectId, mode, total, correct, wrong, blank, rawPct, negPct }]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return { ...createDefaultState(), ...parsed };
    } catch {
      return createDefaultState();
    }
  }

  let state = loadState();
  let currentView = 'dashboard';
  let activeLessonTopicId = null;
  let activeQuiz = null; // { subjectId, mode, negativeMarking, timeLimitSec, remainingSec, timerId, questions, answers, index, finished, showPalette }
  let bankFilters = { search: '', topic: 'all', onlyNotes: false, showAnswers: true, limit: 50 };
  let mistakesTab = 'wrong'; // 'wrong' | 'bookmarks'
  let mobileTocOpen = false;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not save state:', e);
    }
  }

  function getSubjProgress(subjectId) {
    if (!state.progress[subjectId]) {
      state.progress[subjectId] = { answered: {}, bookmarks: [], readLessons: [], wrongIds: [] };
    }
    const p = state.progress[subjectId];
    if (!p.answered) p.answered = {};
    if (!p.bookmarks) p.bookmarks = [];
    if (!p.readLessons) p.readLessons = [];
    if (!p.wrongIds) p.wrongIds = [];
    return p;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2500);
  }

  function getDaysLeft() {
    const target = new Date(state.examDate + 'T23:59:59');
    const now = new Date();
    const diff = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
    return Math.max(0, diff);
  }

  function formatFaDate(iso) {
    try {
      const d = new Date(iso + 'T12:00:00');
      return new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' }).format(d);
    } catch {
      return iso;
    }
  }

  function todayAnsweredCount() {
    const today = new Date().toISOString().slice(0, 10);
    let count = 0;
    Object.values(state.progress).forEach(p => {
      Object.values(p.answered || {}).forEach(a => {
        if (a.ts && a.ts.slice(0, 10) === today) count++;
      });
    });
    return count;
  }

  function getTotalMistakesAndBookmarks() {
    let wrong = 0, bm = 0;
    getReadySubjects().forEach(s => {
      const p = getSubjProgress(s.id);
      wrong += p.wrongIds.length;
      bm += p.bookmarks.length;
    });
    return { wrong, bm };
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.setAttribute('data-font', state.fontFamily || 'vazirmatn');
    document.documentElement.setAttribute('data-font-size', state.fontSize || 'md');
    const icon = document.getElementById('themeIcon');
    const label = document.getElementById('themeLabel');
    if (icon && label) {
      icon.textContent = state.theme === 'dark' ? '☀️' : '🌙';
      label.textContent = state.theme === 'dark' ? 'حالت روز' : 'حالت شب';
    }
  }

  function updateChrome() {
    applyTheme();
    const daysLeft = getDaysLeft();
    document.getElementById('sidebarDaysLeft').textContent = toFa(daysLeft);
    document.getElementById('sidebarExamDate').textContent = formatFaDate(state.examDate);

    const subj = window.EXAM_SUBJECTS.find(s => s.id === state.activeSubjectId) || getReadySubjects()[0];
    document.getElementById('sidebarActiveSubjectTitle').textContent = subj ? subj.title : '—';

    const { wrong } = getTotalMistakesAndBookmarks();
    document.getElementById('navMistakesCount').textContent = toFa(wrong);
    const mbnBadge = document.getElementById('mbnMistakesCount');
    if (mbnBadge) {
      mbnBadge.textContent = toFa(wrong);
      mbnBadge.classList.toggle('is-zero', wrong === 0);
    }

    const select = document.getElementById('globalSubjectSelect');
    const ready = getReadySubjects();
    select.innerHTML = ready.map(s =>
      `<option value="${s.id}" ${s.id === state.activeSubjectId ? 'selected' : ''}>${s.icon} ${escapeHtml(s.title)}</option>`
    ).join('');

    document.querySelectorAll('.nav-item, .mbn-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === currentView || (currentView === 'quiz' && btn.dataset.view === 'quiz-setup'));
    });

    const titles = {
      dashboard: ['داشبورد و نقشه راه ۲۰ روزه', 'مرور منظم درس به درس برای آمادگی آزمون استخدامی'],
      study: [`درس‌نامه: ${subj?.title || ''}`, 'مطالعه نکته‌محور مباحث و دام‌های تستی'],
      'quiz-setup': [`تنظیم آزمون: ${subj?.title || ''}`, 'حالت آموزشی یا شبیه‌سازی آزمون واقعی با نمره منفی'],
      quiz: [`در حال آزمون: ${subj?.title || ''}`, 'کلیدهای میانبر: ۱ تا ۴ برای انتخاب گزینه، B برای نشان‌کردن'],
      bank: [`بانک سوالات: ${subj?.title || ''}`, 'جستجو، فیلتر و مرور سریع همراه با پاسخ‌نامه'],
      mistakes: ['مرور غلط‌ها و سوالات نشان‌شده', 'تقویت نقاط ضعف قبل از روز آزمون'],
      settings: ['تنظیمات و پشتیبان‌گیری', 'مدیریت تاریخ آزمون، هدف روزانه و ذخیره پیشرفت']
    };
    const [t, sub] = titles[currentView] || titles.dashboard;
    document.getElementById('pageTitle').textContent = t;
    document.getElementById('pageSubtitle').textContent = sub;
  }

  function stopQuizTimer() {
    if (activeQuiz && activeQuiz.timerId) {
      clearInterval(activeQuiz.timerId);
      activeQuiz.timerId = null;
    }
  }

  function navigate(view) {
    if (view !== 'quiz') stopQuizTimer();
    currentView = view;
    closeMobileSidebar();
    updateChrome();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('backdrop').classList.remove('show');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getTopicMap(lesson) {
    const map = {};
    (lesson.topics || []).forEach(t => { map[t.id] = t; });
    return map;
  }

  function getSubjectStats(subjectId) {
    const lesson = getLessonData(subjectId);
    if (!lesson) return { total: 0, answered: 0, correct: 0, wrong: 0, pct: 0, lessonsTotal: 0, lessonsRead: 0 };
    const p = getSubjProgress(subjectId);
    const total = lesson.questions.length;
    const ansVals = Object.values(p.answered);
    const answered = ansVals.length;
    const correct = ansVals.filter(a => a.correct).length;
    const wrong = answered - correct;
    const pct = answered ? Math.round((correct / answered) * 100) : 0;
    return {
      total, answered, correct, wrong, pct,
      lessonsTotal: lesson.lessons.length,
      lessonsRead: p.readLessons.length,
      wrongQueue: p.wrongIds.length,
      bookmarks: p.bookmarks.length
    };
  }

  function render() {
    const root = document.getElementById('mainContent');
    if (currentView === 'dashboard') return renderDashboard(root);
    if (currentView === 'study') return renderStudy(root);
    if (currentView === 'quiz-setup') return renderQuizSetup(root);
    if (currentView === 'quiz') return renderActiveQuiz(root);
    if (currentView === 'bank') return renderBank(root);
    if (currentView === 'mistakes') return renderMistakes(root);
    if (currentView === 'settings') return renderSettings(root);
  }

  /* ==================== 1. DASHBOARD ==================== */
  function renderDashboard(root) {
    const activeLesson = getLessonData(state.activeSubjectId);
    const stats = getSubjectStats(state.activeSubjectId);
    const daysLeft = getDaysLeft();
    const todayCount = todayAnsweredCount();
    const todayPct = Math.min(100, Math.round((todayCount / Math.max(1, state.dailyGoal)) * 100));
    const readyCount = getReadySubjects().length;
    const totalSubjects = window.EXAM_SUBJECTS.length;

    const groups = [
      { title: 'دروس تخصصی کامپیوتر و فناوری اطلاعات', category: 'تخصصی' },
      { title: 'دروس عمومی آزمون استخدامی', category: 'عمومی' },
      { title: 'جمع‌بندی و آزمون‌های گذشته', category: 'جامع' }
    ];

    root.innerHTML = `
      <section class="hero-banner">
        <div>
          <h2>تا آزمون استخدامی فقط ${toFa(daysLeft)} روز باقی مانده!</h2>
          <p>
            برنامه درس‌به‌درس طراحی شده است. همین حالا با درس اول (<strong>${escapeHtml(activeLesson?.title || 'امنیت داده')}</strong> — شامل <strong>${toFa(stats.total)} سوال کامل</strong> و <strong>${toFa(stats.lessonsTotal)} فصل درس‌نامه</strong>) شروع کن.
          </p>
          <div class="hero-actions">
            <button class="btn btn-hero-white" data-action="go-study">📘 مطالعه درس‌نامه</button>
            <button class="btn btn-hero-ghost" data-action="go-quiz-setup">📝 شروع آزمون و تست</button>
            ${stats.wrongQueue > 0 ? `<button class="btn btn-hero-ghost" data-action="quick-wrong">🔁 مرور ${toFa(stats.wrongQueue)} غلط</button>` : ''}
          </div>
        </div>
        <div class="hero-progress-box">
          <div class="big-num">${toFa(todayCount)} / ${toFa(state.dailyGoal)}</div>
          <small>تست حل‌شده امروز (${toFa(todayPct)}٪)</small>
          <div class="progress-bar" style="margin-top:10px;background:rgba(255,255,255,0.22)">
            <div class="progress-fill" style="width:${todayPct}%;background:#fff"></div>
          </div>
        </div>
      </section>

      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon" style="background:var(--primary-soft);color:var(--primary)">📊</div>
          <div>
            <div class="stat-val">${toFa(stats.answered)} / ${toFa(stats.total)}</div>
            <div class="stat-label">تست‌های پاسخ‌داده‌شده (درس فعال)</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background:var(--success-soft);color:var(--success)">🎯</div>
          <div>
            <div class="stat-val">${toFa(stats.pct)}٪</div>
            <div class="stat-label">دقت پاسخ‌گویی در درس فعال</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background:var(--secondary-soft);color:var(--secondary)">📘</div>
          <div>
            <div class="stat-val">${toFa(stats.lessonsRead)} / ${toFa(stats.lessonsTotal)}</div>
            <div class="stat-label">فصل‌های خوانده‌شده درس‌نامه</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background:var(--danger-soft);color:var(--danger)">🔁</div>
          <div>
            <div class="stat-val">${toFa(stats.wrongQueue)}</div>
            <div class="stat-label">نیاز به مرور مجدد (غلط‌ها)</div>
          </div>
        </div>
      </section>

      <div class="card" style="margin-bottom:20px">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px">
          <strong>پیشرفت کلی اضافه‌شدن دروس از فایل‌های شما</strong>
          <span class="badge badge-primary">${toFa(readyCount)} از ${toFa(totalSubjects)} درس آماده</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${Math.round((readyCount / totalSubjects) * 100)}%"></div>
        </div>
        <p style="margin:10px 0 0;font-size:12.5px;color:var(--text-soft)">
          به‌محض اینکه هر درس را کامل کردی، نام درس بعدی را بگو تا فایل PDF یا ZIP آن درس را استخراج، درس‌نامه را تدوین و به همین برنامه اضافه کنم.
        </p>
      </div>

      ${groups.map(g => {
        const list = window.EXAM_SUBJECTS.filter(s => s.category === g.category);
        return `
          <div class="section-heading">
            <h3>${g.title}</h3>
            <span class="badge badge-secondary">${toFa(list.length)} عنوان</span>
          </div>
          <div class="subjects-grid">
            ${list.map(s => {
              const ready = s.status === 'ready' && getLessonData(s.id);
              const ss = ready ? getSubjectStats(s.id) : null;
              return `
                <article class="subject-card ${ready ? 'is-ready' : 'is-pending'}">
                  ${ready ? `<div class="subject-card-cover" style="background-image:url('${s.coverImage || 'assets/covers/' + s.id + '.jpg'}'), linear-gradient(135deg, ${s.color}, #0f172a)"></div>` : ''}
                  <div class="subject-card-top">
                    <div style="display:flex;align-items:center;gap:10px">
                      <div class="subject-icon" style="background:${s.color}1a;color:${s.color}">${s.icon}</div>
                      <div>
                        <h4>${escapeHtml(s.title)}</h4>
                        <div class="subject-meta">
                          <span>🗓️ ${escapeHtml(s.dayRange)}</span>
                          <span>• اولویت ${escapeHtml(s.priority)}</span>
                        </div>
                      </div>
                    </div>
                    <span class="badge ${ready ? 'badge-ready' : 'badge-pending'}">${ready ? 'آماده' : 'در صف'}</span>
                  </div>
                  <p>${escapeHtml(s.description)}</p>
                  <div class="subject-meta">
                    <span>📄 ${escapeHtml(s.sourceFiles.join('، '))}</span>
                  </div>
                  ${ready ? `
                    <div>
                      <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--text-soft);margin-bottom:4px">
                        <span>تست: ${toFa(ss.answered)}/${toFa(ss.total)}</span>
                        <span>درس‌نامه: ${toFa(ss.lessonsRead)}/${toFa(ss.lessonsTotal)}</span>
                      </div>
                      <div class="progress-bar"><div class="progress-fill" style="width:${Math.round((ss.answered / Math.max(1, ss.total)) * 100)}%"></div></div>
                    </div>
                    <div class="subject-card-actions">
                      <button class="btn btn-soft btn-sm" data-open-subject="${s.id}" data-target="study">📘 درس‌نامه</button>
                      <button class="btn btn-primary btn-sm" data-open-subject="${s.id}" data-target="quiz-setup">📝 آزمون</button>
                    </div>
                  ` : `
                    <div style="font-size:12px;color:var(--text-soft);padding:6px 10px;background:var(--bg-subtle);border-radius:9px;text-align:center">
                      آماده استخراج در مرحله بعدی
                    </div>
                  `}
                </article>
              `;
            }).join('')}
          </div>
        `;
      }).join('')}
    `;

    root.querySelector('[data-action="go-study"]')?.addEventListener('click', () => navigate('study'));
    root.querySelector('[data-action="go-quiz-setup"]')?.addEventListener('click', () => navigate('quiz-setup'));
    root.querySelector('[data-action="quick-wrong"]')?.addEventListener('click', () => startWrongReview(state.activeSubjectId));
    root.querySelectorAll('[data-open-subject]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeSubjectId = btn.dataset.openSubject;
        activeLessonTopicId = null;
        saveState();
        navigate(btn.dataset.target);
      });
    });
  }

  /* ==================== 2. STUDY GUIDE ==================== */
  function renderStudy(root) {
    const lesson = getLessonData(state.activeSubjectId);
    if (!lesson) {
      root.innerHTML = `<div class="empty-state"><div class="empty-icon">📭</div><h3>درس‌نامه‌ای برای این درس هنوز اضافه نشده است.</h3></div>`;
      return;
    }
    const p = getSubjProgress(state.activeSubjectId);
    const getLid = l => l.lessonId || l.topicId;
    if (!activeLessonTopicId || !lesson.lessons.some(l => getLid(l) === activeLessonTopicId)) {
      activeLessonTopicId = getLid(lesson.lessons[0]);
    }
    const currentIdx = lesson.lessons.findIndex(l => getLid(l) === activeLessonTopicId);
    const currentLesson = lesson.lessons[currentIdx];
    const currentLid = getLid(currentLesson);
    const isRead = p.readLessons.includes(currentLid);
    const qCountForTopic = lesson.questions.filter(q => q.topic === currentLesson.topicId).length;
    const readPct = Math.round((p.readLessons.length / Math.max(1, lesson.lessons.length)) * 100);
    const subjMeta = window.EXAM_SUBJECTS.find(s => s.id === state.activeSubjectId) || {};
    const diagramsLib = window.LESSON_DIAGRAMS || {};
    const lessonDiagrams = (currentLesson.diagrams || []).map(id => diagramsLib[id]).filter(Boolean);
    const lessonExamples = currentLesson.examples || [];
    const lessonRecap = currentLesson.recap || [];
    const coverSrc = subjMeta.coverImage || `assets/covers/${state.activeSubjectId}.jpg`;

    const diagramsHtml = lessonDiagrams.length ? `
      <section class="lesson-diagrams-block">
        ${lessonDiagrams.map(d => `
          <figure class="lesson-figure" data-diagram-id="${escapeHtml(d.id)}">
            <div class="lesson-figure-head">
              <span>🖼️ ${escapeHtml(d.title)}</span>
              <button type="button" class="diagram-zoom-btn" data-zoom-diagram="${escapeHtml(d.id)}">🔍 بزرگ‌نمایی</button>
            </div>
            <div class="scroll-hint" style="padding:6px 12px 0">← برای دیدن ادامه شکل بکشید یا «بزرگ‌نمایی» را بزنید</div>
            <div class="lesson-figure-canvas" data-zoom-diagram="${escapeHtml(d.id)}">
              ${d.svg}
            </div>
            ${d.caption ? `<figcaption>${escapeHtml(d.caption)}</figcaption>` : ''}
          </figure>
        `).join('')}
      </section>
    ` : '';

    const introHtml = currentLesson.intro ? `
      <section class="lesson-intro">
        <span class="lesson-section-label">✨ مقدمه فصل</span>
        <p>${escapeHtml(currentLesson.intro)}</p>
        ${(currentLesson.objectives && currentLesson.objectives.length) ? `
          <div class="lesson-objectives">
            <strong>در پایان این فصل می‌توانید:</strong>
            <ul>
              ${currentLesson.objectives.map(o => `<li>${escapeHtml(o)}</li>`).join('')}
            </ul>
          </div>
        ` : ''}
      </section>
    ` : '';

    const examplesHtml = lessonExamples.length ? `
      <section class="lesson-examples-block">
        <h4>🧩 مثال‌های حل‌شده و تمرین‌های کاربردی (${toFa(lessonExamples.length)} مثال)</h4>
        ${lessonExamples.map((ex, i) => `
          <div class="lesson-example">
            <div class="lesson-example-title">
              <span>مثال ${toFa(i + 1)}: ${escapeHtml(ex.title || 'تمرین امتحانی')}</span>
            </div>
            <div class="lesson-example-problem">${escapeHtml(ex.problem)}</div>
            <details open>
              <summary>💡 پاسخ و حل گام‌به‌گام</summary>
              <div class="lesson-example-solution">${escapeHtml(ex.solution)}</div>
            </details>
            ${ex.takeaway ? `<div class="lesson-example-takeaway">🔑 نکته کلیدی: ${escapeHtml(ex.takeaway)}</div>` : ''}
          </div>
        `).join('')}
      </section>
    ` : '';

    const recapHtml = lessonRecap.length ? `
      <section class="lesson-recap">
        <span class="lesson-section-label">✅ جمع‌بندی و مرور سریع قبل از تست</span>
        <ul>
          ${lessonRecap.map(item => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </section>
    ` : '';

    root.innerHTML = `
      <div class="study-cover-banner" style="background-image:url('${escapeHtml(coverSrc)}'), linear-gradient(135deg, ${subjMeta.color || '#0d9488'}, #0f172a)">
        <div class="study-cover-overlay">
          <div class="study-cover-info">
            <span class="badge" style="background:rgba(255,255,255,0.18);color:#fff;border:1px solid rgba(255,255,255,0.28)">
              ${subjMeta.icon || '📘'} ${escapeHtml(subjMeta.dayRange || 'درس تخصصی')} • ${toFa(lesson.lessons.length)} فصل مصور
            </span>
            <h2>درس‌نامه مصور «${escapeHtml(lesson.title)}»</h2>
            <p>${escapeHtml(lesson.courseIntro || subjMeta.description || 'آموزش گام‌به‌گام همراه با مقدمه، نمودارهای تصویری، مثال‌های حل‌شده و جمع‌بندی سریع برای آمادگی کامل در آزمون استخدامی.')}</p>
          </div>
          <div class="study-cover-progress">
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:6px">
              <span>پیشرفت مطالعه</span>
              <span>${toFa(p.readLessons.length)}/${toFa(lesson.lessons.length)} (${toFa(readPct)}٪)</span>
            </div>
            <div class="progress-bar" style="background:rgba(255,255,255,0.22)"><div class="progress-fill" style="width:${readPct}%;background:#fff"></div></div>
            <div style="display:flex;gap:6px;margin-top:10px">
              <button class="btn btn-sm" style="flex:1;background:#fff;color:#0f172a" id="quizThisTopicBtn">📝 تست فصل (${toFa(qCountForTopic)})</button>
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.18);color:#fff;border:1px solid rgba(255,255,255,0.3)" id="goBankFromStudy">📚 بانک</button>
            </div>
          </div>
        </div>
      </div>

      <div class="study-layout">
        <div>
          <button type="button" class="toc-mobile-toggle" id="tocMobileToggle">
            <span>📑 فهرست فصل‌ها (${toFa(lesson.lessons.length)} فصل)</span>
            <span id="tocMobileArrow">${mobileTocOpen ? 'بستن ▴' : 'مشاهده ▾'}</span>
          </button>
          <aside class="study-toc ${mobileTocOpen ? 'mobile-open' : ''}" id="studyTocList">
          ${lesson.lessons.map((l, i) => {
            const lid = getLid(l);
            const done = p.readLessons.includes(lid);
            const active = lid === activeLessonTopicId;
            const dCnt = (l.diagrams || []).filter(id => diagramsLib[id]).length;
            const eCnt = (l.examples || []).length;
            return `
              <button class="toc-item ${active ? 'active' : ''} ${done ? 'done' : ''}" data-topic="${lid}">
                <span class="toc-check">${done ? '✅' : '○'}</span>
                <span style="min-width:0;flex:1">
                  <span style="display:block">${escapeHtml(l.title)}</span>
                  ${(dCnt || eCnt) ? `<span class="toc-meta-pills">
                    ${dCnt ? `<span class="toc-mini-tag">🖼️ ${toFa(dCnt)} شکل</span>` : ''}
                    ${eCnt ? `<span class="toc-mini-tag">🧩 ${toFa(eCnt)} مثال</span>` : ''}
                  </span>` : ''}
                </span>
              </button>
            `;
          }).join('')}
          </aside>
        </div>

        <article class="lesson-article">
          <div class="lesson-header">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px">
              <span class="badge badge-primary">فصل ${toFa(currentIdx + 1)} از ${toFa(lesson.lessons.length)}</span>
              <span class="badge badge-secondary">⏱️ زمان مطالعه: ${escapeHtml(currentLesson.readTime || '۵ دقیقه')}</span>
            </div>
            <h3>${escapeHtml(currentLesson.title)}</h3>
            <p>${escapeHtml(currentLesson.summary)}</p>
          </div>

          ${introHtml}

          ${diagramsHtml}

          <div class="lesson-body">
            ${currentLesson.content}
          </div>

          ${examplesHtml}

          ${recapHtml}

          <div class="lesson-footer-actions">
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn ${isRead ? 'btn-soft' : 'btn-primary'}" id="toggleReadBtn">
                ${isRead ? '✅ مطالعه‌شده (لغو تیک)' : '☑️ علامت زدن به‌عنوان خوانده‌شده'}
              </button>
              <button class="btn btn-outline" id="quizThisTopicBtn2">🎯 حل ${toFa(qCountForTopic)} تست این فصل</button>
            </div>
            <div style="display:flex;gap:8px">
              <button class="btn btn-outline btn-sm" id="prevLessonBtn" ${currentIdx === 0 ? 'disabled' : ''}>→ فصل قبل</button>
              <button class="btn btn-outline btn-sm" id="nextLessonBtn" ${currentIdx === lesson.lessons.length - 1 ? 'disabled' : ''}>فصل بعد ←</button>
            </div>
          </div>
        </article>
      </div>
    `;

    root.querySelector('#tocMobileToggle')?.addEventListener('click', () => {
      mobileTocOpen = !mobileTocOpen;
      root.querySelector('#studyTocList')?.classList.toggle('mobile-open', mobileTocOpen);
      const arr = root.querySelector('#tocMobileArrow');
      if (arr) arr.textContent = mobileTocOpen ? 'بستن ▴' : 'مشاهده ▾';
    });

    root.querySelectorAll('.toc-item').forEach(btn => {
      btn.addEventListener('click', () => {
        activeLessonTopicId = btn.dataset.topic;
        mobileTocOpen = false;
        renderStudy(root);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    root.querySelectorAll('[data-zoom-diagram]').forEach(el => {
      el.addEventListener('click', () => {
        const d = diagramsLib[el.dataset.zoomDiagram];
        if (!d) return;
        const lb = document.getElementById('diagramLightbox');
        document.getElementById('lightboxTitle').textContent = d.title || 'نمودار آموزشی';
        document.getElementById('lightboxBody').innerHTML = d.svg;
        document.getElementById('lightboxCaption').textContent = d.caption || '';
        lb.classList.add('open');
        lb.setAttribute('aria-hidden', 'false');
      });
    });

    const toggleRead = () => {
      const idx = p.readLessons.indexOf(currentLid);
      if (idx >= 0) {
        p.readLessons.splice(idx, 1);
        showToast('تیک مطالعه برداشته شد.');
      } else {
        p.readLessons.push(currentLid);
        showToast('آفرین! این فصل به‌عنوان خوانده‌شده ثبت شد.');
      }
      saveState();
      renderStudy(root);
    };
    root.querySelector('#toggleReadBtn').addEventListener('click', toggleRead);

    const quizTopic = () => startQuiz({
      subjectId: state.activeSubjectId,
      mode: 'practice',
      topic: currentLesson.topicId,
      count: 0,
      shuffleQuestions: false,
      shuffleOptions: false,
      negativeMarking: false,
      timerPerQuestion: 0
    });
    root.querySelector('#quizThisTopicBtn').addEventListener('click', quizTopic);
    root.querySelector('#quizThisTopicBtn2').addEventListener('click', quizTopic);
    root.querySelector('#goBankFromStudy').addEventListener('click', () => {
      bankFilters.topic = currentLesson.topicId;
      navigate('bank');
    });

    root.querySelector('#prevLessonBtn').addEventListener('click', () => {
      if (currentIdx > 0) {
        activeLessonTopicId = getLid(lesson.lessons[currentIdx - 1]);
        renderStudy(root);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    root.querySelector('#nextLessonBtn').addEventListener('click', () => {
      if (currentIdx < lesson.lessons.length - 1) {
        activeLessonTopicId = getLid(lesson.lessons[currentIdx + 1]);
        renderStudy(root);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  /* ==================== 3. QUIZ SETUP ==================== */
  let setupConfig = {
    mode: 'practice',
    topic: 'all',
    examNum: 'all',
    count: 20,
    shuffleQuestions: true,
    shuffleOptions: false,
    negativeMarking: true,
    timerPerQuestion: 60,
    onlyWrong: false,
    onlyBookmarks: false,
    onlyNotes: false
  };

  function renderQuizSetup(root) {
    const lesson = getLessonData(state.activeSubjectId);
    if (!lesson) return;
    const p = getSubjProgress(state.activeSubjectId);
    const notesCount = lesson.questions.filter(q => q.note).length;
    const examsList = [...new Set(lesson.questions.map(q => q.exam).filter(Boolean))].sort((a, b) => a - b);
    if (setupConfig.examNum !== 'all' && !examsList.includes(Number(setupConfig.examNum))) {
      setupConfig.examNum = 'all';
    }

    const getPoolCount = () => {
      return lesson.questions.filter(q => {
        if (setupConfig.topic !== 'all' && q.topic !== setupConfig.topic) return false;
        if (setupConfig.examNum !== 'all' && q.exam !== Number(setupConfig.examNum)) return false;
        if (setupConfig.onlyWrong && !p.wrongIds.includes(q.id)) return false;
        if (setupConfig.onlyBookmarks && !p.bookmarks.includes(q.id)) return false;
        if (setupConfig.onlyNotes && !q.note) return false;
        return true;
      }).length;
    };

    const poolCount = getPoolCount();
    const counts = [10, 20, 40, 60, 0]; // 0 = همه

    root.innerHTML = `
      <div class="setup-grid">
        <div class="card">
          <h3 class="card-title">⚙️ نوع و محدوده آزمون</h3>

          <div class="field-group">
            <label>حالت برگزاری</label>
            <div class="radio-cards">
              <button class="radio-card ${setupConfig.mode === 'practice' ? 'selected' : ''}" data-mode="practice">
                <strong>💡 حالت آموزشی (تمرین)</strong>
                <small>نمایش آنی پاسخ صحیح، توضیح تشریحی و دام تستی</small>
              </button>
              <button class="radio-card ${setupConfig.mode === 'exam' ? 'selected' : ''}" data-mode="exam">
                <strong>⏱️ شبیه‌سازی آزمون واقعی</strong>
                <small>زمان‌دار، نمایش کارنامه در پایان و محاسبه نمره منفی</small>
              </button>
            </div>
          </div>

          <div class="field-group">
            <label for="setupTopic">انتخاب مبحث</label>
            <select id="setupTopic">
              <option value="all" ${setupConfig.topic === 'all' ? 'selected' : ''}>همه مباحث (${toFa(lesson.questions.length)} سوال)</option>
              ${lesson.topics.map(t => {
                const c = lesson.questions.filter(q => q.topic === t.id).length;
                return `<option value="${t.id}" ${setupConfig.topic === t.id ? 'selected' : ''}>${t.icon} ${escapeHtml(t.title)} (${toFa(c)} سوال)</option>`;
              }).join('')}
            </select>
          </div>

          ${examsList.length > 0 ? `
          <div class="field-group">
            <label for="setupExamNum">انتخاب مجموعه / آزمون منبع (اختیاری)</label>
            <select id="setupExamNum">
              <option value="all" ${setupConfig.examNum === 'all' ? 'selected' : ''}>همه مجموعه‌ها (${toFa(examsList.length)} مجموعه)</option>
              ${examsList.map(en => {
                const c = lesson.questions.filter(q => q.exam === en).length;
                const label = (lesson.examLabels && lesson.examLabels[en]) ? lesson.examLabels[en] : `آزمون شماره ${toFa(en)} (${toFa(c)} سوال)`;
                return `<option value="${en}" ${String(setupConfig.examNum) === String(en) ? 'selected' : ''}>${escapeHtml(label)}</option>`;
              }).join('')}
            </select>
          </div>
          ` : ''}

          <div class="field-group">
            <label>تعداد سوالات آزمون</label>
            <div class="chip-group">
              ${counts.map(c => `
                <button class="chip ${setupConfig.count === c ? 'selected' : ''}" data-count="${c}">
                  ${c === 0 ? `همه (${toFa(poolCount)})` : `${toFa(c)} سوال`}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="field-group">
            <label for="setupTimer">زمان هر سوال (ثانیه)</label>
            <select id="setupTimer">
              <option value="0" ${setupConfig.timerPerQuestion === 0 ? 'selected' : ''}>بدون محدودیت زمانی</option>
              <option value="45" ${setupConfig.timerPerQuestion === 45 ? 'selected' : ''}>۴۵ ثانیه (سریع)</option>
              <option value="60" ${setupConfig.timerPerQuestion === 60 ? 'selected' : ''}>۶۰ ثانیه (استاندارد آزمون استخدامی)</option>
              <option value="90" ${setupConfig.timerPerQuestion === 90 ? 'selected' : ''}>۹۰ ثانیه (آرام)</option>
            </select>
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">🎛️ فیلترهای هوشمند و تنظیمات</h3>

          <div class="switch-row">
            <span>به‌هم‌ریختن ترتیب سوالات</span>
            <input type="checkbox" id="optShuffleQ" ${setupConfig.shuffleQuestions ? 'checked' : ''} />
          </div>
          <div class="switch-row">
            <span>به‌هم‌ریختن ترتیب گزینه‌ها</span>
            <input type="checkbox" id="optShuffleO" ${setupConfig.shuffleOptions ? 'checked' : ''} />
          </div>
          <div class="switch-row">
            <span>محاسبه <strong>نمره منفی (۱/۳)</strong> در کارنامه</span>
            <input type="checkbox" id="optNeg" ${setupConfig.negativeMarking ? 'checked' : ''} />
          </div>
          <div class="switch-row">
            <span>فقط سوالات <strong>غلط‌زده‌شده</strong> (${toFa(p.wrongIds.length)})</span>
            <input type="checkbox" id="optOnlyWrong" ${setupConfig.onlyWrong ? 'checked' : ''} />
          </div>
          <div class="switch-row">
            <span>فقط سوالات <strong>نشان‌شده</strong> (${toFa(p.bookmarks.length)})</span>
            <input type="checkbox" id="optOnlyBm" ${setupConfig.onlyBookmarks ? 'checked' : ''} />
          </div>
          <div class="switch-row">
            <span>فقط سوالات دارای <strong>نکته/اختلاف منبع</strong> (${toFa(notesCount)})</span>
            <input type="checkbox" id="optOnlyNotes" ${setupConfig.onlyNotes ? 'checked' : ''} />
          </div>

          <div style="margin-top:20px;padding:14px;background:var(--bg-subtle);border-radius:12px;text-align:center">
            <div style="font-size:13px;color:var(--text-muted)">تعداد سوالات مطابق فیلتر انتخابی:</div>
            <div style="font-size:26px;font-weight:900;color:var(--primary)">${toFa(poolCount)} سوال</div>
          </div>

          <button class="btn btn-primary" id="startQuizBtn" style="width:100%;margin-top:16px;padding:13px" ${poolCount === 0 ? 'disabled' : ''}>
            🚀 شروع آزمون (${toFa(setupConfig.count === 0 ? poolCount : Math.min(setupConfig.count, poolCount))} سوال)
          </button>
        </div>
      </div>

      ${state.history.length > 0 ? `
        <div class="card" style="margin-top:20px">
          <h3 class="card-title">📜 آخرین آزمون‌های برگزارشده</h3>
          <div class="table-wrap">
            <table class="study-table">
              <thead>
                <tr><th>درس</th><th>نوع</th><th>تعداد</th><th>صحیح / غلط / نزده</th><th>درصد خام</th><th>درصد با نمره منفی</th></tr>
              </thead>
              <tbody>
                ${state.history.slice(-6).reverse().map(h => {
                  const s = window.EXAM_SUBJECTS.find(x => x.id === h.subjectId);
                  return `
                    <tr>
                      <td>${escapeHtml(s?.title || h.subjectId)}</td>
                      <td>${h.mode === 'exam' ? 'شبیه‌سازی' : 'آموزشی'}</td>
                      <td>${toFa(h.total)}</td>
                      <td>${toFa(h.correct)} / ${toFa(h.wrong)} / ${toFa(h.blank)}</td>
                      <td><strong>${toFa(h.rawPct)}٪</strong></td>
                      <td><strong style="color:${h.negPct >= 50 ? 'var(--success)' : 'var(--danger)'}">${toFa(h.negPct)}٪</strong></td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : ''}
    `;

    root.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => {
      setupConfig.mode = b.dataset.mode;
      if (setupConfig.mode === 'practice') setupConfig.timerPerQuestion = 0;
      else if (setupConfig.timerPerQuestion === 0) setupConfig.timerPerQuestion = 60;
      renderQuizSetup(root);
    }));
    root.querySelector('#setupTopic').addEventListener('change', e => {
      setupConfig.topic = e.target.value;
      renderQuizSetup(root);
    });
    root.querySelector('#setupExamNum')?.addEventListener('change', e => {
      setupConfig.examNum = e.target.value;
      renderQuizSetup(root);
    });
    root.querySelectorAll('[data-count]').forEach(b => b.addEventListener('click', () => {
      setupConfig.count = Number(b.dataset.count);
      renderQuizSetup(root);
    }));
    root.querySelector('#setupTimer').addEventListener('change', e => {
      setupConfig.timerPerQuestion = Number(e.target.value);
    });
    root.querySelector('#optShuffleQ').addEventListener('change', e => { setupConfig.shuffleQuestions = e.target.checked; });
    root.querySelector('#optShuffleO').addEventListener('change', e => { setupConfig.shuffleOptions = e.target.checked; });
    root.querySelector('#optNeg').addEventListener('change', e => { setupConfig.negativeMarking = e.target.checked; });
    root.querySelector('#optOnlyWrong').addEventListener('change', e => { setupConfig.onlyWrong = e.target.checked; renderQuizSetup(root); });
    root.querySelector('#optOnlyBm').addEventListener('change', e => { setupConfig.onlyBookmarks = e.target.checked; renderQuizSetup(root); });
    root.querySelector('#optOnlyNotes').addEventListener('change', e => { setupConfig.onlyNotes = e.target.checked; renderQuizSetup(root); });

    root.querySelector('#startQuizBtn').addEventListener('click', () => {
      startQuiz({ ...setupConfig, subjectId: state.activeSubjectId });
    });
  }

  function startWrongReview(subjectId) {
    state.activeSubjectId = subjectId;
    startQuiz({
      subjectId,
      mode: 'practice',
      topic: 'all',
      count: 0,
      shuffleQuestions: true,
      shuffleOptions: false,
      negativeMarking: false,
      timerPerQuestion: 0,
      onlyWrong: true
    });
  }

  function startQuiz(cfg) {
    const lesson = getLessonData(cfg.subjectId);
    if (!lesson) return;
    const p = getSubjProgress(cfg.subjectId);

    let pool = lesson.questions.filter(q => {
      if (cfg.topic && cfg.topic !== 'all' && q.topic !== cfg.topic) return false;
      if (cfg.examNum && cfg.examNum !== 'all' && q.exam !== Number(cfg.examNum)) return false;
      if (cfg.onlyWrong && !p.wrongIds.includes(q.id)) return false;
      if (cfg.onlyBookmarks && !p.bookmarks.includes(q.id)) return false;
      if (cfg.onlyNotes && !q.note) return false;
      return true;
    });

    if (pool.length === 0) {
      showToast('سوالی با این فیلتر پیدا نشد!');
      return;
    }
    if (cfg.shuffleQuestions) pool = shuffle(pool);
    if (cfg.count && cfg.count > 0) pool = pool.slice(0, cfg.count);

    // آماده کردن گزینه‌ها (با قابلیت shuffle اختیاری)
    const prepared = pool.map(q => {
      const indexed = q.options.map((text, idx) => ({ text, origIdx: idx }));
      const opts = cfg.shuffleOptions ? shuffle(indexed) : indexed;
      return {
        ...q,
        displayOptions: opts.map(o => o.text),
        displayAnswer: opts.findIndex(o => o.origIdx === q.answer)
      };
    });

    stopQuizTimer();
    const totalSec = cfg.timerPerQuestion > 0 ? prepared.length * cfg.timerPerQuestion : 0;

    activeQuiz = {
      subjectId: cfg.subjectId,
      mode: cfg.mode || 'practice',
      negativeMarking: !!cfg.negativeMarking,
      timeLimitSec: totalSec,
      remainingSec: totalSec,
      timerId: null,
      questions: prepared,
      answers: {}, // qIndex -> selectedDisplayOptionIdx
      index: 0,
      finished: false,
      showPalette: true
    };

    if (totalSec > 0) {
      activeQuiz.timerId = setInterval(() => {
        if (!activeQuiz || activeQuiz.finished) return stopQuizTimer();
        activeQuiz.remainingSec--;
        const timerEl = document.getElementById('quizTimer');
        if (timerEl) {
          timerEl.textContent = formatClock(activeQuiz.remainingSec);
          timerEl.classList.toggle('urgent', activeQuiz.remainingSec <= 60);
        }
        if (activeQuiz.remainingSec <= 0) {
          stopQuizTimer();
          showToast('زمان آزمون به پایان رسید!');
          finishQuiz();
        }
      }, 1000);
    }

    navigate('quiz');
  }

  function formatClock(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `⏱️ ${toFa(String(m).padStart(2, '0'))}:${toFa(String(r).padStart(2, '0'))}`;
  }

  function recordAnswer(q, selectedIdx) {
    const p = getSubjProgress(activeQuiz.subjectId);
    const isCorrect = selectedIdx === q.displayAnswer;
    p.answered[q.id] = { selected: selectedIdx, correct: isCorrect, ts: new Date().toISOString() };
    const wIdx = p.wrongIds.indexOf(q.id);
    if (isCorrect) {
      if (wIdx >= 0) p.wrongIds.splice(wIdx, 1);
    } else {
      if (wIdx < 0) p.wrongIds.push(q.id);
    }
    saveState();
    updateChrome();
  }

  function finishQuiz() {
    if (!activeQuiz || activeQuiz.finished) return;
    stopQuizTimer();
    activeQuiz.finished = true;

    let correct = 0, wrong = 0, blank = 0;
    activeQuiz.questions.forEach((q, idx) => {
      const sel = activeQuiz.answers[idx];
      if (sel === undefined) blank++;
      else if (sel === q.displayAnswer) {
        correct++;
        if (activeQuiz.mode === 'exam') recordAnswer(q, sel);
      } else {
        wrong++;
        if (activeQuiz.mode === 'exam') recordAnswer(q, sel);
      }
    });

    const total = activeQuiz.questions.length;
    const rawPct = Math.round((correct / total) * 100);
    const negScore = Math.max(0, correct - wrong / 3);
    const negPct = Math.round((negScore / total) * 100);

    state.history.push({
      ts: new Date().toISOString(),
      subjectId: activeQuiz.subjectId,
      mode: activeQuiz.mode,
      total, correct, wrong, blank, rawPct, negPct
    });
    if (state.history.length > 50) state.history = state.history.slice(-50);
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ==================== 4. ACTIVE QUIZ ==================== */
  function renderActiveQuiz(root) {
    if (!activeQuiz) return navigate('quiz-setup');
    if (activeQuiz.finished) return renderQuizResult(root);

    const lesson = getLessonData(activeQuiz.subjectId);
    const topicMap = getTopicMap(lesson);
    const p = getSubjProgress(activeQuiz.subjectId);
    const idx = activeQuiz.index;
    const q = activeQuiz.questions[idx];
    const sel = activeQuiz.answers[idx];
    const answered = sel !== undefined;
    const reveal = activeQuiz.mode === 'practice' && answered;
    const isBookmarked = p.bookmarks.includes(q.id);
    const answeredCount = Object.keys(activeQuiz.answers).length;
    const pct = Math.round(((idx + 1) / activeQuiz.questions.length) * 100);

    root.innerHTML = `
      <div class="quiz-topbar">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <span class="badge badge-primary">سوال ${toFa(idx + 1)} از ${toFa(activeQuiz.questions.length)}</span>
          <span class="badge badge-secondary">پاسخ‌داده‌شده: ${toFa(answeredCount)}</span>
          <span class="badge badge-pending">${activeQuiz.mode === 'practice' ? 'حالت آموزشی' : 'شبیه‌سازی آزمون'}</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          ${activeQuiz.timeLimitSec > 0 ? `<span class="quiz-timer ${activeQuiz.remainingSec <= 60 ? 'urgent' : ''}" id="quizTimer">${formatClock(activeQuiz.remainingSec)}</span>` : ''}
          <button class="btn btn-danger-soft btn-sm" id="finishQuizBtn">پایان و کارنامه</button>
        </div>
      </div>

      <div class="progress-bar" style="margin-bottom:16px">
        <div class="progress-fill" style="width:${pct}%"></div>
      </div>

      <article class="question-card">
        <div class="q-meta">
          <div class="q-meta-badges">
            <span class="badge badge-primary">${topicMap[q.topic]?.icon || '📌'} ${escapeHtml(topicMap[q.topic]?.title || q.topic)}</span>
            <span class="badge badge-pending">${q.source ? `${escapeHtml(q.source.replace(/\.pdf$/i, ''))} س ${toFa(q.qNum)} | ` : (q.exam ? `آزمون ${toFa(q.exam)} س ${toFa(q.qNum)} | ` : '')}منبع: ص ${toFa(q.page)} | #${toFa(q.id)}</span>
            ${q.note ? `<span class="badge badge-warning">⚠️ دارای نکته/اصلاحیه منبع</span>` : ''}
          </div>
          <button class="btn btn-sm ${isBookmarked ? 'btn-soft' : 'btn-outline'}" id="bookmarkBtn">
            ${isBookmarked ? '⭐ نشان‌شده' : '☆ نشان‌کردن'}
          </button>
        </div>

        <h3 class="q-text">${escapeHtml(q.question)}</h3>

        <div class="options-list">
          ${q.displayOptions.map((optText, oIdx) => {
            let cls = '';
            if (reveal) {
              if (oIdx === q.displayAnswer) cls = 'correct';
              else if (oIdx === sel) cls = 'wrong';
            } else if (sel === oIdx) {
              cls = 'selected';
            }
            return `
              <button class="option-btn ${cls}" data-opt="${oIdx}" ${reveal ? 'disabled' : ''}>
                <span class="opt-label">${OPT_LABELS[oIdx]}</span>
                <span>${escapeHtml(optText)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${reveal ? `
          <div class="explanation-box">
            <strong>${sel === q.displayAnswer ? '✅ پاسخ شما صحیح است!' : `❌ پاسخ صحیح گزینه «${OPT_LABELS[q.displayAnswer]}» است.`}</strong>
            <div style="margin-top:6px">${escapeHtml(q.explanation)}</div>
          </div>
          ${q.note ? `<div class="source-note"><strong>⚠️ نکته منبع PDF:</strong> ${escapeHtml(q.note)}</div>` : ''}
        ` : ''}
      </article>

      <div class="quiz-nav-bar">
        <button class="btn btn-outline" id="prevQBtn" ${idx === 0 ? 'disabled' : ''}>→ سوال قبلی</button>
        <button class="btn btn-outline btn-sm" id="clearAnsBtn" ${!answered || reveal ? 'disabled' : ''}>پاک کردن انتخاب</button>
        ${idx < activeQuiz.questions.length - 1
          ? `<button class="btn btn-primary" id="nextQBtn">سوال بعدی ←</button>`
          : `<button class="btn btn-secondary" id="nextFinishBtn">مشاهده کارنامه 🏁</button>`}
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <strong style="font-size:13.5px">پاسخ‌برگ سریع</strong>
          <small style="color:var(--text-soft)">کلیک برای پرش به هر سوال</small>
        </div>
        <div class="q-palette">
          ${activeQuiz.questions.map((qq, i) => {
            const s = activeQuiz.answers[i];
            let cls = '';
            if (i === idx) cls += ' current';
            if (s !== undefined) {
              if (activeQuiz.mode === 'practice') {
                cls += s === qq.displayAnswer ? ' is-correct' : ' is-wrong';
              } else {
                cls += ' answered';
              }
            }
            return `<button class="palette-dot${cls}" data-jump="${i}">${toFa(i + 1)}</button>`;
          }).join('')}
        </div>
        <div class="kbd-hint">
          میانبرها: <span class="kbd">1</span> تا <span class="kbd">4</span> انتخاب گزینه • <span class="kbd">←</span> بعدی • <span class="kbd">→</span> قبلی • <span class="kbd">B</span> نشان‌کردن
        </div>
      </div>
    `;

    root.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const oIdx = Number(btn.dataset.opt);
        activeQuiz.answers[idx] = oIdx;
        if (activeQuiz.mode === 'practice') {
          recordAnswer(q, oIdx);
        }
        renderActiveQuiz(root);
      });
    });

    root.querySelector('#bookmarkBtn').addEventListener('click', () => toggleBookmark(activeQuiz.subjectId, q.id));
    root.querySelector('#prevQBtn').addEventListener('click', () => { if (activeQuiz.index > 0) { activeQuiz.index--; renderActiveQuiz(root); } });
    root.querySelector('#nextQBtn')?.addEventListener('click', () => { activeQuiz.index++; renderActiveQuiz(root); });
    root.querySelector('#nextFinishBtn')?.addEventListener('click', finishQuiz);
    root.querySelector('#finishQuizBtn').addEventListener('click', finishQuiz);
    root.querySelector('#clearAnsBtn').addEventListener('click', () => {
      delete activeQuiz.answers[idx];
      renderActiveQuiz(root);
    });
    root.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => {
      activeQuiz.index = Number(b.dataset.jump);
      renderActiveQuiz(root);
    }));
  }

  function renderQuizResult(root) {
    const lesson = getLessonData(activeQuiz.subjectId);
    const topicMap = getTopicMap(lesson);
    const total = activeQuiz.questions.length;
    let correct = 0, wrong = 0, blank = 0;
    const byTopic = {};

    activeQuiz.questions.forEach((q, i) => {
      if (!byTopic[q.topic]) byTopic[q.topic] = { total: 0, correct: 0, wrong: 0 };
      byTopic[q.topic].total++;
      const s = activeQuiz.answers[i];
      if (s === undefined) blank++;
      else if (s === q.displayAnswer) { correct++; byTopic[q.topic].correct++; }
      else { wrong++; byTopic[q.topic].wrong++; }
    });

    const rawPct = Math.round((correct / total) * 100);
    const negPct = Math.round((Math.max(0, correct - wrong / 3) / total) * 100);
    const wrongQuestions = activeQuiz.questions.filter((q, i) => activeQuiz.answers[i] !== q.displayAnswer);

    root.innerHTML = `
      <div class="result-hero">
        <div class="result-score-box">
          <div style="font-size:13px;opacity:0.9">درصد خام</div>
          <div class="big">${toFa(rawPct)}٪</div>
          <small>${toFa(correct)} پاسخ درست از ${toFa(total)}</small>
        </div>
        <div class="result-score-box" style="background:linear-gradient(135deg, ${negPct >= 50 ? '#16a34a,#0d9488' : '#d97706,#dc2626'})">
          <div style="font-size:13px;opacity:0.9">با نمره منفی (۱/۳)</div>
          <div class="big">${toFa(negPct)}٪</div>
          <small>استاندارد آزمون استخدامی</small>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background:var(--success-soft);color:var(--success)">✅</div>
          <div><div class="stat-val">${toFa(correct)}</div><div class="stat-label">صحیح</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background:var(--danger-soft);color:var(--danger)">❌</div>
          <div><div class="stat-val">${toFa(wrong)}</div><div class="stat-label">غلط</div></div>
        </div>
        <div class="stat-card">
          <div class="stat-icon" style="background:var(--bg-subtle);color:var(--text-soft)">⚪</div>
          <div><div class="stat-val">${toFa(blank)}</div><div class="stat-label">نزده</div></div>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:20px">
        <button class="btn btn-primary" id="newQuizBtn">🔄 آزمون جدید</button>
        ${wrongQuestions.length > 0 ? `<button class="btn btn-soft" id="retryWrongBtn">🔁 تمرین مجدد غلط‌ها و نزده‌ها (${toFa(wrongQuestions.length)})</button>` : ''}
        <button class="btn btn-outline" id="goStudyFromResult">📘 مرور درس‌نامه</button>
        <button class="btn btn-outline" id="goDashFromResult">🏠 بازگشت به داشبورد</button>
      </div>

      <div class="card" style="margin-bottom:20px">
        <h3 class="card-title">📊 عملکرد به تفکیک مبحث</h3>
        ${Object.entries(byTopic).map(([tid, d]) => {
          const tp = Math.round((d.correct / d.total) * 100);
          return `
            <div class="topic-breakdown-row">
              <div class="topic-breakdown-top">
                <span>${topicMap[tid]?.icon || '📌'} ${escapeHtml(topicMap[tid]?.title || tid)}</span>
                <span>${toFa(d.correct)} از ${toFa(d.total)} (${toFa(tp)}٪)</span>
              </div>
              <div class="progress-bar">
                <div class="progress-fill" style="width:${tp}%;background:${tp >= 70 ? 'var(--success)' : tp >= 40 ? 'var(--warning)' : 'var(--danger)'}"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="card">
        <h3 class="card-title">📝 پاسخ‌نامه تشریحی این آزمون</h3>
        ${activeQuiz.questions.map((q, i) => {
          const sel = activeQuiz.answers[i];
          const ok = sel === q.displayAnswer;
          const isBlank = sel === undefined;
          return `
            <div class="bank-item" style="border-right:4px solid ${ok ? 'var(--success)' : isBlank ? 'var(--border-strong)' : 'var(--danger)'}">
              <div class="bank-item-header">
                <span class="badge ${ok ? 'badge-ready' : isBlank ? 'badge-pending' : 'badge-danger'}">
                  سوال ${toFa(i + 1)}: ${ok ? 'صحیح' : isBlank ? 'نزده' : 'غلط'}
                </span>
                <span class="badge badge-secondary">${escapeHtml(topicMap[q.topic]?.title || q.topic)}</span>
              </div>
              <p class="bank-q-text">${escapeHtml(q.question)}</p>
              <div class="bank-options">
                ${q.displayOptions.map((o, oi) => `
                  <div class="bank-opt ${oi === q.displayAnswer ? 'revealed-correct' : ''}" style="${!ok && oi === sel ? 'border-color:var(--danger);background:var(--danger-soft)' : ''}">
                    <strong>${OPT_LABELS[oi]})</strong> ${escapeHtml(o)}
                    ${oi === q.displayAnswer ? ' ✓' : oi === sel && !ok ? ' ✗' : ''}
                  </div>
                `).join('')}
              </div>
              <div style="font-size:13px;color:var(--text-muted)"><strong>توضیح:</strong> ${escapeHtml(q.explanation)}</div>
              ${q.note ? `<div class="source-note"><strong>⚠️ نکته منبع:</strong> ${escapeHtml(q.note)}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    root.querySelector('#newQuizBtn').addEventListener('click', () => navigate('quiz-setup'));
    root.querySelector('#goStudyFromResult').addEventListener('click', () => navigate('study'));
    root.querySelector('#goDashFromResult').addEventListener('click', () => navigate('dashboard'));
    root.querySelector('#retryWrongBtn')?.addEventListener('click', () => startWrongReview(activeQuiz.subjectId));
  }

  function toggleBookmark(subjectId, qId) {
    const p = getSubjProgress(subjectId);
    const idx = p.bookmarks.indexOf(qId);
    if (idx >= 0) {
      p.bookmarks.splice(idx, 1);
      showToast('از نشان‌شده‌ها حذف شد.');
    } else {
      p.bookmarks.push(qId);
      showToast('سوال به نشان‌شده‌ها اضافه شد ⭐');
    }
    saveState();
    render();
  }

  /* ==================== 5. QUESTION BANK ==================== */
  function renderBank(root) {
    const lesson = getLessonData(state.activeSubjectId);
    if (!lesson) return;
    const topicMap = getTopicMap(lesson);
    const p = getSubjProgress(state.activeSubjectId);
    const qText = bankFilters.search.trim().toLowerCase();

    const filtered = lesson.questions.filter(q => {
      if (bankFilters.topic !== 'all' && q.topic !== bankFilters.topic) return false;
      if (bankFilters.onlyNotes && !q.note) return false;
      if (qText) {
        const hay = (q.question + ' ' + q.options.join(' ') + ' ' + (q.explanation || '')).toLowerCase();
        if (!hay.includes(qText)) return false;
      }
      return true;
    });

    root.innerHTML = `
      <div class="filter-bar">
        <input type="search" id="bankSearch" placeholder="جستجو در متن سوال، گزینه‌ها یا پاسخ تشریحی..." value="${escapeHtml(bankFilters.search)}" />
        <select id="bankTopic">
          <option value="all" ${bankFilters.topic === 'all' ? 'selected' : ''}>همه مباحث (${toFa(lesson.questions.length)})</option>
          ${lesson.topics.map(t => `<option value="${t.id}" ${bankFilters.topic === t.id ? 'selected' : ''}>${escapeHtml(t.title)}</option>`).join('')}
        </select>
        <label class="chip ${bankFilters.onlyNotes ? 'selected' : ''}" style="cursor:pointer;display:flex;align-items:center;gap:6px">
          <input type="checkbox" id="bankNotes" ${bankFilters.onlyNotes ? 'checked' : ''} style="display:none" />
          ⚠️ دارای نکته منبع
        </label>
        <label class="chip ${bankFilters.showAnswers ? 'selected' : ''}" style="cursor:pointer;display:flex;align-items:center;gap:6px">
          <input type="checkbox" id="bankShowAns" ${bankFilters.showAnswers ? 'checked' : ''} style="display:none" />
          ${bankFilters.showAnswers ? '👁️ پاسخ‌ها نمایان' : '🙈 پاسخ‌ها پنهان'}
        </label>
      </div>

      <div style="margin-bottom:12px;font-size:13px;color:var(--text-soft)">
        نمایش <strong>${toFa(Math.min(filtered.length, bankFilters.limit))}</strong> از <strong>${toFa(filtered.length)}</strong> سوال مطابق فیلتر (کل: ${toFa(lesson.questions.length)})
      </div>

      ${filtered.length === 0 ? `<div class="empty-state"><div class="empty-icon">🔍</div><p>سوالی مطابق جستجوی شما پیدا نشد.</p></div>` : filtered.slice(0, bankFilters.limit).map(q => {
        const bm = p.bookmarks.includes(q.id);
        const ans = p.answered[q.id];
        return `
          <article class="bank-item">
            <div class="bank-item-header">
              <div class="q-meta-badges">
                <span class="badge badge-primary">#${toFa(q.id)}</span>
                <span class="badge badge-secondary">${topicMap[q.topic]?.icon || '📌'} ${escapeHtml(topicMap[q.topic]?.title || q.topic)}</span>
                <span class="badge badge-pending">${q.source ? `${escapeHtml(q.source.replace(/\.pdf$/i, ''))} • س ${toFa(q.qNum)} • ` : (q.exam ? `آزمون ${toFa(q.exam)} • س ${toFa(q.qNum)} • ` : '')}ص ${toFa(q.page)}</span>
                ${ans ? `<span class="badge ${ans.correct ? 'badge-ready' : 'badge-danger'}">${ans.correct ? 'درست زده‌ای' : 'غلط زده‌ای'}</span>` : ''}
                ${q.note ? `<span class="badge badge-warning">⚠️ نکته منبع</span>` : ''}
              </div>
              <button class="btn btn-sm ${bm ? 'btn-soft' : 'btn-outline'}" data-bm="${q.id}">${bm ? '⭐ نشان‌شده' : '☆ نشان‌کردن'}</button>
            </div>
            <p class="bank-q-text">${escapeHtml(q.question)}</p>
            <div class="bank-options">
              ${q.options.map((o, oi) => `
                <div class="bank-opt ${bankFilters.showAnswers && oi === q.answer ? 'revealed-correct' : ''}">
                  <strong>${OPT_LABELS[oi]})</strong> ${escapeHtml(o)} ${bankFilters.showAnswers && oi === q.answer ? '✓' : ''}
                </div>
              `).join('')}
            </div>
            ${bankFilters.showAnswers ? `
              <div style="font-size:13px;color:var(--text-muted)"><strong>توضیح:</strong> ${escapeHtml(q.explanation)}</div>
              ${q.note ? `<div class="source-note"><strong>⚠️ نکته منبع:</strong> ${escapeHtml(q.note)}</div>` : ''}
            ` : ''}
          </article>
        `;
      }).join('')}
      ${filtered.length > bankFilters.limit ? `
        <div style="text-align:center;margin:18px 0">
          <button class="btn btn-soft" id="loadMoreBankBtn" style="width:100%;max-width:340px">
            نمایش ${toFa(Math.min(50, filtered.length - bankFilters.limit))} سوال دیگر (باقی‌مانده: ${toFa(filtered.length - bankFilters.limit)})
          </button>
        </div>
      ` : ''}
    `;

    root.querySelector('#bankSearch').addEventListener('input', e => {
      bankFilters.search = e.target.value;
      bankFilters.limit = 50;
      renderBank(root);
      const inp = document.getElementById('bankSearch');
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    });
    root.querySelector('#bankTopic').addEventListener('change', e => { bankFilters.topic = e.target.value; bankFilters.limit = 50; renderBank(root); });
    root.querySelector('#bankNotes').addEventListener('change', e => { bankFilters.onlyNotes = e.target.checked; bankFilters.limit = 50; renderBank(root); });
    root.querySelector('#bankShowAns').addEventListener('change', e => { bankFilters.showAnswers = e.target.checked; renderBank(root); });
    root.querySelector('#loadMoreBankBtn')?.addEventListener('click', () => {
      bankFilters.limit += 50;
      renderBank(root);
    });
    root.querySelectorAll('[data-bm]').forEach(b => b.addEventListener('click', () => toggleBookmark(state.activeSubjectId, Number(b.dataset.bm))));
  }

  /* ==================== 6. MISTAKES & BOOKMARKS ==================== */
  function renderMistakes(root) {
    const lesson = getLessonData(state.activeSubjectId);
    if (!lesson) return;
    const topicMap = getTopicMap(lesson);
    const p = getSubjProgress(state.activeSubjectId);
    const ids = mistakesTab === 'wrong' ? p.wrongIds : p.bookmarks;
    const items = lesson.questions.filter(q => ids.includes(q.id));

    root.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px">
        <div class="chip-group">
          <button class="chip ${mistakesTab === 'wrong' ? 'selected' : ''}" data-tab="wrong">❌ سوالات غلط (${toFa(p.wrongIds.length)})</button>
          <button class="chip ${mistakesTab === 'bookmarks' ? 'selected' : ''}" data-tab="bookmarks">⭐ نشان‌شده‌ها (${toFa(p.bookmarks.length)})</button>
        </div>
        ${items.length > 0 ? `
          <button class="btn btn-primary btn-sm" id="quizQueueBtn">
            🚀 آزمون از همین ${toFa(items.length)} سوال
          </button>
        ` : ''}
      </div>

      ${items.length === 0 ? `
        <div class="empty-state">
          <div class="empty-icon">${mistakesTab === 'wrong' ? '🎉' : '⭐'}</div>
          <h3>${mistakesTab === 'wrong' ? 'آفرین! هیچ سوال غلطی برای مرور باقی نمانده.' : 'هنوز سوالی را نشان‌دار نکرده‌اید.'}</h3>
          <p style="color:var(--text-soft)">${mistakesTab === 'wrong' ? 'سوالاتی که در آزمون‌ها اشتباه پاسخ می‌دهید خودکار اینجا ذخیره می‌شوند.' : 'در حین حل تست یا در بانک سوالات روی دکمه «نشان‌کردن» بزنید.'}</p>
        </div>
      ` : items.map(q => `
        <article class="bank-item">
          <div class="bank-item-header">
            <div class="q-meta-badges">
              <span class="badge badge-primary">#${toFa(q.id)}</span>
              <span class="badge badge-secondary">${escapeHtml(topicMap[q.topic]?.title || q.topic)}</span>
            </div>
            <button class="btn btn-outline btn-sm" data-remove="${q.id}">
              ${mistakesTab === 'wrong' ? 'حذف از غلط‌ها ✓' : 'حذف نشان ✕'}
            </button>
          </div>
          <p class="bank-q-text">${escapeHtml(q.question)}</p>
          <div class="bank-options">
            ${q.options.map((o, oi) => `
              <div class="bank-opt ${oi === q.answer ? 'revealed-correct' : ''}">
                <strong>${OPT_LABELS[oi]})</strong> ${escapeHtml(o)} ${oi === q.answer ? '✓' : ''}
              </div>
            `).join('')}
          </div>
          <div style="font-size:13px;color:var(--text-muted)"><strong>توضیح:</strong> ${escapeHtml(q.explanation)}</div>
          ${q.note ? `<div class="source-note"><strong>⚠️ نکته منبع:</strong> ${escapeHtml(q.note)}</div>` : ''}
        </article>
      `).join('')}
    `;

    root.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => {
      mistakesTab = b.dataset.tab;
      renderMistakes(root);
    }));
    root.querySelector('#quizQueueBtn')?.addEventListener('click', () => {
      startQuiz({
        subjectId: state.activeSubjectId,
        mode: 'practice',
        topic: 'all',
        count: 0,
        shuffleQuestions: true,
        shuffleOptions: false,
        negativeMarking: false,
        timerPerQuestion: 0,
        onlyWrong: mistakesTab === 'wrong',
        onlyBookmarks: mistakesTab === 'bookmarks'
      });
    });
    root.querySelectorAll('[data-remove]').forEach(b => b.addEventListener('click', () => {
      const qid = Number(b.dataset.remove);
      const arr = mistakesTab === 'wrong' ? p.wrongIds : p.bookmarks;
      const idx = arr.indexOf(qid);
      if (idx >= 0) arr.splice(idx, 1);
      saveState();
      updateChrome();
      renderMistakes(root);
      showToast('از لیست حذف شد.');
    }));
  }

  /* ==================== 7. SETTINGS ==================== */
  function renderSettings(root) {
    const fonts = [
      { id: 'vazirmatn', label: 'وزیرمتن (پیشنهادی)', sub: 'مدرن و خوانا (آفلاین: B Yekan)' },
      { id: 'yekan', label: 'بی یکان (B Yekan)', sub: 'نصب‌شده روی سیستم شما' },
      { id: 'nazanin', label: 'بی نازنین (B Nazanin)', sub: 'مناسب مطالعه طولانی درس‌نامه' },
      { id: 'mitra', label: 'بی میترا (B Mitra)', sub: 'کلاسیک و رسمی' }
    ];
    const sizes = [
      { id: 'sm', label: 'کوچک' },
      { id: 'md', label: 'عادی' },
      { id: 'lg', label: 'بزرگ' }
    ];

    root.innerHTML = `
      <div class="setup-grid">
        <div class="card">
          <h3 class="card-title">📅 تنظیمات برنامه ۲۰ روزه</h3>
          <div class="field-group">
            <label for="setExamDate">تاریخ روز آزمون</label>
            <input type="date" id="setExamDate" value="${escapeHtml(state.examDate)}" />
          </div>
          <div class="field-group">
            <label for="setDailyGoal">هدف روزانه (تعداد تست در روز)</label>
            <input type="number" id="setDailyGoal" min="5" max="300" value="${state.dailyGoal}" />
          </div>
          <button class="btn btn-primary" id="saveSettingsBtn">💾 ذخیره تنظیمات</button>
        </div>

        <div class="card">
          <h3 class="card-title">🔤 فونت و اندازه متن</h3>
          <div class="field-group">
            <label>فونت فارسی برنامه</label>
            <div class="radio-cards">
              ${fonts.map(f => `
                <button class="radio-card ${(state.fontFamily || 'vazirmatn') === f.id ? 'selected' : ''}" data-font-pick="${f.id}">
                  <strong>${escapeHtml(f.label)}</strong>
                  <small>${escapeHtml(f.sub)}</small>
                </button>
              `).join('')}
            </div>
          </div>
          <div class="field-group">
            <label>اندازه متن</label>
            <div class="chip-group">
              ${sizes.map(sz => `
                <button class="chip ${(state.fontSize || 'md') === sz.id ? 'selected' : ''}" data-size-pick="${sz.id}">${sz.label}</button>
              `).join('')}
            </div>
          </div>
          <div style="padding:12px 14px;border-radius:10px;background:var(--bg-subtle);font-size:0.95rem">
            نمونه نمایش متن: <strong>کدام پروتکل برای رمزنگاری ارتباطات در سطح برنامه استفاده می‌شود؟</strong>
            (<span dir="ltr">SSL/TLS</span>)
          </div>
        </div>

        <div class="card">
          <h3 class="card-title">🗄️ پشتیبان‌گیری و مدیریت داده‌ها</h3>
          <p style="font-size:13.5px;color:var(--text-muted);margin-top:0">
            تمامی پیشرفت شما (پاسخ‌ها، غلط‌ها، نشان‌شده‌ها و فصل‌های خوانده‌شده) به‌صورت خودکار روی مرورگر شما ذخیره می‌شود.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:16px">
            <button class="btn btn-soft" id="exportBtn">⬇️ دانلود فایل پشتیبان (JSON)</button>
            <label class="btn btn-outline" style="cursor:pointer">
              ⬆️ بازیابی از فایل پشتیبان
              <input type="file" id="importInput" accept="application/json" style="display:none" />
            </label>
          </div>
          <hr style="border:none;border-top:1px solid var(--border);margin:16px 0" />
          <button class="btn btn-danger-soft" id="resetAllBtn">🗑️ پاک کردن کامل تاریخچه و پیشرفت</button>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-font-pick]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.fontFamily = btn.dataset.fontPick;
        saveState();
        applyTheme();
        renderSettings(root);
        showToast('فونت تغییر کرد.');
      });
    });
    root.querySelectorAll('[data-size-pick]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.fontSize = btn.dataset.sizePick;
        saveState();
        applyTheme();
        renderSettings(root);
      });
    });

    root.querySelector('#saveSettingsBtn').addEventListener('click', () => {
      const d = root.querySelector('#setExamDate').value;
      const g = Number(root.querySelector('#setDailyGoal').value);
      if (d) state.examDate = d;
      if (g >= 5) state.dailyGoal = g;
      saveState();
      updateChrome();
      showToast('تنظیمات ذخیره شد ✅');
    });

    root.querySelector('#exportBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `azmoon-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('فایل پشتیبان دانلود شد.');
    });

    root.querySelector('#importInput').addEventListener('change', e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          if (data && typeof data === 'object' && data.progress) {
            state = { ...createDefaultState(), ...data };
            saveState();
            updateChrome();
            render();
            showToast('پشتیبان با موفقیت بازیابی شد!');
          } else {
            showToast('فرمت فایل نامعتبر است.');
          }
        } catch {
          showToast('خطا در خواندن فایل JSON.');
        }
      };
      reader.readAsText(file);
    });

    root.querySelector('#resetAllBtn').addEventListener('click', () => {
      if (confirm('آیا مطمئن هستید که می‌خواهید همه پاسخ‌ها، نشان‌شده‌ها و تاریخچه آزمون‌ها را پاک کنید؟')) {
        state = createDefaultState();
        saveState();
        updateChrome();
        render();
        showToast('همه داده‌ها بازنشانی شد.');
      }
    });
  }

  /* ==================== GLOBAL EVENTS ==================== */
  document.querySelectorAll('.nav-item, .mbn-item').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.view));
  });

  document.getElementById('globalSubjectSelect').addEventListener('change', e => {
    state.activeSubjectId = e.target.value;
    activeLessonTopicId = null;
    mobileTocOpen = false;
    bankFilters.limit = 50;
    saveState();
    updateChrome();
    if (currentView === 'quiz') navigate('quiz-setup');
    else render();
  });

  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  });

  document.getElementById('openSidebarBtn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('backdrop').classList.add('show');
  });
  document.getElementById('closeSidebarBtn').addEventListener('click', closeMobileSidebar);
  document.getElementById('backdrop').addEventListener('click', closeMobileSidebar);

  // کلیدهای میانبر در حین آزمون و بستن لایت‌باکس
  const closeLightbox = () => {
    const lb = document.getElementById('diagramLightbox');
    if (lb) {
      lb.classList.remove('open');
      lb.setAttribute('aria-hidden', 'true');
    }
  };
  document.getElementById('lightboxCloseBtn')?.addEventListener('click', closeLightbox);
  document.getElementById('diagramLightbox')?.addEventListener('click', e => {
    if (e.target.id === 'diagramLightbox') closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeLightbox();
      return;
    }
    if (currentView !== 'quiz' || !activeQuiz || activeQuiz.finished) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    const idx = activeQuiz.index;
    const q = activeQuiz.questions[idx];
    const reveal = activeQuiz.mode === 'practice' && activeQuiz.answers[idx] !== undefined;

    if (['1', '2', '3', '4'].includes(e.key) && !reveal) {
      const oIdx = Number(e.key) - 1;
      activeQuiz.answers[idx] = oIdx;
      if (activeQuiz.mode === 'practice') recordAnswer(q, oIdx);
      render();
    } else if (e.key === 'ArrowLeft') {
      if (activeQuiz.index < activeQuiz.questions.length - 1) { activeQuiz.index++; render(); }
    } else if (e.key === 'ArrowRight') {
      if (activeQuiz.index > 0) { activeQuiz.index--; render(); }
    } else if (e.key.toLowerCase() === 'b') {
      toggleBookmark(activeQuiz.subjectId, q.id);
    }
  });

  // شروع اولیه
  updateChrome();
  render();
})();
