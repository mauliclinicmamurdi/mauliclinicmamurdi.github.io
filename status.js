import { config } from "./firebase-config.js?v=15";
const T = {"en": ["Request status", "Reference number", "Check status", "Back to the website", "Enter your reference number.", "Not found. Check the number or call the clinic.", "Could not check. Please call the clinic.", {"new": "Received. Waiting for the clinic to confirm.", "confirmed": "Accepted", "postponed": "Moved to a new time", "cancelled": "Cancelled. Please call to book another time."}, "Morning", "Evening"], "mr": ["विनंतीची स्थिती", "संदर्भ क्रमांक", "स्थिती पहा", "वेबसाइटवर परत", "संदर्भ क्रमांक लिहा.", "सापडले नाही. क्रमांक तपासा किंवा क्लिनिकला फोन करा.", "तपासता आले नाही. कृपया क्लिनिकला फोन करा.", {"new": "मिळाली. क्लिनिकच्या पुष्टीची वाट पाहत आहे.", "confirmed": "स्वीकारली", "postponed": "नवीन वेळेवर हलवली", "cancelled": "रद्द केली. दुसरी वेळ घेण्यासाठी फोन करा."}, "सकाळ", "संध्याकाळ"], "hi": ["अनुरोध की स्थिति", "संदर्भ नंबर", "स्थिति देखें", "वेबसाइट पर वापस", "संदर्भ नंबर लिखें।", "नहीं मिला। नंबर जाँचें या क्लिनिक को कॉल करें।", "जाँच नहीं हो सकी। कृपया क्लिनिक को कॉल करें।", {"new": "मिल गया। क्लिनिक की पुष्टि का इंतज़ार है।", "confirmed": "स्वीकार हुआ", "postponed": "नए समय पर किया गया", "cancelled": "रद्द। दूसरा समय लेने के लिए कॉल करें।"}, "सुबह", "शाम"]};
const $ = (id) => document.getElementById(id);
let lang = "en";
try { lang = localStorage.getItem("mauli-language") || "en"; } catch { /* default */ }
if (!T[lang]) lang = "en";
function paint() {
  const t = T[lang];
  document.documentElement.lang = lang; $("lang").value = lang;
  $("t").textContent = t[0]; $("l").textContent = t[1]; $("go").textContent = t[2]; $("back").textContent = t[3];
}
async function check() {
  const t = T[lang], ref = $("ref").value.trim(), out = $("out");
  if (!/^[A-Za-z0-9]{20}$/.test(ref)) { out.textContent = t[4]; return; }
  try {
    const r = await fetch(`https://firestore.googleapis.com/v1/projects/${config.projectId}/databases/(default)/documents/status/${ref}?key=${config.apiKey}`);
    if (r.status === 404 || r.status === 403) { out.textContent = t[5]; return; }
    if (!r.ok) throw new Error();
    const f = (await r.json()).fields || {}, v = (k) => f[k]?.stringValue || "";
    out.textContent = t[7][v("status")] + " · " + new Date(v("date")).toLocaleDateString(lang + "-IN", { dateStyle:"long", timeZone:"UTC" }) + " · " + (v("slot") === "Morning" ? t[8] : t[9]);
  } catch { out.textContent = t[6]; }
}
$("lang").onchange = () => { lang = $("lang").value; try { localStorage.setItem("mauli-language", lang); } catch { /* optional */ } paint(); };
$("go").onclick = check;
$("ref").value = new URLSearchParams(location.search).get("ref") || "";
paint();
if ($("ref").value) check();
