import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Modal from '@mui/material/Modal';
import Typography from '@mui/material/Typography';
import { addDoc, collection, doc, getDocs } from "firebase/firestore";
import React, { useState } from 'react';
import { auth, database } from "../firebase/setup"; // Ensure this is correctly configured
import tasks from "../images/tasks.png";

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

export default function Notes() {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [notes, setNotes] = useState("");
  const [notesData, setNotesData] = useState([]);

  // Function to add a note
  const addNote = async () => {
    const userDoc = doc(database, "Users", `${auth.currentUser?.email}`);
    const notesCollection = collection(userDoc, "Notes");

    try {
      await addDoc(notesCollection, {
        notes: notes, // Save the notes input into the database
      });
      console.log("Note added successfully");
    } catch (err) {
      console.error("Error adding note:", err);
    }
  };

  // Function to show notes
  const showNotes = async () => {
    const userDoc = doc(database, "Users", `${auth.currentUser?.email}`);
    const notesCollection = collection(userDoc, "Notes");

    try {
      const data = await getDocs(notesCollection);
      const filteredData = data.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id,
      }));
      setNotesData(filteredData);
    } catch (err) {
      console.error("Error fetching notes:", err);
    }
  };

  return (
    <div>
      <img
        onClick={handleOpen}
        src={tasks}
        alt="Tasks Icon"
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
            Add Notes
          </Typography>
          <input
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Notes"
            style={{
              outline: "none",
              fontSize: "1vw",
              width: "11vw",
              height: "1.5vw",
            }}
          />
          <Button
            onClick={addNote}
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
            onClick={showNotes}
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
          {notesData.map((data) => (
            <li key={data.id} style={{ marginTop: "0.5vw", fontSize: "1vw" }}>
              {data.notes}
            </li>
          ))}
        </Box>
      </Modal>
    </div>
  );
}
