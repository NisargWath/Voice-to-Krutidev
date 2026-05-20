/**
 * Voice to Krutidev — app.js
 * Speech : Browser Web Speech API (no server audio)
 * Krutidev: Your original Python map ported exactly to JS
 * i18n   : English / Hindi / Marathi UI switcher
 */

// ─── i18n Strings ─────────────────────────────────────────────────────────────
const I18N = {
  en: {
    ui_lang_label: "UI Language:",
    badge: "Live Voice → Krutidev",
    title_html: "Voice to <span>Krutidev</span>",
    subtitle: "Speak — text will appear live automatically",
    speech_lang_title: "Speech Language",
    speech_lang_label: "Dictation language:",
    browser_note: "⚠ Works on Chrome (Android/Desktop) or Safari iOS 14.5+",
    mic_title: "Microphone",
    mic_start: "Start Speaking",
    mic_stop: "Stop",
    status_ready: "Ready",
    status_listening: "Listening…",
    live_text_title: "Live Text",
    unicode_label: "Unicode (Devanagari)",
    unicode_placeholder: "Spoken text will appear here…",
    krutidev_note: "Install Kruti Dev 010 font to view correctly",
    chars_label: "Chars:",
    words_label: "Words:",
    actions_title: "Actions",
    copy_unicode: "📋 Copy Unicode",
    copy_kruti: "📋 Copy Krutidev",
    dl_txt: "⬇ TXT",
    dl_docx: "⬇ DOCX",
    dl_docx_full: "⬇ DOCX",
    clear_all: "🗑 Clear All",
    info_title: "Information",
    info_1:
      "✅ Speech recognition happens entirely in the browser — no audio is sent to the server",
    info_2: "✅ TXT/DOCX downloads are handled by the Flask backend",
    info_3: "✅ Works on Android Chrome, iPhone Safari 14.5+, Desktop Chrome",
    info_4: "⚠ Firefox does not support the Web Speech API",
    // alerts
    alert_no_support:
      "Your browser does not support Speech Recognition.\nPlease use Chrome (Android/Desktop) or Safari (iOS 14.5+).",
    alert_cleared: "All text cleared.",
    alert_copied: " text copied!",
    alert_empty_copy: " is empty.",
    alert_dl_empty: "No text to download.",
    alert_dl_fail: "Download failed: ",
    alert_mic_fail: "Microphone could not start: ",
    err_not_allowed:
      "Microphone permission denied. Enable mic access in browser settings.",
    err_no_speech: "No speech detected. Please try again.",
    err_audio_capture: "Microphone not available.",
    err_network: "Network error. Check your internet connection.",
    err_service: "Speech service not available in this browser.",
  },
  hi: {
    ui_lang_label: "UI भाषा:",
    badge: "लाइव वॉइस → कृतिदेव",
    title_html: "वॉइस टू <span>कृतिदेव</span>",
    subtitle: "बोलें — टेक्स्ट अपने आप तैयार होगा",
    speech_lang_title: "बोलने की भाषा",
    speech_lang_label: "डिक्टेशन भाषा:",
    browser_note:
      "⚠ Chrome (Android/Desktop) या Safari iOS 14.5+ पर काम करता है",
    mic_title: "माइक्रोफोन",
    mic_start: "बोलना शुरू करें",
    mic_stop: "रोकें",
    status_ready: "तैयार है",
    status_listening: "सुन रहा है...",
    live_text_title: "लाइव टेक्स्ट",
    unicode_label: "यूनिकोड (देवनागरी)",
    unicode_placeholder: "यहाँ बोला हुआ टेक्स्ट दिखेगा…",
    krutidev_note: "कृतिदेव फॉन्ट इंस्टॉल होने पर सही दिखेगा",
    chars_label: "अक्षर:",
    words_label: "शब्द:",
    actions_title: "कार्य",
    copy_unicode: "📋 यूनिकोड कॉपी",
    copy_kruti: "📋 कृतिदेव कॉपी",
    dl_txt: "⬇ TXT",
    dl_docx: "⬇ DOCX",
    clear_all: "🗑 सब हटाएं",
    info_title: "जानकारी",
    info_1:
      "✅ आवाज़ पहचान पूरी तरह ब्राउज़र में होती है — कोई ऑडियो सर्वर को नहीं भेजा जाता",
    info_2: "✅ TXT/DOCX डाउनलोड के लिए Flask backend उपयोग होता है",
    info_3:
      "✅ Android Chrome, iPhone Safari 14.5+, Desktop Chrome पर काम करता है",
    info_4: "⚠ Firefox में Speech Recognition सपोर्ट नहीं है",
    alert_no_support:
      "आपका ब्राउज़र Speech Recognition को सपोर्ट नहीं करता।\nकृपया Chrome या Safari iOS 14.5+ उपयोग करें।",
    alert_cleared: "सभी टेक्स्ट हटा दिया गया।",
    alert_copied: " टेक्स्ट कॉपी हो गया!",
    alert_empty_copy: " खाली है।",
    alert_dl_empty: "डाउनलोड के लिए टेक्स्ट खाली है।",
    alert_dl_fail: "डाउनलोड विफल: ",
    alert_mic_fail: "माइक शुरू नहीं हो सका: ",
    err_not_allowed:
      "माइक्रोफोन की अनुमति नहीं दी गई। ब्राउज़र सेटिंग्स में माइक एक्सेस दें।",
    err_no_speech: "आवाज़ नहीं मिली। फिर से बोलें।",
    err_audio_capture: "माइक्रोफोन उपलब्ध नहीं है।",
    err_network: "नेटवर्क त्रुटि। इंटरनेट जाँचें।",
    err_service: "Speech service इस ब्राउज़र पर उपलब्ध नहीं।",
  },
  mr: {
    ui_lang_label: "UI भाषा:",
    badge: "लाइव व्हॉइस → कृतिदेव",
    title_html: "व्हॉइस टू <span>कृतिदेव</span>",
    subtitle: "बोला — मजकूर आपोआप तयार होईल",
    speech_lang_title: "बोलण्याची भाषा",
    speech_lang_label: "डिक्टेशन भाषा:",
    browser_note:
      "⚠ Chrome (Android/Desktop) किंवा Safari iOS 14.5+ वर काम करते",
    mic_title: "मायक्रोफोन",
    mic_start: "बोलणे सुरू करा",
    mic_stop: "थांबा",
    status_ready: "तयार आहे",
    status_listening: "ऐकत आहे...",
    live_text_title: "लाइव्ह मजकूर",
    unicode_label: "युनिकोड (देवनागरी)",
    unicode_placeholder: "इथे बोललेला मजकूर दिसेल…",
    krutidev_note: "कृतिदेव फॉन्ट इन्स्टॉल असल्यास योग्य दिसेल",
    chars_label: "अक्षरे:",
    words_label: "शब्द:",
    actions_title: "क्रिया",
    copy_unicode: "📋 युनिकोड कॉपी",
    copy_kruti: "📋 कृतिदेव कॉपी",
    dl_txt: "⬇ TXT",
    dl_docx: "⬇ DOCX",
    clear_all: "🗑 सर्व हटवा",
    info_title: "माहिती",
    info_1:
      "✅ आवाज ओळख पूर्णपणे ब्राउझरमध्ये होते — कोणताही ऑडिओ सर्व्हरला पाठवला जात नाही",
    info_2: "✅ TXT/DOCX डाउनलोडसाठी Flask backend वापरला जातो",
    info_3:
      "✅ Android Chrome, iPhone Safari 14.5+, Desktop Chrome वर काम करते",
    info_4: "⚠ Firefox मध्ये Speech Recognition सपोर्ट नाही",
    alert_no_support:
      "तुमचा ब्राउझर Speech Recognition ला सपोर्ट करत नाही।\nकृपया Chrome किंवा Safari iOS 14.5+ वापरा।",
    alert_cleared: "सर्व मजकूर हटवला.",
    alert_copied: " मजकूर कॉपी झाला!",
    alert_empty_copy: " रिकामे आहे.",
    alert_dl_empty: "डाउनलोडसाठी मजकूर रिकामा आहे.",
    alert_dl_fail: "डाउनलोड अयशस्वी: ",
    alert_mic_fail: "मायक्रोफोन सुरू होऊ शकला नाही: ",
    err_not_allowed:
      "मायक्रोफोन परवानगी नाकारली. ब्राउझर सेटिंग्जमध्ये माइक ॲक्सेस द्या.",
    err_no_speech: "आवाज आढळला नाही. पुन्हा बोला.",
    err_audio_capture: "मायक्रोफोन उपलब्ध नाही.",
    err_network: "नेटवर्क त्रुटी. इंटरनेट तपासा.",
    err_service: "Speech service या ब्राउझरवर उपलब्ध नाही.",
  },
};

