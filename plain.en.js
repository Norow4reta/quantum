/* "In plain words" for every step and the glossary. English. */
window.PLAIN = window.PLAIN || {};
window.GLOSS = window.GLOSS || {};
PLAIN.en = {
  crisis: [
    'Around 1900 physics seemed almost complete. But there was a question it answered obviously wrongly: what colour and how brightly does a hot object glow? The formulas promised infinite energy; that is the "ultraviolet catastrophe". Quantum physics started here.',
    'Planck assumed that light gives off energy not smoothly, like water from a hose, but in portions, like coins. The size of one "coin" depends on colour: bigger for blue light, smaller for red. That number h is the Planck constant, and it is tiny, which is why we don\'t notice the portions in everyday life.',
    'Light can knock electrons out of a metal. With red light there are no electrons at all, however bright you make it. With blue light electrons fly out even when the light is dim. Einstein\'s explanation: each electron is knocked out by one particle of light, a photon. What matters is the energy of one photon (colour), not how many there are (brightness).',
    'Compton "fired" X-rays at electrons, and after the hit the rays changed wavelength, like a ball slowing down after a collision. That is how particles behave, not waves. It became the last convincing argument that light has particles: photons.',
    'How to solve it: convert the wavelength into photon energy (E ≈ 1240 / λ in nm, answer in eV). Compare it with the metal\'s work function, the "exit fee" for an electron. If the energy is enough, the rest goes into the electron\'s speed.',
    'The hotter a body, the "bluer" its glow: a poker first turns red, then yellow, then white. Wien\'s law tells you at which wavelength a body shines brightest. That is how astronomers learn a star\'s temperature from its colour.',
    'The main thing to remember: brightness is how many photons, colour is the energy of each one. A photon does not "save up" energy: an electron gets it from one photon at once or not at all.'
  ],
  duality: [
    'De Broglie asked a bold question: if light can be both a wave and a particle, maybe particles like the electron can be waves too? He proposed a formula: the larger the momentum (mass × speed), the shorter the particle\'s wave.',
    'A wave shows itself only when it passes through slits or obstacles about its own size. A ball\'s wavelength is billions of billions of times smaller than an atom, so a ball always flies like a ball. An electron\'s wave is atom-sized, and that is visible.',
    'Davisson and Germer aimed electrons at a nickel crystal. The electrons bounced off not randomly but in a pattern of bright and dark directions, the way waves do. This was direct confirmation of de Broglie\'s idea.',
    'Wave behaviour has been found not only for electrons but for whole molecules made of tens and thousands of atoms. The bigger the object, the shorter its wave and the harder the experiment, but no limit has been found so far.',
    'How to solve it: an electron accelerated by a voltage gains energy eU. From the energy we find the momentum, and from the momentum, using de Broglie\'s formula, the wavelength. At 100 V it is about 0.12 nm, the size of an atom.',
    'If the electron in an atom is a wave going round in a circle, a whole number of waves must fit on the circle, otherwise the wave cancels itself. So only some orbits and energies are allowed. This explains why atomic energies come in "steps".',
    'The electron is not smeared out like a cloud of matter: a detector always finds it whole, at one point. The wave only tells you where it is more likely to be found.'
  ],
  slits: [
    'We fire electrons at a wall with two narrow slits and look where they land on a screen behind it. If electrons were little balls, we would get two stripes opposite the slits. We get many stripes, like waves on water.',
    'Each electron leaves one dot on the screen, like a particle. But thousands of dots together build a striped pattern, like a wave. And the pattern appears even when the electrons fly strictly one at a time.',
    'Each path through a slit has its own "amplitude", a number that can be plus or minus. The two amplitudes add up: where they have the same sign, electrons arrive often (a bright stripe); where the signs differ, they cancel (a dark stripe).',
    'If you find out which slit the electron went through, the stripes disappear. Surprisingly, if that information is later reliably erased, the stripes can be "recovered" from the data. That is the quantum eraser.',
    'Bright stripes appear where the path from one slit is longer than the path from the other by a whole number of waves. Then the waves arrive "in step" and reinforce each other. The stripes are further apart if the wave is longer or the slits are closer.',
    'You can watch the path "halfway". Then the stripes don\'t vanish, they get fainter. The more you know about the path, the weaker the stripes: a fair trade of one for the other.',
    'The observer here doesn\'t have to be a person. It is enough that anything in the world (a device, an air molecule) "remembers" which slit the electron went through.'
  ],
  uncertainty: [
    'A wave with one exact wavelength stretches on forever: it has no location. To bunch a wave into a small lump you have to add many waves of different wavelengths. So the more precise the position, the less certain the momentum. This is not a flaw of instruments, it is how waves work.',
    'Look at the simulation: a narrow packet on the left needs a wide spread of momenta on the right, and vice versa. Squeeze one and the other spreads out.',
    'The formula says: the spread of position times the spread of momentum can\'t be less than ħ/2. The number ħ is tiny, so for everyday objects the limit is invisible, while for an electron it is huge.',
    'An electron in an atom is "squeezed" into a very small space. So its speed can\'t be small: it is necessarily spread over hundreds or thousands of kilometres per second. That is why the electron doesn\'t fall onto the nucleus.',
    'How to solve it: take the region size Δx and mass m, and compute the minimum velocity spread Δv = ħ / (2mΔx). For a ball you get an absurdly tiny number, for an electron in an atom a huge one.',
    'A similar rule links time and energy: if a state lives only briefly, its energy is slightly "blurred". That is why spectral lines of short-lived states are wider.',
    'The uncertainty principle is not about a device pushing the particle. Even a perfect device can\'t measure position and momentum exactly at the same time, because the particle simply doesn\'t have both exact values at once.'
  ],
  schrodinger: [
    'The Schrödinger equation is the "rule of motion" for a particle\'s wave, like Newton\'s laws for a ball. It tells how the wave function ψ changes in time if you know which forces act on the particle.',
    'You can\'t see ψ itself. You see probability: where the wave is "higher", the particle is found more often. The squared magnitude of ψ is the probability of finding the particle at that spot.',
    'Lock a particle in a "box" and only waves that fit entirely between the walls fit inside: half a wave, one wave, one and a half, and so on. So the energy comes only in certain steps.',
    'A particle in a box can\'t stand perfectly still: the lowest energy is above zero. Otherwise we would know both its position (inside the box) and its momentum (zero), which the uncertainty principle forbids.',
    'How to solve it: plug the particle\'s mass and the box width into Eₙ = n²h² / (8mL²). The narrower the box and the lighter the particle, the bigger the gap between energy steps.',
    'Any wave in a box can be built from "pure" standing waves, like a chord from notes. Each note changes at its own rate, so the chord "shimmers" over time.',
    'The wave function is not a cloud of matter or a visible wave. It is a tool for computing probabilities, and it is the probabilities that experiments check.'
  ],
  tunneling: [
    'Picture a ball rolling towards a hill without enough energy to climb it. It will definitely roll back. A quantum particle sometimes ends up on the other side of the hill even though it lacked the energy. That is tunnelling.',
    'The chance of getting through falls sharply if the barrier is wider or higher. Double the width and the probability drops not by half but by an enormous factor.',
    'Tunnelling is not a textbook curiosity. Thanks to it radioactive nuclei decay, the Sun shines, and flash drives and the scanning tunnelling microscope, which sees single atoms, work.',
    'How to solve it: first compute how fast the wave fades inside the barrier (κ), then the transmission probability T ≈ e^(−2κa). An electron still gets through a 1 nm barrier noticeably, but hardly at all through 3 nm.',
    'An alpha particle in a nucleus lacks the energy to climb over the barrier, but it tunnels. The more energy the particle has, the thinner the barrier is for it and the faster the nucleus decays.',
    'The particle doesn\'t "borrow energy" or punch through the wall. Its wave simply doesn\'t stop at the barrier but weakens inside it, and if the barrier is thin, a little of the wave remains beyond it.'
  ],
  measurement: [
    'A qubit is the simplest quantum system with two options, 0 and 1. Unlike a coin, it can be in a "mix" of both options at once: a superposition. The numbers α and β tell how much of each option is in the mix.',
    'When measured, a qubit always shows either 0 or 1. The probabilities are the squares of α and β. After the measurement the mix is gone, and measuring again gives the same answer.',
    'Schrödinger\'s cat is a thought example: if the cat\'s fate is tied to an atom in superposition, the cat should also be in a superposition of "alive and dead". Nobody sees that in real life, and why is still debated.',
    'Scientists have made small "cats": a single ion or molecule in two places at once. The bigger the object, the faster its surroundings destroy the superposition.',
    'How to solve it: from the angle find α and β and square them to get the probabilities. For example, 75% for 0 and 25% for 1 means that out of 1000 repeats you get 0 about 750 times.',
    'A qubit\'s state is conveniently drawn as a point on a ball. The north pole is 0, the south pole is 1, everything else is some superposition. Quantum operations simply rotate the ball.',
    'Collapse is not an explosion or magic; it is a rule for updating the description once we have learned the result. What "really" happens at that moment is explained differently by different interpretations.'
  ],
  spin: [
    'Stern and Gerlach sent silver atoms through an uneven magnet. If atoms were tiny compasses pointing anywhere, the screen would show a smeared spot. Instead there were exactly two spots: the atom\'s magnetic "direction" comes in only two kinds.',
    'The electron has its own built-in magnetic property, spin. It is not a spinning ball but a quantum property with only two answers when measured: "up" or "down".',
    'If the spin points up and we measure at an angle, the answer is random but with clear probabilities. The smaller the angle, the more likely we get "up" again.',
    'A strange fact: to bring an electron\'s spin back to exactly its starting state, you must turn it not one but two full turns. This was checked in an experiment with neutrons.',
    'How to solve it: the probability of "up" along the new axis is cos²(θ/2). At 60° that is 75%. If you insert a measurement along another axis between two identical measurements, the answer becomes random again.',
    'Spin measurements along different axes interfere with each other: you can\'t know the spin exactly along two axes at once. This is another form of the uncertainty principle.',
    'Spin is not a spinning ball. If an electron were spinning, its surface would move faster than light. Spin is a built-in property of the particle, like charge.'
  ],
  entanglement: [
    'Two particles can be linked so that separately they have no definite state, only a shared one. Measure one and you immediately know what the other will show, however far away it is.',
    'Einstein, Podolsky and Rosen concluded: if the answer is "decided in advance", the particles must carry hidden instructions that quantum mechanics simply doesn\'t know. For a long time this question seemed philosophical.',
    'Bell found a way to test it by experiment. If particles carry hidden instructions, the agreement between answers can\'t exceed a certain number. Quantum mechanics predicts more. So an experiment can settle the argument.',
    'Experiments showed the agreement exceeds Bell\'s limit. There are no hidden instructions in the simple sense. In 2015 the main "loopholes" were closed, and in 2022 these experiments won the Nobel Prize.',
    'How to solve it: compute the correlation E = cos 2(a − b) for four pairs of angles and combine them with the CHSH formula. Local theories give at most 2, quantum mechanics up to 2√2 ≈ 2.83.',
    'Entanglement is already used: for example, to create a secret key that can\'t be eavesdropped on unnoticed. Any eavesdropping spoils the correlations and shows up.',
    'You can\'t send a message faster than light using entanglement. Each side on its own sees just random answers; the agreement only shows up after the results are compared over an ordinary channel.'
  ],
  strings: [
    'Physics has two big theories: quantum theory (about the tiniest things) and Einstein\'s relativity (about gravity and space). Each works perfectly, but together they break. String theory is an attempt to unite them.',
    'Quantum gravity effects show up at unimaginably small distances. Look at the scale: the way from a person to an atom is shorter than from an atom to the Planck length.',
    'From three key constants of nature (ħ, G, c) you can build a "natural" length, the Planck length. It is about 10²⁰ times smaller than a proton. Today\'s colliders can\'t reach such scales.',
    'The main idea: all particles are tiny strings. Just as one guitar string plays different notes, one string vibrating in different ways looks like different particles.',
    'Gravity wasn\'t added by hand. Among the vibrations of a closed string, exactly what gravity needs appeared by itself: the graviton. This is the main argument of the theory\'s supporters.',
    'The theory works only in 10 dimensions. The extra 6 may be curled up so small that we don\'t notice them, like the thickness of a hose seen from far away.',
    'To get electrons and quarks, supersymmetry was added. The result was five different superstring theories, which seemed odd for a "unified" theory.',
    'In 1995 people realized that the five versions are five "viewpoints" on one theory. It was called M-theory, and it has 11 dimensions.',
    'String theory was the first to explain exactly where a black hole\'s entropy comes from: it counted its internal states. It also gave the idea of holography: physics inside a region can be written on its boundary.',
    'Honestly: there are no direct experiments confirming string theory yet. It is the most developed candidate for quantum gravity, not a proven fact.',
    'Summary: string theory tries to join quantum physics and gravity, proposes extra dimensions and has produced a lot of mathematics, but it still awaits an experimental test.'
  ],
  superstrings: [
    'The simple ("bosonic") string has two problems: an unstable tachyon particle and no particles of matter. Supersymmetry fixes both.',
    'Supersymmetry is the idea that every particle has a "partner" with a different spin. No partners have been found, so if they exist, they are very heavy.',
    'Ramond, Neveu and Schwarz added extra fields to the string, and the GSO projection "threw out" the unwanted states. What remained is a neat theory without a tachyon.',
    'Requiring the theory to be free of contradictions fixes the number of dimensions. For the superstring it comes out as 10. The slider in the simulation shows this clearly.',
    'The five superstring theories differ in the type of strings (open or closed) and their symmetries. You don\'t need to memorize the table; it is enough to see that there are exactly five options.',
    'The six extra dimensions are curled into special shapes, Calabi–Yau manifolds. The shape decides which particles we see. Even the number of particle generations can be linked to the shape.',
    'The five theories are linked by "translations", dualities. For example, a small circle in one theory is equivalent to a large circle in another. All five are parts of one M-theory.',
    'The key points of this step: no superpartners have been found, extra dimensions are not parallel worlds, and five theories are not five universes.',
    'Summary: supersymmetry, 10 dimensions, five theories and their unification in M-theory. This is the frontier of physics, where much is still unsolved.'
  ]
};

