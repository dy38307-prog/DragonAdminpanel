// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyD2Ia-UrcQFgvJr8kuCPtqxt9sKR3s3Q44",
  authDomain: "app-store-a3239.firebaseapp.com",
  databaseURL: "https://newupdatevip-default-rtdb.firebaseio.com",
  projectId: "app-store-a3239",
  storageBucket: "newupdatevip.appspot.com",
  messagingSenderId: "766844102628",
  appId: "1:351270900834:android:5250eb2d20525f13d6ed3b",
  measurementId: "G-P7F5VSJJDM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };