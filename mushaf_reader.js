const MushafReaderModule = {
  init() {
    const select = document.getElementById('mushaf-surah-select');
    if (!select) return;

    select.innerHTML = QURAN_DATA.surahs.map(s =>
      `<option value="${s.id}">${s.id}. ${s.name} (${s.ayatCount} آية)</option>`
    ).join('');

    const savedSurah = localStorage.getItem(APP_CONFIG.STORAGE_KEYS.MUSHAF_BOOKMARK) || '1';
    select.value = savedSurah;

    select.addEventListener('change', () => {
      localStorage.setItem(APP_CONFIG.STORAGE_KEYS.MUSHAF_BOOKMARK, select.value);
      this.renderSurah(parseInt(select.value, 10));
    });

    this.renderSurah(parseInt(savedSurah, 10));
  },

  renderSurah(surahId) {
    const ayatList = QURAN_DATA.ayat.filter(a => a.surah === surahId);
    document.getElementById('mushaf-verses-box').innerHTML = TafsirModule.renderAyatHTML(ayatList);
  }
};