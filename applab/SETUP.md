# Building the Biology Game in App Lab

This guide walks through rebuilding the biology game inside **code.org's App Lab** — JavaScript with a drag-and-drop UI builder. The polished webapp in this folder is your **design reference**: aim for the same flow, simpler visuals.

We'll build **Home + the Curiosity level** first. Once that works end-to-end, you add the rest using the same patterns.

---

## 0. App Lab quick orientation

If you've never opened App Lab before, here's what you need to know:

- **Design Mode** vs **Code Mode** — toggle in the top-right of the workspace.
- The canvas is a fixed phone-sized area (320 × 450 by default). All elements are positioned in pixels.
- "Screens" are like pages — only one is visible at a time. Switch with `setScreen("screenId")`.
- Every UI element has an **ID** (set in Design Mode). Code refers to elements by that ID.
- **App Lab API** is roughly: `onEvent(id, event, fn)`, `setText(id, text)`, `getText(id)`, `setProperty(id, prop, value)`, `setScreen(id)`, `showElement(id)`, `hideElement(id)`, `getKeyValue(key, default, callback)`, `setKeyValue(key, value)`.

Reference: <https://studio.code.org/docs/applab/>

---

## 1. Project setup

1. Sign in at <https://code.org>.
2. Click **Create** → **App Lab** → **Create blank project**.
3. Save as **"Biology Skills Game"**.
4. In the Elements panel (left), the default screen is named `screen1`. Click it, rename to **`screenHome`** in the Properties panel.

---

## 1b. Screen: `screenWelcome`

Add a new screen (Elements panel → **+ New Screen**), name it **`screenWelcome`**. This is the first screen players see — it shows a Start button that takes them to the home screen.

| Element | ID | Position (x, y) | Size | Properties |
|---|---|---|---|---|
| Label | `welcomeIcon` | 130, 70 | 60, 60 | Text: `🧬`. Size 48, text-align centre. |
| Label | `welcomeTitle` | 20, 140 | 280, 60 | Text: `Skills for Success in Biology`. Bold, size 22, text-align centre. |
| Label | `welcomeBlurb` | 20, 220 | 280, 90 | Text: `13 skills. 13 levels. Investigate specimens, design experiments, and earn your badge as a biologist.`. Size 12, text-align centre, colour `#5a675f`. |
| Button | `btnStart` | 80, 330 | 160, 50 | Text: `▶ Start`. Bold, size 16, background `#2d8659`, text colour white, border radius 25. |
| Label | `welcomeFooter` | 20, 410 | 280, 25 | Text: `Cambridge Biology Challenge`. Size 10, text-align centre, colour `#999`. |

The code in section 4 forces the app to open on this screen and wires up the Start button.

---

## 2. Screen: `screenHome`

In **Design Mode**, drag these elements onto `screenHome`. IDs must match exactly — the code references them.

| Element | ID | Position (x, y) | Size (w, h) | Properties |
|---|---|---|---|---|
| Label | `titleLabel` | 20, 15 | 280, 50 | Text: `Skills for Success in Biology`. Bold, size 16. |
| Label | `subtitleLabel` | 20, 65 | 280, 20 | Text: `Cambridge Biology Challenge`. Colour: `#666`, size 11. |
| Label | `welcomeLabel` | 20, 100 | 195, 25 | Text: `Welcome, Young Biologist`. Size 13. |
| Button | `btnSetName` | 220, 100 | 80, 25 | Text: `Set name`. Size 11. |
| Text Input | `nameInput` | 20, 100 | 195, 25 | **Hidden by default** (uncheck Visible). Placeholder: `Your name`. |
| Button | `btnSaveName` | 220, 100 | 80, 25 | **Hidden by default**. Text: `Save`. Background: `#2d8659`, text white. |
| Label | `statsLabel` | 20, 140 | 280, 25 | Text: `🏅 0 badges · 📓 0 facts`. Background `#e6f1ea`, padding via size, centred text. |
| Label | `levelsHeader` | 20, 180 | 280, 25 | Text: `Choose a skill`. Bold. |
| Button | `btnCuriosity` | 20, 210 | 130, 55 | Text: `🔍 Curiosity`. Background: `#2d8659`, text colour: white. |
| Button | `btnStudy` | 170, 210 | 130, 55 | Text: `📚 Study Skills`. Background: `#2d8659`, text colour: white. |
| Button | `btnScientist` | 20, 275 | 130, 55 | Text: `🧠 Scientist`. Background: `#2d8659`, text colour: white. |
| Button | `btnLabSafety` | 170, 275 | 130, 55 | Text: `🧪 Lab Safety`. Background: `#2d8659`, text colour: white. |
| Button | `btnNotebook` | 20, 350 | 130, 35 | Text: `📓 Notebook`. Background: `#f3efe6`, text colour: `#1f2a24`. |
| Button | `btnCertificate` | 170, 350 | 130, 35 | Text: `🎓 Certificate`. Background: `#f3efe6`, text colour: `#1f2a24`. |

