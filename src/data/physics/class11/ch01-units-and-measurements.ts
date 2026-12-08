import { Chapter } from '../../../types/jee';

export const CHAPTER_01_UNITS_AND_MEASUREMENTS: Chapter = {
  id: 'physics-class11-ch01-units-and-measurements',
  chapterNumber: 1,
  title: 'Units and Measurements',
  subject: 'physics',
  classLevel: 'class11',
  description: 'The foundation stone of physical sciences. Covers SI units, precision measuring instruments (Vernier Calipers, Screw Gauge), error analysis & propagation, significant figures, and dimensional analysis with standard JEE shortcuts.',
  weightage: '1 - 2 Questions (~4 to 8 Marks)',
  quickFormulaSheet: [
    { name: 'Vernier Caliper Least Count', formula: 'LC = 1\\text{ MSD} - 1\\text{ VSD} = \\left(1 - \\frac{n}{m}\\right) \\text{MSD}', note: 'When m divisions of vernier coincide with n divisions of main scale' },
    { name: 'True Reading (Caliper/Screw Gauge)', formula: '\\text{True Reading} = \\text{Observed Reading} - (\\pm\\text{Zero Error})', note: 'Positive error is subtracted; negative error is added' },
    { name: 'Screw Gauge Least Count', formula: 'LC = \\frac{\\text{Pitch}}{\\text{Total Circular Scale Divisions}}', note: 'Pitch = Distance moved per complete rotation' },
    { name: 'Relative & Percentage Error in Product/Power', formula: 'Z = \\frac{A^p B^q}{C^r} \\implies \\frac{\\Delta Z}{Z} = p\\frac{\\Delta A}{A} + q\\frac{\\Delta B}{B} + r\\frac{\\Delta C}{C}', note: 'Errors always add up in worst-case analysis; never subtract errors' },
    { name: 'Speed of Light & EM Constants', formula: 'c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\implies [\\mu_0 \\varepsilon_0] = [L^{-2} T^2]', note: 'Directly gives dimensions without resolving mu0 and eps0 separately' },
    { name: 'Fine Structure & Planck Relations', formula: 'E = h\\nu \\implies [h] = [ML^2T^{-1}] = [\\text{Angular Momentum}]', note: 'Dimensions of h match angular momentum L = mvr' },
    { name: 'Wave Impedance of Free Space', formula: 'Z_0 = \\sqrt{\\frac{\\mu_0}{\\varepsilon_0}} = 376.73\\,\\Omega \\implies [Z_0] = [\\text{Resistance}] = [ML^2T^{-3}A^{-2}]', note: 'Super shortcut in JEE Mains EM dimension problems' },
  ],
  topics: [
    // ==========================================
    // TOPIC 1.1: SI UNITS & BASE QUANTITIES
    // ==========================================
    {
      id: 'phy-c11-ch01-top01',
      chapterId: 'physics-class11-ch01-units-and-measurements',
      topicNumber: '1.1',
      title: 'The International System of Units (SI Units & Base Quantities)',
      ncertReference: 'NCERT Physics Part 1, Sec 1.1 - 1.3',
      theory: {
        overview: 'Physics is an empirical science rooted in quantitative measurement. The International System of Units (SI) defines 7 fundamental (base) physical quantities, 2 supplementary quantities, and countless derived quantities. In JEE Mains, questions from this topic often test supplementary units (radian and steradian), derived units of electromagnetic and thermodynamic quantities, and unit consistency.',
        keyFormulas: [
          { name: 'Plane Angle (Radian)', formula: 'd\\theta = \\frac{ds}{r}', description: 'Ratio of arc length to radius. Radian is dimensionless $[M^0L^0T^0]$ but possesses an SI unit (rad).' },
          { name: 'Solid Angle (Steradian)', formula: 'd\\Omega = \\frac{dA}{r^2}', description: 'Ratio of intercepted spherical surface area to squared radius. Possesses unit steradian (sr) with dimensions $[M^0L^0T^0]$.' },
        ],
        coreConcepts: [
          {
            title: 'The 7 Fundamental SI Base Units',
            content: '1. Length: meter ($m$)\n2. Mass: kilogram ($kg$)\n3. Time: second ($s$)\n4. Electric Current: ampere ($A$)\n5. Thermodynamic Temperature: kelvin ($K$)\n6. Amount of Substance: mole ($mol$)\n7. Luminous Intensity: candela ($cd$)',
            keyPoints: [
              'Supplementary units: Plane angle ($rad$) and Solid angle ($sr$). They are the ONLY quantities that have physical units but are strictly dimensionless.',
              'A quantity can have units and yet be dimensionless (e.g., angle, solid angle, angular displacement).',
              'A quantity CANNOT have dimensions and lack units. If it has dimensions, it must have units.',
            ],
          },
          {
            title: 'Derived SI Units with Special Names Tested in JEE',
            content: 'Frequently tested derived SI units:\n• Magnetic Flux: Weber ($Wb = V\\cdot s = T\\cdot m^2 = kg\\cdot m^2\\cdot s^{-2}\\cdot A^{-1}$)\n• Magnetic Field: Tesla ($T = N\\cdot A^{-1}\\cdot m^{-1} = kg\\cdot s^{-2}\\cdot A^{-1}$)\n• Inductance: Henry ($H = Wb/A = V\\cdot s\\cdot A^{-1}$)\n• Capacitance: Farad ($F = C/V = A^2\\cdot s^4\\cdot kg^{-1}\\cdot m^{-2}$)\n• Conductance: Siemens ($S = \\Omega^{-1}$)',
          },
        ],
        jeeTraps: [
          {
            trap: 'Assuming that dimensionless implies unitless.',
            reality: 'Plane angle (rad) and solid angle (sr) have units but NO dimensions.',
            tip: 'If an assertion-reason question states: "Every dimensionless quantity is unitless", mark it FALSE immediately.',
          },
          {
            trap: 'Confusing luminous intensity ($cd$) with illumination ($lux = lm/m^2$).',
            reality: 'Candela ($cd$) is a base SI unit; lumen ($lm$) and lux are derived units.',
            tip: 'Memorize the exact 7 base units: $m, kg, s, A, K, mol, cd$. Any other unit is derived or supplementary.',
          },
        ],
        shortcuts: [
          {
            title: 'Supplementary Unit Rule',
            description: 'Whenever you see Plane Angle $(\\theta)$ or Solid Angle $(\\Omega)$, write $[M^0 L^0 T^0]$ for dimensions, but remember units are $rad$ and $sr$.',
          },
        ],
      },
      pyqs: [
        {
          id: 'phy-c11-ch01-q01',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top01',
          topicName: 'The International System of Units',
          type: 'mcq',
          question: 'The physical quantity that has no dimensions but has a unit is:',
          options: [
            'Plane angle',
            'Relative density',
            'Refractive index',
            'Strain',
          ],
          correctOptionIndex: 0,
          explanation: '• Plane angle has the unit **radian (rad)**, but its dimensional formula is $\\left[\\frac{\\text{length}}{\\text{length}}\\right] = [M^0L^0T^0]$ (dimensionless).\n• Relative density, refractive index, and strain are both dimensionless AND unitless.\n\nTherefore, **Plane angle** has a unit but no dimensions.',
          keyConcept: 'Supplementary quantities have units (rad, sr) but are dimensionless.',
          difficulty: 'easy',
          exam: {
            year: 2024,
            session: 'Session 1',
            date: '31 Jan 2024',
            shift: 'Shift 2',
            formattedExam: '2024 • Session 1 (31 Jan Shift 2)',
          },
        },
        {
          id: 'phy-c11-ch01-q02',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top01',
          topicName: 'The International System of Units',
          type: 'mcq',
          question: 'Which of the following is NOT a fundamental (base) SI unit?',
          options: [
            'Ampere',
            'Candela',
            'Tesla',
            'Kelvin',
          ],
          correctOptionIndex: 2,
          explanation: 'The 7 fundamental SI units are:\n1. Meter ($m$)\n2. Kilogram ($kg$)\n3. Second ($s$)\n4. Ampere ($A$)\n5. Kelvin ($K$)\n6. Mole ($mol$)\n7. Candela ($cd$)\n\n**Tesla ($T$)** is the derived SI unit of magnetic field ($B = F/(IL) \\implies 1\\text{ T} = 1\\text{ N}\\cdot\\text{A}^{-1}\\cdot\\text{m}^{-1} = \\text{kg}\\cdot\\text{s}^{-2}\\cdot\\text{A}^{-1}$).',
          keyConcept: 'Identification of fundamental SI units vs derived electromagnetic units.',
          difficulty: 'easy',
          exam: {
            year: 2022,
            session: 'Session 1',
            date: '25 Jun 2022',
            shift: 'Shift 1',
            formattedExam: '2022 • Session 1 (25 Jun Shift 1)',
          },
        },
        {
          id: 'phy-c11-ch01-q03',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top01',
          topicName: 'The International System of Units',
          type: 'mcq',
          question: 'If $L, C$ and $R$ represent Inductance, Capacitance and Resistance respectively, which of the following combinations has the dimension of frequency?',
          options: [
            '$\\frac{R}{L}$',
            '$\\frac{1}{RC}$',
            '$\\frac{1}{\\sqrt{LC}}$',
            'All of the above',
          ],
          correctOptionIndex: 3,
          explanation: 'In electrical circuits:\n1. Time constant of $RL$ circuit is $\\tau_L = \\frac{L}{R} \\implies \\left[\\frac{R}{L}\\right] = [T^{-1}] = [\\text{frequency}]$.\n2. Time constant of $RC$ circuit is $\\tau_C = RC \\implies \\left[\\frac{1}{RC}\\right] = [T^{-1}] = [\\text{frequency}]$.\n3. Resonant angular frequency of $LC$ circuit is $\\omega = \\frac{1}{\\sqrt{LC}} \\implies \\left[\\frac{1}{\\sqrt{LC}}\\right] = [T^{-1}] = [\\text{frequency}]$.\n\nHence, **all of the above** combinations have the dimensions of frequency $[T^{-1}]$.',
          keyConcept: 'Circuit time constants $\\tau = RC = L/R$ and resonant frequency $\\omega_0 = 1/\\sqrt{LC}$.',
          difficulty: 'medium',
          exam: {
            year: 2023,
            session: 'Session 2',
            date: '08 Apr 2023',
            shift: 'Shift 1',
            formattedExam: '2023 • Session 2 (08 Apr Shift 1)',
          },
        },
      ],
    },

    // ==========================================
    // TOPIC 1.2: VERNIER CALIPER & SCREW GAUGE
    // ==========================================
    {
      id: 'phy-c11-ch01-top02',
      chapterId: 'physics-class11-ch01-units-and-measurements',
      topicNumber: '1.2',
      title: 'Measurement of Length, Mass and Time & Measuring Instruments (Vernier Caliper & Screw Gauge)',
      ncertReference: 'NCERT Physics Part 1, Sec 1.4 + Practical Physics Syllabus',
      theory: {
        overview: 'Measuring instruments are among the most heavily tested, high-yield sections in JEE Mains. NTA routinely frames questions on Vernier Calipers and Screw Gauges involving non-standard division coincidences, positive/negative zero errors, and backlash errors.',
        keyFormulas: [
          {
            name: 'Vernier Caliper Least Count',
            formula: 'LC = 1\\text{ MSD} - 1\\text{ VSD} = \\left(1 - \\frac{n}{m}\\right) \\text{MSD}',
            description: 'Where $m$ divisions of Vernier scale coincide with $n$ divisions of Main scale ($m\\cdot\\text{VSD} = n\\cdot\\text{MSD}$).',
          },
          {
            name: 'Vernier Caliper Total Reading',
            formula: '\\text{Observed} = \\text{MSR} + (\\text{VSR} \\times LC)',
            description: 'MSR = Main Scale Reading before zero of vernier; VSR = coincident vernier scale division number.',
          },
          {
            name: 'Screw Gauge Least Count',
            formula: 'LC = \\frac{\\text{Pitch}}{\\text{Total Circular Scale Divisions (CSD)}}',
            description: 'Pitch is the linear advancement on the main (pitch) scale in one full $360^\\circ$ rotation of thimble.',
          },
          {
            name: 'Screw Gauge Total Reading',
            formula: '\\text{Observed} = \\text{PSR} + (\\text{CSR} \\times LC)',
            description: 'PSR = Pitch Scale Reading; CSR = coincident circular scale division.',
          },
          {
            name: 'Correct (True) Reading with Zero Error',
            formula: '\\text{True Reading} = \\text{Observed Reading} - (\\text{Zero Error with Sign})',
            description: 'If positive zero error (+e), subtract e. If negative zero error (-e), add |e|.',
          },
        ],
        coreConcepts: [
          {
            title: 'Zero Error in Vernier Caliper',
            content: '• **No Zero Error:** When jaws touch, zero of Vernier coincides exactly with zero of Main scale.\n• **Positive Zero Error:** Zero of Vernier lies to the RIGHT of zero of Main scale. The instrument over-measures by $+e = + (k \\times LC)$, where $k$ is the coincident vernier division.\n• **Negative Zero Error:** Zero of Vernier lies to the LEFT of zero of Main scale. The instrument under-measures by $-e = - (m - k) \\times LC$, where $m$ is total vernier divisions and $k$ is coincident division.',
            diagramSvg: `<svg viewBox="0 0 500 120" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto">
  <rect width="500" height="120" fill="#0f172a" rx="8"/>
  <rect x="20" y="20" width="460" height="40" fill="#1e293b" stroke="#3b82f6" stroke-width="1.5" rx="4"/>
  <text x="30" y="45" fill="#94a3b8" font-size="12" font-family="monospace">MAIN SCALE (1 div = 1 mm)</text>
  <line x1="100" y1="20" x2="100" y2="45" stroke="#38bdf8" stroke-width="2"/>
  <text x="96" y="58" fill="#38bdf8" font-size="10">0</text>
  <line x1="140" y1="20" x2="140" y2="35" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="136" y="58" fill="#94a3b8" font-size="10">1</text>
  <line x1="180" y1="20" x2="180" y2="35" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="176" y="58" fill="#94a3b8" font-size="10">2</text>
  <rect x="110" y="65" width="280" height="40" fill="#1e293b" stroke="#10b981" stroke-width="1.5" rx="4"/>
  <text x="300" y="88" fill="#10b981" font-size="12" font-family="monospace">VERNIER SCALE</text>
  <line x1="118" y1="65" x2="118" y2="90" stroke="#10b981" stroke-width="2"/>
  <text x="115" y="102" fill="#10b981" font-size="10">0</text>
  <path d="M 100 50 L 118 50" stroke="#f59e0b" stroke-width="2" marker-end="url(#arrow)"/>
  <text x="125" y="40" fill="#f59e0b" font-size="11" font-weight="bold">+ Zero Error (to right)</text>
</svg>`,
          },
          {
            title: 'Zero Error in Screw Gauge',
            content: '• **Positive Zero Error:** When studs touch, zero of circular scale lies BELOW reference baseline. Recorded as $+ (n \\times LC)$.\n• **Negative Zero Error:** Zero of circular scale lies ABOVE reference baseline. Recorded as $- (N - n) \\times LC$, where $N$ is total circular divisions.',
          },
        ],
        jeeTraps: [
          {
            trap: 'Directly multiplying the coincident circular division by LC when zero error is negative.',
            reality: 'Negative zero error is $- (N - n) \\times LC$, NOT $- n \\times LC$.',
            tip: 'If 96th division on 100-division scale coincides with reference line when closed, error is $-(100 - 96) \\times LC = -4 \\times LC$.',
          },
          {
            trap: 'Assuming 10 VSD = 9 MSD in every problem.',
            reality: 'JEE frequently alters this: e.g., 20 VSD = 16 MSD, or 50 VSD = 49 MSD, or 1 MSD = 0.5 mm.',
            tip: 'Always derive $LC = 1\\text{ MSD} - 1\\text{ VSD} = \\text{MSD} \\times \\left(1 - \\frac{n}{m}\\right)$ from first principles.',
          },
        ],
        shortcuts: [
          {
            title: 'Instant Least Count Multiplier',
            description: 'If $m$ VSD coincide with $n$ MSD, then $LC = \\frac{m - n}{m} \\times \\text{MSD}$. If $n = m - 1$, then $LC = \\frac{1}{m} \\text{MSD}$.',
          },
        ],
      },
      pyqs: [
        {
          id: 'phy-c11-ch01-q04',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top02',
          topicName: 'Measuring Instruments',
          type: 'mcq',
          question: 'In a vernier calipers, $1\\text{ cm}$ of the main scale is divided into $10$ equal divisions. If $10$ divisions of the vernier scale coincide with $8$ small divisions of the main scale, the least count of the vernier calipers is:',
          options: [
            '$0.01\\text{ cm}$',
            '$0.02\\text{ cm}$',
            '$0.05\\text{ cm}$',
            '$0.005\\text{ cm}$',
          ],
          correctOptionIndex: 1,
          explanation: '1. $1\\text{ cm}$ has $10$ divisions on main scale:\n$$1\\text{ MSD} = \\frac{1\\text{ cm}}{10} = 0.1\\text{ cm} = 1\\text{ mm}$$\n\n2. Given: $10\\text{ VSD} = 8\\text{ MSD} \\implies 1\\text{ VSD} = \\frac{8}{10}\\text{ MSD} = 0.8\\text{ MSD}$.\n\n3. Least Count $(LC) = 1\\text{ MSD} - 1\\text{ VSD}$:\n$$LC = 1\\text{ MSD} - 0.8\\text{ MSD} = 0.2\\text{ MSD} = 0.2 \\times 0.1\\text{ cm} = 0.02\\text{ cm}$$\n\nHence, the least count is $0.02\\text{ cm}$.',
          keyConcept: 'Least Count calculation for non-standard Vernier Calipers: $LC = 1\\text{ MSD} - 1\\text{ VSD}$.',
          difficulty: 'medium',
          exam: {
            year: 2024,
            session: 'Session 1',
            date: '27 Jan 2024',
            shift: 'Shift 1',
            formattedExam: '2024 • Session 1 (27 Jan Shift 1)',
          },
        },
        {
          id: 'phy-c11-ch01-q05',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top02',
          topicName: 'Measuring Instruments',
          type: 'numerical',
          question: 'A screw gauge has a pitch of $0.5\\text{ mm}$ and its circular scale contains $50$ divisions. When the two studs touch each other without any object, the $45\\text{th}$ division of the circular scale coincides with the reference line and the zero of the circular scale lies below the reference line (negative error). When measuring the diameter of a thin wire, the main scale reads $2\\text{ mm}$ and the $20\\text{th}$ circular division coincides with the reference line. The true diameter of the wire is $\\underline{\\quad}\\times 10^{-2}\\text{ cm}$.',
          numericalAnswer: 22.5,
          numericalTolerance: 0.1,
          explanation: 'Step 1: Compute Least Count $(LC)$:\n$$LC = \\frac{\\text{Pitch}}{\\text{Total Circular Divisions}} = \\frac{0.5\\text{ mm}}{50} = 0.01\\text{ mm}$$\n\nStep 2: Determine Zero Error:\nThe 45th division coincides and zero lies below reference line, meaning negative zero error:\n$$\\text{Zero Error} = -(50 - 45) \\times LC = -5 \\times 0.01\\text{ mm} = -0.05\\text{ mm}$$\n\nStep 3: Calculate Observed Reading:\n$$\\text{Observed Reading} = \\text{MSR} + (\\text{CSR} \\times LC) = 2\\text{ mm} + (20 \\times 0.01\\text{ mm}) = 2.20\\text{ mm}$$\n\nStep 4: Calculate True Reading:\n$$\\text{True Reading} = \\text{Observed Reading} - (\\text{Zero Error}) = 2.20\\text{ mm} - (-0.05\\text{ mm}) = 2.25\\text{ mm}$$\n\nConvert to $\\text{cm}$:\n$$2.25\\text{ mm} = 0.225\\text{ cm} = 22.5 \\times 10^{-2}\\text{ cm}$$\n\nHence, the answer is **22.5**.',
          keyConcept: 'Screw gauge negative zero error subtraction and true diameter calculation.',
          trapAlert: 'Remember to subtract negative error: Observed - (-0.05) = Observed + 0.05 mm.',
          difficulty: 'hard',
          exam: {
            year: 2024,
            session: 'Session 2',
            date: '04 Apr 2024',
            shift: 'Shift 1',
            formattedExam: '2024 • Session 2 (04 Apr Shift 1)',
          },
        },
        {
          id: 'phy-c11-ch01-q06',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top02',
          topicName: 'Measuring Instruments',
          type: 'mcq',
          question: 'A vernier calipers has $1\\text{ mm}$ marks on the main scale. It has $20$ equal divisions on the vernier scale which match with $16$ main scale divisions. For this vernier calipers, the least count is:',
          options: [
            '$0.02\\text{ mm}$',
            '$0.05\\text{ mm}$',
            '$0.1\\text{ mm}$',
            '$0.2\\text{ mm}$',
          ],
          correctOptionIndex: 3,
          explanation: '• $1\\text{ MSD} = 1\\text{ mm}$\n• $20\\text{ VSD} = 16\\text{ MSD} \\implies 1\\text{ VSD} = \\frac{16}{20}\\text{ MSD} = 0.8\\text{ mm}$\n\n$$\\text{Least Count} = 1\\text{ MSD} - 1\\text{ VSD} = 1\\text{ mm} - 0.8\\text{ mm} = 0.2\\text{ mm}$$\n\nOption (4) is correct.',
          keyConcept: 'Least Count = 1 MSD - 1 VSD.',
          difficulty: 'easy',
          exam: {
            year: 2023,
            session: 'Session 1',
            date: '25 Jan 2023',
            shift: 'Shift 2',
            formattedExam: '2023 • Session 1 (25 Jan Shift 2)',
          },
        },
        {
          id: 'phy-c11-ch01-q07',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top02',
          topicName: 'Measuring Instruments',
          type: 'mcq',
          question: 'The pitch of a screw gauge is $1\\text{ mm}$ and there are $100$ divisions on circular scale. When faces are in contact, the circular scale zero is $3$ divisions below the main scale line. While measuring diameter of a sphere, main scale reads $4\\text{ mm}$ and circular scale reads $35$. The corrected diameter is:',
          options: [
            '$4.38\\text{ mm}$',
            '$4.32\\text{ mm}$',
            '$4.35\\text{ mm}$',
            '$4.29\\text{ mm}$',
          ],
          correctOptionIndex: 1,
          explanation: '1. Least Count:\n$$LC = \\frac{1\\text{ mm}}{100} = 0.01\\text{ mm}$$\n\n2. Zero Error:\nZero of circular scale is 3 divisions below the reference line $\\implies$ positive zero error:\n$$\\text{Zero Error} = +3 \\times 0.01\\text{ mm} = +0.03\\text{ mm}$$\n\n3. Observed Reading:\n$$\\text{Observed} = 4\\text{ mm} + (35 \\times 0.01\\text{ mm}) = 4.35\\text{ mm}$$\n\n4. Corrected Reading:\n$$\\text{Corrected} = \\text{Observed} - (\\text{Zero Error}) = 4.35\\text{ mm} - 0.03\\text{ mm} = 4.32\\text{ mm}$$\n\nTherefore, option (2) is correct.',
          keyConcept: 'Positive zero error correction: True = Observed - Zero Error.',
          difficulty: 'medium',
          exam: {
            year: 2022,
            session: 'Session 2',
            date: '27 Jul 2022',
            shift: 'Shift 2',
            formattedExam: '2022 • Session 2 (27 Jul Shift 2)',
          },
        },
        {
          id: 'phy-c11-ch01-q08',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top02',
          topicName: 'Measuring Instruments',
          type: 'mcq',
          question: 'In a screw gauge, $5$ complete rotations of the screw cause it to move a linear distance of $0.25\\text{ cm}$. There are $50$ divisions on the circular scale. The least count of the screw gauge is:',
          options: [
            '$0.001\\text{ cm}$',
            '$0.01\\text{ cm}$',
            '$0.005\\text{ cm}$',
            '$0.05\\text{ mm}$',
          ],
          correctOptionIndex: 0,
          explanation: '1. Pitch = distance moved in 1 rotation:\n$$\\text{Pitch} = \\frac{0.25\\text{ cm}}{5} = 0.05\\text{ cm} = 0.5\\text{ mm}$$\n\n2. Least Count:\n$$LC = \\frac{\\text{Pitch}}{\\text{Total circular divisions}} = \\frac{0.05\\text{ cm}}{50} = 0.001\\text{ cm} = 0.01\\text{ mm}$$\n\nOption (1) is correct.',
          keyConcept: 'Multi-rotation pitch calculation.',
          difficulty: 'easy',
          exam: {
            year: 2021,
            session: 'Session 1',
            date: '24 Feb 2021',
            shift: 'Shift 1',
            formattedExam: '2021 • Session 1 (24 Feb Shift 1)',
          },
        },
      ],
    },

    // ==========================================
    // TOPIC 1.3: ERRORS & COMBINATION OF ERRORS
    // ==========================================
    {
      id: 'phy-c11-ch01-top03',
      chapterId: 'physics-class11-ch01-units-and-measurements',
      topicNumber: '1.3',
      title: 'Accuracy, Precision, Errors in Measurement and Combination of Errors',
      ncertReference: 'NCERT Physics Part 1, Sec 1.5',
      theory: {
        overview: 'Accuracy refers to how close a measured value is to the true value. Precision indicates the resolution or limit to which the quantity is measured. In JEE Mains, error propagation problems appear in almost every shift.',
        keyFormulas: [
          {
            name: 'Absolute Error',
            formula: '\\Delta a_i = |a_{\\text{mean}} - a_i|',
            description: 'Magnitude of the difference between the individual measurement and true/mean value.',
          },
          {
            name: 'Relative Error & Percentage Error',
            formula: '\\frac{\\Delta a_{\\text{mean}}}{a_{\\text{mean}}} \\times 100\\%',
            description: 'Fractional uncertainty expressed as a percentage.',
          },
          {
            name: 'Error in Addition/Subtraction',
            formula: 'Z = A \\pm B \\implies \\Delta Z = \\Delta A + \\Delta B',
            description: 'Maximum absolute errors always ADD together in both addition and subtraction.',
          },
          {
            name: 'Error in Product/Quotient/Powers',
            formula: 'Z = \\frac{A^p B^q}{C^r} \\implies \\frac{\\Delta Z}{Z} = p\\left(\\frac{\\Delta A}{A}\\right) + q\\left(\\frac{\\Delta B}{B}\\right) + r\\left(\\frac{\\Delta C}{C}\\right)',
            description: 'Fractional error is linear combination of individual fractional errors weighted by powers.',
          },
          {
            name: 'Acceleration due to gravity by Simple Pendulum',
            formula: 'T = 2\\pi \\sqrt{\\frac{L}{g}} \\implies g = \\frac{4\\pi^2 L}{T^2} \\implies \\frac{\\Delta g}{g} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta T}{T}',
            description: 'Very frequent in JEE. Note that $\\frac{\\Delta T}{T} = \\frac{\\Delta t}{t}$ where $t$ is total time of $N$ oscillations.',
          },
        ],
        coreConcepts: [
          {
            title: 'Precision vs Accuracy',
            content: '• **Accuracy:** Closeness to true value. Affected by systematic errors (calibration error, zero error, temperature variation).\n• **Precision:** Closeness of multiple repeated measurements under same conditions. Determined by the least count of the instrument.',
          },
          {
            title: 'Large vs Small Percentage Errors',
            content: '• For small errors ($\\le 5-10\\%$): Differential approximation works: $\\frac{\\Delta Z}{Z} = n\\frac{\\Delta X}{X}$.\n• For large errors ($> 10\\%$): Must use exact fractional calculation: $\\frac{Z_2 - Z_1}{Z_1} = \\left(1 + \\frac{\\Delta X}{X}\\right)^n - 1$.',
          },
        ],
        jeeTraps: [
          {
            trap: 'Subtracting errors when quantities are divided or subtracted.',
            reality: 'Errors NEVER cancel out! In worst-case error propagation, errors always ADD.',
            tip: 'For $Z = A - B$ or $Z = A/B$, the errors add: $\\Delta Z = \\Delta A + \\Delta B$ and $\\frac{\\Delta Z}{Z} = \\frac{\\Delta A}{A} + \\frac{\\Delta B}{B}$.',
          },
          {
            trap: 'Dividing $\\Delta t$ by $N$ when computing $\\Delta T / T$ for $N$ oscillations.',
            reality: '$\\frac{\\Delta T}{T} = \\frac{\\Delta t / N}{t / N} = \\frac{\\Delta t}{t}$.',
            tip: 'Always use $\\frac{\\Delta t}{t}$ where $t$ is total measured time and $\\Delta t$ is stopwatch least count.',
          },
        ],
        shortcuts: [
          {
            title: 'Maximum Error Dominance Rule',
            description: 'The quantity raised to the highest power contributes the largest fractional error. Focus highest measurement precision on that variable.',
          },
        ],
      },
      pyqs: [
        {
          id: 'phy-c11-ch01-q09',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top03',
          topicName: 'Errors & Combination of Errors',
          type: 'mcq',
          question: 'The percentage errors in the measurement of mass ($m$) and speed ($v$) of a body are $2\\%$ and $3\\%$ respectively. The maximum percentage error in the estimation of its kinetic energy ($K = \\frac{1}{2}mv^2$) is:',
          options: [
            '$5\\%$',
            '$8\\%$',
            '$11\\%$',
            '$12\\%$',
          ],
          correctOptionIndex: 1,
          explanation: 'Kinetic energy is given by:\n$$K = \\frac{1}{2}mv^2$$\n\nTaking logarithmic differential:\n$$\\frac{\\Delta K}{K} = \\frac{\\Delta m}{m} + 2\\left(\\frac{\\Delta v}{v}\\right)$$\n\nMultiplying by $100\\%$:\n$$\\frac{\\Delta K}{K} \\times 100\\% = (2\\%) + 2(3\\%) = 2\\% + 6\\% = 8\\%$$\n\nHence, the maximum percentage error is **8%**.',
          keyConcept: 'Power rule for fractional and percentage error.',
          difficulty: 'easy',
          exam: {
            year: 2024,
            session: 'Session 1',
            date: '29 Jan 2024',
            shift: 'Shift 1',
            formattedExam: '2024 • Session 1 (29 Jan Shift 1)',
          },
        },
        {
          id: 'phy-c11-ch01-q10',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top03',
          topicName: 'Errors & Combination of Errors',
          type: 'numerical',
          question: 'In an experiment to determine the acceleration due to gravity $g$ using a simple pendulum, the length of the pendulum is measured as $L = 100.0\\text{ cm}$ with an accuracy of $1\\text{ mm}$. The time for $100$ oscillations is found to be $90\\text{ s}$ using a wrist watch of $1\\text{ s}$ resolution. The percentage error in the determination of $g$ is $\\underline{\\quad}\\%$ (rounded to one decimal place).',
          numericalAnswer: 2.3,
          numericalTolerance: 0.1,
          explanation: 'We know:\n$$T = 2\\pi \\sqrt{\\frac{L}{g}} \\implies g = \\frac{4\\pi^2 L}{T^2}$$\n\nPercentage error formula:\n$$\\frac{\\Delta g}{g} \\times 100\\% = \\left(\\frac{\\Delta L}{L} + 2\\frac{\\Delta T}{T}\\right) \\times 100\\%$$\n\nGiven:\n• $L = 100.0\\text{ cm}$, $\\Delta L = 1\\text{ mm} = 0.1\\text{ cm} \\implies \\frac{\\Delta L}{L} = \\frac{0.1}{100.0} = 0.001$\n• Total time $t = 90\\text{ s}$, $\\Delta t = 1\\text{ s} \\implies \\frac{\\Delta T}{T} = \\frac{\\Delta t}{t} = \\frac{1}{90} \\approx 0.01111$\n\nNow:\n$$\\frac{\\Delta g}{g} \\times 100 = (0.001 + 2 \\times 0.01111) \\times 100 = (0.001 + 0.02222) \\times 100 = 0.02322 \\times 100 \\approx 2.322\\%$$\n\nRounded to one decimal place, the answer is **2.3**.',
          keyConcept: 'Simple pendulum error in g: $\\frac{\\Delta g}{g} = \\frac{\\Delta L}{L} + 2\\frac{\\Delta t}{t}$.',
          difficulty: 'medium',
          exam: {
            year: 2023,
            session: 'Session 1',
            date: '30 Jan 2023',
            shift: 'Shift 1',
            formattedExam: '2023 • Session 1 (30 Jan Shift 1)',
          },
        },
        {
          id: 'phy-c11-ch01-q11',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top03',
          topicName: 'Errors & Combination of Errors',
          type: 'mcq',
          question: 'A physical quantity $P$ is given by the relation $P = \\frac{A^2 B^3}{C \\sqrt{D}}$. The percentage errors in measurements of $A, B, C$ and $D$ are $1\\%, 2\\%, 3\\%$ and $4\\%$ respectively. The percentage error in $P$ is:',
          options: [
            '$14\\%$',
            '$10\\%$',
            '$13\\%$',
            '$11\\%$',
          ],
          correctOptionIndex: 2,
          explanation: 'Given $P = \\frac{A^2 B^3}{C D^{1/2}}$.\n\nThe maximum percentage error is:\n$$\\frac{\\Delta P}{P} \\times 100 = 2\\left(\\frac{\\Delta A}{A}\\times 100\\right) + 3\\left(\\frac{\\Delta B}{B}\\times 100\\right) + 1\\left(\\frac{\\Delta C}{C}\\times 100\\right) + \\frac{1}{2}\\left(\\frac{\\Delta D}{D}\\times 100\\right)$$\n\nSubstitute given percentage errors:\n$$\\frac{\\Delta P}{P} \\times 100 = 2(1\\%) + 3(2\\%) + 1(3\\%) + \\frac{1}{2}(4\\%)$$\n$$= 2 + 6 + 3 + 2 = 13\\%$$\n\nThus, option (3) is correct.',
          keyConcept: 'Relative error in multi-variable expression.',
          difficulty: 'easy',
          exam: {
            year: 2022,
            session: 'Session 1',
            date: '26 Jun 2022',
            shift: 'Shift 2',
            formattedExam: '2022 • Session 1 (26 Jun Shift 2)',
          },
        },
        {
          id: 'phy-c11-ch01-q12',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top03',
          topicName: 'Errors & Combination of Errors',
          type: 'numerical',
          question: 'The density of a solid sphere is determined by measuring its mass and diameter. The maximum errors in the measurement of mass and diameter are $3\\%$ and $1.5\\%$ respectively. The maximum percentage error in the calculated density is $\\underline{\\quad}\\%$.',
          numericalAnswer: 7.5,
          numericalTolerance: 0.1,
          explanation: 'Density $\\rho = \\frac{\\text{Mass}}{\\text{Volume}} = \\frac{M}{\\frac{4}{3}\\pi \\left(\\frac{D}{2}\\right)^3} = \\frac{6M}{\\pi D^3}$.\n\nRelative error equation:\n$$\\frac{\\Delta \\rho}{\\rho} = \\frac{\\Delta M}{M} + 3\\left(\\frac{\\Delta D}{D}\\right)$$\n\nPercentage error:\n$$\\frac{\\Delta \\rho}{\\rho} \\times 100\\% = 3\\% + 3(1.5\\%) = 3\\% + 4.5\\% = 7.5\\%$$\n\nAnswer is **7.5**.',
          keyConcept: 'Percentage error in sphere density involving diameter cubed.',
          difficulty: 'easy',
          exam: {
            year: 2021,
            session: 'Session 2',
            date: '18 Mar 2021',
            shift: 'Shift 2',
            formattedExam: '2021 • Session 2 (18 Mar Shift 2)',
          },
        },
      ],
    },

    // ==========================================
    // TOPIC 1.4: SIGNIFICANT FIGURES & ROUNDING
    // ==========================================
    {
      id: 'phy-c11-ch01-top04',
      chapterId: 'physics-class11-ch01-units-and-measurements',
      topicNumber: '1.4',
      title: 'Significant Figures and Rounding Off Rules',
      ncertReference: 'NCERT Physics Part 1, Sec 1.6',
      theory: {
        overview: 'Significant figures represent reliably known digits plus the first uncertain digit in a measured value. In recent years, JEE Mains has introduced direct questions on significant figures in subtraction/division and rounding off with the odd/even 5 rule.',
        keyFormulas: [
          {
            name: 'Addition / Subtraction Rule',
            formula: '\\text{Result decimal places} = \\min(\\text{decimal places of inputs})',
            description: 'The final result should retain as many decimal places as there are in the number with the least decimal places.',
          },
          {
            name: 'Multiplication / Division Rule',
            formula: '\\text{Result sig figs} = \\min(\\text{significant figures of inputs})',
            description: 'The final result should retain as many significant figures as there are in the original number with the least significant figures.',
          },
          {
            name: 'Rounding Off Preceding Digit Before 5',
            formula: '\\text{If digit to drop is 5 followed by zeros}: \\begin{cases} \\text{preceding digit unchaged} & \\text{if even} \\\\ \\text{preceding digit increased by 1} & \\text{if odd} \\end{cases}',
            description: 'NCERT standard round-to-even convention: $2.745 \\to 2.74$, but $2.735 \\to 2.74$.',
          },
        ],
        coreConcepts: [
          {
            title: 'The 6 Non-Negotiable Rules for Counting Significant Figures',
            content: '1. All non-zero digits are significant (e.g., $1892$ has 4 sig figs).\n2. All zeros between two non-zero digits are significant (e.g., $2.008$ has 4 sig figs).\n3. Leading zeros (to the left of the first non-zero digit) are NEVER significant (e.g., $0.0052$ has 2 sig figs).\n4. Trailing zeros in a number with a decimal point ARE significant (e.g., $3.500$ has 4 sig figs; $0.0200$ has 3 sig figs).\n5. Trailing zeros in a number without a decimal point are ambiguous and usually NOT significant unless specified by precision (e.g., $4700$ has 2 sig figs; in scientific notation $4.700 \\times 10^3$ has 4 sig figs).\n6. Exact numbers (integers from counting, conversion factors like $c, \\pi, 2$) have INFINITE significant figures.',
          },
        ],
        jeeTraps: [
          {
            trap: 'Counting 10^power in scientific notation towards significant figures.',
            reality: 'The exponential power $10^x$ does NOT affect significant figures. Only the mantissa counts.',
            tip: '$4.50 \\times 10^8$ has exactly 3 significant figures ($4, 5, 0$).',
          },
          {
            trap: 'Applying multiplication rule (counting sig figs) to addition/subtraction problems.',
            reality: 'Addition/subtraction depends on the NUMBER OF DECIMAL PLACES, not total significant figures!',
            tip: '$12.11 + 18.0 + 1.012 = 31.122 \\to 31.1$ (since 18.0 has only 1 decimal place, result has 1 decimal place).',
          },
        ],
        shortcuts: [
          {
            title: 'Round to Even Check',
            description: 'If the number ends in exactly 5 (or 5 followed by zeros), look at the preceding digit: EVEN remains EVEN, ODD becomes EVEN.',
          },
        ],
      },
      pyqs: [
        {
          id: 'phy-c11-ch01-q13',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top04',
          topicName: 'Significant Figures and Rounding Off',
          type: 'mcq',
          question: 'The sides of a rectangle are measured as $10.5\\text{ cm}$ and $2.1\\text{ cm}$. Its area calculated up to the correct number of significant figures is:',
          options: [
            '$22.05\\text{ cm}^2$',
            '$22.1\\text{ cm}^2$',
            '$22\\text{ cm}^2$',
            '$22.0\\text{ cm}^2$',
          ],
          correctOptionIndex: 2,
          explanation: '1. Number of significant figures in $10.5$ is 3.\n2. Number of significant figures in $2.1$ is 2.\n\nIn multiplication, the result must have the same number of significant figures as the factor with the fewest significant figures (which is 2 in this case).\n$$\\text{Area} = 10.5 \\times 2.1 = 22.05\\text{ cm}^2$$\n\nRounding $22.05$ to 2 significant figures gives **$22\\text{ cm}^2$**.\n\nOption (3) is correct.',
          keyConcept: 'Multiplication significant figures rule: final answer has least number of sig figs.',
          difficulty: 'easy',
          exam: {
            year: 2024,
            session: 'Session 1',
            date: '30 Jan 2024',
            shift: 'Shift 2',
            formattedExam: '2024 • Session 1 (30 Jan Shift 2)',
          },
        },
        {
          id: 'phy-c11-ch01-q14',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top04',
          topicName: 'Significant Figures and Rounding Off',
          type: 'mcq',
          question: 'When the number $3.745$ is rounded off to three significant figures according to standard NCERT rules, the result is:',
          options: [
            '$3.75$',
            '$3.74$',
            '$3.740$',
            '$3.70$',
          ],
          correctOptionIndex: 1,
          explanation: 'NCERT rule for rounding off: If the digit to be dropped is 5 followed by zeros (or nothing), the preceding digit is left unchanged if it is even, and increased by 1 if it is odd.\n\nHere, the preceding digit is $4$ (which is even). Hence, it remains unchanged:\n$$3.745 \\longrightarrow 3.74$$\n\nOption (2) is correct.',
          keyConcept: 'Round-to-even rule for trailing 5.',
          difficulty: 'easy',
          exam: {
            year: 2023,
            session: 'Session 2',
            date: '11 Apr 2023',
            shift: 'Shift 1',
            formattedExam: '2023 • Session 2 (11 Apr Shift 1)',
          },
        },
        {
          id: 'phy-c11-ch01-q15',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top04',
          topicName: 'Significant Figures and Rounding Off',
          type: 'mcq',
          question: 'The mass of a box is $2.3\\text{ kg}$. Two gold pieces of masses $20.15\\text{ g}$ and $20.17\\text{ g}$ are added to the box. The total mass of the box correctly reported up to proper significant figures is:',
          options: [
            '$2.34\\text{ kg}$',
            '$2.34032\\text{ kg}$',
            '$2.3\\text{ kg}$',
            '$2.340\\text{ kg}$',
          ],
          correctOptionIndex: 2,
          explanation: '1. Mass of box = $2.3\\text{ kg}$ (1 decimal place in kg).\n2. Mass of pieces = $20.15\\text{ g} = 0.02015\\text{ kg}$ and $20.17\\text{ g} = 0.02017\\text{ kg}$.\n\nTotal mass:\n$$M = 2.3 + 0.02015 + 0.02017 = 2.34032\\text{ kg}$$\n\nIn addition, the final result can have no more decimal places than the measurement with the fewest decimal places ($2.3\\text{ kg}$ has only 1 decimal place).\nRounding $2.34032$ to 1 decimal place gives **$2.3\\text{ kg}$**.',
          keyConcept: 'Addition significant figures depends on least decimal places.',
          difficulty: 'medium',
          exam: {
            year: 2020,
            session: 'Session 1',
            date: '07 Jan 2020',
            shift: 'Shift 1',
            formattedExam: '2020 • Session 1 (07 Jan Shift 1)',
          },
        },
      ],
    },

    // ==========================================
    // TOPIC 1.5: DIMENSIONS & UNIVERSAL CONSTANTS
    // ==========================================
    {
      id: 'phy-c11-ch01-top05',
      chapterId: 'physics-class11-ch01-units-and-measurements',
      topicNumber: '1.5',
      title: 'Dimensions of Physical Quantities & Dimensional Formulae',
      ncertReference: 'NCERT Physics Part 1, Sec 1.7',
      theory: {
        overview: 'Dimensions express the dependence of any physical quantity on the fundamental base quantities. JEE Mains tests dimensional formulae of universal physical constants (Planck constant $h$, Gravitational constant $G$, Permittivity $\\varepsilon_0$, Permeability $\\mu_0$, Stefan constant $\\sigma$, Boltzmann constant $k_B$) and pairs of quantities having identical dimensions.',
        keyFormulas: [
          { name: 'Gravitational Constant (G)', formula: 'F = \\frac{G m_1 m_2}{r^2} \\implies [G] = [M^{-1} L^3 T^{-2}]', description: 'Derived from Newton Law of Universal Gravitation.' },
          { name: 'Planck Constant (h)', formula: 'E = h\\nu \\implies [h] = [ML^2 T^{-1}]', description: 'Has the exact same dimensions as Angular Momentum ($L = mvr$).' },
          { name: 'Permittivity of Free Space (eps0)', formula: 'F = \\frac{q_1 q_2}{4\\pi\\varepsilon_0 r^2} \\implies [\\varepsilon_0] = [M^{-1} L^{-3} T^4 A^2]', description: 'Permittivity in electrostatics.' },
          { name: 'Permeability of Free Space (mu0)', formula: 'F/L = \\frac{\\mu_0 I_1 I_2}{2\\pi d} \\implies [\\mu_0] = [M L T^{-2} A^{-2}]', description: 'Permeability in magnetostatics.' },
          { name: 'Boltzmann Constant (kB)', formula: 'E = \\frac{3}{2}k_B T \\implies [k_B] = [ML^2 T^{-2} K^{-1}]', description: 'Thermal energy per degree of freedom.' },
          { name: 'Stefan-Boltzmann Constant (sigma)', formula: 'E = \\sigma A T^4 t \\implies [\\sigma] = [M T^{-3} K^{-4}]', description: 'Radiated power per unit area per unit $T^4$.' },
        ],
        coreConcepts: [
          {
            title: 'Critical Identical Dimension Pairs Master List for JEE',
            content: '• **$[ML^2 T^{-2}]$:** Work, Kinetic Energy, Potential Energy, Torque, Heat, Internal Energy.\n• **$[ML^2 T^{-1}]$:** Planck constant ($h$), Angular Momentum ($L$).\n• **$[ML^{-1} T^{-2}]$:** Pressure, Stress, Young Modulus ($Y$), Bulk Modulus ($B$), Shear Modulus ($\\eta$), Energy Density.\n• **$[MT^{-2}]$:** Surface Tension, Spring Constant ($k$), Surface Energy.\n• **$[MLT^{-1}]$:** Linear Momentum ($p$), Impulse ($J$).\n• **$[T]$:** Time constant $\\tau = RC$, $\\tau = L/R$, $\\tau = \\sqrt{LC}$.\n• **$[L T^{-1}]$:** Velocity of light $c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}$, $\\sqrt{P/\\rho}$, $\\sqrt{T/\\mu}$.\n• **$[M^0 L^0 T^0]$:** Refractive index, Strain, Dielectric constant, Relative permeability, Angle, Solid angle, Reynolds number.',
          },
        ],
        jeeTraps: [
          {
            trap: 'Mixing up dimensions of Stefan constant $\\sigma$ with Boltzmann constant $k_B$.',
            reality: '$\\sigma$ is power per area per $T^4 \\implies \\frac{W}{m^2 K^4} = [M T^{-3} K^{-4}]$. $k_B$ is energy per temp $\\implies [ML^2 T^{-2} K^{-1}]$.',
            tip: 'Always recall Stefan Law: $\\frac{P}{A} = \\sigma T^4$.',
          },
          {
            trap: 'Solving for $[\\mu_0]$ and $[\\varepsilon_0]$ separately when evaluating $[\\mu_0 \\varepsilon_0]$.',
            reality: 'Use $c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\implies \\mu_0 \\varepsilon_0 = \\frac{1}{c^2} = [L^{-2} T^2]$ in 2 seconds!',
            tip: 'Never break into amperes and kilograms when an EM relationship directly yields the answer.',
          },
        ],
        shortcuts: [
          {
            title: 'Impedance Shortcut',
            description: '$\\sqrt{\\frac{\\mu_0}{\\varepsilon_0}}$ has dimensions of Resistance ($[ML^2 T^{-3} A^{-2}]$).',
          },
          {
            title: 'Electric & Magnetic Energy Density Shortcut',
            description: '$\\frac{1}{2}\\varepsilon_0 E^2$ and $\\frac{B^2}{2\\mu_0}$ both have dimensions of Energy Density = Pressure = $[M L^{-1} T^{-2}]$.',
          },
        ],
      },
      pyqs: [
        {
          id: 'phy-c11-ch01-q16',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top05',
          topicName: 'Dimensions & Universal Constants',
          type: 'mcq',
          question: 'The dimensional formula of $\\frac{B^2}{2\\mu_0}$, where $B$ is magnetic field and $\\mu_0$ is magnetic permeability of vacuum, is identical to that of:',
          options: [
            'Force',
            'Pressure',
            'Power',
            'Surface tension',
          ],
          correctOptionIndex: 1,
          explanation: 'In electromagnetic theory, $\\frac{B^2}{2\\mu_0}$ represents the **magnetic energy density** (energy per unit volume).\n\n$$\\left[\\frac{B^2}{2\\mu_0}\\right] = \\left[\\frac{\\text{Energy}}{\\text{Volume}}\\right] = \\frac{[ML^2 T^{-2}]}{[L^3]} = [ML^{-1} T^{-2}]$$\n\nNow check options:\n• $[\\text{Pressure}] = \\left[\\frac{\\text{Force}}{\\text{Area}}\\right] = \\frac{[MLT^{-2}]}{[L^2]} = [ML^{-1} T^{-2}]$.\n\nThus, $\\frac{B^2}{2\\mu_0}$ has the exact same dimensions as **Pressure**.\n\nOption (2) is correct.',
          keyConcept: 'Energy density = Pressure = $[ML^{-1}T^{-2}]$.',
          difficulty: 'medium',
          exam: {
            year: 2024,
            session: 'Session 1',
            date: '01 Feb 2024',
            shift: 'Shift 1',
            formattedExam: '2024 • Session 1 (01 Feb Shift 1)',
          },
        },
        {
          id: 'phy-c11-ch01-q17',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top05',
          topicName: 'Dimensions & Universal Constants',
          type: 'mcq',
          question: 'Match List-I with List-II:\n\n**List-I (Physical Quantity):**\n(A) Planck constant ($h$)\n(B) Gravitational constant ($G$)\n(C) Permeability of free space ($\\mu_0$)\n(D) Stefan constant ($\\sigma$)\n\n**List-II (Dimensional Formula):**\n(I) $[M^{-1} L^3 T^{-2}]$\n(II) $[M L^2 T^{-1}]$\n(III) $[M T^{-3} K^{-4}]$\n(IV) $[M L T^{-2} A^{-2}]$\n\nChoose the correct answer from the options given below:',
          options: [
            '(A)-(II), (B)-(I), (C)-(IV), (D)-(III)',
            '(A)-(I), (B)-(II), (C)-(III), (D)-(IV)',
            '(A)-(II), (B)-(IV), (C)-(I), (D)-(III)',
            '(A)-(III), (B)-(I), (C)-(IV), (D)-(II)',
          ],
          correctOptionIndex: 0,
          explanation: '• (A) Planck constant: $E = h\\nu \\implies [h] = \\frac{[ML^2 T^{-2}]}{[T^{-1}]} = [ML^2 T^{-1}] \\implies (II)$\n• (B) Gravitational constant: $F = \\frac{G m^2}{r^2} \\implies [G] = \\frac{[MLT^{-2}][L^2]}{[M^2]} = [M^{-1} L^3 T^{-2}] \\implies (I)$\n• (C) Permeability: $F/L = \\frac{\\mu_0 I^2}{2\\pi d} \\implies [\\mu_0] = [M L T^{-2} A^{-2}] \\implies (IV)$\n• (D) Stefan constant: $P/A = \\sigma T^4 \\implies [\\sigma] = \\frac{[ML^2 T^{-3}]}{[L^2][K^4]} = [M T^{-3} K^{-4}] \\implies (III)$\n\nTherefore, the correct match is **(A)-(II), (B)-(I), (C)-(IV), (D)-(III)**.',
          keyConcept: 'Fundamental universal physical constants dimensions match.',
          difficulty: 'medium',
          exam: {
            year: 2024,
            session: 'Session 2',
            date: '06 Apr 2024',
            shift: 'Shift 2',
            formattedExam: '2024 • Session 2 (06 Apr Shift 2)',
          },
        },
        {
          id: 'phy-c11-ch01-q18',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top05',
          topicName: 'Dimensions & Universal Constants',
          type: 'mcq',
          question: 'If the dimensional formula of a physical quantity $X$ is $[M^{-1} L^3 T^{-2}]$, then $X$ is:',
          options: [
            'Surface tension',
            'Universal gravitational constant',
            'Planck constant',
            'Modulus of rigidity',
          ],
          correctOptionIndex: 1,
          explanation: 'From Newton Law of Gravitation:\n$$F = G\\frac{m_1 m_2}{r^2} \\implies G = \\frac{F r^2}{m_1 m_2}$$\n$$[G] = \\frac{[MLT^{-2}][L^2]}{[M^2]} = [M^{-1} L^3 T^{-2}]$$\n\nHence, $X$ represents the **Universal Gravitational Constant**.\n\nOption (2) is correct.',
          keyConcept: 'Identification of physical constants from their dimensions.',
          difficulty: 'easy',
          exam: {
            year: 2023,
            session: 'Session 1',
            date: '29 Jan 2023',
            shift: 'Shift 2',
            formattedExam: '2023 • Session 1 (29 Jan Shift 2)',
          },
        },
        {
          id: 'phy-c11-ch01-q19',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top05',
          topicName: 'Dimensions & Universal Constants',
          type: 'mcq',
          question: 'Which of the following pairs of physical quantities DOES NOT have identical dimensions?',
          options: [
            'Torque and Work',
            'Planck constant and Angular momentum',
            'Surface tension and Spring constant',
            'Pressure and Force',
          ],
          correctOptionIndex: 3,
          explanation: '• Torque and Work both have dimensions $[ML^2 T^{-2}]$.\n• Planck constant and Angular momentum both have dimensions $[ML^2 T^{-1}]$.\n• Surface tension and Spring constant both have dimensions $[MT^{-2}]$.\n• Pressure has dimensions $[ML^{-1} T^{-2}]$, while Force has dimensions $[MLT^{-2}]$. They are NOT identical.\n\nHence, option (4) is correct.',
          keyConcept: 'Comparison of dimensional pairs.',
          difficulty: 'easy',
          exam: {
            year: 2022,
            session: 'Session 1',
            date: '28 Jun 2022',
            shift: 'Shift 1',
            formattedExam: '2022 • Session 1 (28 Jun Shift 1)',
          },
        },
        {
          id: 'phy-c11-ch01-q20',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top05',
          topicName: 'Dimensions & Universal Constants',
          type: 'mcq',
          question: 'The dimension of $\\frac{h}{I}$, where $h$ is Planck constant and $I$ is moment of inertia, is that of:',
          options: [
            'Time',
            'Frequency',
            'Velocity',
            'Acceleration',
          ],
          correctOptionIndex: 1,
          explanation: '1. Dimension of Planck constant $h$:\n$$[h] = [ML^2 T^{-1}]$$\n\n2. Dimension of moment of inertia $I = m r^2$:\n$$[I] = [ML^2]$$\n\n3. Ratio:\n$$\\left[\\frac{h}{I}\\right] = \\frac{[ML^2 T^{-1}]}{[ML^2]} = [T^{-1}]$$\n\n$[T^{-1}]$ is the dimension of **Frequency**.\n\nOption (2) is correct.',
          keyConcept: 'Ratios of fundamental quantities and identifying resulting dimension.',
          difficulty: 'easy',
          exam: {
            year: 2021,
            session: 'Session 1',
            date: '25 Feb 2021',
            shift: 'Shift 2',
            formattedExam: '2021 • Session 1 (25 Feb Shift 2)',
          },
        },
      ],
    },

    // ==========================================
    // TOPIC 1.6: DIMENSIONAL ANALYSIS & APPLICATIONS
    // ==========================================
    {
      id: 'phy-c11-ch01-top06',
      chapterId: 'physics-class11-ch01-units-and-measurements',
      topicNumber: '1.6',
      title: 'Dimensional Analysis and Its Applications (Principle of Homogeneity, Conversions & Derivations)',
      ncertReference: 'NCERT Physics Part 1, Sec 1.8',
      theory: {
        overview: 'Dimensional analysis is based on the Principle of Homogeneity: only physical quantities of the same nature and dimensions can be added or subtracted. Furthermore, mathematical functions (trigonometric $\\sin, \\cos$, exponential $e^x$, logarithmic $\\ln$) must have dimensionless arguments. JEE Mains frequently tests new systems of units where fundamental quantities are replaced by Force, Velocity, Time or Energy, Momentum, Length.',
        keyFormulas: [
          {
            name: 'Principle of Homogeneity',
            formula: 'A \\pm B = C \\implies [A] = [B] = [C]',
            description: 'In any valid physical equation, every additive term on both sides must have identical dimensions.',
          },
          {
            name: 'Dimensionless Arguments',
            formula: '\\sin(\\omega t + kx), e^{-\\alpha t}, \\ln(k x) \\implies [\\omega t] = [kx] = [\\alpha t] = [M^0 L^0 T^0]',
            description: 'Angles, powers of $e$, and arguments of log functions are pure dimensionless numbers.',
          },
          {
            name: 'New Fundamental Units Conversion',
            formula: 'Q = k \\cdot A^x B^y C^z \\implies [Q] = [A]^x [B]^y [C]^z',
            description: 'Equate powers of M, L, T on both sides to solve a 3x3 system of linear equations.',
          },
        ],
        coreConcepts: [
          {
            title: 'Applications of Dimensional Analysis',
            content: '1. **Checking correctness of an equation:** If dimensions of LHS $\\neq$ RHS, the equation is definitely wrong.\n2. **Deducing relation between quantities:** Using method of dimensions (Rayleigh method).\n3. **Converting units between systems:** $n_1 [u_1] = n_2 [u_2] \\implies n_2 = n_1 \\left(\\frac{M_1}{M_2}\\right)^a \\left(\\frac{L_1}{L_2}\\right)^b \\left(\\frac{T_1}{T_2}\\right)^c$.\n4. **Determining dimensions of unknown constants in empirical equations.**',
          },
          {
            title: 'Limitations of Dimensional Analysis',
            content: '• Cannot determine dimensionless constants of proportionality (e.g., $2\\pi$, $1/2$).\n• Fails if a quantity depends on more than 3 fundamental quantities in mechanics.\n• Cannot derive equations involving trigonometric, exponential, or additive terms (e.g., $s = ut + \\frac{1}{2}at^2$).\n• Does not distinguish between scalar and vector quantities (e.g., Work and Torque have same dimensions).',
          },
        ],
        jeeTraps: [
          {
            trap: 'Setting the entire term $A \\sin(\\omega t)$ to dimensionless.',
            reality: 'Only the angle $(\\omega t)$ is dimensionless. The amplitude $A$ carries the dimension of the left-hand quantity!',
            tip: 'In $y = A \\sin(kx - \\omega t)$, $[y] = [A]$, while $[kx] = 1$ and $[\\omega t] = 1$.',
          },
          {
            trap: 'Assuming a dimensionally correct formula is physically correct.',
            reality: 'Dimensional correctness is a necessary condition, NOT a sufficient condition (constants could be missing).',
            tip: 'Assertion: "Every dimensionally correct equation is physically correct" is FALSE.',
          },
        ],
        shortcuts: [
          {
            title: 'Matrix Power Trick for Fundamental Unit Systems',
            description: 'To find dimension of Mass $[M]$ in terms of Force $[F]$, Velocity $[v]$, and Time $[t]$:\n$F = ma = m(v/t) \\implies m = F v^{-1} t \\implies [M] = [F v^{-1} t]$ in just 5 seconds!',
          },
          {
            title: 'Energy Shortcut',
            description: 'Energy = Force $\\times$ Distance = $F \\cdot (v \\cdot t) = [F v t]$.',
          },
        ],
      },
      pyqs: [
        {
          id: 'phy-c11-ch01-q21',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top06',
          topicName: 'Dimensional Analysis and Applications',
          type: 'mcq',
          question: 'If Force ($F$), Velocity ($V$) and Time ($T$) are taken as fundamental physical quantities, the dimensional formula of Mass is:',
          options: [
            '$[F V^{-1} T]$',
            '$[F V T^{-1}]$',
            '$[F V^{-2} T]$',
            '$[F V^{-1} T^{-1}]$',
          ],
          correctOptionIndex: 0,
          explanation: 'Using the relation between Force and Momentum/Acceleration:\n$$F = m a = m \\frac{V}{T}$$\n\nSolving for mass $m$:\n$$m = \\frac{F \\cdot T}{V} = F V^{-1} T$$\n\nTherefore, the dimensional formula of mass in this system is **$[F V^{-1} T]$**.\n\nOption (1) is correct.',
          keyConcept: 'Expressing standard quantities in new fundamental base units using known physical laws.',
          difficulty: 'easy',
          exam: {
            year: 2024,
            session: 'Session 1',
            date: '27 Jan 2024',
            shift: 'Shift 2',
            formattedExam: '2024 • Session 1 (27 Jan Shift 2)',
          },
        },
        {
          id: 'phy-c11-ch01-q22',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top06',
          topicName: 'Dimensional Analysis and Applications',
          type: 'mcq',
          question: 'In the relation $P = \\frac{\\alpha}{\\beta} e^{-\\frac{\\alpha z}{k_B T}}$, where $P$ is pressure, $z$ is distance, $k_B$ is Boltzmann constant and $T$ is temperature, the dimensional formula of $\\beta$ is:',
          options: [
            '$[M^0 L^2 T^0]$',
            '$[M L^2 T^{-1}]$',
            '$[M L^0 T^{-2}]$',
            '$[M^0 L T^0]$',
          ],
          correctOptionIndex: 0,
          explanation: 'Step 1: The argument of an exponential function must be dimensionless:\n$$\\left[\\frac{\\alpha z}{k_B T}\\right] = [M^0 L^0 T^0]$$\n\nWe know that $k_B T$ has dimensions of Energy $[ML^2 T^{-2}]$:\n$$[\\alpha] \\cdot [L] = [k_B T] = [ML^2 T^{-2}] \\implies [\\alpha] = [ML T^{-2}]$$\n\nStep 2: The exponential term $e^{-\\frac{\\alpha z}{k_B T}}$ is dimensionless. Therefore:\n$$[P] = \\left[\\frac{\\alpha}{\\beta}\\right] \\implies [\\beta] = \\frac{[\\alpha]}{[P]}$$\n\nSince $[P] = [ML^{-1} T^{-2}]$ and $[\\alpha] = [ML T^{-2}]$:\n$$[\\beta] = \\frac{[ML T^{-2}]}{[ML^{-1} T^{-2}]} = [M^0 L^2 T^0]$$\n\nThus, $[\\beta] = [M^0 L^2 T^0]$. Option (1) is correct.',
          keyConcept: 'Dimensionless exponential arguments and principle of homogeneity.',
          trapAlert: 'Do not confuse alpha with pressure; alpha/beta equals pressure because e^(...) is dimensionless.',
          difficulty: 'hard',
          exam: {
            year: 2024,
            session: 'Session 2',
            date: '08 Apr 2024',
            shift: 'Shift 1',
            formattedExam: '2024 • Session 2 (08 Apr Shift 1)',
          },
        },
        {
          id: 'phy-c11-ch01-q23',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top06',
          topicName: 'Dimensional Analysis and Applications',
          type: 'mcq',
          question: 'If Energy ($E$), Velocity ($V$) and Time ($T$) are chosen as the fundamental quantities, the dimensional formula for Surface Tension is:',
          options: [
            '$[E V^{-2} T^{-2}]$',
            '$[E V^{-1} T^{-2}]$',
            '$[E V^{-2} T^{-1}]$',
            '$[E^2 V^{-1} T^{-2}]$',
          ],
          correctOptionIndex: 0,
          explanation: 'Surface tension $S = \\frac{\\text{Force}}{\\text{Length}} = \\frac{[MLT^{-2}]}{[L]} = [M T^{-2}]$.\n\nLet $S = E^a V^b T^c$.\nSubstitute dimensions:\n$$[M T^{-2}] = [ML^2 T^{-2}]^a [L T^{-1}]^b [T]^c = M^a L^{2a+b} T^{-2a-b+c}$$\n\nEquating powers:\n• For $M$: $a = 1$\n• For $L$: $2a + b = 0 \\implies 2(1) + b = 0 \\implies b = -2$\n• For $T$: $-2a - b + c = -2 \\implies -2(1) - (-2) + c = -2 \\implies -2 + 2 + c = -2 \\implies c = -2$\n\nTherefore:\n$$[S] = [E^1 V^{-2} T^{-2}] = [E V^{-2} T^{-2}]$$\n\nOption (1) is correct.',
          keyConcept: 'Dimensional derivation with Energy, Velocity, Time as base units.',
          difficulty: 'medium',
          exam: {
            year: 2023,
            session: 'Session 1',
            date: '24 Jan 2023',
            shift: 'Shift 1',
            formattedExam: '2023 • Session 1 (24 Jan Shift 1)',
          },
        },
        {
          id: 'phy-c11-ch01-q24',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top06',
          topicName: 'Dimensional Analysis and Applications',
          type: 'mcq',
          question: 'The velocity $v$ of a particle at time $t$ is given by $v = at + \\frac{b}{t+c}$, where $a, b$ and $c$ are constants. The dimensions of $a, b$ and $c$ are respectively:',
          options: [
            '$[LT^{-2}], [L], [T]$',
            '$[L^2], [T], [LT^2]$',
            '$[LT^2], [LT], [L]$',
            '$[L], [LT], [T^2]$',
          ],
          correctOptionIndex: 0,
          explanation: 'Using the Principle of Homogeneity:\n1. Quantities added together must have the same dimension:\nIn $(t + c)$, $c$ is added to time $t$, so:\n$$[c] = [t] = [T]$$\n\n2. Each additive term in $v$ must have the dimension of velocity $[LT^{-1}]$:\n$$[at] = [v] \\implies [a][T] = [LT^{-1}] \\implies [a] = [LT^{-2}]$$\n\n3. For the second term:\n$$\\left[\\frac{b}{t+c}\\right] = [v] \\implies \\frac{[b]}{[T]} = [LT^{-1}] \\implies [b] = [L]$$\n\nTherefore:\n$[a] = [LT^{-2}], [b] = [L], [c] = [T]$.\n\nOption (1) is correct.',
          keyConcept: 'Principle of Homogeneity in rational expressions.',
          difficulty: 'easy',
          exam: {
            year: 2022,
            session: 'Session 2',
            date: '29 Jul 2022',
            shift: 'Shift 1',
            formattedExam: '2022 • Session 2 (29 Jul Shift 1)',
          },
        },
        {
          id: 'phy-c11-ch01-q25',
          chapterId: 'physics-class11-ch01-units-and-measurements',
          topicId: 'phy-c11-ch01-top06',
          topicName: 'Dimensional Analysis and Applications',
          type: 'mcq',
          question: 'If Planck constant $h$, speed of light in vacuum $c$ and gravitational constant $G$ are taken as three fundamental constants, which of the following combinations has the dimension of length?',
          options: [
            '$\\sqrt{\\frac{h G}{c^3}}$',
            '$\\sqrt{\\frac{h c}{G}}$',
            '$\\frac{\\sqrt{h G}}{c^{5/2}}$',
            '$\\sqrt{\\frac{G c}{h^3}}$',
          ],
          correctOptionIndex: 0,
          explanation: 'This is the celebrated **Planck Length** $l_p$.\n\nLet $l = h^a c^b G^d$.\nDimensions:\n• $[h] = [ML^2 T^{-1}]$\n• $[c] = [LT^{-1}]$\n• $[G] = [M^{-1} L^3 T^{-2}]$\n\n$$[L] = [ML^2 T^{-1}]^a [LT^{-1}]^b [M^{-1} L^3 T^{-2}]^d = M^{a-d} L^{2a+b+3d} T^{-a-b-2d}$$\n\nEquating exponents:\n1. $a - d = 0 \\implies a = d$\n2. $-a - b - 2d = 0 \\implies b = -3a$\n3. $2a + b + 3d = 1 \\implies 2a - 3a + 3a = 1 \\implies 2a = 1 \\implies a = 1/2$\n\nTherefore:\n$$a = 1/2, \\quad d = 1/2, \\quad b = -3/2$$\n\n$$l = \\sqrt{\\frac{h G}{c^3}}$$\n\nOption (1) is correct.',
          keyConcept: 'Planck length derivation via dimensional analysis.',
          difficulty: 'medium',
          exam: {
            year: 2021,
            session: 'Session 2',
            date: '20 Jul 2021',
            shift: 'Shift 2',
            formattedExam: '2021 • Session 2 (20 Jul Shift 2)',
          },
        },
      ],
    },
  ],
};
