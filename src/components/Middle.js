import ListItem from "@mui/material/ListItem";
import Paper from "@mui/material/Paper";
import { collection, deleteDoc, doc, getDocs } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import { auth, database } from "../firebase/setup";
import bin from "../images/bin.png";
import refresh from "../images/refresh.png";
import snooze from "../images/snooze.png";
import spamlog from "../images/spamlog.png";
import star from "../images/star.png";
import yellow from "../images/yellow.png";

function Middle({ subCollect, search }) {
  const [mailDataLocal, setMailDataLocal] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);

  const getMail = async () => {
    try {
      const userEmail = auth.currentUser?.email;
      if (!userEmail) return;

      const userDoc = doc(database, "Users", userEmail);
      const inboxCollection = collection(userDoc, "Inbox");
      const spamCollection = collection(userDoc, "Spam");

      const inboxData = await getDocs(inboxCollection);
      const spamData = await getDocs(spamCollection);

      // Convert data to array
      const inboxEmails = inboxData.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      const spamEmails = spamData.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      // Extract timestamps from Spam emails
      const spamTimestamps = new Set(
        spamEmails.map((email) => email.timestamp?.seconds)
      );

      // Filter out Inbox emails that have the same timestamp in Spam
      const filteredInboxEmails = inboxEmails.filter(
        (email) => !spamTimestamps.has(email.timestamp?.seconds)
      );

      let finalEmails = [];
      if (subCollect === "Inbox") {
        finalEmails = filteredInboxEmails;
      } else if (subCollect === "Spam") {
        finalEmails = spamEmails;
      } else {
        const messageCollection = collection(
          userDoc,
          subCollect === "Sent" ? "Send" : subCollect
        );
        const data = await getDocs(messageCollection);
        finalEmails = data.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
      }

      setMailDataLocal(finalEmails);
    } catch (err) {
      console.error("Error fetching mails:", err);
    }
  };

  const handleMailClick = (data) => {
    setSelectedMessage({
      ...data,
      timestamp: formatTimestamp(data.timestamp),
    });
    setOpen(true);
  };

  const handleClosePopup = () => {
    setOpen(false);
  };

  const handleDelete = async (mailId) => {
    try {
      const userEmail = auth.currentUser?.email;
      if (!userEmail) return;

      const userDoc = doc(database, "Users", userEmail);
      const mailDoc = doc(
        userDoc,
        subCollect === "Sent" ? "Send" : subCollect || "Inbox",
        mailId
      );

      await deleteDoc(mailDoc);
      setMailDataLocal((prevData) => prevData.filter((item) => item.id !== mailId));
      getMail();
    } catch (err) {
      console.error("Error deleting mail:", err);
    }
  };

  useEffect(() => {
    if (!search) {
      getMail();
    }
  }, [search]);

  useEffect(() => {
    getMail();
  }, [subCollect]);

  const formatTimestamp = (timestamp) => {
    if (timestamp?.seconds) {
      return new Date(timestamp.seconds * 1000).toLocaleString();
    }
    return "No Timestamp";
  };

  return (
    <div style={{ marginLeft: "2.9vw", width: "80.4vw" }}>
      <img
        src={refresh}
        alt="Refresh"
        onClick={getMail}
        style={{
          width: "1.5vw",
          height: "1.5vw",
          marginLeft: "1vw",
          marginTop: "2vw",
          cursor: "pointer",
        }}
      />
      {mailDataLocal.length > 0 ? (
        mailDataLocal.map((data) => (
          <Paper
            key={data.id}
            elevation={0}
            style={{
              backgroundColor: "#F6FBFF",
              borderBottom: "1px solid #EFEFEF",
              borderTop: "1px solid #EFEFEF",
              marginTop: "1.2vw",
              padding: "1vw 2vw",
              cursor: "pointer",
              transition: "background-color 0.3s ease",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#f1f1f1")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#F6FBFF")}
          >
            <ListItem onClick={() => handleMailClick(data)}>
              {data.starred ? (
                <img
                  src={yellow}
                  alt="Starred"
                  style={{ cursor: "pointer", width: "1.4vw", height: "1.4vw" }}
                  onClick={(e) => e.stopPropagation()}
                />
              ) : (
                <img
                  src={star}
                  alt="Star"
                  style={{ cursor: "pointer", width: "1.4vw", height: "1.4vw" }}
                  onClick={(e) => e.stopPropagation()}
                />
              )}
              <span style={{ fontSize: "1.3vw", marginLeft: "1.2vw", fontWeight: "500" }}>
                {subCollect === "Sent"
                  ? `To: ${data.receiver || "Unknown"}`
                  : `From: ${data.sender || "Unknown"}`}
                <span style={{ marginLeft: "10vw", fontWeight: "300" }}>
                  {data.subject || "No Subject"}
                </span>
              </span>
              <div style={{ display: "flex", alignItems: "center", marginLeft: "1vw" }}>
                <img
                  src={bin}
                  alt="Delete"
                  style={{ width: "1.5vw", cursor: "pointer", marginLeft: "1vw" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(data.id);
                  }}
                />
                <img
                  src={snooze}
                  alt="Snooze"
                  style={{ width: "1.5vw", cursor: "pointer", marginLeft: "1vw" }}
                />
                {data.category === "spam" && (
                  <img
                    src={spamlog}
                    alt="Spam"
                    style={{ width: "1.5vw", cursor: "pointer", marginLeft: "1vw" }}
                  />
                )}
              </div>
            </ListItem>
          </Paper>
        ))
      ) : (
        <div>No emails found in this section</div>
      )}

      {open && selectedMessage && (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: "white",
            padding: "2vw",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
            borderRadius: "10px",
            zIndex: 1000,
            width: "40vw",
            minWidth: "300px",
          }}
        >
          <h3>Email Details</h3>
          {subCollect === "Spam" ? (
            <>
              <p><strong>Category:</strong> {selectedMessage.category || "Not specified"}</p>
              <p><strong>Content:</strong> {selectedMessage.content || "No message content available"}</p>
              <p><strong>Sender:</strong> {selectedMessage.sender}</p>
              <p><strong>Sender Email:</strong> {selectedMessage.senderEmail}</p>
              <p><strong>Receiver:</strong> {selectedMessage.receiver}</p>
              <p><strong>Receiver Email:</strong> {selectedMessage.receiverEmail}</p>
              <p><strong>Subject:</strong> {selectedMessage.subject}</p>
            </>
          ) : subCollect === "Inbox" ? (
            <>
              <p><strong>Category:</strong> Inbox</p>
              <p><strong>Content:</strong> {selectedMessage.content}</p>
              <p><strong>Receiver:</strong> {selectedMessage.receiver}</p>
              <p><strong>Sender:</strong> {selectedMessage.sender}</p>
              <p><strong>Sender Email:</strong> {selectedMessage.senderEmail}</p>
              <p><strong>Timestamp:</strong> {selectedMessage.timestamp}</p>
            </>
          ) : subCollect === "Sent" ? (
            <>
              <p><strong>Message:</strong> {selectedMessage.message}</p>
              <p><strong>Receiver:</strong> {selectedMessage.receiver}</p>
              <p><strong>Receiver Email:</strong> {selectedMessage.receiverEmail}</p>
              <p><strong>Sender:</strong> {selectedMessage.sender}</p>
              <p><strong>Sender Email:</strong> {selectedMessage.senderEmail}</p>
              <p><strong>Subject:</strong> {selectedMessage.subject}</p>
              <p><strong>Timestamp:</strong> {selectedMessage.timestamp}</p>
            </>
          ) : null}
          <button onClick={handleClosePopup}>Close</button>
        </div>
      )}
    </div>
  );
}

export default Middle;
