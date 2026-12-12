/* ==========================================================================
   THE NATURAL PHILOSOPHY OBSERVATORY — Catalog, Search & Theater Engine
   ========================================================================== */

const SIMULATIONS = [
  // ======================== PHYSICS (17) ========================
  {
    id: "PHY-01",
    subject: "physics",
    topic: "Space & Relativity",
    title: "Einstein's Spacetime & Black Hole Laboratory",
    desc: "Explore gravitational lensing, event horizons, spacetime curvature, and relativistic time dilation in an interactive 3D cosmos.",
    path: "physics/Interactive_Spacetime_and_Black_Holes_Simulation.html",
    tags: ["black hole", "relativity", "spacetime", "gravity", "einstein"],
    featured: 1
  },
  {
    id: "PHY-02",
    subject: "physics",
    topic: "Space & Relativity",
    title: "Gravity, Kepler's Laws & Planetary Orbits",
    desc: "Manipulate orbital velocity, eccentricity, and central mass to observe Keplerian ellipses and gravitational attraction.",
    path: "physics/Interactive_Gravity_and_Orbits_Simulation.html",
    tags: ["gravity", "orbits", "kepler", "planets", "mechanics"],
    featured: 2
  },
  {
    id: "PHY-03",
    subject: "physics",
    topic: "Quantum & Nuclear",
    title: "Wave-Particle Duality Laboratory",
    desc: "Witness the double-slit experiment, photon interference patterns, and observer collapse in quantum mechanics.",
    path: "physics/Interactive_Wave_Particle_Duality_Simulation.html",
    tags: ["quantum", "wave", "particle", "double slit", "interference"],
    featured: 3
  },
  {
    id: "PHY-04",
    subject: "physics",
    topic: "Quantum & Nuclear",
    title: "Ultra-Realistic 3D Radiation & Cloud Chamber",
    desc: "Visualize alpha, beta, and gamma ionizing tracks inside a live 3D Wilson cloud chamber with magnetic deflection.",
    path: "physics/Interactive_Ultra_Realistic_Radiation_3D_Lab.html",
    tags: ["radiation", "alpha", "beta", "gamma", "cloud chamber"],
    featured: 4
  },
  {
    id: "PHY-05",
    subject: "physics",
    topic: "Quantum & Nuclear",
    title: "3D Nuclear Reactor Builder",
    desc: "Engineer a micro-to-major nuclear reactor: balance control rods, moderator, coolant flow, and thermal output.",
    path: "physics/Interactive_Nuclear_Reactor_Builder_3D_Simulation.html",
    tags: ["nuclear", "reactor", "fission", "engineering", "energy"],
    featured: 5
  },
  {
    id: "PHY-06",
    subject: "physics",
    topic: "Quantum & Nuclear",
    title: "3D Solar Core & Tokamak Fusion Lab",
    desc: "Compare stellar proton-proton fusion in the Sun's core with magnetic confinement inside a Tokamak fusion reactor.",
    path: "physics/Interactive_Sun_Core_and_Tokamak_Fusion_Simulation.html",
    tags: ["fusion", "tokamak", "sun", "plasma", "energy"],
    featured: 6
  },
  {
    id: "PHY-07",
    subject: "physics",
    topic: "Quantum & Nuclear",
    title: "Quantum Weirdness Laboratory",
    desc: "Experiment with superposition, quantum tunneling, and entanglement phenomena in an interactive quantum sandbox.",
    path: "physics/Interactive_Quantum_Weirdness_Simulation.html",
    tags: ["quantum", "tunneling", "superposition", "entanglement"],
    featured: 10
  },
  {
    id: "PHY-08",
    subject: "physics",
    topic: "Quantum & Nuclear",
    title: "3D Quantum Computers & Superconductors",
    desc: "Inspect qubits, Bloch spheres, and zero-resistance superconducting circuits powering next-generation computing.",
    path: "physics/Interactive_Quantum_Computer_and_Superconductor_Simulation.html",
    tags: ["quantum computer", "qubit", "superconductor", "future tech"],
    featured: 11
  },
  {
    id: "PHY-09",
    subject: "physics",
    topic: "Space & Relativity",
    title: "3D Future Space Propulsion Lab",
    desc: "Test ion thrusters, solar sails, nuclear thermal rockets, and relativistic propulsion concepts across deep space.",
    path: "physics/Interactive_Future_Space_Propulsion_Simulation.html",
    tags: ["propulsion", "spacecraft", "ion", "rockets", "space"],
    featured: 12
  },
  {
    id: "PHY-10",
    subject: "physics",
    topic: "Space & Relativity",
    title: "Relative Motion & Frames of Reference",
    desc: "Switch between inertial observers to see how velocity, trajectories, and motion depend on your frame of reference.",
    path: "physics/Interactive_Relative_Motion_Simulation.html",
    tags: ["relative motion", "frames", "kinematics", "velocity"],
    featured: 13
  },
  {
    id: "PHY-11",
    subject: "physics",
    topic: "Space & Relativity",
    title: "Earth Movements: Day, Night & Seasons 3D",
    desc: "Combine axial tilt, Earth's rotation, and solar orbit in a unified 3D celestial mechanics laboratory.",
    path: "physics/Interactive_Earth_Movements_Day_Night_and_Seasons.html",
    tags: ["earth", "seasons", "day night", "astronomy", "tilt"],
    featured: 14
  },
  {
    id: "PHY-12",
    subject: "physics",
    topic: "Space & Relativity",
    title: "Day & Night 3D Space Simulation",
    desc: "Observe planetary rotation and sunlight terminator lines to understand why day and night occur across longitudes.",
    path: "physics/Interactive_Day_Night_Simulation.html",
    tags: ["day", "night", "rotation", "earth", "sunlight"],
    featured: 20
  },
  {
    id: "PHY-13",
    subject: "physics",
    topic: "Space & Relativity",
    title: "Seasons Change 3D Space Simulation",
    desc: "Trace solstices, equinoxes, and solar incidence angles throughout Earth's annual revolution around the Sun.",
    path: "physics/Interactive_Seasons_Change_Simulation.html",
    tags: ["seasons", "solstice", "equinox", "orbit", "earth"],
    featured: 21
  },
  {
    id: "PHY-14",
    subject: "physics",
    topic: "Quantum & Nuclear",
    title: "3D Radioactivity & Nuclear Decay",
    desc: "Simulate half-life curves, unstable nuclei, and exponential radioactive decay in real time.",
    path: "physics/Interactive_Radioactivity_Simulation.html",
    tags: ["radioactivity", "half-life", "decay", "nuclear"],
    featured: 15
  },
  {
    id: "PHY-15",
    subject: "physics",
    topic: "Quantum & Nuclear",
    title: "3D Inside the Atom & Nuclear Energy",
    desc: "Dive into protons, neutrons, binding energy, and how nuclear forces hold atomic nuclei together.",
    path: "physics/Interactive_Nuclear_Energy_Simulation.html",
    tags: ["atom", "nucleus", "binding energy", "nuclear"],
    featured: 16
  },
  {
    id: "PHY-16",
    subject: "physics",
    topic: "Quantum & Nuclear",
    title: "Nuclear Energy: Fission, Fusion & E=mc²",
    desc: "Compare mass defect, chain reactions, and relativistic mass-energy equivalence in fission and fusion.",
    path: "physics/Interactive_Session9B_Nuclear_Energy_Simulation.html",
    tags: ["fission", "fusion", "emc2", "einstein", "energy"],
    featured: 17
  },
  {
    id: "PHY-17",
    subject: "physics",
    topic: "Quantum & Nuclear",
    title: "3D Isotopes, Isobars & Periodic Table",
    desc: "Inspect atomic mass, neutron-proton ratios, isotopes, isobars, and isotones in interactive 3D.",
    path: "physics/Interactive_Isotopes_Isobars_Periodic_Table_Simulation.html",
    tags: ["isotopes", "isobars", "isotones", "periodic table", "atom"],
    featured: 18
  },
  {
    id: "PHY-18",
    subject: "physics",
    topic: "Electricity & Waves",
    title: "3D Electromagnetism, Faraday Induction & DC Motor",
    desc: "Visualize magnetic field lines, Faraday's law of electromagnetic induction, Lorentz force, and a spinning 3D DC motor.",
    path: "physics/Interactive_Electromagnetism_and_Motor_3D_Simulation.html",
    tags: ["electromagnetism", "faraday", "dc motor", "magnetic field", "induction"],
    featured: 7
  },
  {
    id: "PHY-19",
    subject: "physics",
    topic: "Space & Relativity",
    title: "3D Lifecycle of Stars & Supernova Lab",
    desc: "Trace stellar evolution from nebula and main sequence to red giant, supernova explosion, neutron star, or black hole.",
    path: "physics/Interactive_Star_Lifecycle_and_Supernova_3D_Simulation.html",
    tags: ["stars", "supernova", "nebula", "astrophysics", "stellar evolution"],
    featured: 8
  },
  {
    id: "PHY-20",
    subject: "physics",
    topic: "Electricity & Waves",
    title: "3D Doppler Effect, Sonic Boom & Snell's Law Optics",
    desc: "Experiment with moving wave sources, Mach cones and sonic booms, plus light refraction and Snell's law in 3D.",
    path: "physics/Interactive_Waves_Doppler_and_Optics_3D_Simulation.html",
    tags: ["doppler effect", "sonic boom", "optics", "snells law", "waves"],
    featured: 9
  },

  // ======================== CHEMISTRY (11) ========================
  {
    id: "CHM-01",
    subject: "chemistry",
    topic: "Matter & Reactions",
    title: "3D Chemical Bonding & Molecular Geometry",
    desc: "Build covalent and ionic molecules in 3D, inspect VSEPR bond angles, hybridization, and lone-pair repulsion.",
    path: "chemistry/Interactive_Chemical_Bonding_3D_Geometry_Simulation.html",
    tags: ["bonding", "vsepr", "molecules", "3d geometry", "covalent"],
    featured: 7
  },
  {
    id: "CHM-02",
    subject: "chemistry",
    topic: "Matter & Reactions",
    title: "3D Acids, Bases & Logarithmic pH Scale",
    desc: "Titrate solutions, measure H⁺/OH⁻ ion concentrations, and watch universal indicators shift across the 0–14 pH scale.",
    path: "chemistry/Interactive_Acids_Bases_pH_Lab_Simulation.html",
    tags: ["acids", "bases", "ph", "titration", "logarithmic"],
    featured: 8
  },
  {
    id: "CHM-03",
    subject: "chemistry",
    topic: "Matter & Reactions",
    title: "3D Chemical Reactions: Reactants → Products",
    desc: "Balance chemical equations visually by assembling reactant atoms and observing conservation in product formation.",
    path: "chemistry/Interactive_Balanced_Chemical_Reactions_Simulation.html",
    tags: ["reactions", "balancing", "stoichiometry", "equations"],
    featured: 19
  },
  {
    id: "CHM-04",
    subject: "chemistry",
    topic: "Matter & Reactions",
    title: "3D Periodic Table & Electron Shells",
    desc: "Explore elements, valence electrons, Bohr shells, and periodic trends across groups and periods.",
    path: "chemistry/Interactive_Periodic_Table_and_Electron_Shells_Simulation.html",
    tags: ["periodic table", "electrons", "shells", "elements", "valence"],
    featured: 22
  },
  {
    id: "CHM-05",
    subject: "chemistry",
    topic: "Matter & Reactions",
    title: "3D Law of Conservation of Mass",
    desc: "Weigh closed and open reaction vessels before and after chemical change to verify Lavoisier's conservation law.",
    path: "chemistry/Interactive_Conservation_of_Mass_Simulation.html",
    tags: ["conservation of mass", "lavoisier", "reactions", "weighing"],
    featured: 23
  },
  {
    id: "CHM-06",
    subject: "chemistry",
    topic: "Matter & Reactions",
    title: "3D Burning Paper & Conservation of Mass",
    desc: "Investigate combustion in open air versus sealed chambers to track ash, smoke, and escaping gases.",
    path: "chemistry/Interactive_Burning_Paper_Mass_Simulation.html",
    tags: ["combustion", "burning", "mass", "gases", "experiment"],
    featured: 24
  },
  {
    id: "CHM-07",
    subject: "chemistry",
    topic: "Matter & Reactions",
    title: "3D Physical vs Chemical Changes",
    desc: "Compare reversible phase/shape transitions against irreversible molecular rearrangements at the particle level.",
    path: "chemistry/Interactive_Physical_vs_Chemical_Changes_Simulation.html",
    tags: ["physical change", "chemical change", "particles", "matter"],
    featured: 25
  },
  {
    id: "CHM-08",
    subject: "chemistry",
    topic: "Solutions & Fluids",
    title: "Realistic 3D Mixtures & Solutions Lab",
    desc: "Perform realistic 3D benchtop experiments with solutes, solvents, saturation, and Tyndall scattering.",
    path: "chemistry/Realistic_3D_Mixtures_Lab_Simulation.html",
    tags: ["mixtures", "solutions", "3d lab", "colloids", "solubility"],
    featured: 26
  },
  {
    id: "CHM-09",
    subject: "chemistry",
    topic: "Solutions & Fluids",
    title: "Mixtures, Solutions & Solubility Laboratory",
    desc: "Adjust temperature and solute concentration to explore unsaturated, saturated, and supersaturated solutions.",
    path: "chemistry/Interactive_Mixtures_and_Solutions_Simulation.html",
    tags: ["solubility", "concentration", "mixtures", "saturation"],
    featured: 27
  },
  {
    id: "CHM-10",
    subject: "chemistry",
    topic: "Solutions & Fluids",
    title: "Chemical Separation & Purification Lab",
    desc: "Separate mixtures using filtration, distillation, chromatography, centrifugation, and evaporation.",
    path: "chemistry/Interactive_Separation_Techniques_Simulation.html",
    tags: ["separation", "distillation", "filtration", "chromatography"],
    featured: 28
  },
  {
    id: "CHM-11",
    subject: "chemistry",
    topic: "Solutions & Fluids",
    title: "Viscosity & Fluid Dynamics Interactive Lab",
    desc: "Drop spheres through honey, oil, water, and glycerin to measure terminal velocity and fluid resistance.",
    path: "chemistry/Interactive_Viscosity_Simulation.html",
    tags: ["viscosity", "fluid dynamics", "drag", "liquids"],
    featured: 29
  },

  // ======================== CODE & CS (3) ========================
  {
    id: "CSC-01",
    subject: "code",
    topic: "Algorithms & Python",
    title: "Functions & Recursion Interactive Laboratory",
    desc: "Trace call stacks, base cases, and recursive tree expansion step-by-step in real time.",
    path: "code/Interactive_Functions_and_Recursion_Simulation.html",
    tags: ["recursion", "functions", "call stack", "python", "algorithms"],
    featured: 9
  },
  {
    id: "CSC-02",
    subject: "code",
    topic: "Algorithms & Python",
    title: "Python Strings & Text Algorithms Visualizer",
    desc: "Visualize string indexing, slicing, pattern matching, and character transformations interactively.",
    path: "code/Interactive_String_Algorithms_Simulation.html",
    tags: ["strings", "python", "slicing", "algorithms", "text"],
    featured: 30
  },
  {
    id: "CSC-03",
    subject: "code",
    topic: "Algorithms & Python",
    title: "Python File I/O & Persistent Storage Lab",
    desc: "Explore file streams, read/write modes, buffering, and persistent data storage subsystems.",
    path: "code/Session12_File_Handling_Notes.html",
    tags: ["file io", "python", "storage", "streams", "notes"],
    featured: 31
  }
];

