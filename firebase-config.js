// firebase-config.js (Central Firebase + Auth Guard + No-Back-Button Security)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
    getAuth,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
    getFirestore,
    collection,
    doc,
    getDocs,
    setDoc,
    updateDoc,
    deleteDoc
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// Your Mahaveer Library Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyD8ZKETQv0p8zy-9HEb1mjydUWzIrUubUk",
    authDomain: "mahaveer-library.firebaseapp.com",
    projectId: "mahaveer-library",
    storageBucket: "mahaveer-library.firebasestorage.app",
    messagingSenderId: "584495972112",
    appId: "1:584495972112:web:8801eaf5e634d328beef95"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// 1. Auth Guard + No-Back-Button Protection (For dashboard, add-student, view-students)
function protectAdminPage(onVerifiedCallback) {
    // Prevent page flash before auth check completes
    document.body.style.visibility = "hidden";

    // Block browser Back-Forward Cache (bfcache) after logout
    window.addEventListener("pageshow", (event) => {
        if (event.persisted) {
            window.location.reload();
        }
    });

    onAuthStateChanged(auth, (user) => {
        if (user) {
            document.body.style.visibility = "visible";
            if (typeof onVerifiedCallback === "function") {
                onVerifiedCallback(user);
            }
        } else {
            // Replace history so Back button cannot return to protected page
            window.location.replace("admin.html");
        }
    });
}

// 2. Secure Logout Function
async function logoutAdminUser() {
    try {
        await signOut(auth);
        sessionStorage.clear();
        window.location.replace("admin.html");
    } catch (error) {
        console.error("Logout failed:", error);
        alert("Logout mein dikkat aayi, dubara try karein.");
    }
}

export {
    app,
    auth,
    db,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut,
    collection,
    doc,
    getDocs,
    setDoc,
    updateDoc,
    deleteDoc,
    protectAdminPage,
    logoutAdminUser
};