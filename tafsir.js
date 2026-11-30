const TafsirModule = {
  init() {
    const closeBtn = document.getElementById('btn-close-tafsir');
    const modal = document.getElementById('tafsir-modal');

    if (closeBtn) closeBtn.addEventListener('click', () => this.hide());
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) this.hide();
      });
    }
  },

  renderAyatHTML(ayatList) {
    if (!ayatList || ayatList.length === 0) {
      return '<p class="placeholder-msg">اكتمل هذا القسم أو لا توجد آيات إضافية في النطاق الحالي.</p>';
    }
    return ayatList.map(item => `
      <span class="ayah-span" onclick="TafsirModule.show(${item.surah}, ${item.ayah})">
        ${item.text}
        <span class="ayah-num">﴿${item.ayah}﴾</span>
      </span>
    `).join(' ');
  },

  show(surahNum, ayahNum) {
    const found = QURAN_DATA.ayat.find(a => a.surah === surahNum && a.ayah === ayahNum);
    if (!found) return;

    document.getElementById('tafsir-ayah-ref').textContent = `تفسير سورة ${found.surahName} - آية (${found.ayah})`;
    document.getElementById('tafsir-ayah-text').textContent = found.text;
    document.getElementById('tafsir-body').textContent = found.tafsir || 'التفسير غير متوفر لهذه الآية حالياً.';
    document.getElementById('tafsir-modal').classList.remove('hidden');
  },

  hide() {
    document.getElementById('tafsir-modal').classList.add('hidden');
  }
};