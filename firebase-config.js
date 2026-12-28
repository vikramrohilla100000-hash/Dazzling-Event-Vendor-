import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const firebaseConfig = {
  const firebaseConfig = {
  apiKey: "AIzaSyDcitpFdJazX2A6s_yzzKDmUpTLngGBhHc",
  authDomain: "dazzling-event-vendor.firebaseapp.com",
  projectId: "dazzling-event-vendor",
  storageBucket: "dazzling-event-vendor.firebasestorage.app",
  messagingSenderId: "172045066856",
  appId: "1:172045066856:web:a674fb8238e363b23491dd",
  measurementId: "G-P0Z86MHCF5"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
