
import React from 'react';
import './IeltsReading2.css';

// Dropdown component for A–G choices

const Dropdown = ({ id }) => {
  return (
    <select name={`question-${id}`} className="dropdown">
      <option value="">____________</option>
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
 
const Dropdown2 = ({ id }) => {
  return (
    <select name={`question-${id}`} className="dropdown">
      <option value="">____________</option>
      <option value="A">A</option>
      <option value="B">B</option>
      <option value="C">C</option>
      
    </select>
  );
};
 
const BlankInput = ({ id }) => {
  return (
    <input
      type="text"
      name={`question-${id}`}
      className="blank-input"
      /*placeholder="__________"*/
    />
  );
};



const IeltsReading2 = () => {
  return (
    <div className="ielts-container">
      <div className="left-column">
        <h2>Passage 2.</h2> <br/>
        <h3>You should spend about 20 minutes on <strong>Questions 1-13</strong>, which are based on Reading Passage 1 below.

Return of the elm: reintroducing the beloved tree to Britain
<br/>
Mark Rowe investigates attempts to reintroduce elms to Britain
</h3><br/>
        <p>
          A<br/>

Around 25 million elms, accounting for 90% of all elm trees in the UK, died during the 1960s and '70s of Dutch elm disease.In the aftermath, the elm, once so dominant in the British landscape, was largely forgotten.However, there's now hope the elm may be reintroduced to the countryside of central and southern England.Any reintroduction will start from a very low base."The impact of the disease is difficult to picture if you hadn't seen what was there before," says Matt Elliot of the Woodland Trust."You look at old photographs from the 1960s and it's only then that you realise the impact [elms had]...They were significant, large trees...then they were gone."

B<br/>

The disease is caused by a fungus that blocks the elms' vascular (water, nutrient and food transport) system, causing branches to wilt and die.A first epidemic, which occurred in the 1920s, gradually died down, but in the '70s a second epidemic was triggered by shipments of elm from Canada.The wood came in the form of logs destined for boat building and its intact bark was perfect for the elm bark beetles that spread the deadly fungus.This time, the beetles carried a much more virulent strain that destroyed the vast majority of British elms.

C<br/>

Today, elms still exist in the southern English countryside but mostly only in low hedgerows between fields."We have millions of small elms in hedgerows but they get targeted by the beetle as soon as they reach a certain size," says Karen Russell, co-author of the report 'Where we are with elm'.Once the trunk of the elm reaches 10-15 centimetres or so in diameter, it becomes a perfect size for beetles to lay eggs and for the fungus to take hold.Yet mature specimens have been identified, in counties such as Cambridgeshire, that are hundreds of years old, and have mysteriously escaped the epidemic.

The key, Russell says, is to identify and study those trees that have survived and work out why they stood tall when millions of others succumbed.Nevertheless, opportunities are limited as the number of these mature survivors is relatively small."What are the reasons for their survival?" asks Russell."Avoidance, tolerance, resistance?We don't know where the balance lies between the three.I don't see how it can be entirely down to luck."

D<br/>

For centuries, elm ran a close second to oak as the hardwood tree of choice in Britain and was in many instances the most prominent tree in the landscape.Not only was elm common in European forests, it became a key component of birch, ash and hazel woodlands.The use of elm is thought to go back to the Bronze Age, when it was widely used for tools.Elm was also the preferred material for shields and early swords.In the 18th century, it was planted more widely and its wood was used for items such as storage crates and flooring.It was also suitable for items that experienced high levels of impact and was used to build the keel of the 19th-century sailing ship Cutty Sark as well as mining equipment.

E<br/>

Given how ingrained elm is in British culture, it's unsurprising the tree has many advocates.Amongst them is Peter Bourne of the National Elm Collection in Brighton."I saw Dutch elm disease unfold as a small boy," he says."The elm seemed to be part of rural England, but I remember watching trees just lose their leaves and that really stayed with me."Today, the city of Brighton's elms total about 17,000.Local factors appear to have contributed to their survival.Strong winds from the sea make it difficult for the determined elm bark beetle to attack this coastal city's elm population.However, the situation is precarious."The beetles can just march in if we're not careful, as the threat is right on our doorstep," says Bourne.

F<br/>

Any prospect of the elm returning relies heavily on trees being either resistant to, or tolerant of, the disease.This means a widespread reintroduction would involve existing or new hybrid strains derived from resistant, generally non-native elm species.A new generation of seedlings have been bred and tested to see if they can withstand the fungus by cutting a small slit on the bark and injecting a tiny amount of the pathogen."The effects are very quick," says Russell."You return in four to six weeks and trees that are resistant show no symptoms, whereas those that are susceptible show leaf loss and may even have died completely."

G<br/>

All of this raises questions of social acceptance, acknowledges Russell."If we're putting elm back into the landscape, a small element of it is not native - are we bothered about that?"For her, the environmental case for reintroducing elm is strong."They will host wildlife, which is a good thing."Others are more wary."On the face of it, it seems like a good idea," says Elliot.The problem, he suggests, is that, "You're replacing a native species with a horticultural analogue*.You're effectively cloning."There's also the risk of introducing new diseases.Rather than plant new elms, the Woodland Trust emphasises providing space to those elms that have survived independently."Sometimes the best thing you can do is just give nature time to recover... over time, you might get resistance," says Elliot.

* horticultural analogue: a cultivated plant species that is genetically similar to an existing species

        </p>
      </div>

      <div className="right-column">
        <h2><strong>Questions 14–18</strong></h2><br />

        <div className = "tf">
          <p>
            Reading Passage 2 has seven sections, A–G.<br />
            Which section contains the following information?<br />
            Choose the correct letter, A–G, in boxes 14–18 on your answer sheet.<br />
            <strong>NB</strong> You may use any letter more than once.
          </p>
        </div>

        <div className="question-block">
          <p>14. Reference to the research problems that arise from there being only a few surviving large elms <Dropdown id={14} /></p>
          <p>15. Details of a difference of opinion about the value of reintroducing elms to Britain <Dropdown id={15} /></p>
          <p>16. Reference to how Dutch elm disease was brought into Britain.16 <Dropdown  id={16} /></p>
          <p>17. A description of the conditions that have enabled a location in Britain to escape Dutch elm disease <Dropdown id={17} /></p>
          <p>18. Reference to the stage at which young elms become vulnerable to Dutch elm disease <Dropdown id={18} /></p>
        </div>
        <h3><strong>Questions 19–23</strong></h3>
<div>  <div className="mf"> 
            <p>
            Look at the following statements (Questions 19-23) and the list of people below.
<br />
            Match each statement with the correct person, A-C.
<br />
        Choose the correct letter, A-C, in boxes 19-23 on your answer sheet.
<br />
            <strong>NB</strong> You may use any letter more than once.
          </p>
          </div>
</div>
        <div className="center-container">
  <div className="question-block1">
    <h4>List of People</h4>
    <p><strong>A.</strong> Matt Eliot</p>
    <p><strong>B.</strong> Karen Russell</p>
    <p><strong>C.</strong> Peter Bourne</p>
  </div>
</div>
        <div className="question-block">
  <p>19. Believes that natural recovery of elm trees is preferable to scientific intervention <Dropdown2 id={19} /></p>
  <p>20. Discusses the significance of elms in ancient and more recent history <Dropdown2 id={20} /></p>
  <p>21. Recounts memories of seeing the consequences of Dutch elm disease <Dropdown2 id={21} /></p>
  <p>22. Refers to scientific tests used to determine disease resistance <Dropdown2 id={22} /></p>
  <p>23. Believes there are limited opportunities to carry out research <Dropdown2 id={23} /></p>
</div>
        <h3><strong>Questions 24–26</strong></h3>
<div>  <div className="mf"> 
            <p>
        Complete the summary below.
<br />
Choose <strong>ONE WORD ONLY</strong>  from the passage for each answer.
<br />
Write your answers in boxes 24-26 on your answer sheet.
<br />
          </p>
          </div>
</div>
<div className>
    <div className="question-block2">
        <div ><p>
    24. For hundreds of years, the only tree that was more popular in Britain than elm was 
    <BlankInput id={24} />.
  </p>
  <p>
    25. Starting in the Bronze Age, many tools were made from elm and people also used it to make weapons. In the 18th century, it was grown to provide wood for boxes and 
    <BlankInput id={25} />.
  </p>
  <p>
    26. Due to its strength, elm was often used for mining equipment and the Cutty Sark's 
    <BlankInput id={26} /> was also constructed from elm.
  </p></div>
  
</div>
</div>




      </div>
    </div>
  );
};

export default IeltsReading2;






        {/* Questions 1–6 */}
        
{/* {questions1to6.map((q) => (
          <div className="question-block" key={q.id}>
            <p><strong>{q.id}:</strong> {q.text}</p>
            <div className="radio-group">
              <label>
                <input type="radio" name={`q${q.id}`} value="True" /> TRUE
              </label>
              <label>
                <input type="radio" name={`q${q.id}`} value="False" /> FALSE
              </label>
              <label>
                <input type="radio" name={`q${q.id}`} value="Not Given" /> NOT GIVEN
              </label>
            </div>
          </div>
        ))} */}
        {/*  <p>7. Kakapo diet consists of fern fronds, various parts of a tree and 8. <input className="inline-blank" type="text" />.</p>
          <p>9. Kakapo nests are created in <input className="inline-blank" type="text" /> where eggs are laid.</p>
          <p>10. After arrival of Polynesian settlers, the kakapo were used to make <input className="inline-blank" type="text" />.</p>
          <p>11. European colonisers introduced <input className="inline-blank" type="text" /> that ate the kakapo's food sources.</p>
          <p>12. A sighting of a female kakapo on Rakiura Island was reported in <input className="inline-blank" type="text" />.</p>
          <p>13. The Recovery Plan included an increase in <input className="inline-blank" type="text" />.</p>
          <p>14. The plan aims to maintain the involvement of <input className="inline-blank" type="text" /> in protection efforts.</p>
         */}

         {/* <h2>Passage 1.</h2> <br/>
        <h3>You should spend about 20 minutes on <strong>Questions 1-13</strong>, which are based on Reading Passage 1 below.

Return of the elm: reintroducing the beloved tree to Britain
<br/>
Mark Rowe investigates attempts to reintroduce elms to Britain
</h3><br/> */}

    
        
                 {/*  <p>
          A<br/>

Around 25 million elms, accounting for 90% of all elm trees in the UK, died during the 1960s and '70s of Dutch elm disease.In the aftermath, the elm, once so dominant in the British landscape, was largely forgotten.However, there's now hope the elm may be reintroduced to the countryside of central and southern England.Any reintroduction will start from a very low base."The impact of the disease is difficult to picture if you hadn't seen what was there before," says Matt Elliot of the Woodland Trust."You look at old photographs from the 1960s and it's only then that you realise the impact [elms had]...They were significant, large trees...then they were gone."

B<br/>

The disease is caused by a fungus that blocks the elms' vascular (water, nutrient and food transport) system, causing branches to wilt and die.A first epidemic, which occurred in the 1920s, gradually died down, but in the '70s a second epidemic was triggered by shipments of elm from Canada.The wood came in the form of logs destined for boat building and its intact bark was perfect for the elm bark beetles that spread the deadly fungus.This time, the beetles carried a much more virulent strain that destroyed the vast majority of British elms.

C<br/>

Today, elms still exist in the southern English countryside but mostly only in low hedgerows between fields."We have millions of small elms in hedgerows but they get targeted by the beetle as soon as they reach a certain size," says Karen Russell, co-author of the report 'Where we are with elm'.Once the trunk of the elm reaches 10-15 centimetres or so in diameter, it becomes a perfect size for beetles to lay eggs and for the fungus to take hold.Yet mature specimens have been identified, in counties such as Cambridgeshire, that are hundreds of years old, and have mysteriously escaped the epidemic.

The key, Russell says, is to identify and study those trees that have survived and work out why they stood tall when millions of others succumbed.Nevertheless, opportunities are limited as the number of these mature survivors is relatively small."What are the reasons for their survival?" asks Russell."Avoidance, tolerance, resistance?We don't know where the balance lies between the three.I don't see how it can be entirely down to luck."

D<br/>

For centuries, elm ran a close second to oak as the hardwood tree of choice in Britain and was in many instances the most prominent tree in the landscape.Not only was elm common in European forests, it became a key component of birch, ash and hazel woodlands.The use of elm is thought to go back to the Bronze Age, when it was widely used for tools.Elm was also the preferred material for shields and early swords.In the 18th century, it was planted more widely and its wood was used for items such as storage crates and flooring.It was also suitable for items that experienced high levels of impact and was used to build the keel of the 19th-century sailing ship Cutty Sark as well as mining equipment.

E<br/>

Given how ingrained elm is in British culture, it's unsurprising the tree has many advocates.Amongst them is Peter Bourne of the National Elm Collection in Brighton."I saw Dutch elm disease unfold as a small boy," he says."The elm seemed to be part of rural England, but I remember watching trees just lose their leaves and that really stayed with me."Today, the city of Brighton's elms total about 17,000.Local factors appear to have contributed to their survival.Strong winds from the sea make it difficult for the determined elm bark beetle to attack this coastal city's elm population.However, the situation is precarious."The beetles can just march in if we're not careful, as the threat is right on our doorstep," says Bourne.

F<br/>

Any prospect of the elm returning relies heavily on trees being either resistant to, or tolerant of, the disease.This means a widespread reintroduction would involve existing or new hybrid strains derived from resistant, generally non-native elm species.A new generation of seedlings have been bred and tested to see if they can withstand the fungus by cutting a small slit on the bark and injecting a tiny amount of the pathogen."The effects are very quick," says Russell."You return in four to six weeks and trees that are resistant show no symptoms, whereas those that are susceptible show leaf loss and may even have died completely."

G<br/>

All of this raises questions of social acceptance, acknowledges Russell."If we're putting elm back into the landscape, a small element of it is not native - are we bothered about that?"For her, the environmental case for reintroducing elm is strong."They will host wildlife, which is a good thing."Others are more wary."On the face of it, it seems like a good idea," says Elliot.The problem, he suggests, is that, "You're replacing a native species with a horticultural analogue*.You're effectively cloning."There's also the risk of introducing new diseases.Rather than plant new elms, the Woodland Trust emphasises providing space to those elms that have survived independently."Sometimes the best thing you can do is just give nature time to recover... over time, you might get resistance," says Elliot.

* horticultural analogue: a cultivated plant species that is genetically similar to an existing species

        </p>*/}