// ─── Active UI language ───────────────────────────────────────────────────────
let uiLang = "en";

function t(key) {
  return (I18N[uiLang] && I18N[uiLang][key]) || I18N["en"][key] || key;
}

function applyI18n() {
  // Text content nodes
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key === "title_html") {
      el.innerHTML = t(key);
    } else {
      el.textContent = t(key);
    }
  });
  // Placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
  });
  // Mic button label (managed separately when listening)
  if (!isListening) {
    micLabel.textContent = t("mic_start");
    statusText.textContent = t("status_ready");
  } else {
    micLabel.textContent = t("mic_stop");
    statusText.textContent = t("status_listening");
  }
  // html lang attribute
  const langMap = { en: "en", hi: "hi", mr: "mr" };
  document.documentElement.lang = langMap[uiLang] || "en";
}

// ─── Krutidev Map — exact from your original app.py ──────────────────────────
const UNICODE_TO_KRUTIDEV = {
  अ: "v",
  आ: "vk",
  इ: "b",
  ई: "bZ",
  उ: "m",
  ऊ: "Å",
  ऋ: "_",
  ए: ",",
  ऐ: ",s",
  ओ: "vks",
  औ: "vkS",
  क: "d",
  ख: "[k",
  ग: "x",
  घ: "?k",
  ङ: "³",
  च: "p",
  छ: "N",
  ज: "t",
  झ: ">",
  ञ: "¥",
  ट: "V",
  ठ: "B",
  ड: "M",
  ढ: "<",
  ण: ".k",
  त: "r",
  थ: "Fk",
  द: "n",
  ध: "/k",
  न: "u",
  प: "i",
  फ: "Q",
  ब: "c",
  भ: "Hk",
  म: "e",
  य: ";",
  र: "j",
  ल: "y",
  व: "o",
  श: "'k",
  ष: '"k',
  स: "l",
  ह: "g",
  "ा": "k",
  "ि": "f",
  "ी": "h",
  "ु": "q",
  "ू": "w",
  "े": "s",
  "ै": "S",
  "ो": "ks",
  "ौ": "kS",
  "ं": "M+",
  "ः": "%",
  "ँ": "~",
  "्": "",
  " ": " ",
  "\n": "\n",
};

