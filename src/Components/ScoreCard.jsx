import React from 'react';

const ScoreCard = ({ allAnswers, onBack }) => {
  // Function to count answered questions
  const getAnsweredCount = (answers) => {
    return Object.values(answers).filter(val => val.trim() !== '').length;
  };

  // Function to count total questions per test (customize per test)
  const getTotalQuestions = (testKey) => {
    if (testKey === 'listening1') return 10;
    return 0; // Add logic for other tests
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>IELTS Score Card</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {Object.entries(allAnswers).map(([test, answers]) => {
          const answeredCount = getAnsweredCount(answers);
          const totalQuestions = getTotalQuestions(test);
          
          return (
            <div 
              key={test} 
              style={{ 
                border: '1px solid #ddd', 
                borderRadius: '8px',
                padding: '15px',
                boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                backgroundColor: '#f9f9f9'
              }}
            >
              <h3 style={{ 
                marginTop: 0, 
                paddingBottom: '10px',
                borderBottom: '1px solid #eee',
                color: '#2c3e50'
              }}>
                {test.toUpperCase().replace(/(\d)/, ' Test $1')}
              </h3>
              
              <div style={{ margin: '10px 0', display: 'flex', justifyContent: 'space-between' }}>
                <span>Progress:</span>
                <span>{answeredCount}/{totalQuestions}</span>
              </div>
              
              {answeredCount > 0 ? (
                <div>
                  <h4 style={{ marginBottom: '10px' }}>Your Answers:</h4>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fill, minmax(40px, 1fr))', 
                    gap: '5px' 
                  }}>
                    {Object.entries(answers).map(([question, answer]) => (
                      answer.trim() !== '' && (
                        <div key={question} style={{ textAlign: 'center' }}>
                          <div style={{ 
                            background: '#e3f2fd', 
                            borderRadius: '4px', 
                            padding: '5px',
                            fontWeight: 'bold'
                          }}>
                            {question.toUpperCase()}
                          </div>
                          <div style={{ marginTop: '5px' }}>{answer}</div>
                        </div>
                      )
                    ))}
                  </div>
                </div>
              ) : (
                <p style={{ color: '#7f8c8d', fontStyle: 'italic' }}>
                  No answers submitted
                </p>
              )}
            </div>
          );
        })}
      </div>

      <button 
        onClick={onBack} 
        style={{ 
          padding: '10px 20px', 
          marginTop: '30px', 
          cursor: 'pointer',
          background: '#3498db',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          display: 'block',
          marginLeft: 'auto',
          marginRight: 'auto'
        }}
      >
        Back to Tests
      </button>
    </div>
  );
};

export default ScoreCard;