import React from 'react';
import './IeltsReading1.css';

const questions1to6 = [
  {
    id: 1,
    text: "The kakapo can live for over 100 years.",
  },
  {
    id: 2,
    text: "Male kakapos take part in caring for the chicks.",
  },
  {
    id: 3,
    text: "European colonisers helped increase the kakapo population.",
  },
  {
    id: 4,
    text: "Resolution Island remained predator-free.",
  },
  {
    id: 5,
    text: "The Recovery Plan was launched in 2000.",
  },
  {
    id: 6,
    text: "Possums were a threat to the kakapo population.",
  },
];

const IeltsReading1 = () => {
  return (
    <div className="ielts-container">
      <div className="left-column">
        <h2>Passage 1.</h2> <br/>
        <h3>You should spend about 20 minutes on <strong>Questions 1-13</strong>, which are based on Reading Passage 1 below.

The kākāpō<br/>
The kākāpō is a nocturnal, flightless parrot that is critically endangered and one of New Zealand's unique treasures
</h3><br/>
        
          <p>
          The kākāpō is a nocturnal, flightless parrot that is critically endangered and one of New Zealand's unique treasures. The kākāpō, also known as the owl parrot, is a large, forest-dwelling bird, with a pale owl-like face. Up to 64 cm in length, it has predominantly yellow-green feathers, forward-facing eyes, a large grey beak, large blue feet, and relatively short wings and tail. It is the world's only flightless parrot, and is also possibly one of the world's longest-living birds, with a reported lifespan of up to 100 years.
        </p>
        <p>
          Kākāpō are solitary birds and tend to occupy the same home range for many years. They forage on the ground and climb high into trees. They often leap from trees and flap their wings, but at best manage a controlled descent to the ground. They are entirely vegetarian, with their diet including the leaves, roots and bark of trees as well as bulbs, and fern fronds.
        </p>
        <p>
          Kākāpō breed in summer and autumn, but only in years when food is plentiful. Males play no part in incubation or chick-rearing – females alone incubate eggs and feed the chicks. The 1-4 eggs are laid in soil, which is repeatedly turned over before and during incubation. The female kākāpō has to spend long periods away from the nest searching for food, which leaves the unattended eggs and chicks particularly vulnerable to predators.
        </p>
        <p>
          Before humans arrived, kākāpō were common throughout New Zealand's forests. However, this all changed with the arrival of the first Polynesian settlers about 700 years ago. For the early settlers, the flightless kākāpō was easy prey. They ate its meat and used its feathers to make soft cloaks. With them came the Polynesian dog and rat, which also preyed on kākāpō. By the time European colonisers arrived in the early 1800s, kākāpō had become confined to the central North Island and forested parts of the South Island.
        </p>
        <p>
          The fall in kākāpō numbers was accelerated by European colonisation. A great deal of habitat was lost through forest clearance, and introduced species such as deer depleted the remaining forests of food. Other predators such as cats, stoats and two more species of rat were also introduced. The kākāpō were in serious trouble.
        </p>
        <p>
          In 1894, the New Zealand government launched its first attempt to save the kākāpō. Conservationist Richard Henry led an effort to relocate several hundred of the birds to predator-free Resolution Island in Fiordland. Unfortunately, the island didn't remain predator free – stoats arrived within six years, eventually destroying the kākāpō population. By the mid-1900s, the kākāpō was practically a lost species. Only a few clung to life in the most isolated parts of New Zealand.
        </p>
        <p>
          From 1949 to 1973, the newly formed New Zealand Wildlife Service made over 60 expeditions to find kākāpō, focusing mainly on Fiordland. Six were caught, but there were no females amongst them and all but one died within a few months of captivity. In 1974, a new initiative was launched, and by 1977, 18 more kākāpō were found in Fiordland. However, there were still no females. In 1977, a large population of males was spotted in Rakiura – a large island free from stoats, ferrets and weasels. There were about 200 individuals, and in 1980 it was confirmed females were also present. These birds have been the foundation of all subsequent work in managing the species.
        </p>
        <p>
          Unfortunately, predation by feral cats on Rakiura Island led to a rapid decline in kākāpō numbers. As a result, during 1980–97, the surviving population was evacuated to three island sanctuaries: Codfish Island, Maud Island and Little Barrier Island. However, breeding success was hard to achieve. Rats were found to be a major predator of kākāpō chicks and an insufficient number of chicks survived to offset adult mortality. By 1995, although at least 12 chicks had been produced on the islands, only three had survived. The kākāpō population had dropped to 51 birds.
        </p>
        <p>
          In 1996, a new Recovery Plan was launched, together with a specialist advisory group called the Kākāpō Scientific and Technical Advisory Committee and a higher amount of funding. Renewed steps were taken to control predators on the three islands. Cats were eradicated from Little Barrier Island in 1980, and possums were eradicated from Codfish Island by 1986. However, the population did not start to increase until rats were removed from all three islands, and the birds were more intensively managed.
        </p>
        <p>
          After the first five years of the Recovery Plan, the population was on target. By 2000, five new females had been produced, and the total population had grown to 62 birds. For the first time, there was cautious optimism for the future of kākāpō and by June 2020, a total of 210 birds was recorded.
        </p>
        <p>
          Today, kākāpō management continues to be guided by the kākāpō Recovery Plan. Its key goals are: minimise the loss of genetic diversity in the kākāpō population, restore or maintain sufficient habitat to accommodate the expected increase in the kākāpō population, and ensure stakeholders continue to be fully engaged in the preservation of the species.

        </p>
        {/* Truncated for brevity — keep the rest of your passage here as-is */}
      </div>

      <div className="right-column">
        <h2><strong>Questions 1-6</strong></h2><br />
        <p>
          Do the following statements agree with the information given in Reading Passage 1?<br />
          In boxes 1-6 on your answer sheet, choose:
        </p>
        <div className="tf">
          <h3>TRUE: if the statement agrees with the information</h3>
          <h3>FALSE: if the statement contradicts the information</h3>
          <h3>NOT GIVEN: <i>if there is no information on this</i></h3>
        </div><br />

        {/* Questions 1–6 */}
        {questions1to6.map((q) => (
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
        ))}

        {/* Questions 7–13: Fill in the blanks */}
        <div className="question-block">
          <p>7. Kakapo diet consists of fern fronds, various parts of a tree and 8. <input className="inline-blank" type="text" />.</p>
          <p>9. Kakapo nests are created in <input className="inline-blank" type="text" /> where eggs are laid.</p>
          <p>10. After arrival of Polynesian settlers, the kakapo were used to make <input className="inline-blank" type="text" />.</p>
          <p>11. European colonisers introduced <input className="inline-blank" type="text" /> that ate the kakapo's food sources.</p>
          <p>12. A sighting of a female kakapo on Rakiura Island was reported in <input className="inline-blank" type="text" />.</p>
          <p>13. The Recovery Plan included an increase in <input className="inline-blank" type="text" />.</p>
          <p>14. The plan aims to maintain the involvement of <input className="inline-blank" type="text" /> in protection efforts.</p>
        </div>
      </div>
    </div>
  );
};

export default IeltsReading1;