The `nameInput` and `btnSaveName` elements sit on top of `welcomeLabel` and `btnSetName` — they swap visibility when editing the name.

Tips:
- Click an element → set properties in the right panel.
- For background colour, use the colour picker or paste the hex.
- "Border radius" controls roundness — set it on the level buttons (try 12) for a polished look.

---

## 3. Screen: `screenCuriosity`

Add a new screen (Elements panel → **+ New Screen**), name it **`screenCuriosity`**.

### 3a. Background and structure

| Element | ID | Position | Size | Properties |
|---|---|---|---|---|
| Button | `btnBackCuriosity` | 10, 10 | 60, 25 | Text: `← Back`. Background: transparent. |
| Label | `levelTitle` | 80, 10 | 220, 30 | Text: `Curiosity: The Strange Specimen`. Bold, size 14. |
| Label | `introLabel` | 20, 45 | 280, 50 | Text: `Click each green spot to investigate the tardigrade, the way a biologist would.` Size 11, colour `#5a675f`. |

### 3b. The tardigrade

You have two options. Start with Option A, upgrade later.

**Option A — Emoji placeholder (fastest):**
- Drag a Label, ID `tardigradeArt`, position (60, 110), size (200, 200).
- Text: `🐻`, font size 130, text-align centre.

**Option B — Real image (better):**
- Click **Assets** at the top of the workspace → **Upload File** or **Choose Image**.
- Find a tardigrade image online (try Wikipedia Commons: search "Hypsibius dujardini" or "tardigrade") and upload it.
- Drag an Image element, ID `tardigradeArt`, position (60, 110), size (200, 200), set image to the asset you uploaded.

### 3c. Investigation hotspots

Add **5 small round buttons** positioned over the tardigrade. Each represents an investigation zone.

| ID | Position (x, y) | Notes |
|---|---|---|
| `zone1` | 230, 175 | The mouth — front of head |
| `zone2` | 145, 165 | Body / segmentation — middle |
| `zone3` | 130, 270 | Legs — bottom |
| `zone4` | 30, 110 | Environment — top-left corner |
| `zone5` | 145, 320 | Size scale — bottom centre |

For **all 5 hotspots**, set:
- Size: 30 × 30
- Text: `+`
- Background: `#2d8659`
- Text colour: white
- Font weight: bold, size 18
- Border radius: 999 (makes them round)

### 3d. Discovery panel

Below the tardigrade:

| Element | ID | Position | Size | Properties |
|---|---|---|---|---|
| Label | `progressLabel` | 20, 360 | 280, 20 | Text: `0 of 5 zones explored`. Size 11, bold. |
| Label | `factTitleLabel` | 20, 380 | 280, 18 | Text: ` ` (empty). Size 11, bold, colour `#1f6342`. |
| Label | `factTextLabel` | 20, 400 | 280, 30 | Text: `Click the green plus signs to investigate.` Size 11, colour `#5a675f`. |
| Button | `btnCompleteCuriosity` | 90, 415 | 140, 30 | Text: `Complete →`. Background: `#2d8659`, text white. **Hidden by default** (uncheck "Visible" in properties). |

---

## 3b. Screen: `screenStudy`

Add a new screen, name it **`screenStudy`**. This is the flashcard drill — multiple-choice cards, wrong answers stay in rotation, all 8 must be learned.

| Element | ID | Position | Size | Properties |
|---|---|---|---|---|
| Button | `btnBackStudy` | 10, 10 | 60, 25 | Text: `← Back`. Transparent bg. |
| Label | `studyTitle` | 80, 10 | 220, 30 | Text: `Study Skills: Flashcards`. Bold, size 14. |
| Label | `studyIntro` | 20, 45 | 280, 55 | Text: `Re-reading notes feels productive but doesn't stick. Active recall — testing yourself — beats it by ~50%. Try it.` Size 10, colour `#5a675f`. |
| Label | `studyProgress` | 20, 105 | 140, 20 | Text: `Card 1 of 8`. Size 11, bold. |
| Label | `studyScore` | 160, 105 | 140, 20 | Text: `Learned: 0/8`. Size 11, bold, text-align right. |
| Label | `cardQuestion` | 20, 135 | 280, 80 | Text: `Question shows here…`. Size 14, bold, text-align centre, background `#e6f1ea`, padding via size. |
| Button | `cardOption1` | 20, 225 | 280, 35 | Text: `Option A`. Size 12, background `#f3efe6`, text colour `#1f2a24`. |
| Button | `cardOption2` | 20, 270 | 280, 35 | Text: `Option B`. Size 12, background `#f3efe6`, text colour `#1f2a24`. |
| Button | `cardOption3` | 20, 315 | 280, 35 | Text: `Option C`. Size 12, background `#f3efe6`, text colour `#1f2a24`. |
| Label | `cardFeedback` | 20, 360 | 280, 60 | Text: ` `. Size 11, text-align centre, bold. **Hidden by default**. |
| Button | `btnCompleteStudy` | 80, 380 | 160, 35 | Text: `Complete →`. Background `#2d8659`, text white. **Hidden by default**. |

