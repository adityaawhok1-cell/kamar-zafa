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
      lang: (u.voice && u.voice.lang) || u.lang || 'id-ID',
      rate: u.rate || 1.0,
      pitch: u.pitch || 1.0,
      volume: u.volume == null ? 1.0 : u.volume
    }).then(function () {
