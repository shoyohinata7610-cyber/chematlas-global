window.ChemAtlasLessons = [
  {
    "topic": "Atomic structure",
    "intro": "Atoms are made of a tiny nucleus surrounded by electrons. Chemistry depends on how electrons are arranged and on the energy states they can occupy. This lesson connects nuclear composition, quantum numbers, orbitals and electron configuration.",
    "objectives": [
      "Distinguish atomic number, mass number and isotopes.",
      "Understand shells, subshells, orbitals and quantum numbers.",
      "Write electron configurations using Aufbau, Pauli and Hund rules."
    ],
    "sections": [
      {
        "title": "1. The nucleus and isotopes",
        "body": "The atomic number Z is the number of protons and defines the element. The mass number A is the total number of protons and neutrons, so neutron number N = A − Z. Isotopes have the same Z but different N. In a neutral atom, electrons equal protons; ions have gained or lost electrons.",
        "points": [
          "A nuclide is written as ᴬZX, where X is the element symbol.",
          "Changing the number of protons changes the element; changing neutrons makes an isotope.",
          "Most atomic mass values on the periodic table are weighted averages of naturally occurring isotopes."
        ]
      },
      {
        "title": "2. Quantum numbers and orbitals",
        "body": "An electron in an atom is described by a set of quantum numbers. The principal quantum number n indicates the shell and approximate energy/size. The azimuthal number l identifies the subshell (s, p, d, f for l = 0, 1, 2, 3). The magnetic number mₗ identifies an orbital orientation, and spin mₛ is +½ or −½. An orbital is a region described by a wavefunction, not a fixed circular path.",
        "points": [
          "For a given n, l = 0 to n − 1.",
          "For a given l, mₗ = −l, …, 0, …, +l; each orbital holds at most two electrons.",
          "A shell has n² orbitals and can hold at most 2n² electrons."
        ]
      },
      {
        "title": "3. Electron configuration",
        "body": "Electrons occupy orbitals in an order that usually increases in energy. The Aufbau principle gives the usual filling sequence, the Pauli exclusion principle says no two electrons in an atom have the same four quantum numbers, and Hund's rule places electrons singly in degenerate orbitals with parallel spins before pairing. A few transition-metal configurations are exceptions because nearby subshell energies can make alternative arrangements more stable.",
        "points": [
          "Write the orbital sequence using the (n + l) rule, with lower n first when n + l ties.",
          "For p, d and f subshells, apply Hund's rule before pairing.",
          "For transition-metal cations, remove electrons from the highest principal shell first (usually ns before (n−1)d)."
        ]
      }
    ],
    "formulas": [
      {
        "name": "Mass number",
        "expression": "A = Z + N",
        "note": "Protons plus neutrons."
      },
      {
        "name": "Maximum shell occupancy",
        "expression": "2n²",
        "note": "Maximum electron count in shell n."
      },
      {
        "name": "Hydrogen-like energy",
        "expression": "Eₙ = −13.6 Z²/n² eV",
        "note": "For one-electron species such as H, He⁺ and Li²⁺."
      }
    ],
    "worked": {
      "prompt": "How many protons, neutrons and electrons are in ³⁵Cl⁻?",
      "steps": [
        "Chlorine has atomic number Z = 17, so it has 17 protons.",
        "Neutrons = A − Z = 35 − 17 = 18.",
        "A −1 charge means one extra electron: 17 + 1 = 18 electrons."
      ],
      "result": "17 protons, 18 neutrons and 18 electrons."
    },
    "mistakes": [
      "Mass number is not the same as relative atomic mass.",
      "An orbital is not a circular track followed by an electron.",
      "For transition-metal cations, do not remove (n−1)d electrons before the outer ns electrons."
    ],
    "check": {
      "question": "How many orbitals are present in a 3p subshell?",
      "options": [
        "1",
        "3",
        "5",
        "7"
      ],
      "correctIndex": 1,
      "explanation": "For a p subshell, l = 1, so mₗ = −1, 0, +1. There are three orbitals."
    }
  },
  {
    "topic": "Chemical bonding",
    "intro": "Chemical bonds arise from electrostatic attraction and the sharing or transfer of electrons. Bonding models explain molecular shape, polarity, stability and many physical properties.",
    "objectives": [
      "Compare ionic, covalent and metallic bonding.",
      "Use Lewis structures, formal charge and VSEPR.",
      "Relate hybridisation and molecular polarity to structure."
    ],
    "sections": [
      {
        "title": "1. Why atoms bond",
        "body": "Atoms form bonds when the combined arrangement has lower energy than separated atoms. Ionic bonding involves attraction between oppositely charged ions after electron transfer. Covalent bonding involves shared electron density between nuclei. Metallic bonding is commonly modelled as positive metal cores held together by delocalised valence electrons.",
        "points": [
          "Ionic solids form extended lattices, not isolated ion pairs.",
          "A covalent bond is directional because electron density is concentrated between particular nuclei.",
          "Metallic bonding explains electrical conductivity and malleability in many metals."
        ]
      },
      {
        "title": "2. Lewis structures and formal charge",
        "body": "A Lewis structure shows valence electrons as bonds and lone pairs. Sum the valence electrons, choose a skeleton, complete terminal octets, place remaining electrons, and consider multiple bonds when needed. Formal charge is a bookkeeping tool; the best resonance contributors usually minimise charge separation and place negative charge on more electronegative atoms.",
        "points": [
          "Formal charge = valence electrons − nonbonding electrons − ½(bonding electrons).",
          "Hydrogen follows a duet, while second-period elements commonly obey an octet.",
          "Resonance contributors differ in electron placement, not in the positions of nuclei."
        ]
      },
      {
        "title": "3. Shape, hybridisation and polarity",
        "body": "VSEPR predicts approximate geometry by arranging electron domains to reduce repulsion. Lone pairs occupy more space than bonding pairs, so they compress bond angles. Hybridisation is a model for constructing directional orbitals (sp, sp², sp³). A molecule's polarity depends on both bond dipoles and the three-dimensional arrangement; polar bonds can cancel in a symmetric molecule.",
        "points": [
          "Two, three and four electron domains correspond to linear, trigonal-planar and tetrahedral electron-domain geometries.",
          "A molecule can have polar bonds yet be nonpolar overall, as in CO₂.",
          "Use molecular geometry—not electron-domain geometry alone—when naming the molecular shape."
        ]
      }
    ],
    "formulas": [
      {
        "name": "Formal charge",
        "expression": "FC = V − L − B/2",
        "note": "V = valence electrons; L = nonbonding electrons; B = bonding electrons."
      },
      {
        "name": "Dipole moment",
        "expression": "μ = q × r",
        "note": "Charge separation multiplied by separation distance."
      },
      {
        "name": "Bond order (MO model)",
        "expression": "(Nᵦ − Nₐ)/2",
        "note": "Bonding minus antibonding electron populations, divided by two."
      }
    ],
    "worked": {
      "prompt": "Predict the shape and polarity of BF₃.",
      "steps": [
        "Boron forms three B–F bonds and has no lone pair on the central atom.",
        "There are three electron domains, giving trigonal-planar geometry with angles near 120°.",
        "Each B–F bond is polar, but the three equal bond dipoles cancel by symmetry."
      ],
      "result": "BF₃ is trigonal planar and nonpolar overall."
    },
    "mistakes": [
      "Do not confuse electron-domain geometry with molecular shape.",
      "A polar bond does not guarantee a polar molecule.",
      "Formal charge is not the same as oxidation state."
    ],
    "check": {
      "question": "Which molecule has polar bonds but no net molecular dipole because of its geometry?",
      "options": [
        "H₂O",
        "NH₃",
        "CO₂",
        "HCl"
      ],
      "correctIndex": 2,
      "explanation": "CO₂ is linear. Its two equal C=O bond dipoles point in opposite directions and cancel."
    }
  },
  {
    "topic": "States of matter",
    "intro": "The state and behaviour of a substance depend on particle motion, intermolecular forces, temperature and pressure. Gas laws are useful approximations, while real substances deviate when particles interact strongly or occupy significant volume.",
    "objectives": [
      "Apply ideal-gas and partial-pressure equations.",
      "Explain kinetic molecular theory and real-gas deviations.",
      "Connect intermolecular forces to phase changes."
    ],
    "sections": [
      {
        "title": "1. Kinetic molecular picture",
        "body": "In the ideal-gas model, particles have negligible volume compared with the container, move randomly, and experience no intermolecular attraction except during elastic collisions. Average translational kinetic energy depends only on absolute temperature. Real gases behave most ideally at low pressure and high temperature, where particles are far apart and attractions matter less.",
        "points": [
          "Temperature in gas equations must be in kelvin.",
          "At the same temperature, gases have the same average translational kinetic energy per molecule.",
          "Gas pressure comes from collisions with the container walls."
        ]
      },
      {
        "title": "2. Gas laws and mixtures",
        "body": "The ideal-gas equation combines Boyle's, Charles's and Avogadro's laws. For a mixture of nonreacting ideal gases, Dalton's law says total pressure is the sum of partial pressures. A partial pressure equals the mole fraction multiplied by total pressure. Diffusion and effusion rates can be compared using Graham's law.",
        "points": [
          "At constant temperature, pressure is inversely proportional to volume for a fixed amount of gas.",
          "At constant pressure, volume is proportional to kelvin temperature.",
          "Use the total number of gas moles—not mass—in PV = nRT."
        ]
      },
      {
        "title": "3. Liquids, solids and phase changes",
        "body": "Intermolecular attractions influence boiling point, viscosity and surface tension. London dispersion forces occur in all particles; dipole–dipole attractions occur between permanent dipoles; hydrogen bonding is a particularly strong directional interaction when H is bonded to N, O or F. A phase diagram shows which phase is stable at given temperature and pressure, including triple and critical points.",
        "points": [
          "Boiling occurs when vapour pressure equals external pressure.",
          "At the triple point, solid, liquid and gas coexist in equilibrium.",
          "Above the critical temperature, a gas cannot be liquefied by pressure alone."
        ]
      }
    ],
    "formulas": [
      {
        "name": "Ideal gas law",
        "expression": "PV = nRT",
        "note": "Use consistent units for P, V, n, R and T."
      },
      {
        "name": "Dalton's law",
        "expression": "Ptotal = ΣPi;  Pi = xiPtotal",
        "note": "For ideal gas mixtures."
      },
      {
        "name": "Graham's law",
        "expression": "r₁/r₂ = √(M₂/M₁)",
        "note": "Effusion rate is inversely proportional to the square root of molar mass."
      }
    ],
    "worked": {
      "prompt": "A 0.50 mol ideal gas occupies 10.0 L at 300 K. Find its pressure using R = 0.08206 L atm mol⁻¹ K⁻¹.",
      "steps": [
        "Rearrange PV = nRT to P = nRT/V.",
        "Substitute: P = (0.50)(0.08206)(300)/10.0.",
        "Evaluate the units and arithmetic."
      ],
      "result": "P ≈ 1.23 atm."
    },
    "mistakes": [
      "Do not insert Celsius directly into gas equations.",
      "In Graham's law, the molar masses are reversed inside the square root.",
      "A real gas is most ideal at high pressure? No—low pressure and high temperature usually favour ideal behaviour."
    ],
    "check": {
      "question": "At the same temperature, which gas effuses faster?",
      "options": [
        "The gas with higher molar mass",
        "The gas with lower molar mass",
        "Both always at identical rates",
        "The gas with higher density always"
      ],
      "correctIndex": 1,
      "explanation": "Graham's law gives rate proportional to 1/√M, so a lower molar mass gives faster effusion."
    }
  },
  {
    "topic": "Thermodynamics",
    "intro": "Thermodynamics tracks energy transfer and the direction of change. It distinguishes heat and work, state functions and path functions, and the conditions under which a process is spontaneous.",
    "objectives": [
      "Use the first law with the chemistry sign convention.",
      "Distinguish enthalpy, entropy and Gibbs energy.",
      "Apply Hess's law and temperature dependence of spontaneity."
    ],
    "sections": [
      {
        "title": "1. System, surroundings and the first law",
        "body": "A system is the part being studied; everything else is its surroundings. Energy is conserved: the change in internal energy equals heat transferred to the system plus work done on the system. In the chemistry convention, heat entering is positive and expansion work is negative. Internal energy is a state function, whereas heat and work depend on the path.",
        "points": [
          "q > 0 means the system absorbs heat; q < 0 means it releases heat.",
          "Expansion against an external pressure gives w = −PextΔV.",
          "At constant volume, qᵥ = ΔU; at constant pressure for suitable conditions, qp = ΔH."
        ]
      },
      {
        "title": "2. Enthalpy and Hess's law",
        "body": "Enthalpy is H = U + PV. At constant pressure, the enthalpy change equals heat transferred when only pressure–volume work is involved. Hess's law follows because enthalpy is a state function: the overall change is independent of the route. Standard enthalpy of formation data can therefore be used to calculate reaction enthalpies.",
        "points": [
          "An exothermic reaction has ΔH < 0; an endothermic reaction has ΔH > 0.",
          "Reverse a thermochemical equation and reverse the sign of ΔH.",
          "Multiply an equation by a factor and multiply ΔH by the same factor."
        ]
      },
      {
        "title": "3. Entropy and Gibbs energy",
        "body": "Entropy measures the dispersal of energy and the number of accessible microscopic arrangements. The second law says the total entropy of system plus surroundings increases for a spontaneous process. At constant temperature and pressure, Gibbs energy provides a convenient criterion: negative ΔG indicates thermodynamic spontaneity. Spontaneous does not mean fast.",
        "points": [
          "A gas generally has more accessible arrangements than a liquid or solid.",
          "ΔG = ΔH − TΔS, with T in kelvin.",
          "At equilibrium, ΔG = 0; a catalyst changes rate, not ΔG or the equilibrium position."
        ]
      }
    ],
    "formulas": [
      {
        "name": "First law",
        "expression": "ΔU = q + w",
        "note": "Chemistry convention: w is work done on the system."
      },
      {
        "name": "Expansion work",
        "expression": "w = −PextΔV",
        "note": "For constant external pressure."
      },
      {
        "name": "Gibbs energy",
        "expression": "ΔG = ΔH − TΔS",
        "note": "At constant T and P."
      },
      {
        "name": "Reaction enthalpy",
        "expression": "ΔrH° = ΣνΔfH°(products) − ΣνΔfH°(reactants)",
        "note": "Use stoichiometric coefficients ν."
      }
    ],
    "worked": {
      "prompt": "A process has ΔH = −40 kJ mol⁻¹ and ΔS = −100 J mol⁻¹ K⁻¹ at 298 K. Find ΔG.",
      "steps": [
        "Convert entropy to kJ: −100 J = −0.100 kJ mol⁻¹ K⁻¹.",
        "Calculate TΔS = 298 × (−0.100) = −29.8 kJ mol⁻¹.",
        "ΔG = −40 − (−29.8) = −10.2 kJ mol⁻¹."
      ],
      "result": "ΔG = −10.2 kJ mol⁻¹; the process is thermodynamically favourable under these conditions."
    },
    "mistakes": [
      "Do not mix joules and kilojoules in ΔG calculations.",
      "Exothermic does not automatically mean spontaneous at every temperature.",
      "A negative ΔG says nothing by itself about how quickly a reaction occurs."
    ],
    "check": {
      "question": "Which statement is correct for a spontaneous process at constant temperature and pressure?",
      "options": [
        "ΔG must be positive",
        "ΔG is negative",
        "ΔH must always be negative",
        "The reaction must be fast"
      ],
      "correctIndex": 1,
      "explanation": "Spontaneity under constant T and P is indicated by ΔG < 0. Kinetics determines speed separately."
    }
  },
  {
    "topic": "Chemical equilibrium",
    "intro": "Many reactions are reversible. At equilibrium, forward and reverse reaction rates are equal, so macroscopic concentrations remain constant even though reactions continue at the molecular level.",
    "objectives": [
      "Write Kc and Kp expressions correctly.",
      "Use Q to predict the direction of change.",
      "Explain how concentration, pressure and temperature affect equilibrium."
    ],
    "sections": [
      {
        "title": "1. Dynamic equilibrium and K",
        "body": "For a reversible reaction aA + bB ⇌ cC + dD, equilibrium is reached when forward and reverse rates become equal. Concentrations stop changing but do not need to be equal. The equilibrium constant is the product of product activities divided by reactant activities, each raised to its stoichiometric coefficient. In introductory dilute-solution problems, concentrations are often used.",
        "points": [
          "Pure solids and pure liquids are omitted from the equilibrium expression.",
          "A large K means products are favoured at equilibrium; a small K means reactants are favoured.",
          "Changing the initial concentrations changes the equilibrium composition, not K at fixed temperature."
        ]
      },
      {
        "title": "2. Reaction quotient and Le Chatelier",
        "body": "The reaction quotient Q has the same algebraic form as K but uses current values. If Q < K, the reaction proceeds forward toward products; if Q > K, it proceeds in reverse; if Q = K, the system is at equilibrium. Le Chatelier's principle describes the shift after a disturbance, not a change in K unless temperature changes.",
        "points": [
          "Adding a reactant usually shifts the system toward products.",
          "Compressing a gas equilibrium favours the side with fewer gas moles, if gas-mole counts differ.",
          "A catalyst speeds the approach to equilibrium but does not change K or the equilibrium composition."
        ]
      },
      {
        "title": "3. Temperature and gas equilibria",
        "body": "Temperature changes the equilibrium constant. Treat heat as a reactant for an endothermic forward reaction and as a product for an exothermic forward reaction. For ideal gases, Kp and Kc are related through the change in gas stoichiometric amount Δng.",
        "points": [
          "Only gaseous species count in Δng.",
          "Reversing a reaction changes K to 1/K.",
          "Multiplying all reaction coefficients by n changes K to Kⁿ."
        ]
      }
    ],
    "formulas": [
      {
        "name": "Concentration equilibrium constant",
        "expression": "Kc = [C]ᶜ[D]ᵈ / ([A]ᵃ[B]ᵇ)",
        "note": "For aA + bB ⇌ cC + dD; omit pure solids and liquids."
      },
      {
        "name": "Gas equilibrium relation",
        "expression": "Kp = Kc(RT)^Δng",
        "note": "Δng = gas product coefficients − gas reactant coefficients."
      },
      {
        "name": "Direction test",
        "expression": "Q < K: forward  |  Q > K: reverse",
        "note": "At Q = K, the system is at equilibrium."
      }
    ],
    "worked": {
      "prompt": "For A(g) + B(g) ⇌ C(g), Kc = 4.0. At one moment [A] = 0.50 M, [B] = 0.50 M and [C] = 0.50 M. Which direction is favoured?",
      "steps": [
        "Calculate Qc = [C]/([A][B]).",
        "Qc = 0.50/(0.50 × 0.50) = 2.0.",
        "Since Qc < Kc (2.0 < 4.0), the reaction moves forward."
      ],
      "result": "The forward reaction is favoured until Qc rises to 4.0."
    },
    "mistakes": [
      "Equilibrium does not mean equal concentrations or stopped reactions.",
      "A catalyst does not shift equilibrium.",
      "Temperature is the common factor that changes the numerical value of K."
    ],
    "check": {
      "question": "If Q is greater than K, which net change occurs as equilibrium is approached?",
      "options": [
        "More products form",
        "More reactants form",
        "No net change",
        "The equilibrium constant becomes zero"
      ],
      "correctIndex": 1,
      "explanation": "Q > K means there are too many products relative to equilibrium, so the net reaction proceeds in reverse."
    }
  },
  {
    "topic": "Ionic equilibrium",
    "intro": "Ionic equilibria describe acid–base reactions, buffers, salt hydrolysis and sparingly soluble salts. The key is to write the equilibrium correctly before choosing an approximation.",
    "objectives": [
      "Interpret pH, Ka, Kb and Kw.",
      "Explain buffers and salt hydrolysis.",
      "Compare Qsp with Ksp and estimate solubility."
    ],
    "sections": [
      {
        "title": "1. Acids, bases and pH",
        "body": "A Brønsted acid donates a proton and a Brønsted base accepts one. Strong acids and bases dissociate almost completely in water; weak acids and bases establish equilibria. pH is a logarithmic measure of hydrogen-ion activity and is approximated by −log[H⁺] for dilute solutions. At 25 °C, Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴.",
        "points": [
          "pH + pOH = 14.00 at 25 °C for dilute aqueous solutions.",
          "For a weak monoprotic acid of concentration C, [H⁺] ≈ √(KaC) only when dissociation is small.",
          "A lower pKa means a stronger acid."
        ]
      },
      {
        "title": "2. Buffers and hydrolysis",
        "body": "A buffer contains a weak acid and its conjugate base, or a weak base and its conjugate acid. Added H⁺ is consumed by the base component; added OH⁻ is consumed by the acid component. The Henderson–Hasselbalch equation connects pH with pKa and the conjugate-base/acid ratio. Salts can change pH when their ions react with water.",
        "points": [
          "Buffer capacity increases with total buffer concentration.",
          "A weak acid/strong base titration has pH = pKa at the half-equivalence point.",
          "The equivalence-point pH depends on the acid/base strengths; it is not always 7."
        ]
      },
      {
        "title": "3. Solubility equilibria",
        "body": "A sparingly soluble ionic solid establishes an equilibrium between solid and dissolved ions. The solubility product Ksp is written using dissolved-ion activities or concentrations under the stated approximation. Compare the ion product Qsp with Ksp: Qsp greater than Ksp predicts precipitation; lower than Ksp means the solution is unsaturated.",
        "points": [
          "Use the dissolution stoichiometry when writing Ksp.",
          "A common ion usually reduces solubility by shifting dissolution equilibrium toward the solid.",
          "Do not confuse molar solubility s with Ksp; their relationship depends on ion stoichiometry."
        ]
      }
    ],
    "formulas": [
      {
        "name": "pH",
        "expression": "pH = −log₁₀[H⁺]",
        "note": "For dilute aqueous solutions."
      },
      {
        "name": "Weak acid approximation",
        "expression": "[H⁺] ≈ √(KaC)",
        "note": "Valid when ionisation is small relative to C."
      },
      {
        "name": "Buffer equation",
        "expression": "pH = pKa + log₁₀([A⁻]/[HA])",
        "note": "Henderson–Hasselbalch equation."
      },
      {
        "name": "Solubility product",
        "expression": "For MX₂: Ksp = [M²⁺][X⁻]²",
        "note": "Write powers from dissolution stoichiometry."
      }
    ],
    "worked": {
      "prompt": "A buffer has pKa = 4.76 and [A⁻]/[HA] = 10. Find its pH.",
      "steps": [
        "Use pH = pKa + log₁₀([A⁻]/[HA]).",
        "Substitute: pH = 4.76 + log₁₀(10).",
        "Since log₁₀(10) = 1, add 1."
      ],
      "result": "pH = 5.76."
    },
    "mistakes": [
      "Do not use the strong-acid formula for a weak acid without checking the equilibrium.",
      "The buffer ratio is base over acid, not acid over base.",
      "Use ion powers in Ksp exactly as dictated by the dissolution equation."
    ],
    "check": {
      "question": "At the half-equivalence point of a weak acid–strong base titration, what is true?",
      "options": [
        "pH = 7 always",
        "pH = pKa",
        "[HA] = 0",
        "Ksp = 1"
      ],
      "correctIndex": 1,
      "explanation": "At half-equivalence, half the acid has been converted to conjugate base, so [A⁻] = [HA] and pH = pKa."
    }
  },
  {
    "topic": "Redox chemistry",
    "intro": "Oxidation–reduction reactions transfer electrons. Oxidation states provide a systematic way to track electron transfer and identify oxidising and reducing agents.",
    "objectives": [
      "Assign oxidation states.",
      "Identify oxidation, reduction and redox agents.",
      "Balance redox equations by half-reactions."
    ],
    "sections": [
      {
        "title": "1. Oxidation states",
        "body": "An oxidation state is a formal electron-bookkeeping assignment. In a neutral compound, the sum of oxidation states is zero; in a polyatomic ion, the sum equals the ion charge. Fluorine is −1 in compounds, oxygen is usually −2 (with peroxide and OF₂ exceptions), and hydrogen is usually +1 with nonmetals and −1 in metal hydrides.",
        "points": [
          "An increase in oxidation state indicates oxidation.",
          "A decrease in oxidation state indicates reduction.",
          "The oxidising agent is reduced; the reducing agent is oxidised."
        ]
      },
      {
        "title": "2. Electron transfer and balancing",
        "body": "Oxidation and reduction occur together. In the half-reaction method, separate oxidation and reduction, balance atoms other than O and H, balance O with H₂O, balance H with H⁺ in acidic solution, and balance charge with electrons. For basic solution, add OH⁻ to neutralise H⁺ and simplify water.",
        "points": [
          "Electrons lost in oxidation must equal electrons gained in reduction.",
          "Multiply half-reactions to equalise electron counts before adding them.",
          "Check both atoms and total charge at the end."
        ]
      },
      {
        "title": "3. Disproportionation and equivalent concepts",
        "body": "In disproportionation, the same element in one oxidation state is both oxidised and reduced to different products. In comproportionation, two oxidation states of an element combine to form an intermediate oxidation state. The n-factor in a redox reaction depends on electrons transferred per formula unit for the specified reaction.",
        "points": [
          "Do not assign the same average oxidation state to every atom in a species if the atoms are chemically inequivalent.",
          "Oxidation state is formal bookkeeping, not always the actual ionic charge.",
          "The n-factor can differ when the same substance participates in different redox reactions."
        ]
      }
    ],
    "formulas": [
      {
        "name": "Oxidation-state sum",
        "expression": "Σ(oxidation states) = overall charge",
        "note": "Zero for a neutral compound."
      },
      {
        "name": "Equivalent amount",
        "expression": "equivalents = moles × n-factor",
        "note": "n-factor is electrons exchanged per formula unit in the stated reaction."
      }
    ],
    "worked": {
      "prompt": "Find the oxidation state of sulfur in SO₄²⁻.",
      "steps": [
        "Oxygen is usually −2; four oxygen atoms contribute −8.",
        "Let sulfur be x. The total must equal the ion charge −2.",
        "x − 8 = −2, so x = +6."
      ],
      "result": "Sulfur is in oxidation state +6."
    },
    "mistakes": [
      "The oxidising agent gains electrons; it does not lose them.",
      "Do not balance redox only by changing coefficients without checking charge.",
      "Remember peroxide oxygen is −1, not the usual −2."
    ],
    "check": {
      "question": "In a redox reaction, the reducing agent is the species that:",
      "options": [
        "Gains electrons",
        "Loses electrons",
        "Must contain oxygen",
        "Always has a positive charge"
      ],
      "correctIndex": 1,
      "explanation": "The reducing agent donates electrons and is itself oxidised."
    }
  },
  {
    "topic": "Electrochemistry",
    "intro": "Electrochemistry connects redox reactions to electrical potential. Galvanic cells generate electrical energy from spontaneous reactions; electrolytic cells use electrical energy to drive nonspontaneous reactions.",
    "objectives": [
      "Identify anode, cathode and electron flow.",
      "Calculate cell potential and Gibbs energy.",
      "Apply the Nernst equation and Faraday's law."
    ],
    "sections": [
      {
        "title": "1. Galvanic cells",
        "body": "Oxidation occurs at the anode and reduction at the cathode in every electrochemical cell. In a galvanic cell, the anode is negative and the cathode positive. Electrons move through the external circuit from anode to cathode; ions move through the electrolyte and salt bridge to maintain charge balance. Cell notation conventionally places the anode on the left.",
        "points": [
          "Anode = oxidation; cathode = reduction.",
          "The salt bridge completes the ionic circuit and limits charge build-up.",
          "Standard reduction potentials are written as reductions, even when the anode reaction runs in reverse."
        ]
      },
      {
        "title": "2. Cell potential and spontaneity",
        "body": "The standard cell potential is the cathode reduction potential minus the anode reduction potential. A positive E°cell corresponds to a negative ΔG° for the cell reaction as written. The number of electrons transferred n must match the balanced overall reaction. Do not multiply electrode potentials when multiplying half-reactions.",
        "points": [
          "E°cell = E°cathode − E°anode, using reduction potentials.",
          "ΔG° = −nFE°cell.",
          "The equilibrium constant is related to E° through ln K = nFE°/(RT)."
        ]
      },
      {
        "title": "3. Concentration effects and electrolysis",
        "body": "The Nernst equation adjusts cell potential for nonstandard concentrations or pressures. During electrolysis, charge passed determines the amount of product formed, through Faraday's constant and the electron stoichiometry. Current is charge per unit time.",
        "points": [
          "At 298 K, the base-10 Nernst coefficient is approximately 0.05916/n volts.",
          "Q = It; one mole of electrons carries approximately 96485 C.",
          "For metal deposition, one mole of metal requires n moles of electrons per mole of metal atoms."
        ]
      }
    ],
    "formulas": [
      {
        "name": "Cell potential",
        "expression": "E°cell = E°cathode − E°anode",
        "note": "Both values are standard reduction potentials."
      },
      {
        "name": "Gibbs energy",
        "expression": "ΔG° = −nFE°cell",
        "note": "F ≈ 96485 C mol⁻¹."
      },
      {
        "name": "Nernst equation at 298 K",
        "expression": "E = E° − (0.05916/n)log₁₀Q",
        "note": "For the balanced cell reaction."
      },
      {
        "name": "Faraday's law",
        "expression": "m = MIt/(nF)",
        "note": "For deposition from charge It."
      }
    ],
    "worked": {
      "prompt": "A cell has E°cathode = +0.80 V and E°anode = −0.44 V. Find E°cell.",
      "steps": [
        "Use reduction potentials for both electrodes.",
        "E°cell = 0.80 − (−0.44).",
        "Subtracting a negative value is addition."
      ],
      "result": "E°cell = +1.24 V."
    },
    "mistakes": [
      "The anode is always the site of oxidation, but its sign depends on cell type.",
      "Do not reverse the subtraction order for E°cell.",
      "Do not multiply E° values by stoichiometric coefficients."
    ],
    "check": {
      "question": "In a galvanic cell, electrons flow through the external wire:",
      "options": [
        "From cathode to anode",
        "From anode to cathode",
        "Through the salt bridge only",
        "From positive terminal to positive terminal"
      ],
      "correctIndex": 1,
      "explanation": "Oxidation at the anode releases electrons, which travel through the wire to the cathode where reduction occurs."
    }
  },
  {
    "topic": "Chemical kinetics",
    "intro": "Chemical kinetics studies how quickly reactions occur and how rates depend on concentration, temperature, catalysts and mechanism. Kinetics describes time; thermodynamics describes energetic favourability.",
    "objectives": [
      "Define rate, rate law and reaction order.",
      "Use integrated rate equations and half-life.",
      "Explain activation energy and catalysts."
    ],
    "sections": [
      {
        "title": "1. Rate laws and order",
        "body": "For a reaction, rate can be expressed as the change in concentration divided by time, with signs chosen so the rate is positive. The experimentally determined rate law may be rate = k[A]ᵐ[B]ⁿ. The overall order is m + n. These exponents usually cannot be read from the balanced overall equation; they must be measured unless the step is known to be elementary.",
        "points": [
          "For aA → products, rate = −(1/a)d[A]/dt.",
          "The rate constant k depends on temperature and reaction conditions.",
          "Reaction order can be zero, integer or fractional."
        ]
      },
      {
        "title": "2. Integrated laws and half-life",
        "body": "Integrated rate equations relate concentration to elapsed time. For a first-order reaction, concentration decays exponentially and the half-life is independent of initial concentration. For a zero-order reaction, concentration falls linearly with time. Units of k depend on the overall order.",
        "points": [
          "First order: ln([A]ₜ/[A]₀) = −kt.",
          "First-order t½ = 0.693/k.",
          "Zero order: [A]ₜ = [A]₀ − kt."
        ]
      },
      {
        "title": "3. Temperature, activation energy and catalysts",
        "body": "The Arrhenius equation relates the rate constant to temperature and activation energy. Raising temperature generally increases the fraction of molecules able to reach the transition state. A catalyst provides an alternative mechanism with a lower activation barrier; it changes the rate but not the reaction's equilibrium constant.",
        "points": [
          "A plot of ln k against 1/T has slope −Ea/R.",
          "A catalyst is regenerated overall and does not change ΔG° for the reaction.",
          "The slowest step in a proposed mechanism often controls the observed rate law."
        ]
      }
    ],
    "formulas": [
      {
        "name": "Rate law",
        "expression": "rate = k[A]ᵐ[B]ⁿ",
        "note": "Orders m and n are experimental."
      },
      {
        "name": "First-order integrated law",
        "expression": "ln([A]ₜ/[A]₀) = −kt",
        "note": "Concentration decays exponentially."
      },
      {
        "name": "First-order half-life",
        "expression": "t½ = 0.693/k",
        "note": "Independent of initial concentration."
      },
      {
        "name": "Arrhenius equation",
        "expression": "k = Ae^(−Ea/RT)",
        "note": "A is the frequency factor."
      }
    ],
    "worked": {
      "prompt": "A first-order reaction has k = 0.020 min⁻¹. Calculate its half-life.",
      "steps": [
        "For first order, t½ = 0.693/k.",
        "Substitute k = 0.020 min⁻¹.",
        "Calculate 0.693/0.020."
      ],
      "result": "t½ = 34.7 min (approximately)."
    },
    "mistakes": [
      "Do not assume reaction orders equal stoichiometric coefficients.",
      "Check the units of k before using a half-life formula.",
      "A catalyst does not change the equilibrium composition."
    ],
    "check": {
      "question": "For a first-order reaction, the half-life:",
      "options": [
        "Increases with initial concentration",
        "Decreases with initial concentration",
        "Is independent of initial concentration",
        "Is always 1/k²"
      ],
      "correctIndex": 2,
      "explanation": "The first-order half-life is 0.693/k and does not depend on [A]₀."
    }
  },
  {
    "topic": "Solutions",
    "intro": "A solution is a homogeneous mixture. Concentration units describe composition, while colligative properties depend mainly on the number of dissolved particles rather than their chemical identity.",
    "objectives": [
      "Convert between molarity, molality and mole fraction.",
      "Apply Raoult's and Henry's laws.",
      "Explain colligative properties and van't Hoff factors."
    ],
    "sections": [
      {
        "title": "1. Concentration and solubility",
        "body": "Molarity is moles of solute per litre of solution; molality is moles per kilogram of solvent. Mole fraction is the moles of one component divided by total moles. Molarity can vary with temperature because volume changes; molality and mole fraction are based on amounts and masses and do not change just because the solution expands.",
        "points": [
          "Always distinguish solution volume from solvent mass.",
          "For dilute aqueous solutions, ppm is often approximated as mg solute per kg solution.",
          "Solubility depends on solute–solvent interactions, temperature and, for gases, pressure."
        ]
      },
      {
        "title": "2. Vapour pressure and gas solubility",
        "body": "For an ideal solution, Raoult's law relates a component's partial vapour pressure to its mole fraction in the liquid and the pure-component vapour pressure. Real solutions may show positive or negative deviations due to unlike-molecule interactions. Henry's law relates dissolved gas concentration to its partial pressure at fixed temperature; constants have different conventions, so check the units.",
        "points": [
          "Positive deviation: unlike interactions are weaker; vapour pressure is higher than ideal.",
          "Negative deviation: unlike interactions are stronger; vapour pressure is lower than ideal.",
          "Increasing gas pressure generally increases dissolved gas concentration at fixed temperature."
        ]
      },
      {
        "title": "3. Colligative properties",
        "body": "The four classical colligative properties are relative lowering of vapour pressure, boiling-point elevation, freezing-point depression and osmotic pressure. Their magnitude depends on the number of solute particles. Electrolytes may dissociate; some solutes associate, so the van't Hoff factor i corrects the ideal particle count.",
        "points": [
          "ΔTb = iKb m and ΔTf = iKf m.",
          "Osmotic pressure for a dilute solution is π = iCRT.",
          "Association tends to lower i; dissociation tends to raise i relative to a non-dissociating solute."
        ]
      }
    ],
    "formulas": [
      {
        "name": "Molarity",
        "expression": "M = moles solute / litres solution",
        "note": "Temperature-dependent through volume."
      },
      {
        "name": "Molality",
        "expression": "m = moles solute / kg solvent",
        "note": "Based on mass of solvent."
      },
      {
        "name": "Raoult's law",
        "expression": "Pi = xiPi°",
        "note": "For an ideal solution."
      },
      {
        "name": "Boiling/freezing shifts",
        "expression": "ΔTb = iKbm;  ΔTf = iKfm",
        "note": "m is molality."
      },
      {
        "name": "Osmotic pressure",
        "expression": "π = iCRT",
        "note": "For dilute solutions."
      }
    ],
    "worked": {
      "prompt": "Dissolve 0.20 mol solute in enough water to make 0.50 L of solution. Find molarity.",
      "steps": [
        "Molarity uses final solution volume, not solvent volume.",
        "M = n/V = 0.20 mol/0.50 L.",
        "Keep units as mol L⁻¹."
      ],
      "result": "M = 0.40 mol L⁻¹."
    },
    "mistakes": [
      "Molarity uses solution volume; molality uses solvent mass.",
      "Do not forget the van't Hoff factor for dissociating solutes.",
      "Henry's law constants are convention-dependent: check whether c = kHp or p = kHx."
    ],
    "check": {
      "question": "Which concentration unit is based on kilograms of solvent?",
      "options": [
        "Molarity",
        "Molality",
        "Mole fraction",
        "Mass percent"
      ],
      "correctIndex": 1,
      "explanation": "Molality is moles of solute per kilogram of solvent."
    }
  },
  {
    "topic": "Organic foundations",
    "intro": "Organic chemistry studies carbon compounds. A reliable approach begins with identifying functional groups, naming the parent structure, recognising isomers and tracking electron movement.",
    "objectives": [
      "Identify common functional groups.",
      "Use basic IUPAC parent-chain logic.",
      "Recognise constitutional and stereoisomerism."
    ],
    "sections": [
      {
        "title": "1. Carbon bonding and functional groups",
        "body": "Carbon forms four covalent bonds and can build chains, rings and multiple bonds. A functional group is the part of a molecule responsible for characteristic reactions. Recognising the functional group is often the fastest way to predict properties and reaction families.",
        "points": [
          "Alcohol: R–OH; aldehyde: R–CHO; ketone: R–CO–R′.",
          "Carboxylic acid: R–COOH; ester: R–COOR′; amine: R–NH₂, R₂NH or R₃N.",
          "Alkene contains C=C; alkyne contains C≡C; aromatic rings have cyclic conjugated π systems."
        ]
      },
      {
        "title": "2. Naming and molecular formulae",
        "body": "For a basic IUPAC name, select the longest parent chain containing the principal functional group and multiple bond where possible. Number to give the principal suffix the lowest appropriate locant, then multiple bonds and substituents. List substituents alphabetically, using multiplicative prefixes when they repeat. Always check valence and the molecular formula after drawing the structure.",
        "points": [
          "Choose the parent before naming substituents.",
          "The principal characteristic group usually determines the suffix.",
          "Use commas between locants and hyphens between numbers and words."
        ]
      },
      {
        "title": "3. Isomerism and unsaturation",
        "body": "Constitutional isomers have the same molecular formula but different connectivity. Stereoisomers have the same connectivity but differ in spatial arrangement. Degree of unsaturation (DBE) counts rings and π-bond equivalents for a typical neutral formula containing C, H, N and halogens.",
        "points": [
          "One ring or one double bond contributes one DBE; one triple bond contributes two.",
          "Enantiomers are non-superimposable mirror images; diastereomers are stereoisomers that are not mirror images.",
          "Do not use an E/Z label unless each alkene carbon has two different substituents."
        ]
      }
    ],
    "formulas": [
      {
        "name": "Degree of unsaturation",
        "expression": "DBE = (2C + 2 + N − H − X)/2",
        "note": "X is the number of halogens; ignore O and divalent sulfur."
      },
      {
        "name": "Alkane general formula",
        "expression": "CnH2n+2",
        "note": "For acyclic saturated hydrocarbons."
      }
    ],
    "worked": {
      "prompt": "Find the DBE of C₆H₆.",
      "steps": [
        "Use DBE = (2C + 2 + N − H − X)/2.",
        "Substitute C = 6, H = 6, N = 0, X = 0.",
        "DBE = (12 + 2 − 6)/2 = 4."
      ],
      "result": "DBE = 4. Benzene has one ring and three π bonds."
    },
    "mistakes": [
      "A functional group is not the same as a substituent name.",
      "Do not count oxygen in the DBE equation.",
      "Same molecular formula does not mean same compound."
    ],
    "check": {
      "question": "How many DBE are present in C₄H₈?",
      "options": [
        "0",
        "1",
        "2",
        "3"
      ],
      "correctIndex": 1,
      "explanation": "DBE = (2×4 + 2 − 8)/2 = 1, consistent with one ring or one double bond."
    }
  },
  {
    "topic": "Hydrocarbons",
    "intro": "Hydrocarbons contain only carbon and hydrogen. Their reactions depend strongly on whether the carbon framework is saturated, unsaturated or aromatic.",
    "objectives": [
      "Distinguish alkane, alkene, alkyne and aromatic chemistry.",
      "Predict common addition and substitution products.",
      "Understand stability and orientation in hydrocarbon reactions."
    ],
    "sections": [
      {
        "title": "1. Alkanes and radical substitution",
        "body": "Alkanes are saturated acyclic hydrocarbons with formula CnH2n+2. Their C–C and C–H sigma bonds are relatively nonpolar, so they are comparatively unreactive under ordinary conditions. Halogenation under light or heat can occur through a radical chain: initiation creates radicals, propagation transfers radical character and termination removes radicals.",
        "points": [
          "Methane chlorination is a classic radical-chain example.",
          "More substituted radicals are generally more stable than less substituted radicals.",
          "Radical bromination is usually more selective than chlorination."
        ]
      },
      {
        "title": "2. Alkenes and alkynes",
        "body": "A carbon–carbon π bond is electron-rich and often reacts with electrophiles. Typical alkene reactions include hydrogenation, halogen addition, hydrohalogenation, hydration and oxidative cleavage. Alkynes contain two π bonds and can be reduced partially to cis or trans alkenes under different conditions, or fully to alkanes.",
        "points": [
          "Markovnikov addition often places H on the carbon that already has more H atoms, via the more stable carbocation pathway.",
          "HBr in the presence of peroxides can add anti-Markovnikov by a radical pathway.",
          "Lindlar catalyst gives a cis alkene from an alkyne; dissolving-metal reduction gives a trans alkene."
        ]
      },
      {
        "title": "3. Aromatic hydrocarbons",
        "body": "Benzene is unusually stable because six π electrons are delocalised around a planar ring. It tends to undergo electrophilic aromatic substitution rather than addition, because substitution restores aromaticity. Activating groups donate electron density and often direct ortho/para; many deactivating groups direct meta, while halogens are deactivating yet ortho/para directing.",
        "points": [
          "Nitration uses an electrophile derived from nitric acid and sulfuric acid.",
          "Friedel–Crafts reactions introduce alkyl or acyl groups under Lewis-acid conditions.",
          "Aromaticity requires a cyclic, planar, conjugated system with 4n + 2 π electrons."
        ]
      }
    ],
    "formulas": [
      {
        "name": "Acyclic alkane",
        "expression": "CnH2n+2",
        "note": "One saturated open chain."
      },
      {
        "name": "Acyclic alkene",
        "expression": "CnH2n",
        "note": "One C=C bond and no ring."
      },
      {
        "name": "Acyclic alkyne",
        "expression": "CnH2n−2",
        "note": "One C≡C bond and no ring."
      },
      {
        "name": "Aromaticity rule",
        "expression": "π electrons = 4n + 2",
        "note": "For a planar, cyclic, fully conjugated system."
      }
    ],
    "worked": {
      "prompt": "Predict the major product of adding HBr to propene under ordinary ionic conditions.",
      "steps": [
        "Protonation of the double bond can form either a primary or secondary carbocation.",
        "The secondary carbocation is more stable than the primary alternative.",
        "Bromide attacks the carbocation centre."
      ],
      "result": "The major product is 2-bromopropane (Markovnikov addition)."
    },
    "mistakes": [
      "Do not apply the peroxide effect to every hydrogen halide; the classic effect is for HBr.",
      "Benzene usually substitutes rather than simply adding across its ring.",
      "Distinguish partial alkyne reduction from complete hydrogenation."
    ],
    "check": {
      "question": "Which reagent commonly converts an alkyne selectively into a cis-alkene?",
      "options": [
        "Excess H₂/Ni",
        "Lindlar catalyst",
        "Na/liquid NH₃",
        "Hot KMnO₄"
      ],
      "correctIndex": 1,
      "explanation": "Lindlar catalyst partially hydrogenates an alkyne by syn addition, giving the cis alkene."
    }
  },
  {
    "topic": "Functional groups",
    "intro": "Functional groups determine much of an organic molecule's reactivity. Recognising oxidation levels, nucleophilic and electrophilic sites, and acid–base behaviour helps predict products.",
    "objectives": [
      "Compare alcohol, phenol, ether, aldehyde and ketone chemistry.",
      "Understand carboxylic acids and their derivatives.",
      "Recognise amine basicity and common qualitative tests."
    ],
    "sections": [
      {
        "title": "1. Alcohols, phenols and ethers",
        "body": "Alcohols contain an OH group attached to an sp³ carbon. Primary alcohols can oxidise to aldehydes and then carboxylic acids; secondary alcohols oxidise to ketones; tertiary alcohols resist simple oxidation because the OH-bearing carbon lacks a hydrogen. Phenols are more acidic than ordinary alcohols because phenoxide is resonance-stabilised. Ethers contain R–O–R′ and are comparatively resistant to many bases.",
        "points": [
          "Alcohol dehydration can produce an alkene under acidic conditions.",
          "Phenol reacts with strong base to form phenoxide.",
          "Williamson ether synthesis commonly uses an alkoxide and a primary alkyl halide."
        ]
      },
      {
        "title": "2. Carbonyl compounds",
        "body": "The carbonyl C=O bond is polar: carbon is electrophilic and oxygen is nucleophilic/basic. Aldehydes are generally more reactive than ketones toward nucleophilic addition because they are less hindered and have less alkyl donation. Hydride reduces aldehydes to primary alcohols and ketones to secondary alcohols. Aldehydes can be oxidised to carboxylic acids.",
        "points": [
          "Aldehydes commonly give positive Tollens tests; ordinary ketones usually do not.",
          "A 2,4-DNP test indicates many aldehyde and ketone carbonyl groups.",
          "Aldol reactions require an enolisable carbonyl with an alpha hydrogen."
        ]
      },
      {
        "title": "3. Carboxylic acids, derivatives and amines",
        "body": "Carboxylic acids are acidic because the conjugate carboxylate is resonance-stabilised. Acyl derivatives undergo nucleophilic acyl substitution; their reactivity is strongly influenced by leaving-group ability and resonance donation. Amines are bases because nitrogen has a lone pair. In aniline, that lone pair is partly delocalised into the aromatic ring, reducing its availability for protonation.",
        "points": [
          "Fischer esterification converts a carboxylic acid and alcohol into an ester and water.",
          "Acid chlorides are generally more reactive than esters and amides in acyl substitution.",
          "A primary aromatic amine can form an arenediazonium salt under cold acidic conditions."
        ]
      }
    ],
    "formulas": [
      {
        "name": "Carboxylic acid ionisation",
        "expression": "RCOOH ⇌ RCOO⁻ + H⁺",
        "note": "The carboxylate anion is resonance-stabilised."
      },
      {
        "name": "Esterification",
        "expression": "RCOOH + R′OH ⇌ RCOOR′ + H₂O",
        "note": "Acid-catalysed, reversible equilibrium."
      }
    ],
    "worked": {
      "prompt": "What is the organic product when propan-2-ol is oxidised?",
      "steps": [
        "Identify the alcohol class: the OH-bearing carbon is attached to two carbon groups, so it is secondary.",
        "Oxidation of a secondary alcohol forms a ketone.",
        "Keep the carbon skeleton unchanged in this simple oxidation."
      ],
      "result": "Propan-2-ol oxidises to propanone."
    },
    "mistakes": [
      "A ketone does not usually give the same mild oxidation tests as an aldehyde.",
      "Phenol is not an ordinary aliphatic alcohol.",
      "The reactivity order of acyl derivatives depends partly on leaving-group ability and resonance."
    ],
    "check": {
      "question": "Which class of compound is formed by oxidation of a secondary alcohol?",
      "options": [
        "Aldehyde",
        "Ketone",
        "Carboxylic acid",
        "Ether"
      ],
      "correctIndex": 1,
      "explanation": "Oxidation of a secondary alcohol removes hydrogen from the OH-bearing carbon and forms a ketone."
    }
  },
  {
    "topic": "Reaction mechanisms",
    "intro": "A reaction mechanism is a sequence of elementary steps that explains how reactants become products. Electron-pair movement, intermediates and transition states determine the rate and product distribution.",
    "objectives": [
      "Distinguish SN1, SN2, E1 and E2 mechanisms.",
      "Recognise nucleophilic substitution and addition.",
      "Relate mechanisms to energy profiles and selectivity."
    ],
    "sections": [
      {
        "title": "1. Substitution mechanisms",
        "body": "SN2 is concerted: a nucleophile attacks from the backside as the leaving group departs. Its rate depends on both substrate and nucleophile, and the reacting stereocentre inverts. SN1 begins with ionisation to a carbocation; the rate depends mainly on substrate concentration, and rearrangements or attack from either face may occur.",
        "points": [
          "Methyl and primary substrates commonly favour SN2 with good nucleophiles.",
          "Tertiary substrates in polar protic media often favour SN1 or elimination, because backside attack is hindered.",
          "Leaving-group ability improves when the departing species is stable and weakly basic."
        ]
      },
      {
        "title": "2. Elimination and addition",
        "body": "E2 is a concerted removal of a beta hydrogen with leaving-group loss; anti-periplanar geometry is usually favoured. E1 forms a carbocation before deprotonation and can rearrange. Electrophilic addition to alkenes begins with attack by the π bond on an electrophile. Nucleophilic addition to carbonyls occurs because the carbonyl carbon is electron-poor.",
        "points": [
          "Small bases often favour the more substituted Zaitsev alkene; bulky bases can favour Hofmann products.",
          "The rate law for E2 includes substrate and base concentrations.",
          "A bridged halonium ion in halogen addition leads to anti addition."
        ]
      },
      {
        "title": "3. Energy profiles and catalysts",
        "body": "A transition state is the highest-energy arrangement along an elementary step; an intermediate is a local minimum between steps. Activation energy controls rate, while ΔG determines thermodynamic favourability at constant temperature and pressure. A catalyst changes the pathway and activation barrier, not the equilibrium constant.",
        "points": [
          "One maximum on a reaction coordinate suggests one elementary step; two maxima with a valley suggest an intermediate.",
          "The slowest step often limits the overall rate, but the full mechanism must match experimental kinetics.",
          "Chemoselectivity is preference for reaction at one functional group over others."
        ]
      }
    ],
    "formulas": [
      {
        "name": "SN2 rate law",
        "expression": "rate = k[RX][Nu⁻]",
        "note": "Bimolecular elementary substitution."
      },
      {
        "name": "SN1 rate law",
        "expression": "rate = k[RX]",
        "note": "Ionisation controls the rate in the simple model."
      },
      {
        "name": "E2 rate law",
        "expression": "rate = k[RX][Base]",
        "note": "Concerted bimolecular elimination."
      }
    ],
    "worked": {
      "prompt": "A tertiary alkyl halide reacts with water in a polar protic solvent. Which substitution mechanism is commonly favoured?",
      "steps": [
        "A tertiary carbon is sterically hindered, making backside SN2 attack difficult.",
        "Ionisation gives a relatively stable tertiary carbocation.",
        "A polar protic solvent stabilises separated ions; water can then attack."
      ],
      "result": "SN1 is commonly favoured, though elimination may compete depending on conditions."
    },
    "mistakes": [
      "SN1 does not mean one molecule is involved overall; the name refers to the rate-determining unimolecular step.",
      "SN2 inversion is not racemisation.",
      "A mechanism must reproduce both the overall equation and the observed rate law."
    ],
    "check": {
      "question": "Which mechanism is concerted and gives inversion at a stereogenic carbon?",
      "options": [
        "SN1",
        "SN2",
        "E1",
        "Radical chain"
      ],
      "correctIndex": 1,
      "explanation": "SN2 is a single concerted backside-displacement step, producing Walden inversion."
    }
  },
  {
    "topic": "Stereochemistry",
    "intro": "Stereochemistry describes the three-dimensional arrangement of atoms. It matters because molecules with the same connectivity can behave differently when their spatial arrangements differ.",
    "objectives": [
      "Identify stereogenic centres and enantiomers.",
      "Assign R/S and E/Z descriptors.",
      "Distinguish optical activity, racemates and meso compounds."
    ],
    "sections": [
      {
        "title": "1. Chirality and isomer relationships",
        "body": "A chiral molecule is not superimposable on its mirror image. A tetrahedral carbon attached to four different groups is a common stereogenic centre, but axial, planar and helical chirality also exist. Enantiomers are non-superimposable mirror images. Diastereomers are stereoisomers that are not mirror images and often have different physical properties.",
        "points": [
          "A molecule with a mirror plane is achiral, even if it contains stereogenic centres (a meso compound).",
          "A racemate is an equimolar mixture of two enantiomers and has zero net optical rotation.",
          "A molecule with n independent stereogenic centres has at most 2ⁿ stereoisomers; symmetry can reduce the number."
        ]
      },
      {
        "title": "2. R/S and Fischer projections",
        "body": "CIP priority is assigned by atomic number at the first point of difference. With the lowest-priority group pointing away, trace 1→2→3: clockwise is R and counter-clockwise is S. If the lowest-priority group points toward the viewer, reverse the result. In a Fischer projection, horizontal bonds project toward the viewer and vertical bonds project away.",
        "points": [
          "Isotopes of the same element are ranked by mass number.",
          "Multiple bonds use duplicate-atom conventions in CIP ranking.",
          "A 180° rotation of a Fischer projection preserves configuration; a 90° in-plane rotation does not."
        ]
      },
      {
        "title": "3. E/Z and optical rotation",
        "body": "For an alkene, assign CIP priorities on each double-bond carbon. Higher-priority groups on the same side give Z; opposite sides give E. Optical rotation (+ or −) is an experimental direction and does not follow automatically from R or S. Specific rotation depends on wavelength, temperature, path length and concentration.",
        "points": [
          "Each alkene carbon needs two different substituents for E/Z isomerism.",
          "Enantiomers rotate plane-polarised light by equal magnitudes in opposite directions under the same conditions.",
          "Diastereomers are not required to have equal and opposite optical rotations."
        ]
      }
    ],
    "formulas": [
      {
        "name": "Maximum stereoisomer count",
        "expression": "maximum = 2ⁿ",
        "note": "n independent stereogenic centres; symmetry may reduce the actual count."
      },
      {
        "name": "Enantiomeric excess",
        "expression": "ee = |%major − %minor|",
        "note": "For a mixture containing only two enantiomers."
      }
    ],
    "worked": {
      "prompt": "A mixture contains 70% of one enantiomer and 30% of the other. Find the enantiomeric excess.",
      "steps": [
        "Identify the major and minor enantiomer percentages.",
        "Subtract: ee = 70 − 30.",
        "Express the result as a percentage."
      ],
      "result": "The enantiomeric excess is 40%."
    },
    "mistakes": [
      "R does not mean dextrorotatory (+), and S does not mean levorotatory (−).",
      "A racemate is a mixture; a meso compound is a single achiral molecule.",
      "Do not forget to reverse R/S when priority 4 points toward the viewer."
    ],
    "check": {
      "question": "In a Fischer projection, which bonds point toward the viewer?",
      "options": [
        "Vertical bonds",
        "Horizontal bonds",
        "Both vertical and horizontal",
        "Neither"
      ],
      "correctIndex": 1,
      "explanation": "Horizontal bonds project toward the viewer; vertical bonds project away."
    }
  },
  {
    "topic": "Inorganic chemistry",
    "intro": "Inorganic chemistry studies elements, ions, solids and compounds beyond the main focus of carbon frameworks. Periodic trends and electron configurations help explain reactivity and bonding.",
    "objectives": [
      "Explain periodic trends using effective nuclear charge and shielding.",
      "Assign oxidation states and compare element compounds.",
      "Relate oxide character and group trends to bonding."
    ],
    "sections": [
      {
        "title": "1. Periodic trends",
        "body": "Across a period, effective nuclear charge generally rises because proton number increases while shielding changes less dramatically. Atomic radius usually decreases, and first ionisation energy generally increases with exceptions from subshell structure and electron pairing. Down a group, additional shells increase size and shielding, so ionisation energy usually decreases.",
        "points": [
          "A smaller atom can hold valence electrons more strongly if effective nuclear attraction is larger.",
          "Electron affinity trends contain exceptions, especially for very small orbitals.",
          "Electronegativity describes attraction for shared electrons in a bond."
        ]
      },
      {
        "title": "2. Oxidation states and oxide character",
        "body": "Oxidation state is formal electron bookkeeping. Main-group elements show characteristic oxidation-state patterns from their valence configurations. Across a period, oxides generally change from more basic to amphoteric to more acidic, although actual behaviour depends on bonding and oxidation state.",
        "points": [
          "Group 1 oxides are usually strongly basic; many nonmetal oxides are acidic.",
          "Aluminium oxide is amphoteric and reacts with both acids and strong bases.",
          "Fluorine is −1 in compounds; oxygen is usually −2 but has exceptions."
        ]
      },
      {
        "title": "3. Group chemistry and structure",
        "body": "Down groups, bond strengths, hydride stability and acidity often change because atomic size and orbital overlap change. The inert-pair effect can stabilise lower oxidation states in heavier p-block elements. Allotropy describes different structural forms of the same element, such as diamond and graphite for carbon.",
        "points": [
          "Hydrogen-halide acid strength in water generally increases from HF to HI as the H–X bond weakens.",
          "Graphite conducts electricity because it has delocalised electrons; diamond is a 3D covalent network.",
          "Always specify the compound and oxidation state when discussing an element's properties."
        ]
      }
    ],
    "formulas": [
      {
        "name": "Oxidation-state sum",
        "expression": "Σ oxidation states = overall charge",
        "note": "Use known values and solve for the unknown."
      }
    ],
    "worked": {
      "prompt": "Calculate the oxidation state of chromium in Cr₂O₇²⁻.",
      "steps": [
        "Oxygen contributes 7 × (−2) = −14.",
        "Let chromium's oxidation state be x; there are two Cr atoms.",
        "2x − 14 = −2, so 2x = 12 and x = +6."
      ],
      "result": "Each chromium is in oxidation state +6."
    },
    "mistakes": [
      "Periodic trends have exceptions; do not treat them as absolute rules.",
      "Oxidation state is not always equal to the true charge on an atom.",
      "Distinguish an element's allotropes from its isotopes."
    ],
    "check": {
      "question": "Why is graphite able to conduct electricity?",
      "options": [
        "It contains mobile metal ions",
        "It has delocalised electrons",
        "It is made of separate ions",
        "It has no covalent bonds"
      ],
      "correctIndex": 1,
      "explanation": "Each sp² carbon contributes a p electron to a delocalised system that can carry charge."
    }
  },
  {
    "topic": "Coordination chemistry",
    "intro": "Coordination compounds contain a central metal atom or ion bonded to surrounding ligands. Ligand identity and geometry influence colour, magnetism, stability and substitution behaviour.",
    "objectives": [
      "Determine coordination number and oxidation state.",
      "Classify ligands and predict common geometries.",
      "Understand crystal-field splitting and complex isomerism."
    ],
    "sections": [
      {
        "title": "1. Ligands and coordination number",
        "body": "A ligand donates one or more electron pairs to a central metal. Monodentate ligands bind through one donor atom; bidentate and multidentate ligands bind through multiple donor atoms. Coordination number counts the donor atoms directly attached to the metal, not simply the number of ligand molecules.",
        "points": [
          "NH₃, H₂O and Cl⁻ are common monodentate ligands.",
          "Ethylenediamine (en) is bidentate; EDTA⁴⁻ is commonly hexadentate.",
          "A chelate ring forms when a multidentate ligand binds multiple sites on the same metal."
        ]
      },
      {
        "title": "2. Oxidation state, shape and crystal fields",
        "body": "The complex charge equals the metal oxidation state plus ligand charges. Common geometries include tetrahedral, square planar and octahedral. In an octahedral field, the five d orbitals split into lower t₂g and higher e_g sets. The relative size of splitting and pairing energy determines high-spin or low-spin occupancy for many metal ions.",
        "points": [
          "CN⁻ and CO are strong-field ligands in many series; H₂O and halides are generally weaker-field.",
          "Unpaired d electrons cause paramagnetism; all paired electrons give diamagnetism.",
          "The octahedral splitting is denoted Δo; tetrahedral splitting is smaller for comparable systems."
        ]
      },
      {
        "title": "3. Isomerism and reactivity",
        "body": "Coordination compounds can show ionisation, linkage, coordination, geometrical and optical isomerism. Labile describes fast ligand substitution; inert describes slow ligand substitution. Thermodynamic stability is measured by formation constants, while kinetic inertness is a separate property.",
        "points": [
          "Cis/trans arrangements occur in suitable square-planar and octahedral complexes.",
          "Ambidentate ligands can bind through different donor atoms, giving linkage isomers.",
          "The chelate effect often favours complexes with multidentate ligands through entropy and multiple attachment."
        ]
      }
    ],
    "formulas": [
      {
        "name": "Complex charge",
        "expression": "charge(complex) = oxidation state(M) + Σ ligand charges",
        "note": "Neutral ligands contribute zero."
      },
      {
        "name": "Spin-only magnetic moment",
        "expression": "μ = √(n(n + 2)) BM",
        "note": "n is the number of unpaired electrons."
      }
    ],
    "worked": {
      "prompt": "Find the oxidation state of cobalt in [Co(NH₃)₅Cl]²⁺.",
      "steps": [
        "NH₃ is neutral and coordinated Cl contributes −1.",
        "Let cobalt oxidation state be x; total complex charge is +2.",
        "x + 0 − 1 = +2, so x = +3."
      ],
      "result": "Cobalt is in oxidation state +3; six donor atoms make the coordination number 6."
    },
    "mistakes": [
      "Coordination number counts donor atoms, not ligand molecules.",
      "Labile/inert describe substitution rates, not equilibrium stability.",
      "A strong-field ligand does not guarantee low spin for every metal and geometry."
    ],
    "check": {
      "question": "How many donor atoms bind to the metal in [Co(en)₂Cl₂]⁺?",
      "options": [
        "4",
        "5",
        "6",
        "8"
      ],
      "correctIndex": 2,
      "explanation": "Each en ligand donates through two atoms (2 × 2 = 4); two Cl ligands add two more, so coordination number is 6."
    }
  },
  {
    "topic": "Analytical chemistry",
    "intro": "Analytical chemistry answers two broad questions: what substances are present (qualitative analysis), and how much is present (quantitative analysis). Reliable results require sound sampling, calibration and uncertainty control.",
    "objectives": [
      "Distinguish qualitative and quantitative analysis.",
      "Explain titration, calibration and Beer–Lambert law.",
      "Compare chromatography and spectroscopy."
    ],
    "sections": [
      {
        "title": "1. Sampling and classical analysis",
        "body": "A representative sample is essential: an inaccurate sample cannot be rescued by a precise instrument. Gravimetry measures mass after a defined chemical conversion; titrimetry measures the volume of a standard solution needed to react stoichiometrically with an analyte. An indicator or instrumental signal helps locate the endpoint, which should be close to the equivalence point.",
        "points": [
          "At equivalence, reactants have combined in stoichiometric proportions.",
          "A standard solution has a known concentration.",
          "Blank correction accounts for background signal or reagent contribution."
        ]
      },
      {
        "title": "2. Spectroscopy and calibration",
        "body": "Spectroscopic methods measure interaction of matter with electromagnetic radiation. UV–visible absorbance can quantify concentration when a suitable calibration or absorptivity is known. IR spectroscopy identifies bond vibrations; NMR gives information about chemical environments; mass spectrometry measures mass-to-charge ratios. A calibration curve relates instrument response to known standards.",
        "points": [
          "Beer–Lambert law: A = εlc within its linear working range.",
          "Accuracy is closeness to a reference; precision is repeatability.",
          "Matrix effects can suppress or enhance a signal, so matrix matching or standard addition may be useful."
        ]
      },
      {
        "title": "3. Separation and quality control",
        "body": "Chromatography separates components because they partition differently between a mobile phase and stationary phase. Retention and selectivity depend on interactions, solvent, temperature and column conditions. Quality control uses blanks, replicates, reference materials, recovery experiments and internal standards to detect contamination, bias and variability.",
        "points": [
          "In reversed-phase HPLC, the stationary phase is usually hydrophobic.",
          "A stronger interaction with the stationary phase generally increases retention.",
          "Limit of detection and limit of quantification are different performance measures."
        ]
      }
    ],
    "formulas": [
      {
        "name": "Beer–Lambert law",
        "expression": "A = εlc",
        "note": "A absorbance; ε molar absorptivity; l path length; c concentration."
      },
      {
        "name": "Dilution",
        "expression": "C₁V₁ = C₂V₂",
        "note": "For dilution without reaction."
      },
      {
        "name": "Relative error",
        "expression": "% error = |measured − accepted| / accepted × 100",
        "note": "Use consistent units."
      }
    ],
    "worked": {
      "prompt": "A solution has absorbance 0.30, ε = 150 L mol⁻¹ cm⁻¹ and l = 1.00 cm. Find concentration.",
      "steps": [
        "Rearrange A = εlc to c = A/(εl).",
        "Substitute c = 0.30/(150 × 1.00).",
        "Calculate and retain mol L⁻¹ units."
      ],
      "result": "c = 0.0020 mol L⁻¹."
    },
    "mistakes": [
      "An indicator endpoint is not exactly the same concept as the equivalence point.",
      "Precision does not guarantee accuracy if the method is biased.",
      "Check the units and path length when applying Beer–Lambert law."
    ],
    "check": {
      "question": "Which technique separates compounds through different interactions with stationary and mobile phases?",
      "options": [
        "Titration",
        "Chromatography",
        "Calorimetry",
        "Nuclear magnetic resonance"
      ],
      "correctIndex": 1,
      "explanation": "Chromatography separates substances through differential partitioning or adsorption between stationary and mobile phases."
    }
  },
  {
    "topic": "Biochemistry",
    "intro": "Biochemistry explains the chemistry of living systems. Major molecular classes—proteins, carbohydrates, lipids and nucleic acids—are built from smaller units and participate in energy transfer and information storage.",
    "objectives": [
      "Identify major biomolecule structures and linkages.",
      "Explain enzyme activity and inhibition.",
      "Outline central pathways of energy metabolism."
    ],
    "sections": [
      {
        "title": "1. Proteins and enzymes",
        "body": "Proteins are polymers of amino acids linked by peptide (amide) bonds. Primary structure is the sequence; secondary structure includes alpha helices and beta sheets; tertiary structure is the overall fold; quaternary structure describes multiple subunits. Enzymes lower activation energy by binding substrates and stabilising transition-state character, but they do not change reaction equilibrium.",
        "points": [
          "Disulfide bonds can form between cysteine residues.",
          "The active site provides a specific binding and catalytic environment.",
          "Competitive inhibition raises apparent Km in the simple model; pure noncompetitive inhibition lowers Vmax."
        ]
      },
      {
        "title": "2. Carbohydrates, lipids and nucleic acids",
        "body": "Carbohydrates include monosaccharides, disaccharides and polysaccharides. The anomeric carbon appears when a sugar cyclises. Lipids include triacylglycerols and phospholipids; phospholipids are amphipathic and form bilayers. Nucleic acids are polymers of nucleotides linked by phosphodiester bonds; DNA stores genetic information and RNA participates in its expression.",
        "points": [
          "Cellulose has β(1→4) glucose links; starch and glycogen contain α-linked glucose.",
          "DNA uses deoxyribose and thymine; RNA uses ribose and uracil.",
          "A nucleotide is a nucleoside plus phosphate group(s)."
        ]
      },
      {
        "title": "3. Metabolism and bioenergetics",
        "body": "Metabolism consists of catabolic pathways that release energy and anabolic pathways that use energy to build molecules. Glycolysis converts glucose into pyruvate, the citric acid cycle oxidises acetyl units, and the electron transport chain uses reducing equivalents to generate a proton gradient that drives ATP synthesis. NADH and NADPH carry reducing equivalents in different metabolic contexts.",
        "points": [
          "Glycolysis has a net yield of two ATP per glucose before further aerobic metabolism.",
          "In aerobic respiration, oxygen is the terminal electron acceptor and is reduced to water.",
          "Beta-oxidation shortens fatty acids, producing acetyl-CoA and reduced cofactors."
        ]
      }
    ],
    "formulas": [
      {
        "name": "Michaelis–Menten equation",
        "expression": "v = Vmax[S]/(Km + [S])",
        "note": "For the simple steady-state enzyme model."
      },
      {
        "name": "Catalytic efficiency",
        "expression": "kcat/Km",
        "note": "A useful measure at low substrate concentration."
      }
    ],
    "worked": {
      "prompt": "In simple Michaelis–Menten kinetics, [S] = Km. What fraction of Vmax is the rate?",
      "steps": [
        "Use v = Vmax[S]/(Km + [S]).",
        "Substitute [S] = Km: v = VmaxKm/(Km + Km).",
        "Simplify the fraction to one half."
      ],
      "result": "v = Vmax/2."
    },
    "mistakes": [
      "A peptide bond is an amide bond, not an ester.",
      "Do not confuse ATP production by substrate-level phosphorylation with oxidative phosphorylation.",
      "Enzymes change rate, not equilibrium position."
    ],
    "check": {
      "question": "Which bond links amino acids in a protein chain?",
      "options": [
        "Glycosidic bond",
        "Peptide bond",
        "Phosphodiester bond",
        "Disulfide bond"
      ],
      "correctIndex": 1,
      "explanation": "Amino acids are linked by peptide bonds, which are amide linkages between the carboxyl group of one residue and amino group of the next."
    }
  },
  {
    "topic": "Nuclear chemistry",
    "intro": "Nuclear chemistry studies changes in atomic nuclei, including radioactive decay, nuclear reactions and the energy associated with mass differences. Nuclear reactions can transform elements, unlike ordinary chemical reactions.",
    "objectives": [
      "Balance nuclear equations and identify decay modes.",
      "Use half-life and activity relationships.",
      "Explain mass defect, binding energy, fission and fusion."
    ],
    "sections": [
      {
        "title": "1. Nuclear notation and decay",
        "body": "A nuclide is specified by proton number Z and mass number A. In alpha decay, A decreases by four and Z by two. In beta-minus decay, a neutron converts to a proton, so Z rises by one while A remains unchanged. In beta-plus decay or electron capture, a proton converts to a neutron, so Z falls by one. Gamma emission releases excitation energy without changing A or Z.",
        "points": [
          "Balance both mass number and atomic number in nuclear equations.",
          "Isotopes have the same Z but different A.",
          "Radioactive decay is spontaneous and, for a given nuclide, follows a statistical decay law."
        ]
      },
      {
        "title": "2. Half-life and activity",
        "body": "Half-life is the time required for the number of undecayed parent nuclei (or activity) to fall to half its initial value. After each half-life, the remaining fraction is halved again. Activity is the number of decays per second and is measured in becquerels. Absorbed dose and effective dose are different quantities with different units.",
        "points": [
          "After n half-lives, fraction remaining = (1/2)ⁿ.",
          "Activity A = λN, where λ is the decay constant.",
          "Bq measures decays per second; Gy measures absorbed energy per mass; Sv includes biological weighting."
        ]
      },
      {
        "title": "3. Binding energy and nuclear reactions",
        "body": "The nuclear mass is less than the sum of the masses of separated protons and neutrons. This mass defect corresponds to binding energy through E = Δmc². Binding energy per nucleon is high near iron and nickel. Fission of very heavy nuclei and fusion of light nuclei can release energy when products have greater binding energy per nucleon.",
        "points": [
          "Nuclear energy is much larger per reaction than typical chemical bond energy.",
          "A chain reaction depends on whether emitted neutrons cause further fissions.",
          "Nuclear reaction equations must conserve charge and nucleon number."
        ]
      }
    ],
    "formulas": [
      {
        "name": "Decay law",
        "expression": "N = N₀e^(−λt)",
        "note": "N₀ initial nuclei; λ decay constant."
      },
      {
        "name": "Half-life",
        "expression": "t½ = ln 2 / λ",
        "note": "Equivalent to 0.693/λ."
      },
      {
        "name": "Activity",
        "expression": "A = λN",
        "note": "Measured in Bq."
      },
      {
        "name": "Mass–energy",
        "expression": "E = Δmc²",
        "note": "Convert mass units consistently."
      }
    ],
    "worked": {
      "prompt": "A sample has a half-life of 6 hours. What fraction remains after 18 hours?",
      "steps": [
        "Number of half-lives = 18/6 = 3.",
        "After each half-life, one half of the remaining nuclei survive.",
        "Remaining fraction = (1/2)³."
      ],
      "result": "1/8 (12.5%) of the original radioactive nuclei remain."
    },
    "mistakes": [
      "Alpha decay changes both A and Z; gamma emission changes neither.",
      "Half-life does not depend on the initial amount for a given radionuclide.",
      "Do not use activity (Bq), absorbed dose (Gy) and effective dose (Sv) interchangeably."
    ],
    "check": {
      "question": "Which decay leaves mass number unchanged but increases atomic number by one?",
      "options": [
        "Alpha decay",
        "Beta-minus decay",
        "Gamma emission",
        "Neutron emission"
      ],
      "correctIndex": 1,
      "explanation": "In beta-minus decay, a neutron becomes a proton, electron and antineutrino. A remains constant and Z increases by one."
    }
  }
];
