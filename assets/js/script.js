/**
 * GoutamLabs | Interactive behavior & Google Drive / Sheets integration
 */

const CONFIG = {
  // Paste your deployed Google Apps Script Web App URL here to store inquiries in Google Sheets:
  GOOGLE_SHEETS_WEBAPP_URL: 'https://script.google.com/macros/s/AKfycbx2m7bYACgIaSxE28aR8P49ZWZn9oO7IgQ1v1s7MCMX8iIkL8YXi3-ooAD52xuTf2eBbg/exec',
  // Paste your public Google Drive Resume PDF link here (e.g. https://drive.google.com/file/d/.../view):
  GOOGLE_DRIVE_RESUME_URL: 'https://drive.google.com/file/d/1SFIOCRg9m4VHc9eKD0KmOjlIVKD82Sel/view?usp=sharing',
  CONTACT_EMAIL: 'goutam.jain.tech@gmail.com',
  // Optional live deployed app URLs for playground.html (leave empty to hide the Launch button):
  PLAYGROUND_URLS: {
    beacon: '',
    omnireason: '',
    axiom: '',
  },
  // Paste your exact Credly / Databricks / Anthropic certification verification URLs here:
  CERT_URLS: {
    claude: 'https://www.credly.com/badges/5ea98705-8a6e-4cf7-9024-b4ba0257be73/linked_in_profile',
    'databricks-genai': 'https://credentials.databricks.com/6e13a502-8b88-4039-8358-600d78d59ee0',
    'databricks-context': 'https://credentials.databricks.com/39851a9b-b62d-41f4-841c-cc9b9d52896c#acc.VvWXr1EI',
    'fractal-genai': 'https://www.credential.net/350dd6b2-cfa4-4113-9fa2-e434316d3938#acc.TluN2Yda',
    'fractal-llmops': 'https://www.credential.net/351779ca-ac36-4da3-832e-93e3815c4a5d#acc.EHklvIjh',
    'coursera-ai': 'https://www.coursera.org/account/accomplishments/verify/S6OORPUPHY3H',
  },
};

