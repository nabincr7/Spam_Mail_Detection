import React from "react";
import bin from "../images/bin.png"; // Import bin icon for Trash
import inbox from "../images/inbox.png";
import send from "../images/send.png";
import snooze from "../images/snooze.png";
import spam from "../images/spam.png";
import star from "../images/star.png";
import Message from "./Message";

function LeftPanel({ selected, onSectionClick }) {
  return (
    <div
      style={{
        position: "fixed",
        top: "1vw",
        backgroundColor: "#F9F9F9",
        minHeight: "95vh",
        width: "19.6vw",
        padding: "1vw 0",
      }}
    >
      <Message />
      {["Inbox", "Starred", "Snoozed", "Sent", "Spam", "Trash"].map(
        (label, index) => {
          const icons = [inbox, star, snooze, send, spam, bin]; // Include bin icon for Trash
          return (
            <div
              key={label}
              style={{
                margin: "1vw 0.8vw",
                padding: "0.5vw 1vw",
                width: "15vw",
                display: "flex",
                alignItems: "center",
                borderRadius: "20px",
                backgroundColor: selected === label ? "#BEEEFF" : "#FFFFFF",
                cursor: "pointer",
                transition: "transform 0.3s ease",
                transform: "scale(1)",
                boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)", // Popup effect
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"} // Popup effect
              onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"} // Revert
              onClick={() => onSectionClick(label)} // Call onSectionClick passed from parent
            >
              <img
                src={icons[index]}
                alt={label}
                style={{
                  width: "1.5vw",
                  height: "1.5vw",
                  marginRight: "1vw",
                }}
              />
              <span style={{ fontSize: "1.5vw", fontWeight: "500" }}>{label}</span>
            </div>
          );
        }
      )}
    </div>
  );
}

export default LeftPanel;