// DOM Elements
const simGrid = document.getElementById("sim-grid");
const searchInput = document.getElementById("sim-search");
const searchClear = document.getElementById("search-clear");
const resultsCount = document.getElementById("results-count");
const emptyState = document.getElementById("empty-state");
const resetFiltersBtn = document.getElementById("reset-filters-btn");
const sortSelect = document.getElementById("sort-select");
const disciplineTabs = document.querySelectorAll(".tab-btn");
const topicPillsContainer = document.getElementById("topic-pills");

// Theater Modal Elements
const theaterModal = document.getElementById("theater-modal");
const theaterFrame = document.getElementById("theater-frame");
const theaterTitle = document.getElementById("theater-title");
const theaterCode = document.getElementById("theater-code");
const theaterOpenTab = document.getElementById("theater-open-tab");
const theaterClose = document.getElementById("theater-close");

// State
let activeSubject = "all";
let activeTopic = "all";
let searchQuery = "";
let sortMode = "featured";

// Subject labels
const SUBJECT_LABEL = {
  physics: "Physics",
  chemistry: "Chemistry",
  code: "Computation"
};

// Initialize Counts on Tabs
function initCounts() {
  const counts = {
    all: SIMULATIONS.length,
    physics: SIMULATIONS.filter(s => s.subject === "physics").length,
    chemistry: SIMULATIONS.filter(s => s.subject === "chemistry").length,
    code: SIMULATIONS.filter(s => s.subject === "code").length
  };
  document.querySelectorAll(".tab-btn").forEach(btn => {
    const subj = btn.dataset.subject;
    const span = btn.querySelector(".tab-count");
    if (span && counts[subj] !== undefined) {
      span.textContent = `(${counts[subj]})`;
    }
  });
  const totalStat = document.getElementById("stat-total");
  if (totalStat) totalStat.textContent = SIMULATIONS.length;
}

