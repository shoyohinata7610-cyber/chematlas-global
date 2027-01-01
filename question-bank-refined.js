(function(){
"use strict";
const banks = window.ChemAtlasTopicConcepts || {};
const questions = [];
const typeNames = [
  "Concept identification",
  "Mechanistic reasoning",
  "Research application",
  "Experimental evidence",
  "Critical evaluation",
  "Integrated reasoning"
];
const coreTopics = new Set([
  "Atomic structure","Thermodynamics","Solutions","Analytical chemistry","Biochemistry","Nuclear chemistry"
]);
const stemBuilders = [
  [
    (t,c)=>"In "+t+", a student writes: “"+c[1]+"” Which specialist term names this idea?",
    (t,c)=>"A glossary entry for "+t+" reads: “"+c[1]+"” Which concept is being defined?",
    (t,c)=>"Which named idea in "+t+" best matches the following description: “"+c[1]+"”?",
    (t,c)=>"A report on "+t+" uses the description “"+c[1]+"” Which concept should appear in its heading?",
    (t,c)=>"Match this explanation to the correct term from "+t+": “"+c[1]+"”"
  ],
  [
    (t,c)=>"What chemical or physical process explains how "+c[0]+" works in "+t+"?",
    (t,c)=>"A researcher is explaining "+c[0]+" in "+t+". Which mechanism is consistent with the accepted model?",
    (t,c)=>"Which account describes the underlying process responsible for "+c[0]+" in "+t+"?",
    (t,c)=>"In "+t+", which statement explains the process behind "+c[0]+"?",
    (t,c)=>"Which mechanism links the structure or conditions in "+t+" to the behaviour called "+c[0]+"?"
  ],
  [
    (t,c)=>"A team in "+t+" is planning this task: "+c[3]+" Which concept is most directly relevant?",
    (t,c)=>"Which research problem in "+t+" would make the most direct use of "+c[0]+"?",
    (t,c)=>"A chemist working in "+t+" needs to do the following: "+c[3]+" Which idea should guide the work?",
    (t,c)=>"Where would "+c[0]+" provide the most useful framework in "+t+"?",
    (t,c)=>"Which investigation is a practical application of "+c[0]+" in "+t+"?"
  ],
  [
    (t,c)=>"Which observation would provide the strongest evidence for "+c[0]+" in "+t+"?",
    (t,c)=>"A laboratory studying "+t+" needs to test whether "+c[0]+" is occurring. Which result is most informative?",
    (t,c)=>"Which measurement would best support the proposed interpretation of "+c[0]+" in "+t+"?",
    (t,c)=>"A student claims that "+c[0]+" explains a result in "+t+". Which finding would support that claim?",
    (t,c)=>"Which experimental outcome is most consistent with the expected behaviour of "+c[0]+" in "+t+"?"
  ],
  [
    (t,c)=>"A report in "+t+" uses "+c[0]+" to interpret its results. Which limitation should be stated?",
    (t,c)=>"Before generalising a conclusion about "+c[0]+" in "+t+", what important caution must be considered?",
    (t,c)=>"Which statement prevents an overconfident interpretation of "+c[0]+" in "+t+"?",
    (t,c)=>"A student says the evidence proves "+c[0]+" in every "+t+" situation. Which caveat corrects this claim?",
    (t,c)=>"What is the most important boundary on how "+c[0]+" should be interpreted in "+t+"?"
  ],
  [
    (t,c)=>"A team investigates "+c[0]+" in "+t+". Which conclusion best links its mechanism, evidence and main limitation?",
    (t,c)=>"Which option gives the most scientifically defensible account of "+c[0]+" in "+t+"?",
    (t,c)=>"A researcher must connect theory to an experiment about "+c[0]+" in "+t+". Which chain of reasoning is strongest?",
    (t,c)=>"Which interpretation combines the process, a suitable test and the caution relevant to "+c[0]+" in "+t+"?",
    (t,c)=>"After reviewing the mechanism and the evidence for "+c[0]+" in "+t+", which conclusion should a careful scientist defend?"
  ]
];
function uniqueDistractors(cards, correctIndex, field, count) {
  const output = [];
  for (let offset=1; offset<cards.length && output.length<count; offset++) {
    const index=(correctIndex+offset)%cards.length;
    const value=field===6
      ? "Mechanism: "+cards[index][2]+" Evidence: "+cards[index][4]+" Limitation: "+cards[index][5]
      : cards[index][field];
    if (value && value!==cards[correctIndex][field] && !output.some(x=>x.value===value)) {
      output.push({value,conceptIndex:index});
    }
  }
  return output;
}
let serial=0;
for (const [topic,cards] of Object.entries(banks)) {
  if (!Array.isArray(cards) || cards.length<4) continue;
  for (let conceptIndex=0;conceptIndex<cards.length;conceptIndex++) {
    const c=cards[conceptIndex];
    for (let mode=0;mode<6;mode++) {
      const field=mode===0?0:mode===1?2:mode===2?3:mode===3?4:mode===4?5:6;
      const correct = field===6
        ? "Mechanism: "+c[2]+" Evidence: "+c[4]+" Limitation: "+c[5]
        : c[field];
      const distractors=uniqueDistractors(cards,conceptIndex,field,3);
      const raw=[{value:field===0?c[0]:correct,conceptIndex},...distractors];
      if (raw.length!==4) continue;
      const shift=(conceptIndex*3+mode*2+topic.length)%4;
      const options=raw.map((_,i)=>raw[(i+shift)%4]);
      const correctIndex=options.findIndex(x=>x.conceptIndex===conceptIndex);
      const explanation=[
        "Core idea: "+c[0]+". "+c[1],
        "How it works: "+c[2],
        "Why it matters: "+c[3],
        "Evidence to examine: "+c[4],
        "Important boundary: "+c[5]
      ].join("\n\n");
      const optionExplanations=options.map((option,i)=>{
        const other=cards[option.conceptIndex];
        return i===correctIndex
          ? "Correct. This is "+other[0]+": "+other[1]
          : "This statement belongs to "+other[0]+", a related but different idea. "+other[1];
      });
      questions.push({
        id:"refined-"+String(++serial).padStart(5,"0"),
        question:stemBuilders[mode][conceptIndex](topic,c),
        topic,
        level:coreTopics.has(topic)?"Higher secondary":"Undergraduate",
        type:typeNames[mode],
        difficulty:mode===0||mode===2?"Medium":mode===4||mode===5?"Advanced":"Medium",
        answer:explanation,
        optionExplanations,
        origin:"ChemAtlas original source-informed practice",
        options:options.map(x=>field===0?cards[x.conceptIndex][0]:x.value),
        correctIndex
      });
    }
  }
}
window.ChemAtlasRefinedQuestionCount=questions.length;
window.ChemAtlasNewQuestions=(window.ChemAtlasNewQuestions||[]).concat(questions);
})();