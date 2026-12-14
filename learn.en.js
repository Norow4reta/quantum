/* Formula legends, "why this lesson" and extra glossary terms. English. */
window.FLEG = window.FLEG || {}; window.APPLY = window.APPLY || {}; window.GLOSS = window.GLOSS || {};
FLEG.en = {
  crisis: {
    1: [{ s: [['E', 'energy of one portion (one photon), joules'], ['h', 'Planck constant, a tiny number 6.63·10⁻³⁴ J·s'], ['ν ("nu")', 'frequency of light: oscillations per second, hertz']], u: 'when you know the frequency (or colour) of light and need the energy of one photon.' }],
    2: [{ s: [['E<sub>kin</sub>', 'kinetic energy of the ejected electron'], ['hν', 'energy of one photon'], ['A', 'work function: the "fee" for an electron to leave the metal']], u: 'to decide whether electrons fly out and with what energy. If hν is less than A, there are no electrons.' }],
    3: [{ s: [['p', 'photon momentum: how hard it "pushes"'], ['h', 'Planck constant'], ['λ ("lambda")', 'wavelength, metres']], u: 'when you need the "kick" light delivers, for example in the Compton effect.' }],
    4: [{ s: [['1240 / λ', 'a quick way to get photon energy in eV when λ is in nanometres'], ['2.3 eV', 'work function of sodium'], ['⇒', '"therefore"']], u: 'in photoelectric problems: first the photon energy, then subtract the work function.' }],
    5: [{ s: [['λ<sub>max</sub>', 'wavelength at which the body shines brightest'], ['T', 'temperature in kelvins (K = °C + 273)'], ['2.9·10⁻³ m·K', 'Wien\'s constant']], u: 'to find the temperature of a hot body (a star, a lamp) from its colour, or the other way round.' }]
  },
  duality: {
    0: [{ s: [['λ', 'wavelength of the particle'], ['h', 'Planck constant'], ['p = m·v', 'momentum: mass × speed'], ['m', 'mass, kg'], ['v', 'speed, m/s']], u: 'to check whether an object\'s wave behaviour is noticeable: compare λ with the size of a slit or an atom.' }],
    4: [{ s: [['e', 'electron charge'], ['U', 'accelerating voltage, volts'], ['eU', 'energy the electron gained while accelerating'], ['√', 'square root'], ['1.226 / √U', 'ready formula for an electron: answer in nanometres']], u: 'for electrons in microscopes and diffraction experiments when the voltage is known.' }],
    5: [{ s: [['2πr', 'circumference of an orbit of radius r'], ['n', 'a whole number: 1, 2, 3…'], ['L', 'angular momentum of the electron on the orbit'], ['ħ ("h-bar")', 'h divided by 2π']], u: 'explains why only some orbits are allowed in an atom: a whole number of waves fits on the circle.' }]
  },
  slits: {
    2: [{ s: [['P', 'probability of landing at a given point on the screen'], ['ψ₁, ψ₂ ("psi")', 'amplitudes from the first and second slit'], ['| |²', 'squared magnitude: turns an amplitude into a probability'], ['2·Re(ψ₁*ψ₂)', 'the interference term: it draws the stripes']], u: 'explains where the stripes come from: probabilities don\'t just add, there is an extra term that can be plus or minus.' }],
    4: [{ s: [['d', 'distance between the slits'], ['θ ("theta")', 'angle from the centre to a stripe'], ['m', 'stripe number: 0 is the central one, ±1 its neighbours'], ['λ', 'wavelength']], u: 'to find the directions of the bright stripes.' },
        { s: [['Δx', 'distance between neighbouring stripes on the screen'], ['L', 'distance from the slits to the screen'], ['d', 'distance between the slits']], u: 'for practical problems: find the wavelength or slit spacing from the stripe width.' }],
    5: [{ s: [['D', 'how well we know the path (0 not at all, 1 exactly)'], ['V', 'how sharp the stripes are (0 none, 1 perfect)']], u: 'shows the trade-off: the more you know about the path, the fainter the stripes.' }]
  },
  uncertainty: {
    2: [{ s: [['Δx ("delta x")', 'spread of position: how blurred the particle\'s location is'], ['Δp', 'spread of momentum'], ['ħ', 'h/2π ≈ 1.05·10⁻³⁴ J·s'], ['≥', '"greater than or equal to"']], u: 'to estimate: if a particle is locked in a region Δx, what minimum spread of speed it will have.' },
        { s: [['A, B', 'any two measurable quantities'], ['[A, B]', 'commutator: shows whether the order of measurements matters'], ['⟨ ⟩', 'average value']], u: 'the general version: if the order of measuring two quantities matters, they can\'t both be known exactly.' }],
    3: [{ s: [['Δv', 'minimum spread of speed'], ['m', 'particle mass'], ['Δx', 'size of the region where the particle is confined']], u: 'a quick estimate of how "restless" a particle is in an atom, nucleus or trap.' }],
    5: [{ s: [['ΔE', 'blur of the state\'s energy'], ['Δt', 'lifetime of the state'], ['≳', '"roughly not less than"']], u: 'to understand the width of spectral lines: a short-lived state has a "blurred" energy.' }]
  },
  schrodinger: {
    0: [{ s: [['i', 'imaginary unit (i² = −1); it disappears from final answers'], ['∂ψ/∂t', 'how fast ψ changes in time'], ['Ĥ ("Hamiltonian")', 'the rule for total energy: motion + potential energy'], ['V(x)', 'potential energy at point x: the "landscape" the particle moves in'], ['∂²/∂x²', 'curvature of the wave; the more it bends, the more kinetic energy']], u: 'this is the main equation: you solve it to find the energy levels of atoms and molecules.' }],
    1: [{ s: [['∫ … dx', 'sum over all points of space'], ['|ψ(x)|²', 'probability of finding the particle near point x'], ['= 1', 'the particle is certainly somewhere: probabilities add up to 100%']], u: 'a check that the wave function is correct (normalization).' }],
    2: [{ s: [['ψₙ', 'the wave on level n'], ['n', 'level number: 1, 2, 3…'], ['L', 'width of the box'], ['Eₙ', 'energy of level n'], ['π', '3.14…']], u: 'the simplest model of a particle in a small space: an electron in a molecule, a quantum dot.' }],
    4: [{ s: [['E₁', 'the lowest energy'], ['6.63·10⁻³⁴', 'h'], ['9.11·10⁻³¹', 'electron mass, kg'], ['10⁻¹⁸', 'L² for L = 1 nm = 10⁻⁹ m']], u: 'a worked substitution: this is how quantum dot energies are computed.' }],
    5: [{ s: [['Σ ("sigma")', 'sum over all levels'], ['cₙ', 'the "share" of level n in the state'], ['e^(−iEₙt/ħ)', 'each level "rotates" in time at its own rate'], ['P(Eₙ) = |cₙ|²', 'probability of measuring energy Eₙ']], u: 'to predict how any state changes and which energies can be measured.' }]
  },
  tunneling: {
    0: [{ s: [['∝', '"proportional to"'], ['e^(−κx)', 'exponential: falls quickly with depth x'], ['κ ("kappa")', 'rate at which the wave fades inside the barrier'], ['V − E', 'how much higher the barrier is than the particle\'s energy']], u: 'shows how quickly the wave weakens inside the barrier.' }],
    1: [{ s: [['T', 'probability of getting through'], ['a', 'barrier width'], ['e', 'the number 2.718…']], u: 'estimating the chance of tunnelling: double the width and the chance gets squared (becomes much smaller).' }],
    3: [{ s: [['κ', 'fading rate, 1/m'], ['9.11·10⁻³¹', 'electron mass, kg'], ['1.6·10⁻¹⁹', '1 eV in joules'], ['1.05·10⁻³⁴', 'ħ']], u: 'a worked substitution for an electron and a 1 eV barrier.' }]
  },
  measurement: {
    0: [{ s: [['|ψ⟩', 'the qubit\'s state (the ⟩ bracket is just notation)'], ['|0⟩, |1⟩', 'the two basic options'], ['α, β ("alpha", "beta")', 'amplitudes of the options'], ['|α|² + |β|² = 1', 'probabilities add up to 100%']], u: 'to write any qubit state and compute the probabilities of results.' }]
  },
  spin: {
    2: [{ s: [['P(up)', 'probability of getting "up"'], ['θ', 'angle between the axis the spin was prepared along and the measurement axis'], ['cos²', 'cosine squared']], u: 'for spin and polarization problems: what percentage of particles passes a filter at an angle.' }],
    5: [{ s: [['Sₓ, S_y, S_z', 'spin along the x, y, z axes'], ['[ , ]', 'commutator; non-zero means the order of measurements matters']], u: 'explains why you can\'t know the spin along two axes at once.' }]
  },
  entanglement: {
    0: [{ s: [['↑↓', 'first particle "up", second "down"'], ['−', 'the sign between options matters for interference'], ['√2', 'divisor so the probabilities add up to 100%']], u: 'the standard entangled pair: results are always opposite.' }],
    1: [{ s: [['S', 'the final number of the Bell test'], ['E(a, b)', 'correlation: how much answers agree at angles a and b (from −1 to +1)'], ['a, a′, b, b′', 'angles chosen by Alice and Bob'], ['|S| ≤ 2', 'the limit for any "hidden instructions"']], u: 'to check whether Bell\'s limit is broken: above 2 rules out local hidden variables.' }],
    4: [{ s: [['0.707', 'cos 45° = √2/2'], ['2√2 ≈ 2.83', 'the maximum quantum mechanics gives']], u: 'substitution for the best angles.' }]
  },
  strings: {
    2: [{ s: [['ℓ<sub>P</sub>', 'Planck length'], ['E<sub>P</sub>', 'Planck energy'], ['G', 'gravitational constant'], ['c', 'speed of light'], ['ħ', 'reduced Planck constant']], u: 'estimating the scale where quantum gravity matters.' }],
    3: [{ s: [['M', 'mass of the "note" particle'], ['N', 'number of the string vibration'], ['α′ ("alpha prime")', 'string length squared']], u: 'shows that the higher the string\'s "note", the heavier the particle.' }],
    8: [{ s: [['S', 'entropy of the black hole'], ['k<sub>B</sub>', 'Boltzmann constant'], ['A', 'horizon area (not the work function!)'], ['ℓ<sub>P</sub>²', 'Planck area']], u: 'black hole entropy grows with area, not volume.' }]
  },
  superstrings: {
    1: [{ s: [['Q', 'supersymmetry transformation'], ['|boson⟩, |fermion⟩', 'particle states'], ['{Q, Q†}', 'two supersymmetries in a row'], ['P<sub>μ</sub>', 'a shift in spacetime']], u: 'supersymmetry swaps bosons and fermions and is linked to motion in space.' }],
    3: [{ s: [['D', 'number of spacetime dimensions'], ['26', 'contribution of the "ghosts" for the bosonic string']], u: 'the no-anomaly condition for the bosonic string.' },
        { s: [['D', 'contribution of bosonic fields'], ['D/2', 'contribution of fermions (each counts half)'], ['15', 'contribution of the "ghosts" for the superstring']], u: 'this is where the superstring\'s 10 dimensions come from.' }]
  }
};