function convertToKrutidev(text) {
  if (!text) return "";
  let result = "";
  let i = 0;
  while (i < text.length) {
    if (i < text.length - 1) {
      const compound = text[i] + text[i + 1];
      if (UNICODE_TO_KRUTIDEV[compound] !== undefined) {
        result += UNICODE_TO_KRUTIDEV[compound];
        i += 2;
        continue;
      }
    }
    const ch = text[i];
    result +=
      UNICODE_TO_KRUTIDEV[ch] !== undefined ? UNICODE_TO_KRUTIDEV[ch] : ch;
    i++;
  }
  return result;
}

// ─── State ────────────────────────────────────────────────────────────────────
let recognition = null;
let isListening = false;
let committedText = "";
let interimText = "";
let selectedLang = "mr-IN";

// ─── DOM ──────────────────────────────────────────────────────────────────────
const micBtn = document.getElementById("micBtn");
const micIcon = document.getElementById("micIcon");
const micLabel = document.getElementById("micLabel");
const statusDot = document.getElementById("statusDot");
const statusText = document.getElementById("statusText");
const langSelect = document.getElementById("langSelect");
const unicodeArea = document.getElementById("unicodeOutput");
const krutidevArea = document.getElementById("krutidevOutput");
const charCountEl = document.getElementById("charCount");
const wordCountEl = document.getElementById("wordCount");
const alertBox = document.getElementById("alertBox");
const micRing = document.getElementById("micRing");

// ─── Init ─────────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  applyI18n();
  bindUILangSwitcher();
  checkSupport();
  bindEvents();
});

function bindUILangSwitcher() {
  document.querySelectorAll(".ui-lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      uiLang = btn.getAttribute("data-lang");
      document
        .querySelectorAll(".ui-lang-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyI18n();
    });
  });
}

function checkSupport() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    showAlert(t("alert_no_support"), "error", 0);
    micBtn.disabled = true;
    micBtn.style.opacity = "0.4";
    micBtn.style.cursor = "not-allowed";
  }
}

function bindEvents() {
  micBtn.addEventListener("click", toggleListening);

  langSelect.addEventListener("change", (e) => {
    selectedLang = e.target.value;
    if (isListening) {
      stopListening();
      setTimeout(startListening, 300);
    }
  });

  document.getElementById("clearBtn").addEventListener("click", clearAll);
  document
    .getElementById("copyUnicodeBtn")
    .addEventListener("click", () => copyText(unicodeArea.value, "Unicode"));
  document
    .getElementById("copyKrutiBtn")
    .addEventListener("click", () => copyText(krutidevArea.value, "Krutidev"));
  document
    .getElementById("downloadTxtBtn")
    .addEventListener("click", downloadTxt);
  document
    .getElementById("downloadDocxBtn")
    .addEventListener("click", downloadDocx);

  unicodeArea.addEventListener("input", () => {
    committedText = unicodeArea.value;
    interimText = "";
    syncKrutidev();
    updateStats();
  });
}

