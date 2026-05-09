// === Persistent state ===
const STORAGE_KEY = 'biology-game-state-v1';

const state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        playerName: p.playerName || '',
        completed: new Set(p.completed || []),
        notebook: p.notebook || [],
        badges: p.badges || [],
      };
    }
  } catch (e) {}
  return { playerName: '', completed: new Set(), notebook: [], badges: [] };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    playerName: state.playerName,
    completed: [...state.completed],
    notebook: state.notebook,
    badges: state.badges,
  }));
}

function awardLevel(levelId, badgeIcon, badgeName, facts) {
  state.completed.add(levelId);
  if (!state.badges.find(b => b.id === levelId)) {
    state.badges.push({ id: levelId, icon: badgeIcon, name: badgeName });
  }
  facts.forEach(fact => {
    if (!state.notebook.find(n => n.fact === fact && n.source === levelId)) {
      state.notebook.push({ fact, source: levelId, date: new Date().toISOString() });
    }
  });
  saveState();
}

// === Level catalogue ===
const LEVELS = [
  { id: 'curiosity',     num: 1,  title: 'Curiosity',           sub: 'Ask the questions a biologist would ask.', icon: '🔍', available: true },
  { id: 'lab-safety',    num: 2,  title: 'Lab Safety',          sub: 'Spot every hazard before something catches fire.', icon: '🧪', available: true },
  { id: 'study',         num: 3,  title: 'Study Skills',        sub: 'Build a memory that sticks.', icon: '📚', available: false },
  { id: 'scientist',     num: 4,  title: 'Think Like a Scientist', sub: 'Design experiments that actually prove something.', icon: '🧠', available: false },
  { id: 'numerical',     num: 5,  title: 'Numerical Skills',    sub: 'Outbreak math, when numbers matter.', icon: '📊', available: false },
  { id: 'research',      num: 6,  title: 'Research',            sub: 'Tell good evidence from noise.', icon: '📑', available: false },
  { id: 'analytical',    num: 7,  title: 'Analytical Skills',   sub: 'Read what the data is really saying.', icon: '📈', available: false },
  { id: 'teamwork',      num: 8,  title: 'Teamwork',            sub: 'Pick the right team for the field.', icon: '🤝', available: false },
  { id: 'communication', num: 9,  title: 'Communication',       sub: 'Make a confused audience nod.', icon: '🎤', available: false },
  { id: 'crossover',     num: 10, title: 'Interdisciplinary',   sub: 'Solve a puzzle no single field can.', icon: '🧬', available: false },
  { id: 'ethics',        num: 11, title: 'Ethical Awareness',   sub: 'Decisions without easy answers.', icon: '⚖️', available: false },
  { id: 'career',        num: 12, title: 'Career Planning',     sub: 'Map a path through biology.', icon: '🗺️', available: false },
  { id: 'data-ai',       num: 13, title: 'Data Science & AI',   sub: 'Train a model and see where it goes wrong.', icon: '🤖', available: false },
];

// === Level data ===
const CURIOSITY = {
  art: 'assets/tardigrade.jpg',
  intro: `You found this microscopic creature in moss on a wall. Under the microscope it looks like a chubby, eight-legged bear — a <em>tardigrade</em>, or "water bear". <strong>Click each green spot to investigate, the way a biologist would.</strong>`,
  // x, y are percentages of the specimen stage
  zones: [
    { id: 'mouth', x: 68, y: 26, label: 'The mouth & stylets',
      reply: 'Tardigrades pierce plant cells, algae, and tiny invertebrates with sharp stylets, then suck out the contents.',
      fact: 'Tardigrades feed by piercing cells with stylets and sucking out their contents.' },
    { id: 'body', x: 60, y: 46, label: 'Body & segmentation',
      reply: 'The segmented body and eight legs place tardigrades close to arthropods (insects, spiders) and velvet worms.',
      fact: 'Tardigrades are most closely related to arthropods and velvet worms.' },
    { id: 'legs', x: 42, y: 64, label: 'Legs & claws',
      reply: 'Eight stubby legs end in tiny claws — perfect for clambering through moss, soil, and the thin water film around plants.',
      fact: 'Tardigrades have eight legs ending in claws, used to grip moss and soil.' },
    { id: 'env', x: 12, y: 12, label: 'The environments around it',
      reply: 'Tardigrades survive boiling, freezing, vacuum, and radiation by entering cryptobiosis — losing almost all their water and shutting down metabolism.',
      fact: 'Tardigrades survive boiling, freezing, vacuum, and radiation by entering cryptobiosis.' },
    { id: 'scale', x: 30, y: 80, label: 'How big is it?',
      reply: 'Adults are 0.05 to 1.2 millimetres long — invisible without a microscope, which is exactly how this one stayed hidden in the moss.',
      fact: 'Adult tardigrades are 0.05 to 1.2 mm long, invisible without a microscope.' },
  ],
};

