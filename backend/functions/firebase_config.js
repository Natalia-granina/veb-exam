import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getDatabase, ref ,get, remove, update } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyCy8jACvERrG5hsf8eE_VM4YTS4fyZV8j0",
    authDomain: "web-exam-1c695.firebaseapp.com",
    databaseURL: "https://web-exam-1c695-default-rtdb.firebaseio.com/",
    projectId: "web-exam-1c695",
    storageBucket: "web-exam-1c695.firebasestorage.app",
    messagingSenderId: "216643828732",
    appId: "1:216643828732:web:395e9f0fbd1de8a1ffd079",
    measurementId: "G-PZ7RNXVPM6"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db = getDatabase(app);

export {db, ref ,get, remove, update};