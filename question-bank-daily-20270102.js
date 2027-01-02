(function(){
"use strict";
const candidates=[
  {
    "id": "daily-20270102-001",
    "question": "At 298 K, two non-degenerate molecular conformations differ in energy by 2.48 kJ mol⁻¹. What is the approximate equilibrium population ratio of the higher-energy state to the lower-energy state?",
    "topic": "Statistical thermodynamics",
    "level": "Undergraduate",
    "type": "Calculation",
    "difficulty": "Advanced",
    "options": [
      "0.368",
      "0.135",
      "1.00",
      "2.72"
    ],
    "correctIndex": 0,
    "answer": "Use the Boltzmann relation N₂/N₁ = exp(−ΔE/RT). Here RT = 8.314 × 298 = 2478 J mol⁻¹, which is approximately 2.48 kJ mol⁻¹. Thus ΔE/RT is about 1 and the population ratio is e⁻¹ ≈ 0.368. The higher-energy state is less populated, but it is not absent.",
    "optionExplanations": [
      "Correct. The energy separation is approximately RT, so the ratio is exp(−1), about 0.368.",
      "This is close to exp(−2); it would correspond to an energy gap of about 2RT, not RT.",
      "A ratio of one would require equal energies for non-degenerate states at equilibrium.",
      "This is exp(+1), which reverses the ratio and incorrectly makes the higher-energy state more populated."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-002",
    "question": "A two-phase alloy contains 40 wt% component B. At the temperature of interest, the tie-line ends are α = 20 wt% B and β = 80 wt% B. What fraction of the alloy is the α phase by mass?",
    "topic": "Phase equilibria and phase diagrams",
    "level": "Undergraduate",
    "type": "Phase-diagram calculation",
    "difficulty": "Advanced",
    "options": [
      "2/3",
      "1/3",
      "1/2",
      "4/5"
    ],
    "correctIndex": 0,
    "answer": "Apply the lever rule. The α fraction is (Cβ − C₀)/(Cβ − Cα) = (80 − 40)/(80 − 20) = 40/60 = 2/3. The β fraction is the complementary 1/3. The compositions and overall composition must all be read on the same mass-fraction basis.",
    "optionExplanations": [
      "Correct. The opposite tie-line arm, from the overall composition to the β endpoint, gives the α fraction: 2/3.",
      "This is the β fraction, not the α fraction; it comes from the other lever arm.",
      "Equal phase fractions would require the overall composition to lie midway between the tie-line endpoints, at 50 wt% B.",
      "Four-fifths is not obtained from either lever arm and does not satisfy the phase mass balance."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-003",
    "question": "An ideal step-growth polymerisation uses equimolar quantities of two difunctional monomers. If functional-group conversion is 0.98 and cyclisation is negligible, what number-average degree of polymerisation is predicted?",
    "topic": "Polymer science",
    "level": "Undergraduate",
    "type": "Polymerisation calculation",
    "difficulty": "Advanced",
    "options": [
      "50",
      "25",
      "98",
      "100"
    ],
    "correctIndex": 0,
    "answer": "For an ideal, stoichiometrically balanced step-growth system, Carothers' equation is Xₙ = 1/(1 − p). With p = 0.98, Xₙ = 1/0.02 = 50. This result assumes equal functional-group stoichiometry, equal reactivity and negligible cyclisation; a stoichiometric imbalance would lower the achievable degree of polymerisation.",
    "optionExplanations": [
      "Correct. At 98% conversion, 1 − p = 0.02, giving Xₙ = 50 under the stated ideal assumptions.",
      "25 would correspond to a conversion of 0.96 in the same ideal model.",
      "Conversion is 0.98, but degree of polymerisation is not numerically equal to percent conversion.",
      "100 would require p = 0.99, not 0.98, in the ideal balanced system."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-004",
    "question": "A synthesis produces 120 kg of desired product and 30 kg of non-product waste. The stated waste figure excludes water that is recovered and reused. What is the E-factor on this basis?",
    "topic": "Green chemistry",
    "level": "Undergraduate",
    "type": "Green-metrics calculation",
    "difficulty": "Medium",
    "options": [
      "0.25",
      "0.40",
      "4.0",
      "150"
    ],
    "correctIndex": 0,
    "answer": "The E-factor is the mass of waste divided by the mass of desired product. Here E = 30/120 = 0.25 kg waste per kg product. The question defines the accounting boundary by excluding recovered process water; comparisons are meaningful only when the same waste-accounting convention is used.",
    "optionExplanations": [
      "Correct. Dividing 30 kg of counted waste by 120 kg of product gives 0.25.",
      "0.40 reverses the numerator and denominator: 120/30 = 4, not 0.40.",
      "4.0 is the product-to-waste ratio, the inverse of the E-factor.",
      "150 kg is the sum of product and waste, not a waste-to-product ratio."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-005",
    "question": "As more atmospheric CO₂ dissolves in seawater, which change directly contributes to lower carbonate-ion concentration and reduced calcium-carbonate saturation?",
    "topic": "Environmental chemistry",
    "level": "Undergraduate",
    "type": "Equilibrium reasoning",
    "difficulty": "Medium",
    "options": [
      "H⁺ converts CO₃²⁻ into HCO₃⁻",
      "OH⁻ converts HCO₃⁻ into CO₃²⁻ at a faster rate",
      "Dissolved CO₂ removes calcium ions by forming calcium gas",
      "The carbonate ion is oxidised to elemental carbon"
    ],
    "correctIndex": 0,
    "answer": "Dissolved CO₂ participates in the carbonate equilibria and increases hydrogen-ion concentration. Added H⁺ reacts with carbonate, CO₃²⁻ + H⁺ ⇌ HCO₃⁻, lowering the carbonate-ion concentration. Since carbonate availability is important for CaCO₃ formation, this shift can reduce saturation state. Other ocean processes also influence the final response.",
    "optionExplanations": [
      "Correct. Protonation converts carbonate into bicarbonate, decreasing the carbonate-ion concentration available for CaCO₃ formation.",
      "This reaction direction would consume HCO₃⁻ to make more carbonate and is favoured by higher, not lower, pH.",
      "Calcium carbonate is an ionic solid; calcium ions are not removed by forming a gaseous calcium species.",
      "This is not a redox conversion. The central process is acid-base speciation within the carbonate system."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-006",
    "question": "A laboratory feeds uniformly ¹³C-labelled glucose to a cell culture and later detects ¹³C in lactate. Which conclusion is justified by this observation alone?",
    "topic": "Isotope chemistry",
    "level": "Undergraduate",
    "type": "Tracer-data interpretation",
    "difficulty": "Advanced",
    "options": [
      "Carbon from the labelled glucose has entered the lactate pool, but the observation alone does not identify every enzyme step",
      "The label proves that lactate was produced by one unique pathway and no alternative route exists",
      "The carbon isotope must have changed into a different element during metabolism",
      "The result proves that every carbon atom in every lactate molecule came from the labelled glucose"
    ],
    "correctIndex": 0,
    "answer": "Detection of ¹³C in lactate supports transfer of carbon derived from the labelled glucose into the measured lactate pool. It does not, by itself, uniquely establish the complete pathway, exclude metabolic scrambling, or show that every lactate molecule was labelled. Isotopomer patterns, time courses and pathway-specific perturbations provide stronger mechanistic evidence.",
    "optionExplanations": [
      "Correct. The label demonstrates carbon transfer into lactate, while additional experiments are needed to resolve the pathway and quantify mixing.",
      "A labelled product does not uniquely identify all intermediate reactions; multiple pathways and exchange processes may contribute.",
      "Isotope tracing follows nuclei of the same element. Carbon-13 remains carbon-13 during ordinary metabolism.",
      "A detectable labelled fraction does not imply that every molecule, or every carbon position, is labelled."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-007",
    "question": "A radioactive sample has a half-life of 8 hours. What percentage of the original undecayed nuclei remains after 24 hours?",
    "topic": "Nuclear chemistry",
    "level": "Higher secondary",
    "type": "Radioactive-decay calculation",
    "difficulty": "Medium",
    "options": [
      "12.5%",
      "25%",
      "6.25%",
      "37.5%"
    ],
    "correctIndex": 0,
    "answer": "Twenty-four hours is three half-lives. The remaining fraction is (1/2)³ = 1/8 = 0.125, or 12.5%. This describes the expected fraction of undecayed nuclei in a sufficiently large sample; individual decay events are random.",
    "optionExplanations": [
      "Correct. Three half-lives leave 1/8 of the original nuclei, which is 12.5%.",
      "25% is the fraction remaining after two half-lives, or 16 hours.",
      "6.25% is the fraction remaining after four half-lives, or 32 hours.",
      "37.5% does not follow the repeated halving relation for three half-lives."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-008",
    "question": "For the octahedral complex [Fe(CN)₆]⁴⁻, which d-orbital occupancy is expected in the usual strong-field, low-spin description?",
    "topic": "Coordination chemistry",
    "level": "Undergraduate",
    "type": "Ligand-field reasoning",
    "difficulty": "Advanced",
    "options": [
      "t₂g⁶ e_g⁰",
      "t₂g⁴ e_g²",
      "t₂g⁵ e_g¹",
      "t₂g³ e_g³"
    ],
    "correctIndex": 0,
    "answer": "Six cyanide ligands contribute a total charge of −6. Since the complex charge is −4, iron is in the +2 oxidation state and is d⁶. CN⁻ is a strong-field ligand in the usual octahedral model, so the six d electrons pair in the lower-energy t₂g set, giving t₂g⁶e_g⁰.",
    "optionExplanations": [
      "Correct. Fe(II) is d⁶, and the strong octahedral field gives the low-spin t₂g⁶e_g⁰ arrangement.",
      "t₂g⁴e_g² is the high-spin d⁶ arrangement, not the low-spin strong-field result.",
      "t₂g⁵e_g¹ contains only six electrons but represents an intermediate occupancy not predicted by the stated low-spin model.",
      "t₂g³e_g³ has six electrons but places too many in the higher-energy e_g orbitals for this strong-field low-spin case."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-009",
    "question": "In an infrared spectrum, the C–O stretching band is measured again after replacing ¹²C with ¹³C while keeping the bond environment approximately unchanged. What shift is expected?",
    "topic": "Molecular spectroscopy",
    "level": "Undergraduate",
    "type": "Spectroscopic interpretation",
    "difficulty": "Advanced",
    "options": [
      "The stretching frequency decreases because the reduced mass increases",
      "The stretching frequency increases because the reduced mass increases",
      "The stretching frequency is unchanged because the bond order is unchanged",
      "The stretching band disappears because ¹³C is not infrared-active"
    ],
    "correctIndex": 0,
    "answer": "In the harmonic-oscillator approximation, vibrational frequency is proportional to √(k/μ), where k is the force constant and μ is the reduced mass. Replacing ¹²C with heavier ¹³C increases μ while leaving the force constant approximately similar, so the stretching frequency decreases. The isotope substitution shifts the band rather than making the vibration IR-inactive.",
    "optionExplanations": [
      "Correct. A larger reduced mass lowers the vibrational frequency when the force constant is approximately unchanged.",
      "A larger reduced mass lowers, rather than raises, the harmonic vibrational frequency.",
      "The reduced mass changes even when the bonding environment and approximate force constant do not.",
      "¹³C-containing bonds can have IR-active vibrations; isotope substitution generally shifts the frequency rather than erasing the band."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-010",
    "question": "In a chromatographic run, an analyte has retention time tᵣ = 7.5 min and the unretained marker has tₘ = 2.5 min. What is the retention factor k?",
    "topic": "Chromatographic science",
    "level": "Undergraduate",
    "type": "Chromatography calculation",
    "difficulty": "Medium",
    "options": [
      "2.0",
      "3.0",
      "0.4",
      "5.0"
    ],
    "correctIndex": 0,
    "answer": "The retention factor is k = (tᵣ − tₘ)/tₘ. Substituting the values gives (7.5 − 2.5)/2.5 = 5.0/2.5 = 2.0. The factor is dimensionless and describes retention relative to the mobile-phase hold-up time.",
    "optionExplanations": [
      "Correct. The adjusted retention time is 5.0 min, and 5.0/2.5 = 2.0.",
      "3.0 is the ratio tᵣ/tₘ, which is not the retention factor because the hold-up time must first be subtracted.",
      "0.4 is tₘ/tᵣ, the reciprocal of the raw time ratio, not the retention factor.",
      "5.0 min is the adjusted retention time, but k is dimensionless after division by tₘ."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-011",
    "question": "A material shows an endothermic peak in differential scanning calorimetry during heating, while thermogravimetric analysis shows no measurable mass loss over the same interval. Which interpretation is most consistent with both observations?",
    "topic": "Thermal analysis",
    "level": "Undergraduate",
    "type": "Instrumental-data interpretation",
    "difficulty": "Medium",
    "options": [
      "A physical transition such as melting is plausible",
      "The peak must be caused by complete volatilisation of the sample",
      "The result proves that a chemical decomposition released a large amount of gas",
      "No thermal event can occur unless the sample loses mass"
    ],
    "correctIndex": 0,
    "answer": "DSC detects heat-flow differences, so an endothermic peak can arise from melting or another physical transition. TGA measures mass change; the absence of a corresponding mass loss argues against a transition dominated by evaporation or gas-releasing decomposition over that interval. The combined data support a physical event, although other measurements may be needed to identify it conclusively.",
    "optionExplanations": [
      "Correct. Melting absorbs heat but does not require the sample to lose mass.",
      "Complete volatilisation would ordinarily produce a substantial TGA mass decrease.",
      "Gas-releasing decomposition usually causes a mass change; the stated TGA trace does not support that explanation.",
      "A thermal event can change enthalpy or structure without changing the sample's mass."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-012",
    "question": "A geometry optimisation finds a stationary molecular structure with exactly one imaginary vibrational frequency. In a conventional harmonic-frequency analysis, what does this most strongly indicate?",
    "topic": "Computational chemistry",
    "level": "Undergraduate",
    "type": "Computational-chemistry reasoning",
    "difficulty": "Advanced",
    "options": [
      "A first-order saddle point, consistent with a transition-state candidate",
      "A confirmed global minimum on the potential-energy surface",
      "A structure with no curvature in every direction",
      "A numerical result that is automatically invalid"
    ],
    "correctIndex": 0,
    "answer": "A local minimum has positive curvature along all vibrational coordinates and therefore no imaginary vibrational frequencies in the ideal harmonic analysis. A first-order saddle point has one negative-curvature direction, represented by one imaginary frequency, and is a transition-state candidate. The associated normal mode and connectivity must still be inspected to confirm the intended reaction path.",
    "optionExplanations": [
      "Correct. One imaginary mode is the signature expected for a first-order saddle point and a transition-state candidate.",
      "A minimum should not have an imaginary vibrational mode in a properly converged harmonic analysis.",
      "One imaginary frequency represents a specific negative-curvature direction, not zero curvature in every direction.",
      "The result can be chemically meaningful; it requires mode inspection and pathway verification rather than automatic rejection."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-013",
    "question": "A reaction becomes about five times slower when a hydrogen atom at the bond being broken is replaced by deuterium. What is the most appropriate interpretation of this primary kinetic isotope effect?",
    "topic": "Chemical kinetics",
    "level": "Undergraduate",
    "type": "Kinetic-isotope-effect reasoning",
    "difficulty": "Advanced",
    "options": [
      "Cleavage of that C–H or X–H bond is significantly involved in the rate-controlling transition state",
      "The isotope substitution changed the element from hydrogen to carbon",
      "The reaction mechanism must be diffusion-controlled",
      "The measured rate difference proves the entire mechanism without further evidence"
    ],
    "correctIndex": 0,
    "answer": "A primary kinetic isotope effect can arise because a bond to hydrogen is weakened or broken along the rate-controlling reaction coordinate. Deuterium changes the vibrational zero-point energies and often makes cleavage slower, producing kH/kD greater than one. A ratio near five is consistent with substantial bond involvement, but isotope effects alone do not establish every step of a mechanism.",
    "optionExplanations": [
      "Correct. A substantial primary isotope effect supports involvement of the labelled bond in the rate-controlling transition state.",
      "Deuterium is an isotope of hydrogen, not a different element; its atomic number is unchanged.",
      "A large primary isotope effect is evidence about bond vibrational changes and is not, by itself, a signature of diffusion control.",
      "Kinetic isotope effects constrain mechanistic interpretation but should be combined with other kinetic and structural evidence."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-014",
    "question": "For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), a mixture at a fixed temperature has Qₚ smaller than Kₚ. Which net change occurs as the system moves toward equilibrium?",
    "topic": "Chemical equilibrium",
    "level": "Higher secondary",
    "type": "Equilibrium-direction reasoning",
    "difficulty": "Medium",
    "options": [
      "More NH₃ forms as the reaction proceeds in the forward direction",
      "NH₃ decomposes until its partial pressure becomes zero",
      "The system shifts in the reverse direction to increase Qₚ further",
      "The reaction stops immediately because Qₚ is not equal to Kₚ"
    ],
    "correctIndex": 0,
    "answer": "When Qₚ is smaller than Kₚ, the current product-to-reactant ratio is below its equilibrium value. The net reaction therefore proceeds forward, consuming N₂ and H₂ and forming NH₃, which raises Qₚ toward Kₚ. Equilibrium is reached when Qₚ = Kₚ, not when either reactant or product is necessarily exhausted.",
    "optionExplanations": [
      "Correct. Forward reaction increases the numerator relative to the denominator and moves Qₚ toward Kₚ.",
      "Complete decomposition would lower the product amount and move Qₚ farther below Kₚ.",
      "The reverse direction would decrease Qₚ, worsening the difference from Kₚ.",
      "A mixture can react whenever Qₚ differs from Kₚ; the sign of the difference determines the net direction."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-015",
    "question": "A buffer initially contains 0.100 mol HA and 0.100 mol A⁻. After adding 0.010 mol HCl, assume complete neutralisation of A⁻ and negligible volume change. If pKₐ = 4.76, what is the approximate pH?",
    "topic": "Ionic equilibrium",
    "level": "Higher secondary",
    "type": "Buffer calculation",
    "difficulty": "Advanced",
    "options": [
      "4.67",
      "4.76",
      "4.85",
      "5.76"
    ],
    "correctIndex": 0,
    "answer": "The added H⁺ consumes A⁻: A⁻ + H⁺ → HA. The new amounts are 0.090 mol A⁻ and 0.110 mol HA. Henderson–Hasselbalch gives pH = 4.76 + log(0.090/0.110) = 4.76 + log(0.818) ≈ 4.67. The assumption of negligible volume change means the mole ratio can be used directly.",
    "optionExplanations": [
      "Correct. The acid-to-base ratio becomes 0.110/0.090, so pH falls to about 4.67.",
      "The pH would remain at pKₐ only if the conjugate-base and acid amounts stayed equal.",
      "Adding strong acid lowers the A⁻/HA ratio; the pH therefore should not rise above the initial pKₐ.",
      "5.76 would require an A⁻/HA ratio of ten, which is not the final buffer composition."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-016",
    "question": "A copper concentration cell at 25 °C is written Cu(s)|Cu²⁺(0.10 M)||Cu²⁺(1.0 M)|Cu(s). Using ideal behaviour, what is the cell potential magnitude?",
    "topic": "Electroanalytical chemistry",
    "level": "Undergraduate",
    "type": "Nernst-equation calculation",
    "difficulty": "Advanced",
    "options": [
      "0.0296 V",
      "0.0592 V",
      "0.118 V",
      "0.296 V"
    ],
    "correctIndex": 0,
    "answer": "For a concentration cell with the same redox couple, E = (0.0592/n) log(C_high/C_low) at 25 °C. Here n = 2 and the concentration ratio is 10, so E = (0.0592/2) × 1 = 0.0296 V. The more concentrated Cu²⁺ half-cell is the cathode under the stated cell arrangement.",
    "optionExplanations": [
      "Correct. The divalent copper couple gives 0.0592/2 V per decade of concentration ratio.",
      "0.0592 V omits the division by n = 2 for the Cu²⁺/Cu reaction.",
      "0.118 V doubles the correct value rather than dividing by two.",
      "0.296 V is ten times the correct concentration-cell potential for a one-decade ratio."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-017",
    "question": "In the decomposition 2H₂O₂ → 2H₂O + O₂, why is hydrogen peroxide undergoing disproportionation?",
    "topic": "Redox chemistry",
    "level": "Higher secondary",
    "type": "Oxidation-state analysis",
    "difficulty": "Medium",
    "options": [
      "Oxygen from H₂O₂ is both reduced to −2 in water and oxidised to 0 in O₂",
      "Hydrogen is oxidised from +1 to +2 while oxygen stays unchanged",
      "Oxygen is only reduced, and a separate reagent is the oxidising agent",
      "The reaction is an acid-base neutralisation with no oxidation-state change"
    ],
    "correctIndex": 0,
    "answer": "Oxygen has oxidation state −1 in H₂O₂. In H₂O it becomes −2, so that portion is reduced; in O₂ it becomes 0, so that portion is oxidised. The same reactant contains the element that undergoes both changes, which is the defining feature of disproportionation.",
    "optionExplanations": [
      "Correct. Oxygen in the same reactant is converted into two products with oxidation states −2 and 0.",
      "Hydrogen remains at +1 in both hydrogen peroxide and water; it is not oxidised to +2.",
      "Oxygen undergoes both reduction and oxidation, so it is not only reduced.",
      "The oxidation states of oxygen change, making this a redox reaction rather than a simple acid-base neutralisation."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-018",
    "question": "In an E2 elimination on a substituted cyclohexane, which arrangement of the leaving group and β-hydrogen most directly permits the required anti-periplanar geometry?",
    "topic": "Reaction mechanisms",
    "level": "Higher secondary",
    "type": "Conformational-mechanism analysis",
    "difficulty": "Advanced",
    "options": [
      "Both are axial and trans to one another in the reactive chair conformation",
      "Both are equatorial on the same side of the ring",
      "The β-hydrogen is axial while the leaving group is equatorial",
      "The leaving group and β-hydrogen are syn-periplanar"
    ],
    "correctIndex": 0,
    "answer": "For the usual cyclohexane E2 pathway, the leaving group and β-hydrogen must be anti-periplanar. This is achieved by a trans-diaxial arrangement in a chair conformation: both substituents are axial and lie on opposite faces. A ring flip may be required to place the leaving group axial, and substitution patterns can therefore affect the available reactive conformation.",
    "optionExplanations": [
      "Correct. The trans-diaxial arrangement provides the required anti-periplanar geometry in a cyclohexane chair.",
      "Two equatorial groups do not provide the required anti-periplanar alignment.",
      "An axial and an equatorial bond are not aligned in the required trans-diaxial geometry.",
      "Syn-periplanar alignment is not the usual geometric requirement for a concerted E2 elimination."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-019",
    "question": "A chiral product mixture contains 90% of one enantiomer and 10% of the other. What is the enantiomeric excess (ee)?",
    "topic": "Asymmetric synthesis",
    "level": "Undergraduate",
    "type": "Stereochemical calculation",
    "difficulty": "Medium",
    "options": [
      "80%",
      "90%",
      "10%",
      "100%"
    ],
    "correctIndex": 0,
    "answer": "Enantiomeric excess is the difference between the percentages of the major and minor enantiomers: ee = 90% − 10% = 80%. The major enantiomer is present in excess by 80 percentage points; this does not mean the product is 80% chemically pure with respect to all possible impurities.",
    "optionExplanations": [
      "Correct. Subtracting the minor enantiomer fraction from the major gives 80% ee.",
      "90% is the percentage of the major enantiomer, not the difference between the two enantiomers.",
      "10% is the minor-enantiomer fraction and is not the enantiomeric excess.",
      "100% ee would require only one enantiomer to be present."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-020",
    "question": "During electrophilic aromatic substitution of nitrobenzene, which ring position is generally favoured for attack by a new electrophile?",
    "topic": "Aromatic substitution chemistry",
    "level": "Undergraduate",
    "type": "Regioselectivity reasoning",
    "difficulty": "Medium",
    "options": [
      "Meta",
      "Ortho",
      "Para",
      "All three positions are equally activated"
    ],
    "correctIndex": 0,
    "answer": "The nitro group withdraws electron density strongly by inductive and resonance effects, deactivating the ring. In the ortho- and para-attack sigma complexes, important resonance contributors place positive charge adjacent to or on the carbon bearing the electron-withdrawing substituent, which is especially destabilising. Meta attack avoids those particular destabilised contributors, so the nitro group is meta-directing.",
    "optionExplanations": [
      "Correct. The nitro substituent is strongly deactivating and meta-directing in electrophilic aromatic substitution.",
      "Ortho attack gives particularly unfavourable sigma-complex contributors near the electron-withdrawing nitro group.",
      "Para attack has the same key destabilising resonance issue as ortho attack.",
      "The directing effect is not equal at all positions because the nitro group changes the stability of the possible sigma complexes."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-021",
    "question": "A solution has absorbance 0.60 in a 2.0 cm cuvette. At the same concentration and wavelength, what absorbance is expected in a 0.50 cm cuvette if Beer–Lambert behaviour holds?",
    "topic": "Analytical chemistry",
    "level": "Higher secondary",
    "type": "Beer–Lambert calculation",
    "difficulty": "Medium",
    "options": [
      "0.15",
      "0.30",
      "0.60",
      "2.40"
    ],
    "correctIndex": 0,
    "answer": "Beer–Lambert law is A = εlc. With concentration, molar absorptivity and wavelength unchanged, absorbance is proportional to path length. The new path length is one quarter of 2.0 cm, so A = 0.60 × (0.50/2.0) = 0.15. The result assumes the instrument and sample remain within the linear working range.",
    "optionExplanations": [
      "Correct. The path length falls to one quarter, so the absorbance also falls to one quarter.",
      "0.30 would correspond to halving the original path length to 1.0 cm.",
      "The absorbance changes with path length under Beer–Lambert conditions; it is not constant here.",
      "2.40 would require a path length four times the original, not one quarter of it."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-022",
    "question": "In an HPLC separation, two analytes have retention factors k′₁ = 2.0 and k′₂ = 3.2, with analyte 2 eluting later. What is the selectivity factor α?",
    "topic": "Chromatographic science",
    "level": "Undergraduate",
    "type": "Chromatography calculation",
    "difficulty": "Medium",
    "options": [
      "1.6",
      "0.625",
      "5.2",
      "1.2"
    ],
    "correctIndex": 0,
    "answer": "For two retained peaks, the selectivity factor is α = k′₂/k′₁ when analyte 2 is the more retained compound. Thus α = 3.2/2.0 = 1.6. The value is dimensionless and greater than one by this ordering convention; it quantifies relative retention, not peak efficiency or resolution by itself.",
    "optionExplanations": [
      "Correct. The later analyte has the larger retention factor, so α = 3.2/2.0 = 1.6.",
      "0.625 is the reciprocal ratio, which would place the analytes in the opposite order.",
      "5.2 is the sum of the two retention factors, not their ratio.",
      "1.2 is their difference, which is not the definition of the selectivity factor."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-023",
    "question": "A square-planar Pd(0) complex undergoes oxidative addition of H₂ to form a Pd(II) dihydride. Which paired change is expected in the formal electron-counting description?",
    "topic": "Organometallic chemistry",
    "level": "Undergraduate",
    "type": "Organometallic mechanism",
    "difficulty": "Advanced",
    "options": [
      "The metal oxidation state rises by two and the coordination number increases by two",
      "The metal oxidation state falls by two and the coordination number decreases by two",
      "The oxidation state is unchanged because H₂ is neutral, and the coordination number is unchanged",
      "The metal is reduced while two hydride ligands are oxidised to protons"
    ],
    "correctIndex": 0,
    "answer": "In oxidative addition, the H–H bond is cleaved and two hydride ligands bind to the metal. Each hydride is treated as an anionic ligand in formal oxidation-state counting, so Pd(0) becomes Pd(II). Two new metal–ligand bonds are formed, increasing the coordination number by two in the simple case described.",
    "optionExplanations": [
      "Correct. Two anionic hydrides increase the formal metal oxidation state by two and add two coordination sites.",
      "This describes reductive elimination, the reverse formal change.",
      "Although H₂ is neutral overall, its oxidative addition forms two anionic hydride ligands and changes the metal's formal oxidation state.",
      "The metal is oxidised in oxidative addition; the hydride ligands are not counted as protons in this product."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-024",
    "question": "During discharge of a conventional lithium-ion cell, which description of charge transport is correct?",
    "topic": "Electrochemical energy storage",
    "level": "Undergraduate",
    "type": "Electrochemical-cell reasoning",
    "difficulty": "Medium",
    "options": [
      "Li⁺ moves through the electrolyte from the negative electrode to the positive electrode, while electrons travel through the external circuit",
      "Li⁺ and electrons both cross the separator through the electrolyte",
      "Electrons move through the electrolyte while Li⁺ travels only through the external wire",
      "Both Li⁺ and electrons move from the positive electrode to the negative electrode during discharge"
    ],
    "correctIndex": 0,
    "answer": "During discharge, lithium is oxidised at the negative electrode and Li⁺ enters the electrolyte and moves toward the positive electrode, where reduction and insertion occur. Electrons travel through the external circuit to perform electrical work; they do not pass through the electrolyte separator. The two transport paths are distinct but complete the same overall circuit.",
    "optionExplanations": [
      "Correct. Lithium ions move internally through the electrolyte, while electrons pass through the external circuit.",
      "The separator and electrolyte conduct ions, not free electrons through the cell interior.",
      "This reverses the charge-carrier pathways: electrons travel externally and lithium ions travel internally.",
      "This reverses the conventional discharge direction; the negative electrode supplies Li⁺ and electrons during discharge."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-025",
    "question": "A surfactant solution is raised well above its critical micelle concentration (CMC). Under dilute, ideal conditions, what happens to the free monomer concentration as more surfactant is added?",
    "topic": "Surface and colloid science",
    "level": "Undergraduate",
    "type": "Colloid-chemistry reasoning",
    "difficulty": "Medium",
    "options": [
      "It remains approximately near the CMC while most additional surfactant enters micelles",
      "It increases in direct proportion to the total surfactant concentration",
      "It immediately falls to zero because every molecule is in a micelle",
      "It becomes independent of temperature, solvent and ionic strength"
    ],
    "correctIndex": 0,
    "answer": "Above the CMC, micelles become a favourable reservoir for additional surfactant. In a simple dilute system, the free monomer concentration changes relatively little and stays near the CMC while added surfactant mainly increases the micelle population or size. The exact behaviour depends on temperature, solvent, ionic strength and surfactant structure.",
    "optionExplanations": [
      "Correct. Added surfactant predominantly contributes to micelles, leaving monomer concentration near the CMC in the idealised description.",
      "A proportional rise in free monomer concentration is not the usual post-CMC behaviour in a simple micellar system.",
      "The monomer concentration is not zero; monomers remain in equilibrium with micelles.",
      "The CMC and micellar behaviour depend on environmental conditions such as temperature, solvent and ionic strength."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  },
  {
    "id": "daily-20270102-026",
    "question": "A catalyst produces 0.50 mol of product in 10 minutes using 0.010 mol of active sites. What is the average turnover frequency over this interval?",
    "topic": "Catalysis science",
    "level": "Undergraduate",
    "type": "Catalysis calculation",
    "difficulty": "Medium",
    "options": [
      "5 min⁻¹",
      "0.5 min⁻¹",
      "50 min⁻¹",
      "0.05 min⁻¹"
    ],
    "correctIndex": 0,
    "answer": "Turnover frequency is the amount of product formed per amount of active catalyst sites per unit time. TOF = 0.50 mol/(0.010 mol × 10 min) = 5 min⁻¹. This average value assumes the stated number of active sites is appropriate and does not imply the instantaneous rate remained constant throughout the interval.",
    "optionExplanations": [
      "Correct. Dividing 0.50 mol of product by 0.010 mol of sites and 10 min gives 5 turnovers per site per minute.",
      "0.5 min⁻¹ omits the division by the active-site amount or otherwise underestimates the rate tenfold.",
      "50 min⁻¹ is ten times the correct value and results from using the wrong time or site normalisation.",
      "0.05 min⁻¹ is one hundred times too small; the product amount is large relative to the stated number of active sites."
    ],
    "origin": "ChemAtlas daily curated batch — 2027-01-02"
  }
];
const stop=new Set(["which","what","when","where","why","how","the","a","an","and","or","of","to","in","on","at","for","from","with","is","are","was","were","by","as","if","that","this","than","into","after","before","during","while","under","same","given","using","used","expected","most","likely","does","do","has","have","had","will","would","could","should"]);
const norm=s=>String(s||"").normalize("NFKC").toLowerCase().replace(/[’‘]/g,"'").replace(/[^\\p{L}\\p{N}]+/gu," ").trim().replace(/\\s+/g," ");
const tokens=s=>new Set(norm(s).split(" ").filter(w=>w.length>1&&!stop.has(w)));
const isNear=(a,b)=>{if(norm(a.question)===norm(b.question))return true;if(a.topic!==b.topic)return false;const A=tokens(a.question),B=tokens(b.question);if(A.size<5||B.size<5)return false;let n=0;for(const w of A)if(B.has(w))n++;return n/(A.size+B.size-n)>=0.84;};
const existing=window.ChemAtlasNewQuestions||[];const accepted=[];let invalid=0,duplicate=0,nearDuplicate=0;
for(const q of candidates){const choices=Array.isArray(q.options)?q.options.map(x=>String(x??"").normalize("NFKC").toLowerCase().replace(/\\s+/g," ").trim()):[];const valid=!!q.topic&&!!q.level&&!!q.difficulty&&!!q.type&&choices.length===4&&choices.every(Boolean)&&new Set(choices).size===4&&Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<4&&String(q.answer||"").trim().length>=100&&Array.isArray(q.optionExplanations)&&q.optionExplanations.length===4&&q.optionExplanations.every(x=>String(x||"").trim().length>=40);if(!valid){invalid++;continue;}if(existing.some(x=>norm(x.question)===norm(q.question))||accepted.some(x=>norm(x.question)===norm(q.question))){duplicate++;continue;}if(existing.some(x=>isNear(x,q))||accepted.some(x=>isNear(x,q))){nearDuplicate++;continue;}accepted.push(q);}
window.ChemAtlasNewQuestions=existing.concat(accepted);window.ChemAtlasDailyBatchReport={date:"2027-01-02",candidateCount:candidates.length,acceptedCount:accepted.length,invalidCount:invalid,duplicateCount:duplicate,nearDuplicateCount:nearDuplicate};
})();
