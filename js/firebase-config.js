import { initializeApp } from "https://www.gstatic.com/firebasejs/12.18.0/firebase-app.js";

const firebaseConfig = {
  apiKey: "AIzaSyDMPy9BE20LV8pTJFeIGF8u3uJ9Xq2buAM",
  authDomain: "quickserve-d12ee.firebaseapp.com",
  projectId: "quickserve-d12ee",
  storageBucket: "quickserve-d12ee.firebasestorage.app",
  messagingSenderId: "914247287075",
  appId: "1:914247287075:web:7161b6218a00bb8cd8cc96",
  measurementId: "G-YDHFNW5L6C"
};

const app = initializeApp(firebaseConfig);

export { app };