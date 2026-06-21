// CashLens Firebase Configuration
// Project: cashlens-45cdb
// 
// HOW TO GET YOUR CONFIG:
// Firebase Console → Project Settings → Your Apps → Web App → firebaseConfig
//
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithPhoneNumber, RecaptchaVerifier } from 'firebase/auth';
import { getFirestore, collection, addDoc, getDocs, query, where, orderBy, onSnapshot, deleteDoc, doc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyPlaceholder-ReplaceWithYourKey",         // ← paste from Firebase console
  authDomain: "cashlens-45cdb.firebaseapp.com",
  projectId: "cashlens-45cdb",
  storageBucket: "cashlens-45cdb.firebasestorage.app",
  messagingSenderId: "placeholder",                       // ← paste from Firebase console
  appId: "placeholder"                                    // ← paste from Firebase console
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ─── Auth ──────────────────────────────────────────────────────────────────
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = () => signInWithPopup(auth, googleProvider);

export const setupRecaptcha = (containerId) => {
  return new RecaptchaVerifier(auth, containerId, { size: 'invisible' });
};

export const signInWithPhone = (phoneNumber, recaptchaVerifier) => {
  return signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifier);
};

// ─── Firestore Database ───────────────────────────────────────────────────
export const db = getFirestore(app);

// Collections
export const COLLECTIONS = {
  TRANSACTIONS: 'transactions',
  INSIGHTS: 'insights',
  WEEKLY_REPORTS: 'weekly_reports',
};

// Save a transaction
export const saveTransaction = async (userId, transaction) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.TRANSACTIONS), {
      ...transaction,
      userId,
      createdAt: new Date().toISOString(),
    });
    return { id: docRef.id, ...transaction };
  } catch (err) {
    console.error('[CashLens] Failed to save transaction:', err);
    return transaction; // Return local copy on failure
  }
};

// Subscribe to live transaction updates
export const subscribeToTransactions = (userId, callback) => {
  const q = query(
    collection(db, COLLECTIONS.TRANSACTIONS),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc')
  );
  return onSnapshot(q, (snapshot) => {
    const transactions = snapshot.docs.map(d => ({ firestoreId: d.id, ...d.data() }));
    callback(transactions);
  });
};

// Delete a transaction
export const deleteTransaction = async (firestoreId) => {
  try {
    await deleteDoc(doc(db, COLLECTIONS.TRANSACTIONS, firestoreId));
  } catch (err) {
    console.error('[CashLens] Failed to delete transaction:', err);
  }
};
