import Grid from "@mui/material/Grid";
import React, { useState } from "react";
import Footer from "./Footer";
import Leftpanel from "./Leftpanel";
import Middle from "./Middle";
import Navbar from "./Navbar";
import Rightpanel from "./Rightpanel";

function Main({ mailData, setMailData, setSelectedMail }) {
  const [subCollect, setSubCollect] = useState(""); // Tracks selected section (Inbox, Starred, etc.)
  const [search, setSearch] = useState(""); // Stores search query

  // Handle section clicks in the Leftpanel
  const handleSectionClick = (section) => {
    setSubCollect(section);
  };

  return (
    <div>
      <Grid container>
        {/* Navbar */}
        <Grid item xs={12}>
          <Navbar setSearch={setSearch} /> {/* Pass search state to Navbar */}
        </Grid>

        {/* Left Panel */}
        <Grid item xs={2}>
          <Leftpanel selected={subCollect} onSectionClick={handleSectionClick} />
        </Grid>

        {/* Middle Panel */}
        <Grid item xs={9}>
          <Middle
            search={search} // Pass search query to Middle
            subCollect={subCollect} // Pass current section
            setSelectedMail={setSelectedMail} // Pass setSelectedMail
            mailData={mailData} // Pass email data
          />
        </Grid>

        {/* Right Panel */}
        <Grid item xs={1}>
          <Rightpanel />
        </Grid>

        {/* Footer */}
        <Grid item xs={12}>
          <Footer />
        </Grid>
      </Grid>
    </div>
  );
}

export default Main;
