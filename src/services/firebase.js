// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCutTTJgcPXNYQ_WICAN-XCkNS91_kGDrg",
  authDomain: "travel-share-app-d6bbc.firebaseapp.com",
  projectId: "travel-share-app-d6bbc",
  storageBucket: "travel-share-app-d6bbc.firebasestorage.app",
  messagingSenderId: "588230832838",
  appId: "1:588230832838:web:bd0e449ecc846c5cbdddc7",
  measurementId: "G-5R1DSSR6YQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase Auth
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Export the needed functions and objects
export { auth, provider, signInWithPopup, signOut };