// ─── Speech Recognition ───────────────────────────────────────────────────────
function buildRecognition() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const rec = new SR();
  rec.lang = selectedLang;
  rec.continuous = true;
  rec.interimResults = true;
  rec.maxAlternatives = 1;

  rec.onstart = () => {
    isListening = true;
    setListeningUI(true);
  };

  rec.onresult = (event) => {
    let finalChunk = "",
      interim = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const tx = event.results[i][0].transcript;
      if (event.results[i].isFinal) finalChunk += tx + " ";
      else interim += tx;
    }
    if (finalChunk) {
      committedText += finalChunk;
      interimText = "";
    } else {
      interimText = interim;
    }
    unicodeArea.value = committedText + interimText;
    syncKrutidev();
    updateStats();
    unicodeArea.scrollTop = unicodeArea.scrollHeight;
    krutidevArea.scrollTop = krutidevArea.scrollHeight;
  };

  rec.onerror = (event) => {
    const map = {
      "not-allowed": "err_not_allowed",
      "no-speech": "err_no_speech",
      "audio-capture": "err_audio_capture",
      network: "err_network",
      "service-not-allowed": "err_service",
      aborted: "",
    };
    const key = map[event.error] || "";
    if (key) showAlert(t(key), "error");
    if (["not-allowed", "audio-capture"].includes(event.error)) {
      isListening = false;
      setListeningUI(false);
    }
  };

  rec.onend = () => {
    if (isListening) {
      try {
        rec.start();
      } catch (_) {}
    }
  };

  return rec;
}

function startListening() {
  try {
    recognition = buildRecognition();
    recognition.start();
  } catch (err) {
    showAlert(t("alert_mic_fail") + err.message, "error");
  }
}

function stopListening() {
  isListening = false;
  if (recognition) {
    try {
      recognition.stop();
    } catch (_) {}
    recognition = null;
  }
  if (interimText.trim()) {
    committedText += interimText + " ";
    interimText = "";
    unicodeArea.value = committedText;
    syncKrutidev();
    updateStats();
  }
  setListeningUI(false);
}

function toggleListening() {
  isListening ? stopListening() : startListening();
}

// ─── UI ───────────────────────────────────────────────────────────────────────
function setListeningUI(active) {
  if (active) {
    micBtn.classList.add("listening");
    micIcon.textContent = "⏹";
    micLabel.textContent = t("mic_stop");
    statusDot.classList.add("active");
    statusText.textContent = t("status_listening");
    micRing.classList.add("pulsing");
  } else {
    micBtn.classList.remove("listening");
    micIcon.textContent = "🎙";
    micLabel.textContent = t("mic_start");
    statusDot.classList.remove("active");
    statusText.textContent = t("status_ready");
    micRing.classList.remove("pulsing");
  }
}

function syncKrutidev() {
  krutidevArea.value = convertToKrutidev(committedText + interimText);
}

function updateStats() {
  const text = committedText.trim();
  charCountEl.textContent = text.length;
  wordCountEl.textContent = text ? text.split(/\s+/).filter(Boolean).length : 0;
}

function clearAll() {
  committedText = "";
  interimText = "";
  unicodeArea.value = "";
  krutidevArea.value = "";
  updateStats();
  showAlert(t("alert_cleared"), "info");
}

async function copyText(text, label) {
  if (!text.trim()) {
    showAlert(label + t("alert_empty_copy"), "warn");
    return;
  }
  try {
    await navigator.clipboard.writeText(text);
    showAlert(label + t("alert_copied"), "success");
  } catch (_) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showAlert(label + t("alert_copied"), "success");
  }
}

// ─── Downloads ────────────────────────────────────────────────────────────────
async function downloadTxt() {
  const text = krutidevArea.value.trim();
  if (!text) {
    showAlert(t("alert_dl_empty"), "warn");
    return;
  }
  try {
    const res = await fetch("/download/txt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    if (!res.ok) throw new Error((await res.json()).error || "Server error");
    triggerDownload(await res.blob(), "krutidev.txt");
  } catch (err) {
    showAlert(t("alert_dl_fail") + err.message, "error");
  }
}

async function downloadDocx() {
  const text = krutidevArea.value.trim();
  if (!text) {
    showAlert(t("alert_dl_empty"), "warn");
    return;
  }
  try {
    const res = await fetch("/download/docx", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    if (!res.ok) throw new Error((await res.json()).error || "Server error");
    triggerDownload(await res.blob(), "krutidev.docx");
  } catch (err) {
    showAlert(t("alert_dl_fail") + err.message, "error");
  }
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ─── Alert ────────────────────────────────────────────────────────────────────
let alertTimer = null;
function showAlert(msg, type = "info", duration = 4000) {
  if (!msg) return;
  alertBox.textContent = msg;
  alertBox.className = "alert alert-" + type + " show";
  clearTimeout(alertTimer);
  if (duration > 0)
    alertTimer = setTimeout(() => alertBox.classList.remove("show"), duration);
}