const SYSTEMS_DATA = {
  beacon: {
    category: 'Observability · AgentOps',
    title: 'Beacon: Deterministic AgentOps & Governance Engine',
    subtitle: 'Zero-touch OpenInference telemetry paired with deterministic compliance guardrails and independent RAGAS/DeepEval quality auditing.',
    problem:
      'Building an agent is easy; making it reliable without AI slop or self-grading bias is hard. Teams need full trace visibility alongside deterministic compliance gates that agents cannot alter or bypass.',
    diagram:
`[App Entrypoint: init_beacon()]
        │
        ▼
[OpenTelemetry + OpenInference Span Tree]
  ├── Orchestrator ──▶ Agent ──▶ LLM Call (Tokens / Cost / Latency)
  └── Tool Execution ──▶ Vector / SQL DB
        │
        ├──▶ [Deterministic Policy Gates: HIPAA/GDPR PII · Prompt-Injection Block]
        ├──▶ [Independent Quality Audit: DeepEval / RAGAS (Groundedness · Faithfulness)]
        └──▶ [Elasticsearch Root-Cause Trace Index]`,
    architecture:
      'Beacon decouples agent execution from self-grading by capturing end-to-end OpenTelemetry and OpenInference traces across orchestrator, LLM, tool, and database spans. It enforces deterministic policy gates (HIPAA/GDPR PII redaction and prompt-injection blocking that agents cannot alter or bypass) alongside independent DeepEval scoring for groundedness, relevance, and faithfulness, indexed in Elasticsearch for root-cause trace inspection.',
    outcome:
      'Eliminates per-app instrumentation friction, prevents agents from bypassing compliance guardrails, and gives engineers root-cause trace inspection across cost, latency, and quality.',
    tags: ['OpenTelemetry', 'OpenInference', 'Deterministic Guardrails', 'DeepEval', 'Elasticsearch'],
  },
  omnireason: {
    category: 'Agentic Systems · Indian Markets',
    title: 'OmniReason: Multi-Agent Equity Research Engine',
    subtitle: 'Planner–Verifier synthesis engine unifying grounded SQL retrieval, Agentic RAG, Indian market MCPs, and a deterministic Quant Harness.',
    problem:
      'NSE/BSE equity research requires synthesizing proprietary structured tables, dense SEBI DRHPs, annual reports, earnings concalls, live market feeds, and quantitative valuation models without schema errors or hallucinated citations.',
    diagram:
`[Central Planner] ◄──(Citation Grounding)──► [Verifier Gate]
      │
      ├── 1. Local-First: NL-to-SQL (Schema & Syntax Verification Loop)
      ├── 2. Local-First: Agentic RAG (SEBI DRHPs · Annual Reports · Concalls)
      ├── 3. Enrichment:  Macro/Micro Web Search + Indian Market MCPs (Kite MCP / Dhan MCP)
      └── 4. Execution:   Isolated Quant Harness (Valuation & Statistical Tests)`,
    architecture:
      'A framework-agnostic research architecture for NSE/BSE equities. A central Planner enforces a local-first retrieval hierarchy, running NL-to-SQL with an automated schema/syntax verification loop over proprietary tables and Agentic RAG across SEBI DRHPs, annual reports, and earnings concalls, before enriching with macro/micro web search and Indian Market MCPs (Kite MCP / Dhan MCP). All valuation models and statistical tests execute inside an isolated Quant Harness, gated by a Verifier.',
    outcome:
      'Delivers institutional-grade equity research synthesis where every metric, ratio, and valuation output is deterministically computed and strictly grounded in verified citations.',
    tags: ['Agentic RAG', 'NL-to-SQL Loop', 'Indian Market MCP', 'Quant Harness', 'Planner–Verifier'],
  },
  axiom: {
    category: 'Context & Ontology · MCP',
    title: 'Axiom: Sovereign Enterprise Ontology & MCP Layer',
    subtitle: "Own your ontology instead of renting a vendor's: capture first-mover advantage and move freely across any data or model layer.",
    problem:
      "Proprietary database ontologies lock organizations inside a single vendor's walls, while waiting to map enterprise data means digging a well when the house is on fire.",
    diagram:
`[Any Frontier Model / AI Agent]
        │  (Open Model Context Protocol)
        ▼
[Axiom Sovereign MCP Layer]
  ├── Relational Ontology  (Schemas · Keys · Joins · KPIs)
  └── Document & Graph     (GraphRAG · Embeddings · Hybrid Search)
        │
        ▼
[Any Storage Layer: Zero Vendor Lock-In]`,
    architecture:
      'Axiom puts a self-owned domain ontology in your hands, unifying relational schemas, KPIs, and document graphs via open Model Context Protocol (MCP). It decouples semantic definitions from underlying databases and LLM providers so teams can traverse across any storage or model layer without lock-in.',
    outcome:
      'Delivers deep organizational visibility, zero vendor lock-in, and first-mover advantage on every frontier model release.',
    tags: ['Model Context Protocol', 'Sovereign Ontology', 'GraphRAG', 'Zero Lock-In', 'First-Mover AI'],
  },
};

