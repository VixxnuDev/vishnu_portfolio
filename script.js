// Project data is kept separate from the UI so the showcase can be extended easily.
const projects = [
  {
    title: 'AI FACT-CHECKING & DOCUMENT INTELLIGENCE',
    description: 'End-to-end RAG verification system ingesting PDFs and images to extract claims, summaries, and verifiable facts.',
    stack: 'Python, FastAPI, Qdrant, MongoDB, Gemini 2.5 Flash Vision',
    architecture: 'PyMuPDF (fitz) · 1,000-character chunks · 200-character overlap · 384-dimensional embeddings',
    retrieval: 'Cosine similarity · top-5 results · 0.65 minimum score · image / HEIF OCR',
    footnote: 'PDF + IMAGE INGESTION / MULTI-MODAL RAG',
    visual: 'RAG',
    specs: [
      ['SYSTEM OVERVIEW', 'AI-powered fact verification and document intelligence workflow. PDF and image inputs are processed to extract text, claims, key points and summaries before retrieval.'],
      ['DOCUMENT PIPELINE', 'PyMuPDF (fitz) extracts PDF text. Content is split into 1,000-character chunks with a 200-character overlap to preserve context between adjacent chunks.'],
      ['EMBEDDINGS & STORAGE', '384-dimensional embeddings are generated and stored in Qdrant with document chunks and metadata. MongoDB stores document metadata and active-document information.'],
      ['RETRIEVAL STRATEGY', 'Cosine-similarity retrieval returns the top 5 results with a minimum similarity score of 0.65, alongside user/document-level filters.'],
      ['IMAGE INTELLIGENCE', 'Pillow and pillow-heif support image ingestion, including HEIF. Gemini 2.5 Flash Vision extracts text, claims, key points and summaries for embedding and storage.'],
      ['CORE TECHNOLOGIES', 'Python · FastAPI · Qdrant · MongoDB · Gemini 2.5 Flash Vision · PyMuPDF · Pillow · pillow-heif']
    ]
  },
  {
    title: 'AI TRAVEL RECOMMENDATION ENGINE',
    description: 'Dynamic destination planning platform combining LLM recommendations with real-time geolocation and places APIs.',
    stack: 'Python, FastAPI, Flutter, Google Maps & Places API',
    architecture: 'Cross-platform mobile application · REST API backend · maps and location services',
    retrieval: 'LLM-driven destination suggestions · real-time geolocation · Places API integration',
    footnote: 'MOBILE EXPERIENCE / AI-ASSISTED DESTINATION PLANNING',
    visual: 'TRIP',
    specs: [
      ['SYSTEM OVERVIEW', 'AI-driven travel recommendation application designed to support dynamic destination planning through a Flutter mobile experience and Python backend.'],
      ['BACKEND', 'FastAPI backend API functionality supports mobile application features and application workflows.'],
      ['LOCATION & PLACES', 'Google Maps API, Places API and location-based services are integrated to support map-aware destination discovery.'],
      ['PLATFORM', 'Cross-platform mobile application built with Flutter, connected to backend REST API functionality.'],
      ['CORE TECHNOLOGIES', 'Python · FastAPI · Flutter · Google Maps API · Google Places API']
    ]
  },
  {
    title: 'ENTERPRISE WEB & E-COMMERCE SUITE (50+ APPS)',
    description: 'Designed, built, and deployed 50+ custom client web applications, eCommerce stores, and business management platforms on Linux servers.',
    stack: 'Laravel, PHP, MySQL, JavaScript, Docker, DigitalOcean',
    architecture: 'Full-stack production systems · server-side applications · Linux deployment',
    retrieval: 'Client-specific workflows · eCommerce · business management systems',
    footnote: '50+ CLIENT DELIVERIES / PRODUCTION WEB SYSTEMS',
    visual: 'WEB',
    specs: [
      ['DELIVERY SCOPE', 'Built and maintained 50+ client websites and web applications across multiple industries, including eCommerce platforms and business management systems.'],
      ['APPLICATION STACK', 'Laravel and PHP for backend application development, MySQL for relational data, and JavaScript, HTML and CSS for frontend functionality.'],
      ['DEPLOYMENT', 'Managed production deployments on Linux servers, including DigitalOcean environments. Docker is included in the supplied production technology stack.'],
      ['ENGINEERING WORK', 'Full-stack delivery spanning application development, backend APIs, database integration, deployment and ongoing website management.'],
      ['CORE TECHNOLOGIES', 'Laravel · PHP · MySQL · JavaScript · HTML · CSS · Docker · Linux · DigitalOcean']
    ]
  }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
let activeProject = 0;

function renderProject(index) {
  activeProject = (index + projects.length) % projects.length;
  const project = projects[activeProject];
  $('#projectKicker').textContent = `PROJECT / 00${activeProject + 1}`;
  $('#projectTitle').textContent = project.title;
  $('#projectDescription').textContent = project.description;
  $('#projectStack').textContent = project.stack;
  $('#projectArchitecture').textContent = project.architecture;
  $('#projectRetrieval').textContent = project.retrieval;
  $('#projectFootnote').textContent = project.footnote;
  $('#visualCore span').textContent = project.visual;
  $('#visualNumber').textContent = `0${activeProject + 1}`;
  $('#projectCount').textContent = `0${activeProject + 1} / 03`;
  $$('.project-tab').forEach((tab, i) => {
    const selected = i === activeProject;
    tab.classList.toggle('active', selected);
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  $('#projectPanel').setAttribute('aria-label', project.title);
}

$$('.project-tab').forEach(tab => tab.addEventListener('click', () => renderProject(Number(tab.dataset.project))));
$('#projectPrev').addEventListener('click', () => renderProject(activeProject - 1));
$('#projectNext').addEventListener('click', () => renderProject(activeProject + 1));

// Accessible technical-specification dialog.
function openSpecs() {
  const project = projects[activeProject];
  $('#modalKicker').textContent = `TECHNICAL DOCUMENT / 00${activeProject + 1}`;
  $('#modalTitle').textContent = project.title;
  $('#modalBody').replaceChildren();
  project.specs.forEach(([heading, content]) => {
    const section = document.createElement('section');
    section.className = 'modal-spec';
    const title = document.createElement('strong');
    title.textContent = heading;
    const paragraph = document.createElement('p');
    paragraph.textContent = content;
    section.append(title, paragraph);
    $('#modalBody').append(section);
  });
  $('#specModal').showModal();
}
$('#specsButton').addEventListener('click', openSpecs);
$('#architectureButton').addEventListener('click', openSpecs);
$('#modalClose').addEventListener('click', () => $('#specModal').close());
$('#modalDone').addEventListener('click', () => $('#specModal').close());
$('#specModal').addEventListener('click', event => {
  if (event.target === $('#specModal')) $('#specModal').close();
});

// Filter skills by category; "All" restores every skill.
$$('.filter-chip').forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  $$('.filter-chip').forEach(chip => {
    const selected = chip === button;
    chip.classList.toggle('active', selected);
    chip.setAttribute('aria-pressed', String(selected));
  });
  $$('#skillsGrid span').forEach(skill => {
    skill.classList.toggle('is-hidden', filter !== 'all' && skill.dataset.category !== filter);
  });
}));