APPLY.en = {
  crisis: { why: 'All of quantum physics starts here: light turns out to be made of portions. Without this idea solar panels, cameras and LEDs don\'t work.',
    can: ['compute a photon\'s energy from its colour or wavelength', 'decide whether electrons fly out of a metal in given light', 'estimate a hot body\'s temperature from its colour'],
    where: ['solar panels and light sensors', 'phone cameras', 'astronomy: the temperature of stars'] },
  duality: { why: 'Particles behave like waves. This explains how atoms are built and how electron microscopes work.',
    can: ['compute the wavelength of an electron, atom or ball', 'tell when wave behaviour is noticeable and when not', 'explain why energy in an atom comes in steps'],
    where: ['electron microscopes', 'studying crystals', 'modern experiments with molecules'] },
  slits: { why: 'The most famous experiment of quantum physics. It shows that probabilities in the microworld don\'t add up the way we are used to.',
    can: ['explain where the stripes come from', 'compute the spacing between stripes', 'understand why watching the path removes the stripes'],
    where: ['spectrometers and diffraction gratings', 'interferometers, including gravitational-wave detectors', 'quantum cryptography'] },
  uncertainty: { why: 'Explains why particles have no exact trajectory and why atoms don\'t collapse.',
    can: ['estimate the speed spread of a particle in a small region', 'tell uncertainty from instrument error', 'understand the width of spectral lines'],
    where: ['the size and stability of atoms', 'the precision of atomic clocks', 'the limits of measurement sensitivity'] },
  schrodinger: { why: 'The main equation of quantum mechanics. Atoms, molecules and materials are calculated with it.',
    can: ['understand what a wave function is and how to get a probability from it', 'compute the energy levels of a particle in a "box"', 'understand why a particle can\'t be at rest'],
    where: ['chemistry and medicines', 'quantum dots in QLED screens', 'semiconductors in electronics'] },
  tunneling: { why: 'A particle passes through a wall it classically can\'t cross. Without this the Sun wouldn\'t shine.',
    can: ['estimate the probability of crossing a barrier', 'understand how barrier width and height affect the chance', 'explain alpha decay'],
    where: ['flash drives and SSDs', 'the tunnelling microscope', 'fusion reactions in stars'] },
  measurement: { why: 'How measurement works in the quantum world and why we don\'t see cats in superposition.',
    can: ['write the state of a qubit', 'compute the probabilities of results', 'understand what decoherence is'],
    where: ['quantum computers', 'quantum sensors', 'debates about interpretations'] },
  spin: { why: 'Spin is the quantum property behind MRI scanners and hard drives.',
    can: ['compute the probability of a result when measuring at an angle', 'understand the Stern–Gerlach experiment', 'explain why spin is not a spinning ball'],
    where: ['MRI in hospitals', 'hard drives and spintronics', 'spin qubits'] },
  entanglement: { why: 'The strangest phenomenon of quantum physics; experiments with it won the 2022 Nobel Prize.',
    can: ['explain what entanglement is and what it isn\'t', 'compute the Bell parameter S', 'understand why no signal can go faster than light'],
    where: ['quantum cryptography', 'quantum computers', 'true random number generators'] },
  strings: { why: 'An attempt to join quantum physics with gravity. It is the frontier of science, not a tested theory.',
    can: ['explain why quantum mechanics and gravity are hard to combine', 'estimate the Planck scale', 'tell established facts from hypotheses'],
    where: ['black hole physics', 'cosmology', 'modern mathematics'] },
  superstrings: { why: 'The continuation of string theory: what supersymmetry is and where 10 dimensions come from.',
    can: ['explain why supersymmetry is needed', 'compute the critical dimension', 'understand how five theories merge into one'],
    where: ['searches for new particles at colliders', 'theoretical physics', 'geometry and topology'] }
};

