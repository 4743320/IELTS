import React, { useState } from "react";
import "./IeltsListening3.css";

const IeltsListening3 = () => {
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

  // Questions 21–26 (multi-select)
  const multiSelectQuestions = [
    {
      id: "21-22",
      text: "Which TWO things do the students both believe are responsible for the increase in loneliness?",
      options: {
        A: "Social media",
        B: "Smaller nuclear families",
        C: "Urban design",
        D: "Longer lifespans",
        E: "A mobile workforce"
      }
    },
    {
      id: "23-24",
      text: "Which TWO health risks associated with loneliness do the students agree are based on solid evidence?",
      options: {
        A: "A weakened immune system",
        B: "Dementia",
        C: "Cancer",
        D: "Obesity",
        E: "Cardiovascular disease"
      }
    },
    {
      id: "25-26",
      text: "Which TWO opinions do both the students express about the evolutionary theory of loneliness?",
      options: {
        A: "It has little practical relevance",
        B: "It needs further investigation",
        C: "It is misleading",
        D: "It should be more widely accepted",
        E: "It is difficult to understand"
      }
    }
  ];

  // Questions 27–30 (single choice)
  const singleSelectQuestions = [
    {
      id: 27,
      text: "When comparing loneliness to depression, the students",
      options: {
        A: "doubt that there will ever be a medical cure for loneliness",
        B: "claim that the link between loneliness and mental health is overstated",
        C: "express frustration that loneliness is not taken more seriously"
      }
    },
    {
      id: 28,
      text: "Why do the students decide to start their presentation with an example from their own experience?",
      options: {
        A: "To explain how difficult loneliness can be",
        B: "To highlight a situation that most students will recognise",
        C: "To emphasise that feeling lonely is more common for men than women"
      }
    },
    {
      id: 29,
      text: "The students agree that talking to strangers is a good strategy for dealing with loneliness because",
      options: {
        A: "It creates a sense of belonging",
        B: "It builds self-confidence",
        C: "It helps to make people feel more positive"
      }
    },
    {
      id: 30,
      text: "The students find it difficult to understand why solitude is considered to be",
      options: {
        A: "Similar to loneliness",
        B: "Necessary for mental health",
        C: "An unhealthy experience"
      }
    }
  ];

  return (
    <div className="ielts-container">
      {/* Left column */}
      <div className="left-column">
        <h2>PART 3</h2>
        <audio controls>
          <source src="/audio/loneliness.mp3" type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
        <p style={{ marginTop: "20px" }}>Audioscript</p>
      </div>

      {/* Right column */}
      <div className="right-column">
        <h3>Questions 21–26</h3>
        {multiSelectQuestions.map((q, index) => (
          <div key={q.id} className="question-block">
            <p>
              <strong>Questions {q.id}</strong> <br />
              {q.text}
            </p>
            {Object.entries(q.options).map(([letter, text]) => (
              <label key={letter}>
                <input
                  type="checkbox"
                  name={`q${q.id}`}
                  value={letter}
                  onChange={handleChange}
                />{" "}
                {letter}. {text}
              </label>
            ))}
          </div>
        ))}

        <h3>Questions 27–30</h3>
        {singleSelectQuestions.map((q) => (
          <div key={q.id} className="question-block">
            <p>
              <strong>{q.id}.</strong> {q.text}
            </p>
            {Object.entries(q.options).map(([letter, text]) => (
              <label key={letter}>
                <input
                  type="radio"
                  name={`q${q.id}`}
                  value={letter}
                  onChange={handleChange}
                />{" "}
                {letter}. {text}
              </label>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default IeltsListening3;