const NOTES_DATA = {
  'beacon-otel': {
    category: 'Observability',
    readTime: '6 min read',
    title: 'Zero-Touch OpenTelemetry for Multi-Agent Systems',
    summary:
      'How to design an entry-point telemetry hook that captures agent, LLM, tool, and DB spans alongside inline PII and prompt-injection evals.',
    externalUrl: '', // Optional: set a LinkedIn/Medium/Google Docs URL if hosted externally
    sections: [
      {
        heading: 'Why Manual Tracing Breaks Down Across Teams',
        paragraphs: [
          'When every GenAI service wires its own logging, teams end up with inconsistent span names, missing token counts, and blind spots between the orchestrator and downstream tool or database calls.',
          'The fix is a plug-and-play boilerplate initialised once at the application entry point, before any agent or FastAPI route executes.',
        ],
      },
      {
        heading: 'Span Hierarchy & Cost Attribution',
        bullets: [
          'Instrument OpenTelemetry + OpenInference spans across Orchestrator → Agent → LLM → Tool → SQL/Vector DB.',
          'Route structured traces to Elasticsearch so engineers can drill down from a slow or expensive response to the exact tool or retrieval step.',
          'Attach inline PII detection, prompt-injection defence, and groundedness scores to the same trace ID.',
        ],
      },
    ],
  },
  'axiom-mcp': {
    category: 'MCP & Ontology',
    readTime: '7 min read',
    title: 'Bridging SQL Schemas and Knowledge Graphs with MCP',
    summary:
      'Why pure vector RAG fails on relational enterprise data, and how an ontology-backed MCP server eliminates hallucinated joins.',
    externalUrl: '',
    sections: [
      {
        heading: 'The Missing Semantic Layer in Enterprise AI',
        paragraphs: [
          'Chunking documents into a vector database solves unstructured search, but enterprise decisions live across relational tables, foreign keys, and business definitions.',
          'Exposing an explicit enterprise ontology through a Model Context Protocol (MCP) server gives every agent a deterministic contract for discovering schemas and relationships.',
        ],
      },
      {
        heading: 'Hybrid Context Discovery',
        bullets: [
          'Model structured metadata: tables, primary/foreign keys, valid join paths, and business glossary descriptions.',
          'Pair structured schema discovery with GraphRAG and embeddings for unstructured domain manuals.',
          'Standardize tool discovery over MCP so downstream agents consume context without bespoke glue code.',
        ],
      },
    ],
  },
  'llm-cost-routing': {
    category: 'Unit Economics',
    readTime: '5 min read',
    title: 'Cutting LLM Inference Spend by 87.5% in Production',
    summary:
      'Practical patterns for dynamic model routing, prompt/context compression, and semantic caching without sacrificing response groundedness.',
    externalUrl: '',
    sections: [
      {
        heading: 'Stop Sending Every Task to Frontier Models',
        paragraphs: [
          'Most enterprise workflows waste tokens by routing simple classification, extraction, and schema-lookup steps to flagship reasoning models.',
          'By pairing trace-level token attribution with intentional model routing, teams can reserve heavy models strictly for synthesis and critic review.',
        ],
      },
      {
        heading: 'Four Levers That Compound',
        bullets: [
          'Dynamic Model Routing: route deterministic or narrow tasks to fast, low-cost models.',
          'Context Engineering: prune redundant retrieved chunks and enforce strict schema budgets.',
          'Prompt & Semantic Caching: cache stable system instructions and recurring retrieval patterns.',
          'Agent Guardrails: cap runaway planner-critic loops with explicit step budgets.',
        ],
      },
    ],
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  initExperienceYears();
  initThemeToggle();
  initMobileMenu();
  initSystemFilters();
  initArchitectureModal();
  initNoteReaderModal();
  initLearningHub();
  initNotesPage();
  initPlaygroundLiveLinks();
  initCertVerifyLinks();
  initResumeLink();
  initCopyEmail();
  initInquiryForm();
  initScrollReveals();
});

function initExperienceYears() {
  const el = document.getElementById('experience-years');
  if (!el) return;
  const start = new Date(2022, 7, 1); // Aug 2022 (Freelance AI Engineering start)
  const now = new Date();
  const years = Math.max(2, (now - start) / (1000 * 60 * 60 * 24 * 365.25));
  el.textContent = years.toFixed(1);
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('goutamlabs-theme', next);
    } catch (e) {}
  });
}

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('mobile-nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const isHidden = nav.hasAttribute('hidden');
    if (isHidden) {
      nav.removeAttribute('hidden');
      btn.setAttribute('aria-expanded', 'true');
    } else {
      nav.setAttribute('hidden', '');
      btn.setAttribute('aria-expanded', 'false');
    }
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.setAttribute('hidden', '');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

function initSystemFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.system-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });

      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });
}

function initArchitectureModal() {
  const modal = document.getElementById('arch-modal');
  const closeBtn = document.getElementById('modal-close');
  const inquireBtn = document.getElementById('modal-inquire-btn');
  if (!modal) return;

  const openModal = (key) => {
    const data = SYSTEMS_DATA[key];
    if (!data) return;
    document.getElementById('modal-category').textContent = data.category;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-subtitle').textContent = data.subtitle || '';
    document.getElementById('modal-diagram').textContent = data.diagram || '';
    document.getElementById('modal-problem').textContent = data.problem;
    document.getElementById('modal-architecture').textContent = data.architecture;
    document.getElementById('modal-outcome').textContent = data.outcome;

    const tagsEl = document.getElementById('modal-tags');
    tagsEl.innerHTML = '';
    data.tags.forEach((tag) => {
      const li = document.createElement('li');
      li.textContent = tag;
      tagsEl.appendChild(li);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.view-arch-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.system));
  });

  closeBtn?.addEventListener('click', closeModal);
  inquireBtn?.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

