import React, { useState } from "react";
import "./IeltsListening4.css";

const IeltsListening4 = () => {
const [answers, setAnswers] = useState({});

const handleChange = (e) => {
const { name, value } = e.target;
setAnswers((prev) => ({ ...prev, [name]: value }));
};

return (
<div className="ielts-container">
{/* Left column */}
<div className="left-column">
<h2>PART 4</h2>
<audio controls>
<source src="/audio/sample.mp3" type="audio/mpeg" />
Your browser does not support the audio element.
</audio>
<p style={{ marginTop: "20px" }}>Audioscript</p>
</div>

{/* Right column */}
<div className="right-column">
<h3>Questions 31-40</h3>
<p>Complete the notes below. Write <strong>ONE WORD ONLY</strong> for each answer.</p>

<div className="notes-box">
<h4>Reclaiming urban rivers</h4>

<strong>Historical background</strong>
<ul>
<li>Nearly all major cities were built on a river.</li>
<li>Rivers were traditionally used by city dwellers for transport, fishing and recreation.</li>
<li>Industrial development and rising populations later led to:
    <ul>
    <li>more sewage from houses being discharged into the river</li>
    <li>pollution from <input type="text" name="q31" value={answers.q31 || ""} 
    placeholder="31" onChange={handleChange} />on the river bank</li>
    </ul>
</li>
<li>In 1957, the River Thames in London was declared biologically <input type="text" name="q32" value={answers.q32 || ""} 
placeholder="32" onChange={handleChange} />.</li>
</ul>

<strong>Recent improvements</strong>
<ul>
<li>Seals and even a <input type="text" name="q33" value={answers.q33 || ""}
placeholder="33" onChange={handleChange} /> have been seen in the River Thames.</li>
<li>Riverside warehouses are converted to restaurants and <input type="text" name="q34" value={answers.q34 || ""}
placeholder="34"
onChange={handleChange} />.</li>
<li>In Los Angeles, there are plans to:
    <ul>
    <li>build a riverside <input type="text" name="q35" value={answers.q35 || ""} 
    placeholder="35" onChange={handleChange} /></li>
    <li>display <input type="text" name="q36" value={answers.q36 || ""} 
    placeholder="36"
    onChange={handleChange} /> projects</li>
    </ul>
</li>
<li>In Paris, <input type="text" name="q37" value={answers.q37 || ""} 
placeholder="37"
onChange={handleChange} /> are created on the sides of the river every summer.</li>
</ul>

<strong>Transport possibilities</strong>
<ul>
<li>Over 2 billion passengers already travel by <input type="text" name="q38" value={answers.q38 || ""}
placeholder="38"
onChange={handleChange} /> in cities round the world.</li>
<li>Changes in shopping habits mean the number of deliveries that are made is increasing.</li>
<li>Instead of road transport, goods could be transported by large freight barges and electric <input type="text" name="q39" value={answers.q39 || ""} 
placeholder="39"
onChange={handleChange} /> or, in future, by <input type="text" name="q40" value={answers.q40 || ""} 
placeholder="40"
onChange={handleChange} />.</li>
</ul>
</div>
</div>
</div>
);
};

export default IeltsListening4;
