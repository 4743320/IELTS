import React, { useState } from 'react';
import IeltsListening1 from './IeltsListening1';
import ScoreCard from './ScoreCard';

// Placeholder components for other tests
const IeltsListening2 = () => <div>Listening Test 2 - Implementation Pending</div>;
const IeltsListening3 = () => <div>Listening Test 3 - Implementation Pending</div>;
const IeltsListening4 = () => <div>Listening Test 4 - Implementation Pending</div>;
const IeltsReading1 = () => <div>Reading Test 1 - Implementation Pending</div>;
const IeltsReading2 = () => <div>Reading Test 2 - Implementation Pending</div>;
const IeltsReading3 = () => <div>Reading Test 3 - Implementation Pending</div>;
const IeltsWriting1 = () => <div>Writing Test 1 - Implementation Pending</div>;
const IeltsWriting2 = () => <div>Writing Test 2 - Implementation Pending</div>;

const testList = [
  'listening1','listening2','listening3','listening4',
  'reading1','reading2','reading3',
  'writing1','writing2'
];

const IeltsTestHub = () => {
  const [currentTest, setCurrentTest] = useState(testList[0]);
  const [showScoreCard, setShowScoreCard] = useState(false);

  const [allAnswers, setAllAnswers] = useState({
    listening1: {},
    listening2: {},
    listening3: {},
    listening4: {},
    reading1: {},
    reading2: {},
    reading3: {},
    writing1: {},
    writing2: {},
  });

  const handleAnswerChange = (testKey, questionName, value) => {
    setAllAnswers(prev => ({
      ...prev,
      [testKey]: {
        ...prev[testKey],
        [questionName]: value
      }
    }));
  };

  const renderTest = () => {
    const testProps = {
      answers: allAnswers[currentTest] || {},
      onAnswerChange: (questionName, value) => 
        handleAnswerChange(currentTest, questionName, value)
    };

    switch(currentTest) {
      case 'listening1': return <IeltsListening1 {...testProps} />;
      case 'listening2': return <IeltsListening2 {...testProps} />;
      case 'listening3': return <IeltsListening3 {...testProps} />;
      case 'listening4': return <IeltsListening4 {...testProps} />;
      case 'reading1': return <IeltsReading1 {...testProps} />;
      case 'reading2': return <IeltsReading2 {...testProps} />;
      case 'reading3': return <IeltsReading3 {...testProps} />;
      case 'writing1': return <IeltsWriting1 {...testProps} />;
      case 'writing2': return <IeltsWriting2 {...testProps} />;
      default: return <p>Test not implemented yet</p>;
    }
  };

  if(showScoreCard) {
    return <ScoreCard allAnswers={allAnswers} onBack={() => setShowScoreCard(false)} />;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>IELTS Test Hub</h1>

      <div style={{ marginBottom: '20px' }}>
        {testList.map(test => (
          <button
            key={test}
            onClick={() => setCurrentTest(test)}
            style={{
              margin: '5px',
              padding: '8px 12px',
              background: currentTest === test ? '#4caf50' : '#e0e0e0',
              color: currentTest === test ? '#fff' : '#000',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {test.toUpperCase()}
          </button>
        ))}
      </div>

      <div>{renderTest()}</div>

      <div style={{ marginTop: '20px' }}>
        <button
          onClick={() => setShowScoreCard(true)}
          style={{
            padding: '10px 15px',
            cursor: 'pointer',
            background: '#2196f3',
            color: '#fff',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Finish Test
        </button>
      </div>
    </div>
  );
};

export default IeltsTestHub;