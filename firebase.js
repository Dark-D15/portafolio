
    // Import the functions you need from the SDKs you need
    import { initializeApp } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";
    import { getFirestore } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";
    import { getAuth } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js";
    // TODO: Add SDKs for Firebase products that you want to use
    // https://firebase.google.com/docs/web/setup#available-libraries

    // Your web app's Firebase configuration
    // For Firebase JS SDK v7.20.0 and later, measurementId is optional
    const firebaseConfig = {
    apiKey: "AIzaSyAmezRv-2-mHdSC4-MLtBzNlY8Z0rCvo1k",
    authDomain: "my-portafolio-d.firebaseapp.com",
    projectId: "my-portafolio-d",
    storageBucket: "my-portafolio-d.firebasestorage.app",
    messagingSenderId: "220387383395",
    appId: "1:220387383395:web:4475da32aef19558a40056",
    //measurementId: "G-XDZ3CKHJDL"
};

    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    export const db   = getFirestore(app);
    export const auth = getAuth(app);