const LAB_SAFETY = {
  art: '🥽',
  intro: `You walk into the school lab before a practical. Several things are wrong with this scene. <strong>Click every hazard you can spot, then submit.</strong>`,
  // x, y are percentages of the scene
  items: [
    { id: 'flame',        x: 30, y: 47, emoji: '🔥', cls: 'flame', label: 'Lit Bunsen burner left unattended', hazard: true,
      explain: 'A naked flame must never be left unattended — especially with chemicals nearby.' },
    { id: 'sandwich',     x: 14, y: 49, emoji: '🥪', label: 'Sandwich on the lab bench', hazard: true,
      explain: 'No food in the lab — it can be contaminated by chemicals, or you can ingest something dangerous.' },
    { id: 'bottle',       x: 46, y: 49, emoji: '🧴', label: 'Unlabelled bottle of clear liquid', hazard: true,
      explain: 'Every container must be clearly labelled. An unknown chemical is a hidden hazard.' },
    { id: 'cup',          x: 90, y: 49, emoji: '🥤', label: 'Drink left on the workbench', hazard: true,
      explain: 'Drinks in the lab can be contaminated, or knocked into experiments.' },
    { id: 'spill',        x: 25, y: 87, emoji: '💧', cls: 'puddle', label: 'Wet spill on the floor with no warning', hazard: true,
      explain: 'Spills are slip hazards and may be corrosive. Mark them and clean up immediately.' },
    { id: 'cable',        x: 58, y: 92, emoji: '🔌', label: 'Frayed power cable across the floor', hazard: true,
      explain: 'Damaged cables are an electrical and fire risk. Tag out and replace before use.' },
    { id: 'firstaid',     x: 80, y: 14, emoji: '🩹', label: 'First aid kit mounted on the wall', hazard: false,
      explain: 'A visible, accessible first aid kit is part of a safe lab.' },
    { id: 'goggles',      x: 64, y: 49, emoji: '🥽', label: 'Safety goggles ready on the bench', hazard: false,
      explain: 'Eye protection within easy reach — exactly where it should be.' },
    { id: 'rack',         x: 78, y: 47, emoji: '🗄️', label: 'Chemicals stored upright in the correct rack', hazard: false,
      explain: 'Properly stored chemicals are not a hazard — this is good practice.' },
    { id: 'extinguisher', x: 6,  y: 80, emoji: '🧯', label: 'Fire extinguisher in reach', hazard: false,
      explain: 'Easily reachable fire safety equipment is required in every lab.' },
  ],
};

// === Routing ===
function navigate(hash) { window.location.hash = hash; }

function router() {
  const hash = window.location.hash.slice(1) || 'home';
  const [page, ...args] = hash.split('/');
  const root = document.getElementById('app');
  root.innerHTML = '';
  switch (page) {
    case 'level':       renderLevel(args[0], root); break;
    case 'notebook':    renderNotebook(root); break;
    case 'certificate': renderCertificate(root); break;
    default:            renderHome(root);
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', router);

// === Helpers ===
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') node.className = v;
    else if (k === 'html') node.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) node.setAttribute(k, v);
  });
  children.flat().forEach(c => {
    if (c == null || c === false) return;
    node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  });
  return node;
}