GLOSS.en = [
  { id: 'leed', re: 'LEED', t: 'LEED (low-energy electron diffraction)', d: 'A method for studying surfaces: slow electrons are aimed at a crystal, and the pattern of reflections shows how atoms are arranged in the top layer.' },
  { id: 'crystal', re: '(?:single )?crystals?', t: 'Crystal', d: 'A material whose atoms stand in neat rows, like a lattice. A single crystal is one continuous crystal without joins.' },
  { id: 'interferometer', re: 'interferometers?', t: 'Interferometer', d: 'A device that splits a wave in two, sends the parts along different paths and brings them back together. The stripes reveal the tiniest difference in paths.' },
  { id: 'splitter', re: 'beam splitters?', t: 'Beam splitter', d: 'A half-silvered mirror: it lets half the light through and reflects the other half.' },
  { id: 'detector', re: 'detectors?', t: 'Detector', d: 'A device that registers a particle: a click, a flash or a dot on a screen.' },
  { id: 'fullerene', re: 'fullerenes?', t: 'Fullerene C₆₀', d: 'A molecule of 60 carbon atoms shaped like a football.' },
  { id: 'amu', re: 'amu|atomic mass units?', t: 'Atomic mass unit', d: 'About the mass of one proton, 1.66·10⁻²⁷ kg.' },
  { id: 'weak', re: 'weak measurements?', t: 'Weak measurement', d: 'A very gentle measurement that barely changes the state. One tells almost nothing, but the average over many gives information.' },
  { id: 'trap', re: '(?:ion )?traps?', t: 'Ion trap', d: 'A setup that holds single charged atoms in a vacuum with electric fields.' },
  { id: 'resonator', re: 'cavit(?:y|ies)|resonators?', t: 'Cavity (resonator)', d: 'A box of mirrors in which light or microwaves bounce back and forth for a long time.' },
  { id: 'commutator', re: 'commutators?', t: 'Commutator', d: 'The difference between "A then B" and "B then A". If it isn\'t zero, the two quantities can\'t both be known exactly.' },
  { id: 'hamiltonian', re: 'Hamiltonian', t: 'Hamiltonian', d: 'The operator of a system\'s total energy: kinetic plus potential.' },
  { id: 'eigen', re: 'eigen(?:values?|states?|functions?)', t: 'Eigenvalue', d: 'A definite value of a quantity obtained when measuring in a "pure" state, for example an allowed energy level.' },
  { id: 'stationary', re: 'stationary states?', t: 'Stationary state', d: 'A state with definite energy whose probabilities don\'t change in time.' },
  { id: 'normalization', re: 'normali[sz](?:ation|ed)', t: 'Normalization', d: 'The condition that all probabilities together add up to 100%.' },
  { id: 'contrast', re: 'contrast|visibility', t: 'Fringe contrast (visibility)', d: 'How much bright stripes differ from dark ones: 1 is perfect, 0 means no stripes.' },
  { id: 'correlation', re: 'correlations?', t: 'Correlation', d: 'How linked two results are: +1 always the same, −1 always opposite, 0 unrelated.' },
  { id: 'analyzer', re: 'analy[sz]ers?|polari[sz]ers?', t: 'Analyser (polarizer)', d: 'A filter that lets through only light oscillating in a certain direction.' },
  { id: 'loophole', re: 'loopholes?', t: 'Loophole', d: 'A flaw in an experiment that could in theory let the result be explained without quantum mechanics.' },
  { id: 'epr', re: 'EPR', t: 'EPR', d: 'Einstein, Podolsky and Rosen, authors of the 1935 paper on the "incompleteness" of quantum mechanics.' },
  { id: 'chsh', re: 'CHSH', t: 'CHSH', d: 'Clauser, Horne, Shimony and Holt: an experiment-friendly form of Bell\'s inequality.' },
  { id: 'bloch', re: 'Bloch sphere', t: 'Bloch sphere', d: 'A ball on which every qubit state is a point. The poles are 0 and 1.' },
  { id: 'renorm', re: '(?:non-)?renormali[sz]able', t: 'Renormalizability', d: 'A property of a theory that lets infinities in calculations be removed neatly. Gravity lacks it.' },
  { id: 'gauge', re: 'gauge', t: 'Gauge field', d: 'A field that carries a force: electromagnetic, weak or strong.' },
  { id: 'hadron', re: 'hadrons?', t: 'Hadron', d: 'A particle made of quarks: proton, neutron, pion and hundreds of others.' },
  { id: 'quark', re: 'quarks?', t: 'Quark', d: 'The particles protons and neutrons are made of. They are never found alone.' },
  { id: 'manifold', re: 'manifolds?', t: 'Manifold', d: 'A geometric space that looks flat up close but can be curved and folded as a whole.' },
  { id: 'compact', re: 'compactifi\\w*|curled[- ]up', t: 'Compactification', d: 'Curling extra dimensions into a very small closed space.' },
  { id: 'worldsheet', re: 'worldsheet', t: 'Worldsheet', d: 'The surface a moving string sweeps out in spacetime.' },
  { id: 'landscape', re: 'landscape', t: 'Landscape', d: 'The enormous number of possible vacuum states in string theory.' },
  { id: 'holo', re: 'holograph\\w*', t: 'Holography', d: 'The idea that all information about a volume is written on its boundary, like a 3D picture on a flat hologram.' },
  { id: 'adscft', re: 'AdS/CFT', t: 'AdS/CFT', d: 'A correspondence: gravity inside a special curved space is equivalent to an ordinary theory without gravity on its boundary.' },
  { id: 'horizon', re: '(?:event )?horizons?', t: 'Event horizon', d: 'The boundary of a black hole beyond which nothing can come back.' },
  { id: 'oscillator', re: 'oscillators?', t: 'Oscillator', d: 'Anything that swings back and forth: a pendulum, a weight on a spring, an atom in a wall.' },
  { id: 'blackbody', re: 'black[- ]bod(?:y|ies)', t: 'Black body', d: 'A body that absorbs all light falling on it. Its glow depends only on its temperature.' },
  { id: 'xray', re: 'X-rays?', t: 'X-rays', d: 'Light with a very short wavelength, about 0.01–10 nm. It passes through soft tissue.' },
  { id: 'packet', re: 'wave packets?', t: 'Wave packet', d: 'A short "lump" of wave built from many waves of different lengths. This is how a particle in a definite region is described.' },
  { id: 'magmoment', re: 'magnetic moments?', t: 'Magnetic moment', d: 'A measure of how much a particle is like a tiny magnet.' },
  { id: 'spinor', re: 'spinors?', t: 'Spinor', d: 'A mathematical object for describing spin. Its peculiarity: it returns to itself only after a 720° turn.' },
  { id: 'neutron', re: 'neutrons?', t: 'Neutron', d: 'A neutral particle of the atomic nucleus, slightly heavier than a proton.' },
  { id: 'uvcat', re: 'ultraviolet catastrophe', t: 'Ultraviolet catastrophe', d: 'The absurd conclusion of classical physics that a hot body should radiate infinite energy in the ultraviolet.' },
  { id: 'qcd', re: 'quantum chromodynamics', t: 'Quantum chromodynamics', d: 'The theory of the strong force: how quarks are bound by gluons.' },
  { id: 'planckscale', re: 'Planck (?:scale|length|energy)', t: 'Planck scale', d: 'Sizes around 10⁻³⁵ m and energies around 10¹⁹ GeV, where quantum gravity becomes important.' },
  { id: 'relativistic', re: 'relativistic', t: 'Relativistic', d: 'Taking relativity into account. Important at speeds close to the speed of light.' },
  { id: 'vacuum', re: 'vacu(?:um|a)', t: 'Vacuum', d: 'The state with the lowest energy. In quantum theory it is not quite empty.' },
  { id: 'exp', re: 'exponential(?:ly)?', t: 'Exponential', d: 'The function eˣ. Grows or falls very fast: each step multiplies by the same number.' },
  { id: 'log', re: 'logarithms?', t: 'Logarithm', d: 'The answer to "to what power must the base be raised to get this number". Turns huge numbers into manageable ones.' },
  { id: 'sinusoid', re: 'sinusoids?|sine waves?', t: 'Sine wave', d: 'A perfect smooth wave, like the graph of the sine function.' },
  { id: 'fourier', re: 'Fourier', t: 'Fourier decomposition', d: 'Representing any wave as a sum of simple sine waves of different lengths.' },
  { id: 'observable', re: 'observables?', t: 'Observable', d: 'A quantity that can be measured: position, momentum, energy, spin.' },
  { id: 'interp', re: 'interpretations?', t: 'Interpretation', d: 'An answer to "what really happens" behind the formulas. All interpretations make the same predictions.' },
  { id: 'phase', re: 'phases?', t: 'Phase', d: 'Where a wave is in its cycle: crest, trough or in between. The phase difference decides whether waves reinforce or cancel.' },
  { id: 'pathdiff', re: 'path difference', t: 'Path difference', d: 'How much longer one path is than the other. If by a whole number of waves, the waves reinforce.' },
  { id: 'orbit', re: 'orbits?', t: 'Orbit (in an atom)', d: 'In Bohr\'s old model, the electron\'s circular path. In quantum mechanics there is no exact orbit, only a probability cloud.' }
].concat(GLOSS.en || []);