// Full-screen navigation overlay.
const navOverlay = $('#navOverlay');
function setMenu(open) {
  navOverlay.classList.toggle('open', open);
  navOverlay.setAttribute('aria-hidden', String(!open));
  document.body.classList.toggle('menu-open', open);
  $('#menuOpen').setAttribute('aria-expanded', String(open));
  if (open) $('#menuClose').focus(); else $('#menuOpen').focus();
}
$('#menuOpen').addEventListener('click', () => setMenu(true));
$('#menuClose').addEventListener('click', () => setMenu(false));
$$('.overlay-links a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navOverlay.classList.contains('open')) setMenu(false);
});

// Copy-to-clipboard with a fallback for browsers without Clipboard API support.
$('#copyEmail').addEventListener('click', async () => {
  const email = $('#copyEmail').dataset.email;
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(email);
    else {
      const temporary = document.createElement('textarea');
      temporary.value = email;
      temporary.style.position = 'fixed'; temporary.style.opacity = '0';
      document.body.append(temporary); temporary.select();
      const copied = document.execCommand('copy'); temporary.remove();
      if (!copied) throw new Error('Copy command unavailable');
    }
    $('#copyLabel').textContent = 'COPIED ✓';
    $('#copyFeedback').textContent = 'EMAIL ADDRESS COPIED TO CLIPBOARD';
  } catch {
    $('#copyLabel').textContent = 'SELECT EMAIL';
    $('#copyFeedback').textContent = email;
  }
  window.setTimeout(() => { $('#copyLabel').textContent = 'COPY ↗'; $('#copyFeedback').textContent = ''; }, 2600);
});
$('#year').textContent = new Date().getFullYear();

