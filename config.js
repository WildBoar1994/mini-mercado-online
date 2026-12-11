// ==========================================
// CONFIGURACIÓN DE TU NEGOCIO
// ==========================================
export const TELEFONO_WHATSAPP = "5493773409891";   // 📱 Cambiá por tu WhatsApp real (sin el +)
export const MONTO_MINIMO_PEDIDO = 5000;            // 💰 Compra mínima
export const APP_ID = "mini-mercado-online";        // ID único de tu app

// ==========================================
// CONFIGURACIÓN DE FIREBASE
// 👉 Pega aquí los datos de tu consola de Firebase
// (Configuración del proyecto -> Tus apps -> Configuración del SDK)
// ==========================================
export const firebaseConfig = {
  apiKey: "AIzaSyC8gdeVFsgArc5xd0n_GMfBnjnvSnfwWxI",
  authDomain: "mini-mercado-online.firebaseapp.com",
  projectId: "mini-mercado-online",
  storageBucket: "mini-mercado-online.firebasestorage.app",
  messagingSenderId: "379639563322",
  appId: "1:379639563322:web:482c7c3ff8cbbc01d5a103",
  measurementId: "G-0DHXDFP3LH"
};

// Initialize Firebase
//const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);//

// ==========================================
// CONFIGURACIÓN DE CLOUDINARY (Imágenes)
// ==========================================
// config.js
export const CLOUDINARY_CLOUD_NAME = "i8bfld5k"; 
export const CLOUDINARY_UPLOAD_PRESET = "l9xjsv2t"; // Este estaba perfecto