---

## 3c. Screen: `screenNotebook`

Add a new screen, name it **`screenNotebook`**. Paginated — one fact per page, prev/next navigation. Pulls facts from any level the player has finished.

| Element | ID | Position | Size | Properties |
|---|---|---|---|---|
| Button | `btnBackNotebook` | 10, 10 | 60, 25 | Text: `← Back`. Transparent bg. |
| Label | `notebookTitle` | 80, 10 | 220, 30 | Text: `📓 Field Notebook`. Bold, size 16. |
| Label | `notebookCounter` | 20, 55 | 280, 20 | Text: `Fact 1 of 1`. Size 11, bold, text-align centre. |
| Label | `notebookSource` | 20, 90 | 280, 20 | Text: `From: …`. Size 10, bold, colour `#1f6342`, text-align centre. |
| Label | `notebookFact` | 20, 130 | 280, 200 | Text: ` `. Size 14, padding via size, background `#f3efe6`, text-align centre. |
| Button | `btnPrevFact` | 20, 350 | 130, 40 | Text: `← Previous`. Background `#f3efe6`, text colour `#1f2a24`. |
| Button | `btnNextFact` | 170, 350 | 130, 40 | Text: `Next →`. Background `#f3efe6`, text colour `#1f2a24`. |
| Label | `notebookEmpty` | 20, 200 | 280, 60 | Text: `📓 No facts yet — finish a level to fill your notebook.`. Size 12, text-align centre, colour `#999`. **Hidden by default**. |

---

## 3d. Screen: `screenScientist`

Add a new screen, name it **`screenScientist`**. A research-paper-level clinical trial design challenge — 8 stages covering pre-registration, informed consent, power analysis, randomisation, blinding, equipoise, multiple-comparison correction, and publication ethics.

| Element | ID | Position | Size | Properties |
|---|---|---|---|---|
| Button | `btnBackScientist` | 10, 10 | 60, 25 | Text: `← Back`. Transparent bg. |
| Label | `scientistTitle` | 80, 10 | 220, 30 | Text: `Research Trial Design`. Bold, size 13. |
| Label | `scientistIntro` | 20, 45 | 280, 38 | Text: `Phase 2 clinical trial: new antibiotic for MRSA. Make the right calls — methodology AND ethics.`. Size 10, colour `#5a675f`. |
| Label | `scientistProgress` | 20, 88 | 280, 18 | Text: `Stage 1 of 8`. Bold, size 11, text-align centre. |
| Label | `scientistQuestion` | 20, 110 | 280, 75 | Text: `Question shows here…`. Bold, size 11, text-align centre, background `#e6f1ea`, padding via size. |
| Button | `scOption1` | 20, 192 | 280, 38 | Text: `Option A`. Size 10, background `#f3efe6`, text colour `#1f2a24`. |
| Button | `scOption2` | 20, 235 | 280, 38 | Text: `Option B`. Size 10, background `#f3efe6`, text colour `#1f2a24`. |
| Button | `scOption3` | 20, 278 | 280, 38 | Text: `Option C`. Size 10, background `#f3efe6`, text colour `#1f2a24`. |
| Button | `scOption4` | 20, 321 | 280, 38 | Text: `Option D`. Size 10, background `#f3efe6`, text colour `#1f2a24`. |
| Label | `scientistFeedback` | 20, 365 | 280, 70 | Text: ` `. Size 10, text-align centre, bold. **Hidden by default**. |
| Button | `btnCompleteScientist` | 80, 365 | 160, 35 | Text: `Complete →`. Background `#2d8659`, text white. **Hidden by default**. |

---

## 4. The code

Switch to **Code Mode** and paste this entire block. It handles the home screen, the Curiosity level, and cloud-save persistence.

