// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBjQx4Ta2TIrQJ_CR_qGxaAKjTVUpamFHc",
  authDomain: "vip-project-b5e8d.firebaseapp.com",
  databaseURL: "https://vip-project-b5e8d-default-rtdb.firebaseio.com",
  projectId: "vip-project-b5e8d",
  storageBucket: "vip-project-b5e8d.firebasestorage.app",
  messagingSenderId: "387531678431",
  appId: "1:387531678431:web:cc42bbf5f0e2cc199a7f6a",
  measurementId: "G-ESYQLG120Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };