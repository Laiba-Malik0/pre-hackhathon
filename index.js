import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

// 🔥 Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyDBOMGWoQI2g5dZwYmbrGW7KvLWV5DHcnw",
  authDomain: "pre-hackhathon.firebaseapp.com",
  projectId: "pre-hackhathon",
  storageBucket: "pre-hackhathon.firebasestorage.app",
  messagingSenderId: "144686837792",
  appId: "1:144686837792:web:8996a32313947d84fc8c45"
};

// Init Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ================= SIGNUP =================
const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("semail").value;
    const password = document.getElementById("spass").value;

    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        alert("Signup successful ✅");
        window.location.href = "login.html";
      })
      .catch((error) => {
        alert(error.message);
      });
  });
}

// ================= LOGIN =================
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("lemail").value;
    const password = document.getElementById("lpass").value;

    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        alert("Login successful ✅");
        // window.location.href = "dashboard.html";
      })
      .catch((error) => {
        alert(error.message);
      });
  });
}