function topbar() {
  const name = state.playerName || 'Young Biologist';
  return el('div', { class: 'topbar' },
    el('div', { class: 'brand', onclick: () => navigate('home') },
      el('span', { class: 'brand-mark' }, '🧬'),
      el('span', {}, 'Skills for Success in Biology')),
    el('div', { class: 'topbar-actions' },
      el('button', { class: 'player-pill', onclick: askForName },
        el('span', {}, '👤'),
        el('span', {}, name)),
      el('button', { class: 'btn-ghost btn', onclick: () => navigate('notebook') },
        '📓 Notebook (' + state.notebook.length + ')'),
    )
  );
}

function askForName() {
  const backdrop = el('div', { class: 'modal-backdrop' });
  const input = el('input', { type: 'text', placeholder: 'Your name', value: state.playerName });
  const close = () => backdrop.remove();
  const save = () => {
    state.playerName = input.value.trim();
    saveState();
    close();
    router();
  };
  const modal = el('div', { class: 'modal' },
    el('h2', {}, 'What should we call you?'),
    el('p', {}, 'Your name will appear on your final certificate.'),
    input,
    el('div', { class: 'modal-actions' },
      el('button', { class: 'btn btn-ghost', onclick: close }, 'Cancel'),
      el('button', { class: 'btn btn-primary', onclick: save }, 'Save'),
    )
  );
  backdrop.appendChild(modal);
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') save(); });
  document.body.appendChild(backdrop);
  setTimeout(() => input.focus(), 0);
}

// === Home ===
function renderHome(root) {
  const page = el('div', { class: 'page' });
  page.appendChild(topbar());

  page.appendChild(el('section', { class: 'hero' },
    el('span', { class: 'eyebrow' }, 'Cambridge Biology Challenge'),
    el('h1', {}, 'What does it take to succeed in biology?'),
    el('p', { class: 'lede' }, 'Thirteen levels, thirteen skills. Earn a badge for each, collect facts in your notebook, and finish with a certificate that says you can think like a biologist.')
  ));

  const totalLevels = LEVELS.length;
  page.appendChild(el('div', { class: 'stats' },
    el('div', { class: 'stat' },
      el('div', { class: 'stat-icon' }, '🏅'),
      el('div', {},
        el('div', { class: 'stat-num' }, String(state.badges.length)),
        el('div', { class: 'stat-label' }, 'Badges earned of ' + totalLevels))),
    el('div', { class: 'stat' },
      el('div', { class: 'stat-icon' }, '📓'),
      el('div', {},
        el('div', { class: 'stat-num' }, String(state.notebook.length)),
        el('div', { class: 'stat-label' }, 'Facts in your notebook'))),
    el('div', { class: 'stat' },
      el('div', { class: 'stat-icon' }, '🎓'),
      el('div', {},
        el('div', { class: 'stat-num' }, state.completed.size === totalLevels ? 'Ready' : '—'),
        el('div', { class: 'stat-label' }, 'Final certificate')))
  ));

  page.appendChild(el('div', { class: 'section-head' },
    el('h2', {}, 'The skill levels'),
    el('span', { class: 'hint' }, 'Two levels are playable — the rest unlock as the game grows.')));

  const grid = el('div', { class: 'level-grid' });
  LEVELS.forEach(level => {
    const done = state.completed.has(level.id);
    const locked = !level.available;
    const card = el('button', {
      class: 'level-card' + (done ? ' completed' : '') + (locked ? ' locked' : ''),
      onclick: () => { if (!locked) navigate('level/' + level.id); },
      disabled: locked,
    },
      el('div', { class: 'level-card-head' },
        el('div', { class: 'level-icon' }, done ? '✓' : level.icon),
        el('div', { class: 'level-meta' },
          el('div', { class: 'level-num' }, 'Level ' + level.num),
          el('div', { class: 'level-title' }, level.title))),
      el('div', { class: 'level-sub' }, level.sub),
      el('div', { class: 'level-status ' + (done ? 'done' : locked ? 'locked' : 'ready') },
        done ? '★ Badge earned' : locked ? '🔒 Coming soon' : '▶ Start level')
    );
    grid.appendChild(card);
  });
  page.appendChild(grid);

  if (state.badges.length > 0) {
    page.appendChild(el('div', { class: 'section-head', style: 'margin-top: 36px;' },
      el('h2', {}, 'Your collection'),
      el('a', { class: 'btn btn-ghost', href: '#certificate' }, 'View certificate →')));
    const badgeWrap = el('div', { class: 'cert-badges', style: 'justify-content: flex-start;' });
    state.badges.forEach(b => {
      badgeWrap.appendChild(el('span', { class: 'cert-badge' }, b.icon + ' ' + b.name));
    });
    page.appendChild(badgeWrap);
  }

  root.appendChild(page);
}

