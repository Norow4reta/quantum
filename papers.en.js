/* Detailed paper retellings: background, in simple words, what happened next. Keyed by DOI. */
window.PX = window.PX || {};
PX.en = {
'10.1002/andp.19013090310': {
  bg: 'By 1900 physicists had measured precisely how a hot body radiates different colours. Classical theory (the Rayleigh–Jeans formula) worked well for long waves but predicted infinite energy for short ones. Wien\'s formula, on the contrary, worked only for short waves.',
  plain: 'Planck first found a formula that matched experiment exactly at all wavelengths. Then he looked for a way to derive it, and managed only with one "desperate" assumption: the emitters inside the body give and take energy in portions E = hν. Planck himself saw this as a formal trick, not as how nature works.',
  next: 'For five years hardly anyone took the portions seriously, until Einstein applied the idea to light itself. Planck received the Nobel Prize in 1918, and h became one of the fundamental constants of nature.' },
'10.1002/andp.19053220607': {
  bg: 'In 1902 Lenard found that the energy of electrons knocked out by light doesn\'t depend on the light\'s brightness, only on its colour. The wave theory of light couldn\'t explain this.',
  plain: 'Einstein proposed that light is not just emitted in portions but consists of them: light quanta. One quantum gives all its energy to one electron. Hence a simple formula: electron energy = hν − work function. Brightness changes only the number of quanta, and so the number of electrons.',
  next: 'Millikan spent ten years trying to disprove the formula and in 1914–1916 confirmed it precisely, measuring h along the way. Einstein\'s 1921 Nobel Prize was awarded for this work, not for relativity.' },
'10.1103/PhysRev.21.483': {
  bg: 'Even after the photoelectric effect many considered light quanta a doubtful idea: interference and diffraction clearly showed that light is a wave.',
  plain: 'Compton aimed X-rays at graphite and measured rays scattered at different angles. The scattered rays had a longer wavelength, and the shift depended on the angle exactly as if a photon hit an electron like a billiard ball and gave it part of its energy and momentum.',
  next: 'In 1925 Bothe and Geiger showed that energy is conserved in every single collision, not just on average. Compton received the 1927 Nobel Prize, and the photon finally became a particle.' },
'10.1051/anphys/192510030022': {
  bg: 'By 1924 it was clear that light behaves both as a wave and as a particle. Bohr\'s atom model worked, but its rules (why only some orbits are allowed) looked made up.',
  plain: 'De Broglie suggested that duality is a property not only of light but of matter. To every particle with momentum p he assigned a wave of length λ = h/p. Then Bohr\'s allowed orbits are those on which the electron\'s wave fits a whole number of times.',
  next: 'His supervisor Langevin sent the thesis to Einstein, who warmly supported it. The idea inspired Schrödinger\'s equation, and in 1927 electron waves were seen in experiment. Nobel Prize in 1929.' },
'10.1103/PhysRev.30.705': {
  bg: 'At Bell Labs Davisson and Germer were studying how electrons bounce off metals and were not looking for waves at first. In 1925 a flask in the setup broke, the nickel oxidized and, after heating, turned into a few large crystals.',
  plain: 'After the "accident" the reflected electrons gathered in sharp directions, like light after a diffraction grating. Having learned of de Broglie\'s idea, the authors repeated the experiment deliberately and showed that the angles match the wavelength λ = h/p.',
  next: 'At the same time G. P. Thomson saw electron diffraction by passing electrons through a thin film. Davisson and Thomson shared the 1937 Nobel Prize. The wave nature of electrons underlies electron microscopes.' },
'10.1038/44348': {
  bg: 'Wave behaviour had been seen for electrons, neutrons and atoms. But a question remained: can something complex, with internal motion and a temperature, be made to interfere?',
  plain: 'Zeilinger\'s group in Vienna sent fullerene C₆₀ molecules (a football of 60 carbon atoms) through a grating with slits about 50 nm wide. Stripes appeared on the detector, like for waves. The molecule\'s wavelength was hundreds of times smaller than the molecule itself, yet the interference was there.',
  next: 'The experiment started a race towards ever heavier objects. It also became a handy platform for studying decoherence: hot molecules emit light and lose their stripes.' },
'10.1038/s41567-019-0663-9': {
  bg: 'Quantum mechanics sets no upper size limit for superposition. But some "spontaneous collapse" theories predict that superpositions of large enough objects should break down by themselves.',
  plain: 'The authors used a two-metre interferometer and molecules of about 2000 atoms with masses above 25,000 atomic units. Each molecule was "spread" over a distance hundreds of times its size, and the interference survived. So quantum mechanics works here too.',
  next: 'The result narrowed the allowed parameters of spontaneous collapse theories. The next goal is nanoparticles and perhaps testing how gravity affects superpositions.' },
'10.1119/1.16104': {
  bg: 'The double-slit experiment with electrons was long a thought experiment: Feynman called it "the only mystery" of quantum mechanics. The first real single-electron experiments were done by Merli, Missiroli and Pozzi in 1974.',
  plain: 'The Hitachi team used an electron "biprism" instead of slits and a beam so weak that there was never more than one electron in the apparatus. The video shows random dots at first, then stripes emerge from thousands of dots. Each electron interferes with itself.',
  next: 'In 2002 readers of Physics World voted the single-electron double-slit experiment the most beautiful experiment in the history of physics.' },
'10.1209/0295-5075/1/4/004': {
  bg: '"Faint light" experiments didn\'t prove photons were single: with an ordinary lamp photons arrive in random bunches. A true single-photon source was needed.',
  plain: 'The authors used calcium atoms that emit two photons in a row. The first photon was a signal: "exactly one is coming now". The second was sent to a half-silvered mirror. It never hit both detectors at once, so it didn\'t split. But in an interferometer the same single photons produced stripes.',
  next: 'The work became a model of a careful proof of duality. Single photons are now the basis of quantum cryptography.' },
'10.1103/PhysRevLett.84.1': {
  bg: 'Wheeler proposed a "delayed choice" thought experiment: deciding whether we learn a particle\'s path after it has passed the slits. Scully and Drühl proposed a "quantum eraser" that wipes out path information.',
  plain: 'A source creates pairs of entangled photons. One of the pair is registered on the screen; the other travels longer, and only then a random beam splitter decides whether the path information is kept or erased. Selecting the events where the path was erased shows stripes; where the path is known, no stripes. The overall pattern on the screen never has stripes.',
  next: 'The experiment is often retold as "the future affects the past", but that is wrong: nothing can be seen without comparing data over an ordinary channel, and no signal goes into the past.' },
'10.1126/science.1202218': {
  bg: 'Standard quantum mechanics forbids knowing a particle\'s path while also seeing interference. But weak measurements, very gentle and barely disturbing, give averaged information.',
  plain: 'Steinberg\'s team in Toronto weakly measured the direction of photons at different points behind the slits using their polarization, then sorted the photons by where they finally landed. Thousands of such measurements built up average trajectories. They bend smoothly and resemble the trajectories of Bohm\'s theory.',
  next: 'Physics World named the work the breakthrough of 2011. Important: these are trajectories averaged over many photons, not the path of one photon.' },
'10.1007/BF01397280': {
  bg: 'In 1925–1926 Heisenberg\'s matrix mechanics and Schrödinger\'s wave mechanics appeared. But it was unclear what "position" and "velocity" of an electron mean if it has no trajectory.',
  plain: 'Heisenberg reasoned with a microscope: to see an electron more precisely you need short-wavelength light, but such a photon kicks the electron harder. He found that the product of the imprecisions of position and momentum is at least about h. The key point: classical concepts apply to the microworld only with this limit.',
  next: 'Bohr pointed out that the "kick" explanation is incomplete: the cause is the wave nature. Kennard gave the rigorous formula the same year. Heisenberg\'s 1932 Nobel Prize was for the creation of quantum mechanics.' },
'10.1007/BF01391200': {
  bg: 'In Heisenberg\'s paper the relation was more of an "order of magnitude" estimate, with an unclear meaning of the word "imprecision".',
  plain: 'Kennard defined uncertainty strictly, as the standard deviation (spread) of the results of many measurements, and proved the exact inequality σₓσₚ ≥ ħ/2. He also showed that the minimum is reached for a wave packet shaped like a Gaussian "bell".',
  next: 'This is the formula found in textbooks today. Two years later Robertson generalized it to any pair of quantities.' },
'10.1103/PhysRev.34.163': {
  bg: 'Kennard\'s relation concerned only position and momentum. It was interesting whether something similar holds for other quantities, such as spin components.',
  plain: 'Robertson showed a general rule: if two quantities A and B "don\'t commute" (the order of measurements matters), the product of their spreads is at least half the average of their commutator. For position and momentum this gives ħ/2.',
  next: 'In 1930 Schrödinger added another term and made the inequality sharper (the Robertson–Schrödinger relation). Today it is a standard tool of quantum information.' },
'10.1038/nphys2194': {
  bg: 'Two different things are often confused: the spread of properties in the state itself, and the error of a device together with the disturbance it causes. In 2003 Ozawa derived another, more precise inequality for the second case.',
  plain: 'Hasegawa\'s group in Vienna measured neutron spin components while deliberately changing the device\'s precision. It turned out the naive formula "error × disturbance ≥ ħ/2" can be violated, while Ozawa\'s inequality always holds.',
  next: 'The work sparked a debate on how to define error and disturbance properly. The uncertainty principle for the spread in a state is not violated.' },
'10.1002/andp.19263840404': {
  bg: 'Schrödinger read de Broglie\'s work and asked: if the electron is a wave, which equation does the wave obey? He reportedly found the equation during a Christmas holiday in Arosa at the end of 1925.',
  plain: 'He wrote down a wave equation and showed that for the hydrogen atom it has "good" solutions only at certain energies. These energies matched the measured hydrogen levels exactly. Discrete energies appeared naturally, like a string that plays only certain notes.',
  next: 'The same year Schrödinger proved his approach equivalent to Heisenberg\'s matrix mechanics. Nobel Prize in 1933, shared with Dirac.' },
'10.1007/BF01397477': {
  bg: 'Schrödinger thought the wave ψ was real "smeared" matter. But in scattering an electron is always detected whole at one point, while the wave spreads in all directions.',
  plain: 'Born considered a particle colliding with an atom and proposed that the wave doesn\'t give a fraction of the electron but the probability of finding the electron in a given direction. Amusingly, in the text he first wrote that the probability is proportional to ψ and corrected it to the square of ψ in a note added in proof.',
  next: 'The probability interpretation became standard, though Einstein never agreed ("God does not play dice"). Born received the Nobel Prize only in 1954.' },
'10.1007/BF01343196': {
  bg: 'Alpha decay was a puzzle: a uranium nucleus is surrounded by a barrier of about 25–30 MeV, while the emitted alpha particles have only 4–9 MeV. And a small difference in energy changes nuclear lifetimes by billions of times (the Geiger–Nuttall law).',
  plain: 'Gamow applied the new Schrödinger equation: the alpha particle inside the nucleus is a wave that slightly "leaks" through the barrier. The leak probability depends exponentially on energy, so a small energy difference makes a huge difference in decay rate.',
  next: 'Gurney and Condon did the same independently. Soon Atkinson and Houtermans applied tunnelling to fusion reactions in stars: without it the Sun would not shine.' },
'10.1103/PhysRevLett.49.57': {
  bg: 'Ordinary microscopes are limited by the wavelength of light, and electron microscopes show surfaces poorly. Seeing individual atoms on a surface was a dream.',
  plain: 'Binnig and Rohrer at IBM Zurich brought a sharp tip to within about a nanometre of a surface. Electrons tunnel across the gap, and the current depends very strongly on distance. Moving the tip to keep the current constant lets you "feel" the relief to a fraction of an atom.',
  next: 'Nobel Prize in 1986. The idea led to the atomic force microscope and to moving single atoms: in 1989 IBM spelled out "IBM" with 35 xenon atoms.' },
'10.1007/BF01491891': {
  bg: 'The paper was written in 1935 under the impression of the Einstein–Podolsky–Rosen article. Schrödinger corresponded with Einstein and shared his doubts.',
  plain: 'It is a long reflection on the state of quantum mechanics in three parts. Here appears the cat whose life is tied to an atom\'s decay: formally the cat should be in a superposition of alive and dead. Schrödinger wanted to show how absurd a literal reading is. He also introduced the word "entanglement" and called it the key feature of quantum mechanics.',
  next: 'The cat became the best-known image of quantum physics, and superpositions of large, clearly different states came to be called "cat states". They were made in the lab in the 1990s.' },
'10.1103/RevModPhys.29.454': {
  bg: 'In the Copenhagen interpretation a measurement causes collapse, but where exactly the line between a quantum system and a classical observer lies is not explained. Everett was Wheeler\'s graduate student at Princeton.',
  plain: 'Everett proposed to drop collapse altogether: the wave function always evolves by the Schrödinger equation. Then in a measurement the observer joins the superposition, and each branch contains an observer seeing their own result. Relative to each branch the world looks ordinary.',
  next: 'The work went almost unnoticed and Everett left physics. In the 1970s Bryce DeWitt popularized it as the "many-worlds interpretation", today one of the most discussed interpretations.' },
'10.1126/science.272.5265.1131': {
  bg: 'Schrödinger\'s cat long remained a thought experiment. Ion traps made it possible to control a single atom with unprecedented precision.',
  plain: 'NIST scientists trapped a beryllium ion and used lasers to put it into a superposition of two positions about 80 nm apart, much larger than the ion itself. Each position was linked to its own internal state. Interference showed it was a true superposition, not just ignorance.',
  next: 'David Wineland received the 2012 Nobel Prize. The same methods became the basis of ion-trap quantum computers.' },
'10.1103/PhysRevLett.77.4887': {
  bg: 'Decoherence theory predicted that superpositions break down faster the larger and more distinct the states. This had to be seen in experiment.',
  plain: 'Haroche\'s group in Paris created a microwave field of a few photons in a cavity in a superposition of two phases and sent "probe" atoms through it. The experiment showed how quantum coherence fades over time and that it fades faster when the two states differ more.',
  next: 'Serge Haroche shared the 2012 Nobel Prize with Wineland. Decoherence became a measurable process, not just a theory.' },
'10.1103/RevModPhys.75.715': {
  bg: 'Even with decoherence a question remained: why do we see "classical" states (here or there) and not their strange mixtures?',
  plain: 'Zurek gathered the theory in a large review. The environment constantly "asks" a system about some properties, such as position. States that are stable under such questioning survive: einselection. Information about them is copied many times into the environment, so different observers see the same thing (the idea of "quantum Darwinism").',
  next: 'The review became one of the main references on decoherence. Studying it is now vital for quantum computers, which must be protected from it.' },
'10.1007/BF01326983': {
  bg: 'The Bohr–Sommerfeld model predicted "space quantization": an atom\'s magnetic moment can point only in certain directions. Many, Stern included, doubted it.',
  plain: 'A beam of silver atoms passed through a non-uniform magnet and landed on a glass plate. Instead of a continuous band there were two spots. The story goes that the trace became visible only after smoke from Stern\'s cheap cigar turned the silver into black silver sulfide.',
  next: 'At the time the result was explained by orbital momentum, which was wrong. The correct explanation, electron spin, came only in 1925. Stern received the 1943 Nobel Prize.' },
'10.1007/BF01558878': {
  bg: 'Atomic spectra showed "extra" line splittings that orbital motion couldn\'t explain. Pauli introduced a "two-valuedness" of the electron without explaining what it meant.',
  plain: 'Two young students in Leiden proposed that the electron has its own angular momentum, spin, with two possible values. This explained the line splitting. Lorentz noted that the surface of a "spinning" electron would move faster than light, and the authors wanted to withdraw the paper, but Ehrenfest had already sent it.',
  next: 'Kronig had suggested a similar idea earlier, but Pauli talked him out of it. Soon Thomas fixed a factor of 2 in the formula, and Dirac showed that spin follows naturally from relativistic quantum mechanics.' },
'10.1098/rspa.1928.0023': {
  bg: 'The Schrödinger equation ignores relativity. The direct relativistic generalization (the Klein–Gordon equation) gave negative probabilities.',
  plain: 'Dirac looked for an equation of first order in time and compatible with relativity. For that the wave function needed four components. Spin ½ and the correct magnetic moment of the electron came out automatically, without being added by hand.',
  next: 'The equation had negative-energy solutions. Dirac interpreted them as antiparticles, and in 1932 Anderson discovered the positron. Nobel Prize in 1933.' },
'10.1103/PhysRevLett.35.1053': {
  bg: 'Theory said that a spinor changes sign after a 360° rotation and returns to itself only after 720°. Many thought such a sign was unobservable in principle.',
  plain: 'Neutrons in an interferometer were split into two beams, and in one beam the spin was rotated by a magnetic field. The output intensity changed with a period of 720°, not 360°. So the sign does show up if you compare a rotated particle with an unrotated one.',
  next: 'Rauch\'s group obtained the same result almost simultaneously. The experiment became the classic demonstration of the strange geometry of spin.' },
'10.1063/1.1650229': {
  bg: 'This is not a research paper but a historical article in Physics Today about how the Stern–Gerlach experiment was done.',
  plain: 'The authors tell how the experiment went through failures, why the result was explained wrongly at the time, and how cigar smoke helped reveal a barely visible silver trace. A good example of how an important discovery may be properly understood only years later.',
  next: 'The article is an easy way to feel the living history of quantum physics. It is often cited in history-of-science courses.' },
'10.1103/PhysRev.47.777': {
  bg: 'Einstein acknowledged the successes of quantum mechanics but believed it didn\'t describe reality completely. In 1935, with Podolsky and Rosen, he put this rigorously.',
  plain: 'Two particles interact and fly apart. Measuring the position of one, we know the position of the other exactly; measuring momentum, we know its momentum, without touching it. If influences don\'t travel instantly, the second particle must already have both an exact position and an exact momentum. Quantum mechanics doesn\'t contain them, so it is incomplete.',
  next: 'Bohr replied with a paper of the same title. The argument was considered philosophical until in 1964 Bell showed how to settle it experimentally.' },
'10.1103/PhysicsPhysiqueFizika.1.195': {
  bg: 'After EPR there was hope for "hidden variables" that would complete quantum mechanics. Bohm even built such a theory in 1952, but it was non-local.',
  plain: 'Bell proved: if particles carry pre-written answers and measuring one doesn\'t instantly affect the other, then the correlations of results are limited by a certain inequality. Quantum mechanics predicts its violation. So experiment can decide between local hidden variables and quantum mechanics.',
  next: 'The paper appeared in a little-known journal and went unnoticed for several years. Today it is one of the most important works in the foundations of physics.' },
'10.1103/PhysRevLett.23.880': {
  bg: 'Bell\'s inequality was written for ideal detectors and perfect correlations, which don\'t exist in real experiments.',
  plain: 'Clauser, Horne, Shimony and Holt rewrote the inequality in a form suited to an experiment with photon polarization: the sum of four correlations S is at most 2 for local theories. Quantum mechanics gives up to 2√2. They also suggested which atoms and detectors to use.',
  next: 'In 1972 Freedman and Clauser did the first such experiment and saw the violation. Clauser received the 2022 Nobel Prize.' },
'10.1103/PhysRevLett.49.1804': {
  bg: 'In early experiments the polarizer settings didn\'t change, and in theory the polarizers could "agree" via a slow signal.',
  plain: 'Aspect and colleagues switched the analyser directions every 10 nanoseconds while the photons were in flight. The analysers were 12 metres apart, and a signal from one could not reach the other even at light speed. Bell\'s inequality was still violated.',
  next: 'This closed the main locality loophole. Alain Aspect received the 2022 Nobel Prize.' },
'10.1038/nature15759': {
  bg: 'Loopholes remained: either detectors missed many particles, or the particles were too close together. Both had to be closed in one experiment.',
  plain: 'In Delft, electron spins in two diamond defects 1.3 km apart were entangled by exchanging photons. The measurements were nearly perfectly efficient and fast enough that no signal could travel between them. Bell\'s inequality was violated: S ≈ 2.42.',
  next: 'The first "loophole-free" Bell test. Two more independent photon experiments followed a few weeks later.' },
'10.1103/PhysRevLett.115.250401': {
  bg: 'With photons it is easy to close the locality loophole but hard to register almost every photon: ordinary detectors lose them.',
  plain: 'The Vienna group used superconducting detectors with very high efficiency and placed the stations so that setting choices and measurements couldn\'t affect each other. The violation was highly significant statistically.',
  next: 'Group leader Anton Zeilinger shared the 2022 Nobel Prize with Aspect and Clauser.' },
'10.1103/PhysRevLett.115.250402': {
  bg: 'The NIST experiment ran in parallel with the Vienna one, with the same goal: closing all major loopholes with photons.',
  plain: 'They used superconducting nanowire detectors and fast random number generators to choose the settings. The probability of getting such a result under local realism turned out vanishingly small.',
  next: 'Together with Delft and Vienna this experiment settled the question of local hidden variables. The same methods are used to generate certified random numbers.' },
'10.1007/BF02824451': {
  bg: 'In the 1960s the strong interaction was a mystery: hundreds of hadrons (particles like the proton) had been found, and they lined up in "towers" of states.',
  plain: 'The young physicist Veneziano guessed a simple formula built from Euler functions that described hadron scattering and had the required symmetries. He didn\'t know what lay behind it. A year or two later Nambu, Nielsen and Susskind realized the formula describes vibrating strings.',
  next: 'As a theory of the strong force, strings lost to quantum chromodynamics (1973). But string mathematics got a second life as a candidate theory of gravity.' },
'10.1016/0550-3213(74)90010-8': {
  bg: 'String models of hadrons suffered from an "extra" massless spin-2 particle that didn\'t exist among hadrons.',
  plain: 'Scherk and Schwarz turned the problem around: such a particle is exactly the graviton, the carrier of gravity. Then strings are not a theory of hadrons but a theory of all forces, including gravity, at much smaller scales close to the Planck scale.',
  next: 'For about ten years few supported the idea. Everything changed in 1984 after the work of Green and Schwarz.' },
'10.1016/0370-2693(84)91565-X': {
  bg: 'Superstrings with gauge fields seemed doomed: quantum anomalies destroyed their consistency.',
  plain: 'Green and Schwarz checked whether the anomalies cancel and found that for the group SO(32) all dangerous contributions cancel thanks to a special mechanism. So the theory can be consistent and include forces like the real ones.',
  next: 'Within months hundreds of physicists joined the field: the first superstring revolution. The heterotic string and Calabi–Yau models soon followed.' },
'10.1016/0550-3213(95)00158-O': {
  bg: 'By 1995 there were five superstring theories and 11-dimensional supergravity, and the links between them were unclear.',
  plain: 'Witten gathered scattered guesses about dualities and showed that all five theories are different limits of one. At strong coupling type IIA gains an 11th dimension. The overall structure was later named M-theory.',
  next: 'His talk at the Strings 1995 conference started the second superstring revolution. Polchinski\'s D-branes and the counting of black hole entropy followed right after.' },
'10.1103/PhysRevLett.75.4724': {
  bg: 'Dualities required objects carrying special (Ramond–Ramond) charges, but they were not visible in ordinary string theory.',
  plain: 'Polchinski showed that these objects are D-branes, surfaces on which open strings can end. Their properties can be computed exactly through strings stretched between them.',
  next: 'D-branes became the main tool: black hole entropy counting, "brane world" models and the AdS/CFT correspondence are built on them.' },
'10.1016/0370-2693(96)00345-0': {
  bg: 'In the 1970s Bekenstein and Hawking showed that a black hole\'s entropy equals a quarter of the horizon area. But entropy is the number of internal states, and nobody knew what states a black hole has.',
  plain: 'Strominger and Vafa built a special black hole from D-branes and strings. At weak coupling they could simply count its states, then showed that the number doesn\'t change when going to strong coupling. The logarithm of the number of states came out exactly A/4.',
  next: 'This was string theory\'s first quantitative success in quantum gravity. The result was later extended to many other types of black holes.' },
'10.1023/A:1026654312961': {
  bg: '\'t Hooft and Susskind had proposed the "holographic principle": information in a volume can be written on its boundary. But there was no concrete example.',
  plain: 'Maldacena looked at a stack of D-branes from two viewpoints: as a field theory without gravity and as a curved space with gravity. He conjectured that they are the same: gravity in anti-de Sitter space is equivalent to an ordinary field theory on its boundary.',
  next: 'It is one of the most cited papers in high-energy physics. It is applied to quark-gluon plasma, superconductors and the question of how information escapes black holes.' },
'10.1103/PhysRevD.3.2415': {
  bg: 'The first string models (Veneziano and others) described only bosons. Real particles need fermions.',
  plain: 'Ramond built an analogue of the Dirac equation for a string by adding fermionic fields that are periodic along the string. This brought fermions into strings for the first time, along with a new symmetry later understood as worldsheet supersymmetry.',
  next: 'The fermion sector of the superstring is still called the Ramond sector.' },
'10.1016/0550-3213(71)90448-2': {
  bg: 'Veneziano\'s model described pions poorly and contained a tachyon.',
  plain: 'Neveu and Schwarz added antiperiodic fermionic fields to the string and obtained a model with a better spectrum for mesons. Together with Ramond\'s model this gave the RNS formalism, the basis of the future superstring.',
  next: 'Six years later the GSO projection turned the RNS model into a true superstring without a tachyon.' },
'10.1016/0550-3213(74)90355-1': {
  bg: 'Supersymmetry had already been found in strings, and in the USSR Golfand and Likhtman (1971) and Volkov and Akulov (1972) proposed it for ordinary spacetime. But few in the West knew these works.',
  plain: 'Wess and Zumino built a simple four-dimensional model in which scalars and a fermion are linked by supersymmetry and have equal masses. It turned out that many infinities cancel in such a theory.',
  next: 'The work launched a stream of research: supersymmetric extensions of the Standard Model, supergravity and searches for superpartners at colliders.' },
'10.1016/0550-3213(77)90206-1': {
  bg: 'The RNS model had fermions but still a tachyon, and it was unclear whether it was supersymmetric in ordinary spacetime.',
  plain: 'Gliozzi, Scherk and Olive proposed keeping only states with a definite parity of the number of fermionic excitations. The tachyon drops out, and at every mass level bosons and fermions become equal in number, a sign of supersymmetry.',
  next: 'The GSO projection is a required step in building all five superstring theories.' },
'10.1103/PhysRevLett.54.502': {
  bg: 'After Green and Schwarz the groups SO(32) and E₈×E₈ were known, but no theory with E₈×E₈ existed.',
  plain: 'Four physicists from Princeton (nicknamed the "Princeton String Quartet") built a hybrid: waves going one way round a closed string are like those of the 26-dimensional bosonic string, and the other way like the 10-dimensional superstring. The extra 16 dimensions are curled up and give the gauge group.',
  next: 'The E₈×E₈ heterotic string became the main candidate for describing real particle physics.' },
'10.1016/0550-3213(85)90602-9': {
  bg: 'It was unclear how to get our 4-dimensional world with the right particles from a 10-dimensional theory.',
  plain: 'The authors showed that if six dimensions are curled into a Calabi–Yau manifold, one supersymmetry remains in 4D and the shape of the manifold sets the particles. The number of generations is tied to the manifold\'s topology.',
  next: 'String phenomenology began. Calabi–Yau manifolds also became important in mathematics, for example in mirror symmetry.' },
'10.1016/0550-3213(95)00621-4': {
  bg: 'After Witten\'s 1995 ideas it remained to understand what the E₈×E₈ heterotic string becomes at strong coupling.',
  plain: 'Hořava and Witten showed it is 11-dimensional M-theory on an interval. At each of the two ends of the interval lives its own E₈ group. The picture is of two "wall worlds" separated by a small gap.',
  next: 'The work inspired the idea of "brane worlds" in cosmology, including the Randall–Sundrum models of 1999.' }
};
