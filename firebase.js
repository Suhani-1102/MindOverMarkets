import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAE-Gs7HSxfpXHuYeby2m-fiHgvPWMYNRc", // ✅ removed spaces
  authDomain: "mind-over-markets.firebaseapp.com",
  projectId: "mind-over-markets",
  storageBucket: "mind-over-markets.appspot.com",
  messagingSenderId: "371363892162",
  appId: "1:371363892162:web:58834e56943dd60c1fe45b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);