import type { ChapterCuratedGuide } from './physicsFormulas';

export const MATH_CURATED_GUIDES: Record<string, ChapterCuratedGuide> = {
  'math-class11-ch01-sets-and-relations': {
    formulas: [
      { name: 'Inclusion-Exclusion & Subset Count', formula: 'n(A\\cup B) = n(A) + n(B) - n(A\\cap B),\\quad |\\mathcal{P}(A)| = 2^n', note: 'For 3 sets: add singles, subtract pairs, add triple intersection' },
      { name: 'Count of Relations from A to B', formula: '\\text{Total relations} = 2^{mn},\\quad \\text{Reflexive} = 2^{n^2 - n},\\quad \\text{Symmetric} = 2^{n(n+1)/2}', note: 'Equivalence = Reflexive + Symmetric + Transitive' },
    ],
    trap: {
      trap: 'Assuming a relation with empty pair condition fails transitivity.',
      reality: 'A relation is vacuously transitive unless you can find (a,b) ∈ R AND (b,c) ∈ R with (a,c) ∉ R.',
      tip: 'Always check vacuous truth carefully for tiny sets!',
    },
    shortcut: {
      title: 'Equivalence Relations = Bell Number',
      description: 'Number of equivalence relations on n elements equals number of partitions B_n (n=1->1, 2->2, 3->5, 4->15).',
      formula: 'B_3 = 5,\\quad B_4 = 15',
    },
  },
  'math-class11-ch02-trigonometric-functions': {
    formulas: [
      { name: 'Sum/Product & Multiple Angle Formulas', formula: '\\sin 2\\theta = \\frac{2\\tan\\theta}{1 + \\tan^2\\theta},\\quad \\cos 2\\theta = \\frac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta} = 1 - 2\\sin^2\\theta', note: 'Triple angles: sin 3θ = 3sin θ − 4sin³θ; cos 3θ = 4cos³θ − 3cos θ' },
      { name: 'Range of a cos θ + b sin θ', formula: '-\\sqrt{a^2 + b^2} \\le a\\cos\\theta + b\\sin\\theta \\le \\sqrt{a^2 + b^2}', note: 'Divide by sqrt(a² + b²) to turn into single sine/cosine' },
      { name: 'General Solutions', formula: '\\sin\\theta = \\sin\\alpha \\implies \\theta = n\\pi + (-1)^n\\alpha,\\quad \\cos\\theta = \\cos\\alpha \\implies \\theta = 2n\\pi \\pm \\alpha', note: 'Always check denominator ≠ 0 and domain after solving' },
    ],
    trap: {
      trap: 'Accepting extraneous roots obtained by squaring or converting to tan(θ/2) when cos(θ/2) = 0.',
      reality: 'Always substitute candidate angles back into the ORIGINAL equation to verify domain.',
      tip: 'Use sin(θ) * sin(60°−θ) * sin(60°+θ) = (1/4) sin 3θ to collapse trig products instantly.',
    },
    shortcut: {
      title: '60° Symmetry Product Identities',
      description: 'Direct collapse of 3-term trigonometric products.',
      formula: '\\cos\\theta\\cos(60^\\circ-\\theta)\\cos(60^\\circ+\\theta) = \\frac{1}{4}\\cos 3\\theta',
    },
  },
  'math-class11-ch03-properties-of-triangle-and-heights': {
    formulas: [
      { name: 'Sine & Cosine Rules', formula: '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R,\\quad \\cos A = \\frac{b^2 + c^2 - a^2}{2bc}', note: 'Area Δ = (1/2) bc sin A = abc / (4R) = r·s' },
      { name: 'Half-Angle & Inradius', formula: '\\tan\\frac{A}{2} = \\sqrt{\\frac{(s-b)(s-c)}{s(s-a)}},\\quad r = \\frac{\\Delta}{s}', note: 's = (a + b + c)/2' },
    ],
    trap: {
      trap: 'Assuming sin A = sin B uniquely implies A = B without checking A + B = 180°.',
      reality: 'In a triangle, A + B < π prevents both being obtuse, but sin A = k still allows acute or obtuse solutions!',
      tip: 'Draw clean right triangles for Elevation/Depression height-and-distance problems.',
    },
    shortcut: {
      title: 'Stepping Tower Height Formula',
      description: 'When elevation changes from α to β after moving distance d toward tower: d = h(cot α − cot β).',
      formula: 'h = \\frac{d}{\\cot\\alpha - \\cot\\beta}',
    },
  },
  'math-class11-ch04-complex-numbers': {
    formulas: [
      { name: 'Modulus, Conjugate & Euler Form', formula: '|z|^2 = z\\bar{z},\\quad z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}', note: 'Rotation by angle α: z_final = z_0 + (z_initial − z_0) e^{iα} (Coni theorem)' },
      { name: 'Cube Roots of Unity (ω)', formula: '1 + \\omega + \\omega^2 = 0,\\quad \\omega^3 = 1', note: 'For nth roots: sum = 0 and product = (−1)^(n−1)' },
      { name: 'Triangle Inequalities', formula: '||z_1| - |z_2|| \\le |z_1 + z_2| \\le |z_1| + |z_2|', note: '|z − z_0| = r represents a circle; |z − z_1| = |z − z_2| is perpendicular bisector' },
    ],
    trap: {
      trap: 'Writing sqrt(a) * sqrt(b) = sqrt(ab) when both a and b are negative.',
      reality: 'sqrt(−4) * sqrt(−9) = (2i)(3i) = −6, NOT +6!',
      tip: 'Always convert arg(z) to principal interval (−π, π] before adding/subtracting arguments.',
    },
    shortcut: {
      title: 'Standard Locus Decoder',
      description: 'Re/Im or arg conditions map straight to lines, circles, or ellipses in the Argand plane.',
      formula: '\\arg\\left(\\frac{z - z_1}{z - z_2}\\right) = \\frac{\\pi}{2} \\implies \\text{circle with } z_1 z_2 \\text{ diameter}',
    },
  },
  'math-class11-ch05-quadratic-equations': {
    formulas: [
      { name: 'Vieta Formulas & Discriminant', formula: '\\alpha + \\beta = -\\frac{b}{a},\\quad \\alpha\\beta = \\frac{c}{a},\\quad D = b^2 - 4ac', note: 'For cubic ax^3+bx^2+cx+d=0: Σα = −b/a, Σαβ = c/a, αβγ = −d/a' },
      { name: 'Location of Roots (Both Roots > k)', formula: 'D \\ge 0,\\quad -\\frac{b}{2a} > k,\\quad a\\cdot f(k) > 0', note: 'If k lies strictly between roots, a·f(k) < 0 alone is necessary & sufficient!' },
      { name: 'Logarithm Change of Base', formula: '\\log_b a = \\frac{\\ln a}{\\ln b},\\quad a^{\\log_a x} = x', note: 'Domain strictly requires argument > 0 and base > 0, base ≠ 1' },
    ],
    trap: {
      trap: 'Forgetting base > 0, base ≠ 1 or argument > 0 while solving logarithmic inequalities.',
      reality: 'If 0 < base < 1, removing log FLIPS the inequality sign!',
      tip: 'Use a·f(k) < 0 whenever asked that a number k lies between the two roots.',
    },
    shortcut: {
      title: 'Newton Identity for Power Sums S_n',
      description: 'If α, β are roots of ax² + bx + c = 0, then S_n = α^n + β^n satisfies linear recurrence.',
      formula: 'a S_n + b S_{n-1} + c S_{n-2} = 0',
    },
  },
  'math-class11-ch06-permutations-and-combinations': {
    formulas: [
      { name: 'Multinomial / Distribution into Groups', formula: '\\text{Non-negative } x_1 + \\dots + x_r = n: \\binom{n+r-1}{r-1}', note: 'Positive integer solutions (x_i ≥ 1): C(n−1, r−1)' },
      { name: 'Dearrangement Formula D_n', formula: 'D_n = n!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\dots + \\frac{(-1)^n}{n!}\\right)', note: 'D1=0, D2=1, D3=2, D4=9, D5=44' },
      { name: 'Total Functions & Bijections', formula: '\\text{Functions } A\\to B: |B|^{|A|},\\quad \\text{One-one}: {}^{|B|}P_{|A|}', note: 'Subtract invalid all-into-one cases via Inclusion-Exclusion for onto functions' },
    ],
    trap: {
      trap: 'Overcounting identical-size unordered groups by forgetting to divide by k!.',
      reality: 'Dividing 2n items into two equal groups of n requires dividing by 2! when groups are unlabeled.',
      tip: 'Memorize D4 = 9 and D5 = 44 to save 2 minutes in letter-envelope problems.',
    },
    shortcut: {
      title: 'Dictionary Rank Shortcut',
      description: 'Count smaller unused letters to the right at each position, multiply by remaining factorial / duplicate factorials.',
      formula: '\\text{Rank} = 1 + \\sum \\text{smaller-right}\\times \\frac{(k)!}{\\prod d_i!}',
    },
  },
  'math-class11-ch07-binomial-theorem': {
    formulas: [
      { name: 'General Term & Multinomial Coefficient', formula: 'T_{r+1} = \\binom{n}{r} x^{n-r} y^r,\\quad \\text{Coeff}(x_1^{n_1}\\dots x_k^{n_k}) = \\frac{n!}{n_1!\\dots n_k!}', note: 'Use x^p exponent check carefully when finding independent term' },
      { name: 'Key Binomial Series Sums', formula: '\\sum_{r=0}^n \\binom{n}{r} = 2^n,\\quad \\sum_{r=0}^n r\\binom{n}{r} = n 2^{n-1},\\quad \\sum_{r=0}^n \\binom{n}{r}^2 = \\binom{2n}{n}', note: 'Substitute x = 1, −1, or differentiate/integrate (1+x)^n' },
    ],
    trap: {
      trap: 'Finding a negative remainder for divisibility questions.',
      reality: 'Standard remainder r must satisfy 0 ≤ r < divisor; if negative, add the divisor!',
      tip: 'To find remainder of a^n mod d, write a = m·d ± 1 and expand binomially.',
    },
    shortcut: {
      title: 'Coefficient Independent of x',
      description: 'In (ax^p + b/x^q)^n, term T_{r+1} is constant when r = np / (p + q).',
      formula: 'r = \\frac{np}{p + q}',
    },
  },
  'math-class11-ch08-sequences-and-series': {
    formulas: [
      { name: 'AP & GP Sums', formula: 'S_n^{\\text{AP}} = \\frac{n}{2}[2a + (n-1)d],\\quad S_\\infty^{\\text{GP}} = \\frac{a}{1 - r}\\;(|r| < 1)', note: 'If a, b, c in HP -> 1/a, 1/b, 1/c in AP' },
      { name: 'Special Series Sums', formula: '\\sum k = \\frac{n(n+1)}{2},\\quad \\sum k^2 = \\frac{n(n+1)(2n+1)}{6},\\quad \\sum k^3 = \\left[\\frac{n(n+1)}{2}\\right]^2', note: 'Sum of n terms of A.G.P.: multiply S by r and subtract' },
      { name: 'AM ≥ GM ≥ HM Inequality', formula: '\\frac{x_1 + \\dots + x_n}{n} \\ge (x_1\\dots x_n)^{1/n} \\ge \\frac{n}{\\sum 1/x_i}', note: 'Valid strictly for positive real numbers x_i > 0; equality holds when all terms are equal' },
    ],
    trap: {
      trap: 'Applying AM ≥ GM when variables can be negative.',
      reality: 'AM ≥ GM holds ONLY when every term is strictly positive (> 0).',
      tip: 'Use telescoping method T_r = V_r − V_{r−1} for denominator products like 1/[r(r+1)(r+2)].',
    },
    shortcut: {
      title: 'n-th Term From S_n',
      description: 'T_n = S_n − S_{n−1} (for n ≥ 2); always verify T_1 = S_1 separately!',
      formula: 'T_n = S_n - S_{n-1}',
    },
  },
  'math-class11-ch09-straight-lines': {
    formulas: [
      { name: 'Distance, Parallel Lines & Reflection', formula: 'd = \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}},\\quad d_{\\parallel} = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}', note: 'Image (x, y) of (x1, y1) across ax+by+c=0 uses −2(...)/(a²+b²)' },
      { name: 'Family of Lines & Concurrency', formula: 'L_1 + \\lambda L_2 = 0', note: 'Three lines are concurrent if their 3×3 coefficient determinant is 0' },
      { name: 'Euler Line (Triangle Centers)', formula: 'G = \\frac{2O + H}{3}\\text{ (Centroids divide }OH\\text{ in }1:2\\text{)}', note: 'In a right triangle, Circumcenter = midpoint of hypotenuse, Orthocenter = right-angled vertex' },
    ],
    trap: {
      trap: 'Computing distance between two parallel lines without making x and y coefficients identical.',
      reality: 'Before using |c1 − c2|/√(a² + b²), scale one equation so both lines share exact same a and b.',
      tip: 'Foot of perpendicular uses −1 factor; Image/Reflection uses −2 factor!',
    },
    shortcut: {
      title: 'Foot & Image Formula',
      description: 'Instant coordinates without solving two simultaneous equations.',
      formula: '\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = -2\\frac{ax_1 + by_1 + c}{a^2 + b^2}',
    },
  },
  'math-class11-ch10-circles': {
    formulas: [
      { name: 'General Circle & Intercepts', formula: 'x^2+y^2+2gx+2fy+c=0,\\; r = \\sqrt{g^2+f^2-c},\\; L_x = 2\\sqrt{g^2-c}', note: 'Center = (−g, −f)' },
      { name: 'Chord with Midpoint (x1, y1) & Tangent', formula: 'T = S_1\\text{ (Midpoint chord)},\\quad T = 0\\text{ (Tangent / Chord of contact)}', note: 'Length of tangent from external point = √S1' },
      { name: 'Orthogonality & Radical Axis', formula: '2g_1 g_2 + 2f_1 f_2 = c_1 + c_2,\\quad S_1 - S_2 = 0', note: 'If d > r1+r2: 4 common tangents; d = r1+r2: 3; |r1−r2| < d < r1+r2: 2; d = |r1−r2|: 1' },
    ],
    trap: {
      trap: 'Applying S1 − S2 = 0 for radical axis before normalizing x² and y² coefficients to 1.',
      reality: 'Both circle equations must have unit coefficients for x² and y² before subtracting.',
      tip: 'Director circle of x² + y² = r² is x² + y² = 2r².',
    },
    shortcut: {
      title: 'Family of Circles Touching Line at Point',
      description: 'Use point-circle + λ·Line = 0 to avoid solving for center & radius blindly.',
      formula: '(x - x_1)^2 + (y - y_1)^2 + \\lambda(ax + by + c) = 0',
    },
  },
  'math-class11-ch11-parabola': {
    formulas: [
      { name: 'Standard y² = 4ax Equations', formula: 'y = mx + \\frac{a}{m}\\text{ (Tangent)},\\quad y = mx - 2am - am^3\\text{ (Normal)}', note: 'Parametric point: (at², 2at); Latus Rectum = 4a' },
      { name: 'Focal Chord Properties', formula: 't_1 t_2 = -1,\\quad L_{\\text{focal}} = a\\left(t + \\frac{1}{t}\\right)^2 = \\frac{4a}{\\sin^2\\alpha}', note: 'Tangents at endpoints of a focal chord intersect orthogonally on the directrix!' },
    ],
    trap: {
      trap: 'Assuming y = mx + a/m works for horizontal parabolas other than y² = 4ax.',
      reality: 'For x² = 4ay, tangent condition is c = −am² (y = mx − am²).',
      tip: 'Check focal chord harmonic mean property: 2/(Latus Rectum) = 1/SP + 1/SQ.',
    },
    shortcut: {
      title: 'Conormal Points Property',
      description: 'Up to 3 normals pass through a given point; sum of their slopes/parameters vanishes.',
      formula: 'm_1 + m_2 + m_3 = 0',
    },
  },
  'math-class11-ch12-ellipse': {
    formulas: [
      { name: 'Standard Ellipse (a > b)', formula: 'b^2 = a^2(1 - e^2),\\quad \\text{Foci} = (\\pm ae, 0),\\quad \\text{LR} = \\frac{2b^2}{a}', note: 'Sum of focal distances SP + S\'P = 2a' },
      { name: 'Tangent & Director Circle', formula: 'y = mx \\pm \\sqrt{a^2 m^2 + b^2},\\quad x^2 + y^2 = a^2 + b^2', note: 'Auxiliary circle is x² + y² = a²' },
    ],
    trap: {
      trap: 'Using a > b formulas when b > a (vertical ellipse).',
      reality: 'Always check whether denominator of x² or y² is larger before computing foci and directrices!',
      tip: 'Product of perpendiculars from the two foci onto ANY tangent = b².',
    },
    shortcut: {
      title: 'Focal Product on Tangent',
      description: 'Product of perpendicular distances from both foci to any tangent equals semi-minor axis squared.',
      formula: 'p_1 \\cdot p_2 = b^2',
    },
  },
  'math-class11-ch13-hyperbola': {
    formulas: [
      { name: 'Standard Hyperbola & Eccentricity', formula: '\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1,\\quad b^2 = a^2(e^2 - 1),\\quad |SP - S\'P| = 2a', note: 'Conjugate hyperbola satisfies 1/e1² + 1/e2² = 1' },
      { name: 'Tangent, Asymptotes & Rectangular Hyperbola', formula: 'y = mx \\pm \\sqrt{a^2 m^2 - b^2},\\quad \\frac{x}{a} \\pm \\frac{y}{b} = 0,\\quad xy = c^2\\;(e = \\sqrt{2})', note: 'Director circle: x² + y² = a² − b² (exists only if a > b)' },
    ],
    trap: {
      trap: 'Using √(a²m² + b²) instead of √(a²m² − b²) for hyperbola tangent.',
      reality: 'Flip b² -> −b² from ellipse formulas: hyperbola tangent requires a²m² ≥ b².',
      tip: 'Area of triangle formed by any tangent to xy = c² with coordinate axes is ALWAYS 2c².',
    },
    shortcut: {
      title: 'Eccentricity Pairing',
      description: 'Hyperbola and its conjugate hyperbola share an exact inverse-square sum.',
      formula: '\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1',
    },
  },
  'math-class11-ch14-statistics': {
    formulas: [
      { name: 'Variance & Standard Deviation', formula: '\\sigma^2 = \\frac{\\sum x_i^2}{n} - \\bar{x}^2,\\quad \\sigma = \\sqrt{\\sigma^2}', note: 'Use ∑x_i²/n − (mean)² to minimize arithmetic errors' },
      { name: 'Linear Scaling y_i = a x_i + b', formula: '\\bar{y} = a\\bar{x} + b,\\quad \\sigma_y = |a|\\sigma_x,\\quad \\sigma_y^2 = a^2\\sigma_x^2', note: 'Shifting all data by +b NEVER changes variance or standard deviation' },
    ],
    trap: {
      trap: 'Changing variance when every observation is shifted by a constant (+b).',
      reality: 'Addition/subtraction shifts mean only; multiplication/division by a scales SD by |a| and Variance by a².',
      tip: 'Mean deviation is minimum when measured about the MEDIAN.',
    },
    shortcut: {
      title: 'Combined Variance of Two Sets',
      description: 'Combine two datasets directly from sizes, means, and variances.',
      formula: '\\sigma^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}',
    },
  },
  'math-class11-ch15-mathematical-reasoning': {
    formulas: [
      { name: 'Implication & Contrapositive', formula: 'p \\to q \\equiv \\sim p \\lor q,\\quad \\text{Contrapositive: } \\sim q \\to \\sim p', note: 'A statement and its contrapositive are ALWAYS logically equivalent' },
      { name: 'Negation Rules (De Morgan)', formula: '\\sim(p \\to q) \\equiv p \\land \\sim q,\\quad \\sim(p \\lor q) \\equiv \\sim p \\land \\sim q', note: 'Negation of (p -> q) is NOT (~p -> ~q)!' },
    ],
    trap: {
      trap: 'Confusing Converse (q -> p) or Inverse (~p -> ~q) with the original statement (p -> q).',
      reality: 'Only Contrapositive (~q -> ~p) is equivalent to p -> q.',
      tip: 'Convert p -> q to (~p ∨ q) and apply De Morgan/Boolean laws when simplifying big expressions!',
    },
    shortcut: {
      title: 'Boolean Algebra Conversion',
      description: 'Translate p -> q to (~p + q), ∧ to *, and ∨ to + to solve truth tables in 15 seconds.',
      formula: '(p \\to q) \\equiv (\\sim p \\lor q)',
    },
  },
  'math-class12-ch01-functions': {
    formulas: [
      { name: 'Odd/Even & Periodicity', formula: 'f(-x) = f(x)\\text{ (Even)},\\quad f(-x) = -f(x)\\text{ (Odd)},\\quad f(x+T) = f(x)', note: 'If f(x) has period T, then f(ax+b) has period T/|a|' },
      { name: 'Count of Bijections & Onto Functions', formula: '\\text{Bijections } (n\\to n) = n!,\\quad \\text{Onto } (m\\to 2) = 2^m - 2', note: 'Strictly monotonic continuous functions are always one-one' },
    ],
    trap: {
      trap: 'Using f(x) = g(x) to deduce f = g without checking identical domains.',
      reality: 'ln(x²) has domain R − {0}, whereas 2 ln(x) has domain (0, ∞)!',
      tip: 'Test functional equations by substituting x=0, y=0, x=y, or 1/x to collapse f(x).',
    },
    shortcut: {
      title: 'Standard Functional Equation Solutions',
      description: 'Memorize standard continuous solutions to Cauchy functional equations.',
      formula: 'f(x+y)=f(x)+f(y) \\implies kx;\\quad f(x+y)=f(x)f(y) \\implies a^x',
    },
  },
  'math-class12-ch02-inverse-trigonometric-functions': {
    formulas: [
      { name: 'Complementary & Negative Arguments', formula: '\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2},\\quad \\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}', note: 'cos⁻¹(−x) = π − cos⁻¹x; sin⁻¹(−x) = −sin⁻¹x' },
      { name: 'Addition Formula (tan⁻¹ x + tan⁻¹ y)', formula: '\\tan^{-1}\\left(\\frac{x + y}{1 - xy}\\right)\\;(xy < 1),\\quad \\pi + \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right)\\;(xy > 1,\\;x,y>0)', note: 'CRITICAL: Check xy < 1 vs xy > 1 before combining!' },
    ],
    trap: {
      trap: 'Blindly applying tan⁻¹(x) + tan⁻¹(y) = tan⁻¹((x+y)/(1−xy)) when xy > 1.',
      reality: 'When x > 0, y > 0 and xy > 1, you MUST add π! Also sin⁻¹(sin x) ≠ x outside [−π/2, π/2].',
      tip: 'For inverse trig series, write each term as tan⁻¹(a_k) − tan⁻¹(a_{k−1}) so interior terms telescope.',
    },
    shortcut: {
      title: 'Principal Value Graph Fold',
      description: 'To find sin⁻¹(sin θ) for large θ, write θ = nπ ± α and bring inside [−π/2, π/2].',
      formula: '\\sin^{-1}(\\sin 3) = \\pi - 3,\\quad \\cos^{-1}(\\cos 4) = 2\\pi - 4',
    },
  },
  'math-class12-ch03-matrices-and-determinants': {
    formulas: [
      { name: 'Adjoint & Inverse Identities (n×n)', formula: '|\\text{adj}(A)| = |A|^{n-1},\\quad \\text{adj}(\\text{adj}(A)) = |A|^{n-2}A,\\quad |kA| = k^n|A|', note: 'A·adj(A) = |A| I_n' },
      { name: 'Cayley-Hamilton & Trace', formula: '\\text{Tr}(A+B) = \\text{Tr}(A)+\\text{Tr}(B),\\quad \\text{Tr}(AB) = \\text{Tr}(BA)', note: 'Every square matrix satisfies its own characteristic equation |A − λI| = 0' },
      { name: 'Cramer Consistency Rules', formula: '\\Delta \\ne 0 \\implies \\text{Unique};\\quad \\Delta=0\\text{ & any }\\Delta_i\\ne 0 \\implies \\text{No Sol}', note: 'If Δ = Δ1 = Δ2 = Δ3 = 0, test for parallel vs coincident planes (infinite vs none!)' },
    ],
    trap: {
      trap: 'Assuming Δ = Δ1 = Δ2 = Δ3 = 0 guarantees infinite solutions.',
      reality: 'Three parallel planes can satisfy Δ = Δ1 = Δ2 = Δ3 = 0 and STILL have NO solution!',
      tip: 'Always check row elimination between two planes when Δ = 0.',
    },
    shortcut: {
      title: 'Determinant Differentiation & Rotation Matrix',
      description: 'Skew-symmetric matrices of ODD order ALWAYS have determinant 0; orthogonal matrices satisfy A^T A = I (|A| = ±1).',
      formula: '|A_{\\text{skew, odd order}}| = 0,\\quad |\\text{adj}(\\text{adj}(A))| = |A|^{(n-1)^2}',
    },
  },
  'math-class12-ch04-limits-continuity-differentiability': {
    formulas: [
      { name: 'Exponential & 1^∞ Indeterminate Form', formula: '\\lim_{x\\to a} [f(x)]^{g(x)}\\;(1^\\infty) = \\exp\\left(\\lim_{x\\to a} g(x)(f(x) - 1)\\right)', note: 'Fastest way to crack all 1^∞ JEE limits' },
      { name: 'Maclaurin Expansions', formula: '\\sin x \\approx x - \\frac{x^3}{6},\\quad \\cos x \\approx 1 - \\frac{x^2}{2} + \\frac{x^4}{24},\\quad e^x \\approx 1 + x + \\frac{x^2}{2}', note: 'Use expansions when L\'Hopital requires > 2 derivatives' },
      { name: 'Differentiability Check Points', formula: 'LHD(a) = RHD(a)\\text{ and continuous at }a', note: '|f(x)| is non-differentiable where f(x) = 0 with f\'(x) ≠ 0 (simple roots)' },
    ],
    trap: {
      trap: 'Checking L\'(a) = R\'(a) without verifying Continuity at x = a first!',
      reality: 'Derivative formula f\'(a±) fails if f(x) is discontinuous at a; continuity is mandatory!',
      tip: 'Remember continuous + differentiable = smooth; continuous + non-diff = sharp corner (|x|).',
    },
    shortcut: {
      title: 'Sandwich & 1^∞ Instant Exponent',
      description: 'Immediately evaluate (1 + u)^v -> exp(lim u·v) as u -> 0.',
      formula: '\\lim (1 + u(x))^{v(x)} = e^{\\lim u(x)v(x)}',
    },
  },
  'math-class12-ch05-differentiation': {
    formulas: [
      { name: 'Logarithmic & Parametric Derivatives', formula: '\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt},\\quad \\frac{d^2y}{dx^2} = \\frac{d}{dt}\\left(\\frac{dy}{dx}\\right)\\cdot\\frac{dt}{dx}', note: 'Use ln on both sides whenever variable appears in base AND exponent: [f(x)]^g(x)' },
      { name: 'Inverse Function Derivative', formula: '(f^{-1})\'(y) = \\frac{1}{f\'(x)}\\text{ where } y = f(x)', note: 'Avoids explicitly inverting complex polynomials/cubics!' },
    ],
    trap: {
      trap: 'Writing d²y/dx² = (d²y/dt²) / (d²x/dt²) in parametric differentiation.',
      reality: 'Must divide d(dy/dx)/dt by (dx/dt), NEVER divide second derivatives directly!',
      tip: 'Use (f^-1)\'(b) = 1/f\'(a) directly by guessing rational root a such that f(a) = b.',
    },
    shortcut: {
      title: 'Symmetric Determinant Derivative',
      description: 'Differentiate a 3×3 determinant row-by-row (sum of 3 determinants) instead of expanding first.',
      formula: '\\frac{d}{dx}|R_1; R_2; R_3| = |R_1\';R_2;R_3| + |R_1;R_2\';R_3| + |R_1;R_2;R_3\'|',
    },
  },
  'math-class12-ch06-application-of-derivatives': {
    formulas: [
      { name: 'Monotonicity & Extrema Tests', formula: 'f\'(x) > 0 \\implies \\uparrow;\\quad f\'(c)=0,\\; f\'\'(c)<0 \\implies \\text{Local Max}', note: 'Check boundary endpoints on closed intervals [a, b] for global max/min' },
      { name: 'Angle of Intersection & Subtangent', formula: '\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|,\\quad \\text{Subnormal} = |y y\'|', note: 'Orthogonal curves satisfy m1 · m2 = −1' },
      { name: 'Rolle & Lagrange MVT', formula: 'f\'(c) = \\frac{f(b) - f(a)}{b - a}', note: 'Between any two real roots of f(x) = 0 lies at least one root of f\'(x) = 0' },
    ],
    trap: {
      trap: 'Saying f\'(c) = 0 is necessary for a local extremum.',
      reality: 'Local extrema also occur at sharp corners where f\'(c) does NOT exist (e.g. |x| at x = 0)!',
      tip: 'Always inspect BOTH f\'(x) = 0 AND points where f\'(x) is undefined or domain endpoints.',
    },
    shortcut: {
      title: 'Cubic Root Count via Extrema Product',
      description: 'A cubic with local extrema α, β has 3 distinct real roots iff f(α)·f(β) < 0.',
      formula: 'f(\\alpha)\\cdot f(\\beta) < 0 \\iff 3\\text{ distinct real roots}',
    },
  },
  'math-class12-ch07-indefinite-integrals': {
    formulas: [
      { name: 'Euler Exponential Split & By Parts', formula: '\\int e^x[f(x) + f\'(x)]\\,dx = e^x f(x) + C,\\quad \\int u\\,dv = uv - \\int v\\,du', note: 'Follow ILATE rule when choosing u for integration by parts' },
      { name: 'Special Rational Forms', formula: '\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\tan^{-1}\\frac{x}{a},\\quad \\int \\frac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\frac{x}{a}', note: 'For ∫ dx/(x(x^n + 1)), multiply/divide by x^(n−1) and substitute x^n = t' },
    ],
    trap: {
      trap: 'Missing factor 1/(x^n) substitution or forgetting sign of cos/sin antiderivatives.',
      reality: 'Pull highest power x^k out from radical expressions before substituting t = 1/x^m.',
      tip: 'Test candidate options by differentiating them if stuck on a tough indefinite integral!',
    },
    shortcut: {
      title: 'Differentiate-Options Check',
      description: 'In MCQ indefinite integrals, differentiating options at a clean test value x (like x=1) confirms the answer in 20 seconds.',
      formula: '\\frac{d}{dx}[F(x)] = f(x)',
    },
  },
  'math-class12-ch08-definite-integration': {
    formulas: [
      { name: 'King & Queen Properties', formula: '\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx,\\quad \\int_{-a}^a f(x)\\,dx = 0\\text{ (if odd)}', note: 'King property solves >60% of JEE definite integral problems!' },
      { name: 'Newton-Leibniz Rule', formula: '\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))h\'(x) - f(g(x))g\'(x)', note: 'Combine with L\'Hopital for 0/0 integral limits' },
      { name: 'Limit of Sum (Riemann)', formula: '\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{r=1}^{kn} f\\left(\\frac{r}{n}\\right) = \\int_0^k f(x)\\,dx', note: 'Replace r/n -> x, 1/n -> dx, sum -> ∫' },
    ],
    trap: {
      trap: 'Splitting absolute value / GIF integrals incorrectly without marking breakpoints.',
      reality: 'Break [a, b] at every discontinuity/integer of [x] or root of |g(x)| before integrating.',
      tip: 'Use Walli formula for ∫_0^(π/2) sin^m(x) cos^n(x) dx to evaluate power trig integrals in 5 seconds!',
    },
    shortcut: {
      title: 'Add Original + King Integral (2I)',
      description: 'Whenever denominator stays invariant under x -> a+b−x, add I + I = 2I to cancel the numerator.',
      formula: '2I = \\int_a^b [f(x) + f(a+b-x)]\\,dx',
    },
  },
  'math-class12-ch09-area-under-curves': {
    formulas: [
      { name: 'Area Between Two Curves', formula: 'A = \\int_a^b |f(x) - g(x)|\\,dx', note: 'Switch to ∫ |x1 − x2| dy whenever horizontal strips avoid splitting' },
      { name: 'Standard Parabola Bounded Areas', formula: '\\text{Parabola } y^2=4ax\\text{ & } x^2=4by: A = \\frac{16ab}{3}', note: 'Area between y²=4ax and y=mx is 8a²/(3m³)' },
    ],
    trap: {
      trap: 'Computing ∫_a^b (f(x) − g(x)) dx directly when the curves cross inside (a, b).',
      reality: 'Algebraic integral cancels signed areas; always find all intersection points and take absolute differences!',
      tip: 'Quickly sketch both curves to choose dx vs dy strips before integrating.',
    },
    shortcut: {
      title: 'Two-Parabola Symmetric Area',
      description: 'Area enclosed between y² = 4ax and x² = 4by drops straight out without integration.',
      formula: 'A = \\frac{16ab}{3}',
    },
  },
  'math-class12-ch10-differential-equations': {
    formulas: [
      { name: 'Linear First-Order ODE', formula: '\\frac{dy}{dx} + P(x)y = Q(x) \\implies \\text{IF} = e^{\\int P\\,dx},\\quad y\\cdot\\text{IF} = \\int (Q\\cdot\\text{IF})\\,dx + C', note: 'If linear in x instead of y, check dx/dy + P(y)x = Q(y)' },
      { name: 'Exact Differentials Lookup', formula: 'd(xy) = x\\,dy + y\\,dx,\\quad d\\left(\\frac{y}{x}\\right) = \\frac{x\\,dy - y\\,dx}{x^2},\\quad d\\left(\\tan^{-1}\\frac{y}{x}\\right) = \\frac{x\\,dy - y\\,dx}{x^2 + y^2}', note: 'Spot exact forms to skip homogeneous substitution y = vx' },
    ],
    trap: {
      trap: 'Assigning Degree when dy/dx sits inside sin(dy/dx) or e^(dy/dx).',
      reality: 'Degree is defined ONLY if the DE is a polynomial equation in derivatives; otherwise degree is NOT defined.',
      tip: 'Always check whether dy/dx or dx/dy makes the equation linear!',
    },
    shortcut: {
      title: 'Bernoulli Linearization',
      description: 'Divide dy/dx + Py = Qy^n by y^n and substitute y^(1−n) = v to turn it linear.',
      formula: 'y^{1-n} = v',
    },
  },
  'math-class12-ch11-vector-and-3d-geometry': {
    formulas: [
      { name: 'Direction Cosines & Scalar/Vector Triple Product', formula: 'l^2 + m^2 + n^2 = 1,\\quad [\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\vec{a}\\cdot(\\vec{b}\\times\\vec{c})', note: 'Lagrange identity: |a × b|² + (a · b)² = |a|²|b|²' },
      { name: 'Shortest Distance Between Skew Lines', formula: 'd = \\left|\\frac{(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2)}{|\\vec{b}_1 \\times \\vec{b}_2|}\\right|', note: 'Lines intersect iff d = 0 (coplanar)' },
      { name: 'Foot of Perpendicular & Plane Distance', formula: 'D_{\\text{plane}} = \\frac{|Ax_1 + By_1 + Cz_1 + D|}{\\sqrt{A^2 + B^2 + C^2}}', note: 'Angle between line and plane uses sin θ = |b · n| / (|b||n|)' },
    ],
    trap: {
      trap: 'Using cos θ instead of sin θ for angle between a line and a plane.',
      reality: 'Normal vector n is perpendicular to the plane, so sin θ = |b · n| / (|b||n|)!',
      tip: 'Write any general point on a 3D line in parametric form (x1 + λl, y1 + λm, z1 + λn) to solve foot/reflection/distance problems uniformly.',
    },
    shortcut: {
      title: 'Vector Triple Product Expansion',
      description: 'Use 1-3-2 minus 1-2-3 rule carefully — cross product is NOT associative!',
      formula: '\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}',
    },
  },
  'math-class12-ch12-probability': {
    formulas: [
      { name: 'Conditional Probability & Bayes Theorem', formula: 'P(A|B) = \\frac{P(A\\cap B)}{P(B)},\\quad P(E_i|A) = \\frac{P(E_i)P(A|E_i)}{\\sum_j P(E_j)P(A|E_j)}', note: 'Always draw a tree diagram for multi-bag/diagnostic Bayes problems' },
      { name: 'Random Variable Mean & Variance', formula: '\\mu = \\sum x_i p_i,\\quad \\sigma^2 = \\sum x_i^2 p_i - \\mu^2', note: 'Total probability always sums to Σp_i = 1' },
      { name: 'Binomial Distribution', formula: 'P(X=r) = \\binom{n}{r} p^r q^{n-r},\\quad \\mu = np,\\quad \\sigma^2 = npq', note: 'Notice Variance (npq) < Mean (np) strictly since q < 1' },
    ],
    trap: {
      trap: 'Confusing Mutually Exclusive (P(A∩B)=0) with Independent (P(A∩B)=P(A)P(B)).',
      reality: 'Two nonzero-probability events can NEVER be both mutually exclusive and independent!',
      tip: 'In Binomial distribution problems, always check σ² = npq < μ = np to sanity-check given parameters.',
    },
    shortcut: {
      title: 'At Least One Probability Complement',
      description: 'Always invert "at least one success" via 1 − P(all fail) to skip summing multiple cases.',
      formula: 'P(\\ge 1) = 1 - P(\\text{none})',
    },
  },
};
