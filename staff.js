import { config } from "./firebase-config.js?v=15";
const base = "https://www.gstatic.com/firebasejs/10.12.2/";
let names = {}, blocked = false;
const $ = (id) => document.getElementById(id);
const say = (text) => { $("msg").textContent = text; };
const full = (value) => {
  const email = value.trim().toLowerCase();
  if (!/^[^@\s/]+@[^@\s/]+\.[^@\s/]+$/.test(email)) throw new Error("Enter a valid email address.");
  return email;
};
const HINTS = {
  "auth/operation-not-allowed": "Google sign-in is not enabled. In Firebase: Authentication, Sign-in method, enable Google.",
  "auth/unauthorized-domain": "Add mauliclinicmamurdi.github.io under Firebase Authentication, Settings, Authorised domains.",
  "auth/popup-blocked": "Your browser blocked the Google window. Allow pop-ups for this site and tap again.",
  "auth/popup-closed-by-user": "The Google window was closed before finishing.",
  "auth/cancelled-popup-request": "Another sign-in window was already open. Close it and tap once.",
  "auth/api-key-not-valid.-please-pass-a-valid-api-key.": "The Firebase API key in firebase-config.js is wrong.",
  "auth/network-request-failed": "No connection to Google. Check the internet or turn off ad and tracker blockers."
};
const fail = (e) => {
  const b = $("box"); b.hidden = true; void b.offsetWidth;
  b.className = "bad"; $("boxTitle").textContent = "Something went wrong";
  $("boxText").textContent = (e.code ? e.code + ": " : "") + (HINTS[e.code] || e.message); b.hidden = false;
};
const run = (fn) => async () => { try { say(""); await fn(); } catch (e) { fail(e); } };
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone:"Asia/Kolkata" }).format(new Date());

if (!config.apiKey) fail(new Error("Admin login is not set up yet."));
else start().catch((e) => fail(new Error((e.message || e) + " . If this says it failed to load a module, turn off ad blockers or try Chrome.")));

