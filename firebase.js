import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDZLg_xSVBeyTLgn3pkIxNSx8OYHTNVQMw",
  authDomain: "chat-moz-d583e.firebaseapp.com",
  projectId: "chat-moz-d583e",
  storageBucket: "chat-moz-d583e.firebasestorage.app",
  messagingSenderId: "293305954255",
  appId: "1:293305954255:web:0d22fbffdb57cbf470ecba",
  measurementId: "G-ZGH3C917MY"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;