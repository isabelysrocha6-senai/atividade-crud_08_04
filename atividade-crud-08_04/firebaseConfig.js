import { initializeApp } from "https://www.gstatic.com/firebasejs/9.1.3/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/9.1.3/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAJQLYroxWyKlaWMg_uDzsSJtLa0qSwSCg",
  authDomain: "cadastrojs-e0f92.firebaseapp.com",
  projectId: "cadastrojs-e0f92",
  storageBucket: "cadastrojs-e0f92.appspot.com",
  messagingSenderId: "873706702780",
  appId: "1:873706702780:web:13e3442e1dea98d8e48db9"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, collection, addDoc, getDocs, deleteDoc, doc, updateDoc };