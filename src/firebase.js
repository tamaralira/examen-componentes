import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC7gRNlds0cgIpy0r2Bt3I8pmcEseWM-_w",
  authDomain: "examen-componentes-12fc6.firebaseapp.com",
  projectId: "examen-componentes-12fc6",
  storageBucket: "examen-componentes-12fc6.firebasestorage.app",
  messagingSenderId: "711999668751",
  appId: "1:711999668751:web:4048a91966556cdfc7997a"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);