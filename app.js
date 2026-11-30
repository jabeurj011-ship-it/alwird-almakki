document.addEventListener('DOMContentLoaded', () => {
  // 1. التنقل بين التبويبات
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

  // 2. الوضع الليلي وحجم الخط العادي
  let fontSize = parseInt(localStorage.getItem('wird_font_size')) || 24;
  document.documentElement.style.setProperty('--quran-font-size', fontSize + 'px');

  document.getElementById('btnFontInc').addEventListener('click', () => {
    if (fontSize < 40) {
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

  // 3. نافذة القراءة العائمة بملء الشاشة لكبار السن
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
      seniorBadge.textContent = document.getElementById('baqarahQuotaBadge').textContent;
      seniorBody.innerHTML = document.getElementById('baqarahAyahsContainer').innerHTML;
    } else {
      seniorTitle.textContent = 'وِرْد الختمة الحالي';
      seniorBadge.textContent = document.getElementById('khatmaQuotaBadge').textContent;
      seniorBody.innerHTML = document.getElementById('khatmaAyahsContainer').innerHTML;
    }

    seniorBody.querySelectorAll('.ayah-span').forEach(span => {
      span.addEventListener('click', () => {
        const s = parseInt(span.dataset.surah);
        const a = parseInt(span.dataset.ayah);
        const rawText = span.textContent.replace(/\{.*?\}/g, '').trim();
        if (typeof openTafsirModal === 'function') {
          openTafsirModal(s, a, rawText);
        }
      });
    });

    seniorModal.classList.remove('hidden');
  }

  document.querySelectorAll('.senior-open-btn').forEach(btn => {
    btn.addEventListener('click', () => openSeniorModal(btn.dataset.source));
  });

  document.getElementById('btnOpenSeniorFromAlarm').addEventListener('click', () => {
    document.getElementById('alarmModal').classList.add('hidden');
    openSeniorModal('khatma');
  });

  document.getElementById('btnCloseSeniorModal').addEventListener('click', () => {
    seniorModal.classList.add('hidden');
  });

  document.getElementById('btnSeniorFontInc').addEventListener('click', () => {
    if (seniorFontSize < 52) {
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

  // 4. إغلاق نافذة التفسير
  document.getElementById('btnCloseTafsir').addEventListener('click', () => {
    document.getElementById('tafsirModal').classList.add('hidden');
  });

  // 5. تشغيل الوحدات البرمجية
  if (typeof initKhatmaModule === 'function') initKhatmaModule();
  if (typeof initBaqarahModule === 'function') initBaqarahModule();
  if (typeof initMushafReader === 'function') initMushafReader();
  if (typeof initAlarmModule === 'function') initAlarmModule();

  // 6. تسجيل Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});