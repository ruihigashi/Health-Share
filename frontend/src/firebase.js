// Firebaseの初期化
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB535U7OkWqfLEvsy4jVSLrc_4yGCLJIxY",
  authDomain: "health-share-cb87c.firebaseapp.com",
  projectId: "health-share-cb87c",
  storageBucket: "health-share-cb87c.appspot.com",
  messagingSenderId: "133394444402",
  appId: "1:133394444402:web:cff2f6c94f8401dd4752eb",
  measurementId: "G-7N7GR0Z5KG"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