// Render Topic Pills based on activeSubject
function renderTopicPills() {
  const pool = activeSubject === "all"
    ? SIMULATIONS
    : SIMULATIONS.filter(s => s.subject === activeSubject);

  const topics = ["all", ...new Set(pool.map(s => s.topic))];

  topicPillsContainer.innerHTML = `<span class="topic-label">Topics:</span>`;
  topics.forEach(topic => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `pill-btn${activeTopic === topic ? " active" : ""}`;
    btn.textContent = topic === "all" ? "All Topics" : topic;
    btn.addEventListener("click", () => {
      activeTopic = topic;
      renderTopicPills();
      renderCatalog();
    });
    topicPillsContainer.appendChild(btn);
  });
}

// Filter & Sort Simulations
function getFilteredSimulations() {
  const q = searchQuery.trim().toLowerCase();

  const filtered = SIMULATIONS.filter(sim => {
    if (activeSubject !== "all" && sim.subject !== activeSubject) return false;
    if (activeTopic !== "all" && sim.topic !== activeTopic) return false;
    if (!q) return true;

    const haystack = [
      sim.id,
      sim.title,
      sim.desc,
      sim.subject,
      sim.topic,
      ...sim.tags
    ].join(" ").toLowerCase();

    return haystack.includes(q);
  });

  if (sortMode === "alpha") {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    filtered.sort((a, b) => a.featured - b.featured);
  }

  return filtered;
}