async function start() {
  const [{ initializeApp }, A, F] = await Promise.all(["app", "auth", "firestore"].map((n) => import(base + "firebase-" + n + ".js")));
  const app = initializeApp(config), auth = A.getAuth(app), db = F.getFirestore(app);
  const holidays = F.doc(db, "site", "holidays");
  function list(id, items, remove) {
    $(id).replaceChildren(...items.map((item) => {
      const li = document.createElement("li"), b = document.createElement("button");
      b.textContent = "Remove"; b.onclick = run(() => remove(item));
      li.append((names[item] ? names[item] + " · " : "") + item.replaceAll("|", " · "), b);
      if (id === "ops") {
        const mail = document.createElement("button");
        mail.textContent = "Send invite"; mail.onclick = () => invite(item, mail);
        li.append(" ", mail);
      }
      return li;
    }));
  }
  async function showDates() {
    const data = (await F.getDoc(holidays)).data() || {};
    const items = [...(data.dates || []), ...(data.sessions || [])].filter((d) => d >= today()).sort();
    list("delays", (data.delays || []).filter((d) => d >= today()).sort(), async (d) => { await F.setDoc(holidays, { delays:F.arrayRemove(d) }, { merge:true }); await showDates(); });
    list("ends", (data.ends || []).filter((d) => d >= today()).sort(), async (d) => { await F.setDoc(holidays, { ends:F.arrayRemove(d) }, { merge:true }); await showDates(); });
    list("dates", items, async (d) => { await F.setDoc(holidays, { [d.includes("|") ? "sessions" : "dates"]:F.arrayRemove(d) }, { merge:true }); await showDates(); });
  }
  async function close(from, to, slot) {
    if (!from || from < today() || to < from) throw new Error("Choose valid dates, today or later.");
    const items = [];
    for (let d = new Date(from); d <= new Date(to) && items.length < 60; d.setUTCDate(d.getUTCDate() + 1)) items.push(d.toISOString().slice(0, 10) + (slot ? "|" + slot : ""));
    await F.setDoc(holidays, { [slot ? "sessions" : "dates"]:F.arrayUnion(...items) }, { merge:true });
    await showDates(); say("Saved. The public site is updated.");
  }
  async function late() {
    const date = $("lateDate").value, slot = $("lateSlot").value, time = $("lateTime").value;
    const [from, to] = slot === "Morning" ? ["09:00", "13:30"] : ["17:30", "21:00"];
    if (!date || date < today() || time <= from || time >= to) throw new Error(`Choose today or later, and a time between ${from} and ${to}.`);
    const old = ((await F.getDoc(holidays)).data()?.delays || []).filter((d) => !d.startsWith(date + "|" + slot + "|"));
    await F.setDoc(holidays, { delays:[...old, [date, slot, time].join("|")] }, { merge:true });
    await showDates(); say("Saved. Patients now see the new time.");
  }
  function box(ok, title, text) {
    const b = $("box");
    b.hidden = true; void b.offsetWidth;
    b.className = ok ? "ok" : "bad"; $("boxTitle").textContent = title; $("boxText").textContent = text; b.hidden = false;
  }
  async function invite(to, button) {
    button.disabled = true;
    try {
      const provider = new A.GoogleAuthProvider();
      provider.addScope("https://www.googleapis.com/auth/gmail.send");
      provider.setCustomParameters({ login_hint:auth.currentUser.email });
      const result = await A.reauthenticateWithPopup(auth.currentUser, provider);
      const token = A.GoogleAuthProvider.credentialFromResult(result).accessToken;
      const link = new URL("staff.html", location.href).href;
      const message = ["To: " + to, "Subject: Mauli Clinic staff access", "Content-Type: text/plain; charset=utf-8", "",
        "You have been added as an operator of the Mauli Clinic site.", "", "Open this link and sign in with this Google account:", link].join("\r\n");
      const response = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
        method:"POST", headers:{ Authorization:"Bearer " + token, "Content-Type":"application/json" },
        body:JSON.stringify({ raw:btoa(message).replace(/\+/g, "-").replace(/\//g, "_") })
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(response.status + ": " + (data.error?.message || response.statusText));
      }
      box(true, "Email sent", "Gmail sent the invite to " + to + ". Ask them to check Spam too.");
    } catch (e) {
      box(false, "Email didn't go through", (e.code ? e.code + " · " : "") + e.message);
    }
    button.disabled = false;
  }
  let first = true, reg;
  navigator.serviceWorker?.register("sw.js").then((r) => { reg = r; }).catch(() => {});
  function ping(v) {
    try {
      const ctx = new AudioContext(), o = ctx.createOscillator();
      o.connect(ctx.destination); o.frequency.value = 880; o.start(); o.stop(ctx.currentTime + 0.25);
    } catch { /* sound is optional */ }
    const text = `${v.name} · ${v.date} · ${v.slot} · ${v.service}`;
    box(true, "New appointment request", text);
    if (Notification.permission === "granted") {
      if (reg) reg.showNotification("New appointment request", { body:text, icon:"mark.svg" });
      else new Notification("New appointment request", { body:text });
    }
  }
  $("alerts").onclick = run(async () => {
    if (!("Notification" in window)) throw new Error("This browser does not support alerts.");
    const answer = await Notification.requestPermission();
    say(answer === "granted" ? "Alerts are on while this page is open." : "Alerts are blocked. Allow notifications in the browser's site settings.");
  });
  async function early() {
    const date = $("lateDate").value, slot = $("lateSlot").value, time = $("endTime").value;
    const [from, to] = slot === "Morning" ? ["09:00", "13:30"] : ["17:30", "21:00"];
    if (!date || date < today() || time <= from || time >= to) throw new Error(`Choose today or later, and a closing time between ${from} and ${to}.`);
    const old = ((await F.getDoc(holidays)).data()?.ends || []).filter((d) => !d.startsWith(date + "|" + slot + "|"));
    await F.setDoc(holidays, { ends:[...old, [date, slot, time].join("|")] }, { merge:true });
    await showDates(); say("Saved. Patients now see the new closing time.");
  }
  $("early").onclick = run(early);
  let stop;
  const el = (tag, text) => Object.assign(document.createElement(tag), { textContent:text });
  function watch() {
    stop?.();
    first = true;
    stop = F.onSnapshot(F.collection(db, "requests"), (snap) => {
      if (!first) snap.docChanges().filter((c) => c.type === "added" && c.doc.data().status === "new").forEach((c) => ping(c.doc.data()));
      first = false;
      const rows = snap.docs.filter((d) => d.data().date >= today() && d.data().status !== "cancelled").sort((p, q) => (p.data().date + p.data().slot).localeCompare(q.data().date + q.data().slot));
      $("requests").replaceChildren(...(rows.length ? rows.map(card) : [el("li", "No upcoming requests.")]));
      const month = today().slice(0, 7), all = snap.docs.map((d) => d.data()).filter((d) => (d.date || "").startsWith(month));
      $("stats").textContent = `This month: ${all.length} requests · ${all.filter((d) => d.status === "confirmed").length} confirmed · ${all.filter((d) => d.status === "cancelled").length} cancelled`;
      const todays = snap.docs.map((d) => d.data()).filter((d) => d.date === today() && d.status !== "cancelled").sort((p, q) => p.slot.localeCompare(q.slot));
      $("today").replaceChildren(...(todays.length ? todays.map((d) => el("li", `${d.slot} · ${d.name} · ${d.status}`)) : [el("li", "No visits listed for today.")]));
      document.title = "(" + rows.filter((d) => d.data().status === "new").length + ") Mauli Clinic · Staff";
    }, (e) => say(e.message));
  }
  function card(doc) {
    const v = doc.data(), li = el("li", ""), date = el("input", ""), slot = el("select", "");
    date.type = "date"; date.min = today(); date.value = v.date;
    slot.append(el("option", "Morning"), el("option", "Evening")); slot.value = v.slot;
    const say2 = (d, s) => new Date(d).toLocaleDateString("en-IN", { dateStyle:"long", timeZone:"UTC" }) + ", " + s.toLowerCase();
    const wording = {
      confirmed: () => `Your appointment for ${say2(v.date, v.slot)} has been accepted.`,
      postponed: () => `Your appointment has been moved to ${say2(date.value, slot.value)}.`,
      cancelled: () => `Your appointment for ${say2(v.date, v.slot)} has been cancelled. Please call to book another time.`
    };
    const act = (label, change) => {
      const b = el("button", label);
      b.onclick = run(async () => {
        const next = change(), merged = { ...v, ...next }, tab = window.open("", "_blank");
        if (next.status === "cancelled") { li.classList.add("gone"); await new Promise((r) => setTimeout(r, 350)); }
        try { await F.updateDoc(doc.ref, next); await F.setDoc(F.doc(db, "status", doc.id), { status:merged.status, date:merged.date, slot:merged.slot }, { merge:true }).catch(() => {}); } catch (e) { tab?.close(); li.classList.remove("gone"); throw e; }
        const url = "https://wa.me/91" + v.phone.replace(/\D/g, "").slice(-10) + "?text=" + encodeURIComponent("Mauli Clinic: " + wording[next.status]());
        if (tab) { tab.location = url; say("Saved. WhatsApp opened: tap Send to notify the patient."); }
        else say("Saved. Allow pop-ups, then use Send status on WhatsApp.");
      });
      return b;
    };
    const text = "Mauli Clinic: " + (wording[v.status] ? wording[v.status]() : `your visit request for ${v.date} (${v.slot}) is ${v.status}.`);
    const call = el("a", "Call " + v.phone), wa = el("a", "Send status on WhatsApp");
    call.href = "tel:" + v.phone;
    wa.href = "https://wa.me/91" + v.phone.replace(/\D/g, "").slice(-10) + "?text=" + encodeURIComponent(text);
    wa.target = "_blank"; wa.rel = "noopener";
    const buttons = el("div", "");
    buttons.append(act("Confirm", () => ({ status:"confirmed" })), act("Postpone to date above", () => ({ status:"postponed", date:date.value, slot:slot.value })), act("Cancel", () => ({ status:"cancelled" })));
    const row = el("div", ""); row.className = "row"; row.append(date, slot); buttons.className = "row";
    li.append(el("strong", `${v.name} · ${v.status.toUpperCase()}`), el("span", `${v.date} · ${v.slot} · ${v.service}`), call, row, buttons);
    if (v.status !== "new") li.append(wa);
    return li;
  }
  async function showOps() {
    const snap = await F.getDocs(F.collection(db, "operators"));
    names = Object.fromEntries(snap.docs.map((d) => [d.id, d.data?.().name || ""]));
    list("ops", snap.docs.map((d) => d.id), async (id) => { await F.deleteDoc(F.doc(db, "operators", id)); await showOps(); });
  }
  $("google").onclick = run(() => { blocked = false; $("denied").hidden = true; return A.signInWithPopup(auth, new A.GoogleAuthProvider()); });
  $("today").onclick = run(() => close(today(), today(), ""));
  $("add").onclick = run(() => close($("date").value, $("to").value || $("date").value, $("what").value));
  $("addOp").onclick = run(async () => { const name = $("opName").value.trim(); if (name.length < 2) throw new Error("Enter the operator's name."); await F.setDoc(F.doc(db, "operators", full($("op").value)), { name, added:today() }); $("op").value = $("opName").value = ""; await showOps(); say("Operator added. Tap Send invite next to their name."); });
  $("late").onclick = run(late);
  $("out").onclick = run(() => A.signOut(auth));
  A.onAuthStateChanged(auth, run(async () => {
    const user = auth.currentUser;
    $("login").hidden = !!user; $("denied").hidden = !blocked || !!user; $("out").hidden = !user; $("panel").hidden = $("owner").hidden = true;
    if (!user) { stop?.(); $("requests").replaceChildren(); return; }
    let isOwner = false;
    try { await showOps(); isOwner = true; } catch { /* not the owner */ }
    const allowed = isOwner || (await F.getDoc(F.doc(db, "operators", user.email.toLowerCase()))).exists();
    if (!allowed) { blocked = true; $("panel").hidden = $("owner").hidden = true; await A.signOut(auth); return; }
    blocked = false;
    $("panel").hidden = false; $("owner").hidden = !isOwner;  $("date").min = $("to").min = $("lateDate").min = today(); $("lateDate").value = today();
    await showDates();
    watch();
  }));
}
