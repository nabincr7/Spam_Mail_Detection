import MenuIcon from "@mui/icons-material/Menu";
import { AppBar, Box, IconButton, Typography } from "@mui/material";
import React, { useState } from "react";
import gmail from "../images/gmail.png";
import lens from "../images/lens.png";
import Profile from "./Profile";

export default function Navbar({ setSearch }) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <AppBar
      elevation={0}
      position="fixed"
      sx={{
        top: 0,
        zIndex: 2,
        backgroundColor: "#F9F9F9",
        height: "5vw",
        width: "100vw",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          padding: "0 1.5rem",
        }}
      >
        {/* Left Section */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "1vw",
            marginLeft: "1.5vw",
          }}
        >
          <IconButton edge="start" aria-label="menu" sx={{ color: "#3C3C3C" }}>
            <MenuIcon sx={{ fontSize: "2.5vw" }} />
          </IconButton>
          <img src={gmail} alt="Gmail Logo" style={{ width: "2.5vw" }} />
          <Typography
            variant="h6"
            component="div"
            sx={{
              color: "#3C3C3C",
              fontSize: "1.6vw",
            }}
          >
            S-EMail-D
          </Typography>
        </Box>

        {/* Search Bar */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            borderRadius: "40px",
            backgroundColor: isFocused ? "#FFFFFF" : "#E4EFFA",
            width: "55vw",
            height: "3.2vw",
            border: isFocused ? "1px solid #3C3C3C" : "none",
            padding: "0 1rem",
            transition: "all 0.3s ease", // Smooth transition
          }}
        >
          <img
            src={lens}
            alt="Search Icon"
            style={{
              width: "1.3vw",
              height: "1.3vw",
              marginRight: "1rem",
            }}
          />
          <input
            onChange={(e) => setSearch(e.target.value)} // Update search query
            placeholder="Search mail"
            aria-placeholder="Search mail"
            style={{
              height: "2.5vw",
              width: "100%",
              backgroundColor: "transparent",
              border: "none",
              outline: "none",
              color: isFocused ? "#000" : "#3C3C3C",
              fontSize: "1vw",
              transition: "color 0.3s ease", // Transition effect for placeholder color
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        </Box>

        {/* Right Section */}
        <Box>
          <Profile />
        </Box>
      </Box>
    </AppBar>
  );
}