// Render Cards
function renderCatalog() {
  const list = getFilteredSimulations();
  simGrid.innerHTML = "";

  resultsCount.innerHTML = `Showing <strong>${list.length}</strong> of <strong>${SIMULATIONS.length}</strong> interactive laboratories`;

  if (list.length === 0) {
    emptyState.classList.add("visible");
    return;
  }
  emptyState.classList.remove("visible");

  const fragment = document.createDocumentFragment();
  list.forEach(sim => {
    const card = document.createElement("article");
    card.className = "sim-card";
    card.dataset.subject = sim.subject;

    const tagsHtml = sim.tags.slice(0, 4).map(t => `<span class="tag">${t}</span>`).join("");

    card.innerHTML = `
      <div class="card-header">
        <span class="card-code">${sim.id} &middot; ${sim.topic}</span>
        <span class="card-badge">${SUBJECT_LABEL[sim.subject]}</span>
      </div>
      <h3 class="card-title">${sim.title}</h3>
      <p class="card-desc">${sim.desc}</p>
      <div class="card-tags">${tagsHtml}</div>
      <div class="card-actions">
        <button type="button" class="btn-primary launch-theater-btn">
          <span>Launch Lab</span>
          <span aria-hidden="true">&#8594;</span>
        </button>
        <a class="btn-secondary" href="${sim.path}" target="_blank" rel="noopener" title="Open in new tab">
          New Tab &#8599;
        </a>
      </div>
    `;

    card.querySelector(".launch-theater-btn").addEventListener("click", () => openTheater(sim));
    fragment.appendChild(card);
  });

  simGrid.appendChild(fragment);
}

