/* English wrong-answer breakdowns (same structure as hints.ru.js). */
HINTS.en = {
crisis: {
  cp: {
    1: ['', 'You took Planck’s constant itself (order 10⁻³⁴) but forgot to multiply by the frequency. Fix: E = h·ν = 6.6·10⁻³⁴ · 5·10¹⁴.', 'That is just the frequency, not an energy. Multiply it by h to get a tiny number in joules.', 'That is the value of h, not the quantum’s energy. Multiply h by ν.'],
    3: ['', 'A classical wave does scatter, just without a wavelength shift. Look for the option about the unchanged wavelength.', 'X-rays are electromagnetic waves like light, only shorter. The real reason: classics gives no Δλ shift.', 'They do interact, otherwise there would be no scattering. Think about what classics fails to predict: a change of λ.'],
    4: ['', 'You took the whole photon energy, but part went into the work function: E<sub>kin</sub> = 4 − 3.', 'That is the work function, not the kinetic energy. Subtract it from the photon energy.', 'Energies must be subtracted, not added: E<sub>kin</sub> = hν − A.'],
    5: ['', 'The other way round: hotter bodies shift into the ultraviolet. Wien’s law: λ<sub>max</sub> ∝ 1/T.', 'The peak moves with temperature, that is Wien’s law. Colder means a longer wave.', 'Every hot body has a peak. It just moves to longer wavelengths.'],
    6: ['', 'Power is the number of photons per second, not each photon’s energy. Photon energy depends on colour only.', 'The weak laser simply emits fewer photons. Same colour means the same hν.', 'Distance changes the flux density, not the energy of a single photon.']
  },
  q: {
    0: ['Intensity changes the number of electrons, not their speed. Brighter light gives more current but the same E<sub>kin</sub>.', '', 'Exposure time does not affect one electron’s energy: each gets it from one photon.', 'Area changes how many electrons there are, not how energetic each is.'],
    1: ['Brightness is the number of photons, and each still lacks energy. Below threshold nobody escapes.', 'Even a slow electron needs more energy than the work function. One photon below threshold cannot give it.', '', 'There is no delay: electrons escape at once or not at all. Einstein solved exactly this puzzle.'],
    2: ['That is Einstein’s 1905 idea. Planck only talked about energy portions in emission.', '', 'That is de Broglie’s 1924 hypothesis. In 1900 Planck was thinking about the black body.', 'That is a postulate of Einstein’s relativity, unrelated to Planck.'],
    3: ['A photon has no rest mass. Compton showed that it carries momentum.', 'A photon is neutral. Look at the conservation laws in the collision: momentum.', '', 'The photon’s spin is 1, and Compton did not measure it. He showed p = h/λ.'],
    4: ['', 'You probably divided the wrong way. E[eV] ≈ 1240 / λ[nm] = 1240 / 620.', 'Order mistake: 1240/620 = 2, not 6.2.', 'Too much: that is ultraviolet. Plug into E ≈ 1240/λ.'],
    5: ['', 'Energy is inversely proportional to wavelength: E = hc/λ. Smaller λ, bigger E.', 'There is a dependence: E = hc/λ.', 'The dependence is linear in 1/λ, not quadratic: half the λ, twice the E.'],
    6: ['', 'The other way: heating moves the peak to short waves (λ<sub>max</sub>·T = const).', 'The peak moves with temperature: Wien’s law.', 'The peak does not vanish, it moves.'],
    7: ['', 'A photon has no charge. Millikan measured the stopping voltage and got h from the slope.', 'A photon has no rest mass. Look for the option about U(ν) and Planck’s constant.', 'Others measured the speed of light. Millikan tested Einstein’s photoelectric equation.']
  }
},
duality: {
  cp: {
    0: ['', 'The proton is heavier, so at the same speed its momentum is bigger and λ = h/p is smaller.', 'Same speed but different masses: different momenta, hence different λ.', 'Charge does not enter λ = h/(mv). Compare the masses.'],
    3: ['', 'Everything has a wave function. The obstacle is technical: short λ and environmental noise.', 'There is no such ban. The problems are the environment and a tiny wavelength.', 'No ban: superpositions of molecules with thousands of atoms have been seen.'],
    4: ['', 'λ ∝ 1/√U, not 1/U. The square root of 4 is 2.', 'More voltage means more momentum and a shorter wave, not longer.', 'Voltage changes momentum, and hence λ = h/p.'],
    5: ['', 'With half a wave the phase does not match: you need a standing wave with no "seam".', 'One wave is a special case (n = 1). In general any whole n works.', 'A non-integer number of waves breaks the phase. Only whole numbers work.'],
    6: ['', 'Size does not enter λ = h/p. Only momentum matters.', 'Charge does not affect the de Broglie wavelength, only momentum.', 'Particles have no "colour" in this sense. λ = h/p.']
  },
  q: {
    0: ['Do not multiply: the bigger the momentum, the shorter the wave. λ = h/p.', '', 'Upside down: λ = h/p, not p/h.', 'h·ν is a photon’s energy, not a wavelength.'],
    1: ['Faster means more momentum and a shorter wave, not longer.', 'λ = h/(mv) depends on speed.', '', 'The dependence on v is inverse but not quadratic: λ ∝ 1/v.'],
    2: ['Every body has a wave. The question is how small it is.', '', 'A slow ball would have a bigger λ, still negligible because of the huge mass.', 'Gravity has nothing to do with it. Compute λ = h/(mv) for 0.1 kg.'],
    3: ['The photoelectric effect is about light and electrons, not electron diffraction.', '', 'Splitting an atomic beam is the Stern–Gerlach experiment.', 'Tunnelling was understood later in theory. Davisson and Germer saw diffraction.'],
    4: ['', 'Too much. Formula: λ ≈ 1.226/√U nm = 1.226/10.', 'A million times too big. Electrons after 100 V have an atomic-scale wave.', 'A metre is absurd. λ ≈ 1.226/√100 nm.'],
    5: ['', 'Brightness does not set resolution. Wavelength does.', 'Charge lets you focus electrons, but λ sets the resolution.', 'Electrons do have mass, which is why their λ is small at high energy.'],
    6: ['', 'Upside down: heavier means a shorter wave. λ ∝ 1/m.', 'Different masses give different wavelengths.', 'No root needed: at equal speed λ ∝ 1/m.'],
    7: ['', 'The number of electrons is irrelevant: this is about one wave on the orbit.', 'Half a wave does not make a standing wave on a circle.', 'π is in the circumference, but the condition is a whole number of wavelengths.']
  }
},
slits: {
  cp: {
    0: ['', 'Many fringes is interference, a sign of waves. Balls give two stripes.', 'Balls pass the slits and hit the screen: it will not be empty.', 'Balls go through two slits, so there are two traces.'],
    2: ['', 'Two stripes appear only if path information is stored somewhere. Here it is not.', 'Electrons still pass the slits: the screen is not empty.', 'With no path information, interference remains, not a blurred band.'],
    4: ['', 'Mistake with powers: 600·10⁻⁹ / 0.3·10⁻³ = 2·10⁻³ m.', 'You lost an order: the result is 2·10⁻³ m = 2 mm.', 'Check the division: 600 nm · 1 m / 0.3 mm = 2 mm.'],
    5: ['', 'Even partial path information spoils contrast: D² + V² ≤ 1.', 'It vanishes completely only with full path knowledge.', 'Average brightness does not grow: the contrast falls.'],
    6: ['', 'The past does not change: the eraser only sorts already recorded data.', 'No signal can be sent: without the partner’s data the pattern is just a blob.', 'Interference is not visible on the whole screen, only in subsets.']
  },
  q: {
    0: ['Two stripes is the answer for balls. Electrons give interference even one at a time.', 'The pattern is not uniform: dots line up into fringes.', '', 'Each electron lands at a random spot, not at one point.'],
    1: ['The detector does not add fringes, it removes interference.', '', 'Electrons still pass, only the pattern changes.', 'It does change: path information destroys interference.'],
    2: ['That is the formula when the path is known. Without a detector the amplitudes add.', '', 'ψ is an amplitude, not a probability. You need the squared modulus.', 'A product of moduli is not the Born rule. Add amplitudes, then square.'],
    3: ['', 'The other way: Δx = λL/d, a bigger d brings fringes closer.', 'Fringes do not vanish, their period changes.', 'd is in the period formula: Δx = λL/d.'],
    4: ['', 'Upside down: d in the denominator, λ in the numerator.', 'L is in the numerator: a farther screen gives wider fringes.', 'Everything is mixed up. Δx = λL/d.'],
    5: ['', 'Δx ∝ λ: bigger λ means wider, not narrower.', 'Fringes remain, only their width changes.', 'Width is proportional to λ.'],
    6: ['', 'Path knowledge only reduces contrast.', 'It drops to zero only with full path knowledge.', 'Path information always affects contrast.'],
    7: ['', 'No human is needed: any physical record of the path will do.', 'A camera is a special case. Path information itself matters.', 'Consciousness is not required: any trace of the path destroys interference.']
  }
},
uncertainty: {
  cp: {
    0: ['', 'A perfect sine wave does not decay, it is infinite. That is why the position is unknown.', 'A sine wave has exactly one wavelength, so an exact momentum.', 'A sine wave describes a moving particle with a definite momentum.'],
    2: ['', 'Non-commutation does not make them equal. It forbids simultaneous precision.', 'Momentum can be anything; only the product of spreads is limited.', 'A non-zero commutator is exactly what gives Δx·Δp ≥ ħ/2.'],
    4: ['', 'You ignored the huge mass: Δv = ħ/(2mΔx), m = 10⁻⁹ kg.', 'Check the powers: 10⁻³⁴/10⁻¹⁵ = 10⁻¹⁹, divide by 2 → ~5·10⁻²⁰.', 'That is the answer for a light particle. A dust grain is 10²¹ times heavier than an electron.'],
    5: ['', 'The other way: shorter lifetime means larger ΔE ~ ħ/τ.', 'Lifetime does affect the line width.', 'Zero width would need an infinite lifetime.'],
    6: ['', 'It can: the limit is only on the product of spreads.', 'Then Δx·Δp ≥ ħ/2 would be violated.', 'Temperature has nothing to do with it.']
  },
  q: {
    0: ['Inverse relation: narrower in space means wider in momentum.', '', 'It changes: Δx·Δp ≥ ħ/2.', 'The distribution does not vanish, it widens.'],
    1: ['Zero is forbidden: that is the whole point.', 'The lower bound is ħ/2, and h is 4π times bigger.', '', '2ħ is allowed but not the minimum.'],
    2: ['Even a perfect instrument will not help: it is a property of the state.', '', 'It is not arithmetic but a property of waves.', 'The principle is non-relativistic, it follows from the wave nature.'],
    3: ['Smaller region, bigger Δp: Δp ≥ ħ/(2Δx).', '', 'Δp depends on Δx.', 'Charge does not enter the uncertainty relation.'],
    4: ['', 'The commutator is not zero, otherwise there would be no uncertainty.', 'ħ/2 is the bound for Δx·Δp, not the commutator.', 'The commutator is iħ, with the imaginary unit.'],
    5: ['', 'Compute: ħ/(2mΔx) = 10⁻³⁴/(2·10⁻³) ≈ 5·10⁻³² m/s.', 'A 1 kg body is very heavy: the spread is negligible.', 'The spread is finite and very small.'],
    6: ['', 'The other way: ΔE ~ ħ/τ, shorter life means a wider line.', 'Lifetime directly affects line width.', 'Energy does not drop to zero, it gets blurred.'],
    7: ['', 'A rectangular packet has a product above the minimum.', 'Only a Gaussian packet reaches the minimum.', 'A sine wave has infinite Δx.']
  }
},
schrodinger: {
  cp: {
    0: ['', 'Energy alone is not enough: you need the whole initial state ψ.', 'A measurement result fixes ψ only partly; you also need the potential.', 'That is the classical approach. In quantum mechanics you specify ψ.'],
    3: ['', 'The number of nodes is one less than n.', 'There are n − 1 = 4 nodes.', 'Every state except the ground state has nodes.'],
    4: ['', 'E ∝ 1/L², not 1/L: twice as wide means four times lower.', 'A wider box means lower energy, not higher.', 'Energy depends on the box size.'],
    5: ['', 'n² is the box. Oscillator levels are equally spaced.', '1/n² is hydrogen.', 'The levels differ: Eₙ = ħω(n + ½).'],
    6: ['', 'Not a convention: it is a mathematical property of the equation.', 'Normalization is a separate condition. The reason is linearity.', 'Uncertainty has nothing to do with sums of solutions.']
  },
  q: {
    0: ['Charge is not spread out like that. |ψ|² is a probability.', '', 'Energy is an eigenvalue, not |ψ|².', 'Speed is not given by |ψ|².'],
    1: ['Eₙ ∝ n², not n.', '6 is wrong: 3² = 9.', '', '27 = 3³. You need the second power.'],
    2: ['Every state except ψ₁ has nodes.', 'ψ₂ has one node, ψ₃ has two.', '', 'Walls do not count: inside there are n − 1 = 2.'],
    3: ['The minimum energy E₁ > 0: zero-point motion.', '', 'A bigger box lowers E₁, but not to zero.', 'Even at T = 0 the particle has E₁ > 0.'],
    4: ['', 'Off by 100. E₁ = h²/(8mL²) ≈ 0.38 eV.', 'Too small: check the power of L².', 'Too large: that is X-ray territory.'],
    5: ['', 'Wrong sign and power: the levels are negative and fall as 1/n².', 'That is the oscillator.', 'The dependence is 1/n², not n.'],
    6: ['', 'Colour is set by size, not temperature.', 'The dots are neutral. Size decides.', 'No dyes: the colour comes from quantization.'],
    7: ['', 'The probability density is stationary, hence the name.', 'Energy is conserved.', 'The number of nodes is fixed by n.']
  }
},
tunneling: {
  cp: {
    0: ['', 'Classics has no transmission probabilities: at E < V the particle always reflects. Tunnelling is purely quantum.', 'Classically the kinetic energy inside the barrier would be negative, so the particle never enters: it reflects.', 'That is a quantum answer, and only with small probability. The question was about a classical particle: it reflects.'],
    2: ['', 'A wider gap means a longer tunnel, so the current drops. Compute e^(−2κΔa) = e⁻².', 'The current depends exponentially on the gap; even 0.1 nm changes it several times.', 'An exponential never hits zero: the current drops about 7 times but does not vanish.'],
    3: ['', 'The other way: κ ∝ √m, the proton is 1836 times heavier, decay is stronger, probability falls.', 'Mass sits under the root in κ, so the probability changes. Compare √m for proton and electron.', '"Half" is linear thinking. κ grows ~43 times, and T depends on κ exponentially.'],
    4: ['', 'Colour is irrelevant. Look at e^(−2κa): a small energy change shifts the exponent by tens.', 'Nuclear decay barely depends on temperature. The reason is the exponential sensitivity of tunnelling to energy.', 'It is the α particle that tunnels, not an electron. The key is its energy in the exponent.'],
    5: ['', 'Width is in the exponent, so doubling squares it: (e^(−2κa))².', 'A wider barrier is harder to cross: T decreases. Put 2a into e^(−2κa).', 'T depends strongly on width, which sits in the exponent.']
  },
  q: {
    0: ['The wave function is continuous and cannot drop abruptly. Inside the barrier it decays smoothly.', 'Oscillations happen where E > V. Inside the barrier (E < V) the solution is an exponential.', '', 'A growing exponential cannot be normalized. The physical solution decays.'],
    1: ['Not linear. Width is in the exponent: T ≈ e^(−2κa).', '', 'Width enters T ≈ e^(−2κa), so the change is huge.', 'A wider barrier is harder to cross. T falls.'],
    2: ['An optical microscope uses light and is limited by its wavelength.', '', 'A spectrometer splits light by wavelength; no tunnelling needed.', 'An ordinary thermometer does not use tunnelling.'],
    3: ['Einstein explained the photoelectric effect in 1905 with light quanta.', '', 'Superconductivity was explained in 1957 (BCS theory).', 'The Compton effect is photon–electron scattering, not tunnelling.'],
    4: ['', 'κ = √(2m(V − E))/ħ: as V − E grows, κ grows.', 'V − E is right there in the formula for κ.', 'κ becomes imaginary when E > V, but here V − E grows.'],
    5: ['', 'Electrons are not involved in α decay. The α energy decides.', 'Chemistry is about electron shells; decay happens in the nucleus.', 'It is a law, the Geiger–Nuttall law: lifetime depends exponentially on E<sub>α</sub>.'],
    6: ['', 'Not only reactors: flash memory in every phone works by tunnelling.', 'It is long-established technology: STM, flash memory, tunnel diodes.', 'Lenses are ordinary optics.'],
    7: ['', 'Charge is not in κ = √(2m(V − E))/ħ. Mass decides.', 'Size is not in the formula. Mass sits under the root in κ.', 'Speed is not in κ. Heavier means faster decay.']
  }
},
measurement: {
  cp: {
    0: ['', 'There is a difference: a coin is ignorance, a superposition can interfere and has a phase.', 'A coin has two states. The point is interference, which a coin lacks.', 'A superposition gives 0 and 1 at 50% each, not always 0.'],
    2: ['', 'No experimenter is needed: air, photons and heat "measure" the cat continuously.', 'Someone does: the environment. Interaction with it is decoherence.', 'Consciousness is not required: any interaction with the environment causes decoherence.'],
    4: ['', 'The amplitude moduli are equal, so the statistics are equal. The phase difference shows only in another basis.', 'That would happen in the ± basis, not 0/1.', 'A measurement always gives 0 or 1.'],
    5: ['', 'The theorem is about quantum states, not biology.', 'A qubit can be measured; it cannot be copied exactly.', 'Any known state can be copied, not only |0⟩. The ban is for unknown ones.'],
    6: ['', 'In the ± basis |+⟩ is definite. Superposition is relative to a basis.', 'In the 0/1 basis it is a superposition. The answer depends on the basis.', 'It holds for any qubits: spins, ions, superconducting circuits.']
  },
  q: {
    0: ['Probability is the squared amplitude: (1/√2)² = 1/2.', 'You squared twice. |1/√2|² = 1/2.', '', '71% is the amplitude 1/√2 ≈ 0.71 itself. Square it.'],
    1: ['After the measurement the state is |1⟩, and a repeat confirms it.', '', 'You got 1, so the state is |1⟩, not |0⟩.', 'The result is predictable: the state after measurement equals the result.'],
    2: ['Nothing decays: interference disappears.', '', 'The instrument can be perfect. It is about interaction with the environment.', 'Energy may stay the same. The phase between components is lost.'],
    3: ['One measurement gives only 0 or 1: one bit, not two complex numbers.', '', 'After the first measurement the state has changed; repeating does not help.', 'Even for |0⟩ one measurement cannot tell it from a superposition that happened to give 0.'],
    4: ['', 'Remember the half angle: cos²(30°) = 0.75.', '25% is the probability of getting 1.', '60° is the angle, not a probability. P(0) = cos²(θ/2).'],
    5: ['', 'Measuring is allowed; copying an unknown state is not.', 'Creating superpositions is allowed: a Hadamard gate does it.', 'Entangling is allowed: every quantum computer does it.'],
    6: ['', 'After decoherence there is no interference, so for the observer it is no longer a superposition.', 'The state does not "choose" |0⟩: both outcomes remain with the same probabilities.', 'Probabilities are kept; nothing vanishes.'],
    7: ['', 'The maths and predictions are identical. The difference is interpretation.', 'Cats are irrelevant: predictions agree everywhere.', 'They agree for photons too.']
  }
},
spin: {
  cp: {
    0: ['', 'Atoms do not split: each lands whole in one spot.', 'The experiment was repeated many times with different magnets. The reason is quantization.', 'Silver is a metal. The surprise is discreteness: classics predicts a continuous band.'],
    3: ['', 'A 360° rotation gives a factor −1. You need the same again.', '180° does not even return a vector, let alone a spinor.', '90° is a quarter turn. A spinor needs a double turn, 720°.'],
    4: ['', 'The state is already "up" along z; measuring the same axis again confirms it.', 'Zero would happen if the second magnet passed "down".', '125 is the answer for a chain with an x magnet in the middle.'],
    5: ['', 'Magnet strength is irrelevant. Non-commutation is the problem: [Sₓ, S_z] ≠ 0.', 'Spin size is irrelevant. What matters is that the operators do not commute.', 'Impossible in principle; luck will not help.'],
    6: ['', 'The electron is not square: it has no measured size at all.', 'The electron does have mass. The problem is a surface faster than c.', 'Spin is an intrinsic moment with no classical analogue, not rotation.']
  },
  q: {
    0: ['The spots were sharp, not one blurred spot.', '', 'Three spots would be spin 1. Spin ½ gives two.', 'A continuous band was the classical prediction that failed.'],
    1: ['The x axis is perpendicular to z: P = cos²(45°) = 50%.', '', '100% would be if we measured along z.', '71% is cos 45° without the square. P = cos²(θ/2).'],
    2: ['You need the square and the half angle: cos²(θ/2).', 'The angle must be halved: cos²(θ/2).', '', 'You need the cosine, squared.'],
    3: ['The sign changes, and interference shows it.', '', 'The spin direction does not change; the sign of the wave function does.', 'The spinor does not vanish, it is multiplied by −1.'],
    4: ['', '500 if you remove the middle magnet. With it, each stage passes half.', '250 is after two magnets. There is a third.', 'Zero would be without the x magnet. With it, 1/8 passes.'],
    5: ['', 'Integer spin is for bosons (photon).', 'Zero spin is also bosons.', 'Fermions have strictly half-integer spin.'],
    6: ['', 'The colour of the sky is Rayleigh scattering.', 'The photoelectric effect is explained by light quanta.', 'Tunnelling follows from the wave nature.'],
    7: ['', 'Dirac gives g = 2. 1 is the classical orbital value.', '½ is the spin, not the g-factor.', 'Zero is wrong; g = 2.']
  }
},
entanglement: {
  cp: {
    0: ['', 'A singlet has total spin 0, so along one axis the results are opposite.', 'Along one axis the results are rigidly linked, not random.', 'Bob always gets a result: "down".'],
    1: ['', 'Faster-than-light signals are nonlocality, the opposite of local realism.', 'Completeness of QM is a separate question. Local realism is about predetermined answers.', 'That is the opposite idea. Realism means the answers are set in advance.'],
    4: ['', '1 is perfect correlation, but here the angles differ by 22.5°.', '0.5 is the best local model’s value.', 'Correlations are non-zero: cos 45° ≈ 0.707.'],
    5: ['', 'Without the two classical bits Bob has only noise: nothing is instant.', 'The particle does not travel; the state is transferred.', 'Teleportation works for photons, ions, atoms, not macroscopic objects.'],
    6: ['', 'Gloves are a classical correlation: answers are "written down" in advance.', 'Gloves always satisfy |S| ≤ 2.', 'It is not teleportation: nothing is transferred.']
  },
  q: {
    0: ['A singlet has total spin 0: results are opposite.', '', 'They are linked: along one axis strictly opposite.', '75% is not for one axis. Here the correlation is perfect.'],
    1: ['The bound is 2: the limit for four ±1 correlations.', '', '2√2 is the quantum Tsirelson bound.', '4 is the algebraic maximum, not the local one.'],
    2: ['No: no-signalling. Local statistics do not depend on a distant choice.', '', 'Distance does not matter: there are no signals at any distance.', 'Particle type does not matter: never any signals.'],
    3: ['Bohr, Heisenberg and Pauli founded QM and got their prizes long ago.', '', 'EPR wrote the 1935 paradox paper; they were not experimenters.', 'Wineland and Haroche won in 2012.'],
    4: ['', '2 is the local bound.', '4 is the algebraic maximum.', '√2 is below even the local bound.'],
    5: ['', 'Without classical bits Bob sees only noise.', 'No time machine needed, 2 bits are enough.', 'There is no faster-than-light communication.'],
    6: ['', 'Quantum mechanics was confirmed by these experiments.', 'Relativity was not tested here.', 'Nonlocal theories are not excluded, only local ones.'],
    7: ['', 'Polarization repeats every 180°, so the angle is doubled.', 'A sine would give zero at equal angles, where the correlation is perfect.', 'The correlation depends on the angle difference.']
  }
},
strings: {
  cp: {
    0: ['', 'Strength is not the issue: at small scales gravity is the weakest. The problem is irremovable infinities.', 'Gravity does have a field: the spacetime metric. The difficulty is quantization.', 'There is no ban. The problem is mathematical: renormalization fails.'],
    2: ['', 'G alone is not enough: to get a length you also need ħ and c. ℓ<sub>P</sub> = √(ħG/c³).', 'Electron charge and mass are the atomic scale. The Planck scale is built from ħ, G and c.', 'Boltzmann’s constant is about temperature. A length needs gravity G.'],
    4: ['', 'Nobody added gravity: it appeared in the spectrum by itself as a massless spin-2 mode.', 'String mass is irrelevant. What matters is that a closed string always has a graviton.', 'Uncertainty is unrelated to the graviton. Look at the closed-string spectrum.'],
    6: ['', 'String thickness does not change. Supersymmetry is needed for fermions and to remove the tachyon.', 'The other way: gravity stays. Supersymmetry adds fermions.', '26 dimensions is the bosonic string. Supersymmetry lowers it to 10.'],
    7: ['', 'Too strong: T-duality specifically links radii R and ℓₛ²/R.', 'Time does not change here. It is about a compact spatial dimension.', 'Closed strings exist. T-duality is about the radius of a compact dimension.'],
    8: ['', 'Not volume but area: that was the big surprise of Bekenstein and Hawking.', 'Mass enters through the radius, but entropy is proportional to the horizon area.', 'Temperature is a separate quantity. Entropy ∝ area.'],
    9: ['', 'The LHC has not proven string theory: its energies are 10¹⁵ times below Planck.', 'Not refuted either: there are no direct tests yet either way.', 'The other way: a graviton is always in the closed-string spectrum.']
  },
  q: {
    0: ['', '10⁻¹⁵ m is the size of a proton. The Planck length is 20 orders smaller.', '10⁻¹⁰ m is the size of an atom.', 'That looks like the electron charge in coulombs, not a length. ℓ<sub>P</sub> ≈ 1.6·10⁻³⁵ m.'],
    1: ['', 'The strings are the same; their vibrations differ.', 'Strings are not points. Different particles are different modes.', 'Dimensions set how a string can vibrate, but a particle is a mode.'],
    2: ['', '4 is what we see. The other 6 are compact.', '26 is the bosonic string.', '11 is M-theory.'],
    3: ['', 'The photon has spin 1 and comes from open strings.', 'The tachyon signals instability, not gravity.', 'The electron is a spin-½ fermion.'],
    4: ['', 'The graviton has not been detected.', 'Witten proposed M-theory in 1995.', 'Calabi–Yau spaces entered physics in 1985.'],
    5: ['', 'Black holes are something else. A D-brane is where open strings end.', 'A D-brane is a theoretical object, not an instrument.', 'Branes come in various dimensions; it is not "the fifth dimension".'],
    6: ['', 'Strings cannot be seen in a telescope: they are far too small.', 'The number of dimensions is not the point of AdS/CFT.', 'Gravity exists, just in a different description.'],
    7: ['', 'There is no contradiction with QM: the theory is quantum.', 'Gravity is there, unavoidably.', 'The theory is in fact very complicated.']
  }
},
superstrings: {
  cp: {
    0: ['', 'The bosonic string does have gravity and a photon. The trouble is the tachyon and no fermions.', 'It has too many dimensions if anything: 26. The point is the tachyon and fermions.', 'It has plenty of bosons; it lacks fermions.'],
    1: ['', 'Supersymmetry turns a boson into a fermion: the spin difference is ½, not 1.', 'Then a boson would stay a boson. Supersymmetry changes the particle type.', 'Doubling the spin does not switch boson ↔ fermion.'],
    2: ['', 'The graviton is already in the closed-string spectrum. GSO removes the tachyon.', 'Curling up dimensions is compactification, not a projection.', 'The projection does not change string types; it selects states.'],
    4: ['', 'One theory is the dream; in 10D there are five. Dualities later linked them.', 'Two is too few: there are also type I and two heterotic ones.', 'Anomalies leave only a finite set: five.'],
    5: ['', '6 is |χ|. Generations are half that: |χ|/2.', 'You multiplied instead of dividing. Generations = |χ|/2.', 'One generation would need |χ| = 2.'],
    7: ['', 'Not a single superpartner has been found.', 'The selectron has not been found either.', 'Not proven: supersymmetry might appear at higher energies.']
  },
  q: {
    0: ['', '26 is the bosonic string.', '11 is M-theory.', '4 is the visible dimensions.'],
    1: ['', 'The NS sector gives bosons: antiperiodic conditions.', 'Ghosts are auxiliary fields, not particles.', 'The GSO projection throws the tachyon out.'],
    2: ['', 'Charges at the ends belong to open type I strings.', '11 dimensions is M-theory.', 'The heterotic string is supersymmetric.'],
    3: ['', 'S-duality links strong and weak coupling, e.g. type I and heterotic SO(32).', 'AdS/CFT is about gravity and a field theory on the boundary.', 'They are linked: IIA on R ↔ IIB on ℓₛ²/R.'],
    4: ['', 'The bosonic string is a different theory with a tachyon.', 'Type I at strong coupling is heterotic SO(32).', 'QED is a theory of electrons and photons, not strings.'],
    5: ['', 'Size is not the main thing: preserved supersymmetry is.', 'Gravity remains under any compactification.', 'The aim is to avoid a tachyon, not create one.'],
    6: ['', 'It is not a map of the universe.', 'An energy plot is not the landscape.', 'The five theories are a different notion.'],
    7: ['', 'Green and Schwarz: anomaly cancellation, 1984.', 'Einstein and Rosen: wormholes and EPR.', 'Heisenberg and Pauli: founders of QM.']
  }
}
};
