import React, { useState } from 'react';
import './IeltsWriting1.css';
import myImage from '../assets/Pics/propmt1.png';

const IeltsWriting1 = () => {
  const [essay, setEssay] = useState("");

  return (
    <div className="ielts-container">
      <div className="left-column">
        <h2>Task 1.</h2>
        <h3>You should spend about 20 minutes on <strong>Task-1</strong></h3>
        <img
          src={myImage}
          alt="Writing Task 1"
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
      </div>

      <div className="right-column">
        <textarea
          value={essay}
          onChange={(e) => setEssay(e.target.value)}
          placeholder="Write your Response here"
          style={{
            width: "100%",
            height: "100%",
            padding: "10px",
            fontSize: "16px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            resize: "none"
          }}
        />
      </div>
    </div>
  );
};

export default IeltsWriting1;
