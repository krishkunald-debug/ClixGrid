import { initializeApp } from "firebase/app";

import {
  getFirestore,
} from "firebase/firestore";

import {
  getAuth,
  GoogleAuthProvider,
} from "firebase/auth";
import {
  getStorage,
} from "firebase/storage";
const firebaseConfig = {
  apiKey: "AIzaSyB44I15E8Q7POZuuKiEkTPreQcPgQvepQk",
  authDomain: "clixgrid-final.firebaseapp.com",
  projectId: "clixgrid-final",
  storageBucket: "clixgrid-final.firebasestorage.app",
  messagingSenderId: "865800678527",
  appId: "1:865800678527:web:6783d1387def462316234a",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);

export const provider = new GoogleAuthProvider();

export const storage = getStorage(app);