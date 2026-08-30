
import { app } from "./firebase-config.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";

import {
  getFirestore,
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js";




const auth = getAuth(app);
const db = getFirestore(app);



const registerForm = document.getElementById("registerForm");

if (registerForm) {

  registerForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    const message = document.getElementById("message");

    message.innerHTML = "";


  

    if (!name || !email || !password || !role) {

      message.innerHTML = `
        <div class="alert alert-danger">
          Please fill all fields.
        </div>
      `;

      return;
    }


    if (password.length < 6) {

      message.innerHTML = `
        <div class="alert alert-danger">
          Password must be at least 6 characters.
        </div>
      `;

      return;
    }


    try {

      

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );


      const user = userCredential.user;


    

      await setDoc(
        doc(db, "users", user.uid),
        {
          uid: user.uid,
          name: name,
          email: email,
          role: role,
          createdAt: new Date()
        }
      );


      message.innerHTML = `
        <div class="alert alert-success">
          Account created successfully!
        </div>
      `;


  

      setTimeout(() => {

        if (role === "provider") {

          window.location.href = "provider-dashboard.html";

        } else {

          window.location.href = "customer-dashboard.html";

        }

      }, 1000);


    } catch (error) {

      console.error("REGISTER ERROR:", error);

      let errorMessage = "Something went wrong.";

      if (error.code === "auth/email-already-in-use") {
        errorMessage = "This email is already registered.";
      }

      if (error.code === "auth/invalid-email") {
        errorMessage = "Please enter a valid email.";
      }

      if (error.code === "auth/weak-password") {
        errorMessage = "Password is too weak.";
      }


      message.innerHTML = `
        <div class="alert alert-danger">
          ${errorMessage}
        </div>
      `;

    }

  });

}



const loginForm = document.getElementById("loginForm");

if (loginForm) {

  loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();


    const email =
      document.getElementById("email").value.trim();

    const password =
      document.getElementById("password").value;

    const message =
      document.getElementById("message");


    message.innerHTML = "";


    try {

  

      const userCredential =
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );


      const user = userCredential.user;



      const userDoc =
        await getDoc(
          doc(db, "users", user.uid)
        );


      if (!userDoc.exists()) {

        throw new Error("User profile not found.");

      }


      const userData = userDoc.data();


      message.innerHTML = `
        <div class="alert alert-success">
          Login successful!
        </div>
      `;


     

      setTimeout(() => {

        if (userData.role === "provider") {

          window.location.href =
            "provider-dashboard.html";

        } else {

          window.location.href =
            "customer-dashboard.html";

        }

      }, 700);


    } catch (error) {

      console.error("LOGIN ERROR:", error);


      let errorMessage =
        "Invalid email or password.";


      if (error.code === "auth/user-not-found") {
        errorMessage = "No account found with this email.";
      }

      if (error.code === "auth/wrong-password") {
        errorMessage = "Incorrect password.";
      }

      if (error.code === "auth/invalid-credential") {
        errorMessage = "Invalid email or password.";
      }


      message.innerHTML = `
        <div class="alert alert-danger">
          ${errorMessage}
        </div>
      `;

    }

  });

}



export async function logoutUser() {

  try {

    await signOut(auth);

    window.location.href = "login.html";

  } catch (error) {

    console.error("LOGOUT ERROR:", error);

  }

}



export function checkAuth(callback) {

  onAuthStateChanged(auth, (user) => {

    callback(user);

  });

}

