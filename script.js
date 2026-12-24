/**
 * GoutamLabs | Interactive behavior & Google Drive / Sheets integration
 */

const CONFIG = {
  // Paste your deployed Google Apps Script Web App URL here to store inquiries in Google Sheets:
  GOOGLE_SHEETS_WEBAPP_URL: '',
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
    category: 'Observability & Governance',
    title: 'Beacon',
    subtitle: 'Plug-and-Play AI Observability, Evals & Guardrails',
    problem:
      'Enterprise GenAI teams often ship agents without unified telemetry, making it hard to trace where token spend, latency spikes, PII leaks, or prompt injections occur across multi-step workflows.',
    diagram:
`[App Entrypoint: init_beacon()]
        │
        ▼
[OpenTelemetry + OpenInference Span Tree]
  ├── Orchestrator ──▶ Agent ──▶ LLM Call (Tokens / Cost / Latency)
  └── Tool Execution ──▶ Vector / SQL DB
        │
        ├──▶ [Elasticsearch Telemetry Store & Dashboards]
        └──▶ [Inline Evals: PII · Prompt Injection · Groundedness]`,
    architecture:
      'Designed an enterprise-wide, plug-and-play observability boilerplate initialised from the application entry point. Instrumented end-to-end OpenTelemetry and OpenInference traces across orchestration, agents, LLM calls, tools, and database operations, routing telemetry to Elasticsearch while integrating response-quality, PII, and prompt-injection evaluations.',
    outcome:
      'Eliminated per-app instrumentation friction, enabled trace drill-down from response behaviour to exact cost and latency drivers, and unified operational telemetry with AI safety signals.',
    tags: ['OpenTelemetry', 'OpenInference', 'Elasticsearch', 'DeepEval', 'MLflow', 'PII & Injection Eval'],
  },
  omnireason: {
    category: 'Multi-Agent Systems',
    title: 'OmniReason',
    subtitle: 'Hierarchical Multi-Agent Research & Analytics Engine',
    problem:
      'Complex analytical and research questions cannot be solved by single-pass RAG; they require decomposing goals across structured databases, unstructured documents, live web context, and verifiable statistical/ML computation.',
    diagram:
`[Root Planner] ◄──(Iterative Refinement)──► [Critic & Groundedness Gate]
      │
      ├──▶ Structured Agent   (NL-to-SQL · Relational Schemas)
      ├──▶ Unstructured Agent (Agentic RAG · Reranking)
      ├──▶ Web Search Agent   (SerpApi · OpenAI API)
      └──▶ Code Sandbox       (ML Algorithms · Statistical Testing)`,
    architecture:
      'Engineered a hierarchical multi-agent architecture where a root Planner decomposes tasks and delegates to specialist sub-agents across structured data (NL-to-SQL), unstructured documents, and web search, paired with an isolated code-execution harness for ML algorithms and statistical testing. A Critic loop reviews intermediate outputs and enforces groundedness checks.',
    outcome:
      'Delivered auditable, multi-step research synthesis backed by statistical rigour and automated verification that every claim traces to retrieved evidence.',
    tags: ['LangGraph', 'OpenAI Agents SDK', 'NL-to-SQL', 'Code Sandbox', 'Statistical Testing', 'Groundedness'],
  },
  axiom: {
    category: 'Semantic Layer · MCP',
    title: 'Axiom',
    subtitle: 'Enterprise Ontology & Semantic Access Layer',
    problem:
      'LLM agents struggle when enterprise knowledge is split between undocumented relational tables and unstructured document silos, leading to hallucinated SQL joins and fragmented retrieval.',
    diagram:
`[AI Agents / Downstream Apps]
        │  (Model Context Protocol)
        ▼
[Axiom MCP Server]
  ├── Structured Ontology  (Tables · Keys · Joins · Business Definitions)
  └── Unstructured Graph   (Knowledge Graph · Embeddings · Hybrid Search)`,
    architecture:
      'Designed a semantic access layer exposed through a Model Context Protocol (MCP) server. Modelled structured data semantics (tables, keys, relationships, and business descriptions) alongside unstructured knowledge in a graph with embeddings and hybrid retrieval.',
    outcome:
      'Created a consistent, protocol-native discovery and retrieval path so any MCP-compatible agent can query connected enterprise context reliably.',
    tags: ['MCP Server', 'Enterprise Ontology', 'GraphRAG', 'Azure AI Search', 'Hybrid Retrieval'],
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
    document.title = `${note.title} | Goutam Jain | goutamlabs.in`;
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
      source: window.location.hostname || 'goutamlabs.in',
    };

    if (!CONFIG.GOOGLE_SHEETS_WEBAPP_URL) {
      const subject = encodeURIComponent(`[GoutamLabs · ${intent}] Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nOrganization: ${organization || 'N/A'}\nIntent: ${intent}\n\n${message}`
      );
      window.location.href = `mailto:${CONFIG.CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      statusEl.className = 'form-status success';
      statusEl.textContent = 'Opened your email client (connect Google Sheets URL in script.js for direct Drive storage).';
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
      statusEl.className = 'form-status success';
      statusEl.textContent = 'Inquiry saved. Thank you, I will respond shortly.';
      showToast('Inquiry submitted successfully.');
    } catch (err) {
      statusEl.className = 'form-status error';
      statusEl.textContent = `Could not send automatically. Please email ${CONFIG.CONTACT_EMAIL}.`;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Inquiry';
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
