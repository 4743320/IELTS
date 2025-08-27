import React, { useState } from "react";
import "./IeltsListening2.css";

const IeltsListening21 = () => {
  const [answers, setAnswers] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setAnswers((prev) => {
        const prevValues = prev[name] || [];
        if (checked) {
          return { ...prev, [name]: [...prevValues, value] };
        } else {
          return { ...prev, [name]: prevValues.filter((v) => v !== value) };
        }
      });
    } else {
      setAnswers((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Questions 11–16 (single choice)
  const questions11to16 = [
    { id: 11, text: "Heather says pottery differs from other art forms because", options: { A: "it lasts longer in the ground.", B: "it is practised by more people.", C: "it can be repaired more easily." } },
    { id: 12, text: "Archaeologists sometimes identify the use of ancient pottery from", options: { A: "the clay it was made with.", B: "the marks that are on it.", C: "the basic shape of it." } },
    { id: 13, text: "Some people join Heather’s pottery class because they want to", options: { A: "create an item that looks very old.", B: "find something that they are good at.", C: "make something that will outlive them." } },
    { id: 14, text: "What does Heather value most about being a potter?", options: { A: "its calming effect", B: "its messy nature", C: "its physical benefits" } },
    { id: 15, text: "Most of the visitors to Edeanna Pottery", options: { A: "bring friends to join courses.", B: "have never made art before.", C: "try to learn techniques too quickly." } },
    { id: 16, text: "Heather reminds her visitors that they should", options: { A: "put on their aprons.", B: "change their clothes.", C: "take off their jewellery." } },
  ];

  // Questions 17–18 (multi-select)
  const questions17to18 = [
    { id: 17, text: "Which TWO things does Heather explain about kilns?", options: { A: "what their function is", B: "when they were invented", C: "ways of keeping them safe", D: "where to put one in your home", E: "what some people use instead of one" } },
    { id: 18, text: "", options: {} } // merged into above for display grouping
  ];

  // Questions 19–20 (multi-select)
  const questions19to20 = [
    { id: 19, text: "Which TWO points does Heather make about a potter’s tools?", options: { A: "Some are hard to hold.", B: "Some are worth buying.", C: "Some are essential items.", D: "Some have memorable names.", E: "Some are available for use by participants." } },
    { id: 20, text: "", options: {} }
  ];

  return (
    <div className="ielts-container">
      {/* Left column */}
      <div className="left-column">
        <h2>PART 2</h2>
        <audio controls>
          <source src="/audio/part2.mp3" type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
        <p style={{ marginTop: "20px" }}>Audioscript</p>
      </div>

      {/* Right column */}
      <div className="right-column">
        {/* Questions 11–16 */}
        <h3>Questions 11–16</h3>
        <p>Choose the correct letter, <strong>A</strong>, <strong>B</strong> or <strong>C</strong>.</p>
        {questions11to16.map(q => (
          <div key={q.id} className="question-block">
            <p><strong>{q.id}.</strong> {q.text}</p>
            {Object.entries(q.options).map(([letter, optionText]) => (
              <label key={letter}>
                <input
                  type="radio"
                  name={`q${q.id}`}
                  value={letter}
                  onChange={handleChange}
                /> {letter}. {optionText}
              </label>
            ))}
          </div>
        ))}

        {/* Questions 17–18 */}
        <h3>Questions 17 and 18</h3>
        <p>Choose <strong>TWO</strong> letters, <strong>A–E</strong>.</p>
        <p><em>Which TWO things does Heather explain about kilns?</em></p>
        <div className="question-block">
          {Object.entries(questions17to18[0].options).map(([letter, optionText]) => (
            <label key={letter}>
              <input
                type="checkbox"
                name="q17_18"
                value={letter}
                onChange={handleChange}
              /> {letter}. {optionText}
            </label>
          ))}
        </div>

        {/* Questions 19–20 */}
        <h3>Questions 19 and 20</h3>
        <p>Choose <strong>TWO</strong> letters, <strong>A–E</strong>.</p>
        <p><em>Which TWO points does Heather make about a potter’s tools?</em></p>
        <div className="question-block">
          {Object.entries(questions19to20[0].options).map(([letter, optionText]) => (
            <label key={letter}>
              <input
                type="checkbox"
                name="q19_20"
                value={letter}
                onChange={handleChange}
              /> {letter}. {optionText}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IeltsListening21;
