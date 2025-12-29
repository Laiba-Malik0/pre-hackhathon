import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  deleteDoc,
  doc,
  serverTimestamp,
  orderBy
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyDBOMGWoQI2g5dZwYmbrGW7KvLWV5DHcnw",
  authDomain: "pre-hackhathon.firebaseapp.com",
  projectId: "pre-hackhathon",
  storageBucket: "pre-hackhathon.firebasestorage.app",
  messagingSenderId: "144686837792",
  appId: "1:144686837792:web:8996a32313947d84fc8c45"
};

// Initialize
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ---------------- SIGNUP ----------------
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("semail").value;
    const password = document.getElementById("spass").value;
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Signup successful!");
      window.location.href = "dashboard.html";
    } catch (err) {
      alert(err.message);
    }
  });
}

// ---------------- LOGIN ----------------
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("lemail").value;
    const password = document.getElementById("lpass").value;
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful!");
      window.location.href = "dashboard.html";
    } catch (err) {
      alert(err.message);
    }
  });
}

// ---------------- DASHBOARD ----------------
const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const logoutBtn = document.getElementById("logoutBtn");

onAuthStateChanged(auth, (user) => {
  if (!user && window.location.pathname.includes("dashboard.html")) {
    window.location.href = "login.html";
  } else if (user && taskList) {
    // Load tasks on dashboard load
    loadTasks(user.uid);

    // Handle adding new task
    taskForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const title = document.getElementById("taskTitle").value.trim();
      const description = document.getElementById("taskDesc").value.trim();
      if (!title) return alert("Task title required");

      try {
        await addDoc(collection(db, "Tasks"), {
          uid: user.uid,
          title,
          description,
          createdAt: serverTimestamp()
        });
        taskForm.reset();
        loadTasks(user.uid); // Refresh list immediately
      } catch (err) {
        alert(err.message);
      }
    });
  }
});

// Logout
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    window.location.href = "login.html";
  });
}

// Load tasks for logged-in user
async function loadTasks(uid) {
  taskList.innerHTML = "";
  const q = query(
    collection(db, "Tasks"),
    where("uid", "==", uid),
    orderBy("createdAt", "desc")
  );

  const querySnapshot = await getDocs(q);
  if (querySnapshot.empty) {
    taskList.innerHTML = "<li class='list-group-item'>No tasks added yet.</li>";
    return;
  }

  querySnapshot.forEach((docSnap) => {
    const task = docSnap.data();
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
      <div>
        <strong>${task.title}</strong><br>
        <small>${task.description || ""}</small>
      </div>
      <button class="btn btn-sm btn-danger">Delete</button>
    `;
    li.querySelector("button").addEventListener("click", async () => {
      await deleteDoc(doc(db, "Tasks", docSnap.id));
      loadTasks(uid);
    });
    taskList.appendChild(li);
  });
}
