import React from "react";

function EmailList({ emails, setSelectedMail }) {
  return (
    <div style={{ padding: "1rem" }}>
      {emails.length === 0 ? (
        <p>No emails found.</p>
      ) : (
        emails.map((email) => (
          <div
            key={email.id}
            onClick={() => setSelectedMail(email)}
            style={{
              padding: "1rem",
              borderBottom: "1px solid #ccc",
              cursor: "pointer",
              backgroundColor: "#f9f9f9",
              marginBottom: "0.5rem",
              borderRadius: "5px",
            }}
          >
            <strong>{email.sender}</strong>
            <p>{email.subject}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default EmailList;