// === Level dispatcher ===
function renderLevel(id, root) {
  const level = LEVELS.find(l => l.id === id);
  if (!level || !level.available) {
    navigate('home');
    return;
  }
  const page = el('div', { class: 'page' });
  page.appendChild(topbar());
  page.appendChild(el('div', { class: 'level-header' },
    el('div', { class: 'level-icon' }, level.icon),
    el('div', {},
      el('div', { class: 'level-num' }, 'Level ' + level.num),
      el('h1', {}, level.title),
      el('div', { class: 'level-sub' }, level.sub)),
  ));

  const sceneHost = el('div');
  page.appendChild(sceneHost);
  root.appendChild(page);

  if (id === 'curiosity') renderCuriosity(sceneHost);
  else if (id === 'lab-safety') renderLabSafety(sceneHost);
}

// === Level: Curiosity (visual investigation) ===
function renderCuriosity(host) {
  const investigated = new Set();
  const discoveries = [];

  const scene = el('div', { class: 'scene' });
  scene.appendChild(el('div', { class: 'intro' },
    el('div', { class: 'intro-art' }, el('img', { src: CURIOSITY.art, alt: 'Tardigrade', style: 'width: 100%; height: 100%; object-fit: cover; border-radius: 14px;' })),
    el('div', { class: 'intro-text' },
      el('h2', {}, 'The Strange Specimen'),
      el('p', { html: CURIOSITY.intro }))));

  const layout = el('div', { class: 'investigation' });

  const stage = el('div', { class: 'specimen-stage' });
  stage.appendChild(el('img', { src: CURIOSITY.art, class: 'specimen-img', alt: 'Tardigrade under a light microscope' }));

  // Environment hint icons (still emoji until images arrive)
  stage.appendChild(el('span', { class: 'env-hint cold' }, '❄️'));
  stage.appendChild(el('span', { class: 'env-hint heat' }, '☀️'));
  stage.appendChild(el('span', { class: 'env-hint water' }, '💧'));
  stage.appendChild(el('span', { class: 'env-hint space' }, '🌌'));

  CURIOSITY.zones.forEach(zone => {
    const btn = el('button', {
      class: 'hot pulse',
      'data-zone': zone.id,
      style: `left: ${zone.x}%; top: ${zone.y}%;`,
      onclick: () => investigate(zone),
    }, '+');
    stage.appendChild(btn);
  });

  layout.appendChild(stage);

  const meta = el('div', { class: 'investigation-meta' },
    el('div', { class: 'label' }, 'Investigation progress'),
    el('div', { class: 'count' }, '0 of ' + CURIOSITY.zones.length + ' zones explored'));

  const placeholder = el('div', { class: 'placeholder' }, 'Click the green plus signs on the specimen to investigate. Each one reveals something a biologist would want to know.');
  const list = el('div');
  const discoveriesPanel = el('div', { class: 'discoveries' },
    el('div', { class: 'discoveries-title' }, 'Field notes'),
    placeholder,
    list,
  );

  const doneBtn = el('button', {
    class: 'btn btn-primary',
    disabled: true,
    onclick: () => completeCuriosity(discoveries),
  }, 'Complete investigation →');

  const panel = el('div', { class: 'investigation-panel' }, meta, discoveriesPanel, doneBtn);
  layout.appendChild(panel);
  scene.appendChild(layout);
  host.appendChild(scene);

  function investigate(zone) {
    if (investigated.has(zone.id)) return;
    investigated.add(zone.id);
    discoveries.push(zone.fact);

    const btn = stage.querySelector(`[data-zone="${zone.id}"]`);
    btn.classList.add('investigated');
    btn.classList.remove('pulse');
    btn.textContent = '✓';

    meta.querySelector('.count').textContent = investigated.size + ' of ' + CURIOSITY.zones.length + ' zones explored';
    placeholder.style.display = 'none';

    const card = el('div', { class: 'discovery' },
      el('div', { class: 'who' }, zone.label),
      el('div', {}, zone.reply));
    list.insertBefore(card, list.firstChild);

    if (investigated.size === CURIOSITY.zones.length) {
      doneBtn.disabled = false;
    }
  }
}