function renderNoteSections(container, note) {
  container.innerHTML = '';
  (note.sections || []).forEach((sec) => {
    if (sec.heading) {
      const h4 = document.createElement('h4');
      h4.textContent = sec.heading;
      container.appendChild(h4);
    }
    (sec.paragraphs || []).forEach((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      container.appendChild(p);
    });
    if (sec.bullets && sec.bullets.length) {
      const ul = document.createElement('ul');
      sec.bullets.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        ul.appendChild(li);
      });
      container.appendChild(ul);
    }
  });
}

function initNoteReaderModal() {
  const modal = document.getElementById('note-modal');
  const closeBtn = document.getElementById('note-modal-close');
  if (!modal) return;

  const openNote = (slug) => {
    const note = NOTES_DATA[slug];
    if (!note) return;
    if (note.externalUrl) {
      window.open(note.externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    document.getElementById('note-modal-category').textContent = note.category;
    document.getElementById('note-modal-title').textContent = note.title;
    document.getElementById('note-modal-meta').textContent = `${note.readTime} · Goutam Jain`;
    renderNoteSections(document.getElementById('note-modal-body'), note);
    const fullLink = document.getElementById('note-modal-full-link');
    if (fullLink) fullLink.href = `notes.html?note=${encodeURIComponent(slug)}`;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeNote = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.read-note-btn');
    if (btn) openNote(btn.dataset.note);
  });

  closeBtn?.addEventListener('click', closeNote);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeNote();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeNote();
  });
}

function initLearningHub() {
  const listEl = document.getElementById('learning-notes-list');
  if (!listEl) return;

  const renderList = (filter) => {
    listEl.innerHTML = '';
    Object.entries(NOTES_DATA).forEach(([key, note]) => {
      if (filter && filter !== 'all' && note.category !== filter) return;
      const row = document.createElement('article');
      row.className = 'note-row';
      const fullHref = note.externalUrl || `notes.html?note=${encodeURIComponent(key)}`;
      const extAttr = note.externalUrl ? ' target="_blank" rel="noopener noreferrer"' : '';
      row.innerHTML = `
        <div class="note-meta">
          <span class="pill mono">${note.category}</span>
          <span class="note-readtime mono">${note.readTime}</span>
        </div>
        <div class="note-main">
          <h3>${note.title}</h3>
          <p>${note.summary}</p>
        </div>
        <div class="note-actions">
          <button class="text-btn read-note-btn" type="button" data-note="${key}">Quick Read</button>
          <a class="note-ext-link mono" href="${fullHref}"${extAttr}>Full Page ↗</a>
        </div>
      `;
      listEl.appendChild(row);
    });
  };

  renderList('all');

  const filterButtons = document.querySelectorAll('[data-note-filter]');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      renderList(btn.dataset.noteFilter);
    });
  });
}

function initNotesPage() {
  const indexView = document.getElementById('notes-index-view');
  const detailView = document.getElementById('note-detail-view');
  if (!indexView || !detailView) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('note');

  if (slug && NOTES_DATA[slug]) {
    const note = NOTES_DATA[slug];
    document.title = `${note.title} | Goutam Jain | goutamlabs.github.io`;
    document.getElementById('article-category').textContent = note.category;
    document.getElementById('article-title').textContent = note.title;
    document.getElementById('article-meta').textContent = `${note.readTime} · By Goutam Jain`;
    renderNoteSections(document.getElementById('article-body'), note);
    detailView.hidden = false;
    return;
  }

  const listEl = document.getElementById('notes-index-list');
  Object.entries(NOTES_DATA).forEach(([key, note]) => {
    const row = document.createElement('article');
    row.className = 'note-row';
    const targetHref = note.externalUrl || `notes.html?note=${encodeURIComponent(key)}`;
    const targetAttr = note.externalUrl ? ' target="_blank" rel="noopener noreferrer"' : '';
    row.innerHTML = `
      <div class="note-meta">
        <span class="pill mono">${note.category}</span>
        <span class="note-readtime mono">${note.readTime}</span>
      </div>
      <div class="note-main">
        <h3>${note.title}</h3>
        <p>${note.summary}</p>
      </div>
      <div class="note-actions">
        <a class="text-btn" href="${targetHref}"${targetAttr}>Read Note →</a>
      </div>
    `;
    listEl.appendChild(row);
  });
  indexView.hidden = false;
}

function initPlaygroundLiveLinks() {
  const urls = CONFIG.PLAYGROUND_URLS || {};
  document.querySelectorAll('[data-live-app]').forEach((link) => {
    const key = link.dataset.liveApp;
    if (urls[key]) {
      link.href = urls[key];
      link.hidden = false;
    } else {
      link.hidden = true;
    }
  });
}

