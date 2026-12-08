import type { ChapterCuratedGuide } from './physicsFormulas';

export const CHEMISTRY_CURATED_GUIDES: Record<string, ChapterCuratedGuide> = {
  'chem-class11-ch01-mole-concept': {
    formulas: [
      { name: 'Moles, Molarity & Molality', formula: 'n = \\frac{w}{M} = \\frac{N}{N_A} = \\frac{V_{\\text{STP}}}{22.4\\text{ L}},\\quad M = \\frac{n}{V_L},\\quad m = \\frac{n}{w_{\\text{solvent(kg)}}}', note: 'Molality (m) and mole fraction (χ) are temperature-independent' },
      { name: 'Molarity–Molality Conversion', formula: 'm = \\frac{1000 M}{1000 d - M\\cdot M_{\\text{solute}}}', note: 'd = density of solution in g/mL' },
      { name: 'Dilution & Mixing Law', formula: 'M_1 V_1 = M_2 V_2,\\quad M_{\\text{mix}} = \\frac{M_1 V_1 + M_2 V_2}{V_1 + V_2}', note: 'Use equivalent normality N1V1 = N2V2 for titrations' },
    ],
    trap: {
      trap: 'Assuming Molarity is temperature-independent.',
      reality: 'Volume expands with temperature, so Molarity and Normality decrease as temperature rises.',
      tip: 'To find limiting reagent instantly, divide initial moles of each reactant by its stoichiometric coefficient.',
    },
    shortcut: {
      title: 'Limiting Reagent Ratio Check',
      description: 'Compare moles/stoichiometric-coefficient for each reactant; the smallest value is strictly the limiting reagent.',
      formula: '\\text{LR} = \\min_i \\left(\\frac{n_i}{\\nu_i}\\right)',
    },
  },
  'chem-class11-ch02-structure-of-atom': {
    formulas: [
      { name: 'Bohr Orbit Radius & Energy', formula: 'r_n = 0.529\\frac{n^2}{Z}\\text{ \\AA},\\quad E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV/atom}', note: 'For 1 mole multiply by N_A or use −1312 Z²/n² kJ/mol' },
      { name: 'Angular Momentum & Nodes', formula: 'mvr = \\frac{nh}{2\\pi},\\quad \\text{Radial nodes} = n - l - 1,\\; \\text{Angular nodes} = l', note: 'Total nodes = n − 1' },
      { name: 'Heisenberg Uncertainty Principle', formula: '\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi}', note: 'Write Δp = mΔv carefully' },
    ],
    trap: {
      trap: 'Counting 3p or 4d radial nodes as n − l instead of n − l − 1.',
      reality: 'Radial (spherical) nodes = n − l − 1; Angular (planar) nodes = l; Total nodes = n − 1.',
      tip: 'Remember Cr (3d5 4s1) and Cu (3d10 4s1) anomalous configurations.',
    },
    shortcut: {
      title: 'Orbital Energy (n + l) Rule',
      description: 'Lower (n + l) fills first; if tied, lower n fills first.',
      formula: 'E \\uparrow \\text{ with } (n + l)',
    },
  },
  'chem-class11-ch03-periodicity': {
    formulas: [
      { name: 'Pauling & Mulliken Electronegativity', formula: '\\chi_{\\text{Pauling}} = \\frac{\\text{IE} + \\text{EA}}{5.6\\text{ (eV)}}', note: 'F (4.0) > O (3.5) > N ≈ Cl (3.0)' },
      { name: 'Periodic Trends Exceptions', formula: '\\text{IE}_1: \\text{Be} > \\text{B},\\; \\text{N} > \\text{O};\\quad |\\Delta_{\\text{eg}} H|: \\text{Cl} > \\text{F},\\; \\text{S} > \\text{O}', note: 'Half-filled and full-filled subshells cause IE jumps; 2p compact repulsion lowers F/O EA' },
    ],
    trap: {
      trap: 'Ranking Fluorine electron gain enthalpy magnitude above Chlorine.',
      reality: 'Cl > F > Br > I in magnitude of electron gain enthalpy due to 2p inter-electronic repulsion in F.',
      tip: 'In isoelectronic ions, ionic radius strictly decreases as atomic number Z increases.',
    },
    shortcut: {
      title: 'Oxide Acidic Character',
      description: 'Higher oxidation state of central element = stronger acidic character; across a period acidity increases.',
      formula: '\\text{N}_2\\text{O}_5 > \\text{N}_2\\text{O}_3,\\quad \\text{Cl}_2\\text{O}_7\\text{ (strongest acid)}',
    },
  },
  'chem-class11-ch04-chemical-bonding': {
    formulas: [
      { name: 'Steric Number (Hybridization)', formula: 'SN = \\frac{1}{2}(V + M - C + A)', note: 'V = valence e⁻ of central atom, M = monovalent atoms, C = +charge, A = −charge' },
      { name: 'Bond Order via MOT', formula: 'BO = \\frac{N_b - N_a}{2}', note: 'For total e⁻ ≤ 14, σ(2pz) lies ABOVE π(2px)=π(2py)' },
      { name: 'Dipole Moment & % Ionic Character', formula: '\\%\\text{ Ionic} = \\frac{\\mu_{\\text{obs}}}{\\mu_{\\text{calc}}}\\times 100', note: 'Check symmetry cancellation: BF3, CO2, CCl4, XeF4 have μ = 0' },
    ],
    trap: {
      trap: 'Using O2/F2 MO energy ordering (σ2pz below π2p) for B2, C2, N2.',
      reality: 'Up to 14 electrons (N2), s-p mixing places π2px = π2py BELOW σ2pz. B2 is paramagnetic!',
      tip: 'Memorize 14-electron BO shortcut: BO(14)=3, then decrease by 0.5 for each step away (±1 e⁻).',
    },
    shortcut: {
      title: 'MOT 14-Electron Bond Order Ladder',
      description: 'Count total valence/molecular electrons directly without drawing MO diagrams.',
      formula: '14e^- \\to 3.0,\\; 15e^- \\to 2.5,\\; 16e^- \\to 2.0,\\; 13e^- \\to 2.5',
    },
  },
  'chem-class11-ch05-states-of-matter': {
    formulas: [
      { name: 'Ideal & van der Waals Equations', formula: '\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT', note: 'High a = easier liquefaction; b = 4 × excluded volume per mole' },
      { name: 'Compressibility Factor Z', formula: 'Z = \\frac{PV}{nRT} = \\frac{V_{\\text{real}}}{V_{\\text{ideal}}}', note: 'Z < 1 (attractive forces dominate); Z > 1 (repulsive forces dominate)' },
      { name: 'Kinetic Speeds Ratio', formula: 'v_{\\text{mp}} : v_{\\text{avg}} : v_{\\text{rms}} = \\sqrt{2} : \\sqrt{\\frac{8}{\\pi}} : \\sqrt{3} = 1 : 1.128 : 1.224', note: 'Always in order rms > avg > mp' },
    ],
    trap: {
      trap: 'Confusing van der Waals constant b with actual molecular volume V_m.',
      reality: 'Excluded volume b = 4 N_A V_molecule (4 times actual volume of 1 mole of spheres).',
      tip: 'Boyle temperature T_B = a/(Rb); Critical temperature T_c = 8a/(27Rb).',
    },
    shortcut: {
      title: 'Graham Effusion Rate Law',
      description: 'Compare molar effusion/diffusion rates cleanly via pressure and inverse square-root of molar mass.',
      formula: '\\frac{r_1}{r_2} = \\frac{P_1}{P_2}\\sqrt{\\frac{M_2}{M_1}}',
    },
  },
  'chem-class11-ch06-chemical-thermodynamics': {
    formulas: [
      { name: 'Chemistry First Law & Work', formula: '\\Delta U = q + w,\\quad w = -P_{\\text{ext}}\\Delta V,\\quad w_{\\text{rev,iso}} = -2.303nRT\\log\\frac{V_2}{V_1}', note: 'Work done BY system is negative in IUPAC Chemistry convention' },
      { name: 'Enthalpy & Δn_g Relation', formula: '\\Delta H = \\Delta U + \\Delta n_g RT', note: 'Count ONLY gaseous moles for Δn_g; use R = 8.314 J/mol·K (keep units consistent!)' },
      { name: 'Gibbs Free Energy & Spontaneity', formula: '\\Delta G = \\Delta H - T\\Delta S,\\quad \\Delta G^\\circ = -2.303RT\\log K', note: 'Spontaneous when ΔG < 0; at phase equilibrium ΔG = 0 -> ΔS = ΔH/T' },
    ],
    trap: {
      trap: 'Mixing kJ (for ΔH) and J (for R and ΔS) inside ΔG = ΔH − TΔS or ΔH = ΔU + Δn_g RT.',
      reality: 'Convert R = 8.314×10^−3 kJ/(mol·K) when ΔH/ΔU is in kJ/mol.',
      tip: 'Bond enthalpy formula is strictly: Δ_r H = Σ BE(Reactants) − Σ BE(Products) (opposite to Δ_f H!).',
    },
    shortcut: {
      title: 'Reaction Enthalpy Sign Flip Check',
      description: 'Use Products − Reactants for Δ_f H° / Δ_c H°, but Reactants − Products for Bond Enthalpies.',
      formula: '\\Delta H = \\sum \\Delta_f H_{\\text{prod}} - \\sum \\Delta_f H_{\\text{react}}',
    },
  },
  'chem-class11-ch07-chemical-equilibrium': {
    formulas: [
      { name: 'Kp and Kc Relation', formula: 'K_p = K_c (RT)^{\\Delta n_g}', note: 'Only include gaseous species when calculating K and Δn_g' },
      { name: 'van\'t Hoff Temperature Equation', formula: '\\log\\frac{K_2}{K_1} = \\frac{\\Delta H^\\circ}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)', note: 'Endothermic (ΔH > 0): K increases with T; Exothermic: K decreases' },
    ],
    trap: {
      trap: 'Assuming adding an inert gas at constant volume shifts equilibrium.',
      reality: 'At constant V, partial pressures of reacting gases stay unchanged so equilibrium does NOT shift.',
      tip: 'Only temperature changes the numerical value of K_p or K_c!',
    },
    shortcut: {
      title: 'Degree of Dissociation α',
      description: 'For A ⇌ nB from vapour density D (theoretical) and d (observed): α = (D − d) / [(n − 1)d].',
      formula: '\\alpha = \\frac{D - d}{(n - 1)d}',
    },
  },
  'chem-class11-ch08-ionic-equilibrium': {
    formulas: [
      { name: 'Henderson-Hasselbalch Buffer Equations', formula: '\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]},\\quad \\text{pOH} = \\text{p}K_b + \\log\\frac{[\\text{Salt}]}{[\\text{Base}]}', note: 'Max buffer capacity occurs when [Salt] = [Acid] (pH = pK_a)' },
      { name: 'Salt Hydrolysis (WA + SB)', formula: '\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a + \\log C)', note: 'For WA + WB salt: pH = 7 + 1/2(pK_a − pK_b), independent of concentration!' },
      { name: 'Solubility Product Ksp', formula: 'A_x B_y(s) \\rightleftharpoons xA^{y+} + yB^{x-} \\implies K_{sp} = x^x y^y s^{x+y}', note: 'Precipitation occurs only when Ionic Product Q_sp > K_sp' },
    ],
    trap: {
      trap: 'Calculating pH of 10^−8 M HCl as pH = 8 (basic!).',
      reality: 'Include water auto-ionization [H+] = 10^−7 M; exact pH of 10^−8 M HCl is ~6.98 (strictly < 7).',
      tip: 'Always check if C < 10^−6 M for strong acids/bases.',
    },
    shortcut: {
      title: 'Common Ion Solubility Reduction',
      description: 'Ignore the smaller s term from weak salt when common ion concentration C >> s.',
      formula: 's\' \\approx \\frac{K_{sp}}{C^y}',
    },
  },
  'chem-class11-ch09-redox-reactions': {
    formulas: [
      { name: 'Law of Chemical Equivalence', formula: 'n_{\\text{eq}} = \\text{Moles}\\times n\\text{-factor} = N\\times V_L = M\\times n_f\\times V_L', note: 'Equivalents of Oxidant = Equivalents of Reductant' },
      { name: 'Important JEE n-Factors', formula: '\\text{MnO}_4^- \\xrightarrow{H^+} \\text{Mn}^{2+}\\;(n_f=5),\\quad \\text{Cr}_2\\text{O}_7^{2-} \\xrightarrow{H^+} 2\\text{Cr}^{3+}\\;(n_f=6)', note: 'KMnO4 in neutral/faintly alkaline -> MnO2 (n_f = 3); C2O4^2- -> 2CO2 (n_f = 2)' },
    ],
    trap: {
      trap: 'Calculating peroxide oxidation states like CrO5 (+10) or H2SO5 (+8) via naive algebra.',
      reality: 'Maximum oxidation state cannot exceed valence group number! CrO5 has 2 peroxo (−O−O−) links so Cr is +6; H2SO5 has S = +6.',
      tip: 'Draw Lewis structures whenever naive oxidation number exceeds group number.',
    },
    shortcut: {
      title: 'Disproportionation n-Factor',
      description: 'When same species gets both oxidized (n1) and reduced (n2), combined n-factor uses harmonic sum.',
      formula: '\\frac{1}{n_f} = \\frac{1}{n_1} + \\frac{1}{n_2}',
    },
  },
  'chem-class11-ch10-hydrogen': {
    formulas: [
      { name: 'Volume Strength of H2O2', formula: '\\text{Volume Strength} = 11.2\\times M = 5.6\\times N', note: '10 V H2O2 has Normality = 10/5.6 = 1.79 N and Molarity = 0.89 M' },
      { name: 'Hardness of Water (ppm CaCO3)', formula: '\\text{ppm} = \\frac{\\text{Mass of CaCO}_3\\text{ eq}}{\\text{Mass of water}}\\times 10^6', note: 'Temporary hardness = Ca/Mg bicarbonates; Permanent = chlorides/sulphates' },
    ],
    trap: {
      trap: 'Mixing up 11.2 M vs 5.6 N in Volume Strength of H2O2 (at STP 22.4 L vs 22.7 L).',
      reality: '2 H2O2 -> 2 H2O + O2: 2 moles H2O2 give 22.4 L O2 -> 1 M gives 11.2 V; n-factor = 2 so N = 2M.',
      tip: 'Memorize: Volume Strength = 11.2 × Molarity.',
    },
    shortcut: {
      title: 'Non-Planar Open-Book H2O2',
      description: 'H2O2 has an open-book structure with dihedral angle ~111.5° (gas) and ~90.2° (solid).',
      formula: '\\text{H}_2\\text{O}_2: \\text{sp}^3\\text{ O, non-planar}',
    },
  },
  'chem-class11-ch11-s-block-elements': {
    formulas: [
      { name: 'Hydration & Thermal Stability', formula: '\\text{Hydration: } \\text{Li}^+ > \\text{Na}^+ > \\text{K}^+ > \\text{Rb}^+ > \\text{Cs}^+', note: 'In aqueous solution, Li+ has largest hydrated radius and lowest ionic mobility' },
      { name: 'Solvay Process & Quicklime/Plaster', formula: '\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}\\xrightarrow{393\\text{ K}} \\text{CaSO}_4\\cdot\\frac{1}{2}\\text{H}_2\\text{O} + \\frac{3}{2}\\text{H}_2\\text{O}', note: 'Solvay fails for K2CO3 because KHCO3 is too soluble to precipitate' },
    ],
    trap: {
      trap: 'Assuming Li is weakest reducing agent in aqueous solution due to high ionization enthalpy.',
      reality: 'Li has the MOST negative E° (−3.04 V) in water because of huge hydration enthalpy of Li+.',
      tip: 'Alkali carbonates/nitrates thermal stability increases down the group; Li2CO3 decomposes to Li2O + CO2.',
    },
    shortcut: {
      title: 'Liquid Ammonia Blue Solution',
      description: 'Dilute alkali metals in liquid NH3 are paramagnetic & deep blue due to ammoniated electrons; concentrated becomes bronze & diamagnetic.',
      formula: 'M + (x+y)\\text{NH}_3 \\to [M(\\text{NH}_3)_x]^+ + [e(\\text{NH}_3)_y]^-',
    },
  },
  'chem-class11-ch12-goc': {
    formulas: [
      { name: 'Degree of Unsaturation (DBE)', formula: '\\text{DBE} = C + 1 - \\frac{H + X - N}{2}', note: 'O and S do not affect DBE; each ring or π bond adds +1' },
      { name: 'Huckel Aromaticity Rule', formula: '(4n + 2)\\,\\pi\\text{ electrons}', note: 'Must be cyclic, planar, completely conjugated' },
      { name: 'Kjeldahl Nitrogen %', formula: '\\% N = \\frac{1.4 \\times N_{\\text{acid}} \\times V_{\\text{used}}}{w_{\\text{sample}}}', note: 'Fails for nitro, azo, and pyridine-ring nitrogen' },
    ],
    trap: {
      trap: 'Ranking basicity of aliphatic amines in water strictly by +I effect (3° > 2° > 1°).',
      reality: 'In aqueous medium, solvation + steric + +I gives 2° > 1° > 3° (methyl) and 2° > 3° > 1° (ethyl)!',
      tip: 'Check solvent carefully: Gas phase follows 3° > 2° > 1°; Water reverses 1°/3°.',
    },
    shortcut: {
      title: 'Ortho Effect in Substituted Benzoic Acids',
      description: 'Almost ANY ortho-substituent (electron-donating OR electron-withdrawing) increases acidity of benzoic acid relative to parent!',
      formula: 'o\\text{-R-C}_6\\text{H}_4\\text{COOH} > \\text{C}_6\\text{H}_5\\text{COOH}',
    },
  },
  'chem-class11-ch13-hydrocarbons': {
    formulas: [
      { name: 'Wurtz & Kolbe Electrolysis', formula: '2R-X + 2Na \\xrightarrow{\\text{dry ether}} R-R', note: 'Wurtz best for symmetrical even-carbon alkanes' },
      { name: 'Alkene Addition Regioselectivity', formula: '\\text{HX}: \\text{Markovnikov};\\quad \\text{HBr + ROOR}: \\text{Anti-Markovnikov}', note: 'Peroxide Kharash effect works ONLY with HBr (not HCl or HI)' },
      { name: 'Reductive Ozonolysis', formula: 'R_1R_2C=CR_3R_4 \\xrightarrow{\\text{O}_3,\\;\\text{Zn/H}_2\\text{O}} R_1R_2C=O + O=CR_3R_4', note: 'Mentally cleave C=C and attach =O to both ends' },
    ],
    trap: {
      trap: 'Applying Anti-Markovnikov peroxide rule to HCl or HI.',
      reality: 'Peroxide radical addition is thermodynamically favorable in BOTH propagation steps ONLY for HBr.',
      tip: 'Always check carbocation rearrangement (hydride/methyl shift) in acid-catalyzed hydration of alkenes!',
    },
    shortcut: {
      title: 'Lindlar vs Birch Reduction',
      description: 'Alkyne + H2/Pd-CaCO3 (Lindlar) -> cis-alkene; Alkyne + Na/liq.NH3 (Birch) -> trans-alkene.',
      formula: '\\text{Lindlar} \\to \\text{cis},\\quad \\text{Na/NH}_3 \\to \\text{trans}',
    },
  },
  'chem-class11-ch14-environmental-chemistry': {
    formulas: [
      { name: 'BOD & Clean Water Benchmarks', formula: '\\text{Clean water BOD} < 5\\text{ ppm},\\quad \\text{Polluted BOD} > 17\\text{ ppm}', note: 'Dissolved oxygen in cold water reaches ~10 ppm; < 6 ppm harms fish' },
      { name: 'Smog & Acid Rain Threshold', formula: '\\text{Normal rain pH} \\approx 5.6,\\quad \\text{Acid rain pH} < 5.6', note: 'Classical smog = reducing (SO2 + smoke); Photochemical smog = oxidizing (O3, PAN, NO2)' },
    ],
    trap: {
      trap: 'Confusing Classical (London) smog with Photochemical (Los Angeles) smog.',
      reality: 'Classical = cool humid + reducing (SO2); Photochemical = warm sunny + oxidizing (NO, O3, PAN, acrolein).',
      tip: 'Remember CFCs release Cl• radicals that catalytically destroy stratospheric ozone.',
    },
    shortcut: {
      title: 'Drinking Water Max Limits (NCERT)',
      description: 'Fluoride > 2 ppm mottles teeth; Nitrate > 50 ppm causes methemoglobinemia; Sulphate > 500 ppm acts laxative.',
      formula: '\\text{F}^- \\le 1\\text{ ppm},\\; \\text{NO}_3^- \\le 50\\text{ ppm},\\; \\text{Pb} \\le 50\\text{ ppb}',
    },
  },
  'chem-class12-ch01-solid-state': {
    formulas: [
      { name: 'Crystal Density Formula', formula: '\\rho = \\frac{Z \\times M}{a^3 \\times N_A}', note: 'SCC: Z=1 (a=2r), BCC: Z=2 (√3 a=4r), FCC: Z=4 (√2 a=4r)' },
      { name: 'Packing Efficiency & Voids', formula: '\\text{PE: SCC } 52.4\\%,\\; \\text{BCC } 68\\%,\\; \\text{FCC/HCP } 74\\%', note: 'N spheres -> N octahedral voids (r_v/R = 0.414) and 2N tetrahedral voids (r_v/R = 0.225)' },
    ],
    trap: {
      trap: 'Confusing Schottky and Frenkel defects density impact.',
      reality: 'Schottky (missing ion pairs, e.g. NaCl) DECREASES density; Frenkel (dislocation to interstitial site, e.g. ZnS) keeps density UNCHANGED.',
      tip: 'AgBr shows BOTH Schottky and Frenkel defects!',
    },
    shortcut: {
      title: 'FCC/BCC Nearest Neighbor Distance',
      description: 'FCC touching along face diagonal -> d = a/√2; BCC along body diagonal -> d = √3 a/2.',
      formula: 'r_{\\text{FCC}} = \\frac{a}{2\\sqrt{2}},\\quad r_{\\text{BCC}} = \\frac{\\sqrt{3}a}{4}',
    },
  },
  'chem-class12-ch02-solutions': {
    formulas: [
      { name: 'Raoult Law & RLVP', formula: '\\frac{P^\\circ - P_s}{P^\\circ} = i\\chi_{\\text{solute}}', note: 'Exact form uses P_s in denominator if moles_solute is not negligible' },
      { name: 'Boiling Elevation, Freezing Depression & Osmotic Pressure', formula: '\\Delta T_b = i K_b m,\\quad \\Delta T_f = i K_f m,\\quad \\Pi = i C R T', note: 'Osmotic pressure is preferred for polymers/proteins molar mass' },
      { name: 'van\'t Hoff Factor i', formula: 'i = 1 + (n - 1)\\alpha\\text{ (dissoc.)},\\quad i = 1 - \\left(1 - \\frac{1}{n}\\right)\\alpha\\text{ (assoc.)}', note: 'Dimerization of acetic acid in benzene gives i ≈ 0.5' },
    ],
    trap: {
      trap: 'Forgetting van\'t Hoff factor i for electrolytes or associating solutes like CH3COOH in benzene.',
      reality: 'Always multiply colligative formulas by i (NaCl -> 2, CaCl2 -> 3, K4[Fe(CN)6] -> 5).',
      tip: 'Positive deviation from Raoult law = minimum boiling azeotrope (ethanol + water); Negative = max boiling azeotrope.',
    },
    shortcut: {
      title: 'Isotonic Solutions Shortcut',
      description: 'Isotonic solutions at same temperature satisfy i1 C1 = i2 C2.',
      formula: 'i_1 \\frac{w_1}{M_1 V_1} = i_2 \\frac{w_2}{M_2 V_2}',
    },
  },
  'chem-class12-ch03-electrochemistry': {
    formulas: [
      { name: 'Nernst Equation (298 K)', formula: 'E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n}\\log Q,\\quad \\Delta G^\\circ = -nFE^\\circ_{\\text{cell}}', note: 'At equilibrium E_cell = 0 -> E°_cell = (0.0591/n) log K_c' },
      { name: 'Conductance & Kohlrausch Law', formula: '\\Lambda_m = \\frac{\\kappa \\times 1000}{M},\\quad \\Lambda_m^\\circ = \\nu_+ \\lambda_+^\\circ + \\nu_- \\lambda_-^\\circ', note: 'On dilution, κ decreases while Λ_m increases' },
      { name: 'Faraday First Law', formula: 'w = \\frac{E \\cdot I \\cdot t}{96500}', note: '1 Faraday = 96500 C deposits 1 gram-equivalent' },
    ],
    trap: {
      trap: 'Adding standard electrode potentials directly to find E° for a third half-reaction.',
      reality: 'E° is intensive! Always add ΔG° = −nFE°: n3 E3° = n1 E1° + n2 E2°.',
      tip: 'Remember ΔG° is additive, NEVER E°!',
    },
    shortcut: {
      title: 'Equilibrium Constant From E° (298 K)',
      description: 'Each 0.059 V per electron shifts log K by 1 (10x).',
      formula: '\\log K = \\frac{n E^\\circ_{\\text{cell}}}{0.0591}',
    },
  },
  'chem-class12-ch04-chemical-kinetics': {
    formulas: [
      { name: 'Zero & First Order Integrated Rate Laws', formula: '[A]_t = [A]_0 - kt\\;(n=0),\\quad k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]_t}\\;(n=1)', note: 'Half-life t_1/2 = 0.693/k is concentration-independent for 1st order' },
      { name: 'nth Order Half-Life Proportionality', formula: 't_{1/2} \\propto [A]_0^{1 - n}', note: 'n=0 -> ∝ [A]0; n=1 -> const; n=2 -> ∝ 1/[A]0' },
      { name: 'Arrhenius Equation', formula: 'k = A e^{-E_a / RT},\\quad \\log\\frac{k_2}{k_1} = \\frac{E_a}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)', note: 'Catalyst lowers E_a without altering ΔH or equilibrium constant K' },
    ],
    trap: {
      trap: 'Substituting final pressure P_total into first-order gas reactions instead of reactant pressure P_A.',
      reality: 'For A(g) -> 2B(g), P_A = 2P_0 − P_total; always express P_A in terms of total pressure first!',
      tip: 'Check t_99.9% = 10 × t_50% and t_99% = 2 × t_90% for 1st order reactions.',
    },
    shortcut: {
      title: '1st Order Milestone Ratios',
      description: 'Save 60 seconds in 1st-order numericals with exact log ratios.',
      formula: 't_{75\\%} = 2t_{50\\%},\\quad t_{87.5\\%} = 3t_{50\\%},\\quad t_{99.9\\%} \\approx 10t_{50\\%}',
    },
  },
  'chem-class12-ch05-surface-chemistry': {
    formulas: [
      { name: 'Freundlich Adsorption Isotherm', formula: '\\frac{x}{m} = k P^{1/n}\\quad (n \\ge 1)', note: 'At high pressure 1/n -> 0 (saturation); log(x/m) vs log P gives slope 1/n' },
      { name: 'Hardy-Schulze Coagulation Rule', formula: '\\text{Flocculating Power} \\propto (\\text{Valency of opposite ion})^6', note: 'Gold number is inversely proportional to protective power of lyophilic colloid' },
    ],
    trap: {
      trap: 'Confusing charge on As2S3 sol vs Fe(OH)3 sol.',
      reality: 'As2S3 sol is NEGATIVELY charged (coagulated by Al3+ > Ba2+ > Na+); Fe(OH)3 sol is POSITIVELY charged.',
      tip: 'Lower Gold Number = HIGHER protective power (Gelatin has smallest gold number!).',
    },
    shortcut: {
      title: 'Adsorption Sign Rule',
      description: 'Adsorption is always exothermic (ΔH < 0) with decrease in entropy (ΔS < 0), spontaneous at low T.',
      formula: '\\Delta H < 0,\\; \\Delta S < 0,\\; \\Delta G < 0',
    },
  },
  'chem-class12-ch06-metallurgy': {
    formulas: [
      { name: 'Ellingham & Self-Reduction', formula: '2\\text{Cu}_2\\text{S} + 3\\text{O}_2 \\to 2\\text{Cu}_2\\text{O} + 2\\text{SO}_2,\\quad \\text{Cu}_2\\text{S} + 2\\text{Cu}_2\\text{O} \\to 6\\text{Cu} + \\text{SO}_2', note: 'Self-reduction used for Cu, Pb, Hg' },
      { name: 'Refining Methods Match', formula: '\\text{Mond}: \\text{Ni(CO)}_4,\\quad \\text{van Arkel}: \\text{Zr/Ti},\\quad \\text{Zone}: \\text{Si/Ge}', note: 'Hall-Heroult reduces Al2O3 dissolved in cryolite (Na3AlF6)' },
    ],
    trap: {
      trap: 'Assigning Cyanide (MacArthur-Forrest) process to Cu/Fe instead of Au/Ag.',
      reality: 'Leaching with NaCN is used specifically for Gold and Silver via [Ag(CN)2]−.',
      tip: 'Calcination = heating without air (carbonates/hydrates); Roasting = heating with excess air (sulphides).',
    },
    shortcut: {
      title: 'Ore Classification Quick Match',
      description: 'Calamine (ZnCO3), Malachite (CuCO3·Cu(OH)2), Galena (PbS), Cassiterite (SnO2), Siderite (FeCO3).',
      formula: '\\text{Froth Flotation} \\leftrightarrow \\text{Sulphide Ores}',
    },
  },
  'chem-class12-ch07-p-block-elements': {
    formulas: [
      { name: 'Oxyacid Basicity (Phosphorus)', formula: '\\text{H}_3\\text{PO}_2\\;(1),\\quad \\text{H}_3\\text{PO}_3\\;(2),\\quad \\text{H}_3\\text{PO}_4\\;(3)', note: 'Only O-H protons are acidic; P-H bonds impart reducing character' },
      { name: 'Oxoacids of Chlorine Strength', formula: '\\text{HClO} < \\text{HClO}_2 < \\text{HClO}_3 < \\text{HClO}_4', note: 'Higher oxidation state = stronger acid and more stable conjugate base' },
    ],
    trap: {
      trap: 'Assuming H3PO3 is tribasic because it has 3 Hydrogens.',
      reality: 'H3PO3 has 2 P−OH bonds and 1 P−H bond, so it is strictly DIBASIC!',
      tip: 'All 3 phosphorus oxyacids (H3PO2, H3PO3, H3PO4) have nearly similar acid strength (pKa ~ 2)!',
    },
    shortcut: {
      title: 'Inert Pair Stability Down Group',
      description: 'Lower oxidation state (+1 in Gr 13, +2 in Gr 14, +3 in Gr 15) becomes more stable at Tl+, Pb2+, Bi3+.',
      formula: '\\text{Pb}^{4+}/\\text{Bi}^{5+} = \\text{strong oxidants}',
    },
  },
  'chem-class12-ch08-d-and-f-block': {
    formulas: [
      { name: 'Spin-Only Magnetic Moment', formula: '\\mu = \\sqrt{n(n + 2)}\\text{ BM}', note: 'n = number of unpaired electrons; e.g., n=5 -> 5.92 BM' },
      { name: 'Chromate <-> Dichromate pH Equilibrium', formula: '2\\text{CrO}_4^{2-} + 2\\text{H}^+ \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-} + \\text{H}_2\\text{O}', note: 'Acidic = Orange (Cr2O7^2−); Basic = Yellow (CrO4^2−)' },
    ],
    trap: {
      trap: 'Thinking Ce4+ and Eu2+ are standard +3 lanthanoids.',
      reality: 'Ce4+ (f0, strong oxidant) and Eu2+ (f7, strong reductant) are key JEE favorites!',
      tip: 'Sc3+, Ti4+, Cu+, Zn2+ are d0 or d10 -> diamagnetic and colorless.',
    },
    shortcut: {
      title: 'KMnO4 Oxidant n-Factor Rule',
      description: 'In acidic medium MnO4− -> Mn2+ (n_f = 5); neutral/weakly basic -> MnO2 (n_f = 3); strongly basic -> MnO4^2− (n_f = 1).',
      formula: 'n_f\\;(\\text{Acid/Neutral/Basic}) = 5 / 3 / 1',
    },
  },
  'chem-class12-ch09-coordination-compounds': {
    formulas: [
      { name: 'Crystal Field Splitting (Octahedral vs Tetrahedral)', formula: '\\Delta_t = \\frac{4}{9}\\Delta_o', note: 'Tetrahedral complexes are almost always high spin (Δ_t < P)' },
      { name: 'CFSE Formula (Octahedral)', formula: '\\text{CFSE} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o + xP', note: 'Strong field ligands (CN−, CO, en) pair electrons when Δ_o > P' },
      { name: 'Effective Atomic Number (EAN)', formula: '\\text{EAN} = Z - \\text{O.S.} + 2\\times \\text{CN}', note: 'Most metal carbonyls obey EAN = next noble gas (36, 54, 86)' },
    ],
    trap: {
      trap: 'Assuming [NiCl4]2− is square planar like [Ni(CN)4]2− and [PtCl4]2−.',
      reality: '[NiCl4]2− is sp3 tetrahedral (paramagnetic, 2 unpaired e−), whereas [Ni(CN)4]2− and ALL 4d/5d d8 complexes ([PtCl4]2−) are dsp2 square planar (diamagnetic)!',
      tip: '4d and 5d metals ALWAYS act as strong-field regardless of ligand!',
    },
    shortcut: {
      title: 'Spectrochemical Strong vs Weak Split',
      description: 'I− < Br− < S2− < SCN− < Cl− < F− < OH− < C2O4^2− < H2O < NCS− < edta < NH3 < en < CN− < CO.',
      formula: '\\text{Carbon/Nitrogen donors (CN}^-,\\text{ CO, en)} = \\text{Strong Field}',
    },
  },
  'chem-class12-ch10-haloalkanes-and-haloarenes': {
    formulas: [
      { name: 'SN1 vs SN2 Reactivity Order', formula: '\\text{SN1: } 3^\\circ > 2^\\circ > 1^\\circ\\;(\\text{carbocation});\\quad \\text{SN2: } \\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ > 3^\\circ', note: 'SN1 gives racemization; SN2 gives 100% Walden inversion' },
      { name: 'Finkelstein & Swarts Reactions', formula: 'R-Cl + \\text{NaI} \\xrightarrow{\\text{acetone}} R-I + \\text{NaCl}\\downarrow', note: 'Swarts uses AgF/Hg2F2/CoF2/SbF3 to synthesize alkyl fluorides' },
    ],
    trap: {
      trap: 'Doing SN1/SN2 on vinyl halides or aryl halides under mild conditions.',
      reality: 'C−X bond has partial double-bond resonance character, making aryl/vinyl halides inert to mild nucleophilic substitution.',
      tip: 'With AgCN, R-X gives ISONITRILE (R-NC); with KCN, R-X gives NITRILE (R-CN)!',
    },
    shortcut: {
      title: 'KNO2 vs AgNO2 Ambident Rule',
      description: 'Ionic KCN/KNO2 attacks via C/O; Covalent AgCN/AgNO2 attacks via lone pair on N.',
      formula: '\\text{KCN} \\to \\text{R-CN},\\quad \\text{AgCN} \\to \\text{R-NC}',
    },
  },
  'chem-class12-ch11-alcohols-phenols-and-ethers': {
    formulas: [
      { name: 'Alcohol Dehydration & Lucas Test', formula: '\\text{Lucas (conc. HCl + ZnCl}_2\\text{)}: 3^\\circ\\text{ instant},\\; 2^\\circ\\text{ ~5 min},\\; 1^\\circ\\text{ no turbidity at RT}', note: 'Rate follows carbocation stability' },
      { name: 'Reimer-Tiemann & Kolbe Reactions', formula: '\\text{Phenol} + \\text{CHCl}_3 + \\text{aq. NaOH} \\to o\\text{-hydroxybenzaldehyde (Salicylaldehyde)}', note: 'With CCl4 instead of CHCl3, Reimer-Tiemann gives Salicylic acid' },
      { name: 'Williamson Ether Synthesis & HI Cleavage', formula: 'R-O-R\' + \\text{HI} \\to \\text{cleaves via SN2 (less hindered)} \\text{ or SN1 (if }3^\\circ\\text{ / benzyl)}', note: '3° alkyl halide + alkoxide gives alkene via E2 instead of ether!' },
    ],
    trap: {
      trap: 'Trying Williamson synthesis with 3° alkyl halide + NaOEt.',
      reality: '3° halide undergoes E2 elimination! Always take 1° alkyl halide + 3° alkoxide.',
      tip: 'In HI cleavage of anisole (Ph-O-CH3), Ph-O bond NEVER breaks — products are Phenol + CH3I!',
    },
    shortcut: {
      title: 'PCC Selective Oxidation',
      description: 'PCC stops oxidation of 1° alcohol cleanly at aldehyde without over-oxidizing to carboxylic acid.',
      formula: 'R-\\text{CH}_2\\text{OH} \\xrightarrow{\\text{PCC}} R-\\text{CHO}',
    },
  },
  'chem-class12-ch12-aldehydes-ketones-and-carboxylic-acids': {
    formulas: [
      { name: 'Aldol Condensation & Cannizzaro', formula: '\\alpha\\text{-H present} \\to \\text{Aldol};\\quad \\text{No }\\alpha\\text{-H} + \\text{conc. NaOH} \\to \\text{Cannizzaro}', note: 'Aldol condensation yields α,β-unsaturated carbonyl on heating' },
      { name: 'Haloform Test Positive Group', formula: '\\text{CH}_3\\text{C}(=\\text{O})-\\quad \\text{or}\\quad \\text{CH}_3\\text{CH}(\\text{OH})-', note: 'Gives yellow CHI3 precipitate with I2 + NaOH' },
      { name: 'Clemmensen vs Wolff-Kishner Reduction', formula: '\\text{C=O} \\xrightarrow{\\text{Zn-Hg/HCl or NH}_2\\text{NH}_2/\\text{KOH}} \\text{CH}_2', note: 'Use Wolff-Kishner (basic) if acid-sensitive −OH group is present; Clemmensen (acidic) if base-sensitive group is present' },
    ],
    trap: {
      trap: 'Assuming benzaldehyde gives Fehling test or esters give haloform test.',
      reality: 'Tollens tests ALL aldehydes (aliphatic + aromatic), whereas Fehling fails for aromatic aldehydes (Ph-CHO)!',
      tip: 'Acetic acid derivatives (CH3COCl, esters, amides) do NOT give haloform test.',
    },
    shortcut: {
      title: 'Carboxylic Acid pKa Ranking',
      description: 'Electron-withdrawing groups (−NO2, −CN, −F, −Cl) stabilize carboxylate anion and boost acidity.',
      formula: '\\text{HCOOH} > \\text{C}_6\\text{H}_5\\text{COOH} > \\text{CH}_3\\text{COOH}',
    },
  },
  'chem-class12-ch13-amines': {
    formulas: [
      { name: 'Gabriel Phthalimide & Hoffmann Bromamide', formula: 'R-\\text{CONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\to R-\\text{NH}_2\\text{ (1 carbon less)}', note: 'Gabriel gives ONLY pure 1° aliphatic amines (never aniline!)' },
      { name: 'Hinsberg Reagent (PhSO2Cl)', formula: '1^\\circ\\to\\text{soluble in KOH},\\quad 2^\\circ\\to\\text{insoluble},\\quad 3^\\circ\\to\\text{no reaction}', note: 'Distinguishes 1°, 2°, 3° amines cleanly' },
      { name: 'Diazonium Salt Coupling', formula: '\\text{Ar-N}_2^+\\text{Cl}^- + \\text{Phenol} \\xrightarrow{\\text{pH 9-10}} \\text{Orange dye};\\; + \\text{Aniline} \\xrightarrow{\\text{pH 4-5}} \\text{Yellow dye}', note: 'Also Sandmeyer (Cu2X2/HX) & Balz-Schiemann (HBF4 -> Ar-F)' },
    ],
    trap: {
      trap: 'Applying Friedel-Crafts reaction directly to Aniline.',
      reality: 'Aniline forms an insoluble salt with Lewis acid AlCl3, strongly deactivating the ring!',
      tip: 'In conc. HNO3/H2SO4 nitration, Aniline gives 47% meta-nitroaniline via anilinium ion!',
    },
    shortcut: {
      title: 'Carbylamine Test Selectivity',
      description: 'CHCl3 + alc. KOH + Heat gives foul-smelling isocyanide (R-NC) ONLY with 1° amines (both aliphatic and aromatic).',
      formula: '1^\\circ\\text{ Amine only } \\xrightarrow{\\text{CHCl}_3/\\text{KOH}} R-\\text{NC}',
    },
  },
  'chem-class12-ch14-biomolecules': {
    formulas: [
      { name: 'Reducing vs Non-Reducing Sugars', formula: '\\text{Reducing: Glucose, Fructose, Maltose, Lactose};\\quad \\text{Non-reducing: Sucrose}', note: 'All monosaccharides + maltose/lactose reduce Tollens/Fehling' },
      { name: 'Isoelectric Point (pI)', formula: '\\text{pI} = \\frac{\\text{p}K_{a1} + \\text{p}K_{a2}}{2}', note: 'At pH = pI, amino acid exists mainly as neutral zwitterion and doesn\'t migrate in electric field' },
      { name: 'DNA vs RNA Base Pairing', formula: '\\text{DNA: A=T, G}\\equiv\\text{C};\\quad \\text{RNA: A, U, G, C}', note: 'DNA sugar = 2-deoxy-D-ribose; RNA sugar = D-ribose' },
    ],
    trap: {
      trap: 'Thinking Fructose is non-reducing because it is a ketose.',
      reality: 'In basic Tollens/Fehling media, fructose tautomerizes (Lobry de Bruyn) into glucose/mannose and IS reducing!',
      tip: 'Only Sucrose among common disaccharides is non-reducing (linkage between C1-glucose & C2-fructose).',
    },
    shortcut: {
      title: 'Fat-Soluble vs Water-Soluble Vitamins',
      description: 'Vitamins A, D, E, K are fat-soluble (stored in liver); B-complex and C are water-soluble (except B12).',
      formula: '\\text{Fat-soluble: ADEK};\\quad \\text{Water-soluble: B, C}',
    },
  },
  'chem-class12-ch15-polymers': {
    formulas: [
      { name: 'Key Addition Polymers', formula: '\\text{Neoprene} \\leftarrow \\text{Chloroprene};\\quad \\text{Buna-N} \\leftarrow \\text{1,3-Butadiene + Acrylonitrile}', note: 'Natural rubber is cis-1,4-polyisoprene; vulcanized with S (3–5%)' },
      { name: 'Key Condensation & Biodegradable', formula: '\\text{Nylon-6,6} \\leftarrow \\text{HMDA + Adipic acid};\\quad \\text{PHBV} \\leftarrow \\text{3-HB + 3-HV}', note: 'Nylon-6 comes from Caprolactam; Bakelite from Phenol + Formaldehyde' },
    ],
    trap: {
      trap: 'Confusing Nylon-2-nylon-6 with Nylon-6,6 for biodegradability.',
      reality: 'Nylon-2-nylon-6 (Glycine + Aminocaproic acid) and PHBV are BIODEGRADABLE!',
      tip: 'Melamine + Formaldehyde forms unbreakable crockery polymer.',
    },
    shortcut: {
      title: 'Polymer Monomer Decoder',
      description: 'Dacron/Terylene = Ethylene glycol + Terephthalic acid; Glyptal = Ethylene glycol + Phthalic acid.',
      formula: '\\text{Terylene} = \\text{para},\\quad \\text{Glyptal} = \\text{ortho}',
    },
  },
  'chem-class12-ch16-chemistry-in-everyday-life': {
    formulas: [
      { name: 'Drug Class Benchmarks', formula: '\\text{Antacids: Ranitidine/Omeprazole};\\; \\text{Tranquilizers: Equanil/Valium};\\; \\text{Antiseptic: Dettol}', note: '0.2% phenol = antiseptic; 1% phenol = disinfectant' },
      { name: 'Artificial Sweeteners', formula: '\\text{Aspartame (100x)},\\; \\text{Saccharin (550x)},\\; \\text{Sucralose (600x)},\\; \\text{Alitame (2000x)}', note: 'Aspartame is unstable at cooking temperatures' },
    ],
    trap: {
      trap: 'Confusing bactericidal vs bacteriostatic antibiotics.',
      reality: 'Bactericidal: Penicillin, Aminoglycosides, Ofloxacin. Bacteriostatic: Erythromycin, Tetracycline, Chloramphenicol.',
      tip: 'Aspirin acts as BOTH analgesic and antipyretic, and prevents blood clotting (anti-platelet).',
    },
    shortcut: {
      title: 'Detergent Charge Categories',
      description: 'Cationic = Cetyltrimethylammonium bromide (hair conditioners); Anionic = Sodium lauryl sulphate; Non-ionic = PEG + stearic acid.',
      formula: '\\text{Cationic} \\leftrightarrow \\text{Quaternary Ammonium}',
    },
  },
  'chem-class12-ch17-practical-and-salt-analysis': {
    formulas: [
      { name: 'Lassaigne Sodium Fusion Extract Tests', formula: '\\text{N}: \\text{Prussian Blue } \\text{Fe}_4[\\text{Fe(CN)}_6]_3;\\; \\text{S}: \\text{Violet } [\\text{Fe(CN)}_5\\text{NOS}]^{4-}', note: 'Blood-red Fe(SCN)2+ forms if BOTH N and S are present' },
      { name: 'Cation Group Reagents (Gr I to V)', formula: 'I: \\text{dil. HCl},\\; II: \\text{H}_2\\text{S + dil. HCl},\\; III: \\text{NH}_4\\text{OH + NH}_4\\text{Cl},\\; IV: \\text{H}_2\\text{S + NH}_4\\text{OH}', note: 'Common ion suppresses S2− in Gr II so only lower-Ksp sulphides precipitate' },
    ],
    trap: {
      trap: 'Forgetting why NH4Cl is added before NH4OH in Group III cation analysis.',
      reality: 'NH4+ suppresses ionization of NH4OH via common ion effect so Group IV/V hydroxides (Zn, Mg) do NOT precipitate prematurely!',
      tip: 'Brown ring test for NO3− gives [Fe(H2O)5(NO)]2+ (Fe is +1, NO is +1!).',
    },
    shortcut: {
      title: 'Chromyl Chloride Test (Cl− vs Br−/I−)',
      description: 'Heating chloride salt with K2Cr2O7 + conc. H2SO4 gives red CrO2Cl2 vapours (positive ONLY for Cl−, NOT Br−/I− or HgCl2/AgCl).',
      formula: '\\text{Cl}^- \\to \\text{CrO}_2\\text{Cl}_2\\text{ (Red vapours)}',
    },
  },
};
