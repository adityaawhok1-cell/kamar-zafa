// suara.js - Membuat Text to Speech berfungsi di APK (Capacitor)
// Otomatis mengganti speechSynthesis bawaan browser dengan suara native Android.
(function () {
  function ambilTTS() {
    var C = window.Capacitor;
    if (!C) return null;
    if (C.Plugins && C.Plugins.TextToSpeech) return C.Plugins.TextToSpeech;
    try {
      if (C.registerPlugin) return C.registerPlugin('TextToSpeech');
    } catch (e) {}
    return null;
  }

  function diApk() {
    var C = window.Capacitor;
    return !!(C && C.isNativePlatform && C.isNativePlatform());
  }

  var antrian = [];
  var sedangBicara = false;

  function jalankanAntrian() {
    if (sedangBicara || antrian.length === 0) return;
    var u = antrian.shift();
    var TTS = ambilTTS();
    if (!TTS) {
      if (u.onerror) u.onerror({ error: 'plugin-tidak-ada' });
      return jalankanAntrian();
    }
    sedangBicara = true;
    if (u.onstart) try { u.onstart({}); } catch (e) {}
    TTS.speak({
      text: String(u.text || ''),
      lang: u.lang || 'id-ID',
      rate: u.rate || 1.0,
      pitch: u.pitch || 1.0,
      volume: u.volume == null ? 1.0 : u.volume
    }).then(function () {
      sedangBicara = false;
      if (u.onend) try { u.onend({}); } catch (e) {}
      jalankanAntrian();
    }).catch(function (err) {
      sedangBicara = false;
      if (u.onerror) try { u.onerror({ error: err && err.message }); } catch (e) {}
      jalankanAntrian();
    });
  }

  function Ucapan(teks) {
    this.text = teks || '';
    this.lang = 'id-ID';
    this.rate = 1;
    this.pitch = 1;
    this.volume = 1;
    this.voice = null;
    this.onstart = null;
    this.onend = null;
    this.onerror = null;
  }
  Ucapan.prototype.addEventListener = function (nama, fn) {
    this['on' + nama] = fn;
  };

  var penggantiSuara = {
    get speaking() { return sedangBicara; },
    get pending() { return antrian.length > 0; },
    paused: false,
    onvoiceschanged: null,
    speak: function (u) {
      antrian.push(u);
      jalankanAntrian();
    },
    cancel: function () {
      antrian = [];
      sedangBicara = false;
      var TTS = ambilTTS();
      if (TTS && TTS.stop) TTS.stop().catch(function () {});
    },
    pause: function () {},
    resume: function () {},
    getVoices: function () { return []; },
    addEventListener: function () {}
  };

  // Fungsi praktis: bicara('Halo Zafa')
  window.bicara = function (teks, bahasa) {
    var u = new Ucapan(teks);
    if (bahasa) u.lang = bahasa;
    penggantiSuara.speak(u);
  };

  if (diApk()) {
    try {
      Object.defineProperty(window, 'speechSynthesis', {
        value: penggantiSuara, configurable: true, writable: true
      });
    } catch (e) {
      window.speechSynthesis = penggantiSuara;
    }
    window.SpeechSynthesisUtterance = Ucapan;
  }

  // Tombol tes kecil (pojok kanan atas). Hapus bagian ini kalau sudah tidak perlu.
  function pasangTombolTes() {
    var b = document.createElement('button');
    b.textContent = '🔊';
    b.style.cssText = 'position:fixed;top:8px;right:8px;z-index:99999;' +
      'width:44px;height:44px;border-radius:22px;border:none;' +
      'background:#222;color:#fff;font-size:20px;opacity:0.6';
    b.onclick = function () {
      if (!window.Capacitor) return alert('1. Capacitor TIDAK terdeteksi');
      var TTS = ambilTTS();
      if (!TTS) return alert('2. Plugin TTS TIDAK ditemukan');
      TTS.speak({ text: 'Halo, ini tes suara', lang: 'id-ID' })
        .then(function () { alert('3. Suara berhasil diputar'); })
        .catch(function (e) { alert('4. Error: ' + (e && e.message)); });
    };
    document.body.appendChild(b);
  }
  if (document.body) pasangTombolTes();
  else document.addEventListener('DOMContentLoaded', pasangTombolTes);
})();
