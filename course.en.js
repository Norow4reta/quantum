/* English translation of course.js. Same order of steps, questions and papers. */
window.TR = window.TR || {};
TR.en = {
courses: {
crisis: { title: 'Cracks in classical physics', sub: 'Planck, photoelectric effect, photons',
  steps: [
    { k: 'Right. Since you\'re here, let\'s agree on one thing: I explain clearly, and you think for yourself. Guessing is not a method.',
      h: `<p>By 1900 physics looked almost finished: Newton's mechanics, Maxwell's electrodynamics, thermodynamics. Only a couple of "clouds" remained. One of them was <b>black-body radiation</b>.</p>
      <p>Classical theory predicted that a hot body should radiate infinite energy at high frequencies. This was called the <b>ultraviolet catastrophe</b>: an oven would have to glow with deadly ultraviolet.</p>` },
    { k: 'Planck himself called his move "an act of desperation". As you can see, desperation sometimes works better than caution.',
      h: `<p>In 1900 Max Planck assumed that energy is emitted not continuously but in <b>portions</b>, or quanta:</p>
      <p class="f">E = h·ν, &nbsp; h ≈ 6.626·10⁻³⁴ J·s</p>
      <p>Here ν is the frequency and h is Planck's constant. High-frequency "portions" are too expensive, so hardly any are emitted, and the catastrophe disappears. Planck's formula matched experiment perfectly.</p>` },
    { k: 'Now the interesting part. Play with the frequency and the brightness. In particular, try making red light VERY bright.',
      h: `<p>In the <b>photoelectric effect</b>, light knocks electrons out of a metal. Classical physics expected brighter light to give faster electrons. Experiment showed something else: the electrons' speed depends only on the <b>frequency</b>, and below a threshold there are no electrons at all, however bright the light.</p>
      <p>In 1905 Einstein explained it: light itself is made of quanta, <b>photons</b>. One photon gives its energy to one electron:</p>
      <p class="f">E<sub>kin</sub> = hν − A</p>
      <p>where A is the work function (the energy needed to escape the metal).</p>` },
    { k: 'If a photon carries energy in portions, the obvious question is whether it carries momentum too. Compton checked. It does.',
      h: `<p>In 1923 Arthur Compton scattered X-rays off electrons. The wavelength of the scattered radiation increased exactly as if the photon hit the electron like a billiard ball and handed it part of its <b>momentum</b>:</p>
      <p class="f">p = h / λ</p>
      <p>The prologue's takeaway: light is a wave (interference) and at the same time a stream of particles (photoelectric effect, Compton). It only gets stranger from here. Ready?</p>` }
  ],
  quiz: [
    { q: 'What sets the maximum kinetic energy of photoelectrons?', a: ['Light intensity', 'Light frequency', 'Exposure time', 'Plate area'], why: 'E_kin = hν − A. Intensity changes the number of photons, not the energy of each one.' },
    { q: 'The light frequency is below the threshold. The brightness is increased 100 times. What happens?', a: ['Fast electrons fly out', 'Slow electrons fly out', 'No electrons fly out', 'They fly out after a delay'], why: 'Each photon is still too "weak". A hundred weak photons don\'t add up to one strong one.' },
    { q: 'What did Planck assume in 1900?', a: ['Light is a stream of particles', 'Energy is emitted in portions hν', 'The electron is a wave', 'The speed of light is constant'], why: 'Planck quantized the exchange of energy. Photons as particles came from Einstein in 1905.' },
    { q: 'The Compton effect showed that a photon has…', a: ['Rest mass', 'Electric charge', 'Momentum p = h/λ', 'Spin 1/2'], why: 'The wavelength shift follows from momentum conservation in a photon–electron collision.' }
  ],
  papers: [
    'Derives the black-body radiation law by assuming oscillator energies are multiples of hν. The birth of Planck\'s constant.',
    'The light-quantum hypothesis. Explains the photoelectric effect: an electron\'s energy depends on frequency, not brightness. This work earned the 1921 Nobel Prize.',
    'X-ray scattering off electrons with a wavelength shift. Direct proof that the photon carries momentum.'
  ] },
duality: { title: 'Wave or particle?', sub: 'De Broglie\'s hypothesis',
  steps: [
    { k: 'Light turned out to be a particle. De Broglie asked a cheeky question: what if particles are waves? Cheek, by the way, is sometimes useful in science.',
      h: `<p>In his 1924 thesis Louis de Broglie proposed that <b>any</b> particle with momentum p has a wave with wavelength</p>
      <p class="f">λ = h / p = h / (m·v)</p>
      <p>It's the same formula as for the photon in the Compton lesson, just read the other way round.</p>` },
    { k: 'Check it yourself. Compare an electron with a baseball. And with yourself, while you\'re at it. Spoiler: you won\'t diffract through a doorway.',
      h: `<p>Wave behaviour is visible only when λ is comparable to the size of obstacles, such as slits or the spacing between atoms. See what wavelengths different objects have.</p>` },
    { k: 'Davisson and Germer got their confirmation almost by accident, after a mishap with their vacuum apparatus. Science favours the prepared.',
      h: `<p>In 1927 Davisson and Germer aimed a beam of electrons at a nickel crystal and saw <b>diffraction peaks</b>, exactly as with X-ray waves. The wavelength matched de Broglie's formula.</p>
      <p>The spacing between atoms in a crystal (~0.2 nm) makes an ideal "grating" for electrons with energies of tens of electronvolts.</p>` },
    { k: 'Now picture a molecule of 60 carbon atoms. A football made of atoms. And it interferes. Yes, with itself.',
      h: `<p>Wave behaviour has been tested on ever larger objects:</p>
      <ul><li>1999: C₆₀ fullerene molecules (720 atomic mass units), by the Zeilinger and Arndt group;</li>
      <li>2019: molecules heavier than 25,000 amu (about 2,000 atoms).</li></ul>
      <p>The boundary between "quantum" and "classical" is not an object's size but how well it can be isolated from its surroundings. We'll come back to this in the lesson on measurement.</p>` }
  ],
  quiz: [
    { q: 'The de Broglie wavelength equals…', a: ['h·p', 'h / p', 'p / h', 'h·ν'], why: 'λ = h/p. The larger the momentum, the shorter the wave.' },
    { q: 'An electron\'s speed is doubled. What happens to λ?', a: ['It doubles', 'It stays the same', 'It halves', 'It drops fourfold'], why: 'λ = h/(mv): λ is inversely proportional to speed.' },
    { q: 'Why don\'t we see wave behaviour in a ball?', a: ['A ball has no wave', 'Its λ is tiny compared with any obstacle', 'The ball is too slow', 'Gravity damps the waves'], why: 'A ball\'s λ is around 10⁻³⁴ m, smaller than any conceivable obstacle.' },
    { q: 'What did Davisson and Germer see?', a: ['The photoelectric effect', 'Electron diffraction on a nickel crystal', 'A split atomic beam', 'Electron tunneling'], why: 'Electron diffraction peaks are direct confirmation of de Broglie\'s hypothesis.' }
  ],
  papers: [
    'De Broglie\'s thesis: every particle is assigned a wave with λ = h/p. Nobel Prize 1929.',
    'Experimental observation of electron diffraction on a single nickel crystal. Confirms the wave nature of matter.',
    'Interference of fullerene molecules on a grating. A quantum wave for an object of 60 atoms.',
    'Then-record interference of molecules heavier than 25,000 amu. Quantum mechanics holds for very "large" molecules too.'
  ] },
slits: { title: 'Double-slit experiment', sub: 'Interference one particle at a time',
  steps: [
    { k: 'This is the central experiment of all quantum mechanics. Understand it properly and the rest is technique.',
      h: `<p>Take a screen with two narrow slits and fire electrons at it. Behind the slits is a detector that records where each electron lands.</p>
      <p>If electrons were little balls, we'd get two stripes. If they were a wave, we'd get an <b>interference pattern</b> of many stripes, where the waves from the two slits reinforce or cancel each other.</p>` },
    { k: 'Send the electrons one by one. Each leaves a single dot. And yet… look what appears after a couple of hundred.',
      h: `<p>Each electron arrives as a <b>particle</b>: one dot on the screen. But the dots fall according to a <b>wave</b> law. That's what happened in Tonomura's 1989 experiment, where electrons flew strictly one at a time.</p>
      <p>Switch on a detector that tells which slit the electron went through, and compare.</p>` },
    { k: 'Not "the electron knows it\'s being watched". No mysticism. Information about the path simply destroys interference. Write that down.',
      h: `<p>Quantum mechanics describes an electron by an <b>amplitude</b> ψ, a complex number. The amplitudes from the two slits add, and the probability is the squared magnitude of the sum:</p>
      <p class="f">P = |ψ₁ + ψ₂|² = |ψ₁|² + |ψ₂|² + 2·Re(ψ₁*ψ₂)</p>
      <p>The last term is interference. If the path can be known (even in principle), the states "through slit 1" and "through slit 2" become distinguishable, and the interference term vanishes: P = |ψ₁|² + |ψ₂|².</p>` },
    { k: 'And yes, you can "erase" the which-path information after the particle has passed the slits. The quantum eraser. My favourite way to break a first-year\'s brain.',
      h: `<p>In <b>quantum eraser</b> experiments, the which-path information is first stored in the state of an entangled partner and then erased. If you sort the events by the result of the "erasure", interference comes back.</p>
      <p>In 2011 Steinberg's group used "weak measurements" to reconstruct the <b>average trajectories</b> of photons in a double-slit interferometer without destroying the interference pattern.</p>` }
  ],
  quiz: [
    { q: 'Electrons are sent strictly one at a time. What builds up on the screen over time?', a: ['Two stripes', 'Uniform illumination', 'An interference pattern', 'One bright dot'], why: 'Each electron interferes "with itself": the pattern builds up from single dots.' },
    { q: 'A detector that identifies the slit is added. What happens?', a: ['More stripes appear', 'Interference disappears', 'Electrons stop getting through', 'Nothing changes'], why: 'Which-path information makes the alternatives distinguishable, and the interference term vanishes.' },
    { q: 'The probability of landing at a point on the screen (no detector) is…', a: ['|ψ₁|² + |ψ₂|²', '|ψ₁ + ψ₂|²', 'ψ₁ + ψ₂', '|ψ₁|·|ψ₂|'], why: 'First the amplitudes add, then you take the squared magnitude.' },
    { q: 'The slit separation is increased. What happens to the stripes?', a: ['They get closer together', 'They spread further apart', 'They vanish', 'Nothing changes'], why: 'The fringe spacing is ≈ λL/d: larger d means denser stripes.' }
  ],
  papers: [
    'Electrons fly one at a time, and an interference pattern gradually builds up from single dots. The classic recording of "the most beautiful experiment".',
    'Proof that a single photon cannot be split at a beam splitter, yet still interferes in an interferometer. Duality with one particle.',
    'A delayed-choice quantum eraser: which-path information can be erased even after the photon is detected, and interference returns in the selected subsets.',
    'Weak measurements reconstruct the average trajectories of photons without destroying interference.'
  ] },
uncertainty: { title: 'The uncertainty principle', sub: 'Wave packets and Δx·Δp',
  steps: [
    { k: 'Now a popular misconception: "we just nudge the particle with the instrument". No. It\'s deeper and more beautiful than that.',
      h: `<p>If a particle is a wave, what does "the particle is here" mean? A perfect sine wave with a single wavelength (and so an exact momentum p = h/λ) stretches out forever. It is nowhere.</p>
      <p>To get a wave concentrated in a small region, a <b>wave packet</b>, you have to add many sine waves with <b>different</b> wavelengths. In other words, with different momenta.</p>` },
    { k: 'Squeeze the packet. Watch what happens on the right. That\'s not a bug, it\'s a theorem about the Fourier transform.',
      h: `<p>On the left is the wave function in space (the faint lines are the individual sine waves it is built from). On the right is the momentum distribution. The narrower one is, the wider the other.</p>` },
    { k: 'Heisenberg formulated it in 1927, and Kennard proved the exact inequality with ħ/2 the same year.',
      h: `<p class="f">Δx · Δp ≥ ħ / 2, &nbsp; ħ = h / 2π</p>
      <p>This is a property of the <b>state</b> itself, not of instrument precision. Even a perfect instrument cannot find an exact position and an exact momentum at once: they simply don't exist.</p>
      <p>Robertson generalized it: for any quantities A and B</p>
      <p class="f">ΔA · ΔB ≥ ½ |⟨[A, B]⟩|</p>
      <p>If the operators don't commute, they can't both be made definite at the same time.</p>` },
    { k: 'This, by the way, is why atoms don\'t collapse. An electron can\'t "fall" onto the nucleus: then Δx → 0, and the momentum, and with it the energy, would shoot up.',
      h: `<p>An estimate: an electron in an atom is confined to Δx ≈ 10⁻¹⁰ m. Then</p>
      <p class="f">Δv ≥ ħ / (2m·Δx) ≈ 5.8·10⁵ m/s</p>
      <p>That is the order of electron speeds in atoms. There is also a separate question of how <b>measuring</b> one quantity disturbs another. Ozawa refined it, and in 2012 the error–disturbance relation was tested experimentally with neutrons.</p>` }
  ],
  quiz: [
    { q: 'A wave packet is made narrower in space. What happens to the momentum distribution?', a: ['It narrows', 'It widens', 'It stays the same', 'It disappears'], why: 'A narrow packet needs many wavelengths added together, so the momentum spread grows.' },
    { q: 'The minimum value of Δx·Δp is…', a: ['0', 'h', 'ħ/2', '2ħ'], why: 'Kennard\'s relation: Δx·Δp ≥ ħ/2. Equality holds for a Gaussian packet.' },
    { q: 'The uncertainty principle is above all…', a: ['An imperfection of instruments', 'A fundamental property of wave states', 'A rounding error', 'A consequence of relativity'], why: 'A state simply has no exact x and p at the same time.' },
    { q: 'An electron is confined to 1 nm or to 0.1 nm. Where is the momentum spread larger?', a: ['In 1 nm', 'In 0.1 nm', 'The same', 'It depends on the charge'], why: 'Δp ≥ ħ/(2Δx): a smaller region means a larger spread.' }
  ],
  papers: [
    'The original paper on the uncertainty relation, including the "Heisenberg microscope" thought experiment.',
    'A rigorous proof of σₓσₚ ≥ ħ/2 for standard deviations.',
    'Generalization to any two observables via their commutator.',
    'A neutron experiment: the naive "error × disturbance ≥ ħ/2" relation is violated, while Ozawa\'s refined relation holds.'
  ] },
schrodinger: { title: 'The Schrödinger equation', sub: 'Wave function and energy levels',
  steps: [
    { k: 'If a particle is a wave, we need an equation for that wave. Schrödinger wrote it in 1926. It\'s our Newton\'s second law.',
      h: `<p class="f">iħ · ∂ψ/∂t = Ĥψ, &nbsp; Ĥ = −(ħ²/2m)·∂²/∂x² + V(x)</p>
      <p>ψ(x, t) is the <b>wave function</b>, and it is complex. Ĥ is the Hamiltonian: kinetic plus potential energy. The equation is deterministic: know ψ now and you know it at any moment.</p>` },
    { k: 'Schrödinger himself first thought ψ was a "smeared-out" electron. He was wrong. Born gave the right answer. It happens to geniuses too.',
      h: `<p>In 1926 Max Born proposed the <b>probabilistic interpretation</b>: |ψ(x)|² is the probability density of finding the particle at x.</p>
      <p class="f">∫ |ψ(x)|² dx = 1</p>
      <p>What evolves deterministically is the amplitude, not the result of a single measurement.</p>` },
    { k: 'Now a classic: the particle in a box. Pick a level. And switch on superposition: you\'ll see the particle start to "run around".',
      h: `<p>Trap a particle between impenetrable walls on a segment of length L. The solutions are standing waves, and the energy takes only discrete values:</p>
      <p class="f">ψₙ(x) = √(2/L)·sin(nπx/L), &nbsp; Eₙ = n²π²ħ² / (2mL²)</p>
      <p>Quantization appears by itself, from the boundary conditions, just like on a guitar string.</p>` },
    { k: 'Note that the lowest energy isn\'t zero. A particle in a box is never at rest. Recognize the uncertainty principle?',
      h: `<ul><li><b>Zero-point energy</b>: E₁ > 0. A particle at rest would have Δp = 0 with finite Δx, which is forbidden.</li>
      <li><b>Nodes</b>: ψₙ has n − 1 nodes inside the box, points where the particle can't be found.</li>
      <li><b>Stationary states</b> don't change |ψ|² over time. Motion appears only in a superposition of different levels, at frequency (E₂ − E₁)/ħ.</li></ul>` }
  ],
  quiz: [
    { q: 'According to Born, |ψ(x)|² is…', a: ['The particle\'s charge', 'The probability density of finding the particle at x', 'The wave\'s energy', 'The particle\'s speed'], why: 'Born\'s probabilistic interpretation.' },
    { q: 'How many times larger is the energy of level n = 3 than n = 1 (particle in a box)?', a: ['3 times', '6 times', '9 times', '27 times'], why: 'Eₙ ∝ n², 3² = 9.' },
    { q: 'How many nodes does ψ₃ have inside the box (not counting the walls)?', a: ['0', '1', '2', '3'], why: 'ψₙ has n − 1 nodes inside.' },
    { q: 'Can a particle in a box have zero energy?', a: ['Yes, in the ground state', 'No, the minimum E₁ > 0', 'Yes, if the box is large', 'Only at absolute zero'], why: 'Zero energy would contradict the uncertainty relation.' }
  ],
  papers: [
    'The first paper of the series: quantization as an eigenvalue problem. The hydrogen energy levels come out of the equation.',
    'A quantum treatment of scattering; a note introduces the idea that the squared magnitude of the wave function gives the probability. Nobel Prize 1954.'
  ] },
tunneling: { title: 'Quantum tunneling', sub: 'Through the wall',
  steps: [
    { k: 'A classical ball can\'t get over a wall if it lacks the energy. But an electron… sometimes just goes right through.',
      h: `<p>Let an electron with energy E hit a barrier of height V > E. Classically it must bounce back.</p>
      <p>But in the Schrödinger equation the wave function doesn't stop inside the barrier; it <b>decays exponentially</b>:</p>
      <p class="f">ψ ∝ e<sup>−κx</sup>, &nbsp; κ = √(2m(V − E)) / ħ</p>
      <p>If the barrier is thin, the "tail" reaches the other side, and the particle appears beyond it.</p>` },
    { k: 'Play with the barrier width. Feel the exponential. Half a nanometre, and the probability drops many times over.',
      h: `<p>For a rectangular barrier of width a, the transmission probability is approximately</p>
      <p class="f">T ≈ e<sup>−2κa</sup></p>
      <p>The widget uses the exact formula for a rectangular barrier.</p>` },
    { k: 'And this isn\'t exotic. You use tunneling every day: the flash memory in your phone writes bits exactly this way.',
      h: `<ul><li><b>Alpha decay</b> (Gamow, 1928): the alpha particle tunnels through the nucleus's Coulomb barrier. Hence the huge spread of half-lives.</li>
      <li><b>Scanning tunneling microscope</b> (Binnig and Rohrer, 1982): the current between tip and surface depends exponentially on the gap, so individual atoms become visible.</li>
      <li><b>Fusion in the Sun</b>: protons don't have enough energy to overcome their repulsion without tunneling.</li></ul>` }
  ],
  quiz: [
    { q: 'How does the wave function behave inside the barrier (E < V)?', a: ['Drops abruptly to zero', 'Oscillates', 'Decays exponentially', 'Grows'], why: 'ψ ∝ e^(−κx).' },
    { q: 'The barrier width is doubled. The transmission probability…', a: ['Halves', 'Drops exponentially', 'Stays the same', 'Increases'], why: 'T ≈ e^(−2κa): doubling a roughly squares T.' },
    { q: 'Which instrument is based on tunneling?', a: ['Optical microscope', 'Scanning tunneling microscope', 'Spectrometer', 'Thermometer'], why: 'In an STM the tunneling current is very sensitive to the gap.' },
    { q: 'What did Gamow explain with tunneling in 1928?', a: ['The photoelectric effect', 'Alpha decay', 'Superconductivity', 'The Compton effect'], why: 'The alpha particle "leaks" through the nucleus\'s Coulomb barrier.' }
  ],
  papers: [
    'A theory of alpha decay via tunneling. Explains the Geiger–Nuttall law linking alpha-particle energy to half-life.',
    'The first surface images taken with a scanning tunneling microscope. Nobel Prize 1986.'
  ] },
hydrogen: { title: 'The hydrogen atom', sub: 'Orbitals and quantum numbers' },
measurement: { title: 'Superposition and measurement', sub: 'Collapse, the cat, decoherence',
  steps: [
    { k: 'On to the most debated part of quantum mechanics. Not debated in its predictions; those are flawless. Debated in "what it all means".',
      h: `<p>Take the simplest system with two states, a <b>qubit</b>: |0⟩ and |1⟩. A general state is a <b>superposition</b>:</p>
      <p class="f">|ψ⟩ = α|0⟩ + β|1⟩, &nbsp; |α|² + |β|² = 1</p>
      <p>This isn't "either 0 or 1, we just don't know which". It's a new state that can interfere, like an electron that went through both slits.</p>` },
    { k: 'Measure it. Then again: same result. Then prepare a thousand identical copies. You can\'t fool statistics.',
      h: `<p>The <b>Born rule</b>: a measurement gives 0 with probability |α|² and 1 with probability |β|². After the measurement the state becomes whatever was obtained (<b>reduction</b>, or "collapse"). A repeated measurement gives the same result.</p>` },
    { k: 'Schrödinger\'s cat, by the way, was invented as a CRITICISM. Schrödinger wanted to show an absurdity, not start a meme. I feel bad for him.',
      h: `<p>In 1935 Schrödinger described a cat in a box whose life is tied to the decay of an atom. If the atom is in a superposition, must the cat be in a superposition of "alive + dead"? Where is the boundary?</p>
      <p>The modern answer is <b>decoherence</b>. A large object constantly interacts with its environment (air, photons, heat). Information about its state "leaks" out, and interference between macroscopically different states disappears in a vanishingly short time.</p>` },
    { k: 'In 1996 decoherence was seen in action: they made a "kitten" out of a field in a cavity and watched it lose its quantumness. A gorgeous piece of work.',
      h: `<ul><li>Monroe, Wineland and colleagues (1996) created a "cat" state of an ion: a superposition of two spatially separated wave packets.</li>
      <li>Brune, Haroche and colleagues (1996) watched decoherence destroy a superposition of cavity fields, faster the further apart the states were.</li></ul>
      <p>Decoherence explains why we don't see cats in superposition, but it doesn't fully settle why one particular result comes out. This is where <b>interpretations</b> begin: Copenhagen, many-worlds (Everett, 1957), Bohmian and others. Their predictions are the same.</p>` }
  ],
  quiz: [
    { q: 'The state is (|0⟩ + |1⟩)/√2. What is the probability of getting 0?', a: ['0%', '25%', '50%', '71%'], why: '|1/√2|² = 1/2.' },
    { q: 'You measured and got 1. You immediately measure again. The result?', a: ['50/50', '1 with 100% probability', '0 with 100% probability', 'Unpredictable'], why: 'After the measurement the state is |1⟩.' },
    { q: 'Decoherence is…', a: ['A particle decaying', 'Loss of interference through interaction with the environment', 'An instrument error', 'A drop in energy'], why: 'The environment "records" information about the state, and the phase relations are lost.' },
    { q: 'Can a single measurement reveal α and β of an unknown qubit?', a: ['Yes, always', 'No', 'Yes, if repeated quickly', 'Only for |0⟩'], why: 'One measurement gives one bit. Estimating α and β needs many identical copies.' }
  ],
  papers: [
    'A reflective review in which Schrödinger\'s cat appears, along with the term "entanglement" (Verschränkung).',
    'Quantum mechanics without collapse: the observer enters the superposition. The basis of the many-worlds interpretation.',
    'A beryllium ion in a superposition of two spatially separated wave packets. Wineland shared the 2012 Nobel Prize.',
    'Real-time observation of the decoherence of a field "kitten" in a cavity. Haroche shared the 2012 Nobel Prize.',
    'A major review: how the environment selects "classical" states and why the macroscopic world looks classical.'
  ] },
spin: { title: 'Spin', sub: 'The Stern–Gerlach experiment',
  steps: [
    { k: 'Spin is not a spinning ball. I\'ll say it up front so I don\'t have to un-teach you later. It\'s an intrinsic angular momentum with no classical counterpart.',
      h: `<p>In 1922 Stern and Gerlach passed a beam of silver atoms through a non-uniform magnetic field. If an atom's magnetic moment could point any way, the screen would show one continuous smear.</p>
      <p>They got <b>two</b> spots. The direction of the magnetic moment is quantized: only "up" or "down".</p>` },
    { k: 'Legend has it the trace showed up thanks to Stern\'s cheap cigars: sulphur from the smoke made the silver visible. As you can see, science sometimes smells of tobacco.',
      h: `<p>In 1925 Uhlenbeck and Goudsmit proposed that the electron has its own angular momentum, <b>spin</b>, of size ħ/2. In 1928 Dirac obtained spin naturally from a relativistic equation for the electron.</p>
      <p>Measuring a spin-½ along <b>any</b> axis gives only +ħ/2 or −ħ/2.</p>` },
    { k: 'Now a chain of magnets. Filter "up" along z, then measure along another axis, then along z again. If you think z was remembered… check.',
      h: `<p>If the spin is prepared "up" along z and we measure along an axis rotated by angle θ, then</p>
      <p class="f">P(up) = cos²(θ/2)</p>
      <p>Measuring along x erases the information about z. Afterwards z is random again, 50/50.</p>` },
    { k: 'One last oddity: rotate an electron by 360° and its wave function changes sign. To get back you need 720°. This was checked with neutrons.',
      h: `<p>Spinors are multiplied by −1 under a 2π rotation. The sign itself isn't observable, but in an interferometer it shows up as a phase shift. In 1975 this was seen in neutron interferometry.</p>
      <p>Spin underlies the Pauli principle, the periodic table, magnetism, MRI and most qubits.</p>` }
  ],
  quiz: [
    { q: 'How many spots did Stern and Gerlach see?', a: ['One blurred spot', 'Two', 'Three', 'A continuous band'], why: 'The projection of the moment takes two values.' },
    { q: 'The spin is prepared "up" along z. We measure along x. The result is "up" with probability…', a: ['0%', '50%', '100%', '71%'], why: 'θ = 90°: cos²(45°) = 1/2.' },
    { q: 'The probability of "up" along an axis at angle θ to the original:', a: ['cos θ', 'cos²θ', 'cos²(θ/2)', 'sin(θ/2)'], why: 'For spin-½ the angle in the formula is halved.' },
    { q: 'What happens to a spinor under a 360° rotation?', a: ['Nothing', 'It changes sign', 'The spin flips', 'It vanishes'], why: 'Returning to the initial state takes 720°.' }
  ],
  papers: [
    'A beam of silver atoms split in two in a non-uniform magnetic field. Direct observation of space quantization.',
    'The hypothesis of the electron\'s intrinsic angular momentum: spin.',
    'A relativistic equation for the electron. Spin and the magnetic moment appear automatically; the prediction of the positron later followed from it.',
    'A neutron interferometer showed that a 360° spin rotation changes the sign of the wave function.',
    'A popular history of the experiment, including that very cigar.'
  ] },
decoherence: { title: 'Interpretations', sub: 'Copenhagen, Everett, Bohm' },
entanglement: { title: 'Entanglement and Bell', sub: 'EPR, CHSH, experiments',
  steps: [
    { k: 'The finale of part one. Einstein called it "spooky action at a distance". He was wrong in his conclusions, but he asked the right question.',
      h: `<p>Two particles can be prepared in a joint state that can't be split into states of each one separately. For example, the <b>singlet</b>:</p>
      <p class="f">|ψ⟩ = (|↑↓⟩ − |↓↑⟩) / √2</p>
      <p>Each particle on its own is completely random. But if both are measured along the same axis, the results are <b>always opposite</b>, however far apart they fly.</p>` },
    { k: 'EPR reasoned: if the result can be predicted in advance, it must have been written into the particles. Hidden variables. Reasonable. And wrong.',
      h: `<p>Einstein, Podolsky and Rosen (1935) concluded that quantum mechanics is <b>incomplete</b>: there must be "hidden variables" that fix the results in advance.</p>
      <p>Bell (1964) turned philosophy into an experiment. Any <b>local</b> hidden-variable theory limits the correlations. For the CHSH scheme (1969):</p>
      <p class="f">S = E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′), &nbsp; |S| ≤ 2</p>
      <p>Quantum mechanics predicts up to 2√2 ≈ 2.83.</p>` },
    { k: 'Run the experiment yourself. Quantum mechanics against the best model with "pre-written" answers. Find the angles where they disagree.',
      h: `<p>Alice and Bob measure the polarization of entangled photons; each picks one of two analyzer angles. For a photon pair in the state (|HH⟩ + |VV⟩)/√2 the quantum correlation is E(a, b) = cos 2(a − b).</p>` },
    { k: 'The 2022 Nobel Prize: Aspect, Clauser, Zeilinger. And no, you can\'t send messages faster than light this way. Don\'t even think about it. …I mean it.',
      h: `<ul><li>1982: Aspect, Dalibard and Roger switched the analyzers while the photons were in flight.</li>
      <li>2015: three "loophole-free" experiments: Delft (electron spins 1.3 km apart), Vienna and NIST (photons).</li></ul>
      <p><b>No-signalling</b>: Alice's statistics don't depend on Bob's choice. The correlations only show up when you compare records over an ordinary communication channel. Entanglement is a resource for quantum cryptography, state teleportation and quantum computing.</p>` }
  ],
  quiz: [
    { q: 'Singlet, both particles measured along the same axis. The results are…', a: ['Always the same', 'Always opposite', 'Independent', 'The same 75% of the time'], why: 'The singlet\'s total spin is zero.' },
    { q: 'The CHSH limit for local hidden variables:', a: ['|S| ≤ 1', '|S| ≤ 2', '|S| ≤ 2√2', '|S| ≤ 4'], why: 'Quantum mechanics reaches 2√2 (the Tsirelson bound).' },
    { q: 'Can entanglement send a message faster than light?', a: ['Yes', 'No', 'Only over short distances', 'Only with photons'], why: 'Local statistics don\'t depend on the remote partner\'s choice.' },
    { q: 'Who received the 2022 Nobel Prize for experiments with entangled photons?', a: ['Bohr, Heisenberg, Pauli', 'Aspect, Clauser, Zeilinger', 'Einstein, Podolsky, Rosen', 'Wineland and Haroche'], why: 'Aspect, Clauser and Zeilinger, for experiments with entangled photons and the violation of Bell inequalities.' }
  ],
  papers: [
    'The famous EPR paradox: from the correlations of entangled particles, quantum mechanics is argued to be incomplete (assuming local realism).',
    'Bell\'s theorem: no local hidden-variable theory can reproduce all predictions of quantum mechanics.',
    'The CHSH inequality in a form suitable for a real experiment with photons.',
    'Violation of Bell\'s inequality with analyzers switched during the photons\' flight, largely closing the locality loophole.',
    'The first Bell test to close the locality and detection loopholes at the same time.',
    'The Vienna experiment with entangled photons, without significant loopholes.',
    'The NIST experiment: a strong statistical violation of local realism.'
  ] },
qcomp: { title: 'Quantum computing', sub: 'Qubits, gates, algorithms' }
},
lines: {
  hello: [
    'You again? …Fine. Sit down. Today we\'ll go through it properly.',
    'Just so you know, I\'m not explaining this for your sake. I simply can\'t stand quantum mechanics being retold wrong.',
    'Christina? Call me that once more and you\'ll derive the Schrödinger equation yourself. No hints.',
    'Scientific method: hypothesis, experiment, verification. Not "I have a feeling". Let\'s begin.'
  ],
  right: [
    'Correct. Not that I doubted you… well, a little.',
    'Right. That\'s not a compliment, it\'s a statement of fact.',
    'Hm. Not bad. For an amateur.',
    'Yes. See, when you think instead of guessing, it works.'
  ],
  wrong: [
    'No. This is science, not a lottery.',
    'Missed. Don\'t be upset… I mean, I don\'t care, but don\'t be upset.',
    'Wrong. I explained this. Read it again.',
    'Mistake. Even Schrödinger\'s cat would have done better. In half of the worlds.'
  ],
  pass: 'Passed. Good. The next block is open, and don\'t think it gets easier.',
  fail: 'Not passed. That\'s fine: go over the material, I\'ll wait. Not that I have nothing better to do.',
  skipPass: 'Oh. You really do know this. Fine, I\'ll let you skip. But if you start floundering later, you\'re coming back to do it properly.',
  skipFail: 'No, you can\'t skip this. Knowledge doesn\'t come out of thin air. Go through the blocks in order.',
  soon: 'I\'m still preparing this block. A good lecture takes time, unlike some people.',
  locked: 'Locked. Finish the earlier blocks first. Or prove with a test that you already know it all.',
  done: 'Part one is complete. El Psy… no, that\'s not my line. Just excellent work. Really.'
}
};
