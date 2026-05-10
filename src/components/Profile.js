import { Avatar, Box, Modal, Typography } from "@mui/material";
import { signOut } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase/setup";
import logout from "../images/logout.png";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "30vw",
  height: "20vw",
  bgcolor: "#D8E4F0",
  borderRadius: "4vw",
  padding: "2vw",
};

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    setUser(auth.currentUser);
  }, []);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [open, setOpen] = useState(false);

  const logoutAccount = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (err) {
      console.error("Error signing out:", err);
    }
  };

  // Construct fallback URL dynamically using displayName initials
  const getFallbackAvatar = (displayName) => {
    if (!displayName) return "https://via.placeholder.com/150"; 
    const initials = displayName
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase();
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(
      initials
    )}&background=random`;
  };

  return (
    <div>
      <Avatar
        onClick={handleOpen}
        sx={{
          position: "fixed",
          right: "2%",
          top: "2.5%",
          width: "2.7vw",
          height: "2.7vw",
          cursor: "pointer",
        }}
        src={
          user?.photoURL ||
          getFallbackAvatar(user?.displayName || "Guest") 
        }
        alt={user?.displayName || "Guest"}
      />
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography
            style={{
              textAlign: "center",
              fontSize: "1.2vw",
              marginBottom: "1vw",
            }}
          >
            {user?.email || "No email available"}
          </Typography>
          <Avatar
            src={
              user?.photoURL ||
              getFallbackAvatar(user?.displayName || "Guest") 
            }
            style={{
              margin: "0 auto",
              width: "6vw",
              height: "6vw",
            }}
            alt={user?.displayName || "Guest Avatar"}
          />
          <Typography
            sx={{ textAlign: "center", fontSize: "1.7vw", marginTop: "1vw" }}
          >
            Hi, {user?.displayName || "Guest"}
          </Typography>
          <button
            onClick={logoutAccount}
            style={{
              cursor: "pointer",
              fontSize: "1vw",
              border: "1px solid white",
              borderRadius: "2vw",
              marginTop: "2vw",
              width: "14vw",
              height: "4vw",
              display: "block",
              margin: "1vw auto",
            }}
          >
            <img
              src={logout}
              alt="Logout Icon"
              style={{ width: "0.8vw", marginRight: "0.5vw" }}
            />
            Signout
          </button>

          <Typography
            style={{
              fontSize: "0.8vw",
              fontWeight: "400",
              textAlign: "center",
              marginTop: "1vw",
            }}
          >
            Privacy Policy | Terms of Service
          </Typography>
        </Box>
      </Modal>
    </div>
  );
}
