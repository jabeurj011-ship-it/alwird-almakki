const APP_CONFIG = {
  TOTAL_JUZ: 30,
  TOTAL_HIZB: 60,
  TOTAL_THUMUN: 480,
  BAQARAH_TOTAL_AYAT: 286,

  STORAGE_KEYS: {
    KHATMA_STATE: 'wird_khatma_state_v1',
    BAQARAH_STATE: 'wird_baqarah_state_v1',
    MUSHAF_BOOKMARK: 'wird_mushaf_bookmark_v1',
    SETTINGS: 'wird_app_settings_v1'
  },

  calculateActiveHours(wakeStr, sleepStr) {
    const [wH, wM] = wakeStr.split(':').map(Number);
    const [sH, sM] = sleepStr.split(':').map(Number);
    let diff = (sH + sM / 60) - (wH + wM / 60);
    if (diff <= 0) diff += 24;
    return Math.max(1, Math.round(diff));
  }
};