GLOSS.en = [
  { id: 'photon', re: 'photons?', t: 'Photon', d: 'A portion (particle) of light. The energy of one photon depends only on its colour: E = hν.' },
  { id: 'quantum', re: 'quant(?:um|a)(?!\\s+mechanic|\\s+physic|\\s+theor|\\s+field|\\s+gravit|\\s+comput|\\s+erase|\\s+crypt)', t: 'Quantum', d: 'The smallest indivisible portion of some quantity, for example the energy of light.' },
  { id: 'planck', re: 'Planck constant', t: 'Planck constant', d: 'h ≈ 6.63·10⁻³⁴ J·s. Links the energy of a portion to frequency. Because it is so small, quantum effects are invisible in daily life.' },
  { id: 'wavelength', re: 'wavelengths?', t: 'Wavelength', d: 'The distance between neighbouring crests of a wave. For light it sets the colour: red about 700 nm, blue about 450 nm.' },
  { id: 'frequency', re: 'frequenc(?:y|ies)', t: 'Frequency', d: 'How many oscillations happen per second, in hertz. The higher the frequency of light, the more energy each photon has.' },
  { id: 'spectrum', re: 'spectr(?:um|a)', t: 'Spectrum', d: 'Radiation split up by wavelength (colour): how much energy falls on each.' },
  { id: 'electron', re: 'electrons?(?!volt)', t: 'Electron', d: 'A light, negatively charged particle. Electrons form the outer part of atoms and carry electric current.' },
  { id: 'atom', re: 'atoms?(?!ic)', t: 'Atom', d: 'The smallest particle of an element: a small heavy nucleus with electrons around it. Size about 10⁻¹⁰ m.' },
  { id: 'nucleus', re: 'nucle(?:us|i)', t: 'Atomic nucleus', d: 'The centre of an atom, made of protons and neutrons. 10–100 thousand times smaller than the atom but holding almost all its mass.' },
  { id: 'workfn', re: 'work function', t: 'Work function', d: 'The minimum energy needed to pull an electron out of a metal. Each metal has its own, a few eV.' },
  { id: 'momentum', re: 'moment(?:um|a)', t: 'Momentum', d: 'Mass times velocity (p = mv): "how much motion" a body has. A photon has momentum even though it has no mass.' },
  { id: 'energy', re: 'energy', t: 'Energy', d: 'The ability to do work. In the microworld it is convenient to measure it in electronvolts.' },
  { id: 'interference', re: 'interferen(?:ce|es|ing)', t: 'Interference', d: 'Adding waves together: where crests coincide the wave grows; where a crest meets a trough it cancels. This gives stripes.' },
  { id: 'diffraction', re: 'diffraction', t: 'Diffraction', d: 'A wave bending around obstacles and spreading out after a narrow slit. A sign that you are dealing with a wave.' },
  { id: 'amplitude', re: 'amplitudes?', t: 'Amplitude', d: 'In quantum mechanics, a number whose squared magnitude gives a probability. Amplitudes add and can cancel each other.' },
  { id: 'probability', re: 'probabilit(?:y|ies)', t: 'Probability', d: 'The fraction of cases in which something happens if you repeat the experiment many times. 0.25 means roughly one in four.' },
  { id: 'wavefn', re: 'wave functions?', t: 'Wave function ψ', d: 'The mathematical description of a particle\'s state. |ψ|² at a point is the probability of finding the particle there.' },
  { id: 'superposition', re: 'superpositions?', t: 'Superposition', d: 'A state in which the system "contains" several options at once. A measurement gives one of them.' },
  { id: 'measurement', re: 'measurements?', t: 'Measurement', d: 'An interaction after which the result is recorded somewhere. It gives one of the possible answers and changes the state.' },
  { id: 'collapse', re: 'collapse', t: 'Collapse', d: 'The rule that after a measurement the state is replaced by the one matching the result obtained.' },
  { id: 'decoherence', re: 'decoherence', t: 'Decoherence', d: 'Loss of quantum behaviour through interaction with the environment. Explains why large objects are never seen in superposition.' },
  { id: 'qubit', re: 'qubits?', t: 'Qubit', d: 'A quantum bit: a system with two states, 0 and 1, that can be in a superposition of them.' },
  { id: 'spin', re: 'spins?(?!or)', t: 'Spin', d: 'A built-in quantum property of a particle, a bit like a tiny magnet. For an electron a measurement gives only two answers.' },
  { id: 'magfield', re: 'magnetic fields?', t: 'Magnetic field', d: 'A region where magnetic forces act. A non-uniform field pulls particles with different spins differently.' },
  { id: 'entanglement', re: 'entangle(?:ment|d)', t: 'Entanglement', d: 'A link between particles in which they have only a shared state. Their measurement results are correlated.' },
  { id: 'hidden', re: 'hidden (?:variables?|parameters?)', t: 'Hidden variables', d: 'Hypothetical "instructions" inside particles that fix measurement results in advance. Bell experiments ruled out their simple local form.' },
  { id: 'polarization', re: 'polari[sz]ation', t: 'Polarization', d: 'The direction in which a light wave oscillates. A polarizer lets through only light with a certain direction.' },
  { id: 'barrier', re: 'barriers?', t: 'Potential barrier', d: 'A region a classical particle lacks the energy to enter, like a hill for a rolling ball.' },
  { id: 'tunnel', re: 'tunnel(?:l?ing|s)?', t: 'Tunnelling', d: 'A particle passing through a barrier that it classically could not cross.' },
  { id: 'standing', re: 'standing waves?', t: 'Standing wave', d: 'A wave that doesn\'t travel but vibrates in place, like a guitar string between its fixed ends.' },
  { id: 'operator', re: 'operators?', t: 'Operator', d: 'A mathematical rule that turns one wave function into another. Every measurable quantity has its own operator.' },
  { id: 'complex', re: 'complex numbers?|complex', t: 'Complex number', d: 'A number with two parts, conveniently pictured as an arrow with a length and a direction.' },
  { id: 'relativity', re: 'relativity', t: 'Relativity', d: 'Einstein\'s theories of space, time and gravity. General relativity describes gravity as the curvature of spacetime.' },
  { id: 'graviton', re: 'gravitons?', t: 'Graviton', d: 'A hypothetical particle carrying gravity, as the photon carries light. Not yet detected.' },
  { id: 'dimension', re: 'dimensions', t: 'Dimension (of space)', d: 'An independent direction. We see three space dimensions plus time.' },
  { id: 'susy', re: 'supersymmetr(?:y|ic)', t: 'Supersymmetry', d: 'A hypothetical symmetry between particles of matter (fermions) and force carriers (bosons).' },
  { id: 'boson', re: 'bosons?(?!ic)', t: 'Boson', d: 'A particle with integer spin, such as the photon, gluons and the Higgs boson. Bosons can share the same state.' },
  { id: 'fermion', re: 'fermions?', t: 'Fermion', d: 'A particle with half-integer spin: electron, quarks, proton. Two identical fermions can\'t be in the same state.' },
  { id: 'tachyon', re: 'tachyons?', t: 'Tachyon', d: 'In string theory, a sign of instability: a state with "negative mass squared".' },
  { id: 'anomaly', re: 'anomal(?:y|ies)', t: 'Anomaly', d: 'A symmetry of a theory broken by quantum effects. A consistent theory must be anomaly-free.' },
  { id: 'duality', re: 'dualit(?:y|ies)', t: 'Duality', d: 'An exact match between two seemingly different theories: two descriptions of the same thing.' },
  { id: 'brane', re: 'branes?', t: 'Brane', d: 'A many-dimensional object in string theory on which open strings can end.' },
  { id: 'blackhole', re: 'black holes?', t: 'Black hole', d: 'A region whose gravity doesn\'t let even light escape. Its boundary is called the event horizon.' },
  { id: 'entropy', re: 'entropy', t: 'Entropy', d: 'A measure of disorder: the logarithm of the number of ways a system can be arranged inside.' }
];