function completeCuriosity(facts) {
  awardLevel('curiosity', '🔍', 'Curiosity', facts);
  const root = document.getElementById('app');
  root.innerHTML = '';
  const page = el('div', { class: 'page' });
  page.appendChild(topbar());
  page.appendChild(el('div', { class: 'result' },
    el('div', { class: 'result-badge' }, '🔍'),
    el('h2', {}, 'Curiosity badge earned!'),
    el('p', { class: 'summary' }, 'You asked the questions a biologist would ask — and you have ' + facts.length + ' new facts in your notebook to prove it.'),
    el('div', { class: 'result-actions' },
      el('button', { class: 'btn btn-secondary', onclick: () => navigate('notebook') }, '📓 Open notebook'),
      el('button', { class: 'btn btn-primary', onclick: () => navigate('home') }, 'Continue →'))
  ));
  root.appendChild(page);
}

// === Level: Lab Safety (illustrated scene) ===
function renderLabSafety(host) {
  const flagged = new Set();
  let revealed = false;

  const scene = el('div', { class: 'scene' });
  scene.appendChild(el('div', { class: 'intro' },
    el('div', { class: 'intro-art' }, LAB_SAFETY.art),
    el('div', { class: 'intro-text' },
      el('h2', {}, 'Lab Safety Sweep'),
      el('p', { html: LAB_SAFETY.intro }))));

  const labScene = el('div', { class: 'lab-scene' });
  const tooltip = el('div', { class: 'lab-tooltip' });
  labScene.appendChild(tooltip);

  LAB_SAFETY.items.forEach(item => {
    const btn = el('button', {
      class: 'lab-item' + (item.cls ? ' ' + item.cls : ''),
      'data-id': item.id,
      style: `left: ${item.x}%; top: ${item.y}%; margin: -32px 0 0 -32px;`,
      onclick: () => toggle(item.id),
      onmouseenter: () => showTip(item),
      onmouseleave: () => hideTip(),
    }, item.emoji);
    labScene.appendChild(btn);
  });
  scene.appendChild(labScene);

  scene.appendChild(el('div', { class: 'legend' },
    el('span', { class: 'legend-item' }, el('span', { class: 'legend-dot danger' }), 'Tap items you think are hazards'),
    el('span', { class: 'legend-item' }, '💡 Hover over an item to see what it is')));

  const info = el('div', { class: 'action-info' }, 'Hazards flagged: ', el('strong', {}, '0'));
  const submit = el('button', { class: 'btn btn-primary', onclick: doSubmit }, 'Submit my flags');
  const action = el('div', { class: 'action-row' }, info, submit);
  scene.appendChild(action);

  const feedbackHost = el('div');
  scene.appendChild(feedbackHost);

  function toggle(id) {
    if (revealed) return;
    if (flagged.has(id)) flagged.delete(id);
    else flagged.add(id);
    paint();
  }

  function showTip(item) {
    if (revealed) return;
    tooltip.textContent = item.label;
    tooltip.style.left = item.x + '%';
    tooltip.style.top = item.y + '%';
    tooltip.classList.add('show');
  }
  function hideTip() {
    tooltip.classList.remove('show');
  }

  function paint() {
    LAB_SAFETY.items.forEach(item => {
      const btn = labScene.querySelector(`[data-id="${item.id}"]`);
      if (!btn) return;
      btn.classList.toggle('flagged', !revealed && flagged.has(item.id));
    });
    info.querySelector('strong').textContent = String(flagged.size);
  }

  function doSubmit() {
    if (revealed) return;
    revealed = true;
    action.remove();
    hideTip();

    const hazards = LAB_SAFETY.items.filter(i => i.hazard);
    const correctlyFound = hazards.filter(h => flagged.has(h.id)).length;
    const missed = hazards.length - correctlyFound;
    const falseFlags = [...flagged].filter(id => !LAB_SAFETY.items.find(i => i.id === id).hazard).length;
    const passed = correctlyFound === hazards.length && falseFlags === 0;

    LAB_SAFETY.items.forEach(item => {
      const btn = labScene.querySelector(`[data-id="${item.id}"]`);
      if (!btn) return;
      btn.classList.remove('flagged');
      const isFlagged = flagged.has(item.id);
      let mark = '';
      if (item.hazard && isFlagged) { btn.classList.add('correct'); mark = '✓'; }
      else if (item.hazard && !isFlagged) { btn.classList.add('miss'); mark = '!'; }
      else if (!item.hazard && isFlagged) { btn.classList.add('false-flag'); mark = '✗'; }
      if (mark) btn.appendChild(el('span', { class: 'marker' }, mark));
      btn.disabled = true;
    });

    const fb = el('div', { class: 'feedback' + (passed ? '' : ' weak') });
    fb.appendChild(el('div', { class: 'feedback-label' }, passed ? '🥽 Lab cleared' : '⚠️ Not quite safe yet'));
    fb.appendChild(el('p', {},
      passed
        ? `You found all ${hazards.length} hazards and didn't flag anything safe. A real biologist's eye.`
        : `You found ${correctlyFound} of ${hazards.length} hazards` +
          (missed ? `, missed ${missed}` : '') +
          (falseFlags ? `, and flagged ${falseFlags} safe item${falseFlags === 1 ? '' : 's'}` : '') +
          '. Check the notes below to see what each thing was.'
    ));
    feedbackHost.appendChild(fb);

    const explainList = el('div', { class: 'explain-list' });
    LAB_SAFETY.items.forEach(item => {
      const isFlagged = flagged.has(item.id);
      let cls = '';
      if (item.hazard && isFlagged) cls = 'good';
      else if (item.hazard && !isFlagged) cls = 'bad';
      else if (!item.hazard && isFlagged) cls = 'warn';
      explainList.appendChild(el('div', { class: 'explain-row ' + cls },
        el('span', { class: 'ico' }, item.emoji),
        el('div', {},
          el('div', { style: 'font-weight: 600; margin-bottom: 2px;' }, item.label),
          el('div', { style: 'color: var(--ink-soft); font-size: 0.85rem;' }, item.explain))));
    });
    feedbackHost.appendChild(explainList);

    const actionsRow = el('div', { class: 'result-actions', style: 'margin-top: 20px;' });
    if (passed) {
      const facts = [
        'A naked flame must never be left unattended in a lab.',
        'No food or drink in a lab — they can be contaminated by chemicals.',
        'Every container in a lab must be clearly labelled.',
        'Spills must be marked and cleaned immediately to avoid slips and exposure.',
        'Damaged power cables are an electrical and fire risk and must be tagged out.',
      ];
      actionsRow.appendChild(el('button', { class: 'btn btn-primary', onclick: () => completeLabSafety(facts) }, 'Claim my badge →'));
    } else {
      actionsRow.appendChild(el('button', { class: 'btn btn-secondary', onclick: () => navigate('home') }, '← Back home'));
      actionsRow.appendChild(el('button', { class: 'btn btn-primary', onclick: () => router() }, 'Try again'));
    }
    feedbackHost.appendChild(actionsRow);
  }

  paint();
  host.appendChild(scene);
}

