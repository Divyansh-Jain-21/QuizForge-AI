// =========================================================================
// 1. CONFIGURATION & STATE
// =========================================================================
const API_BASE_URL = '/api/quiz';

const state = {
  topic: '',
  difficulty: 'Medium',
  questions: [],
  currentIndex: 0,
  score: 0,
  answers: [],
  answeredCurrent: false,
};

const views = {
  setup: document.getElementById('setupView'),
  loading: document.getElementById('loadingView'),
  quiz: document.getElementById('quizView'),
  results: document.getElementById('resultsView'),
};

const topicInput = document.getElementById('topicInput');
const apiKeyInput = document.getElementById('apiKeyInput');
const setupError = document.getElementById('setupError');
const activeThemeName = document.getElementById('activeThemeName');
const collageCardsContainer = document.getElementById('collageCardsContainer');
const headerScorePill = document.getElementById('headerScorePill');
const headerScoreVal = document.getElementById('headerScoreVal');
const headerTotalVal = document.getElementById('headerTotalVal');
const iconMoon = document.getElementById('iconMoon');
const iconSun = document.getElementById('iconSun');

// =========================================================================
// 2. TOPIC-MATCHED PALETTES & FIGMA COLLAGE ENGINE
// =========================================================================
const TOPIC_THEMES = {
  space: {
    name: 'Space & Astronomy',
    keywords: ['space', 'astronomy', 'planet', 'galaxy', 'star', 'mars', 'nasa', 'cosmos', 'universe', 'moon', 'black hole'],
    palette: ['#6366f1', '#ec4899', '#06b6d4'],
    glow: 'rgba(99, 102, 241, 0.42)',
    frames: [
      { label: 'nebula_01.jpg • 1200×800', tag: 'Deep Space', sub: 'Nebula', img: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#4f46e5,#9333ea,#db2777)' },
      { label: 'milkyway_02.jpg • 1600×1066', tag: 'Galaxy', sub: 'Milky Way', img: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#06b6d4,#2563eb,#4338ca)' },
      { label: 'cosmos_03.png • 1200×800', tag: 'Starfield', sub: 'Cosmos', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#7c3aed,#4f46e5,#0ea5e9)' },
      { label: 'lunar_04.jpg • 1080×720', tag: 'Orbit', sub: 'Earth View', img: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#1e293b,#312e81,#86198f)' },
      { label: 'aurora_05.jpg • 1400×933', tag: 'Solar', sub: 'Atmosphere', img: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#db2777,#f43f5e,#fb923c)' },
      { label: 'mars_06.jpg • 1200×800', tag: 'Mission', sub: 'Red Planet', img: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#f59e0b,#ea580c,#e11d48)' },
    ],
  },
  history: {
    name: 'World History',
    keywords: ['history', 'ancient', 'empire', 'war', 'rome', 'egypt', 'medieval', 'dynasty', 'revolution'],
    palette: ['#f59e0b', '#e11d48', '#8b5cf6'],
    glow: 'rgba(245, 158, 11, 0.40)',
    frames: [
      { label: 'colosseum_01.jpg • 1200×800', tag: 'Rome', sub: '80 CE', img: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#f59e0b,#ea580c,#e11d48)' },
      { label: 'pyramids_02.jpg • 1600×1066', tag: 'Egypt', sub: 'Giza', img: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#ca8a04,#b45309,#44403c)' },
      { label: 'parthenon_03.jpg • 1200×800', tag: 'Greece', sub: 'Acropolis', img: 'https://images.unsplash.com/photo-1555993539-1732b0258235?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#e11d48,#dc2626,#d97706)' },
      { label: 'petra_04.jpg • 1080×720', tag: 'Antiquity', sub: 'Petra', img: 'https://images.unsplash.com/photo-1579606032821-4e6161c81bd3?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#f97316,#f59e0b,#facc15)' },
      { label: 'archive_05.jpg • 1400×933', tag: 'Library', sub: 'Chronicles', img: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#7e22ce,#e11d48,#f97316)' },
      { label: 'castle_06.jpg • 1200×800', tag: 'Medieval', sub: 'Citadel', img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#57534e,#92400e,#c2410c)' },
    ],
  },
  biology: {
    name: 'Human Biology',
    keywords: ['biology', 'heart', 'mammal', 'dna', 'cell', 'human', 'anatomy', 'brain', 'health', 'medicine'],
    palette: ['#10b981', '#06b6d4', '#f43f5e'],
    glow: 'rgba(16, 185, 129, 0.40)',
    frames: [
      { label: 'dna_helix_01.jpg • 1200×800', tag: 'Genetics', sub: 'DNA Strand', img: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#10b981,#14b8a6,#0891b2)' },
      { label: 'microscope_02.jpg • 1600×1066', tag: 'Cellular', sub: 'Lab Scan', img: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#06b6d4,#0ea5e9,#4f46e5)' },
      { label: 'botany_03.jpg • 1200×800', tag: 'Organism', sub: 'Leaf Cell', img: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#0d9488,#059669,#84cc16)' },
      { label: 'neuro_04.jpg • 1080×720', tag: 'Science', sub: 'Research', img: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#f43f5e,#ec4899,#fb923c)' },
      { label: 'lab_05.jpg • 1400×933', tag: 'Anatomy', sub: 'Samples', img: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#22c55e,#10b981,#0d9488)' },
      { label: 'biome_06.jpg • 1200×800', tag: 'Ecology', sub: 'Biosphere', img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#65a30d,#16a34a,#047857)' },
    ],
  },
  javascript: {
    name: 'JavaScript & Web Dev',
    keywords: ['javascript', 'js', 'web', 'code', 'html', 'css', 'react', 'programming', 'api', 'node', 'java'],
    palette: ['#06b6d4', '#6366f1', '#f59e0b'],
    glow: 'rgba(6, 182, 212, 0.42)',
    frames: [
      { label: 'editor_01.jpg • 1200×800', tag: 'Frontend', sub: 'ES2026', img: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#06b6d4,#2563eb,#4f46e5)' },
      { label: 'workspace_02.jpg • 1600×1066', tag: 'Setup', sub: 'Dev Desk', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#1e293b,#0f172a,#155e75)' },
      { label: 'syntax_03.png • 1200×800', tag: 'Logic', sub: 'Async API', img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#4f46e5,#7c3aed,#d946ef)' },
      { label: 'terminal_04.jpg • 1080×720', tag: 'Runtime', sub: 'Build Log', img: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#f59e0b,#f97316,#ec4899)' },
      { label: 'ui_grid_05.jpg • 1400×933', tag: 'Design', sub: 'UI System', img: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#0ea5e9,#06b6d4,#14b8a6)' },
      { label: 'deploy_06.jpg • 1200×800', tag: 'Cloud', sub: 'Prod Ship', img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#34d399,#06b6d4,#2563eb)' },
    ],
  },
  quantum: {
    name: 'Quantum Physics',
    keywords: ['quantum', 'physics', 'atom', 'electron', 'photon', 'relativity', 'energy', 'particle', 'wave'],
    palette: ['#8b5cf6', '#06b6d4', '#ec4899'],
    glow: 'rgba(139, 92, 246, 0.44)',
    frames: [
      { label: 'wave_01.jpg • 1200×800', tag: 'Quantum', sub: 'Wave Function', img: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#7c3aed,#9333ea,#4338ca)' },
      { label: 'photon_02.jpg • 1600×1066', tag: 'Optics', sub: 'E = hf', img: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#06b6d4,#4f46e5,#7c3aed)' },
      { label: 'prism_03.png • 1200×800', tag: 'Spectrum', sub: 'Refraction', img: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#c026d3,#ec4899,#22d3ee)' },
      { label: 'field_04.jpg • 1080×720', tag: 'Collider', sub: 'Particles', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#4338ca,#7e22ce,#db2777)' },
      { label: 'energy_05.jpg • 1400×933', tag: 'Laser', sub: 'Photon Beam', img: 'https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#0ea5e9,#8b5cf6,#d946ef)' },
      { label: 'qubit_06.jpg • 1200×800', tag: 'Compute', sub: 'Qubit Grid', img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=640&q=80', g: 'linear-gradient(135deg,#14b8a6,#0891b2,#4338ca)' },
    ],
  },
};

const CUSTOM_PHOTO_POOL = [
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=640&q=80',
];

const COLLAGE_SLOTS = [
  { top: '11%', left: '3%', w: '204px', tilt: -6, delay: '0s', hideMobile: false },
  { top: '13%', right: '3%', w: '210px', tilt: 5, delay: '-2s', hideMobile: false },
  { top: '45%', left: '1.5%', w: '188px', tilt: 4, delay: '-4s', hideMobile: true },
  { top: '46%', right: '1.5%', w: '194px', tilt: -5, delay: '-6s', hideMobile: true },
  { bottom: '6%', left: '6%', w: '206px', tilt: -4, delay: '-1s', hideMobile: false },
  { bottom: '7%', right: '6%', w: '200px', tilt: 6, delay: '-5s', hideMobile: false },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function resolveTheme(topicStr) {
  const lower = (topicStr || '').toLowerCase().trim();
  if (!lower) return TOPIC_THEMES.space;
  for (const key of Object.keys(TOPIC_THEMES)) {
    if (TOPIC_THEMES[key].keywords.some((kw) => lower.includes(kw))) return TOPIC_THEMES[key];
  }
  let hash = 0;
  for (let i = 0; i < lower.length; i++) hash = lower.charCodeAt(i) + ((hash << 5) - hash);
  const h1 = Math.abs(hash) % 360;
  const h2 = (h1 + 52) % 360;
  const h3 = (h1 + 190) % 360;
  const shortName = topicStr.length > 22 ? topicStr.slice(0, 22) + '…' : topicStr;
  const slug = lower.replace(/[^a-z0-9]+/g, '_').slice(0, 10) || 'topic';
  return {
    name: shortName,
    palette: [`hsl(${h1},82%,56%)`, `hsl(${h2},84%,55%)`, `hsl(${h3},80%,50%)`],
    glow: `hsla(${h1},82%,56%,0.40)`,
    frames: CUSTOM_PHOTO_POOL.map((img, i) => ({
      label: `${slug}_0${i + 1}.jpg • 1200×800`,
      tag: shortName,
      sub: `Layer ${i + 1}`,
      img,
      g: `linear-gradient(135deg,hsl(${h1},80%,52%),hsl(${h2},82%,50%))`,
    })),
  };
}

function applyTheme(topicStr) {
  const theme = resolveTheme(topicStr);
  const root = document.documentElement.style;
  root.setProperty('--accent-1', theme.palette[0]);
  root.setProperty('--accent-2', theme.palette[1]);
  root.setProperty('--accent-3', theme.palette[2]);
  root.setProperty('--glow', theme.glow);
  activeThemeName.textContent = theme.name;

  collageCardsContainer.innerHTML = '';
  theme.frames.forEach((f, idx) => {
    const s = COLLAGE_SLOTS[idx % COLLAGE_SLOTS.length];
    const card = document.createElement('div');
    card.className = 'collage-frame' + (s.hideMobile ? ' hide-mobile' : '');
    card.style.setProperty('--tilt', `${s.tilt}deg`);
    card.style.width = s.w;
    card.style.animationDelay = s.delay;
    if (s.top) card.style.top = s.top;
    if (s.bottom) card.style.bottom = s.bottom;
    if (s.left) card.style.left = s.left;
    if (s.right) card.style.right = s.right;

    card.innerHTML = `
      <span class="figma-handle tl"></span>
      <span class="figma-handle tr"></span>
      <span class="figma-handle bl"></span>
      <span class="figma-handle br"></span>
      <span class="frame-label">${escapeHtml(f.label)}</span>
      <div class="frame-art" style="background: ${f.g};">
        <img class="frame-photo" src="${escapeHtml(f.img)}" alt="${escapeHtml(f.tag)}" loading="lazy" onerror="this.style.opacity='0';" />
        <div class="frame-gradient-overlay"></div>
        <div class="frame-caption">
          <span class="frame-tag">${escapeHtml(f.tag)}</span>
          <span class="frame-sub">${escapeHtml(f.sub)}</span>
        </div>
      </div>
    `;
    collageCardsContainer.appendChild(card);
  });
}

// =========================================================================
// 3. VIEW NAVIGATION & CONTROLS
// =========================================================================
function showView(name) {
  Object.values(views).forEach((el) => el.classList.remove('active'));
  views[name].classList.add('active');
  headerScorePill.classList.toggle('visible', name === 'quiz');
}

function updateDarkIcons() {
  const isDark = document.documentElement.classList.contains('dark');
  iconMoon.style.display = isDark ? 'none' : 'block';
  iconSun.style.display = isDark ? 'block' : 'none';
}

document.getElementById('themeToggle').addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
  updateDarkIcons();
});
document.getElementById('collageToggle').addEventListener('click', () => document.body.classList.toggle('collage-hidden'));
document.getElementById('brandBtn').addEventListener('click', () => showView('setup'));

const chips = document.querySelectorAll('.topic-chip');
chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    topicInput.value = chip.dataset.topic;
    applyTheme(chip.dataset.topic);
  });
});

let debounceTimer = null;
topicInput.addEventListener('input', () => {
  chips.forEach((c) => c.classList.toggle('active', c.dataset.topic.toLowerCase() === topicInput.value.trim().toLowerCase()));
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => applyTheme(topicInput.value.trim()), 200);
});

// =========================================================================
// 4. CALL JAVA SPRING BOOT BACKEND (same-origin /api/quiz)
// =========================================================================
async function generateQuizFromBackend(topic, difficulty, apiKey) {
  const res = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic, difficulty, apiKey }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || `Backend returned status ${res.status}`);
  }
  return res.json();
}

document.getElementById('quizForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  setupError.classList.remove('visible');

  const topic = topicInput.value.trim();
  const apiKey = apiKeyInput ? apiKeyInput.value.trim() : '';
  const diffEl = document.querySelector('input[name="difficulty"]:checked');
  const difficulty = diffEl ? diffEl.value : 'Medium';

  if (!topic) {
    setupError.textContent = 'Please enter a topic before generating your quiz.';
    setupError.classList.add('visible');
    return;
  }

  if (apiKey) {
    localStorage.setItem('quizforge_gemini_api_key', apiKey);
  }

  state.topic = topic;
  state.difficulty = difficulty;
  applyTheme(topic);

  document.getElementById('loadingSubtext').textContent =
    `Generating 10 ${difficulty.toLowerCase()} questions about "${topic}"...`;
  showView('loading');

  try {
    state.questions = await generateQuizFromBackend(topic, difficulty, apiKey);
    startQuiz();
  } catch (err) {
    setupError.textContent = `Could not generate quiz: ${err.message}`;
    setupError.classList.add('visible');
    showView('setup');
  }
});

// =========================================================================
// 5. QUIZ GAMEPLAY & RESULTS
// =========================================================================
function startQuiz() {
  state.currentIndex = 0;
  state.score = 0;
  state.answers = [];
  state.answeredCurrent = false;

  document.getElementById('quizTopicBadge').textContent = state.topic;
  const diffBadge = document.getElementById('quizDiffBadge');
  diffBadge.textContent = state.difficulty;
  diffBadge.className = 'badge ' + state.difficulty.toLowerCase();

  headerTotalVal.textContent = state.questions.length;
  headerScoreVal.textContent = '0';
  document.getElementById('totalQNum').textContent = state.questions.length;

  showView('quiz');
  renderQuestion();
}

function renderQuestion() {
  state.answeredCurrent = false;
  const q = state.questions[state.currentIndex];
  const total = state.questions.length;
  const num = state.currentIndex + 1;

  document.getElementById('currentQNum').textContent = num;
  document.getElementById('progressBar').style.width = `${(num / total) * 100}%`;
  document.getElementById('questionText').textContent = q.question;
  document.getElementById('explanationBox').classList.remove('visible');

  const nextBtn = document.getElementById('nextBtn');
  nextBtn.disabled = true;
  document.getElementById('nextBtnText').textContent = num === total ? 'See Results' : 'Next Question';

  const optionsList = document.getElementById('optionsList');
  optionsList.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];

  q.options.forEach((optText, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="option-letter">${letters[idx] || idx + 1}</span><span>${escapeHtml(optText)}</span>`;
    btn.addEventListener('click', () => handleAnswer(idx));
    optionsList.appendChild(btn);
  });
}

function handleAnswer(selectedIdx) {
  if (state.answeredCurrent) return;
  state.answeredCurrent = true;

  const q = state.questions[state.currentIndex];
  const isCorrect = selectedIdx === q.correctIndex;
  if (isCorrect) state.score += 1;

  state.answers.push({ ...q, selectedIndex: selectedIdx, isCorrect });
  headerScoreVal.textContent = state.score;

  document.querySelectorAll('#optionsList .option-btn').forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correctIndex) btn.classList.add('correct');
    else if (idx === selectedIdx && !isCorrect) btn.classList.add('wrong');
    else btn.classList.add('dimmed');
  });

  document.getElementById('explanationText').textContent = q.explanation;
  document.getElementById('explanationBox').classList.add('visible');
  document.getElementById('nextBtn').disabled = false;
}

document.getElementById('nextBtn').addEventListener('click', () => {
  if (state.currentIndex < state.questions.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
  } else {
    showResults();
  }
});
document.getElementById('quitQuizBtn').addEventListener('click', () => showView('setup'));
document.getElementById('restartSameBtn').addEventListener('click', () => startQuiz());
document.getElementById('newQuizBtn').addEventListener('click', () => showView('setup'));

function showResults() {
  const total = state.questions.length;
  const pct = Math.round((state.score / total) * 100);
  document.getElementById('finalScore').textContent = `${state.score}/${total}`;
  document.getElementById('finalAccuracy').textContent = `${pct}%`;
  document.getElementById('finalDifficulty').textContent = state.difficulty;

  const reviewList = document.getElementById('reviewList');
  reviewList.innerHTML = '';
  state.answers.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'review-item' + (item.isCorrect ? '' : ' is-wrong');
    div.innerHTML = `
      <div class="review-q">${i + 1}. ${escapeHtml(item.question)}</div>
      <div class="review-meta">
        Your answer: <strong class="${item.isCorrect ? 'ok' : 'bad'}">${escapeHtml(item.options[item.selectedIndex])}</strong>
        ${item.isCorrect ? '' : `<br>Correct answer: <strong class="ok">${escapeHtml(item.options[item.correctIndex])}</strong>`}
        <br><span style="opacity:0.85;">${escapeHtml(item.explanation)}</span>
      </div>
    `;
    reviewList.appendChild(div);
  });

  showView('results');
}

// Load saved API key on startup if present
if (apiKeyInput) {
  apiKeyInput.value = localStorage.getItem('quizforge_gemini_api_key') || '';
}

updateDarkIcons();
applyTheme('Space & Astronomy');