```javascript
// ============================================================
// Biology Skills Game — App Lab version
// ============================================================
// IMPORTANT: App Lab does NOT support browser alert() or prompt().
// Use UI elements (Text Input, hide/show, flashStats) instead.

// ---- State ----
var playerName = "Young Biologist";
var notebook = [];   // array of { fact, source }
var badges = [];     // array of level IDs ("curiosity", "study", "lab-safety", ...)
var investigatedZones = [];
var studyDeck = [];      // indices of cards still to learn
var studyLearned = [];   // indices of cards already learned
var currentCard = null;  // index of card currently shown
var scientistStage = 0;  // current stage of experimental design
var currentFactIdx = 0;  // notebook page
var statsTimeout = null;

// ---- Study skills data ----
var STUDY_CARDS = [
  { q: "Which organelle is the powerhouse of the cell?",
    options: ["Nucleus", "Mitochondria", "Ribosome"], correct: 1,
    fact: "Mitochondria produce ATP, the cell's energy currency." },
  { q: "What process do plants use to convert light into food?",
    options: ["Respiration", "Photosynthesis", "Transpiration"], correct: 1,
    fact: "Photosynthesis converts light energy into chemical energy stored in glucose." },
  { q: "What is the building block (monomer) of proteins?",
    options: ["Glucose", "Nucleotides", "Amino acids"], correct: 2,
    fact: "Proteins are chains of amino acids folded into specific 3D shapes." },
  { q: "Which blood cells fight infection?",
    options: ["Red blood cells", "White blood cells", "Platelets"], correct: 1,
    fact: "White blood cells (leukocytes) defend the body against pathogens." },
  { q: "What molecule carries genetic information in cells?",
    options: ["DNA", "Lipids", "ATP"], correct: 0,
    fact: "DNA stores genetic instructions in sequences of A, T, G, C." },
  { q: "What is the basic unit of heredity?",
    options: ["Cell", "Chromosome", "Gene"], correct: 2,
    fact: "A gene is a sequence of DNA that codes for a specific protein or function." },
  { q: "Which kingdom do mushrooms belong to?",
    options: ["Plantae", "Fungi", "Protista"], correct: 1,
    fact: "Fungi are decomposers — neither plant nor animal." },
  { q: "What is the process of dividing one cell into two identical cells?",
    options: ["Meiosis", "Mitosis", "Fertilisation"], correct: 1,
    fact: "Mitosis creates two genetically identical cells from one parent cell." },
];

// ---- Think Like a Scientist data (research-paper level) ----
// Scenario: Phase 2 clinical trial for a new antibiotic to treat MRSA infections
var SCIENTIST_STAGES = [
  {
    title: "Pre-registration",
    q: "Before recruiting any patients, what must you do?",
    options: [
      "Start collecting data — figure out the analysis plan based on what you find",
      "Pre-register the hypothesis, sample size, and analysis plan before any data is seen",
      "Run a 5-patient pilot study to decide what direction to take",
      "Apply for funding first — ethics paperwork can come later"
    ],
    correct: 1,
    explainCorrect: "Pre-registration commits you to your hypothesis and analysis BEFORE seeing data — preventing p-hacking and HARKing (Hypothesizing After Results are Known).",
    explainWrong: "Choosing analyses after seeing data is p-hacking — it inflates false positive rates massively. IRB ethics approval and pre-registration are non-negotiable preconditions.",
    fact: "Pre-registration commits a study's hypothesis and analysis plan before data collection — preventing p-hacking and HARKing."
  },
  {
    title: "Informed Consent",
    q: "Patients will receive an unproven antibiotic. What is required?",
    options: [
      "Verbal consent witnessed by a nurse",
      "Hospital administrator signs on patients' behalf",
      "Written informed consent + IRB approval + right to withdraw at any time",
      "No consent needed — it's medical treatment"
    ],
    correct: 2,
    explainCorrect: "Research ethics require written informed consent: full risk disclosure, voluntary, with the right to withdraw — and prior IRB approval.",
    explainWrong: "Verbal consent isn't sufficient for clinical trials. Substitute consent only applies in narrow cases. Research is not the same as standard care — explicit consent is mandatory.",
    fact: "Informed consent in research means written, voluntary, with full risk disclosure, the right to withdraw, and prior IRB approval."
  },
  {
    title: "Sample Size (Power Analysis)",
    q: "Previous data suggests cure rate may rise from 70% to 80%. With α=0.05 and 80% power, your sample size per arm should be...",
    options: [
      "About 30 — keep it small and quick",
      "About 313 — calculated from a power analysis to detect a 10-percentage-point difference",
      "1000+ — bigger is always better",
      "However many you can recruit in 6 months"
    ],
    correct: 1,
    explainCorrect: "Sample size comes from a power analysis based on expected effect size, α (false-positive rate), and power (true-positive rate). It is justified, not guessed.",
    explainWrong: "Underpowered studies miss real effects (n=30 gives <30% power here). Oversized studies needlessly expose more participants to risk. Convenience samples have no statistical justification.",
    fact: "Sample size must come from a power analysis — too small misses real effects, too large needlessly exposes participants to risk."
  },
  {
    title: "Randomisation",
    q: "How should patients be assigned to drug vs control?",
    options: [
      "First half to drug, second half to control",
      "Whichever arm is currently emptier",
      "Doctors choose based on patient prognosis",
      "Computer-generated random allocation, stratified by infection severity, with concealed assignment"
    ],
    correct: 3,
    explainCorrect: "Stratified random allocation with concealed assignment ensures groups are comparable on key variables and prevents selection bias.",
    explainWrong: "Time-block, predictable, or clinician-chosen allocation all introduce bias. The classic example: sicker patients get the new drug, results look terrible (or great) for reasons unrelated to the drug.",
    fact: "Stratified random allocation with concealed assignment ensures comparable groups and prevents selection bias."
  },
  {
    title: "Blinding",
    q: "Who should be blinded to which arm each patient is in?",
    options: [
      "Just the patients",
      "Just the doctors evaluating outcomes",
      "Patients, treating clinicians, outcome assessors, AND data analysts",
      "Nobody — transparency is best in research"
    ],
    correct: 2,
    explainCorrect: "Quadruple-blinding removes bias from expectation and observation effects at every stage — patient response, clinician decisions, outcome scoring, and analyst choices.",
    explainWrong: "Knowing the arm contaminates everything. Patients who know they're untreated have different placebo responses. Doctors evaluate outcomes differently. Even analysts unconsciously make biased choices.",
    fact: "Blinding patients, clinicians, outcome assessors, and analysts removes bias from expectation and observation effects."
  },
  {
    title: "Control Group (Equipoise)",
    q: "MRSA can be fatal. The current standard antibiotic cures 70% of cases. What should the control arm receive?",
    options: [
      "Placebo — no antibiotic at all",
      "Half placebo, half standard antibiotic",
      "Healthy volunteers as comparison",
      "The current standard antibiotic"
    ],
    correct: 3,
    explainCorrect: "Clinical equipoise: when an effective treatment exists for a serious condition, it is unethical to use a placebo. Compare against current best practice.",
    explainWrong: "Withholding effective treatment from a serious infection violates clinical equipoise — you cannot ethically randomise patients to a treatment you know is worse. Healthy volunteers don't have MRSA, so the comparison is meaningless.",
    fact: "Clinical equipoise: when an effective treatment exists, it is unethical to use a placebo control. Compare against the standard of care."
  },
  {
    title: "Multiple Comparisons",
    q: "You measured 20 different outcomes. Outcome #14 is significant (p=0.04). What now?",
    options: [
      "Publish that result — it is statistically significant",
      "Report all 20 outcomes and apply multiple-comparison correction (e.g. Bonferroni)",
      "Re-design the next trial focused on outcome #14",
      "Try different statistical tests until the result is robust"
    ],
    correct: 1,
    explainCorrect: "Testing 20 things at p<0.05 means you'd expect ~1 false positive by chance. Pre-specify a primary outcome; correct for multiple comparisons on secondary outcomes.",
    explainWrong: "Cherry-picking the one 'significant' result from 20 tests is exactly what publication bias is built on. Building the next trial on a likely false positive doubles down. Trying tests until one 'works' is p-hacking.",
    fact: "Testing multiple outcomes inflates false positive rates — the primary outcome must be pre-specified and corrections (Bonferroni, FDR) applied."
  },
  {
    title: "Publishing Nulls",
    q: "Final analysis: no significant difference between drug and standard care. What do you do?",
    options: [
      "Don't publish — null results aren't interesting",
      "Publish — null results are essential to prevent publication bias",
      "Run more analyses on subgroups until something turns up",
      "Re-run the trial on younger patients only"
    ],
    correct: 1,
    explainCorrect: "Publishing null results is an ethical obligation. Selective publication of only positive results distorts the evidence base, harms patients, and wastes resources.",
    explainWrong: "Hiding nulls IS publication bias — it makes treatments look more effective than they are. Subgroup hunting and 'salvage' re-runs are p-hacking. The trial answered its question; report it honestly.",
    fact: "Publishing null results is an ethical obligation — selective publication distorts the scientific literature and harms patients."
  }
];

// ---- Curiosity level data ----
var CURIOSITY_ZONES = [
  { id: "zone1", label: "The mouth & stylets",
    reply: "Tardigrades pierce plant cells with sharp stylets and suck out the contents.",
    fact: "Tardigrades feed by piercing cells with stylets and sucking out their contents." },
  { id: "zone2", label: "Body & segmentation",
    reply: "Their segmented body and 8 legs place them close to arthropods and velvet worms.",
    fact: "Tardigrades are most closely related to arthropods and velvet worms." },
  { id: "zone3", label: "Legs & claws",
    reply: "Eight stubby legs end in tiny claws, perfect for clambering through moss.",
    fact: "Tardigrades have eight legs ending in claws, used to grip moss and soil." },
  { id: "zone4", label: "Survival in extremes",
    reply: "They survive boiling, freezing, vacuum and radiation by entering cryptobiosis.",
    fact: "Tardigrades survive extremes by entering cryptobiosis." },
  { id: "zone5", label: "How big is it?",
    reply: "Just 0.05 to 1.2 mm long — invisible to the naked eye.",
    fact: "Adult tardigrades are 0.05 to 1.2 mm long, invisible without a microscope." },
];

// ---- Cloud save / load ----
function loadState() {
  getKeyValue("playerName", function(value) {
    if (value) {
      playerName = value;
      setText("welcomeLabel", "Welcome, " + playerName);
    }
  });
  getKeyValue("notebook", function(value) {
    if (value) notebook = JSON.parse(value);
    refreshStats();
  });
  getKeyValue("badges", function(value) {
    if (value) badges = JSON.parse(value);
    refreshStats();
  });
}

function saveState() {
  setKeyValue("playerName", playerName);
  setKeyValue("notebook", JSON.stringify(notebook));
  setKeyValue("badges", JSON.stringify(badges));
}

function refreshStats() {
  setText("statsLabel", "🏅 " + badges.length + " badges · 📓 " + notebook.length + " facts");
}

// Briefly show a message in statsLabel, then revert. Replaces alert() for short feedback.
function flashStats(message) {
  if (statsTimeout) {
    clearTimeout(statsTimeout);
  }
  setText("statsLabel", message);
  statsTimeout = setTimeout(refreshStats, 3500);
}

// ---- Name editing (replaces prompt) ----
// Click "Set name" -> hide welcome+setName, show input+save (with current name pre-filled)
// Click "Save"    -> read input, save, hide input+save, show welcome+setName

onEvent("btnSetName", "click", function() {
  setText("nameInput", playerName);
  hideElement("welcomeLabel");
  hideElement("btnSetName");
  showElement("nameInput");
  showElement("btnSaveName");
});

onEvent("btnSaveName", "click", function() {
  var name = getText("nameInput");
  if (name && name.length > 0) {
    playerName = name;
    setText("welcomeLabel", "Welcome, " + playerName);
    saveState();
  }
  hideElement("nameInput");
  hideElement("btnSaveName");
  showElement("welcomeLabel");
  showElement("btnSetName");
});

// ---- Welcome screen ----
onEvent("btnStart", "click", function() {
  setScreen("screenHome");
});

// ---- Home: navigation ----
onEvent("btnCuriosity", "click", function() {
  resetCuriosity();
  setScreen("screenCuriosity");
});

onEvent("btnStudy", "click", function() {
  resetStudy();
  setScreen("screenStudy");
});

onEvent("btnScientist", "click", function() {
  resetScientist();
  setScreen("screenScientist");
});

onEvent("btnLabSafety", "click", function() {
  flashStats("🧪 Lab Safety — coming soon!");
});

onEvent("btnNotebook", "click", function() {
  currentFactIdx = 0;
  renderNotebook();
  setScreen("screenNotebook");
});

onEvent("btnCertificate", "click", function() {
  if (badges.length === 0) {
    flashStats("🎓 Earn at least one badge first!");
  } else {
    flashStats("🎓 " + badges.length + "/13 badges earned (certificate screen coming soon)");
  }
});

// ---- Curiosity level ----
function resetCuriosity() {
  investigatedZones = [];
  setText("progressLabel", "0 of 5 zones explored");
  setText("factTitleLabel", "");
  setText("factTextLabel", "Click the green plus signs to investigate.");
  hideElement("btnCompleteCuriosity");
  for (var i = 0; i < CURIOSITY_ZONES.length; i++) {
    setText(CURIOSITY_ZONES[i].id, "+");
    setProperty(CURIOSITY_ZONES[i].id, "background-color", "#2d8659");
  }
}

// Wire each hotspot button (runs once at app start)
for (var i = 0; i < CURIOSITY_ZONES.length; i++) {
  (function(zone) {
    onEvent(zone.id, "click", function() {
      investigateZone(zone);
    });
  })(CURIOSITY_ZONES[i]);
}

function investigateZone(zone) {
  if (investigatedZones.indexOf(zone.id) !== -1) return;
  investigatedZones.push(zone.id);

  setText(zone.id, "✓");
  setProperty(zone.id, "background-color", "#1f6342");

  setText("factTitleLabel", zone.label);
  setText("factTextLabel", zone.reply);
  setText("progressLabel", investigatedZones.length + " of 5 zones explored");

  // Add to notebook (avoid duplicates)
  var alreadyHave = false;
  for (var i = 0; i < notebook.length; i++) {
    if (notebook[i].fact === zone.fact) { alreadyHave = true; break; }
  }
  if (!alreadyHave) notebook.push({ fact: zone.fact, source: "curiosity" });

  if (investigatedZones.length === CURIOSITY_ZONES.length) {
    showElement("btnCompleteCuriosity");
  }
}

onEvent("btnCompleteCuriosity", "click", function() {
  if (badges.indexOf("curiosity") === -1) {
    badges.push("curiosity");
  }
  saveState();
  setScreen("screenHome");
  refreshStats();
  flashStats("🔍 Curiosity badge earned! +5 facts in your notebook.");
});

onEvent("btnBackCuriosity", "click", function() {
  setScreen("screenHome");
});

// ---- Study skills level (flashcard drill) ----
function resetStudy() {
  studyDeck = [];
  studyLearned = [];
  for (var i = 0; i < STUDY_CARDS.length; i++) studyDeck.push(i);
  hideElement("btnCompleteStudy");
  hideElement("cardFeedback");
  showElement("cardOption1");
  showElement("cardOption2");
  showElement("cardOption3");
  drawNextCard();
}

function drawNextCard() {
  if (studyDeck.length === 0) {
    setText("cardQuestion", "🎉 All 8 cards mastered!");
    hideElement("cardOption1");
    hideElement("cardOption2");
    hideElement("cardOption3");
    showElement("btnCompleteStudy");
    setText("studyProgress", "All cards done");
    setText("studyScore", "Learned: 8/8");
    return;
  }
  // Pick random card from remaining deck
  var pos = Math.floor(Math.random() * studyDeck.length);
  currentCard = studyDeck[pos];
  var card = STUDY_CARDS[currentCard];
  setText("cardQuestion", card.q);
  setText("cardOption1", card.options[0]);
  setText("cardOption2", card.options[1]);
  setText("cardOption3", card.options[2]);
  setProperty("cardOption1", "background-color", "#f3efe6");
  setProperty("cardOption2", "background-color", "#f3efe6");
  setProperty("cardOption3", "background-color", "#f3efe6");
  setText("studyProgress", "Card " + (studyLearned.length + 1) + " of " + STUDY_CARDS.length);
  setText("studyScore", "Learned: " + studyLearned.length + "/" + STUDY_CARDS.length);
  hideElement("cardFeedback");
}

function answerCard(optionIdx) {
  if (currentCard === null) return;
  var card = STUDY_CARDS[currentCard];
  var btnId = "cardOption" + (optionIdx + 1);
  if (optionIdx === card.correct) {
    setProperty(btnId, "background-color", "#2d8659");
    setText("cardFeedback", "✓ Correct! " + card.fact);
    showElement("cardFeedback");
    var deckPos = studyDeck.indexOf(currentCard);
    if (deckPos !== -1) studyDeck.splice(deckPos, 1);
    if (studyLearned.indexOf(currentCard) === -1) studyLearned.push(currentCard);
    var alreadyHave = false;
    for (var i = 0; i < notebook.length; i++) {
      if (notebook[i].fact === card.fact) { alreadyHave = true; break; }
    }
    if (!alreadyHave) notebook.push({ fact: card.fact, source: "study" });
    setTimeout(drawNextCard, 1800);
  } else {
    setProperty(btnId, "background-color", "#c74a3c");
    setText("cardFeedback", "✗ Try again. Making mistakes is part of active recall — your brain learns from the correction.");
    showElement("cardFeedback");
    setTimeout(function() {
      setProperty(btnId, "background-color", "#f3efe6");
      hideElement("cardFeedback");
    }, 1800);
  }
}

onEvent("cardOption1", "click", function() { answerCard(0); });
onEvent("cardOption2", "click", function() { answerCard(1); });
onEvent("cardOption3", "click", function() { answerCard(2); });

onEvent("btnCompleteStudy", "click", function() {
  if (badges.indexOf("study") === -1) {
    badges.push("study");
  }
  saveState();
  setScreen("screenHome");
  refreshStats();
  flashStats("📚 Study Skills badge earned! +" + STUDY_CARDS.length + " facts in your notebook.");
});

onEvent("btnBackStudy", "click", function() {
  setScreen("screenHome");
});

// ---- Think Like a Scientist level ----
function resetScientist() {
  scientistStage = 0;
  hideElement("btnCompleteScientist");
  showElement("scOption1");
  showElement("scOption2");
  showElement("scOption3");
  showElement("scOption4");
  drawScientistStage();
}

function drawScientistStage() {
  if (scientistStage >= SCIENTIST_STAGES.length) {
    setText("scientistQuestion", "🎉 You designed a publishable trial. Methodology AND ethics — both essential.");
    setText("scientistProgress", "Complete");
    hideElement("scOption1");
    hideElement("scOption2");
    hideElement("scOption3");
    hideElement("scOption4");
    hideElement("scientistFeedback");
    showElement("btnCompleteScientist");
    return;
  }
  var stage = SCIENTIST_STAGES[scientistStage];
  setText("scientistProgress", "Stage " + (scientistStage + 1) + " of " + SCIENTIST_STAGES.length + ": " + stage.title);
  setText("scientistQuestion", stage.q);
  setText("scOption1", stage.options[0]);
  setText("scOption2", stage.options[1]);
  setText("scOption3", stage.options[2]);
  setText("scOption4", stage.options[3]);
  setProperty("scOption1", "background-color", "#f3efe6");
  setProperty("scOption2", "background-color", "#f3efe6");
  setProperty("scOption3", "background-color", "#f3efe6");
  setProperty("scOption4", "background-color", "#f3efe6");
  hideElement("scientistFeedback");
}

function answerScientist(optionIdx) {
  if (scientistStage >= SCIENTIST_STAGES.length) return;
  var stage = SCIENTIST_STAGES[scientistStage];
  var btnId = "scOption" + (optionIdx + 1);
  if (optionIdx === stage.correct) {
    setProperty(btnId, "background-color", "#2d8659");
    setText("scientistFeedback", "✓ " + stage.explainCorrect);
    showElement("scientistFeedback");
    var alreadyHave = false;
    for (var i = 0; i < notebook.length; i++) {
      if (notebook[i].fact === stage.fact) { alreadyHave = true; break; }
    }
    if (!alreadyHave) notebook.push({ fact: stage.fact, source: "scientist" });
    setTimeout(function() {
      scientistStage++;
      drawScientistStage();
    }, 2800);
  } else {
    setProperty(btnId, "background-color", "#c74a3c");
    setText("scientistFeedback", "✗ " + stage.explainWrong);
    showElement("scientistFeedback");
    setTimeout(function() {
      setProperty(btnId, "background-color", "#f3efe6");
      hideElement("scientistFeedback");
    }, 3000);
  }
}

onEvent("scOption1", "click", function() { answerScientist(0); });
onEvent("scOption2", "click", function() { answerScientist(1); });
onEvent("scOption3", "click", function() { answerScientist(2); });
onEvent("scOption4", "click", function() { answerScientist(3); });

onEvent("btnCompleteScientist", "click", function() {
  if (badges.indexOf("scientist") === -1) {
    badges.push("scientist");
  }
  saveState();
  setScreen("screenHome");
  refreshStats();
  flashStats("🧠 Think Like a Scientist badge earned!");
});

onEvent("btnBackScientist", "click", function() {
  setScreen("screenHome");
});

// ---- Notebook screen ----
function renderNotebook() {
  if (notebook.length === 0) {
    setText("notebookCounter", "");
    setText("notebookSource", "");
    setText("notebookFact", "");
    showElement("notebookEmpty");
    hideElement("btnPrevFact");
    hideElement("btnNextFact");
    return;
  }
  hideElement("notebookEmpty");
  showElement("btnPrevFact");
  showElement("btnNextFact");
  if (currentFactIdx >= notebook.length) currentFactIdx = notebook.length - 1;
  if (currentFactIdx < 0) currentFactIdx = 0;
  var fact = notebook[currentFactIdx];
  var sourceLabel = fact.source;
  if (fact.source === "curiosity") sourceLabel = "🔍 CURIOSITY";
  else if (fact.source === "study") sourceLabel = "📚 STUDY SKILLS";
  else if (fact.source === "scientist") sourceLabel = "🧠 SCIENTIST";
  else if (fact.source === "lab-safety") sourceLabel = "🧪 LAB SAFETY";
  setText("notebookCounter", "Fact " + (currentFactIdx + 1) + " of " + notebook.length);
  setText("notebookSource", "From: " + sourceLabel);
  setText("notebookFact", fact.fact);
}

onEvent("btnPrevFact", "click", function() {
  if (currentFactIdx > 0) {
    currentFactIdx--;
    renderNotebook();
  }
});

onEvent("btnNextFact", "click", function() {
  if (currentFactIdx < notebook.length - 1) {
    currentFactIdx++;
    renderNotebook();
  }
});

onEvent("btnBackNotebook", "click", function() {
  setScreen("screenHome");
});

// ---- Boot ----
setScreen("screenWelcome");  // Always open on the welcome screen, regardless of which screen was last edited
loadState();
```

