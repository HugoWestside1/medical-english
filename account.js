// Sign-in with Google and one progress document per person (users/<uid>), through Firebase.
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
  await fb.deleteDoc(fb.doc(db, 'users', u.uid));
  await fb.deleteUser(u);
}
export function progress(id) {
  const d = fb.doc(db, 'users', id);
  return {
    set: v => fb.setDoc(d, v),
    onSnapshot: (on, fail) => fb.onSnapshot(d, {includeMetadataChanges: true}, s => {
      if (!s.metadata.hasPendingWrites) on({metadata: s.metadata, exists: s.exists(), data: () => s.data()});
    }, fail),
  };
}
