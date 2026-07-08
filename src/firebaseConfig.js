import { initializeApp } from "firebase/app";

import { getFirestore } from "firebase/firestore";

import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey:
    "AIzaSyB44I15E8Q7POZuuKiEkTPreQcPgQvepQk",

  authDomain:
    "clixgrid-final.firebaseapp.com",

  projectId:
    "clixgrid-final",

  storageBucket:
    "clixgrid-final.firebasestorage.app",

  messagingSenderId:
    "865800678527",

  appId:
    "1:865800678527:web:6783d1387def462316234a",
};

const app =
  initializeApp(firebaseConfig);

export const db =
  getFirestore(app);

export const auth =
  getAuth(app);