function initCertVerifyLinks() {
  const urls = CONFIG.CERT_URLS || {};
  document.querySelectorAll('[data-cert]').forEach((link) => {
    const key = link.dataset.cert;
    if (urls[key]) {
      link.href = urls[key];
    }
  });
}

function initResumeLink() {
  const resumeLink = document.getElementById('resume-link');
  if (!resumeLink) return;

  if (CONFIG.GOOGLE_DRIVE_RESUME_URL) {
    resumeLink.href = CONFIG.GOOGLE_DRIVE_RESUME_URL;
    resumeLink.target = '_blank';
    resumeLink.rel = 'noopener noreferrer';
  } else {
    resumeLink.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Add your Google Drive PDF link in script.js (GOOGLE_DRIVE_RESUME_URL), or request via the form.');
      document.getElementById('inquire')?.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

function initCopyEmail() {
  const btn = document.getElementById('copy-email-btn');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(CONFIG.CONTACT_EMAIL);
      showToast(`Copied ${CONFIG.CONTACT_EMAIL}`);
    } catch (e) {
      showToast(CONFIG.CONTACT_EMAIL);
    }
  });
}

function initInquiryForm() {
  const form = document.getElementById('inquiry-form');
  const intentInput = document.getElementById('inquiry-intent');
  const intentPills = document.querySelectorAll('.intent-pill');
  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');
  if (!form) return;

  intentPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      intentPills.forEach((p) => {
        const isSelected = p === pill;
        p.classList.toggle('active', isSelected);
        p.setAttribute('aria-checked', isSelected ? 'true' : 'false');
      });
      if (intentInput) intentInput.value = pill.dataset.intent;
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const organization = form.organization.value.trim();
    const message = form.message.value.trim();
    const intent = intentInput ? intentInput.value : 'General Inquiry';

    if (!name || !email || !message) {
      statusEl.className = 'form-status error';
      statusEl.textContent = 'Please fill in your name, email, and message.';
      return;
    }

    const payload = {
      timestamp: new Date().toISOString(),
      intent,
      name,
      email,
      organization,
      message,
      website: form.website ? form.website.value.trim() : '',
      source: window.location.hostname || 'goutamlabs.github.io',
    };

    const subject = encodeURIComponent(`[GoutamLabs · ${intent}] Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nOrganization: ${organization || 'N/A'}\nTopic: ${intent}\n\n${message}`
    );
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONFIG.CONTACT_EMAIL)}&su=${subject}&body=${body}`;
    const mailtoUrl = `mailto:${CONFIG.CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    if (!CONFIG.GOOGLE_SHEETS_WEBAPP_URL) {
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      statusEl.className = 'form-status success';
      statusEl.innerHTML = `Opened Gmail compose. <a href="${mailtoUrl}" style="color:inherit;text-decoration:underline;">Use default mail app</a>`;
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      await fetch(CONFIG.GOOGLE_SHEETS_WEBAPP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });

      form.reset();
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      statusEl.className = 'form-status success';
      statusEl.innerHTML = `Inquiry saved &amp; Gmail compose opened. <a href="${gmailUrl}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline;">Open Gmail ↗</a>`;
      showToast('Inquiry saved.');
    } catch (err) {
      statusEl.className = 'form-status error';
      statusEl.innerHTML = `Could not save automatically. <a href="${gmailUrl}" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:underline;">Send via Gmail ↗</a>`;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Message';
    }
  });
}

function initScrollReveals() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const targets = document.querySelectorAll(
    '.hero .eyebrow, .hero .hero-title, .hero .hero-lead, .hero .hero-actions, .section-header, .card, .metric-card, .principle-item, .lane-step, .empty-state'
  );
  if (!targets.length) return;

  targets.forEach((el) => {
    el.classList.add('reveal');
    const parent = el.parentElement;
    if (parent && (parent.classList.contains('grid-2') || parent.classList.contains('grid-3') || parent.classList.contains('metrics-strip') || parent.classList.contains('principles-strip') || parent.classList.contains('career-lane') || parent.classList.contains('credentials-grid'))) {
      const idx = Array.from(parent.children).indexOf(el);
      if (idx > 0) {
        el.style.setProperty('--reveal-delay', `${Math.min(idx * 65, 260)}ms`);
      }
    }
  });

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}
