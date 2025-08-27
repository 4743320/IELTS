import React from "react";
import "./IeltsListening1.css";

const IeltsListening1 = ({ answers, onAnswerChange }) => {
  const handleChange = (e) => {
    onAnswerChange(e.target.name, e.target.value);
  };

  return (
    <div className="ielts-container">
      {/* Left column */}
      <div className="left-column">
        <h2>PART 1</h2>
        <audio controls>
          <source src="/audio/sample.mp3" type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
        <p style={{ marginTop: "20px" }}>Audioscript</p>
      </div>

      {/* Right column */}
      <div className="right-column">
        <h3>Questions 1-10</h3>
        <p>Complete the table below.</p>
        <p>
          Write <strong>ONE WORD AND/OR A NUMBER</strong> for each answer.
        </p>

        <table className="listening-table">
          <thead>
            <tr>
              <th>Name of restaurant</th>
              <th>Location</th>
              <th>Reason for recommendation</th>
              <th>Other comments</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>The Junction</td>
              <td>Greyson Street, near the station</td>
              <td>
                Good for people who are especially keen on{" "}
                <input
                  type="text"
                  className="blank"
                  name="q1"
                  placeholder="1"
                  value={answers.q1 || ""}
                  onChange={handleChange}
                />
              </td>
              <td>
                • Quite expensive <br />
                • The{" "}
                <input
                  type="text"
                  className="blank"
                  name="q2"
                  placeholder="2"
                  value={answers.q2 || ""}
                  onChange={handleChange}
                />{" "}
                is a good place for a drink
              </td>
            </tr>

            <tr>
              <td>Paloma</td>
              <td>In Bow Street next to the cinema</td>
              <td>
                <input
                  type="text"
                  className="blank"
                  name="q3"
                  placeholder="3"
                  value={answers.q3 || ""}
                  onChange={handleChange}
                />{" "}
                food, good for sharing
              </td>
              <td>
                • Staff are very friendly <br />
                • Need to pay £50 deposit <br />
                • A limited selection of{" "}
                <input
                  type="text"
                  className="blank"
                  name="q4"
                  placeholder="4"
                  value={answers.q4 || ""}
                  onChange={handleChange}
                />{" "}
                food on the menu
              </td>
            </tr>

            <tr>
              <td>
                The{" "}
                <input
                  type="text"
                  className="blank"
                  name="q5"
                  placeholder="5"
                  value={answers.q5 || ""}
                  onChange={handleChange}
                />
              </td>
              <td>
                At the top of a{" "}
                <input
                  type="text"
                  className="blank"
                  name="q6"
                  placeholder="6"
                  value={answers.q6 || ""}
                  onChange={handleChange}
                />
              </td>
              <td>
                • A famous chef <br />• All the{" "}
                <input
                  type="text"
                  className="blank"
                  name="q7"
                  placeholder="7"
                  value={answers.q7 || ""}
                  onChange={handleChange}
                />{" "}
                are very good <br />• Only uses{" "}
                <input
                  type="text"
                  className="blank"
                  name="q8"
                  placeholder="8"
                  value={answers.q8 || ""}
                  onChange={handleChange}
                />{" "}
                ingredients
              </td>
              <td>
                • Set lunch costs £{" "}
                <input
                  type="text"
                  className="blank"
                  name="q9"
                  placeholder="9"
                  value={answers.q9 || ""}
                  onChange={handleChange}
                />{" "}
                per person <br />• Portions probably of{" "}
                <input
                  type="text"
                  className="blank"
                  name="q10"
                  placeholder="10"
                  value={answers.q10 || ""}
                  onChange={handleChange}
                />{" "}
                size
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IeltsListening1;