const KhatmaModule = {
  state: {
    days: 30,
    wakeTime: '08:00',
    sleepTime: '22:00',
    currentThumun: 1,
    active: false
  },

  init() {
    this.loadState();
    this.bindEvents();
    this.render();
  },

  loadState() {
    const saved = localStorage.getItem(APP_CONFIG.STORAGE_KEYS.KHATMA_STATE);
    if (saved) {
      this.state = { ...this.state, ...JSON.parse(saved) };
    }
    const planSelect = document.getElementById('khatma-plan');
    const customBox = document.getElementById('custom-days-box');
    const customInput = document.getElementById('khatma-custom-days');

    if ([15, 30, 60].includes(this.state.days)) {
      planSelect.value = String(this.state.days);
      customBox.classList.add('hidden');
    } else {
      planSelect.value = 'custom';
      customBox.classList.remove('hidden');
      customInput.value = this.state.days;
    }
    document.getElementById('wake-time').value = this.state.wakeTime;
    document.getElementById('sleep-time').value = this.state.sleepTime;
  },

  saveState() {
    localStorage.setItem(APP_CONFIG.STORAGE_KEYS.KHATMA_STATE, JSON.stringify(this.state));
  },

  bindEvents() {
    const planSelect = document.getElementById('khatma-plan');
    const customBox = document.getElementById('custom-days-box');

    planSelect.addEventListener('change', () => {
      if (planSelect.value === 'custom') {
        customBox.classList.remove('hidden');
      } else {
        customBox.classList.add('hidden');
      }
    });

    document.getElementById('btn-save-khatma').addEventListener('click', () => {
      const planVal = planSelect.value;
      this.state.days = planVal === 'custom'
        ? Math.max(1, parseInt(document.getElementById('khatma-custom-days').value || '30', 10))
        : parseInt(planVal, 10);
      this.state.wakeTime = document.getElementById('wake-time').value || '08:00';
      this.state.sleepTime = document.getElementById('sleep-time').value || '22:00';
      this.state.active = true;
      this.saveState();
      this.render();
    });

    document.getElementById('btn-complete-khatma-wird').addEventListener('click', () => {
      const quota = this.getHourlyQuota();
      this.state.currentThumun += quota;
      if (this.state.currentThumun > APP_CONFIG.TOTAL_THUMUN) {
        alert('تقبل الله منك! لقد أتممت الختمة المباركة 🎉');
        this.state.currentThumun = 1;
      }
      this.saveState();
      this.render();
    });
  },

  getHourlyQuota() {
    const activeHours = APP_CONFIG.calculateActiveHours(this.state.wakeTime, this.state.sleepTime);
    const dailyThumun = APP_CONFIG.TOTAL_THUMUN / this.state.days;
    return Math.max(1, Math.ceil(dailyThumun / activeHours));
  },

  render() {
    const quota = this.getHourlyQuota();
    const completed = Math.min(APP_CONFIG.TOTAL_THUMUN, this.state.currentThumun - 1);
    const percent = Math.round((completed / APP_CONFIG.TOTAL_THUMUN) * 100);

    document.getElementById('khatma-hourly-quota').textContent = `الحصة: ${quota} ثُمن / ساعة`;
    document.getElementById('khatma-progress-text').textContent = `${completed} / ${APP_CONFIG.TOTAL_THUMUN} ثُمناً`;
    document.getElementById('khatma-progress-fill').style.width = `${percent}%`;

    const startThumun = this.state.currentThumun;
    const endThumun = startThumun + quota - 1;
    const ayatSlice = QURAN_DATA.ayat.filter(a => a.thumun >= startThumun && a.thumun <= endThumun);

    document.getElementById('khatma-verses-box').innerHTML = TafsirModule.renderAyatHTML(ayatSlice);
  }
};