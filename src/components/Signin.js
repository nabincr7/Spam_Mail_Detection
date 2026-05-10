import { Button } from '@mui/material';
import { signInWithPopup } from "firebase/auth";
import { doc, setDoc } from 'firebase/firestore';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth, database, googleProvider } from "../firebase/setup"; // Import from setup.js
import social from "../images/p-image1.png";

function Signin() {
    const navigate=useNavigate()
    const addUser =async ()=>{
        const userDoc =doc(database,"Users",`${auth.currentUser.email}`)
        try{
            await setDoc(userDoc,{
                username:auth.currentUser?.displayName,
                email:auth.currentUser?.email,
                id:auth.currentUser?.uid
            })

        }catch(err){
            console.error(err)

        }
       
    }

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const signInWithGoogle = async () => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      addUser()
      const user = result.user;
      console.log("User Info:", user);
      navigate("/main")
    } catch (error) {
      console.error("Error during sign-in:", error);
      setErrorMessage("Something went wrong during sign-in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: "absolute", left: "25%",padding:"150px" }}>
      <div style={{ border: "1px solid grey", padding: "20px", textAlign: "center", borderRadius: "5px", minHeight: "310px", maxHeight:"350px" }}>
        <img style={{ width: "70px" }} src={social} alt="Social" />
        <h2 style={{ fontWeight: "200" }}>Create your Google account</h2>
        <h3 style={{ fontWeight: "200" }}>Click the sign-in button</h3>
        {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
        <Button onClick={signInWithGoogle} variant='contained' disabled={loading}>
          {loading ? "Signing In..." : "Signin with Google"}
        </Button>
      </div>
    </div>
  );
}

export default Signin;