// Theater Modal Functions
function openTheater(sim) {
  theaterTitle.textContent = sim.title;
  theaterCode.textContent = sim.id;
  theaterOpenTab.href = sim.path;
  theaterFrame.src = sim.path;
  theaterModal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeTheater() {
  theaterModal.classList.remove("open");
  theaterFrame.src = "about:blank";
  document.body.style.overflow = "";
}

theaterClose.addEventListener("click", closeTheater);

// Event Listeners
disciplineTabs.forEach(btn => {
  btn.addEventListener("click", () => {
    disciplineTabs.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeSubject = btn.dataset.subject;
    activeTopic = "all";
    renderTopicPills();
    renderCatalog();
  });
});

// Nav discipline quick-jump links
document.querySelectorAll("[data-jump-subject]").forEach(link => {
  link.addEventListener("click", () => {
    const subj = link.dataset.jumpSubject;
    const tab = document.querySelector(`.tab-btn[data-subject="${subj}"]`);
    if (tab) tab.click();
  });
});

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;
  searchClear.classList.toggle("visible", searchQuery.length > 0);
  renderCatalog();
});

searchClear.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  searchClear.classList.remove("visible");
  renderCatalog();
  searchInput.focus();
});

sortSelect.addEventListener("change", () => {
  sortMode = sortSelect.value;
  renderCatalog();
});

