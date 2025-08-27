import React, { useState } from 'react';
import './IeltsWriting2.css';
import myImage from '../assets/Pics/prompt2.png';

const IeltsWriting2 = () => {
  const [essay, setEssay] = useState("");

  return (
    <div className="ielts-container">
      <div className="left-column">
        <h2>Task 2.</h2>
        <br />
        <h3>You should spend about 40 minutes on <strong>Task-1</strong></h3>
        <br /> <h4>Write about the following Topic.</h4>
        <img
          src={myImage}
          alt="Writing Task 1"
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
<div>
    
  <h4>Give reasons for your answer and include any relevant examples from your own knowledge or experience.<br/>

Write at least 250 words.</h4>

</div>
    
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

export default IeltsWriting2;
