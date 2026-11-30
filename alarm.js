const AlarmModule = {
  lastTriggeredHour: -1,

  init() {
    this.requestNotificationPermission();
    this.bindEvents();
    this.startClockLoop();
  },

  requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  },

  bindEvents() {
    document.getElementById('btn-test-alarm')?.addEventListener('click', () => {
      this.triggerAlarm('هذا تنبيه تجريبي للتأكد من عمل منبه وِرْد الساعة.');
    });

    document.getElementById('btn-alarm-read')?.addEventListener('click', () => {
      document.getElementById('alarm-modal').classList.add('hidden');
    });

    document.getElementById('btn-alarm-snooze')?.addEventListener('click', () => {
      document.getElementById('alarm-modal').classList.add('hidden');
      setTimeout(() => {
        this.triggerAlarm('تذكير بعد 10 دقائق: حان وقت إتمام وِرْدك.');
      }, 10 * 60 * 1000);
    });
  },

  startClockLoop() {
    const update = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const clockEl = document.getElementById('clock-display');
      if (clockEl) clockEl.textContent = `${hh}:${mm}`;

      // فحص رأس كل ساعة (الدقيقة 00) ضمن ساعات الاستيقاظ
      if (now.getMinutes() === 0 && this.lastTriggeredHour !== now.getHours()) {
        if (this.isWithinAwakeHours(now)) {
          this.lastTriggeredHour = now.getHours();
          this.triggerAlarm(`الساعة الآن ${hh}:00 — حان موعد وِرْدك القرآني.`);
        }
      }
    };
    update();
    setInterval(update, 15000);
  },

  isWithinAwakeHours(now) {
    const wake = KhatmaModule.state.wakeTime || '08:00';
    const sleep = KhatmaModule.state.sleepTime || '22:00';
    const currentMins = now.getHours() * 60 + now.getMinutes();
    const [wH, wM] = wake.split(':').map(Number);
    const [sH, sM] = sleep.split(':').map(Number);
    return currentMins >= (wH * 60 + wM) && currentMins <= (sH * 60 + sM);
  },

  playChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(528, ctx.currentTime); // نغمة هادئة مريحة
      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.5);
    } catch (e) {}
  },

  triggerAlarm(message) {
    this.playChime();
    if (navigator.vibrate) navigator.vibrate([300, 150, 300]);

    const msgEl = document.getElementById('alarm-message');
    if (msgEl) msgEl.textContent = message;
    document.getElementById('alarm-modal')?.classList.remove('hidden');

    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('وِرْدُ السَّاعَة', {
        body: message,
        tag: 'wird-hourly-alarm'
      });
    }
  }
};