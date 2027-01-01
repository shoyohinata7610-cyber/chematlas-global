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
const bonusQuestions = [
  {
    id:"refined-bonus-001",topic:"Analytical chemistry",level:"Higher secondary",type:"Data interpretation",difficulty:"Medium",
    question:"A sample gives a smaller instrument signal than a clean standard at the same stated analyte concentration. The sample contains other dissolved substances. Which strategy most directly tests and compensates for a matrix-dependent response?",
    options:["Use standard additions to aliquots of the sample","Assume the clean-solvent calibration is exact","Average more readings without changing the calibration","Subtract the sample's colour by changing the reported concentration"],
    correctIndex:0,
    answer:"This is a possible matrix effect: other sample components can suppress or enhance the analytical response. In standard addition, known analyte amounts are added directly to portions of the same sample. The response is measured after each addition and extrapolated to estimate the original analyte amount while keeping the matrix approximately constant. The method does not automatically fix every interference, so the response model and linear range still need checking.",
    optionExplanations:["Correct. Standard additions keep the sample matrix present while the analyte concentration is deliberately changed.","A clean-solvent calibration can be biased when the sample matrix changes sensitivity.","More replicates improve the estimate of precision but do not remove a systematic matrix bias.","Changing a reported value is not a chemical or analytical correction; the interference must be measured or controlled."]
  },
  {
    id:"refined-bonus-002",topic:"Analytical chemistry",level:"Higher secondary",type:"Quality-control reasoning",difficulty:"Medium",
    question:"A method gives five nearly identical readings for a certified reference material, but all five are noticeably higher than the certified value. Which description best fits the result?",
    options:["Good precision but poor accuracy","Good accuracy and poor precision","Both good accuracy and good precision","Neither precision nor accuracy can be assessed"],
    correctIndex:0,
    answer:"The close agreement among replicate readings indicates good precision: random variation is small. Their systematic displacement from the certified value indicates poor accuracy, because the method is biased. Repeating the same measurement more often will not remove a systematic error; the calibration, blank, reference standard, sample preparation and matrix effects should be investigated.",
    optionExplanations:["Correct. The results cluster tightly but are consistently displaced from the accepted value.","Poor precision would require the replicate readings to be widely scattered.","Accuracy is poor because the measurements do not agree with the certified value.","Both properties can be assessed because replicate readings and a reference value are available."]
  },
  {
    id:"refined-bonus-003",topic:"Analytical chemistry",level:"Higher secondary",type:"Method selection",difficulty:"Medium",
    question:"A laboratory wants to measure trace analyte contamination introduced during a multistep extraction. Which control should pass through the same reagents, vessels and preparation steps but contain no sample?",
    options:["A procedural blank","A calibration standard at the highest concentration","A duplicate unknown sample","A recovery spike added after the final extraction"],
    correctIndex:0,
    answer:"A procedural blank contains no sample but is carried through the complete preparation procedure. Any analyte signal in it can reveal contamination from reagents, glassware, filters, the environment or handling. A blank is different from a calibration standard and from a recovery spike. A low blank is necessary for reliable trace analysis, although it does not by itself prove that the method has no matrix interference.",
    optionExplanations:["Correct. It measures background introduced by the complete preparation workflow.","A calibration standard establishes response versus concentration; it does not isolate preparation contamination.","A duplicate assesses repeatability and sample heterogeneity, not contamination from the procedure alone.","A recovery spike tests analyte recovery, but a spike added after preparation cannot reveal contamination introduced earlier."]
  },
  {
    id:"refined-bonus-004",topic:"Biochemistry",level:"Higher secondary",type:"Mechanism reasoning",difficulty:"Medium",
    question:"As substrate concentration rises, an enzyme-catalysed reaction approaches a maximum rate even though more substrate is added. What best explains this plateau in the simple Michaelis–Menten model?",
    options:["Most enzyme active sites are occupied for much of the time","The reaction equilibrium constant becomes zero","The enzyme is converted completely into product","Substrate molecules stop moving in solution"],
    correctIndex:0,
    answer:"At high substrate concentration, enzyme active sites are occupied frequently, so adding more substrate produces little further increase in rate. The limiting rate is Vmax for the amount of active enzyme present. Increasing enzyme concentration can raise Vmax, while changing substrate concentration changes how close the reaction is to saturation. The model assumes a defined kinetic scheme and should not be applied blindly to all allosteric or multi-substrate enzymes.",
    optionExplanations:["Correct. Saturation of available active sites limits the rate in the simple model.","The equilibrium constant describes thermodynamic equilibrium, not the reason an initial-rate curve plateaus.","An enzyme is a catalyst and is regenerated through the catalytic cycle rather than consumed as product.","Molecules continue to move; the limitation is enzyme-site availability and catalytic turnover."]
  },
  {
    id:"refined-bonus-005",topic:"Biochemistry",level:"Higher secondary",type:"Concept distinction",difficulty:"Medium",
    question:"A protein loses its native shape after heating, but analysis shows that its peptide-bond backbone remains largely intact. Which process has most likely occurred?",
    options:["Denaturation","Complete hydrolysis","Translation","Phosphorylation of every peptide bond"],
    correctIndex:0,
    answer:"Denaturation is the loss of a protein's native secondary, tertiary or quaternary structure due to disruption of interactions that stabilise its fold. Heating can disrupt hydrogen bonds, hydrophobic packing and other non-covalent interactions without necessarily cleaving peptide bonds. Hydrolysis is different: it chemically breaks peptide bonds and changes the covalent sequence into shorter fragments or amino acids.",
    optionExplanations:["Correct. The protein has unfolded while the peptide backbone remains mostly intact.","Hydrolysis cleaves peptide bonds, which the observation says remain intact.","Translation is the cellular synthesis of a polypeptide from an RNA template.","Phosphorylation adds phosphate groups to selected residues; it is not the general explanation for heat-induced unfolding."]
  },
  {
    id:"refined-bonus-006",topic:"Biochemistry",level:"Higher secondary",type:"Data interpretation",difficulty:"Advanced",
    question:"In a simple reversible competitive-inhibition experiment, the apparent Km increases while Vmax remains unchanged. Which interpretation best matches the kinetic model?",
    options:["The inhibitor competes with substrate for enzyme binding","The inhibitor permanently destroys a fraction of the enzyme","The inhibitor binds only to the enzyme-substrate complex","The inhibitor increases the maximum catalytic capacity"],
    correctIndex:0,
    answer:"In the simple competitive model, inhibitor and substrate compete for binding to the free enzyme. More substrate is therefore needed to reach a given fraction of Vmax, so the apparent Km rises, while sufficiently high substrate can still approach the same Vmax. Real enzyme systems may show mixed, slow-binding or allosteric behaviour, so kinetic patterns should be checked against the model assumptions.",
    optionExplanations:["Correct. Competition for free-enzyme binding gives the characteristic increase in apparent Km with unchanged Vmax.","Irreversible enzyme loss would generally reduce the amount of active enzyme and lower Vmax.","Binding only to the enzyme-substrate complex is characteristic of the simple uncompetitive model.","The defining ideal competitive pattern does not increase Vmax."]
  },
  {
    id:"refined-bonus-007",topic:"Nuclear chemistry",level:"Higher secondary",type:"Nuclear equation reasoning",difficulty:"Medium",
    question:"An excited nucleus releases excess energy as a gamma photon. What happens to its atomic number and mass number?",
    options:["Neither number changes","Atomic number decreases by two and mass number by four","Atomic number increases by one while mass number stays constant","Mass number decreases by one while atomic number stays constant"],
    correctIndex:0,
    answer:"Gamma emission is the release of electromagnetic energy from an excited nucleus. It changes the nucleus's energy state, but it does not remove a proton or neutron. Therefore both atomic number Z and mass number A remain unchanged. This distinguishes gamma emission from alpha and beta decay, which alter nuclear composition.",
    optionExplanations:["Correct. Gamma emission changes nuclear energy, not the number of protons or nucleons.","That change describes alpha emission.","That pattern describes beta-minus decay.","Gamma emission does not eject a nucleon."]
  },
  {
    id:"refined-bonus-008",topic:"Nuclear chemistry",level:"Higher secondary",type:"Nuclear equation reasoning",difficulty:"Medium",
    question:"In electron capture, a proton in the nucleus combines with an inner-shell electron and becomes a neutron. Which change follows?",
    options:["Atomic number decreases by one; mass number is unchanged","Atomic number increases by one; mass number is unchanged","Both atomic number and mass number decrease by one","Mass number increases by one; atomic number is unchanged"],
    correctIndex:0,
    answer:"Electron capture converts a proton into a neutron. The total number of nucleons is unchanged, so the mass number A stays the same. The proton number Z falls by one, so the daughter nuclide is a different element. Nuclear equations must conserve both nucleon number and charge when all emitted particles are included.",
    optionExplanations:["Correct. One proton becomes one neutron, so Z decreases by one and A is conserved.","This is the opposite atomic-number direction.","The mass number counts total nucleons and does not fall in electron capture.","No nucleon is added; the proton changes identity into a neutron."]
  },
  {
    id:"refined-bonus-009",topic:"Nuclear chemistry",level:"Higher secondary",type:"Conceptual analysis",difficulty:"Advanced",
    question:"Why can a nuclear reaction release energy even when the total number of protons and neutrons is conserved?",
    options:["The products can have greater total binding energy and a lower total mass","The reaction creates extra nucleons from the surroundings","The electrons become massless during the reaction","The products must contain fewer protons and fewer neutrons combined"],
    correctIndex:0,
    answer:"Conservation of nucleon number does not require the total mass of the initial and final nuclear systems to be identical. If the products are more tightly bound, their total rest mass can be lower. The mass difference corresponds to released energy through E = Δmc². Binding energy per nucleon helps explain why some heavy-nucleus fission and light-nucleus fusion processes can release energy.",
    optionExplanations:["Correct. Increased binding corresponds to a mass decrease and an energy release.","Nucleon number is conserved in the nuclear equation; nucleons are not created from the surroundings.","Electron mass does not vanish as the explanation for nuclear binding energy.","The total number of nucleons can remain unchanged while their arrangement and binding energy change."]
  }
];
questions.push(...bonusQuestions);
window.ChemAtlasRefinedQuestionCount=questions.length;
window.ChemAtlasNewQuestions=(window.ChemAtlasNewQuestions||[]).concat(questions);
})();