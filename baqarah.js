const BaqarahModule = {
  state: {
    targetHours: 14,
    currentAyah: 1,
    lastResetDate: new Date().toDateString()
  },

  init() {
    this.loadState();
    this.bindEvents();
    this.render();
  },

  loadState() {
    const saved = localStorage.getItem(APP_CONFIG.STORAGE_KEYS.BAQARAH_STATE);
    if (saved) {
      this.state = { ...this.state, ...JSON.parse(saved) };
    }
    const today = new Date().toDateString();
    if (this.state.lastResetDate !== today) {
      this.state.currentAyah = 1;
      this.state.lastResetDate = today;
      this.saveState();
    }

    const select = document.getElementById('baqarah-hours');
    const customBox = document.getElementById('baqarah-custom-box');
    if ([6, 8, 10, 14].includes(this.state.targetHours)) {
      select.value = String(this.state.targetHours);
      customBox.classList.add('hidden');
    } else {
      select.value = 'custom';
      customBox.classList.remove('hidden');
      document.getElementById('baqarah-custom-hours').value = this.state.targetHours;
    }
  },

  saveState() {
    localStorage.setItem(APP_CONFIG.STORAGE_KEYS.BAQARAH_STATE, JSON.stringify(this.state));
  },

  bindEvents() {
    const select = document.getElementById('baqarah-hours');
    const customBox = document.getElementById('baqarah-custom-box');

    select.addEventListener('change', () => {
      if (select.value === 'custom') {
        customBox.classList.remove('hidden');
      } else {
        customBox.classList.add('hidden');
      }
    });

    document.getElementById('btn-start-baqarah').addEventListener('click', () => {
      this.state.targetHours = select.value === 'custom'
        ? Math.max(1, parseInt(document.getElementById('baqarah-custom-hours').value || '14', 10))
        : parseInt(select.value, 10);
      this.saveState();
      this.render();
    });

    document.getElementById('btn-complete-baqarah-wird').addEventListener('click', () => {
      const quota = this.getHourlyAyatQuota();
      this.state.currentAyah += quota;
      if (this.state.currentAyah > APP_CONFIG.BAQARAH_TOTAL_AYAT) {
        alert('ما شاء الله! أتممت وِرْد سورة البقرة لهذا اليوم 🌿');
        this.state.currentAyah = 1;
      }
      this.saveState();
      this.render();
    });
  },

  getHourlyAyatQuota() {
    return Math.max(1, Math.ceil(APP_CONFIG.BAQARAH_TOTAL_AYAT / this.state.targetHours));
  },

  render() {
    const quota = this.getHourlyAyatQuota();
    const completed = Math.min(APP_CONFIG.BAQARAH_TOTAL_AYAT, this.state.currentAyah - 1);
    const percent = Math.round((completed / APP_CONFIG.BAQARAH_TOTAL_AYAT) * 100);

    document.getElementById('baqarah-hourly-quota').textContent = `الحصة: ${quota} آية / ساعة`;
    document.getElementById('baqarah-progress-text').textContent = `${completed} / ${APP_CONFIG.BAQARAH_TOTAL_AYAT} آية`;
    document.getElementById('baqarah-progress-fill').style.width = `${percent}%`;

    const startAyah = this.state.currentAyah;
    const endAyah = startAyah + quota - 1;
    const ayatSlice = QURAN_DATA.ayat.filter(a => a.surah === 2 && a.ayah >= startAyah && a.ayah <= endAyah);

    document.getElementById('baqarah-verses-box').innerHTML = TafsirModule.renderAyatHTML(ayatSlice);
  }
};