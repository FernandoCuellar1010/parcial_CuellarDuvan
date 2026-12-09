import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyAptkV-QLQdgWAWyf5HfYZQ1k47TiW7UMc",
  authDomain: "parcialcuellarduvan.firebaseapp.com",
  projectId: "parcialcuellarduvan",
  storageBucket: "parcialcuellarduvan.firebasestorage.app",
  messagingSenderId: "918721502728",
  appId: "1:918721502728:web:ef0ecdaba36eb7c6763bbd"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar la base de datos Firestore
export const db = getFirestore(app);