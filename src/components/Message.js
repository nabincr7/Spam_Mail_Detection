import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import React, { useState } from "react";
import pen from "../images/pen.png";

// Firebase imports
import { addDoc, collection, doc } from "firebase/firestore";
import { auth, database } from "../firebase/setup";

const style = {
  position: "absolute",
  top: "61%",
  left: "71%",
  transform: "translate(-50%, -50%)",
  width: "40vw",
  height: "35vw",
  minHeight: "505px",
  bgcolor: "background.paper",
  padding: "1vw",
};

export default function Message() {
  const [open, setOpen] = useState(false);
  const [mailId, setMailId] = useState(""); // Receiver email
  const [receiverName, setReceiverName] = useState(""); // Receiver name
  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState("");

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const inbox = async () => {
    if (!mailId || !message || !subject || !auth.currentUser?.email) {
      console.error("Mail ID, message, subject, or sender email is missing.");
      alert("Please fill in all fields.");
      return;
    }

    const emailData = {
      message: message,
      subject: subject,
      recipient_email: mailId,
      receiver_name: receiverName,
      sender_email: auth.currentUser.email,
      sender_name: auth.currentUser.displayName || "Anonymous",
    };

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(emailData),
      });

      const result = await response.json();
      console.log("Server Response:", result);

      if (response.ok) {
        await storeInSendCollection(); // only store in Send
        handleClose();
      } else {
        console.error("Error sending email:", result);
        alert("Error sending message. Check console for details.");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Network error. Check if Flask is running.");
    }
  };

  const storeInSendCollection = async () => {
    if (!auth.currentUser?.email) {
      console.error("No user is signed in.");
      return;
    }

    const senderDoc = doc(database, "Users", auth.currentUser.email);
    const sendRef = collection(senderDoc, "Send");

    try {
      await addDoc(sendRef, {
        message: message,
        subject: subject,
        receiver: receiverName,
        receiverEmail: mailId,
        sender: auth.currentUser?.displayName || "Anonymous",
        senderEmail: auth.currentUser?.email,
        timestamp: new Date(),
      });
      console.log("✅ Message stored in 'Send' collection");
    } catch (err) {
      console.error("❌ Error adding document to 'Send' collection:", err);
    }
  };

  return (
    <div>
      <div
        onClick={handleOpen}
        style={{
          marginTop: "6vw",
          cursor: "pointer",
          height: "4.5vw",
          marginLeft: "1vw",
          width: "12vw",
          display: "flex",
          alignItems: "center",
          borderRadius: "20px",
          backgroundColor: "#BEE0FF",
        }}
      >
        <img src={pen} alt="Compose" style={{ width: "1.2vw", marginLeft: "2vw" }} />
        <h4 style={{ marginLeft: "1.6vw", fontWeight: "400", fontSize: "1.3vw" }}>Compose</h4>
      </div>
      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <Typography
            style={{
              backgroundColor: "#EDF9FF",
              position: "absolute",
              top: "0",
              left: "0",
              width: "41vw",
              padding: "0.5vw",
              fontSize: "1vw",
            }}
          >
            New Message
          </Typography>
          <TextField onChange={(e) => setReceiverName(e.target.value)} variant="standard" label="Receiver Name" sx={{ width: "39vw", marginTop: "1vw" }} />
          <TextField onChange={(e) => setMailId(e.target.value)} variant="standard" label="To" sx={{ width: "39vw", marginTop: "1vw" }} />
          <TextField onChange={(e) => setSubject(e.target.value)} variant="standard" label="Subject" sx={{ width: "39vw", marginTop: "1vw" }} />
          <TextField onChange={(e) => setMessage(e.target.value)} multiline rows={12} sx={{ width: "39vw", "& fieldset": { border: "none" } }} />
          <Button onClick={inbox} variant="contained" sx={{ borderRadius: "6vw", fontSize: "1vw", width: "4vw", height: "3vw" }}>
            Send
          </Button>
        </Box>
      </Modal>
    </div>
  );
}
