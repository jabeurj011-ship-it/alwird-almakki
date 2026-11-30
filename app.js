document.addEventListener('DOMContentLoaded', () => {
  // === 1. قائمة السور الكاملة (114 سورة) ===
  const SURAHS = [
    {n:1,name:"الفاتحة",ayahs:7,type:"مكية"},{n:2,name:"البقرة",ayahs:286,type:"مدنية"},
    {n:3,name:"آل عمران",ayahs:200,type:"مدنية"},{n:4,name:"النساء",ayahs:176,type:"مدنية"},
    {n:5,name:"المائدة",ayahs:120,type:"مدنية"},{n:6,name:"الأنعام",ayahs:165,type:"مكية"},
    {n:7,name:"الأعراف",ayahs:206,type:"مكية"},{n:8,name:"الأنفال",ayahs:75,type:"مدنية"},
    {n:9,name:"التوبة",ayahs:129,type:"مدنية"},{n:10,name:"يونس",ayahs:109,type:"مكية"},
    {n:11,name:"هود",ayahs:123,type:"مكية"},{n:12,name:"يوسف",ayahs:111,type:"مكية"},
    {n:13,name:"الرعد",ayahs:43,type:"مدنية"},{n:14,name:"إبراهيم",ayahs:52,type:"مكية"},
    {n:15,name:"الحجر",ayahs:99,type:"مكية"},{n:16,name:"النحل",ayahs:128,type:"مكية"},
    {n:17,name:"الإسراء",ayahs:111,type:"مكية"},{n:18,name:"الكهف",ayahs:110,type:"مكية"},
    {n:19,name:"مريم",ayahs:98,type:"مكية"},{n:20,name:"طه",ayahs:135,type:"مكية"},
    {n:21,name:"الأنبياء",ayahs:112,type:"مكية"},{n:22,name:"الحج",ayahs:78,type:"مدنية"},
    {n:23,name:"المؤمنون",ayahs:118,type:"مكية"},{n:24,name:"النور",ayahs:64,type:"مدنية"},
    {n:25,name:"الفرقان",ayahs:77,type:"مكية"},{n:26,name:"الشعراء",ayahs:227,type:"مكية"},
    {n:27,name:"النمل",ayahs:93,type:"مكية"},{n:28,name:"القصص",ayahs:88,type:"مكية"},
    {n:29,name:"العنكبوت",ayahs:69,type:"مكية"},{n:30,name:"الروم",ayahs:60,type:"مكية"},
    {n:31,name:"لقمان",ayahs:34,type:"مكية"},{n:32,name:"السجدة",ayahs:30,type:"مكية"},
    {n:33,name:"الأحزاب",ayahs:73,type:"مدنية"},{n:34,name:"سبأ",ayahs:54,type:"مكية"},
    {n:35,name:"فاطر",ayahs:45,type:"مكية"},{n:36,name:"يس",ayahs:83,type:"مكية"},
    {n:37,name:"الصافات",ayahs:182,type:"مكية"},{n:38,name:"ص",ayahs:88,type:"مكية"},
    {n:39,name:"الزمر",ayahs:75,type:"مكية"},{n:40,name:"غافر",ayahs:85,type:"مكية"},
    {n:41,name:"فصلت",ayahs:54,type:"مكية"},{n:42,name:"الشورى",ayahs:53,type:"مكية"},
    {n:43,name:"الزخرف",ayahs:89,type:"مكية"},{n:44,name:"الدخان",ayahs:59,type:"مكية"},
    {n:45,name:"الجاثية",ayahs:37,type:"مكية"},{n:46,name:"الأحقاف",ayahs:35,type:"مكية"},
    {n:47,name:"محمد",ayahs:38,type:"مدنية"},{n:48,name:"الفتح",ayahs:29,type:"مدنية"},
    {n:49,name:"الحجرات",ayahs:18,type:"مدنية"},{n:50,name:"ق",ayahs:45,type:"مكية"},
    {n:51,name:"الذاريات",ayahs:60,type:"مكية"},{n:52,name:"الطور",ayahs:49,type:"مكية"},
    {n:53,name:"النجم",ayahs:62,type:"مكية"},{n:54,name:"القمر",ayahs:55,type:"مكية"},
    {n:55,name:"الرحمن",ayahs:78,type:"مدنية"},{n:56,name:"الواقعة",ayahs:96,type:"مكية"},
    {n:57,name:"الحديد",ayahs:29,type:"مدنية"},{n:58,name:"المجادلة",ayahs:22,type:"مدنية"},
    {n:59,name:"الحشر",ayahs:24,type:"مدنية"},{n:60,name:"الممتحنة",ayahs:13,type:"مدنية"},
    {n:61,name:"الصف",ayahs:14,type:"مدنية"},{n:62,name:"الجمعة",ayahs:11,type:"مدنية"},
    {n:63,name:"المنافقون",ayahs:11,type:"مدنية"},{n:64,name:"التغابن",ayahs:18,type:"مدنية"},
    {n:65,name:"الطلاق",ayahs:12,type:"مدنية"},{n:66,name:"التحريم",ayahs:12,type:"مدنية"},
    {n:67,name:"الملك",ayahs:30,type:"مكية"},{n:68,name:"القلم",ayahs:52,type:"مكية"},
    {n:69,name:"الحاقة",ayahs:52,type:"مكية"},{n:70,name:"المعارج",ayahs:44,type:"مكية"},
    {n:71,name:"نوح",ayahs:28,type:"مكية"},{n:72,name:"الجن",ayahs:28,type:"مكية"},
    {n:73,name:"المزمل",ayahs:20,type:"مكية"},{n:74,name:"المدثر",ayahs:56,type:"مكية"},
    {n:75,name:"القيامة",ayahs:40,type:"مكية"},{n:76,name:"الإنسان",ayahs:31,type:"مدنية"},
    {n:77,name:"المرسلات",ayahs:50,type:"مكية"},{n:78,name:"النبأ",ayahs:40,type:"مكية"},
    {n:79,name:"النازعات",ayahs:46,type:"مكية"},{n:80,name:"عبس",ayahs:42,type:"مكية"},
    {n:81,name:"التكوير",ayahs:29,type:"مكية"},{n:82,name:"الانفطار",ayahs:19,type:"مكية"},
    {n:83,name:"المطففين",ayahs:36,type:"مكية"},{n:84,name:"الانشقاق",ayahs:25,type:"مكية"},
    {n:85,name:"البروج",ayahs:22,type:"مكية"},{n:86,name:"الطارق",ayahs:17,type:"مكية"},
    {n:87,name:"الأعلى",ayahs:19,type:"مكية"},{n:88,name:"الغاشية",ayahs:26,type:"مكية"},
    {n:89,name:"الفجر",ayahs:30,type:"مكية"},{n:90,name:"البلد",ayahs:20,type:"مكية"},
    {n:91,name:"الشمس",ayahs:15,type:"مكية"},{n:92,name:"الليل",ayahs:21,type:"مكية"},
    {n:93,name:"الضحى",ayahs:11,type:"مكية"},{n:94,name:"الشرح",ayahs:8,type:"مكية"},
    {n:95,name:"التين",ayahs:8,type:"مكية"},{n:96,name:"العلق",ayahs:19,type:"مكية"},
    {n:97,name:"القدر",ayahs:5,type:"مكية"},{n:98,name:"البينة",ayahs:8,type:"مدنية"},
    {n:99,name:"الزلزلة",ayahs:8,type:"مدنية"},{n:100,name:"العاديات",ayahs:11,type:"مكية"},
    {n:101,name:"القارعة",ayahs:11,type:"مكية"},{n:102,name:"التكاثر",ayahs:8,type:"مكية"},
    {n:103,name:"العصر",ayahs:3,type:"مكية"},{n:104,name:"الهمزة",ayahs:9,type:"مكية"},
    {n:105,name:"الفيل",ayahs:5,type:"مكية"},{n:106,name:"قريش",ayahs:4,type:"مكية"},
    {n:107,name:"الماعون",ayahs:7,type:"مكية"},{n:108,name:"الكوثر",ayahs:3,type:"مكية"},
    {n:109,name:"الكافرون",ayahs:6,type:"مكية"},{n:110,name:"النصر",ayahs:3,type:"مدنية"},
    {n:111,name:"المسد",ayahs:5,type:"مكية"},{n:112,name:"الإخلاص",ayahs:4,type:"مكية"},
    {n:113,name:"الفلق",ayahs:5,type:"مكية"},{n:114,name:"الناس",ayahs:6,type:"مكية"}
  ];

  // تلوين لفظ الجلالة واسم الرب باللون الأحمر كما في المصحف
  function highlightDivineNames(text) {
    return text.replace(
      /(^|\s|[وفبلك])(اللَّهِ|اللَّهُ|اللَّهَ|لِلَّهِ|بِاللَّهِ|وَاللَّهِ|وَاللَّهُ|وَاللَّهَ|فَاللَّهُ|تَاللَّهِ|رَبِّكَ|رَبُّكَ|رَبَّكَ|رَبِّي|رَبِّهِ|رَبُّهُ|رَبَّهُ|رَبَّنَا|رَبُّنَا|رَبِّنَا|رَبِّهِمْ|رَبُّهُمْ|رَبَّهُمْ|رَبِّكُمْ|رَبُّكُمْ|رَبَّكُمْ|الرَّحْمَٰنِ|الرَّحْمَٰنُ)(?=\s|$|[ۖۗۘۙۚۛۜ])/g,
      '$1<span class="divine-word">$2</span>'
    );
  }

  function toArabicDigits(num) {
    return String(num).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  }

  // === 2. التنقل بين التبويبات ===
  const navBtns = document.querySelectorAll('.nav-btn');
  const tabs = document.querySelectorAll('.tab-content');
  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      navBtns.forEach(b => b.classList.remove('active'));
      tabs.forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.target).classList.add('active');
    });
  });

  // === 3. الوضع الليلي وحجم الخط ===
  let fontSize = parseInt(localStorage.getItem('wird_font_size')) || 26;
  const fontSizeLabel = document.getElementById('fontSizeLabel');
  function applyFontSize() {
    document.documentElement.style.setProperty('--quran-font-size', fontSize + 'px');
    if (fontSizeLabel) fontSizeLabel.textContent = fontSize + 'px';
  }
  applyFontSize();

  document.getElementById('btnFontInc').addEventListener('click', () => {
    if (fontSize < 44) {
      fontSize += 2;
      localStorage.setItem('wird_font_size', fontSize);
      applyFontSize();
    }
  });

  document.getElementById('btnFontDec').addEventListener('click', () => {
    if (fontSize > 18) {
      fontSize -= 2;
      localStorage.setItem('wird_font_size', fontSize);
      applyFontSize();
    }
  });

  const btnTheme = document.getElementById('btnTheme');
  if (localStorage.getItem('wird_dark_mode') === 'true') {
    document.body.classList.add('dark-mode');
    btnTheme.textContent = '☀️';
  }
  btnTheme.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    btnTheme.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('wird_dark_mode', isDark);
  });

  // === 4. نغمة التنبيه المدمجة الخاصة بالتطبيق والساعة الحية ===
  const liveClock = document.getElementById('liveClock');
  const alarmModal = document.getElementById('alarmModal');
  const toggleHourlyAlarm = document.getElementById('toggleHourlyAlarm');
  toggleHourlyAlarm.checked = localStorage.getItem('wird_alarm_enabled') !== 'false';
  toggleHourlyAlarm.addEventListener('change', () => {
    localStorage.setItem('wird_alarm_enabled', toggleHourlyAlarm.checked);
  });

  let lastAlertedHour = -1;

  function playAppChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.22);
        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.22);
        gain.gain.exponentialRampToValueAtTime(0.22, ctx.currentTime + idx * 0.22 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.22 + 0.9);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.22);
        osc.stop(ctx.currentTime + idx * 0.22 + 0.95);
      });
    } catch (e) {}
  }

  function triggerHourlyReminder() {
    playAppChime();
    const loc = document.getElementById('khatmaWirdLocation').textContent;
    document.getElementById('alarmWirdInfo').textContent = `حان موعد قراءة: ${loc}`;
    alarmModal.classList.remove('hidden');

    if ('Notification' in window && Notification.permission === 'granted') {
      navigator.serviceWorker.ready.then(reg => {
        reg.showNotification('الوِرْدُ المَكِّي — موعد وِرْد الساعة', {
          body: `وِرْدك الآن: ${loc}`,
          icon: './icon-192.png',
          vibrate: [200, 100, 200]
        });
      }).catch(() => {});
    }
  }

  function updateClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    liveClock.textContent = `${h}:${m}`;

    if (!toggleHourlyAlarm.checked) return;

    const wake = parseInt(localStorage.getItem('wird_wake') || '6');
    const sleep = parseInt(localStorage.getItem('wird_sleep') || '22');
    const curH = now.getHours();

    if (now.getMinutes() === 0 && now.getSeconds() === 0 && curH !== lastAlertedHour) {
      if (curH >= wake && curH <= sleep) {
        lastAlertedHour = curH;
        triggerHourlyReminder();
      }
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  document.getElementById('btnTestAlarm').addEventListener('click', triggerHourlyReminder);
  document.getElementById('btnTestAlarmSettings').addEventListener('click', triggerHourlyReminder);
  document.getElementById('btnDismissAlarm').addEventListener('click', () => {
    alarmModal.classList.add('hidden');
  });

  // === 5. تعبئة قوائم الاستيقاظ والنوم ===
  const wakeSelect = document.getElementById('wakeTime');
  const sleepSelect = document.getElementById('sleepTime');
  const savedWake = localStorage.getItem('wird_wake') || '6';
  const savedSleep = localStorage.getItem('wird_sleep') || '22';

  for (let i = 0; i < 24; i++) {
    const label = `${String(i).padStart(2, '0')}:00`;
    wakeSelect.add(new Option(label, i, false, String(i) === savedWake));
    sleepSelect.add(new Option(label, i, false, String(i) === savedSleep));
  }

  function getAwakeHours() {
    const w = parseInt(wakeSelect.value);
    const s = parseInt(sleepSelect.value);
    return s > w ? (s - w) : (24 - w + s) || 16;
  }

  // === 6. التفسير الميسر ===
  const tafsirModal = document.getElementById('tafsirModal');
  const tafsirTitle = document.getElementById('tafsirTitle');
  const tafsirAyahText = document.getElementById('tafsirAyahText');
  const tafsirBody = document.getElementById('tafsirBody');

  document.getElementById('btnCloseTafsir').addEventListener('click', () => {
    tafsirModal.classList.add('hidden');
  });

  async function showTafsir(surahNum, ayahNum, ayahText) {
    const surahObj = SURAHS.find(s => s.n === surahNum);
    tafsirTitle.textContent = `التفسير الميسر — سورة ${surahObj ? surahObj.name : ''} (آية ${ayahNum})`;
    tafsirAyahText.innerHTML = highlightDivineNames(ayahText);
    tafsirBody.textContent = 'جاري تحميل التفسير الميسر...';
    tafsirModal.classList.remove('hidden');

    const cacheKey = `tafsir_${surahNum}_${ayahNum}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      tafsirBody.textContent = cached;
      return;
    }

    try {
      const res = await fetch(`https://api.alquran.cloud/v1/ayah/${surahNum}:${ayahNum}/ar.muyassar`);
      const data = await res.json();
      if (data && data.data && data.data.text) {
        localStorage.setItem(cacheKey, data.data.text);
        tafsirBody.textContent = data.data.text;
      } else {
        tafsirBody.textContent = 'تعذر جلب التفسير حالياً، تأكد من الاتصال بالإنترنت.';
      }
    } catch (e) {
      tafsirBody.textContent = 'يرجى الاتصال بالإنترنت لتحميل التفسير الميسر لأول مرة.';
    }
  }

  function renderAyahs(container, ayahsList) {
    container.innerHTML = '';
    ayahsList.forEach(item => {
      const span = document.createElement('span');
      span.className = 'ayah-unit';
      span.dataset.surah = item.surah;
      span.dataset.ayah = item.numberInSurah;
      span.innerHTML = `${highlightDivineNames(item.text)} <span class="ayah-ornament">﴿${toArabicDigits(item.numberInSurah)}﴾<span class="tafsir-mini-badge">تفسير</span></span> `;
      span.addEventListener('click', () => showTafsir(item.surah, item.numberInSurah, item.text));
      container.appendChild(span);
    });
  }

  function describeAyahRange(ayahsList) {
    if (!ayahsList || !ayahsList.length) return '';
    const first = ayahsList[0];
    const last = ayahsList[ayahsList.length - 1];
    const s1 = SURAHS.find(s => s.n === first.surah)?.name || '';
    const s2 = SURAHS.find(s => s.n === last.surah)?.name || '';
    if (first.surah === last.surah) {
      return `سورة ${s1} — من الآية ${first.numberInSurah} إلى الآية ${last.numberInSurah}`;
    }
    return `من سورة ${s1} (آية ${first.numberInSurah}) إلى سورة ${s2} (آية ${last.numberInSurah})`;
  }

  // === 7. تبويب الختمة بالساعة وتاريخ البداية وموضع الوصول ===
  const khatmaDaysEl = document.getElementById('khatmaDays');
  const khatmaQuotaBadge = document.getElementById('khatmaQuotaBadge');
  const khatmaStartDateEl = document.getElementById('khatmaStartDate');
  const khatmaCurrentPosEl = document.getElementById('khatmaCurrentPos');
  const khatmaProgressText = document.getElementById('khatmaProgressText');
  const khatmaPercentText = document.getElementById('khatmaPercentText');
  const khatmaProgressBar = document.getElementById('khatmaProgressBar');
  const khatmaWirdLocation = document.getElementById('khatmaWirdLocation');
  const khatmaContainer = document.getElementById('khatmaAyahsContainer');

  khatmaDaysEl.value = localStorage.getItem('wird_khatma_days') || '30';
  let currentThumn = parseInt(localStorage.getItem('wird_current_thumn')) || 1;
  let khatmaStartStr = localStorage.getItem('wird_khatma_start') || '';

  function formatArabicStartDate() {
    const now = new Date();
    return now.toLocaleDateString('ar-TN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  function calcThumnsPerHour() {
    const days = parseInt(khatmaDaysEl.value) || 30;
    const hours = getAwakeHours();
    const dailyThumns = 480 / days;
    return Math.max(1, Math.ceil(dailyThumns / hours));
  }

  async function loadKhatmaWird() {
    const quota = calcThumnsPerHour();
    const juz = Math.ceil(currentThumn / 16);
    const hizb = Math.ceil(currentThumn / 8);
    const thumnInHizb = ((currentThumn - 1) % 8) + 1;
    const pct = Math.round(((currentThumn - 1) / 480) * 100);

    khatmaQuotaBadge.textContent = `الحصة: ${quota} ثمن / ساعة`;
    khatmaStartDateEl.textContent = khatmaStartStr || 'اضغط تفعيل الخطة في الإعدادات';
    khatmaCurrentPosEl.textContent = `الجزء ${juz} — الحزب ${hizb} (الثمن ${thumnInHizb})`;
    khatmaProgressText.textContent = `${currentThumn - 1} / 480 ثمناً`;
    khatmaPercentText.textContent = `${pct}%`;
    khatmaProgressBar.style.width = `${Math.min(100, pct)}%`;

    khatmaContainer.innerHTML = '<p class="placeholder-msg">جاري تحميل آيات الوِرْد...</p>';
    let combinedAyahs = [];

    for (let i = 0; i < quota; i++) {
      const rubIndex = currentThumn + i;
      if (rubIndex > 480) break;
      const hizbQuarter = Math.ceil(rubIndex / 2);
      const isSecondHalf = rubIndex % 2 === 0;

      try {
        const cacheKey = `rub_q_${hizbQuarter}`;
        let qAyahs = JSON.parse(localStorage.getItem(cacheKey) || 'null');
        if (!qAyahs) {
          const res = await fetch(`https://api.alquran.cloud/v1/hizbQuarter/${hizbQuarter}/quran-uthmani`);
          const json = await res.json();
          qAyahs = json.data.ayahs.map(a => ({
            surah: a.surah.number,
            numberInSurah: a.numberInSurah,
            text: a.text
          }));
          localStorage.setItem(cacheKey, JSON.stringify(qAyahs));
        }
        const mid = Math.ceil(qAyahs.length / 2);
        const slice = isSecondHalf ? qAyahs.slice(mid) : qAyahs.slice(0, mid);
        combinedAyahs = combinedAyahs.concat(slice);
      } catch (e) {
        khatmaContainer.innerHTML = '<p class="placeholder-msg">تأكد من الاتصال بالإنترنت لتحميل الوِرْد.</p>';
        return;
      }
    }

    const rangeLabel = describeAyahRange(combinedAyahs);
    khatmaWirdLocation.textContent = rangeLabel;
    if (combinedAyahs.length) {
      const firstS = SURAHS.find(s => s.n === combinedAyahs[0].surah)?.name || '';
      khatmaCurrentPosEl.textContent = `الجزء ${juz} — سورة ${firstS} (آية ${combinedAyahs[0].numberInSurah})`;
    }
    renderAyahs(khatmaContainer, combinedAyahs);
  }

  // إصلاح زر تفعيل وحفظ خطة الختمة
  document.getElementById('btnSaveKhatma').addEventListener('click', () => {
    localStorage.setItem('wird_khatma_days', khatmaDaysEl.value);
    localStorage.setItem('wird_wake', wakeSelect.value);
    localStorage.setItem('wird_sleep', sleepSelect.value);

    if (!khatmaStartStr) {
      khatmaStartStr = formatArabicStartDate();
      localStorage.setItem('wird_khatma_start', khatmaStartStr);
    }

    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {});
    }

    const fb = document.getElementById('khatmaSaveFeedback');
    fb.textContent = `✓ تم تفعيل الخطة بنجاح! بداية الختمة: ${khatmaStartStr}`;
    fb.classList.remove('hidden');
    setTimeout(() => fb.classList.add('hidden'), 4500);

    loadKhatmaWird();
    loadBaqarahWird();
  });

  document.getElementById('btnCompleteKhatmaWird').addEventListener('click', () => {
    const quota = calcThumnsPerHour();
    currentThumn += quota;
    if (currentThumn > 480) currentThumn = 1;
    localStorage.setItem('wird_current_thumn', currentThumn);
    loadKhatmaWird();
  });

  // === 8. تبويب سورة البقرة ===
  const baqarahSplitEl = document.getElementById('baqarahSplit');
  const baqarahFixedRow = document.getElementById('baqarahFixedRow');
  const baqarahFixedCountEl = document.getElementById('baqarahFixedCount');
  const baqarahQuotaBadge = document.getElementById('baqarahQuotaBadge');
  const baqarahCurrentPosEl = document.getElementById('baqarahCurrentPos');
  const baqarahProgressText = document.getElementById('baqarahProgressText');
  const baqarahProgressBar = document.getElementById('baqarahProgressBar');
  const baqarahWirdLocation = document.getElementById('baqarahWirdLocation');
  const baqarahContainer = document.getElementById('baqarahAyahsContainer');

  baqarahSplitEl.value = localStorage.getItem('wird_baqarah_mode') || 'auto';
  baqarahFixedCountEl.value = localStorage.getItem('wird_baqarah_fixed') || '20';
  if (baqarahSplitEl.value === 'fixed') baqarahFixedRow.classList.remove('hidden');

  baqarahSplitEl.addEventListener('change', () => {
    baqarahFixedRow.classList.toggle('hidden', baqarahSplitEl.value !== 'fixed');
  });

  let baqarahIndex = parseInt(localStorage.getItem('wird_baqarah_idx')) || 0;
  let baqarahAllAyahs = [];

  function calcBaqarahQuota() {
    if (baqarahSplitEl.value === 'fixed') {
      return Math.max(5, parseInt(baqarahFixedCountEl.value) || 20);
    }
    return Math.ceil(286 / getAwakeHours());
  }

  async function loadBaqarahWird() {
    const quota = calcBaqarahQuota();
    const startAyah = baqarahIndex + 1;
    const endAyah = Math.min(286, baqarahIndex + quota);

    baqarahQuotaBadge.textContent = `الحصة: ${quota} آية / ساعة`;
    baqarahCurrentPosEl.textContent = `من الآية ${startAyah} إلى ${endAyah}`;
    baqarahProgressText.textContent = `${baqarahIndex} / 286 آية`;
    baqarahProgressBar.style.width = `${Math.min(100, (baqarahIndex / 286) * 100)}%`;
    baqarahWirdLocation.textContent = `سورة البقرة — الآيات من ${startAyah} إلى ${endAyah}`;

    if (!baqarahAllAyahs.length) {
      baqarahContainer.innerHTML = '<p class="placeholder-msg">جاري تحميل سورة البقرة...</p>';
      try {
        let cached = JSON.parse(localStorage.getItem('surah_2_cache') || 'null');
        if (!cached) {
          const res = await fetch('https://api.alquran.cloud/v1/surah/2/quran-uthmani');
          const json = await res.json();
          cached = json.data.ayahs.map(a => ({
            surah: 2,
            numberInSurah: a.numberInSurah,
            text: a.text
          }));
          localStorage.setItem('surah_2_cache', JSON.stringify(cached));
        }
        baqarahAllAyahs = cached;
      } catch (e) {
        baqarahContainer.innerHTML = '<p class="placeholder-msg">تأكد من الاتصال بالإنترنت لتحميل سورة البقرة.</p>';
        return;
      }
    }

    const slice = baqarahAllAyahs.slice(baqarahIndex, baqarahIndex + quota);
    renderAyahs(baqarahContainer, slice);
  }

  document.getElementById('btnSaveBaqarah').addEventListener('click', () => {
    localStorage.setItem('wird_baqarah_mode', baqarahSplitEl.value);
    localStorage.setItem('wird_baqarah_fixed', baqarahFixedCountEl.value);
    loadBaqarahWird();
  });

  document.getElementById('btnCompleteBaqarahWird').addEventListener('click', () => {
    const quota = calcBaqarahQuota();
    baqarahIndex += quota;
    if (baqarahIndex >= 286) baqarahIndex = 0;
    localStorage.setItem('wird_baqarah_idx', baqarahIndex);
    loadBaqarahWird();
  });

  // === 9. تبويب المصحف الحر وفهرس السور ===
  const surahIndexGrid = document.getElementById('surahIndexGrid');
  const surahSearchInput = document.getElementById('surahSearchInput');
  const mushafCurrentSurahTitle = document.getElementById('mushafCurrentSurahTitle');
  const mushafContainer = document.getElementById('mushafAyahsContainer');
  const mushafAyahJump = document.getElementById('mushafAyahJump');
  let activeMushafSurah = 1;
  let activeMushafAyahs = [];

  function renderSurahIndex(filter = '') {
    surahIndexGrid.innerHTML = '';
    const q = filter.trim();
    SURAHS.filter(s => !q || s.name.includes(q) || String(s.n) === q).forEach(s => {
      const btn = document.createElement('button');
      btn.className = 'surah-item-btn' + (s.n === activeMushafSurah ? ' active-surah' : '');
      btn.innerHTML = `<span>${s.n}. ${s.name}</span><span class="surah-num-pill">${s.ayahs} آية</span>`;
      btn.addEventListener('click', () => loadSurahMushaf(s.n));
      surahIndexGrid.appendChild(btn);
    });
  }
  renderSurahIndex();

  surahSearchInput.addEventListener('input', () => renderSurahIndex(surahSearchInput.value));
  document.getElementById('btnToggleIndex').addEventListener('click', () => {
    surahIndexGrid.classList.toggle('collapsed');
  });

  async function loadSurahMushaf(surahNum) {
    activeMushafSurah = parseInt(surahNum);
    renderSurahIndex(surahSearchInput.value);
    const meta = SURAHS.find(s => s.n === activeMushafSurah);
    mushafCurrentSurahTitle.textContent = `سورة ${meta.name} (${meta.type} — ${meta.ayahs} آية)`;

    mushafAyahJump.innerHTML = '';
    for (let i = 1; i <= meta.ayahs; i++) {
      mushafAyahJump.add(new Option(`الآية ${i}`, i));
    }

    mushafContainer.innerHTML = '<p class="placeholder-msg">جاري تحميل السورة...</p>';
    try {
      const cacheKey = `surah_${activeMushafSurah}_cache`;
      let cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
      if (!cached) {
        const res = await fetch(`https://api.alquran.cloud/v1/surah/${activeMushafSurah}/quran-uthmani`);
        const json = await res.json();
        cached = json.data.ayahs.map(a => ({
          surah: activeMushafSurah,
          numberInSurah: a.numberInSurah,
          text: a.text
        }));
        localStorage.setItem(cacheKey, JSON.stringify(cached));
      }
      activeMushafAyahs = cached;
      renderAyahs(mushafContainer, cached);
    } catch (e) {
      mushafContainer.innerHTML = '<p class="placeholder-msg">تأكد من الاتصال بالإنترنت لتحميل السورة.</p>';
    }
  }

  document.getElementById('btnOpenSelectedTafsir').addEventListener('click', () => {
    const ayahNo = parseInt(mushafAyahJump.value) || 1;
    const found = activeMushafAyahs.find(a => a.numberInSurah === ayahNo);
    showTafsir(activeMushafSurah, ayahNo, found ? found.text : '');
  });

  // === 10. القراءة بملء الشاشة ===
  const fsModal = document.getElementById('fullscreenReaderModal');
  const fsBody = document.getElementById('fsModalBody');
  const fsTitle = document.getElementById('fsModalTitle');
  const fsSubtitle = document.getElementById('fsModalSubtitle');
  const btnFsComplete = document.getElementById('btnFsComplete');
  let activeFsSource = 'khatma';
  let fsFontSize = parseInt(localStorage.getItem('wird_fs_font')) || 30;
  document.documentElement.style.setProperty('--fs-font-size', fsFontSize + 'px');

  function openFullscreenReader(source) {
    activeFsSource = source;
    if (source === 'baqarah') {
      fsTitle.textContent = 'وِرْد سورة البقرة';
      fsSubtitle.textContent = baqarahWirdLocation.textContent;
      fsBody.innerHTML = baqarahContainer.innerHTML;
      btnFsComplete.classList.remove('hidden');
    } else if (source === 'mushaf') {
      fsTitle.textContent = mushafCurrentSurahTitle.textContent;
      fsSubtitle.textContent = 'اضغط على أي آية لقراءة التفسير الميسر';
      fsBody.innerHTML = mushafContainer.innerHTML;
      btnFsComplete.classList.add('hidden');
    } else {
      fsTitle.textContent = 'وِرْد الختمة الحالي';
      fsSubtitle.textContent = khatmaWirdLocation.textContent;
      fsBody.innerHTML = khatmaContainer.innerHTML;
      btnFsComplete.classList.remove('hidden');
    }

    fsBody.querySelectorAll('.ayah-unit').forEach(span => {
      span.addEventListener('click', () => {
        const s = parseInt(span.dataset.surah);
        const a = parseInt(span.dataset.ayah);
        const clone = span.cloneNode(true);
        clone.querySelectorAll('.ayah-ornament').forEach(el => el.remove());
        showTafsir(s, a, clone.textContent.trim());
      });
    });

    fsModal.classList.remove('hidden');
  }

  document.querySelectorAll('.btn-fullscreen-read').forEach(btn => {
    btn.addEventListener('click', () => openFullscreenReader(btn.dataset.source));
  });

  document.getElementById('btnOpenFsFromAlarm').addEventListener('click', () => {
    alarmModal.classList.add('hidden');
    openFullscreenReader('khatma');
  });

  document.getElementById('btnCloseFullscreen').addEventListener('click', () => {
    fsModal.classList.add('hidden');
  });

  document.getElementById('btnFsFontInc').addEventListener('click', () => {
    if (fsFontSize < 52) {
      fsFontSize += 2;
      document.documentElement.style.setProperty('--fs-font-size', fsFontSize + 'px');
      localStorage.setItem('wird_fs_font', fsFontSize);
    }
  });

  document.getElementById('btnFsFontDec').addEventListener('click', () => {
    if (fsFontSize > 22) {
      fsFontSize -= 2;
      document.documentElement.style.setProperty('--fs-font-size', fsFontSize + 'px');
      localStorage.setItem('wird_fs_font', fsFontSize);
    }
  });

  btnFsComplete.addEventListener('click', () => {
    if (activeFsSource === 'baqarah') {
      document.getElementById('btnCompleteBaqarahWird').click();
    } else {
      document.getElementById('btnCompleteKhatmaWird').click();
    }
    fsModal.classList.add('hidden');
  });

  // === 11. التشغيل الأولي ===
  loadKhatmaWird();
  loadBaqarahWird();
  loadSurahMushaf(1);

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});