(function(){
"use strict";
const candidates=[
  {
    "id": "daily-20270102-027",
    "question": "A burette repeatedly delivers 24.96 mL when its indicated volume is 25.00 mL. Which description best fits its performance?",
    "topic": "Analytical chemistry",
    "level": "Higher secondary",
    "type": "Accuracy and precision",
    "difficulty": "Medium",
    "options": [
      "Good precision with a systematic negative bias",
      "Poor precision without bias",
      "Good accuracy with random scatter",
      "No measurable error"
    ],
    "correctIndex": 0,
    "answer": "Repeated deliveries close to one another indicate good precision, while the consistent 0.04 mL shortfall indicates systematic bias. Precision describes repeatability; accuracy describes closeness to the reference value.",
    "optionExplanations": [
      "The spread is small, so precision is good, but the consistent shortfall is a bias.",
      "Poor precision would produce widely scattered delivered volumes.",
      "A consistent offset means the result is not centred on the reference value.",
      "A repeatable 0.04 mL offset is a measurable error, not zero error."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-028",
    "question": "Why is solid sodium hydroxide usually standardised before preparing an accurately known titrant concentration?",
    "topic": "Analytical chemistry",
    "level": "Undergraduate",
    "type": "Standardisation",
    "difficulty": "Medium",
    "options": [
      "It absorbs water and carbon dioxide from air",
      "It is insoluble in water",
      "It cannot neutralise acids quantitatively",
      "It has no definite molar mass"
    ],
    "correctIndex": 0,
    "answer": "Solid sodium hydroxide is hygroscopic and absorbs carbon dioxide from air, so the mass of pellets does not reliably indicate the amount of pure NaOH. A stable primary standard is used to determine the actual solution concentration.",
    "optionExplanations": [
      "Correct: moisture and CO₂ uptake change the composition of a weighed sample.",
      "NaOH is highly soluble in water; insolubility is not the reason for standardisation.",
      "Strong-base neutralisation can be quantitative under controlled titration conditions.",
      "NaOH has a definite molar mass; uncertainty comes from sample purity and water uptake."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-029",
    "question": "A weak acid is titrated with a strong base. Which indicator is generally appropriate for the alkaline equivalence region?",
    "topic": "Analytical chemistry",
    "level": "Higher secondary",
    "type": "Indicator selection",
    "difficulty": "Medium",
    "options": [
      "Phenolphthalein",
      "Methyl orange",
      "Methyl red",
      "Bromophenol blue"
    ],
    "correctIndex": 0,
    "answer": "The equivalence point for a weak-acid/strong-base titration is above pH 7 because the conjugate base hydrolyses water. Phenolphthalein changes colour in the alkaline region and is generally suitable.",
    "optionExplanations": [
      "Its alkaline transition range overlaps the sharp pH change near the equivalence point.",
      "Methyl orange changes in an acidic range, before the typical equivalence region here.",
      "Methyl red also changes below neutral pH and is less suitable for this endpoint.",
      "Bromophenol blue changes in an acidic range, away from the alkaline equivalence region."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-030",
    "question": "Why is a freshly formed BaSO₄ precipitate often digested in its hot mother liquor before filtration?",
    "topic": "Analytical chemistry",
    "level": "Undergraduate",
    "type": "Gravimetric analysis",
    "difficulty": "Medium",
    "options": [
      "To promote larger crystals that filter more readily",
      "To convert sulfate into sulfur dioxide",
      "To dissolve the precipitate permanently",
      "To reduce barium to metal"
    ],
    "correctIndex": 0,
    "answer": "Digestion allows small particles to dissolve and redeposit on larger crystals. This reduces surface area, can improve precipitate purity and makes filtration and washing more reliable.",
    "optionExplanations": [
      "Crystal growth generally gives a coarser precipitate with improved filterability.",
      "The procedure is not a sulfate-to-sulfur-dioxide conversion.",
      "Digestion promotes crystal growth rather than permanent dissolution.",
      "No reduction to elemental barium occurs in ordinary gravimetric precipitation."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-031",
    "question": "A detector gives a reproducible curved calibration response. What is the most defensible approach for quantifying samples across that range?",
    "topic": "Analytical chemistry",
    "level": "Undergraduate",
    "type": "Calibration modelling",
    "difficulty": "Advanced",
    "options": [
      "Use a validated nonlinear model with standards spanning the range",
      "Fit a straight line to only the two highest standards",
      "Ignore curvature and use a linear model",
      "Subtract the blank twice to force linearity"
    ],
    "correctIndex": 0,
    "answer": "A reproducible nonlinear response can be quantified with a validated model that represents the observed relationship. Standards should span the sample range, and residuals and independent quality controls should be examined.",
    "optionExplanations": [
      "A validated model can represent the reproducible curvature across the relevant range.",
      "Two standards cannot establish whether a proposed model adequately describes curvature.",
      "Ignoring systematic curvature introduces concentration-dependent calibration bias.",
      "Blank correction does not remove detector nonlinearity; applying it twice introduces another error."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-032",
    "question": "Which statement distinguishes the limit of detection from the limit of quantification?",
    "topic": "Analytical chemistry",
    "level": "Undergraduate",
    "type": "Method validation",
    "difficulty": "Medium",
    "options": [
      "Detection separates signal from background; quantification requires acceptable measurement performance",
      "They are identical by definition",
      "The quantification limit is always lower",
      "Detection depends only on sample colour"
    ],
    "correctIndex": 0,
    "answer": "The detection limit concerns distinguishing an analyte signal from background noise. The quantification limit is higher and concerns measuring the amount with specified precision and/or bias; exact definitions depend on the method convention.",
    "optionExplanations": [
      "Detection and quantitative measurement are different performance thresholds.",
      "The two terms describe different analytical capabilities, not one identical concentration.",
      "Reliable quantification generally requires a stronger signal than simple detection.",
      "Noise and method variability matter; sample colour alone cannot define a universal limit."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-033",
    "question": "A post-extraction spike gives a suppressed LC–MS signal in a sample matrix compared with a solvent standard. What does this support?",
    "topic": "Analytical chemistry",
    "level": "Undergraduate",
    "type": "Matrix effects",
    "difficulty": "Advanced",
    "options": [
      "Ion suppression from co-eluting matrix components",
      "Analyte destruction during extraction only",
      "A detector that has become more sensitive",
      "A higher analyte concentration"
    ],
    "correctIndex": 0,
    "answer": "The post-extraction spike bypasses extraction but remains exposed to the sample matrix during measurement. Its suppressed response therefore supports an ionisation matrix effect, such as co-eluting components changing droplet properties or competing for charge.",
    "optionExplanations": [
      "The lower post-extraction spike response points to suppression during measurement.",
      "Because the spike is added after extraction, extraction loss alone cannot explain its lower response.",
      "Greater detector sensitivity would tend to increase the signal, not suppress it.",
      "The spike amount is known; higher concentration does not explain a lower response."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-034",
    "question": "Why can Beer–Lambert linearity fail at high solute concentration?",
    "topic": "Analytical chemistry",
    "level": "Higher secondary",
    "type": "Spectrophotometry",
    "difficulty": "Medium",
    "options": [
      "Solute interactions and refractive-index changes can make absorptivity concentration-dependent",
      "The cuvette path length becomes zero",
      "Absorbance cannot be measured for coloured solutions",
      "Visible photons turn into radio waves"
    ],
    "correctIndex": 0,
    "answer": "Beer–Lambert linearity assumes constant molar absorptivity and suitable optical conditions. At high concentration, solute interactions and refractive-index changes can cause deviations from the simple linear relation.",
    "optionExplanations": [
      "Non-ideal solution effects can make effective absorptivity depend on concentration.",
      "Path length is a physical cuvette dimension and does not automatically become zero.",
      "Absorbance spectroscopy is specifically used to measure light attenuation by absorbing samples.",
      "Changing concentration does not convert visible photons into radio waves."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-035",
    "question": "Why can low-ionic-strength samples cause unstable glass-electrode pH readings?",
    "topic": "Analytical chemistry",
    "level": "Undergraduate",
    "type": "Potentiometry",
    "difficulty": "Advanced",
    "options": [
      "Liquid-junction potentials and slow electrode response become more significant",
      "The sample emits too much visible light",
      "The glass membrane stops responding to hydrogen ions permanently",
      "The pH scale no longer applies"
    ],
    "correctIndex": 0,
    "answer": "Low ionic strength can produce unstable liquid-junction potentials and slow electrode response. A suitable ionic-strength adjuster or validated low-conductivity protocol may improve stability, provided it does not alter the sample chemistry unacceptably.",
    "optionExplanations": [
      "Low conductivity can destabilise junction potentials and make response slow.",
      "Visible colour is not the controlling variable in potentiometric measurement.",
      "A glass electrode can still respond to hydrogen-ion activity; the junction and response may be unstable.",
      "The pH scale remains applicable; measurement conditions can make it difficult to obtain a stable value."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-036",
    "question": "Why is an internal standard added to each sample and calibration solution in quantitative chromatography?",
    "topic": "Analytical chemistry",
    "level": "Undergraduate",
    "type": "Chromatographic quantification",
    "difficulty": "Medium",
    "options": [
      "It can compensate for variation in injection volume and detector response",
      "It forces all analytes to have the same retention time",
      "It eliminates calibration",
      "It converts analytes into one compound"
    ],
    "correctIndex": 0,
    "answer": "An internal standard is measured alongside the analyte. The analyte-to-standard response ratio can compensate for some variations in injection, sample handling and instrumental response when both compounds behave suitably.",
    "optionExplanations": [
      "A reference response can correct common-mode variations such as injection-volume changes.",
      "An internal standard does not make distinct analytes share one retention time.",
      "Calibration is still required to relate the response ratio to analyte concentration.",
      "The internal standard is a reference compound; it does not chemically transform all analytes."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-037",
    "question": "What is the oxidation state of iron in [Fe(CN)₆]³⁻ if each CN ligand has charge −1?",
    "topic": "Coordination chemistry",
    "level": "Higher secondary",
    "type": "Oxidation-state assignment",
    "difficulty": "Medium",
    "options": [
      "+3",
      "+2",
      "+4",
      "0"
    ],
    "correctIndex": 0,
    "answer": "Let the iron oxidation state be x. The overall charge gives x + 6(−1) = −3, so x = +3. The complex is therefore a hexacyanoferrate(III) ion.",
    "optionExplanations": [
      "Solving x − 6 = −3 gives iron in the +3 oxidation state.",
      "+2 would give an overall complex charge of −4, inconsistent with the formula.",
      "+4 would give an overall charge of −2, not −3.",
      "Zero would give the complex a charge of −6, not −3."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-038",
    "question": "What is the coordination number of cobalt in [Co(NH₃)₆]Cl₃?",
    "topic": "Coordination chemistry",
    "level": "Higher secondary",
    "type": "Coordination number",
    "difficulty": "Easy",
    "options": [
      "6",
      "3",
      "9",
      "4"
    ],
    "correctIndex": 0,
    "answer": "Coordination number counts donor atoms directly bonded to the central metal. Six ammonia ligands each donate one nitrogen atom, so cobalt has coordination number six. The three chloride ions are counterions outside the coordination sphere.",
    "optionExplanations": [
      "Six monodentate NH₃ ligands provide six donor atoms to cobalt.",
      "The three chloride counterions are outside the brackets and do not count.",
      "Adding the external chloride ions to coordinated donors incorrectly gives nine.",
      "Four does not match the six ammonia donor atoms inside the coordination sphere."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-039",
    "question": "Why are many bidentate ligands more effective at forming stable complexes than comparable monodentate ligands?",
    "topic": "Coordination chemistry",
    "level": "Undergraduate",
    "type": "Chelate effect",
    "difficulty": "Medium",
    "options": [
      "Chelation can provide a favourable entropy contribution",
      "Bidentate bonds are always purely covalent",
      "Chelation removes the metal nuclear charge",
      "Monodentate ligands cannot coordinate"
    ],
    "correctIndex": 0,
    "answer": "The chelate effect is often explained partly by entropy: replacing several monodentate ligands with one multidentate ligand can release more separate particles into solution. Enthalpic and structural factors also matter.",
    "optionExplanations": [
      "Multidentate binding can release separate molecules or ions, favouring complex formation entropically.",
      "Chelation does not make metal–ligand bonds purely covalent; bonding character varies.",
      "Coordination changes chemical interactions, not the nuclear charge of the metal.",
      "Monodentate ligands commonly coordinate metals; denticity describes the number of donor sites."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-040",
    "question": "Which feature contributes to the kinetic inertness of many low-spin d⁶ Co(III) complexes?",
    "topic": "Coordination chemistry",
    "level": "Undergraduate",
    "type": "Ligand substitution",
    "difficulty": "Advanced",
    "options": [
      "A stable t₂g⁶ electronic arrangement",
      "A completely empty d shell",
      "A requirement that every ligand be neutral",
      "The absence of metal–ligand bonding"
    ],
    "correctIndex": 0,
    "answer": "Low-spin d⁶ Co(III) has a t₂g⁶ configuration with substantial ligand-field stabilisation. Substitution may require access to higher-energy configurations or geometries, contributing to relatively slow ligand exchange.",
    "optionExplanations": [
      "The filled low-spin t₂g set contributes to the stability of many Co(III) complexes.",
      "Low-spin d⁶ contains six d electrons, not an empty d shell.",
      "Complexes may contain neutral or charged ligands; neutrality is not the cause of inertness.",
      "Coordination complexes necessarily contain metal–ligand interactions; their electronic structure affects substitution."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-041",
    "question": "Which isomerism is possible for square-planar [Pt(NH₃)₂Cl₂]?",
    "topic": "Coordination chemistry",
    "level": "Higher secondary",
    "type": "Geometrical isomerism",
    "difficulty": "Medium",
    "options": [
      "Cis-trans geometrical isomerism",
      "Fac-mer isomerism",
      "Optical isomerism only",
      "No isomerism"
    ],
    "correctIndex": 0,
    "answer": "The two NH₃ ligands in a square-planar complex with two pairs of unlike ligands may be adjacent (cis) or opposite (trans). These different spatial arrangements are geometrical isomers.",
    "optionExplanations": [
      "The ligands can occupy adjacent or opposite positions in the square plane.",
      "Fac-mer isomerism is associated with certain octahedral complexes, not this square-planar geometry.",
      "Cis-trans geometrical isomerism is the key distinction for this formula.",
      "Cis and trans arrangements are distinct structures, so isomerism is present."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-042",
    "question": "Which ligand can show linkage isomerism by binding through either nitrogen or oxygen?",
    "topic": "Coordination chemistry",
    "level": "Undergraduate",
    "type": "Linkage isomerism",
    "difficulty": "Advanced",
    "options": [
      "NO₂⁻",
      "NH₃",
      "H₂O",
      "Cl⁻"
    ],
    "correctIndex": 0,
    "answer": "Nitrite is ambidentate and can coordinate through nitrogen (nitro) or oxygen (nitrito). Coordination through different donor atoms while retaining the same overall composition produces linkage isomerism.",
    "optionExplanations": [
      "NO₂⁻ can bind through N or O, creating linkage isomers.",
      "Ammonia ordinarily coordinates through its nitrogen atom and is not ambidentate in this way.",
      "Water normally coordinates through oxygen and does not provide two distinct donor atoms here.",
      "Chloride is monodentate through chlorine and does not show linkage isomerism."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-043",
    "question": "What spin-only magnetic moment is predicted for a complex with three unpaired electrons?",
    "topic": "Coordination chemistry",
    "level": "Undergraduate",
    "type": "Magnetic properties",
    "difficulty": "Advanced",
    "options": [
      "3.87 BM",
      "1.73 BM",
      "2.83 BM",
      "5.92 BM"
    ],
    "correctIndex": 0,
    "answer": "The spin-only relation is μ = √[n(n + 2)] BM. For n = 3 unpaired electrons, μ = √15 ≈ 3.87 BM. Orbital contributions can cause real measured values to differ.",
    "optionExplanations": [
      "Three unpaired electrons give √15 BM, approximately 3.87 BM.",
      "1.73 BM corresponds to one unpaired electron in the spin-only model.",
      "2.83 BM corresponds to two unpaired electrons in the spin-only model.",
      "5.92 BM corresponds to five unpaired electrons in the spin-only model."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-044",
    "question": "Which octahedral configuration is especially prone to a strong Jahn–Teller distortion due to uneven e_g occupancy?",
    "topic": "Coordination chemistry",
    "level": "Undergraduate",
    "type": "Jahn-Teller effect",
    "difficulty": "Advanced",
    "options": [
      "d⁹",
      "d⁰",
      "low-spin d⁶",
      "high-spin d³"
    ],
    "correctIndex": 0,
    "answer": "An octahedral d⁹ ion typically has t₂g⁶e_g³ occupancy. Uneven occupancy of the degenerate e_g set can be relieved by distortion, often an elongation along one axis.",
    "optionExplanations": [
      "Uneven e_g occupancy in d⁹ commonly produces a strong Jahn–Teller distortion.",
      "d⁰ has no d-electron degeneracy to relieve.",
      "Low-spin d⁶ is t₂g⁶e_g⁰, symmetric in the simple octahedral model.",
      "High-spin d³ has t₂g³e_g⁰ and is not the classic strong e_g Jahn–Teller case."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-045",
    "question": "In conventional electron counting, how many electrons does a neutral terminal CO ligand donate to a transition metal?",
    "topic": "Coordination chemistry",
    "level": "Undergraduate",
    "type": "Organometallic electron counting",
    "difficulty": "Medium",
    "options": [
      "2",
      "1",
      "3",
      "4"
    ],
    "correctIndex": 0,
    "answer": "Carbon monoxide is an L-type ligand in the common electron-counting scheme. It donates a lone pair from carbon to the metal and is counted as a two-electron donor.",
    "optionExplanations": [
      "CO is an L-type ligand and donates two electrons in the standard count.",
      "One electron is not the conventional donation count for neutral terminal CO.",
      "Three electrons is not the usual donation number for a neutral CO ligand.",
      "Four electrons would require a different bonding mode from ordinary terminal CO."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-046",
    "question": "A crystal contains paired cation and anion vacancies in stoichiometric proportions. Which defect is present?",
    "topic": "Materials chemistry",
    "level": "Undergraduate",
    "type": "Crystal defects",
    "difficulty": "Medium",
    "options": [
      "Schottky defect",
      "Frenkel defect",
      "Interstitial electron",
      "Dislocation"
    ],
    "correctIndex": 0,
    "answer": "A Schottky defect involves vacancies at cation and anion lattice sites in stoichiometric proportions. Removing oppositely charged ions preserves overall charge neutrality and lowers crystal density.",
    "optionExplanations": [
      "Paired vacancies preserve stoichiometry and charge neutrality, defining a Schottky defect.",
      "A Frenkel defect involves an ion leaving its lattice site and occupying an interstitial site.",
      "An electron trapped at a vacancy is an electronic colour-centre type of defect.",
      "A dislocation is a line defect, whereas a Schottky defect is a point defect."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-047",
    "question": "How many atoms are effectively contained in one face-centred cubic unit cell?",
    "topic": "Materials chemistry",
    "level": "Undergraduate",
    "type": "Crystal structure",
    "difficulty": "Medium",
    "options": [
      "4",
      "1",
      "2",
      "6"
    ],
    "correctIndex": 0,
    "answer": "An FCC cell has eight corner atoms contributing 8 × 1/8 = 1 atom and six face atoms contributing 6 × 1/2 = 3 atoms. The total is four atoms per unit cell.",
    "optionExplanations": [
      "Corner and face contributions sum to four atoms per FCC unit cell.",
      "One atom is the effective count for a simple cubic cell.",
      "Two atoms is the effective count for a body-centred cubic cell.",
      "Six counts face sites without applying their half-cell contribution and omits the corners."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-048",
    "question": "For first-order X-ray diffraction with λ = 0.154 nm and θ = 30°, what is the interplanar spacing d?",
    "topic": "Materials chemistry",
    "level": "Undergraduate",
    "type": "Bragg diffraction",
    "difficulty": "Advanced",
    "options": [
      "0.154 nm",
      "0.077 nm",
      "0.308 nm",
      "0.267 nm"
    ],
    "correctIndex": 0,
    "answer": "Bragg's law is nλ = 2d sin θ. With n = 1 and sin 30° = 0.5, d = 0.154/(2 × 0.5) = 0.154 nm.",
    "optionExplanations": [
      "The denominator equals one at θ = 30°, so d equals the wavelength here.",
      "This omits the factor of two in Bragg's law.",
      "This doubles the correct spacing and does not satisfy the first-order condition.",
      "This value does not satisfy 2d sin 30° = 0.154 nm."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-049",
    "question": "What is the meaning of Young's modulus in the linear elastic region?",
    "topic": "Materials chemistry",
    "level": "Undergraduate",
    "type": "Mechanical properties",
    "difficulty": "Medium",
    "options": [
      "The ratio of tensile stress to tensile strain",
      "The maximum stress before fracture",
      "The energy needed to melt one mole",
      "The ratio of density to hardness"
    ],
    "correctIndex": 0,
    "answer": "Young's modulus is the slope of the stress–strain curve in the linear elastic region. It measures stiffness: a larger value means less elastic strain for a given applied stress.",
    "optionExplanations": [
      "Young's modulus is stress divided by strain in the linear elastic regime.",
      "Maximum stress before fracture is a strength measure, not Young's modulus.",
      "Melting energy is a thermodynamic property unrelated to elastic stiffness.",
      "Density and hardness are separate material properties and do not define Young's modulus."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-050",
    "question": "Why does phosphorus doping generally make silicon n-type?",
    "topic": "Materials chemistry",
    "level": "Undergraduate",
    "type": "Semiconductors",
    "difficulty": "Medium",
    "options": [
      "Phosphorus contributes an extra valence electron that can act as a donor",
      "Phosphorus removes all valence electrons from silicon",
      "Phosphorus creates holes as majority carriers",
      "Phosphorus always turns silicon into a metal"
    ],
    "correctIndex": 0,
    "answer": "Silicon has four valence electrons and phosphorus has five. In a substitutional site, four electrons bond to neighbours while the fifth is relatively weakly bound and can be donated to the conduction band, making electrons the majority carriers.",
    "optionExplanations": [
      "The fifth phosphorus valence electron acts as a donor and increases electron concentration.",
      "Phosphorus does not strip all valence electrons from neighbouring silicon atoms.",
      "Acceptor doping, for example with boron, gives p-type material with holes as majority carriers.",
      "Doping changes carrier concentration; it does not make silicon metallic at every dopant concentration."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-051",
    "question": "A semicrystalline polymer is heated above Tg but remains below Tm. What change is most likely?",
    "topic": "Materials chemistry",
    "level": "Undergraduate",
    "type": "Polymer transitions",
    "difficulty": "Advanced",
    "options": [
      "Amorphous regions become more mobile while crystallites remain ordered",
      "All crystalline regions immediately melt",
      "The polymer backbone must decompose",
      "The polymer becomes a perfect single crystal"
    ],
    "correctIndex": 0,
    "answer": "The glass transition marks increased segmental mobility in amorphous regions. Crystalline domains generally remain intact until the melting transition is reached, so a semicrystalline polymer can soften without fully melting.",
    "optionExplanations": [
      "Amorphous domains gain mobility above Tg while the crystalline fraction can remain ordered below Tm.",
      "Crystallites melt near Tm, not simply because Tg is crossed.",
      "Thermal decomposition is a separate chemical process and is not required at the glass transition.",
      "Crossing Tg does not transform a semicrystalline polymer into a single crystal."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-052",
    "question": "Why can zinc protect iron after a small scratch exposes the iron surface?",
    "topic": "Materials chemistry",
    "level": "Undergraduate",
    "type": "Corrosion protection",
    "difficulty": "Medium",
    "options": [
      "Zinc oxidises preferentially and supplies electrons to protect iron",
      "Zinc is more noble than iron and cannot oxidise",
      "The scratch seals itself with metallic iron",
      "Zinc removes atmospheric oxygen"
    ],
    "correctIndex": 0,
    "answer": "Zinc is more readily oxidised than iron under many relevant conditions. When connected through an electrolyte, zinc acts as a sacrificial anode, supplying electrons and suppressing oxidation of exposed iron.",
    "optionExplanations": [
      "Preferential zinc oxidation provides cathodic protection to the exposed iron.",
      "Zinc is less noble than iron in this galvanic comparison and can oxidise sacrificially.",
      "A scratch does not automatically fill with iron; protection is electrochemical.",
      "A zinc coating does not remove atmospheric oxygen; it changes which metal is oxidised."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-053",
    "question": "Why can nanoparticles have a larger fraction of atoms at their surfaces than bulk material?",
    "topic": "Materials chemistry",
    "level": "Undergraduate",
    "type": "Nanomaterials",
    "difficulty": "Medium",
    "options": [
      "Surface-area-to-volume ratio increases as particle size decreases",
      "Material density must become zero",
      "All atoms in the particle centre disappear",
      "The compound's formula changes with particle diameter"
    ],
    "correctIndex": 0,
    "answer": "For geometrically similar particles, surface area scales with length squared while volume scales with length cubed. Surface area per unit volume therefore rises as particle size decreases, increasing the fraction of atoms near the surface.",
    "optionExplanations": [
      "Decreasing characteristic size raises the surface-area-to-volume ratio.",
      "A higher surface fraction does not require bulk density to become zero.",
      "Grinding changes particle dimensions; it does not remove all central atoms.",
      "Particle size can change properties without changing the compound's chemical formula."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-054",
    "question": "At a binary eutectic composition, what occurs on slow cooling through the eutectic temperature?",
    "topic": "Materials chemistry",
    "level": "Undergraduate",
    "type": "Phase transformations",
    "difficulty": "Advanced",
    "options": [
      "Liquid transforms into two solid phases together",
      "A pure solid melts over a broad range",
      "The liquid becomes gas without solidification",
      "Only one solid phase can form"
    ],
    "correctIndex": 0,
    "answer": "At the eutectic composition and temperature, a liquid transforms into two solid phases simultaneously: L → α + β. For a binary eutectic system at fixed pressure, this is an invariant reaction at a single temperature.",
    "optionExplanations": [
      "The eutectic reaction converts one liquid into two solid phases at the eutectic temperature.",
      "A pure solid melting range is not the defining eutectic reaction.",
      "Vaporisation is not the eutectic solidification event.",
      "The eutectic reaction specifically produces two solid phases together."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-055",
    "question": "Which atmospheric transformation allows sulfur dioxide to contribute to acid deposition?",
    "topic": "Environmental chemistry",
    "level": "Undergraduate",
    "type": "Acid deposition",
    "difficulty": "Medium",
    "options": [
      "Oxidation to sulfuric acid or sulfate aerosol",
      "Reduction directly to elemental sulfur",
      "Conversion into methane by sunlight",
      "Precipitation unchanged as solid sulfur dioxide"
    ],
    "correctIndex": 0,
    "answer": "Sulfur dioxide is oxidised through gas-phase and aqueous pathways to sulfuric acid and sulfate aerosols. These acidic products can be deposited in wet or dry form and contribute to acidification.",
    "optionExplanations": [
      "Atmospheric oxidation converts SO₂ into sulfuric acid or sulfate species.",
      "Reduction to elemental sulfur is not the main atmospheric acid-deposition pathway.",
      "Photochemical conversion of SO₂ into methane is not a major or chemically reasonable pathway.",
      "SO₂ is a gas under ordinary atmospheric conditions and is not rained out unchanged as a solid."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-056",
    "question": "Which combination most strongly promotes photochemical smog formation in urban air?",
    "topic": "Environmental chemistry",
    "level": "Undergraduate",
    "type": "Photochemical smog",
    "difficulty": "Medium",
    "options": [
      "Sunlight together with nitrogen oxides and volatile organic compounds",
      "Darkness with pure nitrogen and argon",
      "Humidity without reactive emissions",
      "Oxygen-free air at low temperature"
    ],
    "correctIndex": 0,
    "answer": "Photochemical smog forms through sunlight-driven reactions involving nitrogen oxides and volatile organic compounds. These reactions generate ozone and other secondary oxidants, especially under stagnant atmospheric conditions.",
    "optionExplanations": [
      "Sunlight drives reactions of NOx and VOC mixtures that form secondary pollutants.",
      "Darkness suppresses key photochemical reactions, and nitrogen and argon are largely unreactive here.",
      "Humidity alone is insufficient; reactive precursor emissions are important.",
      "Oxygen is required for ozone formation, so oxygen-free air prevents this pathway."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-057",
    "question": "What does chemical oxygen demand (COD) estimate in a wastewater sample?",
    "topic": "Environmental chemistry",
    "level": "Undergraduate",
    "type": "Water analysis",
    "difficulty": "Medium",
    "options": [
      "Oxygen-equivalent amount needed to chemically oxidise oxidisable substances",
      "Exact dissolved-oxygen concentration",
      "Number of bacteria present",
      "Mass of suspended sand only"
    ],
    "correctIndex": 0,
    "answer": "COD estimates the oxygen equivalent needed to chemically oxidise substances using a specified strong oxidant and method. It is an indicator of oxidisable pollution, not a direct measurement of dissolved oxygen or microbial count.",
    "optionExplanations": [
      "COD expresses the chemical oxidant demand as an oxygen-equivalent amount.",
      "Dissolved oxygen is measured separately, for example with an oxygen probe or Winkler method.",
      "COD does not count bacteria; it quantifies oxidant demand under the test conditions.",
      "Dissolved and particulate oxidisable compounds can contribute, not only sand."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-058",
    "question": "Why can excess phosphate entering a freshwater lake cause eutrophication?",
    "topic": "Environmental chemistry",
    "level": "Undergraduate",
    "type": "Nutrient cycling",
    "difficulty": "Medium",
    "options": [
      "It can relieve nutrient limitation and stimulate algal growth",
      "It immediately sterilises the water",
      "It removes all dissolved nitrogen",
      "It prevents photosynthesis"
    ],
    "correctIndex": 0,
    "answer": "In many freshwater systems phosphorus is a limiting nutrient. Additional phosphate can stimulate algal and cyanobacterial growth; decomposition of this biomass may then deplete dissolved oxygen and harm aquatic organisms.",
    "optionExplanations": [
      "Phosphate addition can remove nutrient limitation and increase primary productivity.",
      "Phosphate does not sterilise lake water; it can support nutrient-dependent growth.",
      "Phosphate does not quantitatively remove all dissolved nitrogen from freshwater.",
      "Algal growth involves photosynthesis; phosphate does not universally prevent it."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-059",
    "question": "A hydrophobic organic pollutant has a high octanol-water partition coefficient. What does this suggest?",
    "topic": "Environmental chemistry",
    "level": "Undergraduate",
    "type": "Partitioning",
    "difficulty": "Advanced",
    "options": [
      "It preferentially partitions into organic phases and may bioaccumulate",
      "It must be highly soluble in pure water",
      "It cannot adsorb to organic matter",
      "It is chemically inert in every environment"
    ],
    "correctIndex": 0,
    "answer": "A high Kow indicates preference for a nonpolar organic phase over water. Such compounds may associate with organic matter and lipids, increasing sorption and bioaccumulation potential; metabolism and exposure pathways also matter.",
    "optionExplanations": [
      "High Kow indicates stronger partitioning into organic phases than water.",
      "High Kow generally signals hydrophobicity rather than high water solubility.",
      "Hydrophobic compounds commonly sorb to organic matter.",
      "Partition behaviour does not establish chemical inertness; reactivity depends on structure and conditions."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-060",
    "question": "Which species is consumed in the catalytic chlorine cycle that destroys stratospheric ozone?",
    "topic": "Environmental chemistry",
    "level": "Undergraduate",
    "type": "Atmospheric ozone",
    "difficulty": "Medium",
    "options": [
      "Ozone",
      "Carbon dioxide",
      "Nitrogen gas",
      "Water vapour only"
    ],
    "correctIndex": 0,
    "answer": "A chlorine radical reacts with ozone to form chlorine monoxide and oxygen; subsequent reactions regenerate chlorine radicals, allowing additional ozone molecules to be destroyed. Ozone is the target consumed in the cycle.",
    "optionExplanations": [
      "Ozone is converted into oxygen-containing products during the catalytic destruction cycle.",
      "Carbon dioxide is not the principal target of chlorine-catalysed ozone loss.",
      "Nitrogen gas is comparatively unreactive and is not the target species.",
      "Water vapour affects atmospheric chemistry but is not the ozone molecule consumed in this cycle."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-061",
    "question": "Why can activated carbon reduce dissolved concentrations of many hydrophobic organic pollutants?",
    "topic": "Environmental chemistry",
    "level": "Undergraduate",
    "type": "Adsorption",
    "difficulty": "Medium",
    "options": [
      "Its porous structure and high surface area adsorb many organic molecules",
      "It converts every dissolved metal ion into a gas",
      "It selectively removes chloride in all water samples",
      "It removes dissolved oxygen as its main function"
    ],
    "correctIndex": 0,
    "answer": "Activated carbon has a high surface area and porous structure that can adsorb many organic molecules, especially hydrophobic compounds. Performance depends on pore structure, pH, competing solutes, surface chemistry and pollutant properties.",
    "optionExplanations": [
      "Many hydrophobic organics bind effectively to activated-carbon surfaces and pores.",
      "Metal-ion removal depends on surface functional groups and speciation; it is not universal.",
      "Chloride is strongly hydrated and is not efficiently removed by ordinary activated carbon.",
      "Activated carbon is not primarily used to remove dissolved oxygen."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-062",
    "question": "Which ions are mainly responsible for temporary hardness in natural water?",
    "topic": "Environmental chemistry",
    "level": "Higher secondary",
    "type": "Water hardness",
    "difficulty": "Medium",
    "options": [
      "Ca²⁺ and Mg²⁺ associated with bicarbonate",
      "Na⁺ and K⁺ associated with chloride",
      "Fe³⁺ and Al³⁺ associated with nitrate",
      "H⁺ and OH⁻ in pure water"
    ],
    "correctIndex": 0,
    "answer": "Temporary hardness is mainly due to calcium and magnesium bicarbonates. Heating can decompose bicarbonates and precipitate carbonate-containing solids, reducing hardness under suitable conditions.",
    "optionExplanations": [
      "Calcium and magnesium bicarbonates are the principal source of temporary hardness.",
      "Sodium and potassium salts do not produce the usual Ca/Mg hardness effects.",
      "Iron and aluminium can affect water quality but do not define temporary hardness.",
      "Hydrogen and hydroxide ions in pure water do not explain natural water hardness."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-063",
    "question": "Why can zero-valent iron remediate some chlorinated organic contaminants in groundwater?",
    "topic": "Environmental chemistry",
    "level": "Undergraduate",
    "type": "Reductive remediation",
    "difficulty": "Advanced",
    "options": [
      "It donates electrons that can cause reductive dechlorination",
      "It oxidises every contaminant by visible light",
      "It neutralises all pollutants into salts",
      "It acts only as a physical sieve"
    ],
    "correctIndex": 0,
    "answer": "Zero-valent iron can donate electrons to certain chlorinated compounds, leading to reductive dechlorination and less chlorinated products. The pathway and by-products depend on contaminant structure, iron surface condition and water chemistry.",
    "optionExplanations": [
      "Iron acts as a reductant and transfers electrons that can remove chlorine substituents.",
      "This is chiefly a chemical reduction process, not visible-light photocatalysis.",
      "Dechlorination is a redox process and does not simply neutralise every pollutant into a salt.",
      "Adsorption may occur, but electron transfer is central to this remediation chemistry."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-064",
    "question": "Which change improves atom economy for a synthesis without changing the target molecule?",
    "topic": "Green chemistry",
    "level": "Undergraduate",
    "type": "Atom economy",
    "difficulty": "Medium",
    "options": [
      "Select a route that incorporates more reactant atoms into the desired product",
      "Use more excess reagent that becomes waste",
      "Add a protecting group that is later discarded",
      "Increase solvent volume"
    ],
    "correctIndex": 0,
    "answer": "Atom economy is the fraction of reactant mass incorporated into the desired product according to the balanced equation. A route that places more of the reactant atoms into the product has higher atom economy.",
    "optionExplanations": [
      "Incorporating a greater fraction of reactant atoms into the target increases atom economy.",
      "Excess reagent discarded after reaction increases material waste.",
      "A protecting group removed later contributes atoms that do not remain in the target product.",
      "Solvent volume does not change the stoichiometric atom economy of the reaction."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-065",
    "question": "A synthesis produces 60 g product from 100 g reactants charged; solvent is excluded. What is reaction mass efficiency?",
    "topic": "Green chemistry",
    "level": "Undergraduate",
    "type": "Mass efficiency",
    "difficulty": "Medium",
    "options": [
      "60%",
      "40%",
      "100%",
      "166.7%"
    ],
    "correctIndex": 0,
    "answer": "On the stated basis, reaction mass efficiency is product mass divided by reactant mass charged, multiplied by 100: 60/100 × 100 = 60%. It differs from theoretical atom economy.",
    "optionExplanations": [
      "60 g product divided by 100 g reactants gives 60%.",
      "40% is the fraction not present in isolated product, not the product mass efficiency.",
      "100% would require all charged reactant mass to appear in product.",
      "166.7% is the reciprocal ratio and cannot be the stated product-mass efficiency."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-066",
    "question": "When two solvents give comparable yield, which selection principle best fits green chemistry?",
    "topic": "Green chemistry",
    "level": "Undergraduate",
    "type": "Solvent selection",
    "difficulty": "Medium",
    "options": [
      "Prefer the less toxic and less environmentally persistent solvent",
      "Prefer highest volatility regardless of hazard",
      "Prefer a solvent that produces persistent halogenated waste",
      "Choose the solvent with the hardest disposal"
    ],
    "correctIndex": 0,
    "answer": "When performance is comparable, safer and less persistent solvents are preferred because they can reduce exposure and environmental burdens. Flammability, recovery energy and life-cycle impacts should also be considered.",
    "optionExplanations": [
      "Lower toxicity and persistence reduce potential harm when chemical performance is similar.",
      "High volatility can increase inhalation exposure and emissions.",
      "Persistent halogenated waste can create significant environmental burdens.",
      "Difficult disposal increases operational and environmental burden rather than improving sustainability."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-067",
    "question": "What is a major reason catalytic routes are often preferred to stoichiometric-reagent routes?",
    "topic": "Green chemistry",
    "level": "Undergraduate",
    "type": "Catalysis",
    "difficulty": "Medium",
    "options": [
      "Catalysts can be regenerated rather than consumed stoichiometrically",
      "Catalysts guarantee zero waste",
      "Catalysts always operate at room temperature",
      "Catalysts make reactions thermodynamically irreversible"
    ],
    "correctIndex": 0,
    "answer": "A catalyst participates in a reaction pathway but is regenerated overall, so less material may be required than with a stoichiometric reagent. Catalysis can improve selectivity and reduce waste but does not guarantee a waste-free process.",
    "optionExplanations": [
      "Regeneration can reduce the mass of stoichiometric reagents required.",
      "Catalysts can reduce waste but cannot guarantee zero waste in real processes.",
      "Many catalysts require elevated temperature or pressure; room-temperature operation is not universal.",
      "Catalysts change reaction rates, not the thermodynamic reversibility of a reaction."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-068",
    "question": "A biodegradable polymer comes from renewable feedstock but requires energy-intensive processing and contains a persistent additive. What is the best sustainability conclusion?",
    "topic": "Green chemistry",
    "level": "Undergraduate",
    "type": "Life-cycle assessment",
    "difficulty": "Advanced",
    "options": [
      "Assess the full life cycle; renewable feedstock alone is insufficient",
      "The polymer is automatically sustainable because it is biodegradable",
      "Processing energy can be ignored",
      "Additives do not matter if the polymer backbone biodegrades"
    ],
    "correctIndex": 0,
    "answer": "Sustainability must account for feedstock production, processing energy, use, additives and end-of-life conditions. Renewable origin or biodegradability alone does not establish that the complete product system is environmentally preferable.",
    "optionExplanations": [
      "Life-cycle stages and all product components matter, not only feedstock origin.",
      "Biodegradation depends on conditions, and other life-cycle impacts may outweigh it.",
      "Processing energy can contribute substantially to greenhouse-gas emissions and resource use.",
      "Persistent additives can remain in the environment even if the polymer backbone degrades."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-069",
    "question": "Why can a small-channel flow reactor improve thermal control for a fast exothermic reaction?",
    "topic": "Green chemistry",
    "level": "Undergraduate",
    "type": "Process intensification",
    "difficulty": "Medium",
    "options": [
      "High surface-area-to-volume ratio improves heat transfer",
      "It eliminates heat transfer",
      "It stores all reactants inside the reactor",
      "It always lowers the density of the mixture"
    ],
    "correctIndex": 0,
    "answer": "Small flow channels provide a high heat-transfer area relative to reacting volume. This can improve temperature control and reduce hot spots, although pressure drop, fouling and design limits must still be managed.",
    "optionExplanations": [
      "Small channels have high area per volume and can remove heat efficiently.",
      "Heat transfer is essential to controlling an exothermic process.",
      "Continuous systems feed reactants through the reactor rather than storing the entire charge.",
      "Density depends on composition and conditions and is not automatically lower in a flow reactor."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-070",
    "question": "A process produces 8 kg waste per 2 kg isolated product. What is its E-factor?",
    "topic": "Green chemistry",
    "level": "Undergraduate",
    "type": "Waste metrics",
    "difficulty": "Medium",
    "options": [
      "4",
      "0.25",
      "6",
      "10"
    ],
    "correctIndex": 0,
    "answer": "The E-factor is waste mass divided by product mass: 8 kg/2 kg = 4 kg waste per kilogram of product. The value depends on the defined accounting boundary.",
    "optionExplanations": [
      "Eight kilograms divided by two kilograms equals four.",
      "0.25 is the reciprocal product-to-waste ratio.",
      "Six is the difference in masses, not the E-factor ratio.",
      "Ten is the sum of waste and product masses, not waste per product."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-071",
    "question": "What photon condition is needed to excite an electron across a semiconductor band gap?",
    "topic": "Green chemistry",
    "level": "Undergraduate",
    "type": "Photocatalysis",
    "difficulty": "Advanced",
    "options": [
      "Photon energy at least equal to the band-gap energy",
      "Photon energy lower than every vibrational energy",
      "The material must be metallic with no band gap",
      "The photon must carry an electric charge"
    ],
    "correctIndex": 0,
    "answer": "A semiconductor absorbs photons with energy at least equal to its band gap, promoting an electron to the conduction band and leaving a hole. These carriers can drive surface redox reactions if they avoid recombination.",
    "optionExplanations": [
      "Band-to-band excitation requires photon energy at least as large as the band gap.",
      "The threshold for band excitation is set by the band gap, not by all vibrational energies.",
      "A conventional semiconductor photocatalyst relies on bands separated by a finite gap.",
      "Photons are electrically neutral; energy, not net charge, drives excitation."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-072",
    "question": "In beta-minus decay, what nuclear change occurs?",
    "topic": "Nuclear chemistry",
    "level": "Higher secondary",
    "type": "Beta decay",
    "difficulty": "Medium",
    "options": [
      "A neutron converts into a proton, so atomic number increases by one",
      "A proton converts into a neutron, so atomic number decreases by one",
      "Mass number decreases by four",
      "A helium-4 nucleus is emitted"
    ],
    "correctIndex": 0,
    "answer": "In beta-minus decay, a neutron becomes a proton while emitting an electron and an electron antineutrino. The mass number remains unchanged, while atomic number increases by one.",
    "optionExplanations": [
      "Neutron-to-proton conversion increases nuclear charge by one without changing mass number.",
      "Proton-to-neutron conversion is associated with electron capture or beta-plus processes.",
      "A decrease of four in mass number is characteristic of alpha emission.",
      "Emission of a helium-4 nucleus is alpha decay, not beta-minus decay."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-073",
    "question": "In alpha decay, how do the daughter's mass number and atomic number change?",
    "topic": "Nuclear chemistry",
    "level": "Higher secondary",
    "type": "Nuclear balancing",
    "difficulty": "Medium",
    "options": [
      "A decreases by 4 and Z decreases by 2",
      "A decreases by 2 and Z decreases by 4",
      "A is unchanged and Z decreases by 2",
      "A decreases by 4 and Z is unchanged"
    ],
    "correctIndex": 0,
    "answer": "An alpha particle is a helium-4 nucleus containing two protons and two neutrons. Its emission lowers the parent mass number by four and atomic number by two.",
    "optionExplanations": [
      "Removing two protons and two neutrons changes A by −4 and Z by −2.",
      "The mass and atomic changes are reversed in magnitude.",
      "The mass number decreases because two nucleons are emitted.",
      "Atomic number falls by two when two protons leave the nucleus."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-074",
    "question": "A radioisotope has a half-life of 1.0 billion years. A closed sample contains one-quarter of its initial parent atoms. How much time has elapsed?",
    "topic": "Nuclear chemistry",
    "level": "Undergraduate",
    "type": "Radiometric dating",
    "difficulty": "Medium",
    "options": [
      "2.0 billion years",
      "1.0 billion years",
      "0.5 billion years",
      "4.0 billion years"
    ],
    "correctIndex": 0,
    "answer": "One-quarter of the parent isotope remains after two half-lives: 100% → 50% → 25%. Two times the 1.0-billion-year half-life gives 2.0 billion years, assuming a closed system.",
    "optionExplanations": [
      "Two half-lives reduce the parent amount to one-quarter.",
      "One half-life would leave one-half of the original parent atoms.",
      "Half a half-life would leave more than half the original amount.",
      "Four half-lives would leave only one-sixteenth of the original parent amount."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-075",
    "question": "Which material is commonly effective for attenuating gamma radiation because of its high density and atomic number?",
    "topic": "Nuclear chemistry",
    "level": "Undergraduate",
    "type": "Radiation shielding",
    "difficulty": "Medium",
    "options": [
      "Lead",
      "Paper",
      "Thin aluminium foil",
      "Dry wood"
    ],
    "correctIndex": 0,
    "answer": "Gamma photons are penetrating electromagnetic radiation. Dense, high-atomic-number materials such as lead can provide useful attenuation per unit thickness; actual shielding design depends on photon energy and required dose reduction.",
    "optionExplanations": [
      "Lead is dense and has a high atomic number, making it useful for gamma attenuation.",
      "Paper is useful for stopping many alpha particles but provides little gamma shielding.",
      "Thin aluminium foil is generally insufficient for strong attenuation of penetrating gamma photons.",
      "Wood is comparatively low density and low atomic number, so it is less effective per unit thickness."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-076",
    "question": "Why is a radioisotope useful as a tracer for following an element through a process?",
    "topic": "Nuclear chemistry",
    "level": "Undergraduate",
    "type": "Radiotracers",
    "difficulty": "Medium",
    "options": [
      "Its emissions can be detected while its chemistry resembles that of stable isotopes",
      "It must react much faster than stable isotopes",
      "It changes the element during ordinary chemical reactions",
      "It forces the reaction to stop at equilibrium"
    ],
    "correctIndex": 0,
    "answer": "Radioisotopes of an element have nearly the same electronic structure and broadly similar chemical behaviour as its stable isotopes. Their emissions can be detected sensitively, allowing labelled atoms to be followed through a process.",
    "optionExplanations": [
      "Detectable emissions identify labelled atoms while isotope chemistry remains broadly similar.",
      "Radioactive decay rate does not mean the isotope must react chemically faster.",
      "Ordinary chemical reactions do not change an element into another; nuclear transformation is distinct.",
      "A tracer does not stop a reaction at equilibrium; it is used to follow material movement."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-077",
    "question": "What does a positive nuclear reaction Q-value mean when Q = (m_initial − m_final)c²?",
    "topic": "Nuclear chemistry",
    "level": "Undergraduate",
    "type": "Reaction energetics",
    "difficulty": "Advanced",
    "options": [
      "Energy is released",
      "Energy must be supplied",
      "Final products have greater total rest mass",
      "No mass-energy change occurs"
    ],
    "correctIndex": 0,
    "answer": "A positive Q-value means the final products have lower total rest mass than the initial system. The mass difference is released as kinetic energy and/or radiation, subject to conservation laws.",
    "optionExplanations": [
      "Positive Q means initial rest mass exceeds final rest mass and energy is released.",
      "An endothermic reaction has a negative Q-value under the stated convention.",
      "The final mass is lower, not higher, when Q is positive.",
      "Q = 0 would indicate no net mass-energy release under this convention."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-078",
    "question": "A decay constant is 0.010 day⁻¹. What is the approximate half-life?",
    "topic": "Nuclear chemistry",
    "level": "Undergraduate",
    "type": "Decay kinetics",
    "difficulty": "Medium",
    "options": [
      "69.3 days",
      "100 days",
      "10 days",
      "6.93 days"
    ],
    "correctIndex": 0,
    "answer": "Half-life is t₁/₂ = ln 2/λ. Substituting 0.693/0.010 day⁻¹ gives 69.3 days. Half-life is inversely proportional to the decay constant.",
    "optionExplanations": [
      "0.693 divided by 0.010 day⁻¹ gives 69.3 days.",
      "100 days is the reciprocal mean lifetime, not the half-life.",
      "10 days is too short by nearly a factor of seven.",
      "6.93 days is ten times shorter than the calculated half-life."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-079",
    "question": "Why is unreacted nitrogen and hydrogen recycled in the Haber process after ammonia separation?",
    "topic": "Industrial chemistry",
    "level": "Undergraduate",
    "type": "Ammonia synthesis",
    "difficulty": "Medium",
    "options": [
      "To improve overall feed utilisation when single-pass conversion is limited",
      "To increase the equilibrium constant",
      "To turn nitrogen into a catalyst",
      "To eliminate pressure control"
    ],
    "correctIndex": 0,
    "answer": "Equilibrium limits the single-pass conversion, leaving some nitrogen and hydrogen unreacted. Separating ammonia and recycling the remaining gases increases overall feed utilisation; purge streams can prevent inert accumulation.",
    "optionExplanations": [
      "Recycling gives unreacted gases another opportunity to react and raises overall feed conversion.",
      "Recycling does not change the equilibrium constant, which depends on temperature.",
      "Nitrogen remains a reactant and is not converted into a catalyst by recycling.",
      "Industrial synthesis still requires pressure, temperature and flow control."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-080",
    "question": "Why is SO₃ absorbed into concentrated sulfuric acid rather than directly into water in the contact process?",
    "topic": "Industrial chemistry",
    "level": "Undergraduate",
    "type": "Sulfuric acid manufacture",
    "difficulty": "Medium",
    "options": [
      "Direct hydration releases heat and forms a difficult-to-condense acid mist",
      "SO₃ is insoluble in sulfuric acid",
      "Water cannot react with SO₃",
      "Sulfuric acid decomposes immediately at room temperature"
    ],
    "correctIndex": 0,
    "answer": "Direct hydration of SO₃ releases substantial heat and produces a fine acid mist that is difficult to condense efficiently. Industrially, SO₃ is absorbed in concentrated sulfuric acid to form oleum, then diluted carefully.",
    "optionExplanations": [
      "Heat release and acid-mist formation make direct water absorption operationally difficult.",
      "SO₃ is absorbed by concentrated sulfuric acid to form oleum.",
      "SO₃ reacts readily with water to form sulfuric acid; controlled absorption is required.",
      "Sulfuric acid is stable at room temperature under ordinary storage conditions."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-081",
    "question": "What are the main products of electrolysis of concentrated aqueous sodium chloride in a membrane chlor-alkali cell?",
    "topic": "Industrial chemistry",
    "level": "Undergraduate",
    "type": "Chlor-alkali process",
    "difficulty": "Medium",
    "options": [
      "Chlorine, hydrogen and sodium hydroxide",
      "Sodium metal, oxygen and hydrochloric acid",
      "Chlorine, oxygen and sodium metal",
      "Hydrogen, sodium carbonate and chlorine dioxide"
    ],
    "correctIndex": 0,
    "answer": "Chloride is oxidised to chlorine at the anode. Water is reduced to hydrogen and hydroxide at the cathode. Sodium ions migrate through the membrane and combine with hydroxide to form sodium hydroxide.",
    "optionExplanations": [
      "Chlorine forms at the anode, hydrogen at the cathode, and NaOH accumulates in solution.",
      "Sodium metal is not deposited from aqueous brine; water is reduced at the cathode.",
      "Oxygen and sodium metal are not the principal products in a properly operated brine cell.",
      "Carbonate and chlorine dioxide are not the primary products of the membrane chlor-alkali process."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-082",
    "question": "Why is steam cracking performed at high temperature with short residence time and rapid quenching?",
    "topic": "Industrial chemistry",
    "level": "Undergraduate",
    "type": "Petrochemical cracking",
    "difficulty": "Medium",
    "options": [
      "To favour light alkenes while limiting secondary decomposition and coke",
      "To achieve low-temperature complete combustion",
      "To polymerise all hydrocarbons in the furnace",
      "To prevent carbon-carbon bond cleavage"
    ],
    "correctIndex": 0,
    "answer": "High temperature promotes radical cracking reactions that form smaller molecules such as ethene. Short residence time and rapid quenching limit secondary reactions that consume desired alkenes or form heavier by-products and coke.",
    "optionExplanations": [
      "Hot, brief conditions promote primary cracking, while quenching limits unwanted secondary reactions.",
      "Steam cracking is high-temperature pyrolysis, not low-temperature complete combustion.",
      "The aim is to form smaller unsaturated products, not polymerise all feed hydrocarbons.",
      "Carbon-carbon bond cleavage is central to cracking, so the process does not prevent it."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-083",
    "question": "A metal catalyst loses activity after prolonged exposure to sulfur-containing feed. What is a likely cause?",
    "topic": "Industrial chemistry",
    "level": "Undergraduate",
    "type": "Catalyst deactivation",
    "difficulty": "Advanced",
    "options": [
      "Sulfur species adsorb strongly and poison active sites",
      "The catalyst develops infinite surface area",
      "The equilibrium constant becomes zero",
      "Sulfur always increases turnover frequency"
    ],
    "correctIndex": 0,
    "answer": "Sulfur compounds can adsorb strongly on many metal surfaces and poison active sites. They block reactant access or alter surface chemistry, lowering activity until the poison is removed or the catalyst is regenerated or replaced.",
    "optionExplanations": [
      "Sulfur adsorption can poison active sites and suppress catalytic rate.",
      "Poisoning reduces accessible active sites rather than creating infinite surface area.",
      "Catalyst deactivation does not change the thermodynamic equilibrium constant.",
      "Sulfur can poison many catalysts; it does not universally enhance turnover frequency."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-084",
    "question": "Why does reactant concentration generally decrease along an ideal plug-flow reactor for a consuming reaction?",
    "topic": "Industrial chemistry",
    "level": "Undergraduate",
    "type": "Reactor balances",
    "difficulty": "Medium",
    "options": [
      "Reactant is consumed progressively as fluid moves downstream",
      "The fluid has no residence time",
      "The catalyst creates reactant from product everywhere",
      "Mass conservation does not apply inside reactors"
    ],
    "correctIndex": 0,
    "answer": "In a plug-flow reactor, fluid elements move through the reactor and react as they progress. For a reactant being consumed, the material balance predicts lower concentration downstream as conversion accumulates.",
    "optionExplanations": [
      "Ongoing reaction consumes reactant along the flow direction.",
      "Plug-flow elements have a finite residence time determined by reactor volume and flow.",
      "The catalyst changes reaction rate but does not automatically reverse product into reactant.",
      "Material balances and conservation laws apply to chemical reactors."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-085",
    "question": "Why is a pressure-relief system required on a vessel containing a gas-phase exothermic reaction?",
    "topic": "Industrial chemistry",
    "level": "Undergraduate",
    "type": "Process safety",
    "difficulty": "Medium",
    "options": [
      "It provides a controlled route to limit pressure during abnormal heat or gas generation",
      "It increases the reaction equilibrium constant",
      "It replaces all temperature monitoring",
      "It guarantees runaway reactions cannot occur"
    ],
    "correctIndex": 0,
    "answer": "An exothermic runaway can raise temperature, pressure, or vapour and gas generation. A properly designed relief system can limit vessel pressure by discharging to a safe system, but prevention and mitigation measures are also required.",
    "optionExplanations": [
      "A relief system can protect against overpressure associated with runaway heat release or gas generation.",
      "A relief device is an engineering safeguard and does not change equilibrium constants.",
      "Monitoring remains necessary for prevention and early detection; relief is not a substitute.",
      "Relief reduces overpressure consequences but cannot guarantee a runaway never occurs."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-086",
    "question": "A process feeds 100 kg h⁻¹ reactant at steady state. If 15 kg h⁻¹ leaves unreacted, what is the consumption rate?",
    "topic": "Industrial chemistry",
    "level": "Undergraduate",
    "type": "Material balance",
    "difficulty": "Medium",
    "options": [
      "85 kg h⁻¹",
      "115 kg h⁻¹",
      "100 kg h⁻¹",
      "15 kg h⁻¹"
    ],
    "correctIndex": 0,
    "answer": "At steady state with no accumulation or reactant generation, consumption equals feed minus unreacted outlet: 100 − 15 = 85 kg h⁻¹.",
    "optionExplanations": [
      "Subtracting 15 kg h⁻¹ unreacted material from the 100 kg h⁻¹ feed gives 85 kg h⁻¹ consumed.",
      "Adding the unreacted outlet to the feed is not the material balance.",
      "100 kg h⁻¹ is the feed rate; some reactant leaves unreacted.",
      "15 kg h⁻¹ is the unreacted outlet flow, not the amount consumed."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-087",
    "question": "Why can the cold-stream outlet temperature exceed the hot-stream outlet temperature in a counter-current heat exchanger?",
    "topic": "Industrial chemistry",
    "level": "Undergraduate",
    "type": "Heat exchange",
    "difficulty": "Advanced",
    "options": [
      "Opposite flow directions can sustain favourable local temperature differences",
      "Heat flows spontaneously from cold to hot",
      "The exchanger violates energy conservation",
      "Counter-current flow stops heat transfer at the outlet"
    ],
    "correctIndex": 0,
    "answer": "Counter-current flow lets the cold stream encounter progressively hotter regions of the hot stream. Its outlet can exceed the hot-stream outlet while remaining below the hot-stream inlet, without violating thermodynamics.",
    "optionExplanations": [
      "Opposing flow directions can sustain a favourable temperature gradient along the exchanger.",
      "Heat still flows locally from higher to lower temperature; spontaneous cold-to-hot transfer is not implied.",
      "Energy is conserved through the enthalpy balance of both streams.",
      "Counter-current flow is designed to maintain effective heat transfer, not stop it."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  },
  {
    "id": "daily-20270102-088",
    "question": "A thermocouple sends a temperature signal to a reactor controller. What does the controller primarily do with that signal?",
    "topic": "Industrial chemistry",
    "level": "Undergraduate",
    "type": "Process control",
    "difficulty": "Medium",
    "options": [
      "Compare measured temperature with a set point and adjust a manipulated variable",
      "Determine molecular structure of the catalyst",
      "Measure product purity without an analyser",
      "Change reaction enthalpy by electronic feedback"
    ],
    "correctIndex": 0,
    "answer": "A temperature-control loop compares the measured temperature with a set point. The controller adjusts a manipulated variable, such as coolant flow or heating duty, to reduce the temperature error.",
    "optionExplanations": [
      "Feedback compares measurement with a set point and adjusts a process variable.",
      "A thermocouple measures temperature, not molecular structure.",
      "Product purity requires an analytical measurement; a temperature sensor does not directly assay composition.",
      "Control changes process conditions but does not alter intrinsic reaction enthalpy through electronics."
    ],
    "origin": "ChemAtlas original curated questions — 2027-01-02"
  }
];
const stop=new Set(["which","what","when","where","why","how","the","a","an","and","or","of","to","in","on","at","for","from","with","is","are","was","were","by","as","if","that","this","than","into","after","before","during","while","under","same","given","using","used","expected","most","likely","does","do","has","have","had","will","would","could","should"]);
const norm=s=>String(s||"").normalize("NFKC").toLowerCase().replace(/[’‘]/g,"'").replace(/[^\p{L}\p{N}]+/gu," ").trim().replace(/\s+/g," ");
const tokens=s=>new Set(norm(s).split(" ").filter(w=>w.length>1&&!stop.has(w)));
const near=(a,b)=>{if(norm(a.question)===norm(b.question))return true;if(a.topic!==b.topic)return false;const A=tokens(a.question),B=tokens(b.question);if(A.size<5||B.size<5)return false;let n=0;for(const w of A)if(B.has(w))n++;return n/(A.size+B.size-n)>=0.84;};
const existing=window.ChemAtlasNewQuestions||[],accepted=[];let invalid=0,duplicate=0,nearDuplicate=0;
for(const q of candidates){const opts=Array.isArray(q.options)?q.options.map(x=>String(x??"").normalize("NFKC").toLowerCase().replace(/\s+/g," ").trim()):[];const valid=!!q.topic&&!!q.level&&!!q.difficulty&&!!q.type&&opts.length===4&&opts.every(Boolean)&&new Set(opts).size===4&&Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<4&&String(q.answer||"").trim().length>=80&&Array.isArray(q.optionExplanations)&&q.optionExplanations.length===4&&q.optionExplanations.every(x=>String(x||"").trim().length>=40);if(!valid){invalid++;continue;}if(existing.some(x=>norm(x.question)===norm(q.question))||accepted.some(x=>norm(x.question)===norm(q.question))){duplicate++;continue;}if(existing.some(x=>near(x,q))||accepted.some(x=>near(x,q))){nearDuplicate++;continue;}accepted.push(q);}
window.ChemAtlasDailyBatchBReport={candidateCount:candidates.length,acceptedCount:accepted.length,invalidCount:invalid,duplicateCount:duplicate,nearDuplicateCount:nearDuplicate};window.ChemAtlasNewQuestions=existing.concat(accepted);
})();
