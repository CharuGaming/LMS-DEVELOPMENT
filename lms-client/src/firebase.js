// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// import { getAnalytics } from "firebase/analytics"; // Analytics optional for now

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDWwmh_-5Kk3o6CNRg7sh0FnQwjrGbiQww",
    authDomain: "lms-test-b6efe.firebaseapp.com",
    projectId: "lms-test-b6efe",
    storageBucket: "lms-test-b6efe.firebasestorage.app",
    messagingSenderId: "652365282691",
    appId: "1:652365282691:web:7c56bdd51f8fecefde4ab6",
    measurementId: "G-V0H3SFP618"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
// const analytics = getAnalytics(app);

export default app;
