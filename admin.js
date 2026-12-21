import { config } from "./firebase-config.js";
const base = "https://www.gstatic.com/firebasejs/10.12.2/";
const $ = (id) => document.getElementById(id);
const say = (text) => { $("msg").textContent = text; };
const full = (value) => {
  const email = value.trim().toLowerCase();
  if (!/^[^@\s/]+@[^@\s/]+\.[^@\s/]+$/.test(email)) throw new Error("Enter a valid email address.");
  return email;
};
const run = (fn) => async () => { try { say(""); await fn(); } catch (e) { say(e.message); } };
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone:"Asia/Kolkata" }).format(new Date());

if (!config.apiKey) say("Admin login is not set up yet.");
else start().catch((e) => say(e.message));

async function start() {
  const [{ initializeApp }, A, F] = await Promise.all(["app", "auth", "firestore"].map((n) => import(base + "firebase-" + n + ".js")));
  const app = initializeApp(config), auth = A.getAuth(app), db = F.getFirestore(app);
  const holidays = F.doc(db, "site", "holidays");
  function list(id, items, remove) {
    $(id).replaceChildren(...items.map((item) => {
      const li = document.createElement("li"), b = document.createElement("button");
      b.textContent = "Remove"; b.onclick = run(() => remove(item));
      li.append(item, b); return li;
    }));
  }
  async function showDates() {
    const snap = await F.getDoc(holidays);
    const dates = (snap.data()?.dates || []).filter((d) => d >= today()).sort();
    list("dates", dates, async (d) => { await F.setDoc(holidays, { dates:F.arrayRemove(d) }, { merge:true }); await showDates(); });
  }
  async function mark(date) {
    if (!date || date < today()) throw new Error("Choose today or a later date.");
    await F.setDoc(holidays, { dates:F.arrayUnion(date) }, { merge:true });
    await showDates(); say("Saved: clinic closed on " + date);
  }
  async function showOps() {
    const snap = await F.getDocs(F.collection(db, "operators"));
    list("ops", snap.docs.map((d) => d.id), async (id) => { await F.deleteDoc(F.doc(db, "operators", id)); await showOps(); });
  }
  $("google").onclick = run(() => A.signInWithPopup(auth, new A.GoogleAuthProvider()));
  $("today").onclick = run(() => mark(today()));
  $("add").onclick = run(() => mark($("date").value));
  $("addOp").onclick = run(async () => { await F.setDoc(F.doc(db, "operators", full($("op").value)), { added:today() }); $("op").value = ""; await showOps(); });
  $("out").onclick = run(() => A.signOut(auth));
  A.onAuthStateChanged(auth, run(async () => {
    const user = auth.currentUser;
    $("login").hidden = !!user; $("out").hidden = !user; $("panel").hidden = $("owner").hidden = true;
    if (!user) return;
    let isOwner = false;
    try { await showOps(); isOwner = true; } catch { /* not the owner */ }
    const allowed = isOwner || (await F.getDoc(F.doc(db, "operators", user.email.toLowerCase()))).exists();
    if (!allowed) { say("This account has not been added by the site owner."); return; }
    $("panel").hidden = false; $("owner").hidden = !isOwner; $("date").min = today();
    await showDates();
  }));
}
