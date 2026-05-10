import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Modal from '@mui/material/Modal';
import Typography from '@mui/material/Typography';
import { addDoc, collection, doc, getDocs } from "firebase/firestore";
import React, { useState } from 'react';
import { auth, database } from "../firebase/setup"; // Ensure these are properly set up.
import calender from "../images/calender.png";

const style = {
  position: 'absolute',
  top: '50%',
  left: '92%',
  transform: 'translate(-50%, -50%)',
  width: "14vw",
  minHeight: "650px",
  bgcolor: 'background.paper',
  padding: "1vw",
};

export default function Event() {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [event, setEvent] = useState("");
  const [date, setDate] = useState("");
  const [eventData, setEventData] = useState([]);

  // Function to add an event
  const addEvent = async () => {
    const userDoc = doc(database, "Users", `${auth.currentUser?.email}`);
    const messageRef = collection(userDoc, "Event");

    try {
      await addDoc(messageRef, {
        event: event,
        date: date,
      });
      console.log("Event added successfully");
    } catch (err) {
      console.error("Error adding event:", err);
    }
  };

  // Function to show events
  const showEvent = async () => {
    const userDoc = doc(database, "Users", `${auth.currentUser?.email}`);
    const messageRef = collection(userDoc, "Event");

    try {
      const data = await getDocs(messageRef);
      const filteredData = data.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));
      setEventData(filteredData);
    } catch (err) {
      console.error("Error fetching events:", err);
    }
  };

  return (
    <div>
      <img
        onClick={handleOpen}
        src={calender}
        alt="Calendar Icon"
        style={{ cursor: "pointer", width: "1.4vw", paddingTop: "2vw" }}
      />
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography sx={{ padding: "3vw", fontSize: "1vw", color: "grey" }}>
            Add Events
          </Typography>
          <input
            onChange={(e) => setEvent(e.target.value)}
            placeholder="Event"
            style={{
              outline: "none",
              fontSize: "1vw",
              width: "11vw",
              height: "1.5vw",
            }}
          />
          <input
            onChange={(e) => setDate(e.target.value)}
            type="date"
            style={{
              outline: "none",
              fontSize: "1vw",
              width: "11vw",
              height: "1.5vw",
            }}
          />
          <Button
            onClick={addEvent}
            variant="contained"
            sx={{
              fontSize: "1vw",
              width: "4vw",
              height: "2vw",
              marginTop: "1vw",
            }}
          >
            Add
          </Button>
          <Button
            onClick={showEvent}
            variant="contained"
            sx={{
              fontSize: "1vw",
              width: "4vw",
              height: "2vw",
              marginTop: "1vw",
            }}
          >
            Show
          </Button>
          <br />
          {eventData.map((data) => (
            <li key={data.id} style={{ marginTop: "0.5vw", fontSize: "1vw" }}>
              {data.event} <span>- {data.date}</span>
            </li>
          ))}
        </Box>
      </Modal>
    </div>
  );
}
