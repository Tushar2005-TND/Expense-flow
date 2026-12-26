import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {
  getAuth,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';

const config = window.expenseFlowFirebaseConfig || {};
const isConfigured = Boolean(config.apiKey && config.projectId && config.appId && !String(config.apiKey).startsWith('YOUR_'));

if (!isConfigured) {
  window.expenseFlowFirebase = { configured: false, enabled: false };
} else {
  try {
    const app = initializeApp(config);
    const auth = getAuth(app);
    const db = getFirestore(app);
    const userStateDoc = uid => doc(db, 'users', uid, 'appData', 'main');

    window.expenseFlowFirebase = {
      configured: true,
      enabled: true,
      subscribe(callback) {
        return onAuthStateChanged(auth, callback);
      },
      async signIn(email, password) {
        return signInWithEmailAndPassword(auth, email, password);
      },
      async createAccount(email, password, displayName) {
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        if (displayName) {
          try {
            await updateProfile(credential.user, { displayName });
          } catch (error) {
            console.warn('Account was created, but the display name could not be saved:', error);
          }
        }
        return credential;
      },
      async signOut() {
        return signOut(auth);
      },
      async sendPasswordReset(email) {
        return sendPasswordResetEmail(auth, email);
      },
      async loadUserState(uid) {
        const snapshot = await getDoc(userStateDoc(uid));
        return snapshot.exists() ? snapshot.data().state : null;
      },
      async saveUserState(uid, state) {
        return setDoc(userStateDoc(uid), { state, updatedAt: serverTimestamp() });
      }
    };
  } catch (error) {
    console.error('ExpenseFlow Firebase initialization failed:', error);
    window.expenseFlowFirebase = { configured: true, enabled: false, error };
  }
}
