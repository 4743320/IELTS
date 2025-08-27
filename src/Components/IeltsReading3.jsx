import React, { useState } from 'react';
import './IeltsReading3.css';
const Dropdown = ({ id }) => {
  return (
    <select name={`question-${id}`} className="dropdown">
      <option value=""></option>
      <option value="A">A</option>
      <option value="B">B</option>
      <option value="C">C</option>
      <option value="D">D</option>
      <option value="E">E</option>
      <option value="F">F</option>
      <option value="G">G</option>
    </select>
  );
};

const questions = [
  {
    number: 27,
    text: 'In the first paragraph, the writer introduces the topic of the text by',
    options: [
      'defining some commonly used terms.',
      'questioning a widely held assumption.',
      'mentioning a challenge faced by everyone.',
      'specifying a situation which makes us most anxious.',
    ],
  },
  {
    number: 28,
    text: 'What point does the writer make about firefighters in the second paragraph?',
    options: [
      'The regular changes of stress levels in their working lives make them ideal study subjects.',
      'The strategies they use to handle stress are of particular interest to researchers.',
      'The stressful nature of their job is typical of many public service professions.',
      'Their personalities make them especially well-suited to working under stress.',
    ],
  },
  {
    number: 29,
    text: 'What is the writer doing in the fourth paragraph?',
    options: [
      'explaining their findings',
      'justifying their approach',
      'setting out their objectives',
      'describing their methodology',
    ],
  },
  {
    number: 30,
    text: 'In the seventh paragraph, the writer describes a mechanism in the brain which',
    options: [
      'enables people to respond more quickly to stressful situations.',
      'results in increased ability to control our levels of anxiety.',
      'produces heightened sensitivity to indications of external threats.',
      'is activated when there is a need to communicate a sense of danger.',
    ],
  },
];
const questions36to40 = [
  { id: 36, text: "The tone of the content we post on social media tends to reflect the nature of the posts in our feeds." },
  { id: 37, text: "Phones have a greater impact on our stress levels than other electronic media devices." },
  { id: 38, text: "The more we read about a stressful public event on social media, the less able we are to take the information in." },
  { id: 39, text: "Stress created by social media posts can lead us to take unnecessary precautions." },
  { id: 40, text: "Our tendency to be affected by other people's moods can be used in a positive way." },
];

