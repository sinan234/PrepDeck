export interface ChapterCuratedGuide {
  formulas: { name: string; formula: string; note: string }[];
  trap: { trap: string; reality: string; tip: string };
  shortcut: { title: string; description: string; formula?: string };
}

export const PHYSICS_CURATED_GUIDES: Record<string, ChapterCuratedGuide> = {
  'physics-class11-ch02-motion-in-a-straight-line': {
    formulas: [
      { name: 'Equations of Motion (Constant a)', formula: 'v = u + at,\\quad s = ut + \\frac{1}{2}at^2,\\quad v^2 = u^2 + 2as', note: 'Valid strictly when acceleration a is constant' },
      { name: 'Displacement in nth Second', formula: 's_n = u + \\frac{a}{2}(2n - 1)', note: 'Useful for consecutive interval ratio problems (Galileo odd-number rule)' },
      { name: 'Calculus Relations', formula: 'v = \\frac{dx}{dt},\\quad a = \\frac{dv}{dt} = v\\frac{dv}{dx}', note: 'Use a = v dv/dx whenever a is given as a function of x' },
      { name: 'Stopping Distance', formula: 'd_{\\text{stop}} = \\frac{u^2}{2a}', note: 'Proportional to u^2; doubling initial speed quadruples braking distance' },
    ],
    trap: {
      trap: 'Equating |displacement| to distance even when velocity reverses direction.',
      reality: 'Whenever v(t) changes sign, integrate |v(t)| dt or split at v = 0 to get distance.',
      tip: 'Always check where v(t) = 0 inside the given time interval [t1, t2].',
    },
    shortcut: {
      title: 'Galileo Odd-Number Rule',
      description: 'Starting from rest with constant acceleration, distances covered in equal time intervals follow 1 : 3 : 5 : 7.',
      formula: 's_1 : s_2 : s_3 = 1 : 3 : 5',
    },
  },
  'physics-class11-ch03-motion-in-a-plane': {
    formulas: [
      { name: 'Projectile Range & Max Height', formula: 'R = \\frac{u^2 \\sin 2\\theta}{g},\\quad H = \\frac{u^2 \\sin^2\\theta}{2g},\\quad T = \\frac{2u\\sin\\theta}{g}', note: 'Complementary angles (θ and 90°−θ) yield identical horizontal range' },
      { name: 'Equation of Trajectory', formula: 'y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)', note: 'Quickly finds launch angle or R from any point (x, y) on the path' },
      { name: 'River-Boat Shortest Time vs Shortest Path', formula: 't_{\\min} = \\frac{d}{v_b},\\quad \\sin\\alpha = \\frac{v_r}{v_b}\\text{ (zero drift)}', note: 'Zero drift is only possible when boat speed v_b > river speed v_r' },
      { name: 'Dot & Cross Product', formula: '\\vec{A}\\cdot\\vec{B} = AB\\cos\\theta,\\quad |\\vec{A}\\times\\vec{B}| = AB\\sin\\theta', note: 'Orthogonal vectors have A·B = 0; collinear vectors have A×B = 0' },
    ],
    trap: {
      trap: 'Assuming speed is zero at the highest point of a projectile.',
      reality: 'Vertical velocity v_y = 0, but horizontal velocity u cos θ stays nonzero (minimum speed = u cos θ).',
      tip: 'At maximum height, KE = KE_0 cos^2(θ) and momentum = m u cos θ.',
    },
    shortcut: {
      title: '4H = R tan θ Identity',
      description: 'Directly relates maximum height H, range R, and projection angle θ without needing initial speed u.',
      formula: '\\frac{H}{R} = \\frac{\\tan\\theta}{4}',
    },
  },
  'physics-class11-ch04-laws-of-motion': {
    formulas: [
      { name: 'Newton Second Law & Impulse', formula: '\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = m\\vec{a},\\quad \\vec{J} = \\int \\vec{F}\\,dt = \\Delta\\vec{p}', note: 'Area under Force-Time graph equals change in linear momentum' },
      { name: 'Static & Kinetic Friction', formula: 'f_{s,\\max} = \\mu_s N,\\quad f_k = \\mu_k N', note: 'Static friction is self-adjusting (0 ≤ f_s ≤ μ_s N); never blindly set f_s = μ_s N' },
      { name: 'Maximum Safe Speed on Banked Road', formula: 'v_{\\max} = \\sqrt{Rg\\left(\\frac{\\mu + \\tan\\theta}{1 - \\mu\\tan\\theta}\\right)}', note: 'Without friction (μ = 0), ideal banking speed is sqrt(Rg tan θ)' },
      { name: 'Conical Pendulum & Centripetal Force', formula: 'F_c = \\frac{mv^2}{r} = m\\omega^2 r', note: 'Centripetal force is the net radial force toward the center, not a separate force' },
    ],
    trap: {
      trap: 'Always setting static friction equal to μ_s N even when applied force is smaller.',
      reality: 'First compute required friction for equilibrium; only if it exceeds μ_s N does slipping begin.',
      tip: 'On an incline, slipping starts only when tan θ > μ_s.',
    },
    shortcut: {
      title: 'System Acceleration Trick',
      description: 'For connected blocks moving together without slack, treat them as one composite mass to bypass internal tensions.',
      formula: 'a = \\frac{F_{\\text{driving}} - F_{\\text{opposing}}}{\\sum m_i}',
    },
  },
  'physics-class11-ch05-work-energy-and-power': {
    formulas: [
      { name: 'Work-Energy Theorem', formula: 'W_{\\text{all forces}} = \\Delta K = K_f - K_i', note: 'Always valid in inertial frames regardless of conservative/non-conservative forces' },
      { name: 'Spring Potential Energy', formula: 'U_s = \\frac{1}{2}kx^2,\\quad W_{\\text{spring}} = -\\frac{1}{2}k(x_f^2 - x_i^2)', note: 'Spring force F = -kx is conservative' },
      { name: 'Instantaneous Power', formula: 'P = \\vec{F}\\cdot\\vec{v} = Fv\\cos\\theta', note: 'With constant power P, velocity scales as t^(1/2) and distance as t^(3/2)' },
      { name: 'Vertical Circular Motion (String)', formula: 'v_{\\text{bottom}} \\ge \\sqrt{5gR},\\quad v_{\\text{top}} \\ge \\sqrt{gR}', note: 'Tension difference between lowest and highest points is always 6mg' },
    ],
    trap: {
      trap: 'Using v_bottom >= sqrt(5gR) for a rigid light rod or tube instead of sqrt(4gR).',
      reality: 'A rigid rod can provide outward normal/compression at the top, so v_top -> 0 gives v_bottom >= sqrt(4gR).',
      tip: 'Check whether constraint is string (T >= 0) or rigid rod/pipe (v_top >= 0).',
    },
    shortcut: {
      title: 'Conservative Force From Potential',
      description: 'Find equilibrium points immediately by differentiating U(x) and checking sign of d²U/dx².',
      formula: 'F_x = -\\frac{\\partial U}{\\partial x}',
    },
  },
  'physics-class11-ch06-center-of-mass-and-collisions': {
    formulas: [
      { name: 'Centre of Mass Position', formula: '\\vec{r}_{\\text{com}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i} = \\frac{\\int \\vec{r}\\,dm}{\\int dm}', note: 'For cavity problems, treat the removed portion as negative mass' },
      { name: 'Coefficient of Restitution', formula: 'e = \\frac{v_2 - v_1}{u_1 - u_2}\\quad (0 \\le e \\le 1)', note: 'e = 1 for elastic, e = 0 for perfectly inelastic collision' },
      { name: '1D Elastic Collision Final Velocities', formula: 'v_1 = \\frac{(m_1 - m_2)u_1 + 2m_2 u_2}{m_1 + m_2}', note: 'Equal masses exchange velocities; light hitting heavy wall rebounds with same speed' },
      { name: 'KE Loss in Inelastic Collision', formula: '\\Delta K = \\frac{1}{2}\\left(\\frac{m_1 m_2}{m_1 + m_2}\\right)(u_1 - u_2)^2(1 - e^2)', note: 'Uses reduced mass μ = m1 m2 / (m1 + m2)' },
    ],
    trap: {
      trap: 'Conserving kinetic energy in inelastic collisions or applying 1D formulas along non-LOI direction.',
      reality: 'Momentum is conserved along the line of impact; perpendicular velocity components remain unchanged.',
      tip: 'Linear momentum is conserved only if F_ext = 0 along that coordinate axis.',
    },
    shortcut: {
      title: 'Zero External Force COM Trick',
      description: 'When initially at rest with zero external force, sum of m_i Δx_i equals zero.',
      formula: '\\sum m_i \\Delta \\vec{r}_i = 0',
    },
  },
  'physics-class11-ch07-rotational-motion': {
    formulas: [
      { name: 'Parallel & Perpendicular Axes Theorems', formula: 'I = I_{\\text{com}} + Md^2,\\quad I_z = I_x + I_y\\text{ (planar)}', note: 'Perpendicular axes theorem applies strictly to planar laminas' },
      { name: 'Standard Moments of Inertia', formula: 'I_{\\text{ring}} = MR^2,\\; I_{\\text{disc}} = \\frac{1}{2}MR^2,\\; I_{\\text{solid sphere}} = \\frac{2}{5}MR^2,\\; I_{\\text{hollow}} = \\frac{2}{3}MR^2', note: 'Memorize k²/R² factor: 1, 1/2, 2/5, 2/3' },
      { name: 'Rolling Acceleration on Incline', formula: 'a = \\frac{g\\sin\\theta}{1 + \\frac{I}{MR^2}}', note: 'Smaller I/(MR²) rolls down faster: Solid Sphere > Disc > Ring' },
      { name: 'Total Rolling Kinetic Energy', formula: 'K = \\frac{1}{2}Mv_{\\text{cm}}^2\\left(1 + \\frac{k^2}{R^2}\\right)', note: 'Translational + Rotational KE combined via radius of gyration k' },
    ],
    trap: {
      trap: 'Applying Perpendicular Axis Theorem I_z = I_x + I_y to 3D bodies like spheres or cylinders.',
      reality: 'Perpendicular axis theorem is ONLY valid for 2D planar bodies in the x-y plane.',
      tip: 'Use Parallel Axis Theorem I = I_com + Md² for 3D bodies (always shift through COM!).',
    },
    shortcut: {
      title: 'Instantaneous Axis of Rotation (IAOR)',
      description: 'In pure rolling on stationary ground, bottom contact point is at rest: v_top = 2v_cm and v(P) = ω · r_P.',
      formula: 'L_{\\text{point}} = I_{\\text{cm}}\\omega + M(\\vec{r}\\times\\vec{v}_{\\text{cm}})',
    },
  },
  'physics-class11-ch08-gravitation': {
    formulas: [
      { name: 'Variation of g with Altitude & Depth', formula: 'g_h = \\frac{gR^2}{(R+h)^2} \\approx g\\left(1 - \\frac{2h}{R}\\right),\\quad g_d = g\\left(1 - \\frac{d}{R}\\right)', note: 'Use binomial approximation only when h << R' },
      { name: 'Escape & Orbital Velocity', formula: 'v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR},\\quad v_o = \\sqrt{\\frac{GM}{r}}', note: 'At surface, v_e = sqrt(2) * v_o' },
      { name: 'Satellite Mechanical Energy', formula: 'K = \\frac{GMm}{2r},\\quad U = -\\frac{GMm}{r},\\quad E = -\\frac{GMm}{2r} = -K', note: 'As orbit radius increases, total energy increases (less negative) while speed decreases' },
      { name: 'Kepler Third Law', formula: 'T^2 = \\frac{4\\pi^2}{GM}a^3 \\propto a^3', note: 'a is the semi-major axis of the elliptical orbit' },
    ],
    trap: {
      trap: 'Using ΔU = mgh when height h is comparable to Earth radius R.',
      reality: 'When h is comparable to R, use ΔU = GMm(1/R − 1/(R+h)) = mgh / (1 + h/R).',
      tip: 'Always check if h << R before approximating g(1 - 2h/R).',
    },
    shortcut: {
      title: 'Exact Energy Gain at Height h',
      description: 'Avoid GM substitutions by expressing gravitational potential energy gain directly in terms of g and R.',
      formula: '\\Delta U = \\frac{mgh}{1 + h/R}',
    },
  },
  'physics-class11-ch09-mechanical-properties-of-solids': {
    formulas: [
      { name: 'Young Modulus & Elongation', formula: 'Y = \\frac{FL}{A\\Delta L},\\quad \\Delta L = \\frac{FL}{AY}', note: 'Analogous to spring constant k_eq = YA / L' },
      { name: 'Elastic Energy Density', formula: 'u = \\frac{1}{2}\\times\\text{Stress}\\times\\text{Strain} = \\frac{\\sigma^2}{2Y} = \\frac{1}{2}Y\\epsilon^2', note: 'Energy per unit volume stored in stretched wire' },
      { name: 'Thermal Stress (Clamped Rod)', formula: '\\sigma_{\\text{thermal}} = Y\\alpha\\Delta T', note: 'Occurs only when thermal expansion is prevented' },
    ],
    trap: {
      trap: 'Forgetting wire elongation due to its own weight.',
      reality: 'Under self-weight Mg, average tension is Mg/2, so ΔL_self = MgL / (2AY).',
      tip: 'Halve the length/weight when computing self-weight elongation.',
    },
    shortcut: {
      title: 'Spring Analogy for Rods',
      description: 'Series and parallel composite rods obey spring equivalent rules with k_i = Y_i A_i / L_i.',
      formula: '\\frac{1}{k_{\\text{series}}} = \\frac{1}{k_1} + \\frac{1}{k_2}',
    },
  },
  'physics-class11-ch10-mechanical-properties-of-fluids': {
    formulas: [
      { name: 'Bernoulli Equation', formula: 'P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}', note: 'Valid for steady, incompressible, non-viscous streamline flow' },
      { name: 'Stokes Law & Terminal Velocity', formula: 'F_v = 6\\pi\\eta r v,\\quad v_T = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta}', note: 'Terminal velocity scales as r²' },
      { name: 'Excess Pressure & Capillary Rise', formula: '\\Delta P_{\\text{drop}} = \\frac{2T}{R},\\; \\Delta P_{\\text{soap}} = \\frac{4T}{R},\\; h = \\frac{2T\\cos\\theta}{r\\rho g}', note: 'Soap bubble has TWO liquid-air interfaces hence 4T/R' },
    ],
    trap: {
      trap: 'Using 2T/R for an air bubble in air (soap bubble) instead of 4T/R.',
      reality: 'A liquid drop or air bubble inside water has 1 interface (2T/R); a soap bubble in air has 2 interfaces (4T/R).',
      tip: 'Count free air-liquid surfaces before multiplying by 2T/R.',
    },
    shortcut: {
      title: 'Coalescing Drops Surface Energy',
      description: 'When n identical drops of radius r coalesce into big drop R = n^(1/3) r, surface area decreases and heat is released.',
      formula: '\\Delta U = 4\\pi T R^2 (n^{1/3} - 1)',
    },
  },
  'physics-class11-ch11-thermal-properties-of-matter': {
    formulas: [
      { name: 'Linear, Area & Volume Expansion', formula: '\\Delta L = L\\alpha\\Delta T,\\quad \\gamma = \\frac{3}{2}\\beta = 3\\alpha', note: 'Time period change of pendulum ΔT/T = (1/2) α Δθ' },
      { name: 'Thermal Conduction & Resistance', formula: '\\frac{dQ}{dt} = \\frac{kA\\Delta T}{L} = \\frac{\\Delta T}{R_{\\text{th}}},\\quad R_{\\text{th}} = \\frac{L}{kA}', note: 'Series/parallel slabs combine like electrical resistors' },
      { name: 'Stefan-Boltzmann & Wien Laws', formula: 'P = e\\sigma A T^4,\\quad \\lambda_m T = b\\text{ (constant)}', note: 'Temperature T MUST be in Kelvin (K)' },
      { name: 'Newton Law of Cooling', formula: '\\frac{T_1 - T_2}{t} = K\\left(\\frac{T_1 + T_2}{2} - T_0\\right)', note: 'Average form is standard in JEE Mains numericals' },
    ],
    trap: {
      trap: 'Plugging Celsius temperature into Stefan law P = eσAT^4.',
      reality: 'Always convert °C to Kelvin (T = t_C + 273) for radiation problems.',
      tip: 'Use Newton cooling approximation only for small excess temperature over surroundings.',
    },
    shortcut: {
      title: 'Apparent Liquid Overflow',
      description: 'A liquid expands inside a vessel with net apparent coefficient γ_app = γ_liquid − 3α_vessel.',
      formula: '\\Delta V_{\\text{overflow}} = V_0(\\gamma_L - 3\\alpha_v)\\Delta T',
    },
  },
  'physics-class11-ch12-thermodynamics-and-ktg': {
    formulas: [
      { name: 'First Law & Molar Heat Capacity', formula: 'dQ = dU + dW,\\quad dU = nC_V dT,\\quad C_P - C_V = R', note: 'dU = nC_V dT holds for ALL processes in an ideal gas' },
      { name: 'Process Work & Adiabatic Law', formula: 'W_{\\text{iso}} = nRT\\ln\\frac{V_2}{V_1},\\quad W_{\\text{adia}} = \\frac{nR(T_1 - T_2)}{\\gamma - 1},\\quad PV^\\gamma = \\text{const}', note: 'Polytropic PV^x = const has C = C_V + R/(1 − x)' },
      { name: 'Carnot Engine Efficiency & COP', formula: '\\eta = 1 - \\frac{T_C}{T_H} = \\frac{W}{Q_H},\\quad \\beta_{\\text{ref}} = \\frac{T_C}{T_H - T_C}', note: 'Keep T_C and T_H strictly in Kelvin' },
      { name: 'RMS Speed & Equipartition', formula: 'v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}},\\quad C_V = \\frac{f}{2}R,\\quad \\gamma = 1 + \\frac{2}{f}', note: 'Monoatomic f=3 (γ=5/3), Diatomic f=5 (γ=7/5)' },
    ],
    trap: {
      trap: 'Mixing up Physics and Chemistry sign conventions for First Law (ΔQ = ΔU + W vs ΔU = q + w).',
      reality: 'In Physics, expansion work W = ∫P dV > 0 and ΔQ = ΔU + W.',
      tip: 'Check P-V loop orientation: Clockwise loop = positive work; Counter-clockwise = negative work.',
    },
    shortcut: {
      title: 'Polytropic Heat Capacity Formula',
      description: 'Instantly find molar heat capacity for any process PV^x = constant.',
      formula: 'C = \\frac{R}{\\gamma - 1} + \\frac{R}{1 - x}',
    },
  },
  'physics-class11-ch13-oscillations': {
    formulas: [
      { name: 'SHM Kinematics & Velocity', formula: 'x = A\\sin(\\omega t + \\phi),\\quad v = \\omega\\sqrt{A^2 - x^2},\\quad a = -\\omega^2 x', note: 'Phase difference between x & v is π/2; between x & a is π' },
      { name: 'Total Energy in SHM', formula: 'E = \\frac{1}{2}m\\omega^2 A^2,\\quad K = \\frac{1}{2}m\\omega^2(A^2 - x^2),\\quad U = \\frac{1}{2}m\\omega^2 x^2', note: 'KE = PE at x = ±A/√2' },
      { name: 'Pendulum & Spring Time Periods', formula: 'T_{\\text{spring}} = 2\\pi\\sqrt{\\frac{m}{k}},\\quad T_{\\text{pendulum}} = 2\\pi\\sqrt{\\frac{L}{g_{\\text{eff}}}}', note: 'In accelerating lift/field, use g_eff = |g_vec - a_vec|' },
    ],
    trap: {
      trap: 'Assuming time from x = 0 to A/2 equals T/8 instead of T/12.',
      reality: 'Using x = A sin(ωt), A/2 = A sin(π/6) gives t = T/12; while A/2 to A takes T/6.',
      tip: 'Always convert positions to phasor angles on the reference circle!',
    },
    shortcut: {
      title: 'Phasor Circle Time-Ratio',
      description: 'Compute time intervals cleanly via θ = ωt on the reference circle.',
      formula: 't_{0 \\to A/2} = \\frac{T}{12},\\quad t_{A/2 \\to A} = \\frac{T}{6}',
    },
  },
  'physics-class11-ch14-waves': {
    formulas: [
      { name: 'Wave Speed & Harmonic Wave', formula: 'v = \\sqrt{\\frac{T}{\\mu}},\\quad v_{\\text{sound}} = \\sqrt{\\frac{\\gamma RT}{M}},\\quad y = A\\sin(\\omega t \\mp kx)', note: 'Wave speed v = ω/k; max particle speed = Aω' },
      { name: 'Organ Pipes Harmonics', formula: 'f_{\\text{open}} = \\frac{nv}{2L},\\quad f_{\\text{closed}} = \\frac{(2n-1)v}{4L}', note: 'Closed organ pipe only allows odd harmonics (1, 3, 5...)' },
      { name: 'Beats & Doppler Effect', formula: 'f_{\\text{beat}} = |f_1 - f_2|,\\quad f\' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)', note: 'Approach raises frequency (numerator +, denominator −)' },
    ],
    trap: {
      trap: 'Confusing wave velocity (ω/k) with particle velocity (dy/dt).',
      reality: 'Wave speed depends on medium properties (T, μ, γ, T_K); particle velocity oscillates sinusoidally.',
      tip: 'Use v_p = −v_wave · (dy/dx) to relate particle velocity to wave slope.',
    },
    shortcut: {
      title: 'Loading vs Filing Tuning Fork',
      description: 'Waxing a prong lowers frequency; filing a prong raises frequency. Re-check beat frequency change.',
      formula: 'f_{\\text{wax}} \\downarrow,\\quad f_{\\text{file}} \\uparrow',
    },
  },
  'physics-class12-ch01-electrostatics': {
    formulas: [
      { name: 'Coulomb Law & Electric Field', formula: '\\vec{F} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}\\hat{r},\\quad \\vec{E} = -\\nabla V', note: 'Electric field always points in the direction of decreasing potential' },
      { name: 'Gauss Law & Flux', formula: '\\Phi_E = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}', note: 'Infinite sheet E = σ/(2ε₀); Infinite wire E = λ/(2πε₀r)' },
      { name: 'Electric Dipole Torque & Field', formula: '\\vec{\\tau} = \\vec{p}\\times\\vec{E},\\quad U = -\\vec{p}\\cdot\\vec{E},\\quad E_{\\text{axial}} = 2E_{\\text{eq}} = \\frac{2kp}{r^3}', note: 'Dipole moment p points from −q to +q' },
    ],
    trap: {
      trap: 'Assuming net flux through a closed surface depends on charges outside the surface.',
      reality: 'E at a point depends on ALL charges, but total closed flux Φ depends ONLY on q_enclosed.',
      tip: 'Use cube/hemisphere symmetry tricks before integrating E·dA.',
    },
    shortcut: {
      title: 'Flux Through Cube Face',
      description: 'Charge q at center -> q/(6ε₀) per face; Charge q at corner -> q/(24ε₀) through each of 3 opposite faces.',
      formula: '\\Phi_{\\text{center face}} = \\frac{q}{6\\varepsilon_0}',
    },
  },
  'physics-class12-ch02-capacitance': {
    formulas: [
      { name: 'Parallel Plate Capacitance & Dielectrics', formula: 'C = \\frac{K\\varepsilon_0 A}{d},\\quad C_{\\text{slab}} = \\frac{\\varepsilon_0 A}{d - t + t/K}', note: 'K = ∞ for conducting slab' },
      { name: 'Energy Stored & Energy Density', formula: 'U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C} = \\frac{1}{2}QV,\\quad u = \\frac{1}{2}\\varepsilon_0 E^2', note: 'Heat dissipated = W_battery − ΔU' },
      { name: 'RC Charging & Discharging', formula: 'q(t) = Q_0(1 - e^{-t/RC}),\\quad q(t) = Q_0 e^{-t/RC}', note: 'Time constant τ = R_eq C; at t = 0 capacitor acts as short wire, at t = ∞ open circuit' },
    ],
    trap: {
      trap: 'Forgetting whether the battery stays connected or is disconnected when inserting a dielectric.',
      reality: 'Battery connected -> V constant (Q increases, U increases). Disconnected -> Q constant (V decreases, U decreases).',
      tip: 'Always write Q = const vs V = const first!',
    },
    shortcut: {
      title: 'Force Between Capacitor Plates',
      description: 'Attraction force between plates is independent of plate separation for fixed charge Q.',
      formula: 'F = \\frac{Q^2}{2\\varepsilon_0 A}',
    },
  },
  'physics-class12-ch03-current-electricity': {
    formulas: [
      { name: 'Drift Velocity & Conductivity', formula: 'I = n e A v_d,\\quad v_d = \\frac{eE\\tau}{m},\\quad \\vec{J} = \\sigma\\vec{E}', note: 'Stretching a wire n times in length makes R\' = n²R (constant volume)' },
      { name: 'Cell Grouping & Kirchhoff Laws', formula: 'V = \\mathcal{E} - Ir,\\quad \\sum I = 0,\\; \\sum \\Delta V = 0', note: 'Max power transfer to load occurs when R_load = r_internal' },
      { name: 'Wheatstone, Meter Bridge & Potentiometer', formula: '\\frac{P}{Q} = \\frac{R}{S},\\quad r = R\\left(\\frac{l_1}{l_2} - 1\\right)', note: 'No current flows through galvanometer at balance point' },
      { name: 'Galvanometer Conversion', formula: 'S = \\frac{I_g G}{I - I_g}\\text{ (Ammeter)},\\quad R = \\frac{V}{I_g} - G\\text{ (Voltmeter)}', note: 'Shunt S goes in parallel; Multiplier R goes in series' },
    ],
    trap: {
      trap: 'Applying R_new = nR instead of n²R when a wire is stretched to n times its length.',
      reality: 'Since volume V = A·L is conserved, stretching length by n reduces area by n, making R\' = n²R.',
      tip: 'Always check if mass/volume is conserved (stretched) vs uniform thickness.',
    },
    shortcut: {
      title: 'Two Bulbs in Series vs Parallel',
      description: 'In series (same I), higher resistance (lower wattage rating) glows brighter. In parallel (same V), higher wattage glows brighter.',
      formula: 'P_{\\text{rated}} = \\frac{V^2}{R}',
    },
  },
  'physics-class12-ch04-moving-charges-and-magnetism': {
    formulas: [
      { name: 'Biot-Savart Law (Wire & Loop)', formula: 'B_{\\text{wire}} = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2),\\quad B_{\\text{arc}} = \\frac{\\mu_0 I\\theta}{4\\pi R}', note: 'Full circular loop center B = μ₀I/(2R)' },
      { name: 'Ampere Law & Solenoid', formula: '\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}},\\quad B_{\\text{solenoid}} = \\mu_0 n I', note: 'At solenoid ends, B drops to (1/2) μ₀nI' },
      { name: 'Lorentz Force & Helical Radius/Pitch', formula: '\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B}),\\quad r = \\frac{mv\\sin\\theta}{qB},\\quad T = \\frac{2\\pi m}{qB}', note: 'Time period T and cyclotron frequency are independent of speed v' },
      { name: 'Force Between Parallel Wires & Torque', formula: '\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d},\\quad \\vec{\\tau} = \\vec{M}\\times\\vec{B}', note: 'Same-direction currents attract; opposite currents repel' },
    ],
    trap: {
      trap: 'Assuming magnetic force does nonzero work on a moving charged particle.',
      reality: 'Magnetic force F = q(v × B) is always perpendicular to v, so W_mag = 0 and speed |v| never changes.',
      tip: 'Only electric fields change kinetic energy; magnetic fields only deflect direction.',
    },
    shortcut: {
      title: 'Curved Wire Force Trick',
      description: 'Magnetic force on any arbitrary curved wire in a uniform B field equals force on the straight displacement vector joining its endpoints.',
      formula: '\\vec{F} = I(\\vec{L}_{\\text{eff}}\\times\\vec{B})',
    },
  },
  'physics-class12-ch05-magnetism-and-matter': {
    formulas: [
      { name: 'Bar Magnet & Dipole Potential Energy', formula: 'B_{\\text{ax}} = \\frac{\\mu_0}{4\\pi}\\frac{2M}{r^3},\\quad U = -\\vec{M}\\cdot\\vec{B}', note: 'Cutting a bar magnet longitudinally halves M; cutting transversely halves length and M' },
      { name: 'Susceptibility & Permeability', formula: '\\mu_r = 1 + \\chi,\\quad B = \\mu_0(H + I)', note: 'Dia: −1 ≤ χ < 0; Para: χ small +ve (∝ 1/T Curie law); Ferro: χ >> 1' },
    ],
    trap: {
      trap: 'Mixing up Curie law temperature dependence for Paramagnetic vs Diamagnetic.',
      reality: 'Diamagnetic susceptibility is temperature-independent; paramagnetic χ ∝ 1/T.',
      tip: 'Ferromagnetics become paramagnetic above Curie temperature T_c.',
    },
    shortcut: {
      title: 'Bent Magnet Net Moment',
      description: 'Bending a bar magnet of moment M at angle θ changes net dipole moment via vector addition of pole moments.',
      formula: 'M_{\\text{net}} = \\frac{M}{\\pi}\\text{ for semicircle}',
    },
  },
  'physics-class12-ch06-electromagnetic-induction': {
    formulas: [
      { name: 'Faraday & Lenz Laws', formula: '\\mathcal{E} = -\\frac{d\\Phi_B}{dt},\\quad \\Delta q = \\frac{|\\Delta\\Phi_B|}{R}', note: 'Total induced charge Δq is independent of how fast flux changes' },
      { name: 'Motional & Rotational EMF', formula: '\\mathcal{E}_{\\text{rod}} = Bvl,\\quad \\mathcal{E}_{\\text{rotating rod}} = \\frac{1}{2}B\\omega L^2', note: 'Use effective perpendicular velocity and displacement length' },
      { name: 'Self & Mutual Inductance', formula: '\\mathcal{E} = -L\\frac{dI}{dt},\\quad L_{\\text{sol}} = \\mu_0 n^2 A l,\\quad M = k\\sqrt{L_1 L_2}', note: 'Magnetic energy density u = B²/(2μ₀)' },
    ],
    trap: {
      trap: 'Applying E = Blv even when B, v, and l are not mutually perpendicular.',
      reality: 'General formula is E = ∫(v × B) · dl — if any two vectors are parallel, motional EMF is zero.',
      tip: 'Check direction cosines of v, B, and rod axis first.',
    },
    shortcut: {
      title: 'Charge Flow Independent of Time',
      description: 'Whenever total flux change ΔΦ is asked with charge q, bypass time derivatives completely.',
      formula: 'q = \\frac{\\Delta\\Phi}{R_{\\text{total}}}',
    },
  },
  'physics-class12-ch07-alternating-current': {
    formulas: [
      { name: 'RMS Values & Series LCR Impedance', formula: 'I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}},\\quad Z = \\sqrt{R^2 + (X_L - X_C)^2}', note: 'X_L = ωL, X_C = 1/(ωC)' },
      { name: 'Resonance & Quality Factor', formula: '\\omega_0 = \\frac{1}{\\sqrt{LC}},\\quad Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{\\omega_0}{\\Delta\\omega}', note: 'At resonance, Z = R (minimum) and current is in phase with V' },
      { name: 'Average Power & Wattless Current', formula: 'P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi,\\quad \\cos\\phi = \\frac{R}{Z}', note: 'Wattless component = I_rms sin φ' },
    ],
    trap: {
      trap: 'Adding scalar voltmeter readings V_R + V_L + V_C = V_source in AC circuits.',
      reality: 'AC voltages add as phasors: V = sqrt(V_R² + (V_L − V_C)²).',
      tip: 'Always draw the V_R − (V_L − V_C) phasor right triangle.',
    },
    shortcut: {
      title: 'Half-Power Bandwidth Relation',
      description: 'Find circuit Q-factor or resistor R directly from resonance frequency and half-power bandwidth.',
      formula: '\\Delta\\omega = \\frac{R}{L}',
    },
  },
  'physics-class12-ch08-electromagnetic-waves': {
    formulas: [
      { name: 'Speed of EM Wave & Field Ratio', formula: 'c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{E_0}{B_0},\\quad v = \\frac{c}{\\sqrt{\\mu_r\\varepsilon_r}}', note: 'Electric and magnetic fields oscillate strictly in phase and perpendicular to propagation' },
      { name: 'Intensity & Radiation Pressure', formula: 'I = \\frac{1}{2}\\varepsilon_0 E_0^2 c,\\quad P_{\\text{abs}} = \\frac{I}{c},\\quad P_{\\text{refl}} = \\frac{2I}{c}', note: 'Energy is split equally: 50% electric + 50% magnetic' },
      { name: 'Displacement Current', formula: 'I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = I_c', note: 'Matches conduction current in wires charging a capacitor' },
    ],
    trap: {
      trap: 'Confusing direction of propagation: (E × B) vs (B × E).',
      reality: 'Propagation direction is always along E × B (right-hand rule).',
      tip: 'Verify E × B = c_hat before selecting wave vector k.',
    },
    shortcut: {
      title: 'Instantaneous B_0 from E_0',
      description: 'Divide electric field amplitude (V/m) by 3×10^8 to immediately obtain B_0 in Tesla.',
      formula: 'B_0 = \\frac{E_0}{c}',
    },
  },
  'physics-class12-ch09-ray-optics': {
    formulas: [
      { name: 'Mirror & Lens Formulas', formula: '\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}\\text{ (Mirror)},\\quad \\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}\\text{ (Lens)}', note: 'Always follow Cartesian sign convention (incident light direction = +ve)' },
      { name: 'Lens Maker & Equivalent Focal Length', formula: '\\frac{1}{f} = (\\mu_{\\text{rel}} - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right),\\quad P_{\\text{eq}} = P_1 + P_2 - dP_1 P_2', note: 'Dipping lens in higher-index liquid flips converging <-> diverging' },
      { name: 'Prism Deviation & TIR', formula: '\\delta = i + e - A,\\quad r_1 + r_2 = A,\\quad \\sin C = \\frac{1}{\\mu}', note: 'At minimum deviation: i = e and r_1 = r_2 = A/2' },
    ],
    trap: {
      trap: 'Using f = R/2 without checking spherical sign conventions or applying Lens formula with + sign.',
      reality: 'Mirror has + sign (1/v + 1/u = 1/f), Lens has − sign (1/v − 1/u = 1/f).',
      tip: 'For longitudinal magnification of small object, m_long = −m_trans².',
    },
    shortcut: {
      title: 'Silvered Lens Effective Focal Length',
      description: 'Treat light passing twice through lens + reflecting once from mirror as equivalent mirror.',
      formula: '\\frac{1}{F_{\\text{eq}}} = \\frac{2}{f_L} - \\frac{1}{f_M}',
    },
  },
  'physics-class12-ch10-wave-optics': {
    formulas: [
      { name: 'YDSE Fringe Width & Intensity', formula: '\\beta = \\frac{\\lambda D}{d},\\quad I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi', note: 'For equal sources I_0: I = 4I_0 cos²(φ/2)' },
      { name: 'Single-Slit Diffraction Minima', formula: 'a\\sin\\theta = n\\lambda\\text{ (minima)},\\quad w_{\\text{central}} = \\frac{2\\lambda D}{a}', note: 'Central bright width is TWICE the width of secondary maxima' },
      { name: 'Malus Law & Brewster Angle', formula: 'I = I_0\\cos^2\\theta,\\quad \\tan i_B = \\mu', note: 'At Brewster angle, reflected and refracted rays are perpendicular (90°)' },
    ],
    trap: {
      trap: 'Applying nλ for diffraction MAXIMA instead of MINIMA.',
      reality: 'In YDSE, d sin θ = nλ gives Maxima; in Single-Slit Diffraction, a sin θ = nλ gives Minima!',
      tip: 'Remember YDSE = Bright at nλ, Diffraction = Dark at nλ.',
    },
    shortcut: {
      title: 'Slab Shift in YDSE',
      description: 'Inserting slab of thickness t and index μ shifts the entire fringe pattern by (μ−1)tD/d.',
      formula: '\\Delta y = \\frac{(\\mu - 1)tD}{d}',
    },
  },
  'physics-class12-ch11-dual-nature-of-radiation': {
    formulas: [
      { name: 'Einstein Photoelectric Equation', formula: 'K_{\\max} = eV_s = h\\nu - \\phi_0 = \\frac{hc}{\\lambda} - \\phi_0', note: 'Use hc ≈ 1240 eV·nm for instant energy calculations' },
      { name: 'de Broglie Wavelength', formula: '\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mK}} = \\frac{12.27}{\\sqrt{V}}\\text{ \\AA (electron)}', note: 'For same accelerating potential V, λ ∝ 1/sqrt(mq)' },
    ],
    trap: {
      trap: 'Assuming increasing light intensity increases maximum kinetic energy of photoelectrons.',
      reality: 'Intensity controls photocurrent (number of photons); Frequency alone controls K_max and stopping potential V_s.',
      tip: 'Slope of V_s vs ν graph is ALWAYS h/e (universal constant, independent of metal).',
    },
    shortcut: {
      title: '1240 eV·nm Shortcut',
      description: 'Convert photon wavelength (nm) directly to energy (eV) without SI powers of 10.',
      formula: 'E(\\text{eV}) \\approx \\frac{1240}{\\lambda(\\text{nm})}',
    },
  },
  'physics-class12-ch12-atoms-and-nuclei': {
    formulas: [
      { name: 'Bohr Radius, Velocity & Energy', formula: 'r_n = 0.529\\frac{n^2}{Z}\\text{ \\AA},\\quad E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}', note: 'K = |E|, U = 2E' },
      { name: 'Rydberg Hydrogen Spectrum', formula: '\\frac{1}{\\lambda} = R Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)', note: 'Distinct emission lines from level n = n(n − 1)/2' },
      { name: 'Nuclear Radius & Radioactive Decay', formula: 'R = R_0 A^{1/3},\\quad N = N_0 e^{-\\lambda t},\\quad T_{1/2} = \\frac{\\ln 2}{\\lambda}', note: 'Nuclear density is constant (~2.3×10^17 kg/m³), independent of mass number A' },
    ],
    trap: {
      trap: 'Forgetting to multiply by Z² for He+, Li2+ hydrogen-like ions.',
      reality: 'Radius scales as n²/Z, while energy & Rydberg transition energies scale as Z².',
      tip: 'First transition energy of He+ equals Lyman-alpha of H × 4.',
    },
    shortcut: {
      title: 'Effective Half-Life for Parallel Decay',
      description: 'When a nucleus decays via two simultaneous channels λ_1 and λ_2, rates add directly.',
      formula: '\\lambda_{\\text{eff}} = \\lambda_1 + \\lambda_2 \\implies \\frac{1}{T_{\\text{eff}}} = \\frac{1}{T_1} + \\frac{1}{T_2}',
    },
  },
  'physics-class12-ch13-semiconductor-electronics': {
    formulas: [
      { name: 'Mass Action Law (Semiconductors)', formula: 'n_e n_h = n_i^2,\\quad \\sigma = e(n_e\\mu_e + n_h\\mu_h)', note: 'n-type has n_e >> n_h; p-type has n_h >> n_e' },
      { name: 'Zener Voltage Regulator', formula: 'I_S = I_Z + I_L,\\quad I_L = \\frac{V_Z}{R_L},\\quad I_S = \\frac{V_{\\text{in}} - V_Z}{R_S}', note: 'Always compute load current I_L first, then check if V_thevenin > V_Z' },
      { name: 'De Morgan Laws (Logic Gates)', formula: '\\overline{A + B} = \\bar{A}\\cdot\\bar{B},\\quad \\overline{A\\cdot B} = \\bar{A} + \\bar{B}', note: 'NAND and NOR are universal gates' },
    ],
    trap: {
      trap: 'Assuming a Zener diode is always in breakdown even when open-circuit voltage across it is below V_Z.',
      reality: 'First remove Zener diode and calculate V_open = V_in · R_L/(R_S + R_L); Zener conducts only if V_open ≥ V_Z.',
      tip: 'For logic gate circuits, test all 4 binary combinations (00, 01, 10, 11) in 15 seconds!',
    },
    shortcut: {
      title: 'Bubble-Push Boolean Gate Trick',
      description: 'Push inversion bubbles through AND <-> OR while flipping the gate symbol (De Morgan).',
      formula: '\\text{Bubbled OR} \\equiv \\text{NAND},\\quad \\text{Bubbled AND} \\equiv \\text{NOR}',
    },
  },
  'physics-class12-ch14-communication-systems': {
    formulas: [
      { name: 'Line-of-Sight Range & Modulation Index', formula: 'd_{\\max} = \\sqrt{2R h_T} + \\sqrt{2R h_R},\\quad \\mu = \\frac{A_m}{A_c} = \\frac{A_{\\max} - A_{\\min}}{A_{\\max} + A_{\\min}}', note: 'BW of AM = 2 f_m' },
      { name: 'Total AM Power & Sideband Power', formula: 'P_t = P_c\\left(1 + \\frac{\\mu^2}{2}\\right),\\quad I_t = I_c\\sqrt{1 + \\frac{\\mu^2}{2}}', note: 'For μ = 1, sidebands carry 33.3% of total power' },
    ],
    trap: {
      trap: 'Multiplying carrier current I_c by (1 + μ²/2) instead of sqrt(1 + μ²/2).',
      reality: 'Power scales as I², so I_total = I_c · sqrt(1 + μ²/2).',
      tip: 'Always check whether the question asks Current or Power.',
    },
    shortcut: {
      title: 'A_max and A_min Ratio',
      description: 'Immediately find modulation index from max and min envelope amplitudes.',
      formula: '\\mu = \\frac{V_{\\max} - V_{\\min}}{V_{\\max} + V_{\\min}}',
    },
  },
};
