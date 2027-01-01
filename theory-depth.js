(function(){
"use strict";
const lessons = window.ChemAtlasLessons || [];
const conceptBank = window.ChemAtlasTopicConcepts || {};
const refs = {
  openstax:{label:"OpenStax Chemistry 2e — open general chemistry textbook",url:"https://openstax.org/books/chemistry-2e/pages/preface",focus:"Core concepts, worked examples and end-of-section problems."},
  ncert:{label:"NCERT Chemistry Classes XI–XII syllabus",url:"https://ncert.nic.in/pdf/syllabus/desm_s_Chemistry.pdf",focus:"Indian higher-secondary topic coverage and learning outcomes."},
  iupac:{label:"IUPAC Gold Book — Compendium of Chemical Terminology",url:"https://goldbook.iupac.org/",focus:"Precise terminology and internationally standardised definitions."},
  nist:{label:"NIST Chemistry WebBook",url:"https://webbook.nist.gov/",focus:"Measured thermochemical, spectroscopic and related reference data."},
  organic:{label:"Chemistry LibreTexts — Organic Chemistry",url:"https://chem.libretexts.org/Bookshelves/Organic_Chemistry",focus:"Open explanations of organic structure, mechanisms, spectroscopy and biomolecules."},
  analytical:{label:"Analytical Chemistry 2.1 — David Harvey / Chemistry LibreTexts",url:"https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Analytical_Chemistry_2.1_by_David_Harvey",focus:"Sampling, calibration, uncertainty, separation and instrumental analysis."},
  green:{label:"American Chemical Society — 12 Principles of Green Chemistry",url:"https://www.acs.org/green-chemistry-sustainability/principles/12-principles-of-green-chemistry.html",focus:"Waste prevention, safer design, catalysis, energy and feedstock choices."}
};
function sourceSet(topic){
  const t=topic.toLowerCase();
  const result=[refs.iupac];
  if(/atomic|bond|states of matter|thermodynamic|equilibrium|redox|electrochem|kinetic|solution|inorganic|coordination|nuclear/.test(t)){
    result.push(refs.openstax,refs.ncert);
  } else if(/organic|hydrocarbon|stereochem|carbonyl|heterocyclic|boron|silicon|sulfur|phosphorus|pericyclic|radical|organocatal|asymmetric|cross-coupling|carbohydrate|peptide|lipid|nucleic|natural product|functional group/.test(t)){
    result.push(refs.organic,refs.openstax);
  } else if(/analytical|chromat|spectro|forensic|crystal|surface analytical|chemometric|thermal analysis/.test(t)){
    result.push(refs.analytical,refs.nist);
  } else if(/green|environment|industrial|process engineering|polymer|material|surface|photochem|catalysis|battery|energy storage|fuel cell|hydrogen|solar|corrosion|nanochem|geochem|atmospheric|astrochem|marine|metallurgy|hydrometallurgy|mineral|isotope|radiochem|nuclear material/.test(t)){
    result.push(refs.openstax,refs.nist);
  } else {
    result.push(refs.openstax,refs.nist);
  }
  if(/green chemistry/.test(t)) result.unshift(refs.green);
  return result.slice(0,3);
}
function sectionFromCard(card,index){
  const [name,definition,mechanism,application,evidence,limitation]=card;
  const prompts=[
    "Concept distinction: "+name+" means "+definition+" Explain which feature distinguishes it from a neighbouring concept, then connect that feature to the mechanism.",
    "Mechanism prediction: "+mechanism+" Predict one observable consequence and identify a condition that should be held constant for a fair comparison.",
    "Application analysis: "+application+" Identify the role of "+name+", then explain what could change if the underlying mechanism were weakened or absent.",
    "Evidence design: "+evidence+" Name a suitable control or reference comparison and explain why this measurement is informative.",
    "Limits and alternatives: "+limitation+" State a cautious conclusion and identify an alternative explanation that should be ruled out."
  ];
  const patterns=[
    "Term → defining feature → contrast with a related term → mechanism.",
    "Starting conditions → mechanism → predicted change → measurement.",
    "Problem → relevant concept → role of the mechanism → practical consequence.",
    "Claim → observable prediction → suitable control → evidence-based conclusion.",
    "Observed result → known limitation → alternative explanation → qualified conclusion."
  ];
  return {
    title:(index+1)+". "+name,
    body:[definition,"Mechanism and cause: "+mechanism,"Where the concept is useful: "+application,"Evidence chemists can look for: "+evidence,"Scope and limitation: "+limitation].join("\n\n"),
    points:["Definition: "+definition,"Mechanism: "+mechanism,"Application: "+application,"Evidence: "+evidence,"Limitation: "+limitation],
    reasoning:patterns[index%patterns.length],
    example:prompts[index%prompts.length]
  };
}
function lessonFromCards(topic,cards){
  const sections=cards.map(sectionFromCard);
  const first=cards[0],last=cards[cards.length-1];
  const names=cards.map(c=>c[0]);
  const options=names.slice(0,4);
  const checkConcept=cards[2]||cards[0];
  const checkOptions=[checkConcept[0],cards[0][0],cards[1][0],cards[3][0]];
  const uniqueOptions=[...new Set(checkOptions)];
  while(uniqueOptions.length<4) uniqueOptions.push(cards[uniqueOptions.length][0]);
  return {
    topic,
    intro:topic+" is best learned as a connected set of ideas rather than a list of definitions. This lesson moves from the meaning of five important concepts to the mechanism behind each one, the kinds of problems it helps solve, the evidence chemists look for, and the limits that prevent overclaiming. Use the sections in order: each concept builds a foundation for interpreting the next.",
    objectives:[
      "Define and distinguish "+names.slice(0,3).join(", ")+".",
      "Explain the chemical or physical mechanism behind the main ideas.",
      "Connect theory to a realistic laboratory, industrial or research application.",
      "Identify which observations or measurements support a proposed explanation.",
      "Evaluate assumptions, limitations and alternative interpretations."
    ],
    sections,
    formulas:[],
    worked:{
      prompt:"Worked scientific reasoning: a team is investigating "+first[0]+" in "+topic+". How should it move from a theory to a defensible conclusion?",
      steps:[
        "Define the target precisely: "+first[1],
        "State the proposed cause or mechanism: "+first[2],
        "Choose an application or research setting where the idea matters: "+first[3],
        "Specify an observable result that would support the claim: "+first[4],
        "Check the key boundary before generalising: "+first[5]
      ],
      result:"A strong explanation links the definition to a mechanism, predicts an observable result, and states the limitation. The result is not established merely because it sounds chemically plausible; it must agree with measurements and appropriate controls."
    },
    mistakes:[
      "Treating a definition as if it were already a mechanism. A definition tells you what a term means; the mechanism explains how the behaviour occurs.",
      "Treating one observation as proof. Check whether the evidence is specific to the proposed concept and whether an alternative explanation could produce the same result.",
      "Ignoring the conditions under which a model was established. Temperature, pressure, solvent, composition, surface state and measurement method can change the result.",
      "Confusing a useful application with evidence that a mechanism is correct. Applications show where an idea is useful; experiments test whether its explanation fits.",
      "Leaving out the stated limitation: "+last[5]
    ],
    check:{
      question:"A research report gives this observation: "+checkConcept[4]+" Which concept from "+topic+" is the closest match?",
      options:uniqueOptions.slice(0,4),
      correctIndex:0,
      explanation:checkConcept[0]+" is the best match because "+checkConcept[1]+" The mechanism is "+checkConcept[2]+" The observation is relevant, but it should still be interpreted within this boundary: "+checkConcept[5]
    },
    sources:sourceSet(topic),
    level:"Conceptual foundation → mechanism → evidence → critical evaluation"
  };
}
function deepenExistingLesson(lesson){
  lesson.sources=sourceSet(lesson.topic);
  lesson.level="Core theory with worked example";
  const bankCards=conceptBank[lesson.topic];
  if(bankCards){
    const existing=JSON.stringify(lesson.sections).toLowerCase();
    const missing=bankCards.filter(card=>!existing.includes(card[0].toLowerCase()));
    missing.forEach(card=>lesson.sections.push(sectionFromCard(card,lesson.sections.length)));
  }
  if(lesson.sections.length<5){
    lesson.sections.push({
      title:(lesson.sections.length+1)+". Connect the ideas instead of memorising them separately",
      body:"A reliable explanation in "+lesson.topic+" follows a chain. First identify the system and the conditions. Next state the relevant chemical model and the assumptions it uses. Then predict what should be observed if the model is appropriate. Finally compare the prediction with evidence and consider an alternative explanation. This structure turns a remembered fact into scientific reasoning.",
      points:[
        "Name the species, phase, system boundary and conditions before using a rule.",
        "Distinguish a quantity that is defined by a model from a quantity that is directly measured.",
        "Use equations only after checking the assumptions and units.",
        "Explain why the predicted trend follows from the mechanism, not just which direction it goes.",
        "When data disagree with a simple model, examine the assumptions before forcing the result to fit."
      ],
      reasoning:"System and conditions → model → prediction → measurement → comparison → qualified conclusion.",
      example:"Take the worked example above and change one condition while holding the others fixed. Predict the direction of change before calculating or checking the result. This makes it easier to identify which principle is doing the explanatory work."
    });
    lesson.sections.push({
      title:(lesson.sections.length+1)+". How to judge evidence",
      body:"Chemistry explanations become stronger when more than one kind of evidence points to the same conclusion. A numerical result may support a trend, while spectroscopy, composition analysis or a controlled experiment may help identify the underlying cause. A good answer separates what the data show directly from what the model suggests. It also states uncertainty and the conditions under which the conclusion is expected to hold.",
      points:[
        "Ask whether the measurement is direct or inferred from a model.",
        "Use controls, reference materials or an independent method where appropriate.",
        "Check precision, accuracy, sample representativeness and possible interferences.",
        "Do not claim that correlation alone proves a mechanism.",
        "Report the conclusion at the level the evidence can actually support."
      ],
      reasoning:"Observation is not identical to interpretation. State the observation first, then justify the interpretation.",
      example:"Compare the result with a blank or control and ask whether another chemical process could create the same signal. An independent measurement can make the explanation more convincing."
    });
  }
  return lesson;
}
const existingByTopic=new Map(lessons.map(x=>[x.topic,x]));
for(const lesson of lessons) deepenExistingLesson(lesson);
for(const [topic,cards] of Object.entries(conceptBank)){
  if(existingByTopic.has(topic)) continue;
  lessons.push(lessonFromCards(topic,cards));
}
window.ChemAtlasLessons=lessons;
window.ChemAtlasTheoryTopicCount=lessons.length;
})();