const IeltsReading3 = () => {
  const [answers, setAnswers] = useState({});

  const handleChange = (qNum, selectedOption) => {
    setAnswers(prev => ({ ...prev, [qNum]: selectedOption }));
  };

  return (
    <div className="ielts-container">
      <div className="left-column">
        <h2>Passage 3</h2>
        <br />
        <h3>You should spend about 20 minutes on Questions 27-30, which are based on Reading Passage 3 below.</h3>
        <br />
        <p>
          Some of the most important decisions of our lives occur while we're feeling stressed and anxious.
          From medical decisions to financial and professional ones, we are all sometimes required to weigh up information under stressful conditions.
          But do we become better or worse at processing and using information under such circumstances?

          My colleague and I, both neuroscientists, wanted to investigate how the mind operates under stress, so we visited some local fire stations.
          Firefighters' workdays vary quite a bit.
          Some are pretty relaxed; they'll spend their time washing the truck, cleaning equipment, cooking meals and reading.
          Other days can be hectic, with numerous life-threatening incidents to attend to; they'll enter burning homes to rescue trapped residents, and assist with medical emergencies.
          These ups and downs presented the perfect setting for an experiment on how people's ability to use information changes when they feel under pressure.

          We found that perceived threat acted as a trigger for a stress reaction that made the task of processing information easier for the firefighters - but only as long as it conveyed bad news.

          This is how we arrived at these results.
          We asked the firefighters to estimate their likelihood of experiencing 40 different adverse events in their life, such as being involved in an accident or becoming a victim of card fraud.
          We then gave them either good news (that their likelihood of experiencing these events was lower than they'd thought) or bad news (that it was higher) and asked them to provide new estimates.

          People are normally quite optimistic - they will ignore bad news and embrace the good.
          This is what happened when the firefighters were relaxed; but when they were under stress, a different pattern emerged.
          Under these conditions, they became hyper-vigilant to bad news, even when it had nothing to do with their job (such as learning that the likelihood of card fraud was higher than they'd thought), and altered their beliefs in response.
          In contrast, stress didn't change how they responded to good news (such as learning that the likelihood of card fraud was lower than they'd thought).

          Back in our lab, we observed the same pattern in students who were told they had to give a surprise public speech, which would be judged by a panel, recorded and posted online.
          Sure enough, their cortisol levels spiked, their heart rates went up and they suddenly became better at processing unrelated, yet alarming, information about rates of disease and violence.

          When we experience stressful events, a physiological change is triggered that causes us to take in warnings and focus on what might go wrong.
          Brain imaging reveals that this 'switch' is related to a sudden boost in a neural signal important for learning, specifically in response to unexpected warning signs, such as faces expressing fear.

          Such neural engineering could have helped prehistoric humans to survive.
          When our ancestors found themselves surrounded by hungry animals, they would have benefited from an increased ability to learn about hazards.
          In a safe environment, however, it would have been wasteful to be on high alert constantly.
          So, a neural switch that automatically increases or decreases our ability to process warnings in response to changes in our environment could have been useful.
          In fact, people with clinical depression and anxiety seem unable to switch away from a state in which they absorb all the negative messages around them.

          It is also important to realise that stress travels rapidly from one person to the next.
          If a co-worker is stressed, we are more likely to tense up and feel stressed ourselves.
          We don't even need to be in the same room with someone for their emotions to influence our behaviour.
          Studies show that if we observe positive feeds on social media, such as images of a pink sunset, we are more likely to post uplifting messages ourselves.
          If we observe negative posts, such as complaints about a long queue at the coffee shop, we will in turn create more negative posts.

          In some ways, many of us now live as if we are in danger, constantly ready to tackle demanding emails and text messages, and respond to news alerts and comments on social media.
          Repeatedly checking your phone, according to a survey conducted by the American Psychological Association, is related to stress.
          In other words, a pre-programmed physiological reaction, which evolution has equipped us with to help us avoid famished predators, is now being triggered by an online post.
          Social media posting, according to one study, raises your pulse, makes you sweat, and enlarges your pupils more than most daily activities.

          The fact that stress increases the likelihood that we will focus more on alarming messages, together with the fact that it spreads extremely rapidly, can create collective fear that is not always justified.
          After a stressful public event, such as a natural disaster or major financial crash, there is often a wave of alarming information in traditional and social media, which individuals become very aware of.
          But that has the effect of exaggerating existing danger.
          And so, a reliable pattern emerges - stress is triggered, spreading from one person to the next, which temporarily enhances the likelihood that people will take in negative reports, which increases stress further.
          As a result, trips are cancelled, even if the disaster took place across the globe; stocks are sold, even when holding on is the best thing to do.

          The good news, however, is that positive emotions, such as hope, are contagious too, and are powerful in inducing people to act to find solutions.
          Being aware of the close relationship between people's emotional state and how they process information can help us frame our messages more effectively and become conscientious agents of change.
        </p>
      </div>

      <div className="right-column">
        <h3><strong>Questions 27–30</strong></h3>
        <p>Choose the correct letter <strong>A, B, C, or D</strong>.</p>

        <div className="question-block">
          {questions.map((q) => (
            <div key={q.number} className="mcq-block">
              <p className="mcq-question"><strong>{q.number}.</strong> {q.text}</p>
              {q.options.map((option, index) => (
                <label
                  key={index}
                  className={`mcq-option ${answers[q.number] === option ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name={`question-${q.number}`}
                    value={option}
                    checked={answers[q.number] === option}
                    onChange={() => handleChange(q.number, option)}
                  />
                  {option}
                </label>
              ))}
            </div>
          ))}
          
             </div >
             
             <div className='meow'>
              <h3><strong>Questions 30–35</strong></h3><br/>
        <p>Complete each sentence with the correct ending, <strong>A-G,</strong> below.

Choose the correct letter, A-G, in boxes 31-35 on your answer sheet.

</p> 
        </div>
<div className="center-container">
  <div className="question-block1">
    <h4>List of People</h4>
    <p><strong>A.</strong> made them feel optimistic.</p>
    <p><strong>B.</strong> took relatively little notice of bad news.</p>
    <p><strong>C.</strong> responded to negative and positive information in the same way.</p>
    <p><strong>D.</strong> were feeling under stress.</p>      
    <p><strong>E.</strong> put them in a stressful situation.</p>
    <p><strong>F.</strong> behaved in a similar manner, regardless of the circumstances.</p>      
          
  </div>
  </div>         
<div className="dropdown-block">
  <p>
    31. At times when they were relaxed, the firefighters usually <Dropdown id="31" />
  </p>
  <p>
    32. The researchers noted that when the firefighters were stressed, they <Dropdown id="32" />
  </p>
  <p>
    33. When the firefighters were told good news, they always <Dropdown id="33" />
  </p>
  <p>
    34. The students' cortisol levels and heart rates were affected when the researchers <Dropdown id="34" />
  </p>
  <p>
    35. In both experiments, negative information was processed better when the subjects <Dropdown id="35" />
  </p>
</div>
 <h2><strong>Questions 1-6</strong></h2><br />
        <p>
          Do the following statements agree with the information given in Reading Passage 3?<br />
          In boxes 36-40 on your answer sheet, choose:
        </p>
        <div className="tf">
          <h3>TRUE: if the statement agrees with the information</h3>
          <h3>FALSE: if the statement contradicts the information</h3>
          <h3>NOT GIVEN: <i>if there is no information on this</i></h3>
        </div><br />
  <div className="ielts-section">
      {questions36to40.map((q) => (
        <div className="question-block" key={q.id}>
          <p><strong>{q.id}.</strong> {q.text}</p>
          <div className="radio-group">
            <label>
              <input type="radio" name={`q${q.id}`} value="YES" /> YES
            </label>
            <label>
              <input type="radio" name={`q${q.id}`} value="NO" /> NO
            </label>
            <label>
              <input type="radio" name={`q${q.id}`} value="NOT GIVEN" /> NOT GIVEN
            </label>
          </div>
        </div>
      ))}
    </div>   
<div>
        </div>
      </div>
    </div>
    
  );
};

export default IeltsReading3;
