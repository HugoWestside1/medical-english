// Sign-in with Google, one private progress document per person (users/<uid>) and the public ranking
// of the jumping game (players/<uid>), through Firebase.
import * as fb from './vendor/firebase.js';

const app = fb.initializeApp(window.FIREBASE), auth = fb.getAuth(app), db = fb.getFirestore(app);
const google = () => { const p = new fb.GoogleAuthProvider(); p.setCustomParameters({prompt: 'select_account'}); return p; };

// calls back with {id, name, email} or null, now and after every change
export const watch = on => fb.onAuthStateChanged(auth, u => on(u && {id: u.uid, name: u.displayName || '', email: u.email || ''}));
export const signIn = () => fb.signInWithPopup(auth, google());
export const signOut = () => fb.signOut(auth);
// Firebase wants a fresh sign-in before it deletes an account
export const confirmUser = () => fb.reauthenticateWithPopup(auth.currentUser, google());
export async function remove() {
  const u = auth.currentUser;
  // refused only while the database rules for the ranking are not in place, and then there is no entry
  await fb.deleteDoc(fb.doc(db, 'players', u.uid)).catch(x => { if (x.code !== 'permission-denied') throw x; });
  await fb.deleteDoc(fb.doc(db, 'users', u.uid));
  await fb.deleteUser(u);
}
export function progress(id) {
  const d = fb.doc(db, 'users', id);
  return {
    // f gets the saved text (or undefined) and returns the new one; refused without a connection, so an old copy never replaces a newer one
    change: f => fb.runTransaction(db, async t => { const s = await t.get(d); t.set(d, {json: f(s.data()?.json)}); }),
    onSnapshot: (on, fail) => fb.onSnapshot(d, {includeMetadataChanges: true}, s => {
      if (!s.metadata.hasPendingWrites) on({metadata: s.metadata, exists: s.exists(), data: () => s.data()});
    }, fail),
  };
}

// Ranking: one entry per player with the all-time best (all) and the best of one week (score).
// key = week * 10000000 + score, so that one ordering serves the weekly list. firestore.rules checks every entry.
const player = id => fb.doc(db, 'players', id), players = fb.collection(db, 'players');
const list = (...q) => fb.getDocs(fb.query(players, ...q, fb.limit(20))).then(s => s.docs.map(d => ({id: d.id, ...d.data()})));
export const ranking = {
  mine: id => fb.getDoc(player(id)).then(s => s.exists() ? s.data() : null),
  week: w => list(fb.where('key', '>', w * 1e7), fb.orderBy('key', 'desc')),
  all: () => list(fb.where('all', '>', 0), fb.orderBy('all', 'desc')),
  save: (id, v) => fb.setDoc(player(id), {...v, key: v.week * 1e7 + v.score, at: fb.serverTimestamp()}),
  leave: id => fb.deleteDoc(player(id)),
};