function resetAllFilters() {
  searchInput.value = "";
  searchQuery = "";
  searchClear.classList.remove("visible");
  activeSubject = "all";
  activeTopic = "all";
  disciplineTabs.forEach(b => b.classList.toggle("active", b.dataset.subject === "all"));
  renderTopicPills();
  renderCatalog();
}

resetFiltersBtn.addEventListener("click", resetAllFilters);

// Keyboard Shortcuts: "/" or Ctrl+K focuses search; Escape closes theater
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && theaterModal.classList.contains("open")) {
    closeTheater();
    return;
  }

  const tag = document.activeElement?.tagName;
  const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

  if ((e.key === "/" && !isTyping) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
    e.preventDefault();
    searchInput.focus({ preventScroll: false });
    searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

// Navbar Search Trigger
const navSearchBtn = document.getElementById("nav-search-btn");
if (navSearchBtn) {
  navSearchBtn.addEventListener("click", () => {
    searchInput.focus();
    searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const navLinks = document.getElementById("nav-links");
if (mobileMenuBtn && navLinks) {
  mobileMenuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// ==========================================================================
// SUBTLE CINEMATIC STARFIELD CANVAS
// ==========================================================================
(function initCosmos() {
  const canvas = document.getElementById("cosmos-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const STAR_COUNT = Math.min(110, Math.floor((width * height) / 14000));
  const stars = Array.from({ length: STAR_COUNT }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.35 + 0.3,
    alpha: Math.random() * 0.65 + 0.2,
    vy: Math.random() * 0.14 + 0.03,
    gold: Math.random() < 0.22
  }));

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);

  function tick() {
    ctx.clearRect(0, 0, width, height);
    for (const s of stars) {
      s.y -= s.vy;
      if (s.y < -4) {
        s.y = height + 4;
        s.x = Math.random() * width;
      }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.gold
        ? `rgba(242, 214, 128, ${s.alpha})`
        : `rgba(244, 239, 230, ${s.alpha * 0.75})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  tick();
})();

// Boot
initCounts();
renderTopicPills();
renderCatalog();
