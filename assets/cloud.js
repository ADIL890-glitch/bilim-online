// Firestore синхрондау: прогресс, қосымша тапсырмалар, аяқталған курстар және профиль мәліметі (users/{uid})
const c = window.BO_FIREBASE;
if (c && c.apiKey) {
  const B = 'https://www.gstatic.com/firebasejs/10.12.2/';
  const [{ initializeApp }, A, S] = await Promise.all([import(B + 'firebase-app.js'), import(B + 'firebase-auth.js'), import(B + 'firebase-firestore.js')]);
  const app = initializeApp(c), auth = A.getAuth(app), db = S.getFirestore(app);
  const R = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const keys = [1, 2, 3, 4].flatMap(n => ['bilimonline-task-progress-detail-0' + n, 'bo-extra-' + n]).concat('bilimonline-completed-courses');
  const raw = Storage.prototype.setItem;
  let ref = null, timer, busy = false;
  const push = async () => {
    if (!ref) return;
    const cur = R('bilimonline-current-user', {}), data = {};
    keys.forEach(k => data[k] = R(k, []));
    try {
      await S.setDoc(ref, {
        profile: { name: cur.name || '', email: cur.email || '', college: cur.college || '', specialty: cur.specialty || '', course: cur.course || '' },
        data: JSON.stringify(data), updatedAt: S.serverTimestamp()
      }, { merge: true });
    } catch (e) { console.warn('Firestore push:', e.code || e); }
  };
  Storage.prototype.setItem = function (k, v) {
    raw.call(this, k, v);
    if (!busy && keys.includes(k)) { clearTimeout(timer); timer = setTimeout(push, 1500); }
  };
  A.onAuthStateChanged(auth, async u => {
    if (!u) { ref = null; return; }
    ref = S.doc(db, 'users', u.uid);
    let changed = false;
    busy = true;
    try {
      const s = await S.getDoc(ref);
      if (s.exists()) {
        const d = s.data(), remote = JSON.parse(d.data || '{}');
        keys.forEach(k => {
          const loc = R(k, []), m = [...new Set([...loc, ...(remote[k] || [])])];
          if (m.length !== loc.length) { raw.call(localStorage, k, JSON.stringify(m)); changed = true; }
        });
        const cur = R('bilimonline-current-user', null);
        if (cur) {
          const merged = { ...(d.profile || {}), ...Object.fromEntries(Object.entries(cur).filter(([, v]) => v)) };
          if (JSON.stringify(merged) !== JSON.stringify(cur)) { raw.call(localStorage, 'bilimonline-current-user', JSON.stringify(merged)); changed = true; }
        }
      }
    } catch (e) { console.warn('Firestore pull:', e.code || e); }
    busy = false;
    await push();
    const f = 'bo-synced-' + u.uid, first = !sessionStorage.getItem(f);
    sessionStorage.setItem(f, '1');
    if (changed && first) location.reload();
  });
}