function completeLabSafety(facts) {
  awardLevel('lab-safety', '🧪', 'Lab Safety', facts);
  const root = document.getElementById('app');
  root.innerHTML = '';
  const page = el('div', { class: 'page' });
  page.appendChild(topbar());
  page.appendChild(el('div', { class: 'result' },
    el('div', { class: 'result-badge' }, '🧪'),
    el('h2', {}, 'Lab Safety badge earned!'),
    el('p', { class: 'summary' }, 'A clean sweep — every hazard caught, nothing safe flagged in error. You can be trusted with sharp things and Bunsen burners.'),
    el('div', { class: 'result-actions' },
      el('button', { class: 'btn btn-secondary', onclick: () => navigate('notebook') }, '📓 Open notebook'),
      el('button', { class: 'btn btn-primary', onclick: () => navigate('home') }, 'Continue →'))
  ));
  root.appendChild(page);
}

// === Notebook ===
function renderNotebook(root) {
  const page = el('div', { class: 'page' });
  page.appendChild(topbar());
  page.appendChild(el('section', { class: 'hero' },
    el('span', { class: 'eyebrow' }, 'Field Notebook'),
    el('h1', {}, 'What you have learned so far'),
    el('p', { class: 'lede' }, 'Every fact a level taught you, kept in one place. As you finish more levels, this fills up.')));

  if (state.notebook.length === 0) {
    page.appendChild(el('div', { class: 'empty' },
      el('div', { class: 'empty-icon' }, '📓'),
      el('p', {}, 'Your notebook is empty — finish a level to add your first fact.'),
      el('button', { class: 'btn btn-primary', style: 'margin-top: 12px;', onclick: () => navigate('home') }, '← Back to levels')));
    root.appendChild(page);
    return;
  }

  const list = el('div', { class: 'notebook-list' });
  state.notebook.slice().reverse().forEach(note => {
    const sourceLevel = LEVELS.find(l => l.id === note.source);
    list.appendChild(el('div', { class: 'note-card' },
      el('div', { class: 'note-source' }, (sourceLevel ? sourceLevel.icon + ' ' + sourceLevel.title : note.source)),
      el('div', { class: 'note-fact' }, note.fact)));
  });
  page.appendChild(list);
  root.appendChild(page);
}

