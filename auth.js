import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import {
  setDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const signupBtn = document.getElementById("signupBtn");
const loginBtn = document.getElementById("loginBtn");


// =======================
// ✅ SIGNUP
// =======================
if (signupBtn) {

  signupBtn.onclick = async () => {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {

      const userCred = await createUserWithEmailAndPassword(auth, email, password);

      const user = userCred.user;

      // ✅ SAVE FULL USER DATA (IMPORTANT FIX)
      await setDoc(doc(db, "users", user.uid), {
        name: email.split("@")[0], // simple name
        email: user.email,
        createdAt: new Date().toISOString(),
        virtualBalance: 100000,
        portfolioValue: 100000,
        profitLoss: 0,
        preTestDone: false,
        postTestDone: false
      });

      alert("Signup Successful");

      window.location.href = "login.html";

    } catch (err) {
      alert(err.message);
    }

  };

}


// =======================
// ✅ LOGIN
// =======================
if (loginBtn) {

  loginBtn.onclick = async () => {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {

      await signInWithEmailAndPassword(auth, email, password);

      window.location.href = "dashboard.html";

    } catch (err) {
      alert(err.message);
    }

  };

}