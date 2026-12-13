/* English translation of deep.ru.js (same order of steps, questions and papers). */
applyDeepTr(TR.en.courses, {
crisis: {
  cps: {
    1: { q: 'The energy of one quantum of light with frequency 5·10¹⁴ Hz is about…', a: ['3.3·10⁻¹⁹ J', '3.3·10⁻³⁴ J', '5·10¹⁴ J', '6.6·10⁻³⁴ J'], why: 'E = hν = 6.626·10⁻³⁴ · 5·10¹⁴ ≈ 3.3·10⁻¹⁹ J ≈ 2.07 eV. A tiny portion, which is why we never notice quanta in everyday life.' },
    3: { q: 'Why can’t the Compton effect be explained by a classical wave?', a: ['A classical wave scatters off a free electron without changing its wavelength', 'A classical wave does not scatter at all', 'X-rays are not electromagnetic waves', 'Electrons do not interact with light'], why: 'In classical (Thomson) scattering the wavelength stays the same. An angle-dependent shift appears only if the quantum carries momentum.' }
  },
  task: { 2: 'Pick zinc and tune the frequency so that electrons only just start to escape (E<sub>kin</sub> below 0.2 eV).' },
  steps: [
    { k: 'Now let’s calculate. Yes, by hand. Physics without numbers is literature.',
      h: `<p><b>Problem.</b> Green light with λ = 530 nm falls on sodium (A ≈ 2.3 eV). Will electrons escape, and with what energy?</p>
      <p>A handy formula: photon energy in electronvolts is about 1240 divided by the wavelength in nanometres:</p>
      <p class="f">E ≈ 1240 / 530 ≈ 2.34 eV &nbsp;⇒&nbsp; E<sub>kin</sub> = 2.34 − 2.3 ≈ 0.04 eV</p>
      <p>They escape, but barely. Red light (700 nm, 1.77 eV) will not knock out a single electron.</p>
      <p>Electron energy is measured with a <b>stopping voltage</b>: put a negative potential on the anode and find the U at which the current disappears: eU = E<sub>kin, max</sub>. In 1916 Millikan plotted U against frequency and got a straight line with slope h/e, exactly as Einstein said. Although, by the way, he had wanted to disprove him.</p>`,
      cp: { q: 'The work function is 3 eV and the photon energy is 4 eV. What stopping voltage halts the fastest electrons?', a: ['1 V', '4 V', '3 V', '7 V'], why: 'E<sub>kin</sub> = 4 − 3 = 1 eV, so a potential of 1 V is needed.' } },
    { k: 'Back to the black body. You are a black body too, by the way. You glow in the infrared.',
      h: `<p>Any hot body emits a continuous spectrum. Its peak shifts with temperature, which is <b>Wien’s displacement law</b>:</p>
      <p class="f">λ<sub>max</sub> · T ≈ 2.9·10⁻³ m·K</p>
      <ul><li>The Sun, ~5800 K: peak near 500 nm, visible light.</li>
      <li>A person, ~310 K: about 9.4 μm, infrared that thermal cameras see.</li>
      <li>The cosmic microwave background, 2.7 K: about 1 mm, microwaves.</li></ul>
      <p>The classical Rayleigh–Jeans formula gave energy growing as ν² without limit. The quantum hν "cuts off" high frequencies: emitting a portion hν takes energy of order kT, and when hν ≫ kT such portions almost never appear.</p>`,
      cp: { q: 'A star is cooler than the Sun. Where does the peak of its spectrum move?', a: ['Towards red and infrared', 'Into the ultraviolet', 'Nowhere', 'The peak disappears'], why: 'λ<sub>max</sub> ∝ 1/T: the colder, the longer the wave. That is why cool stars are red.' } },
    { k: 'And now the mistakes I hear every semester. Every. Single. Semester.',
      h: `<ul><li><b>"Bright light means energetic photons."</b> No: brightness is the <i>number</i> of photons. The energy of one photon is set by frequency alone.</li>
      <li><b>"hν is the energy of the beam."</b> No, of one photon. Beam energy = number of photons × hν.</li>
      <li><b>"The work function is a property of light."</b> No, of the metal: small for caesium, large for platinum.</li>
      <li><b>"A photon is a tiny ball."</b> Also no: a photon interferes. "Particle" is about how it gives up energy, in portions.</li></ul>`,
      cp: { q: 'Two green lasers, 1 mW and 1 W. Which has more energy per photon?', a: ['The same', 'The 1 W one', 'The 1 mW one', 'It depends on the distance to the laser'], why: 'Same colour means same frequency and the same hν. The powerful laser just emits a thousand times more photons.' } }
  ],
  quiz: [
    { q: 'The energy of a photon with wavelength 620 nm is about…', a: ['2 eV', '0.5 eV', '6.2 eV', '20 eV'], why: 'E[eV] ≈ 1240/λ[nm] = 1240/620 = 2 eV.' },
    { q: 'The wavelength is halved. The photon energy…', a: ['Doubles', 'Halves', 'Stays the same', 'Quadruples'], why: 'E = hc/λ.' },
    { q: 'A body is heated. The peak of its spectrum…', a: ['Moves to shorter wavelengths', 'Moves to longer wavelengths', 'Stays put', 'Disappears'], why: 'Wien’s law: λ<sub>max</sub>·T = const.' },
    { q: 'What did Millikan measure in 1916?', a: ['Stopping voltage versus frequency, and the value of h', 'The photon’s charge', 'The photon’s mass', 'The speed of light'], why: 'The slope of U(ν) equals h/e, confirming Einstein’s equation.' }
  ],
  cheat: [
    ['Energy quantum', 'E = hν = hc/λ, h ≈ 6.626·10⁻³⁴ J·s'],
    ['Quick formula', 'E[eV] ≈ 1240 / λ[nm]'],
    ['Photoelectric effect', 'E<sub>kin</sub> = hν − A; threshold ν₀ = A/h'],
    ['Stopping voltage', 'eU = E<sub>kin, max</sub>; slope of U(ν) = h/e'],
    ['Photon momentum', 'p = h/λ = E/c'],
    ['Compton', 'Δλ = (h/m<sub>e</sub>c)(1 − cos θ), h/m<sub>e</sub>c ≈ 2.43 pm'],
    ['Wien’s law', 'λ<sub>max</sub>·T ≈ 2.9·10⁻³ m·K']
  ],
  pd: [
    { q: 'How can one derive a black-body spectrum that matches measurements at all frequencies?', m: 'Planck modelled the cavity walls as a set of oscillators and counted their entropy à la Boltzmann, assuming energy comes in finite portions ε = hν.', r: 'A formula that turns into Rayleigh–Jeans at low frequencies and into Wien’s law at high ones, and describes experiment exactly. From the fit Planck obtained h and Boltzmann’s constant k.', w: 'The constant of action h appeared for the first time. Planck himself saw quantization as a formal trick, but quantum theory started here.' },
    { q: 'Why does radiation in the Wien regime behave statistically like a gas of particles, and what does that mean for light–matter interaction?', m: 'Einstein compared how radiation entropy depends on volume with the entropy of an ideal gas and concluded that light behaves like a set of independent quanta hν. He then applied the hypothesis to the photoelectric effect, fluorescence and gas ionization.', r: 'He predicted a linear dependence of the maximum photoelectron energy on frequency with slope h, and a threshold. Ten years later Millikan confirmed it.', w: 'Light acquired a "grainy" nature. The first step towards wave–particle duality and the concept of the photon.' },
    { q: 'Why do X-rays scattered off light elements come out with a longer wavelength?', m: 'Compton treated the collision of one quantum with one free electron using conservation of energy and momentum with relativistic kinematics, and compared it with measured scattering spectra from graphite.', r: 'The shift Δλ = (h/mc)(1 − cos θ) depends only on angle and matched experiment.', w: 'The most direct proof at the time that a light quantum carries momentum. Nobel Prize 1927.' }
  ]
},
duality: {
  cps: {
    0: { q: 'An electron and a proton move at the same speed. Whose de Broglie wavelength is longer?', a: ['The electron’s', 'The proton’s', 'They are equal', 'It depends on the charge'], why: 'λ = h/(mv). The electron is 1836 times lighter than the proton, so its wave is 1836 times longer.' },
    3: { q: 'What mainly prevents us from seeing interference of large molecules?', a: ['Interaction with the environment and a very small λ', 'Large molecules have no wave function', 'Gravity forbids interference', 'Large objects cannot be in superposition by definition'], why: 'The heavier the object, the shorter its wave and the more it "talks" to its surroundings (emits heat, collides with gas). There is no ban, only a technical difficulty.' }
  },
  task: { 1: 'Pick the electron and choose a speed at which its wavelength is comparable to the size of an atom (between 0.5·10⁻¹⁰ and 2·10⁻¹⁰ m).' },
  steps: [
    { k: 'Let’s compute the wavelength of an electron in an ordinary electron device. You will need this more often than you think.',
      h: `<p><b>Problem.</b> An electron is accelerated through U = 100 V. What is its wavelength?</p>
      <p>Kinetic energy E = eU, momentum p = √(2mE), so</p>
      <p class="f">λ = h / √(2m·eU) ≈ 1.226 / √U [nm] = 1.226 / 10 ≈ 0.12 nm</p>
      <p>That is exactly the spacing between atoms in a crystal. So slow electrons diffract off surfaces (the LEED method), and in electron microscopes at tens or hundreds of kilovolts λ reaches picometres, hence atomic resolution.</p>`,
      cp: { q: 'An electron is accelerated through 400 V instead of 100 V. Its wavelength…', a: ['Halves', 'Drops fourfold', 'Doubles', 'Stays the same'], why: 'λ ∝ 1/√U: the voltage went up 4 times, the wavelength went down √4 = 2 times.' } },
    { k: 'Here is a beautiful consequence. Remember Bohr’s orbits that were "just postulated"? De Broglie explained them.',
      h: `<p>If the electron is a wave, then on a stable orbit the wave must close on itself without a phase break. So a whole number of wavelengths fits on the circumference:</p>
      <p class="f">2πr = nλ = n·h/p &nbsp;⇒&nbsp; L = p·r = n·ħ</p>
      <p>That is Bohr’s quantization rule, now as a consequence of the wave nature.</p>
      <p>One more subtlety: the speed of the wave "crests" (phase velocity) of de Broglie waves exceeds the speed of light, but this does not break relativity. The particle is carried by the <b>group velocity</b> of the wave packet, and that equals the ordinary particle speed.</p>`,
      cp: { q: 'De Broglie’s condition for a Bohr orbit: the circumference holds…', a: ['A whole number of wavelengths', 'Half a wavelength', 'Always exactly one wavelength', 'Any number of waves'], why: 'Only a whole number of waves gives a standing wave without a "seam".' } },
    { k: 'Mistakes. Pay attention, these are common.',
      h: `<ul><li><b>"The electron is a smeared cloud of matter."</b> No. A detector always finds a whole electron. The wave describes a probability amplitude (more on that in the Schrödinger lesson).</li>
      <li><b>"λ depends on the size of the particle."</b> No, on its momentum. A small but fast electron has a shorter wave than a slow one.</li>
      <li><b>"It is the wavelength of light the particle emits."</b> No, it is the wave of the particle itself.</li>
      <li><b>"p = mv always works."</b> Near light speed you need the relativistic momentum p = γmv.</li></ul>`,
      cp: { q: 'What does the de Broglie wavelength depend on?', a: ['The particle’s momentum', 'Its size', 'Its charge', 'The particle’s colour'], why: 'λ = h/p: momentum only.' } }
  ],
  quiz: [
    { q: 'An electron is accelerated through 100 V. Its λ is about…', a: ['0.12 nm', '12 nm', '0.12 mm', '1.2 m'], why: 'λ ≈ 1.226/√100 nm ≈ 0.12 nm.' },
    { q: 'Why does an electron microscope resolve finer details than an optical one?', a: ['The electron wavelength is much shorter than that of light', 'Electrons are brighter', 'Electrons are charged', 'Electrons have no mass'], why: 'Resolution is limited by wavelength.' },
    { q: 'Object A is 1000 times heavier than B, speeds are equal. λ_A / λ_B = ?', a: ['1/1000', '1000', '1', '√1000'], why: 'λ ∝ 1/m at equal speed.' },
    { q: 'Bohr’s rule L = nħ follows from the orbit holding…', a: ['A whole number of de Broglie wavelengths', 'A whole number of electrons', 'Half a wave', 'The number π'], why: '2πr = nλ.' }
  ],
  cheat: [
    ['De Broglie wavelength', 'λ = h/p = h/(mv)'],
    ['Accelerated electron', 'λ ≈ 1.226/√U[V] nm'],
    ['When waves show', 'when λ is comparable to the slit size or grating period'],
    ['Bohr orbit', '2πr = nλ ⇒ L = nħ'],
    ['Fast particles', 'p = γmv'],
    ['Records', 'C₆₀ (1999), molecules above 25,000 u (2019)']
  ],
  pd: [
    { q: 'If light is both wave and particle, isn’t the same true of the electron?', m: 'De Broglie relied on special relativity: he required the particle’s "internal frequency" to agree with the frequency of an associated wave in every reference frame. The result was a phase wave whose group velocity equals the particle’s velocity.', r: 'The relation p = h/λ for any particle and an explanation of Bohr’s orbits as standing waves. He suggested looking for electron diffraction.', w: 'The idea of matter waves was the direct forerunner of the Schrödinger equation.' },
    { q: 'Are there wave effects when electrons scatter off a metal?', m: 'A beam of slow electrons (tens of eV) was aimed at a nickel single crystal and the scattered intensity measured against angle and energy. The single crystal appeared after the sample accidentally oxidized and was annealed.', r: 'At about 54 eV a sharp peak appeared at roughly 50°, just like diffraction of a wave of length h/p on the crystal lattice.', w: 'Direct confirmation of de Broglie waves. Davisson shared the 1937 Nobel Prize with G. P. Thomson.' },
    { q: 'Does a complex hot molecule of 60 atoms show wave properties?', m: 'A beam of C₆₀ molecules from an oven (about 900 K) passed through a silicon nitride grating with a 100 nm period, and the distribution behind it was recorded by laser-ionizing the molecules.', r: 'Diffraction peaks corresponding to λ ≈ 2.5 pm were seen, in agreement with de Broglie.', w: 'Even an object with internal degrees of freedom and thermal radiation behaves as a quantum wave. The start of a series of experiments with ever heavier bodies.' },
    { q: 'Where is the mass limit of quantum behaviour?', m: 'A long Talbot–Lau interferometer (about 2 m) and specially synthesized molecules above 25,000 u made of hundreds to thousands of atoms.', r: 'Interference with contrast consistent with quantum theory. Each molecule was "spread out" over distances many times its own size.', w: 'A record in "macroscopicity" for matter waves and new limits on spontaneous wave-function collapse models.' }
  ]
},
slits: {
  cps: {
    0: { q: 'If electrons were just little balls, the screen would show…', a: ['Two stripes opposite the slits', 'Many alternating fringes', 'Nothing', 'One dot in the centre'], why: 'Balls fly straight through one slit or the other, giving two "shadows" of the slits.' },
    2: { q: 'The which-path detector is broken and records nothing: no information goes anywhere. What is on the screen?', a: ['Interference', 'Two stripes', 'Nothing', 'One wide stripe'], why: 'What matters is not the presence of a device but whether information about the path stays somewhere.' }
  },
  task: { 1: 'Switch on the detector at the slits and collect at least 300 electrons. Compare the histogram with the red curve.' },
  steps: [
    { k: 'Let’s work out where the fringes go. It is just like water waves, only this is a probability wave.',
      h: `<p>Maxima appear where the path difference from the two slits is a whole number of wavelengths:</p>
      <p class="f">d · sin θ = m·λ, &nbsp; m = 0, ±1, ±2…</p>
      <p>On a screen at distance L, for small angles, the fringes repeat with period</p>
      <p class="f">Δx ≈ λL / d</p>
      <p><b>Problem.</b> Red laser λ = 650 nm, d = 0.25 mm, L = 2 m: Δx = 650·10⁻⁹ · 2 / 0.25·10⁻³ ≈ 5.2 mm, visible by eye. For electrons with λ = 50 pm and d = 1 μm at L = 1 m: Δx = 50 μm, which needs a detector with good resolution.</p>`,
      cp: { q: 'λ = 600 nm, d = 0.3 mm, L = 1 m. Fringe spacing?', a: ['2 mm', '0.2 mm', '20 mm', '0.5 mm'], why: 'Δx = 600·10⁻⁹ · 1 / 0.3·10⁻³ = 2·10⁻³ m.' } },
    { k: 'Interference is not all-or-nothing. You can know the path partly, and then the fringes partly fade.',
      h: `<p>If the which-path detector sometimes errs, the fringes do not vanish completely but lose <b>contrast</b> (visibility) V. The better the path distinguishability D, the smaller V:</p>
      <p class="f">D² + V² ≤ 1</p>
      <p>This is the quantitative form of Bohr’s <b>complementarity</b>: wave and particle behaviour are two sides that cannot both be fully shown at once.</p>
      <p>All of this works for single photons, neutrons, atoms and molecules. Atom interferometers today measure gravity and Earth’s rotation more precisely than many classical instruments.</p>`,
      cp: { q: 'The detector gets the path right only "halfway". The interference…', a: ['Becomes less contrasted', 'Is fully preserved', 'Disappears completely', 'Becomes brighter'], why: 'Partial information means partial loss of contrast.' } },
    { k: 'Mistakes. Especially the first one. Pop-science authors love it.',
      h: `<ul><li><b>"The observer is a person."</b> No. Any physical interaction that leaves information about the path somewhere (a photon, a gas atom) acts as an "observation".</li>
      <li><b>"The electron splits into two halves."</b> No: a detector at the slits always finds it whole in one slit.</li>
      <li><b>"A single dot shows interference."</b> No, interference is visible only in the statistics of many events.</li>
      <li><b>"The quantum eraser changes the past."</b> No. Interference appears only after sorting events by the partner’s data, and the overall pattern does not change.</li></ul>`,
      cp: { q: 'The quantum eraser lets you…', a: ['Select subsets in which interference is visible', 'Change the past', 'Send a signal to the past', 'See interference over the whole screen without any sorting'], why: 'Without joint processing of the two photons’ data no interference is visible.' } }
  ],
  quiz: [
    { q: 'Fringe period at small angles:', a: ['Δx = λL/d', 'Δx = dL/λ', 'Δx = λd/L', 'Δx = L/(λd)'], why: 'Larger λ and L and smaller d give wider fringes.' },
    { q: 'The wavelength is increased. The fringes…', a: ['Get wider', 'Move closer', 'Disappear', 'Do not change'], why: 'Δx ∝ λ.' },
    { q: 'The which-path detector works partially. The fringe contrast…', a: ['Decreases, but not to zero', 'Becomes maximal', 'Always drops to zero', 'Does not change'], why: 'D² + V² ≤ 1.' },
    { q: 'Who counts as an "observer" in quantum mechanics?', a: ['Any interaction that leaves information about the path', 'Only a human', 'Only a video camera', 'Only the experimenter’s consciousness'], why: 'Information matters, not the presence of people.' }
  ],
  cheat: [
    ['No which-path information', 'P = |ψ₁ + ψ₂|²'],
    ['With which-path information', 'P = |ψ₁|² + |ψ₂|²'],
    ['Maxima', 'd·sin θ = mλ'],
    ['Fringe period', 'Δx ≈ λL/d'],
    ['Complementarity', 'D² + V² ≤ 1: know the path, lose the contrast'],
    ['Quantum eraser', 'interference returns only in selected subsets']
  ],
  pd: [
    { q: 'How does the pattern build up if electrons go strictly one at a time?', m: 'An electron microscope with an electron biprism (a thin charged wire instead of two slits) and a single-electron detector. The flux was so weak that there was almost never more than one electron in the apparatus.', r: 'At first dots appeared at random, and as thousands of events accumulated, fringes emerged.', w: 'Interference is a property of a single particle. The experiment is often called the most beautiful in physics.' },
    { q: 'Does a single photon behave both as an indivisible particle and as a wave?', m: 'A single-photon source based on a cascade emission in calcium atoms: the first photon "announced" the second. The second went to a beam splitter with detectors at both outputs, and then into a Mach–Zehnder interferometer.', r: 'Almost no coincidences at the two outputs (impossible for a classical wave), yet in the interferometer the same photons give high-contrast interference.', w: 'A clean demonstration of duality for one photon and one of the first reliable single-photon sources.' },
    { q: 'Can one decide whether to "erase" path information after the photon has already been detected?', m: 'A pair of entangled photons is born in a nonlinear crystal. The signal photon flies to the screen, the idler goes through beam splitters where the path is either revealed or erased. The choice happens after the signal photon is detected.', r: 'Subsets with an erased path show fringes (and anti-fringes); where the path is known, there are none. The total pattern on the screen shows no interference.', w: 'No influence on the past: interference appears only when the data of both photons are processed together.' },
    { q: 'Can we say anything about photon trajectories without destroying interference?', m: 'A weak measurement of momentum direction (through a small polarization rotation) at various distances from the slits, followed by a strong position measurement, averaged over many photons.', r: 'Non-crossing "average trajectories" were reconstructed, resembling those of Bohmian mechanics.', w: 'An example of how weak measurements give access to new quantities. Widely discussed in debates on interpretations.' }
  ]
},
uncertainty: {
  cps: {
    0: { q: 'Why does a perfect sine wave correspond to an exact momentum but an unknown position?', a: ['It is the same everywhere in space', 'It decays quickly', 'It has no wavelength', 'It describes a particle at rest'], why: 'One wavelength means one momentum, but |ψ|² is the same everywhere, so the particle can be anywhere.' },
    2: { q: 'The position and momentum operators do not commute: [x, p] = iħ. What follows?', a: ['x and p cannot both be made definite at once', 'x and p are always equal', 'Momentum is always zero', 'Nothing special'], why: 'By Robertson, Δx·Δp ≥ ½|iħ| = ħ/2.' }
  },
  task: { 1: 'Squeeze the packet until Δx is below 0.30. Look at what happened to the distribution on the right.' },
  steps: [
    { k: 'Let’s compare a ball and an electron. After this you will stop wondering why we do not notice uncertainty in daily life.',
      h: `<p>From Δx·Δp ≥ ħ/2 we get the minimum velocity spread Δv ≥ ħ/(2mΔx).</p>
      <ul><li><b>A ball</b> of 0.1 kg with position known to 1 μm: Δv ≥ 1.05·10⁻³⁴ / (2·0.1·10⁻⁶) ≈ 5·10⁻²⁸ m/s. Negligible.</li>
      <li><b>An electron</b> in a 1 nm region: Δv ≥ 1.05·10⁻³⁴ / (2·9.1·10⁻³¹·10⁻⁹) ≈ 5.8·10⁴ m/s. Huge.</li></ul>
      <p>Mass sits in the denominator, which is why quantum effects are so visible for light particles and invisible for heavy bodies.</p>`,
      cp: { q: 'A dust grain of 1 μg (10⁻⁹ kg), Δx = 1 μm. The minimum Δv is about…', a: ['5·10⁻²⁰ m/s', '5 m/s', '5·10⁻⁵ m/s', '5·10⁵ m/s'], why: '1.05·10⁻³⁴ / (2·10⁻⁹·10⁻⁶) ≈ 5·10⁻²⁰ m/s.' } },
    { k: 'There is also an energy–time relation. Careful: it works differently from the one for x and p.',
      h: `<p class="f">ΔE · Δt ≳ ħ / 2</p>
      <p>In quantum mechanics time is not an operator but a parameter. So Δt here means the characteristic time over which the system changes, for example the <b>lifetime</b> of an excited state. A short-lived state has a blurred energy, so its spectral line is wider (the natural line width).</p>
      <p>Example: an atom stays excited for τ ≈ 10 ns, so ΔE ≈ ħ/(2τ) ≈ 3·10⁻⁸ eV. Unstable elementary particles living 10⁻²⁴ s have widths of hundreds of MeV, and that is how their lifetime is measured.</p>
      <p>Another consequence of uncertainty is <b>zero-point motion</b>: even at absolute zero an oscillator has energy ħω/2. That is why helium does not freeze at normal pressure.</p>`,
      cp: { q: 'A short-lived excited state gives a spectral line that is…', a: ['Wider', 'Narrower', 'Equally wide', 'Of zero width'], why: 'ΔE ~ ħ/τ: smaller τ means larger ΔE.' } },
    { k: 'Mistakes. There are lots here, because people love retelling the uncertainty principle as "everything is relative".',
      h: `<ul><li><b>"It is the instrument’s error."</b> No, it is a property of the state. A perfect instrument will not help.</li>
      <li><b>"Position cannot be measured exactly."</b> It can! But afterwards the momentum spread becomes huge.</li>
      <li><b>"ΔE·Δt is just as strict an inequality."</b> Not quite: time is not an operator, and the meaning of Δt must be specified in each problem.</li>
      <li><b>"Uncertainty is about one particle in one experiment."</b> Δx and Δp are spreads of results over many identically prepared systems.</li></ul>`,
      cp: { q: 'Can an electron’s position be measured arbitrarily precisely?', a: ['Yes, but then the momentum spread becomes huge', 'No, never', 'Yes, and the momentum stays exact', 'Only at absolute zero'], why: 'The limit is on the product of the spreads, not on each quantity separately.' } }
  ],
  quiz: [
    { q: '[x, p] = ?', a: ['iħ', '0', 'ħ/2', 'h'], why: 'The canonical commutation relation.' },
    { q: 'A 1 kg body, Δx = 1 mm. Its quantum velocity uncertainty is…', a: ['About 5·10⁻³² m/s, negligible', 'About 1 m/s', 'Close to light speed', 'Infinite'], why: 'ħ/(2·1·10⁻³) ≈ 5·10⁻³² m/s.' },
    { q: 'A state lives for a shorter time. Its energy is…', a: ['Less well defined (wider line)', 'Better defined', 'Unchanged', 'Zero'], why: 'ΔE·Δt ≳ ħ/2.' },
    { q: 'For which packet is Δx·Δp = ħ/2 exactly?', a: ['Gaussian', 'Rectangular', 'Any', 'A sine wave'], why: 'Only a Gaussian packet reaches the minimum.' }
  ],
  cheat: [
    ['Kennard', 'Δx·Δp ≥ ħ/2'],
    ['Robertson', 'ΔA·ΔB ≥ ½|⟨[A, B]⟩|'],
    ['Commutator', '[x, p] = iħ'],
    ['Energy–time', 'ΔE·Δt ≳ ħ/2: lifetime ↔ line width'],
    ['Estimate', 'Δv ≥ ħ/(2mΔx)'],
    ['Zero-point motion', 'E₀ = ħω/2 > 0']
  ],
  pd: [
    { q: 'What do "position" and "velocity" of an electron even mean in the new mechanics?', m: 'Heisenberg demanded that concepts be defined through how they are measured. He considered a thought-experiment gamma-ray microscope: to see an electron precisely you need short-wavelength light, but such a photon kicks the electron hard. He then linked this to the formalism of non-commuting quantities.', r: 'The relation Δp·Δq ~ h between the precisions of conjugate quantities, and an analogue for energy and time.', w: 'Gave physical meaning to the formalism and became a basis of the Copenhagen interpretation. The derivation was heuristic; Kennard and Robertson gave the rigorous form.' },
    { q: 'How can the uncertainty relation be stated rigorously?', m: 'Kennard defined uncertainties as standard deviations in a quantum state and proved the inequality for any wave function using properties of the Fourier transform. He also studied the motion of free and uniformly accelerated packets.', r: 'σₓσₚ ≥ ħ/2, with equality for Gaussian packets.', w: 'This is the form used in every textbook. It speaks about properties of the state, not about disturbance by measurement.' },
    { q: 'Is there a general rule for any two observables?', m: 'He applied the Cauchy–Schwarz inequality to operators in Hilbert space.', r: 'ΔA·ΔB ≥ ½|⟨[A, B]⟩| for any Hermitian operators. Schrödinger later strengthened it with an anticommutator term.', w: 'Uncertainty follows directly from non-commutativity. For spin, for instance, ΔSₓ·ΔS_y ≥ (ħ/2)|⟨S_z⟩|.' },
    { q: 'Does Heisenberg’s relation hold for the error of measuring one quantity and the disturbance of another?', m: 'Two spin components of neutrons were measured in succession, changing the setting of the first measurement, and error and disturbance were reconstructed by Ozawa’s method.', r: 'The product of error and disturbance dropped below ħ/2, so the naive formulation failed, while Ozawa’s universal relation held for all settings.', w: 'Clearly separates the two meanings of uncertainty: a property of the state, and an error–disturbance relation.' }
  ]
},
schrodinger: {
  cps: {
    0: { q: 'What do you need to know to find ψ in the future from the Schrödinger equation?', a: ['ψ now and the potential V', 'Only the energy', 'Only the result of a past measurement', 'The exact position and velocity of the particle'], why: 'The equation is first order in time: the initial ψ plus the Hamiltonian determine everything.' },
    3: { q: 'How many nodes does ψ₅ have inside the box?', a: ['4', '5', '3', '0'], why: 'n − 1 = 4.' }
  },
  task: { 2: 'Switch on the superposition of ψ₁ and ψ₂ and watch the probability density "slosh" from side to side.' },
  steps: [
    { k: 'Let’s compute an electron in a box the size of a molecule. Along the way you’ll see why quantum dots come in colours.',
      h: `<p>For a box it is handy to write E<sub>n</sub> = n²h² / (8mL²). Electron, L = 1 nm:</p>
      <p class="f">E₁ = (6.63·10⁻³⁴)² / (8 · 9.11·10⁻³¹ · 10⁻¹⁸) ≈ 6.0·10⁻²⁰ J ≈ 0.38 eV</p>
      <p>E₂ = 4E₁ ≈ 1.5 eV. The 2 → 1 transition emits a 1.13 eV photon, so λ ≈ 1240/1.13 ≈ 1100 nm, infrared.</p>
      <p>Shrink the box and the levels spread apart (E ∝ 1/L²), so the photon turns bluer. That is how <b>quantum dots</b> work: nanocrystals of the same material but different sizes glow in different colours. Nobel Prize in Chemistry 2023.</p>`,
      cp: { q: 'The box is made twice as wide. The energy E₁…', a: ['Drops fourfold', 'Halves', 'Quadruples', 'Stays the same'], why: 'E ∝ 1/L².' } },
    { k: 'The box is a toy. Let’s look at the real heroes: the oscillator and the hydrogen atom.',
      h: `<p>Any solution of the equation can be expanded in stationary states:</p>
      <p class="f">ψ(x, t) = Σ cₙ ψₙ(x) e<sup>−iEₙt/ħ</sup>, &nbsp; P(Eₙ) = |cₙ|²</p>
      <ul><li><b>Harmonic oscillator</b> (vibrations of atoms in a molecule, a mode of light): Eₙ = ħω(n + ½), equally spaced levels.</li>
      <li><b>Hydrogen atom</b>: Eₙ = −13.6 eV / n². Transitions between levels give the Lyman, Balmer and other spectral series.</li></ul>
      <p>Average values ⟨x⟩, ⟨p⟩ obey equations similar to Newton’s laws (Ehrenfest’s theorem). That is how classical mechanics "grows" out of quantum mechanics for narrow packets.</p>`,
      cp: { q: 'The energy levels of a harmonic oscillator are…', a: ['Equally spaced: ħω(n + ½)', 'Growing as n²', 'Falling as 1/n²', 'All the same'], why: 'The step between neighbouring levels is always ħω.' } },
    { k: 'Mistakes. You have been warned.',
      h: `<ul><li><b>"ψ can be seen."</b> No. Probabilities and averages are observable, not ψ itself.</li>
      <li><b>"Complex numbers are just for elegance."</b> No: the phase is responsible for interference. Without it there would be no fringes and no moving packets.</li>
      <li><b>"A stationary state means the particle stands still."</b> No: the distribution does not change, but the momentum is not zero (remember Δp).</li>
      <li><b>"Superposition is a separate postulate."</b> The equation is linear, so a sum of solutions is also a solution. Superposition is built into the dynamics.</li></ul>`,
      cp: { q: 'Why is the sum of two solutions of the Schrödinger equation also a solution?', a: ['The equation is linear', 'By convention', 'Because of normalization', 'Because of the uncertainty principle'], why: 'Linearity: if Ĥ acts on ψ₁ and ψ₂, it acts on their sum the same way.' } }
  ],
  quiz: [
    { q: 'An electron in a 1 nm box: E₁ is about…', a: ['0.38 eV', '38 eV', '0.0038 eV', '3.8 keV'], why: 'h²/(8mL²) ≈ 0.38 eV.' },
    { q: 'Energy levels of the hydrogen atom:', a: ['Eₙ = −13.6 eV / n²', 'Eₙ = 13.6 eV · n²', 'Eₙ = ħω(n + ½)', 'Eₙ = 13.6 eV · n'], why: 'Bohr’s formula, which Schrödinger derived from his equation.' },
    { q: 'Why do quantum dots of different sizes glow differently?', a: ['Level energies depend on the size of the "box"', 'Different temperature', 'Different charge', 'Added dyes'], why: 'E ∝ 1/L².' },
    { q: 'What changes in time for a stationary state?', a: ['Only the overall phase e^(−iEt/ħ)', 'The probability density', 'The energy', 'The number of nodes'], why: 'The overall phase is not observable, so everything measurable is constant.' }
  ],
  cheat: [
    ['Schrödinger equation', 'iħ ∂ψ/∂t = Ĥψ'],
    ['Stationary states', 'Ĥψ = Eψ, ψ(t) = ψ·e<sup>−iEt/ħ</sup>'],
    ['Born rule', '|ψ(x)|² is the probability density, ∫|ψ|²dx = 1'],
    ['Box', 'Eₙ = n²h²/(8mL²), n − 1 nodes'],
    ['Oscillator', 'Eₙ = ħω(n + ½)'],
    ['Hydrogen', 'Eₙ = −13.6 eV / n²']
  ],
  pd: [
    { q: 'Can energy levels be obtained as solutions of a wave equation rather than from Bohr’s postulates?', m: 'Schrödinger set up a variational problem, obtained a differential equation for ψ and solved it for the hydrogen atom. Integer quantum numbers arose from requiring ψ to be single-valued, finite and continuous.', r: 'Hydrogen levels Eₙ ∝ −1/n², matching Bohr and the spectrum. Later parts of the series covered the oscillator, the rotator, perturbation theory and the time-dependent equation.', w: 'Wave mechanics became the main working language of quantum physics; its equivalence to matrix mechanics was proven later. Nobel Prize 1933.' },
    { q: 'How do we describe a particle colliding with an atom, and what does the wave function mean?', m: 'Born solved the scattering problem by successive approximations (the future "Born approximation") and interpreted the amplitude of the scattered wave.', r: 'The probability of the particle flying in a given direction is given by the squared modulus of the amplitude. This idea was added in a footnote at the proof stage.', w: 'The probabilistic interpretation is the basis of quantum mechanics: the theory predicts probabilities, not individual outcomes. Nobel Prize 1954.' }
  ]
},
tunneling: {
  cps: {
    0: { q: 'A classical particle with E < V hits a barrier. What happens to it?', a: ['It reflects', 'It passes with 50% probability', 'It gets stuck inside', 'It always passes'], why: 'Classically, in the region where V > E the kinetic energy would be negative.' },
    2: { q: 'In an STM the gap is increased by 0.1 nm (κ ≈ 10 nm⁻¹). The current…', a: ['Drops several times', 'Grows a little', 'Does not change', 'Drops to zero forever'], why: 'e^(−2·10·0.1) = e⁻² ≈ 0.14, so the current drops about 7 times. That is why an STM is so sensitive to height.' }
  },
  task: { 1: 'Tune the parameters so that about 10% of electrons get through (between 8 and 12%).' },
  steps: [
    { k: 'Numbers. Feel how merciless the exponential is.',
      h: `<p>An electron, V − E = 1 eV:</p>
      <p class="f">κ = √(2m(V − E)) / ħ = √(2 · 9.11·10⁻³¹ · 1.6·10⁻¹⁹) / 1.05·10⁻³⁴ ≈ 5.1·10⁹ m⁻¹</p>
      <ul><li>a = 0.5 nm: T ≈ e<sup>−5.1</sup> ≈ 6·10⁻³</li>
      <li>a = 1 nm: T ≈ e<sup>−10.2</sup> ≈ 4·10⁻⁵</li>
      <li>A proton instead of an electron (1836 times heavier): κ is √1836 ≈ 43 times larger, and at a = 1 nm T ≈ e<sup>−440</sup>. Practically zero.</li></ul>`,
      cp: { q: 'The electron is replaced by a proton with the same E, V and a. The transmission probability…', a: ['Drops enormously', 'Grows', 'Does not change', 'Halves'], why: 'κ ∝ √m, and T depends on κ exponentially.' } },
    { k: 'Alpha decay is my favourite example. Twenty-four orders of magnitude from a couple of MeV.',
      h: `<p>The nucleus holds an α particle behind a Coulomb barrier ~25–30 MeV high, while the particle’s energy is only 4–9 MeV. It "knocks" on the wall ~10²¹ times a second and sometimes gets through.</p>
      <ul><li>Polonium-212: E<sub>α</sub> ≈ 8.8 MeV, T½ ≈ 0.3 μs.</li>
      <li>Uranium-238: E<sub>α</sub> ≈ 4.3 MeV, T½ ≈ 4.5 billion years.</li></ul>
      <p>The energies differ by a factor of two, the lifetimes by about 10²³. That is the Geiger–Nuttall law.</p>
      <p>In technology: <b>flash memory</b> stores charge by pushing electrons through a thin oxide (Fowler–Nordheim tunnelling); the <b>tunnel diode</b> has a region of negative resistance; <b>Josephson junctions</b> are the basis of many superconducting qubits.</p>`,
      cp: { q: 'Why do half-lives of α emitters differ by more than 20 orders of magnitude?', a: ['Tunnelling probability depends exponentially on energy', 'Nuclei have different colours', 'Because of sample temperature', 'Because of different electron masses'], why: 'A small change of energy strongly changes κ and the barrier width, and hence the exponent.' } },
    { k: 'Mistakes. Please don’t mix these up.',
      h: `<ul><li><b>"The particle borrows energy."</b> Energy is conserved. In quantum mechanics a particle simply does not have to follow a classical trajectory.</li>
      <li><b>"Tunnelling lets you send signals faster than light."</b> No. There are debates about "tunnelling time", but causality is not violated.</li>
      <li><b>"T depends linearly on width."</b> No, exponentially.</li>
      <li><b>"A person can walk through a wall if they wait long enough."</b> In theory the probability is not zero, but the exponent is such that the age of the Universe is not enough.</li></ul>`,
      cp: { q: 'The barrier width is doubled. T ≈ e^(−2κa)…', a: ['Roughly gets squared', 'Halves', 'Doubles', 'Does not change'], why: 'e^(−2κ·2a) = (e^(−2κa))².' } }
  ],
  quiz: [
    { q: 'How does κ change as V − E grows?', a: ['It grows, tunnelling weakens', 'It decreases', 'It does not change', 'It becomes imaginary'], why: 'κ ∝ √(V − E).' },
    { q: 'Why does uranium-238 live billions of years and polonium-212 microseconds?', a: ['Tunnelling is exponentially sensitive to the α-particle energy', 'Different electron charge', 'Different chemistry', 'By chance'], why: 'The Geiger–Nuttall law.' },
    { q: 'Where is tunnelling used?', a: ['Flash memory, STM, tunnel diodes', 'Only in nuclear reactors', 'Only in theory', 'In eyeglass lenses'], why: 'It is everyday technology.' },
    { q: 'Why does a proton tunnel worse than an electron?', a: ['κ ∝ √m: heavier means faster decay', 'The proton is positively charged', 'The proton is bigger', 'The proton is always faster'], why: 'Mass sits under the square root in κ.' }
  ],
  cheat: [
    ['Decay in the barrier', 'ψ ∝ e<sup>−κx</sup>, κ = √(2m(V − E))/ħ'],
    ['Transmission', 'T ≈ e<sup>−2κa</sup>'],
    ['Scale', 'electron, V − E = 1 eV: 1/κ ≈ 0.2 nm'],
    ['Mass', 'κ ∝ √m: heavy particles tunnel worse'],
    ['Geiger–Nuttall', 'small change of E<sub>α</sub> → huge change of T½'],
    ['Applications', 'STM, flash memory, tunnel diode, fusion in stars']
  ],
  pd: [
    { q: 'Why does an α particle leave the nucleus if it lacks the energy to overcome the Coulomb barrier?', m: 'Gamow described the α particle as a wave in the nuclear potential well surrounded by a Coulomb barrier and computed the leakage probability in the semiclassical approximation.', r: 'A formula for the decay constant that explained the empirical Geiger–Nuttall law. Gurney and Condon got the same result independently.', w: 'The first application of quantum mechanics to the nucleus. Later the idea explained thermonuclear reactions in stars.' },
    { q: 'Can we see the relief of a surface with atomic resolution?', m: 'A sharp tip was brought within a fraction of a nanometre of a conducting surface and the tunnelling current measured. Piezo drives scanned the tip while feedback kept the current constant, recording the relief.', r: 'Images of single-atom-high steps on crystal surfaces were obtained.', w: 'Scanning probe microscopy was born. Binnig and Rohrer won the 1986 Nobel Prize.' }
  ]
},
measurement: {
  cps: {
    0: { q: 'How does the superposition (|0⟩ + |1⟩)/√2 differ from a coin lying under your palm?', a: ['A superposition can interfere, a coin cannot', 'No difference', 'The coin has three states', 'A superposition always gives 0'], why: 'The coin is ignorance. A superposition is a new state with a phase that shows up in interference.' },
    2: { q: 'In the modern picture, who "observes" the cat long before the box is opened?', a: ['The environment: air, photons, heat', 'Only the experimenter', 'Nobody', 'Only human consciousness'], why: 'Decoherence comes from interaction with the environment; no people are needed.' }
  },
  task: { 1: 'Choose the angle θ so that P(0) is 75%, and measure 1000 copies. Does the statistics match?' },
  steps: [
    { k: 'Let’s calculate. And I’ll show you that phase exists even when you can’t see it.',
      h: `<p>θ = 60°: α = cos 30° ≈ 0.866, β = sin 30° = 0.5. Then P(0) = 0.75, P(1) = 0.25.</p>
      <p>Out of 1000 copies we expect 750 zeros with a spread of √(1000 · 0.75 · 0.25) ≈ 14. So 735–765 is normal, while 600 is a reason to look for a mistake.</p>
      <p>Now the phase. The states |+⟩ = (|0⟩ + |1⟩)/√2 and |−⟩ = (|0⟩ − |1⟩)/√2 give the same 50/50 in the 0/1 basis. But apply a Hadamard gate before measuring and |+⟩ always gives 0 while |−⟩ always gives 1. Phase is invisible in one basis and decides everything in another.</p>`,
      cp: { q: 'Measured in the 0/1 basis, the states (|0⟩ + |1⟩)/√2 and (|0⟩ − |1⟩)/√2 give…', a: ['The same 50/50 statistics', 'Different statistics', 'Always 0 and always 1', 'Nothing'], why: 'The amplitude moduli are the same; the phase difference shows only in another basis.' } },
    { k: 'Deeper. Why you cannot "peek" at a state without spoiling it.',
      h: `<p>A qubit state is conveniently drawn as a point on the <b>Bloch sphere</b>: the poles are |0⟩ and |1⟩, the equator holds equal superpositions with different phases.</p>
      <p>The <b>no-cloning theorem</b> (Wootters, Zurek, Dieks, 1982): no device can make an exact copy of an <i>unknown</i> quantum state. Otherwise you could make many copies and measure α and β. Quantum cryptography relies on this ban.</p>
      <p>Decoherence in density-matrix language: a superposition has "off-diagonal" elements responsible for interference. Interaction with the environment suppresses them, leaving an ordinary mixture of probabilities.</p>`,
      cp: { q: 'The no-cloning theorem states that…', a: ['An exact copy of an unknown quantum state cannot be made', 'Living beings cannot be cloned', 'A qubit cannot be measured', 'Only |0⟩ can be copied'], why: 'Known states, or states from a known orthogonal set, can be copied, but not arbitrary ones.' } },
    { k: 'Mistakes. There are lots here because the topic is philosophical.',
      h: `<ul><li><b>"Collapse is a physical explosion of the wave."</b> It is a rule for updating the state. What happens "really" is a matter of interpretation.</li>
      <li><b>"Superposition is an absolute property."</b> It depends on the basis: |+⟩ is a superposition in the 0/1 basis but a definite state in the ± basis.</li>
      <li><b>"Decoherence needs a human."</b> No, the environment is enough.</li>
      <li><b>"The many-worlds interpretation has been proven/refuted."</b> So far the interpretations cannot be told apart experimentally.</li></ul>`,
      cp: { q: 'The state |+⟩ = (|0⟩ + |1⟩)/√2 is a superposition…', a: ['In the 0/1 basis, but a definite state in the ± basis', 'In every basis', 'In no basis', 'Only for photons'], why: 'The word "superposition" always refers to a chosen basis.' } }
  ],
  quiz: [
    { q: 'θ = 60°, α = cos(θ/2). P(0) = ?', a: ['75%', '50%', '25%', '60%'], why: 'cos²30° = 0.75.' },
    { q: 'What does the no-cloning theorem forbid?', a: ['Copying an unknown quantum state', 'Measuring a qubit', 'Creating superpositions', 'Entangling particles'], why: 'The basis of security in quantum cryptography.' },
    { q: 'For an observer of the system, decoherence turns a superposition into…', a: ['A mixture of probabilities without interference', 'Another superposition', 'The pure state |0⟩', 'Nothing'], why: 'The off-diagonal elements of the density matrix vanish.' },
    { q: 'Do the Copenhagen and many-worlds interpretations predict different results in ordinary experiments?', a: ['No', 'Yes, very different', 'Only for cats', 'Only for photons'], why: 'The mathematics and the predictions are the same.' }
  ],
  cheat: [
    ['Qubit', '|ψ⟩ = α|0⟩ + β|1⟩, |α|² + |β|² = 1'],
    ['Born rule', 'P(0) = |α|², P(1) = |β|²'],
    ['After measurement', 'state = the obtained result'],
    ['Phase', '|+⟩ and |−⟩: 50/50 in the 0/1 basis, but distinguishable in the ± basis'],
    ['No-cloning', 'an unknown state cannot be copied'],
    ['Decoherence', 'the environment suppresses interference between macroscopically different states']
  ],
  pd: [
    { q: 'How literally should we take the wave function, and what do correlations between parts of a system mean?', m: 'A long three-part paper written under the impression of the EPR paper. Schrödinger analyses measurement, the role of ψ as a "catalogue of expectations", and thought experiments.', r: 'The cat example shows that microscopic indeterminacy carries over unchecked to the macroscopic world. The term "entanglement" is introduced and called the characteristic trait of quantum mechanics.', w: 'Raised the question of the quantum–classical boundary, later answered by decoherence theory and "cat" experiments.' },
    { q: 'Can the observer and the apparatus be described by the same quantum mechanics, without a collapse postulate?', m: 'Everett considers the wave function of the whole "observer + object" system with purely unitary evolution. The states of subsystems are defined only relative to each other.', r: 'Each outcome corresponds to a branch in which the observer sees a definite result. How to derive the Born rule is still debated.', w: 'The basis of the many-worlds interpretation, popular in quantum cosmology and quantum information.' },
    { q: 'Can a single atom be prepared in a superposition of two well-separated positions?', m: 'A ⁹Be⁺ ion in a trap was laser-cooled to its motional ground state, then a sequence of pulses entangled its internal state with its motion, creating two wave packets about 80 nm apart, each about 7 nm in size.', r: 'Interferometry confirmed that it was indeed a superposition, not a mixture.', w: 'A model "cat" at the scale of one atom and a foundation for trapped-ion quantum computers. Wineland won the 2012 Nobel Prize.' },
    { q: 'How fast does a "cat" state lose its quantum properties, and does it depend on its "size"?', m: 'A Rydberg atom crossed a superconducting cavity and put a weak field into a superposition of two phases. A second atom, after a delay, checked whether the coherence survived.', r: 'Coherence decayed faster the more the components of the superposition differed, as decoherence theory predicts.', w: 'The first direct observation of decoherence in real time. Haroche won the 2012 Nobel Prize.' },
    { q: 'Why does the macroscopic world look classical although it obeys quantum mechanics?', m: 'A review of the theory of open quantum systems, "system + apparatus + environment". It introduces einselection, the environment’s selection of stable states, and quantum Darwinism.', r: 'Shows how the environment quickly suppresses interference between stable states, leaving classical probabilities.', w: 'One of the main reference texts on decoherence and the measurement problem.' }
  ]
},
spin: {
  cps: {
    0: { q: 'Why did two spots instead of a continuous band surprise physicists so much?', a: ['It means the projection of the moment takes only discrete values', 'It means atoms split in half', 'It means the magnet was faulty', 'It means silver is not a metal'], why: 'Classically the orientation could be anything, giving a continuous band.' },
    3: { q: 'By how many degrees must a spinor be rotated to return to exactly the same state, sign included?', a: ['720°', '360°', '180°', '90°'], why: 'A 360° rotation gives a factor of −1.' }
  },
  task: { 2: 'Set the angle of the second magnet so that about 75% of atoms pass through it, and send 1000 atoms.' },
  steps: [
    { k: 'Chains of magnets are the best trainer for quantum intuition. Let’s count.',
      h: `<p>θ = 60°: P = cos²30° = 75%.</p>
      <p>Chain z(up) → x(up) → z(up), 1000 atoms at the input: 1000 → 500 → 250 → 125.</p>
      <p>Now the trick: <b>remove</b> the middle magnet. The z → z chain passes all 500. Adding a measurement <i>reduced</i> the number of atoms at the end from 500 to 125, because measuring along x changes the state.</p>
      <p>Polarizers behave the same way: two crossed polarizers block light, but insert a third one at 45° between them and light appears.</p>`,
      cp: { q: 'Chain SG-z(up) → SG-z(up). How many of 500 atoms pass the second magnet?', a: ['500', '250', '0', '125'], why: 'The state is already "up" along z, and a repeated measurement confirms it.' } },
    { k: 'A bit of formalism. Without it spin is magic; with it, algebra.',
      h: `<p>Spin is described by operators S = (ħ/2)σ, where σ are the Pauli matrices. They do not commute:</p>
      <p class="f">[Sₓ, S_y] = iħS_z</p>
      <p>So two spin components cannot be known at once, the same uncertainty as for x and p.</p>
      <p>The electron’s magnetic moment is μ = −g(e/2m)S. Dirac predicted g = 2, and quantum electrodynamics added a tiny correction: g − 2 ≈ 0.00232 (Schwinger computed the first term in 1948: (g − 2)/2 ≈ α/2π). It is one of the most precisely tested predictions in science.</p>
      <p>Particles with half-integer spin (<b>fermions</b>: electron, proton, neutron) obey the Pauli principle: two cannot share one state. Hence atomic shells and the periodic table. Particles with integer spin (<b>bosons</b>: the photon) like to gather together, hence lasers and Bose–Einstein condensates.</p>`,
      cp: { q: 'Why can’t Sₓ and S_z be known at the same time?', a: ['The component operators do not commute', 'The magnet is too weak', 'The spin is too small', 'You can, if you are lucky'], why: 'Non-commuting quantities are never simultaneously definite.' } },
    { k: 'Mistakes. I already said the first one, but I’ll repeat it.',
      h: `<ul><li><b>"Spin is a spinning ball."</b> The surface of such an electron would move faster than light, and no size of the electron has been found.</li>
      <li><b>"Spin ½ means half a rotation."</b> No, it is the value of the projection ±ħ/2.</li>
      <li><b>"After measuring x, the z information is stored somewhere."</b> No, it is destroyed. The third magnet shows that.</li>
      <li><b>"Two spots because there are two kinds of atoms."</b> No: all atoms are identical, and the spots are the two possible outcomes of a measurement.</li></ul>`,
      cp: { q: 'Why can’t spin be understood as a spinning ball?', a: ['The surface of such an electron would move faster than light, and the electron has no measured size', 'Because the electron is square', 'Because it has no mass', 'It can, that is exactly what spin is'], why: 'Spin is an intrinsic angular momentum with no classical analogue.' } }
  ],
  quiz: [
    { q: 'Chain z(up) → x(up) → z(up), 1000 atoms at the input. How many reach the detector?', a: ['≈ 125', '≈ 500', '≈ 250', '0'], why: '1000 → 500 → 250 → 125.' },
    { q: 'What spin do fermions have?', a: ['Half-integer (½, 3/2…)', 'Integer (0, 1, 2…)', 'Zero', 'Any'], why: 'The electron, proton and neutron are spin-½ fermions.' },
    { q: 'What does the Pauli principle explain?', a: ['The structure of electron shells and the periodic table', 'The colour of the sky', 'The photoelectric effect', 'Tunnelling'], why: 'Electrons cannot occupy the same state.' },
    { q: 'The electron’s g-factor according to Dirac is…', a: ['2', '1', '½', '0'], why: 'QED adds a ~0.1% correction.' }
  ],
  cheat: [
    ['Spin-½ projections', 'S = ±ħ/2 along any axis'],
    ['Probability', 'P(up) = cos²(θ/2)'],
    ['Non-commutativity', '[Sₓ, S_y] = iħS_z'],
    ['Rotation', '2π → −ψ, 4π → ψ'],
    ['Magnetic moment', 'μ = −g(e/2m)S, g ≈ 2.0023'],
    ['Statistics', 'half-integer spin: fermions (Pauli); integer: bosons']
  ],
  pd: [
    { q: 'Is the direction of an atom’s magnetic moment quantized, as Bohr–Sommerfeld theory predicted?', m: 'A beam of silver atoms from an oven passed through a strongly inhomogeneous magnetic field. The force depended on the moment’s orientation, and the traces were deposited on a glass plate.', r: 'The beam split into two separate bands instead of the classically expected continuous one.', w: 'The first direct observation of space quantization. It later turned out the splitting is caused by electron spin. Stern won the 1943 Nobel Prize.' },
    { q: 'How to explain the doublet lines in alkali spectra and the anomalous Zeeman effect?', m: 'Uhlenbeck and Goudsmit proposed that the electron has an intrinsic angular momentum ħ/2 and a magnetic moment, and compared this with spectroscopic data.', r: 'The hypothesis explained Pauli’s "fourth quantum number" and the fine structure. Thomas later fixed a factor of 2 in the fine structure.', w: 'The birth of the concept of electron spin, without which there is neither the Pauli principle in its usual form nor chemistry.' },
    { q: 'How can quantum mechanics of the electron be reconciled with special relativity?', m: 'Dirac looked for an equation first order in time and space and compatible with E² = p²c² + m²c⁴. This required 4×4 matrices and a four-component wave function.', r: 'Spin ½ and g = 2 appeared automatically, and the equation gave the correct fine structure of hydrogen. Negative-energy solutions led to the prediction of the positron (discovered in 1932).', w: 'The foundation of relativistic quantum theory. Nobel Prize 1933.' },
    { q: 'Does rotating a spin by 2π flip the sign of the wave function?', m: 'In a neutron interferometer made from a silicon single crystal, one beam passed through a magnetic field where the spin precessed by an adjustable angle, and the interference of the two beams was measured.', r: 'The oscillation period corresponded to a 4π rotation, not 2π: a 2π rotation gives a minus sign.', w: 'Direct confirmation of the spinor nature of fermions. Rauch’s group obtained a similar result at the same time.' },
    { q: 'How did the famous experiment really go?', m: 'A historical essay based on letters and recollections of the participants.', r: 'The silver layer was too thin, but it became visible thanks to sulphur from Stern’s cheap cigars: black silver sulphide formed. The authors later reproduced the effect.', w: 'A vivid illustration of how chance and persistence intertwine in real experiments.' }
  ]
},
entanglement: {
  cps: {
    0: { q: 'Alice measured the spin of a singlet pair along z and got "up". What will Bob get along z?', a: ['"Down" with 100% probability', '"Up"', '50/50', 'Nothing'], why: 'The total spin of a singlet is zero: along the same axis the results are always opposite.' },
    1: { q: 'What does "local realism" assume?', a: ['Results are set in advance and do not depend on a distant experimenter’s choice', 'Particles exchange faster-than-light signals', 'Quantum mechanics is complete', 'Measurement creates the result'], why: 'Realism: the answers are "written down"; locality: a distant choice does not affect them.' }
  },
  task: { 2: 'Find angles at which the measured quantum S exceeds 2.5, and run the experiment.' },
  steps: [
    { k: 'Let’s compute S at the best angles. By hand, so that you believe the mathematics, not the widget.',
      h: `<p>a = 0°, a′ = 45°, b = 22.5°, b′ = 67.5°, E(a, b) = cos 2(a − b):</p>
      <ul><li>E(a, b) = cos(−45°) ≈ 0.707</li><li>E(a, b′) = cos(−135°) ≈ −0.707</li><li>E(a′, b) = cos 45° ≈ 0.707</li><li>E(a′, b′) = cos(−45°) ≈ 0.707</li></ul>
      <p class="f">S = 0.707 − (−0.707) + 0.707 + 0.707 = 2√2 ≈ 2.83</p>
      <p>The best local model gives 0.5 for each correlation at these angles, so S = 2. Exactly at the bound and no more.</p>`,
      cp: { q: 'At angles 0°, 45°, 22.5°, 67.5° each quantum correlation has magnitude…', a: ['cos 45° ≈ 0.707', '1', '0.5', '0'], why: 'All angle differences are multiples of 22.5°; doubled, they are 45° or 135°.' } },
    { k: 'What entanglement is good for in practice. Spoiler: lots, but not a faster-than-light chat.',
      h: `<ul><li><b>Quantum cryptography</b> (Ekert’s protocol, 1991): Alice and Bob get a shared random key from entangled pairs and check for a Bell violation. If anyone eavesdropped, the correlations are spoiled.</li>
      <li><b>Quantum teleportation</b>: the state of a particle is transferred to a distant particle using an entangled pair and <i>two classical bits</i>. Without those bits Bob has only noise, so nothing travels faster than light.</li>
      <li><b>Quantum computing</b>: entanglement is a resource without which a quantum computer could be simulated efficiently on a classical one.</li></ul>
      <p>The limit 2√2 (Tsirelson’s bound) is the maximum for quantum mechanics. In theory one can imagine even stronger correlations that still forbid signalling, but nature apparently does not use them.</p>`,
      cp: { q: 'In quantum teleportation, the state is transferred…', a: ['Using entanglement and two classical bits, not faster than light', 'Instantly, without any classical link', 'Together with the particle itself', 'Only for macroscopic objects'], why: 'Without the classical message Bob cannot recover the state.' } },
    { k: 'Mistakes. The last batch in this part, I promise.',
      h: `<ul><li><b>"Entanglement is faster-than-light communication."</b> No: no-signalling.</li>
      <li><b>"Alice forced Bob’s particle to take a value."</b> Correlation is not control: Alice does not choose her own result.</li>
      <li><b>"Bell refuted all realism."</b> Only <i>local</i> realism. Nonlocal theories such as Bohmian mechanics are not excluded.</li>
      <li><b>"Gloves in boxes are entanglement."</b> No, that is a classical correlation: it always satisfies |S| ≤ 2.</li></ul>`,
      cp: { q: 'A left and a right glove in different boxes are…', a: ['A classical correlation that does not violate Bell’s inequality', 'Entanglement', 'A violation of Bell’s inequality', 'Quantum teleportation'], why: 'The values are "written down" in advance, which is exactly local realism.' } }
  ],
  quiz: [
    { q: 'The maximum of S in quantum mechanics (Tsirelson’s bound):', a: ['2√2', '2', '4', '√2'], why: '≈ 2.83.' },
    { q: 'What does quantum teleportation need besides an entangled pair?', a: ['A classical channel (2 bits)', 'Nothing', 'A time machine', 'Faster-than-light communication'], why: 'Without the classical bits Bob has noise.' },
    { q: 'What did loophole-free Bell experiments rule out?', a: ['Local hidden-variable theories', 'Quantum mechanics', 'Relativity', 'All realism whatsoever'], why: 'Nonlocal hidden variables are not ruled out.' },
    { q: 'For photons in the state (|HH⟩ + |VV⟩)/√2 the correlation E(a, b) = ?', a: ['cos 2(a − b)', 'cos(a − b)', 'sin(a − b)', '1'], why: 'Polarization repeats every 180°, hence the doubled angle.' }
  ],
  cheat: [
    ['Singlet', '(|↑↓⟩ − |↓↑⟩)/√2, total spin 0'],
    ['CHSH', 'S = E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′)'],
    ['Bounds', 'local |S| ≤ 2, quantum |S| ≤ 2√2'],
    ['Photons', 'E(a,b) = cos 2(a − b); best angles 0°, 45°, 22.5°, 67.5°'],
    ['No-signalling', 'local statistics do not depend on a distant choice'],
    ['Applications', 'cryptography (E91), teleportation, quantum computing']
  ],
  pd: [
    { q: 'Is quantum mechanics a complete description of physical reality?', m: 'The authors introduced a criterion of an "element of reality": if a quantity can be predicted with certainty without disturbing the system, it corresponds to an element of reality. They applied it to two particles with correlated positions and momenta.', r: 'A measurement on one particle lets you predict either the position or the momentum of the other, so both quantities are "real" at once, which quantum mechanics does not describe. Conclusion: it is incomplete, if reality is local.', w: 'One of the most cited papers in physics. Thirty years later the question became Bell’s testable theorem.' },
    { q: 'Can quantum mechanics be completed with local hidden variables?', m: 'Bell considered spin measurements of a pair along different axes, assuming the result depends only on the local setting and a shared hidden variable.', r: 'An inequality on correlations that any such theory must obey, and that quantum mechanics violates for the singlet.', w: 'Turned a philosophical debate into an experimental one. Bell did not live to see the 2022 Nobel Prize, which went to the experimenters.' },
    { q: 'How can Bell’s theorem be tested with real, imperfect instruments?', m: 'The authors generalized the inequality to imperfect correlations and proposed a scheme with polarization-entangled photons from an atomic cascade.', r: 'The inequality |S| ≤ 2 for a combination of four correlations, and concrete requirements for the experiment.', w: 'Almost all modern experiments test this form. Clauser performed one of the first tests (1972) and won the 2022 Nobel Prize.' },
    { q: 'Could the analysers "conspire" if their settings were known in advance?', m: 'The analysis direction was switched by acousto-optic switches roughly every 10 ns, faster than light travels between stations 12 m apart. Photons came from a calcium cascade.', r: 'A violation of the CHSH inequality by 5 standard deviations, in agreement with quantum mechanics.', w: 'Largely closed the locality loophole (switching was periodic rather than random). Aspect won the 2022 Nobel Prize.' },
    { q: 'Can the locality and detection loopholes be closed at the same time?', m: 'Electron spins in two NV centres in diamond 1.3 km apart were entangled via photon exchange. Settings were chosen by fast random number generators, and the spins were read out with high efficiency.', r: 'S = 2.42 ± 0.20 over 245 trials: local realism rejected with p ≈ 0.04.', w: 'The first Bell test without the main loopholes. The approach underpins early quantum networks.' },
    { q: 'Can all significant loopholes be closed with photons?', m: 'Polarization-entangled photons from parametric down-conversion, superconducting detectors with efficiency above 75%, fast random setting choice and separated stations.', r: 'A violation of the inequality (in Eberhard’s form) with a p-value of about 3·10⁻³¹.', w: 'Confirmed the Delft result with enormous statistical significance.' },
    { q: 'Will an independent team with different equipment confirm the result?', m: 'A similar scheme with entangled photons and superconducting detectors; random bits came, among other things, from several independent sources.', r: 'A violation of local realism with a p-value of about 2·10⁻⁷.', w: 'Together with Delft and Vienna, it settled the conclusion: nature is not described by local hidden variables.' }
  ]
}
});