// === Certificate ===
function renderCertificate(root) {
  const page = el('div', { class: 'page' });
  page.appendChild(topbar());

  if (state.badges.length === 0) {
    page.appendChild(el('div', { class: 'empty' },
      el('div', { class: 'empty-icon' }, '🎓'),
      el('p', {}, 'You need at least one badge before you can earn a certificate.'),
      el('button', { class: 'btn btn-primary', style: 'margin-top: 12px;', onclick: () => navigate('home') }, '← Back to levels')));
    root.appendChild(page);
    return;
  }

  const name = state.playerName || 'Young Biologist';
  const total = LEVELS.length;
  const earned = state.badges.length;
  const isFinal = earned === total;
  const dateStr = new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' });

  const cert = el('div', { class: 'certificate' },
    el('div', { class: 'cert-eyebrow' }, isFinal ? 'Cambridge Biology Challenge · Completed' : 'Cambridge Biology Challenge · In Progress'),
    el('div', { class: 'cert-title' }, isFinal ? 'Certificate of Completion' : 'Certificate of Progress'),
    el('div', { class: 'cert-presented' }, 'Awarded to'),
    el('div', { class: 'cert-name' }, name),
    el('div', { class: 'cert-body' },
      isFinal
        ? `For completing all ${total} skill levels and demonstrating the qualities that make a successful biologist — curiosity, rigour, care, and the ability to keep asking better questions.`
        : `For earning ${earned} of ${total} skill badges so far on the journey to thinking like a biologist.`
    ),
    el('div', { class: 'cert-badges' },
      ...state.badges.map(b => el('span', { class: 'cert-badge' }, b.icon + ' ' + b.name))),
    el('div', { class: 'cert-date' }, dateStr),
  );

  page.appendChild(cert);
  page.appendChild(el('div', { class: 'result-actions', style: 'margin-top: 24px;' },
    el('button', { class: 'btn btn-secondary', onclick: () => navigate('home') }, '← Back to levels'),
    el('button', { class: 'btn btn-secondary', onclick: askForName }, '✏️ Edit name'),
    el('button', { class: 'btn btn-primary', onclick: () => window.print() }, '🖨️ Print certificate'),
  ));

  root.appendChild(page);
}