// Lightweight canvas wireframe scene — no Three.js or external runtime dependency.
(() => {
  const canvas = $('#heroCanvas');
  if (!canvas || typeof canvas.getContext !== 'function') return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0, height = 0, frame = 0, animationId;
  const particles = Array.from({ length: 55 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.5 + .3, speed: Math.random() * .00035 + .00012 }));
  const edges = [];
  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width; height = rect.height;
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function project3D(point, angle, scale, cx, cy) {
    const [x, y, z] = point;
    const cyA = Math.cos(angle), syA = Math.sin(angle);
    const cxA = Math.cos(angle * .72), sxA = Math.sin(angle * .72);
    const x1 = x * cyA - z * syA, z1 = x * syA + z * cyA;
    const y1 = y * cxA - z1 * sxA, z2 = y * sxA + z1 * cxA;
    const perspective = 3.8 / (3.8 + z2);
    return [cx + x1 * scale * perspective, cy + y1 * scale * perspective];
  }
  function drawCube(cx, cy, size, angle, opacity) {
    const pts = [];
    for (let i = 0; i < 8; i++) pts.push([(i & 1 ? 1 : -1), (i & 2 ? 1 : -1), (i & 4 ? 1 : -1)]);
    const projected = pts.map(p => project3D(p, angle, size, cx, cy));
    ctx.strokeStyle = `rgba(235,235,235,${opacity})`; ctx.lineWidth = 1;
    for (let i = 0; i < 8; i++) for (let bit of [1, 2, 4]) if (!(i & bit)) {
      const a = projected[i], b = projected[i | bit];
      ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke();
    }
  }
  function drawIcosahedron(cx, cy, radius, angle) {
    const t = (1 + Math.sqrt(5)) / 2;
    const raw = [[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]];
    const vertices = raw.map(v => { const len = Math.hypot(...v); return v.map(n => n / len); });
    const projected = vertices.map(v => project3D(v, angle, radius, cx, cy));
    ctx.lineWidth = 1.1; ctx.strokeStyle = 'rgba(245,245,245,.8)';
    // The shortest vertex distances define the icosahedron's 30 edges.
    for (let i = 0; i < vertices.length; i++) for (let j = i + 1; j < vertices.length; j++) {
      const d = Math.hypot(vertices[i][0]-vertices[j][0], vertices[i][1]-vertices[j][1], vertices[i][2]-vertices[j][2]);
      if (d < 1.12) { ctx.beginPath(); ctx.moveTo(...projected[i]); ctx.lineTo(...projected[j]); ctx.stroke(); }
    }
    projected.forEach(([x,y]) => { ctx.fillStyle = '#fff'; ctx.fillRect(x-1.5,y-1.5,3,3); });
  }
  function render() {
    ctx.clearRect(0, 0, width, height);
    const t = reducedMotion ? .5 : frame * .008;
    particles.forEach(p => {
      if (!reducedMotion) p.y -= p.speed;
      if (p.y < 0) p.y = 1;
      ctx.fillStyle = `rgba(220,220,220,${.18 + p.r * .13})`;
      ctx.beginPath(); ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2); ctx.fill();
    });
    drawIcosahedron(width * .58, height * .48, Math.min(width, height) * .28, t);
    drawCube(width * .24, height * .67, Math.min(width, height) * .12, -t * .7, .65);
    drawCube(width * .83, height * .69, Math.min(width, height) * .09, t * .9, .42);
    drawCube(width * .78, height * .19, Math.min(width, height) * .055, -t, .35);
    frame++;
    if (!reducedMotion) animationId = requestAnimationFrame(render);
  }
  const observer = new ResizeObserver(() => { resize(); if (reducedMotion) render(); });
  observer.observe(canvas);
  resize(); render();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && animationId) cancelAnimationFrame(animationId);
    else if (!document.hidden && !reducedMotion) { cancelAnimationFrame(animationId); render(); }
  });
})();