/* More lines for Kurisu */
Object.assign(TR.en.lines, {
  hello: TR.en.lines.hello.concat([
    'Did you come to learn or just to look at the lesson tree? …Fine, that was a rhetorical question.',
    'Today’s plan: understand, not memorize. Memory will follow on its own.',
    'I prepared the material. Don’t you dare skim it.',
    'Not understanding something is normal. Pretending you understand is the problem.',
    'They say nobody understands quantum mechanics. That’s an excuse. Let’s begin.',
    'Welcome to the lab. No need to wash your hands, just don’t put a banana in the microwave.'
  ]),
  right: TR.en.lines.right.concat([
    'Exactly. You may be proud. For about three seconds.',
    'Flawless. Suspiciously flawless.',
    'Correct. And stop grinning like that.',
    'Yes. That is what I call scientific thinking.',
    'Right! …Ahem. I mean, as expected.',
    'Good. I would accept that answer in an exam.'
  ]),
  wrong: TR.en.lines.wrong.concat([
    'No. But a mistake is data too. Draw conclusions.',
    'Wrong. Breathe, reread, try again.',
    'Hm. Intuition failed you. In quantum mechanics it often does.',
    'Not that. And don’t look at me like that, I won’t tell you. Fine, the hint is in the text above.',
    'Wrong. Nobel laureates made mistakes too, just not on this question.',
    'Miss. That was a trap and you walked right into it. Remember it.'
  ]),
  morning: ['Morning. A fresh brain is perfect for the Schrödinger equation.', 'Good morning. Had your coffee? Then let’s start.'],
  evening: ['Evening is a good time to consolidate. Take a look at "Review".', 'Good evening. One lesson and then you can rest. Well, maybe two.'],
  night: ['It’s night. Scientists sleep sometimes too. …Fine, not all of them.', 'Not sleeping again? Neither am I. Let’s at least make it useful.'],
  streak: ['Three in a row! Hm… you’re not peeking, are you?', 'A streak! See, the system works.', 'Another correct one. I’m starting to respect you. A little.', 'Great streak. Don’t relax.'],
  perfect: ['All answers correct. I’m… impressed. Don’t tell anyone I said that.', 'Perfect. Nothing to nitpick. How annoying.', 'Zero mistakes. Keep it up, assistant.'],
  idle: ['Did you fall asleep? If you’re stuck, reread the last paragraph slowly.', 'Silence in the lab… Hint: play with the simulation, that’s what it’s for.', 'Take your time, but don’t doze off. If something is unclear, go back a step.', 'Thinking? Good. Thinking is the right thing to do.'],
  task: ['Task complete. See? An experiment is worth a thousand words.', 'It worked. Whether you’re a scientist will be decided by the next tasks.', 'Excellent, the experiment succeeded. Write the result in your lab notebook. Mentally.'],
  levelup: ['A new rank. Congratulations… sincerely. Don’t get used to it.', 'You’re growing. A little more and they’ll let you near the real equipment.', 'Promotion! Just don’t get cocky, the lab is small.'],
  review: ['Repetition is the mother of learning. Trite, but it works: memory is strengthened precisely by recall.', 'Let’s go back to old material. Let’s see what stuck.', 'Without review you forget half within a week. Proven by science: the Ebbinghaus curve.'],
  reviewDone: ['Review complete. Your memory says thanks.', 'Good. The next review is on schedule, don’t miss it.', 'Done. See, you didn’t forget that much.'],
  reviewEmpty: 'Nothing to review yet: finish at least one lesson first.',
  reviewNone: 'Everything is reviewed for today. You can practise off-schedule, it won’t hurt.',
  cheats: 'Cheat sheets. Only formulas and key ideas. They won’t help in an exam, where you need to understand. But for review they’re perfect.',
  specialOpen: 'You’ve unlocked string theory. Fair warning: there are far more questions than answers there. That’s what makes it interesting.',
  lockedSpecial: 'String theory? Too early without quantum mechanics. Finish the main course up to entanglement.',
  eggs: {
    elpsy: 'El Psy Kongroo? …How do you know that password? Never mind. World line 1.048596. Sounds like a goal.',
    tuturu: 'Tutu… No. I am not saying that. Never. …Tuturu. There. Forget it.',
    christina: 'I. Am. Not. Christina. There is no "-tina" in my name. Remember that.',
    poke: 'Stop poking me! This is a laboratory, not a virtual pet!',
    banana: 'Gel banana. Congratulations, you’ve reproduced the most useless experiment in the history of science. Although… wait. This is interesting.',
    dmail: 'You sent a message to the past through a microwave? That’s impossible. …Most likely. Read below what real physics says.'
  }
});