---

## 5. Test it

1. Click **Run** in the top right.
2. Set your name → check the welcome label updates.
3. Click "Curiosity" → tardigrade screen appears.
4. Click each green `+` hotspot → it should turn into `✓` and a fact appears below.
5. After 5 zones, the "Complete →" button shows.
6. Click it → you're back on Home, the badge counter shows `🏅 1 badges · 📓 5 facts`.
7. Click "Notebook" → see your facts.
8. **Refresh the browser** → progress should still be there (cloud save working).

If a button does nothing, check its ID matches the code exactly (case-sensitive).

---

## 6. Adding the Lab Safety level

The pattern is the same. Build it like this:

1. **New screen** `screenLabSafety`.
2. **Background**: a single Image element showing a lab scene (or use coloured Rectangles if you don't have an image — App Lab lets you draw a "lab background" with a few labels/shapes).
3. **10 hotspot buttons** positioned over the scene, named `lab1` through `lab10`.
4. **Submit button**, **back button**, **feedback label**.
5. Add a `LAB_ITEMS` array with `{ id, hazard, label, explain, fact }` for each item.
6. Toggle a "flagged" state when each button is clicked (change background to `#c74a3c`).
7. On submit: count hits, misses, false flags. If perfect, award badge.

Use the data and copy from the webapp's `app.js` (`LAB_SAFETY` constant) to save typing.

---

## 7. Sharing

When the project works:

1. Click **Share** in the top right.
2. App Lab gives you a public URL anyone can open in a browser.
3. Optionally, click **Remix** to lock the version your judges/teachers see.

---

## 8. What's worth doing differently from the webapp

App Lab can't do everything the webapp does. Don't fight it. Specifically:

- **No CSS animations** — no flickering flame, no breathing tardigrade. Skip these.
- **No SVG illustrations** — use uploaded images or emoji.
- **Limited styling** — embrace App Lab's button/label look. It's clean, even if less polished than the webapp.
- **Cloud save is free** — better than the webapp's localStorage. Player progress follows them across devices.

---

## 9. Next steps

Once Lab Safety is built, the same pattern handles:

- **Notebook screen** — a Text Area showing all facts with their sources
- **Certificate screen** — Labels + a button that uses `setProperty` to swap visible badges
- **More levels** — each follows the Curiosity template (data array + hotspot buttons + reveal logic)

Reach for the webapp's `app.js` whenever you need exact wording or fact text.
