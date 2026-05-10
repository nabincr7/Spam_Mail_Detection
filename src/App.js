import React, { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Main from "./components/Main";
import Signin from "./components/Signin";

function App() {
  const [selectedMail, setSelectedMail] = useState(null); // Add state for selectedMail
  const [mailData, setMailData] = useState([]); // Add state for mailData

  return (
    <div>
      <Routes>
        <Route path="/" element={<Signin />} />
        <Route
          path="/main"
          element={
            <Main
              setSelectedMail={setSelectedMail} // Pass setSelectedMail to Main
              setMailData={setMailData} // Pass setMailData to Main
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
