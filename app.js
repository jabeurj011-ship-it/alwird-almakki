document.addEventListener('DOMContentLoaded', () => {
  // === 1. قائمة السور (114 سورة) ===
  const SURAHS = [
    {n:1,name:"الفاتحة",ayahs:7},{n:2,name:"البقرة",ayahs:286},{n:3,name:"آل عمران",ayahs:200},
    {n:4,name:"النساء",ayahs:176},{n:5,name:"المائدة",ayahs:120},{n:6,name:"الأنعام",ayahs:165},
    {n:7,name:"الأعراف",ayahs:206},{n:8,name:"الأنفال",ayahs:75},{n:9,name:"التوبة",ayahs:129},
    {n:10,name:"يونس",ayahs:109},{n:11,name:"هود",ayahs:123},{n:12,name:"يوسف",ayahs:111},
    {n:13,name:"الرعد",ayahs:43},{n:14,name:"إبراهيم",ayahs:52},{n:15,name:"الحجر",ayahs:99},
    {n:16,name:"النحل",ayahs:128},{n:17,name:"الإسراء",ayahs:111},{n:18,name:"الكهف",ayahs:110},
    {n:19,name:"مريم",ayahs:98},{n:20,name:"طه",ayahs:135},{n:21,name:"الأنبياء",ayahs:112},
    {n:22,name:"الحج",ayahs:78},{n:23,name:"المؤمنون",ayahs:118},{n:24,name:"النور",ayahs:64},
    {n:25,name:"الفرقان",ayahs:77},{n:26,name:"الشعراء",ayahs:227},{n:27,name:"النمل",ayahs:93},
    {n:28,name:"القصص",ayahs:88},{n:29,name:"العنكبوت",ayahs:69},{n:30,name:"الروم",ayahs:60},
    {n:31,name:"لقمان",ayahs:34},{n:32,name:"السجدة",ayahs:30},{n:33,name:"الأحزاب",ayahs:73},
    {n:34,name:"سبأ",ayahs:54},{n:35,name:"فاطر",ayahs:45},{n:36,name:"يس",ayahs:83},
    {n:37,name:"الصافات",ayahs:182},{n:38,name:"ص",ayahs:88},{n:39,name:"الزمر",ayahs:75},
    {n:40,name:"غافر",ayahs:85},{n:41,name:"فصلت",ayahs:54},{n:42,name:"الشورى",ayahs:53},
    {n:43,name:"الزخرف",ayahs:89},{n:44,name:"الدخان",ayahs:59},{n:45,name:"الجاثية",ayahs:37},
    {n:46,name:"الأحقاف",ayahs:35},{n:47,name:"محمد",ayahs:38},{n:48,name:"الفتح",ayahs:29},
    {n:49,name:"الحجرات",ayahs:18},{n:50,name:"ق",ayahs:45},{n:51,name:"الذاريات",ayahs:60},
    {n:52,name:"الطور",ayahs:49},{n:53,name:"النجم",ayahs:62},{n:54,name:"القمر",ayahs:55},
    {n:55,name:"الرحمن",ayahs:78},{n:56,name:"الواقعة",ayahs:96},{n:57,name:"الحديد",ayahs:29},
    {n:58,name:"المجادلة",ayahs:22},{n:59,name:"الحشر",ayahs:24},{n:60,name:"الممتحنة",ayahs:13},
    {n:61,name:"الصف",ayahs:14},{n:62,name:"الجمعة",ayahs:11},{n:63,name:"المنافقون",ayahs:11},
    {n:64,name:"التغابن",ayahs:18},{n:65,name:"الطلاق",ayahs:12},{n:66,name:"التحريم",ayahs:12},
    {n:67,name:"الملك",ayahs:30},{n:68,name:"القلم",ayahs:52},{n:69,name:"الحاقة",ayahs:52},
    {n:70,name:"المعارج",ayahs:44},{n:71,name:"نوح",ayahs:28},{n:72,name:"الجن",ayahs:28},
    {n:73,name:"المزمل",ayahs:20},{n:74,name:"المدثر",ayahs:56},{n:75,name:"القيامة",ayahs:40},
    {n:76,name:"الإنسان",ayahs:31},{n:77,name:"المرسلات",ayahs:50},{n:78,name:"النبأ",ayahs:40},
    {n:79,name:"النازعات",ayahs:46},{n:80,name:"عبس",ayahs:42},{n:81,name:"التكوير",ayahs:29},
    {n:82,name:"الانفطار",ayahs:19},{n:83,name:"المطففين",ayahs:36},{n:84,name:"الانشقاق",ayahs:25},
    {n:85,name:"البروج",ayahs:22},{n:86,name:"الطارق",ayahs:17},{n:87,name:"الأعلى",ayahs:19},
    {n:88,name:"الغاشية",ayahs:26},{n:89,name:"الفجر",ayahs:30},{n:90,name:"البلد",ayahs:20},
    {n:91,name:"الشمس",ayahs:15},{n:92,name:"الليل",ayahs:21},{n:93,name:"الضحى",ayahs:11},
    {n:94,name:"الشرح",ayahs:8},{n:95,name:"التين",ayahs:8},{n:96,name:"العلق",ayahs:19},
    {n:97,name:"القدر",ayahs:5},{n:98,name:"البينة",ayahs:8},{n:99,name:"الزلزلة",ayahs:8},
    {n:100,name:"العاديات",ayahs:11},{n:101,name:"القارعة",ayahs:11},{n:102,name:"التكاثر",ayahs:8},
    {n:103,name:"العصر",ayahs:3},{n:104,name:"الهمزة",ayahs:9},{n:105,name:"الفيل",ayahs:5},
    {n:106,name:"قريش",ayahs:4},{n:107,name:"الماعون",ayahs:7},{n:108,name:"الكوثر",ayahs:3},
    {n:109,name:"الكافرون",ayahs:6},{n:110,name:"النصر",ayahs:3},{n:111,name:"المسد",ayahs:5},
    {n:112,name:"الإخلاص",ayahs:4},{n:113,name:"الفلق",ayahs:5},{n:114,name:"الناس",ayahs:6}
  ];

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
  let fontSize = parseInt(localStorage.getItem('wird_font_size')) || 24;
  document.documentElement.style.setProperty('--quran-font-size', fontSize + 'px');

  document.getElementById('btnFontInc').addEventListener('click', () => {
    if (fontSize < 42) {
      fontSize += 2;
      document.documentElement.style.setProperty('--quran-font-size', fontSize + 'px');
      localStorage.setItem('wird_font_size', fontSize);
    }
  });

  document.getElementById('btnFontDec').addEventListener('click', () => {
    if (fontSize > 18) {
      fontSize -= 2;
      document.documentElement.style.setProperty('--quran-font-size', fontSize + 'px');
      localStorage.setItem('wird_font_size', fontSize);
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

  // === 4. الساعة الحية ومنبه رأس الساعة ===
  const liveClock = document.getElementById('liveClock');
  const alarmModal = document.getElementById('alarmModal');
  let lastAlertedHour = -1;

  function playChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(528, ctx.currentTime);
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.2);
    } catch (e) {}
  }

  function updateClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    liveClock.textContent = `${h}:${m}`;

    const wake = parseInt(localStorage.getItem('wird_wake') || '6');
    const sleep = parseInt(localStorage.getItem('wird_sleep') || '22');
    const curH = now.getHours();

    if (now.getMinutes() === 0 && now.getSeconds() === 0 && curH !== lastAlertedHour) {
      if (curH >= wake && curH <= sleep) {
        lastAlertedHour = curH;
        playChime();
        alarmModal.classList.remove('hidden');
      }
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  document.getElementById('btnTestAlarm').addEventListener('click', () => {
    playChime();
    alarmModal.classList.remove('hidden');
  });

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
    tafsirTitle.textContent = `التفسير الميسر — سورة ${surahObj ? surahObj.name : ''} (${ayahNum})`;
    tafsirAyahText.textContent = ayahText;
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
      span.className = 'ayah-span';
      span.dataset.surah = item.surah;
      span.dataset.ayah = item.numberInSurah;
      span.innerHTML = `${item.text} <span class="ayah-num">﴿${item.numberInSurah}﴾</span> `;
      span.addEventListener('click', () => showTafsir(item.surah, item.numberInSurah, item.text));
      container.appendChild(span);
    });
  }

  // === 7. تبويب الختمة بالساعة (480 ثمناً / 60 حزباً) ===
  const khatmaDaysEl = document.getElementById('khatmaDays');
  const khatmaQuotaBadge = document.getElementById('khatmaQuotaBadge');
  const khatmaProgressText = document.getElementById('khatmaProgressText');
  const khatmaProgressBar = document.getElementById('khatmaProgressBar');
  const khatmaContainer = document.getElementById('khatmaAyahsContainer');

  khatmaDaysEl.value = localStorage.getItem('wird_khatma_days') || '30';
  let currentThumn = parseInt(localStorage.getItem('wird_current_thumn')) || 1;

  function calcThumnsPerHour() {
    const days = parseInt(khatmaDaysEl.value) || 30;
    const hours = getAwakeHours();
    const dailyThumns = 480 / days;
    return Math.max(1, Math.ceil(dailyThumns / hours));
  }

  async function loadKhatmaWird() {
    const quota = calcThumnsPerHour();
    khatmaQuotaBadge.textContent = `الحصة: ${quota} ثمن / ساعة`;
    khatmaProgressText.textContent = `${currentThumn - 1} / 480 ثمناً`;
    khatmaProgressBar.style.width = `${Math.min(100, ((currentThumn - 1) / 480) * 100)}%`;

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
    renderAyahs(khatmaContainer, combinedAyahs);
  }

  document.getElementById('btnSaveKhatma').addEventListener('click', () => {
    localStorage.setItem('wird_khatma_days', khatmaDaysEl.value);
    localStorage.setItem('wird_wake', wakeSelect.value);
    localStorage.setItem('wird_sleep', sleepSelect.value);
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

  // === 8. تبويب وِرْد سورة البقرة (286 آية) ===
  const baqarahSplitEl = document.getElementById('baqarahSplit');
  const baqarahFixedRow = document.getElementById('baqarahFixedRow');
  const baqarahFixedCountEl = document.getElementById('baqarahFixedCount');
  const baqarahQuotaBadge = document.getElementById('baqarahQuotaBadge');
  const baqarahProgressText = document.getElementById('baqarahProgressText');
  const baqarahProgressBar = document.getElementById('baqarahProgressBar');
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
    baqarahQuotaBadge.textContent = `الحصة: ${quota} آية / ساعة`;
    baqarahProgressText.textContent = `${baqarahIndex} / 286 آية`;
    baqarahProgressBar.style.width = `${Math.min(100, (baqarahIndex / 286) * 100)}%`;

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

  // === 9. تبويب المصحف الحر ===
  const surahSelect = document.getElementById('surahSelect');
  const mushafContainer = document.getElementById('mushafAyahsContainer');

  SURAHS.forEach(s => {
    surahSelect.add(new Option(`${s.n}. سورة ${s.name} (${s.ayahs} آية)`, s.n));
  });

  async function loadSurahMushaf(surahNum) {
    mushafContainer.innerHTML = '<p class="placeholder-msg">جاري تحميل السورة...</p>';
    try {
      const cacheKey = `surah_${surahNum}_cache`;
      let cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
      if (!cached) {
        const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/quran-uthmani`);
        const json = await res.json();
        cached = json.data.ayahs.map(a => ({
          surah: parseInt(surahNum),
          numberInSurah: a.numberInSurah,
          text: a.text
        }));
        localStorage.setItem(cacheKey, JSON.stringify(cached));
      }
      renderAyahs(mushafContainer, cached);
    } catch (e) {
      mushafContainer.innerHTML = '<p class="placeholder-msg">تأكد من الاتصال بالإنترنت لتحميل السورة.</p>';
    }
  }

  surahSelect.addEventListener('change', () => loadSurahMushaf(surahSelect.value));

  // === 10. نافذة القراءة العائمة بملء الشاشة لكبار السن ===
  const seniorModal = document.getElementById('seniorWirdModal');
  const seniorBody = document.getElementById('seniorModalBody');
  const seniorTitle = document.getElementById('seniorModalTitle');
  const seniorBadge = document.getElementById('seniorModalBadge');
  let activeSeniorSource = 'khatma';
  let seniorFontSize = parseInt(localStorage.getItem('wird_senior_font')) || 32;
  document.documentElement.style.setProperty('--senior-font-size', seniorFontSize + 'px');

  function openSeniorModal(source) {
    activeSeniorSource = source;
    if (source === 'baqarah') {
      seniorTitle.textContent = 'وِرْد سورة البقرة';
      seniorBadge.textContent = baqarahQuotaBadge.textContent;
      seniorBody.innerHTML = baqarahContainer.innerHTML;
    } else {
      seniorTitle.textContent = 'وِرْد الختمة الحالي';
      seniorBadge.textContent = khatmaQuotaBadge.textContent;
      seniorBody.innerHTML = khatmaContainer.innerHTML;
    }

    seniorBody.querySelectorAll('.ayah-span').forEach(span => {
      span.addEventListener('click', () => {
        const s = parseInt(span.dataset.surah);
        const a = parseInt(span.dataset.ayah);
        const rawText = span.textContent.replace(/﴿.*?﴾/g, '').trim();
        showTafsir(s, a, rawText);
      });
    });

    seniorModal.classList.remove('hidden');
  }

  document.querySelectorAll('.senior-open-btn').forEach(btn => {
    btn.addEventListener('click', () => openSeniorModal(btn.dataset.source));
  });

  document.getElementById('btnOpenSeniorFromAlarm').addEventListener('click', () => {
    alarmModal.classList.add('hidden');
    openSeniorModal('khatma');
  });

  document.getElementById('btnCloseSeniorModal').addEventListener('click', () => {
    seniorModal.classList.add('hidden');
  });

  document.getElementById('btnSeniorFontInc').addEventListener('click', () => {
    if (seniorFontSize < 54) {
      seniorFontSize += 3;
      document.documentElement.style.setProperty('--senior-font-size', seniorFontSize + 'px');
      localStorage.setItem('wird_senior_font', seniorFontSize);
    }
  });

  document.getElementById('btnSeniorFontDec').addEventListener('click', () => {
    if (seniorFontSize > 24) {
      seniorFontSize -= 3;
      document.documentElement.style.setProperty('--senior-font-size', seniorFontSize + 'px');
      localStorage.setItem('wird_senior_font', seniorFontSize);
    }
  });

  document.getElementById('btnSeniorComplete').addEventListener('click', () => {
    if (activeSeniorSource === 'baqarah') {
      document.getElementById('btnCompleteBaqarahWird').click();
    } else {
      document.getElementById('btnCompleteKhatmaWird').click();
    }
    seniorModal.classList.add('hidden');
  });

  // === 11. التشغيل الأولي ===
  loadKhatmaWird();
  loadBaqarahWird();
  loadSurahMushaf(1);

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});
