// ============================================================
// CONFIGURAZIONE FIREBASE - incolla qui i dati del tuo progetto
// Console Firebase > Impostazioni progetto (ingranaggio) > Le tue app > App web > "Configurazione SDK"
// Sostituisci "null" con l'oggetto, ad esempio:
//
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAlKC1QQciZt9l6aCxC8O87xaq-gsllR90",
  authDomain: "mercati-75580.firebaseapp.com",
  projectId: "mercati-75580",
  storageBucket: "mercati-75580.firebasestorage.app",
  messagingSenderId: "239280088487",
  appId: "1:239280088487:web:2e207ef7be0d18a17e0282"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// };
//
// Finché resta "null" le due app funzionano in modalità locale (solo prove).
// ============================================================
window.FIREBASE_CONFIG = null;
