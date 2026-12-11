/* ==========================================================================
   PSYCHOLEXICON MASTER ENGINE (PHASE 1 + PHASE 2)
   "Where Psychology Becomes Play."
   READING GENERATES KNOWLEDGE -> KNOWLEDGE POWERS GAMES -> PERFORMANCE GUIDES PROGRESSION
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE = {
    PROGRESS: 'pl_master_progress_v1',
    STATS: 'pl_master_stats_v1',
    CONTENT_CACHE: 'pl_master_content_v1',
    ARCH_CACHE: 'pl_master_arch_v1',
    BOOKMARKS: 'pl_master_bookmarks_v1',
    HIGHLIGHTS: 'pl_master_highlights_v1',
    READER_PREFS: 'pl_master_reader_prefs_v1',
    PROXY_URL: 'pl_groq_proxy_url_v1',
    LOCAL_GROQ_KEY: 'pl_groq_api_key',
    THEME: 'pl_theme_v1',
  };

  // Exact 20 Predefined Categories from Master Prompt Section 3
  const CATEGORIES = [
    { id: 'cat_01', title: 'General Psychology', icon: '🧠', qbankMatch: 'History of Psychology', units: ['Foundations & Scope of Psychology', 'Consciousness, Sensation & Perception', 'Motivation, Emotion & Learning', 'Applied Perspectives in Daily Life'] },
    { id: 'cat_02', title: 'Cognitive Psychology', icon: '💭', qbankMatch: 'Cognitive Psychology', units: ['Introduction to Cognition', 'Attention & Executive Control', 'Perception & Pattern Recognition', 'Memory Systems, Language & Reasoning'] },
    { id: 'cat_03', title: 'Biological Psychology', icon: '🧬', qbankMatch: 'Biological Psychology', units: ['Neural Communication & Synapses', 'Functional Neuroanatomy', 'Sensory & Motor Pathways', 'Neuroendocrine & Sleep Regulation'] },
    { id: 'cat_04', title: 'Developmental Psychology', icon: '🌱', qbankMatch: 'Developmental Psychology', units: ['Prenatal & Infancy Foundations', 'Cognitive & Language Development', 'Socio-Emotional & Moral Growth', 'Adolescence, Adulthood & Aging'] },
    { id: 'cat_05', title: 'Social Psychology', icon: '🤝', qbankMatch: 'Social Psychology', units: ['Social Cognition & Attribution', 'Attitudes, Persuasion & Dissonance', 'Conformity, Obedience & Group Dynamics', 'Prosocial Behaviour, Prejudice & Aggression'] },
    { id: 'cat_06', title: 'Personality Psychology', icon: '🎭', qbankMatch: 'Personality Psychology', units: ['Psychodynamic & Neo-Freudian Models', 'Trait & Factor Architectures', 'Humanistic & Existential Approaches', 'Social-Cognitive & Biological Perspectives'] },
    { id: 'cat_07', title: 'Abnormal Psychology', icon: '🩺', qbankMatch: 'Abnormal Psychology', units: ['Models of Psychopathology & Classification', 'Anxiety, OCD & Trauma Disorders', 'Mood & Schizophrenia Spectrum Disorders', 'Personality & Neurodevelopmental Disorders'] },
    { id: 'cat_08', title: 'Clinical Psychology', icon: '🏥', qbankMatch: 'Clinical Psychology', units: ['Clinical Assessment & Case Formulation', 'Evidence-Based Psychotherapies', 'Behavioral & Cognitive Interventions', 'Ethics, Crisis Care & Professional Practice'] },
    { id: 'cat_09', title: 'Educational Psychology', icon: '📚', qbankMatch: 'Learning and Memory', units: ['Cognitive & Constructivist Learning', 'Motivation & Classroom Self-Regulation', 'Individual Differences & Giftedness', 'Instructional Design & Assessment'] },
    { id: 'cat_10', title: 'Experimental Psychology', icon: '🔬', qbankMatch: 'Research Methodology', units: ['Psychophysics & Signal Detection', 'Experimental Control & Variables', 'Reaction Time & Conditioning Labs', 'Factorial & Within-Subject Designs'] },
    { id: 'cat_11', title: 'Research Methodology', icon: '🧭', qbankMatch: 'Research Methodology', units: ['Philosophy of Science & Hypotheses', 'Sampling, Validity & Threats to Control', 'Quasi-Experimental & Qualitative Designs', 'Research Ethics & APA Reporting'] },
    { id: 'cat_12', title: 'Psychological Statistics', icon: '📊', qbankMatch: 'Psychological Statistics', units: ['Descriptive Metrics & Normal Distribution', 'Hypothesis Testing, t-Tests & ANOVA', 'Correlation, Regression & Factor Analysis', 'Non-Parametric Tests & Effect Sizes'] },
    { id: 'cat_13', title: 'Learning and Behavioural Psychology', icon: '⚡', qbankMatch: 'Behaviourism', units: ['Classical Conditioning Paradigms', 'Operant Conditioning & Reinforcement', 'Social Learning & Observational Modeling', 'Applied Behaviour Analysis & Extinction'] },
    { id: 'cat_14', title: 'Industrial and Organizational Psychology', icon: '💼', qbankMatch: 'Industrial and Organizational Psychology', units: ['Job Analysis, Selection & Assessment', 'Work Motivation & Job Satisfaction', 'Leadership, Teams & Organizational Culture', 'Occupational Stress & Ergonomics'] },
    { id: 'cat_15', title: 'Health Psychology', icon: '❤️', qbankMatch: 'Motivation and Emotion', units: ['Biopsychosocial Model & Health Beliefs', 'Stress Physiology & Psychoneuroimmunology', 'Coping, Pain & Chronic Illness Management', 'Health Promotion & Behavioral Adherence'] },
    { id: 'cat_16', title: 'Positive Psychology', icon: '✨', qbankMatch: 'Intelligence', units: ['Well-Being, PERMA & Hedonic/Eudaimonic', 'Character Strengths, Grit & Flow', 'Optimism, Hope & Post-Traumatic Growth', 'Mindfulness & Positive Interventions'] },
    { id: 'cat_17', title: 'Counseling Psychology', icon: '🗣️', qbankMatch: 'Psychotherapy', units: ['Core Counseling Skills & Alliance', 'Person-Centered, Gestalt & Existential', 'Career, Family & Multicultural Counseling', 'Ethical Boundaries & Supervision'] },
    { id: 'cat_18', title: 'Community Psychology', icon: '🌍', qbankMatch: 'Social Psychology', units: ['Ecological Systems & Prevention Science', 'Empowerment, Resilience & Advocacy', 'Social Support & Participatory Action', 'Mental Health Policy & Public Programs'] },
    { id: 'cat_19', title: 'Psychometrics and Psychological Assessment', icon: '📐', qbankMatch: 'Psychometrics', units: ['Test Construction & Item Analysis', 'Reliability & Classical Test Theory', 'Validity Frameworks & Factor Structure', 'Norms, Standardization & IRT Basics'] },
    { id: 'cat_20', title: 'History and Systems of Psychology', icon: '🏛️', qbankMatch: 'History of Psychology', units: ['Philosophical Roots & Psychophysics', 'Structuralism, Functionalism & Gestalt', 'Behaviorism, Psychoanalysis & Humanism', 'Cognitive Revolution & Indian Psychology'] },
  ];

  const PART_TOPICS = [
    'Meaning, Scope & Core Definitions',
    'Historical Evolution & Major Milestones',
    'Theoretical Frameworks & Models',
    'Empirical Evidence & Contemporary Applications',
  ];

  const SECTION_TITLES = [
    '1. Introduction',
    '2. Learning Objectives',
    '3. Conceptual Foundations',
    '4. Detailed Academic Explanations',
    '5. Technical Terminology',
    '6. Theories and Theoretical Frameworks',
    '7. Important Psychologists and Researchers',
    '8. Historical Development',
    '9. Research Evidence',
    '10. Practical Examples',
    '11. Applications',
    '12. Critical Evaluation',
    '13. Related Concepts',
    '14. Summary',
    '15. Further Reading',
    '16. Knowledge-Check Questions',
  ];

  const ARCADES = [
    { id: 'anatomy_map', file: 'anatomy_map.html', name: 'Concept Slicer', icon: '⚔️', desc: 'Slice matching studied terms' },
    { id: 'etymology_hunt', file: 'etymology_hunt.html', name: 'Etymology Hunt', icon: '📜', desc: 'Forge roots of studied terms' },
    { id: 'term_matching', file: 'term_matching.html', name: 'Term Matching', icon: '🔗', desc: 'Pair terms & definitions' },
    { id: 'definition_quiz', file: 'definition_quiz.html', name: 'Definition Quiz', icon: '🔎', desc: 'Decode studied mechanisms' },
    { id: 'speed_recall', file: 'speed_recall.html', name: 'Speed Recall', icon: '⚡', desc: '45s studied-fact sprint' },
    { id: 'case_study', file: 'case_study.html', name: 'Case Study', icon: '🩺', desc: 'Applied clinical reasoning' },
    { id: 'visual_vignettes', file: 'visual_vignettes.html', name: 'Visual Vignettes', icon: '🖼️', desc: 'Scenario synthesis lab' },
  ];

  let appState = {
    tab: 'home', // home | read | play | arena | profile
    subView: 'main', // main | category | unit | reader | assessment | game
    catId: null,
    unitIdx: 0,
    partIdx: 0,
    unrestrictedPlay: false,
    readerSearch: '',
    activeSectionIdx: 0,
    activeGame: null,
    activeAssessment: null,
  };

  // ---------- Storage Helpers ----------
  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }
  function writeJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function getProgressMap() {
    return readJson(STORAGE.PROGRESS, {});
  }
  function saveProgressMap(map) {
    writeJson(STORAGE.PROGRESS, map);
  }

  function getStats() {
    return readJson(STORAGE.STATS, {
      xp: 0,
      streak: 1,
      lastStudyDate: null,
      gamesPlayed: 0,
      totalAnswered: 0,
      totalCorrect: 0,
      recentAccuracy: [],
      matchHistory: [],
      achievements: [],
      lastStudiedPartId: null,
    });
  }
  function saveStats(st) {
    writeJson(STORAGE.STATS, st);
  }

  function getReaderPrefs() {
    return readJson(STORAGE.READER_PREFS, { fontSize: 'md' });
  }

  // ---------- Q-Bank Helpers ----------
  function getQbank() {
    if (window.__PL_QBANK_CACHE) return window.__PL_QBANK_CACHE;
    try {
      const el = document.getElementById('qbank-data');
      window.__PL_QBANK_CACHE = el ? JSON.parse(el.textContent || '{}') : { cats: [], items: [] };
    } catch (_) {
      window.__PL_QBANK_CACHE = { cats: [], items: [] };
    }
    return window.__PL_QBANK_CACHE;
  }

  function getCategoryTerms(catObj, unitIdx, partIdx, count) {
    const qb = getQbank();
    const cats = qb.cats || [];
    const items = qb.items || [];
    let cIdx = cats.indexOf(catObj.qbankMatch);
    let pool = cIdx >= 0 ? items.filter((it) => it[1] === cIdx) : items;
    if (!pool.length) pool = items;
    const seed = (CATEGORIES.indexOf(catObj) * 31 + unitIdx * 7 + partIdx * 3) * 5;
    const out = [];
    for (let i = 0; i < Math.min(count, pool.length); i++) {
      out.push(pool[(seed + i) % pool.length]);
    }
    return out;
  }

  // ---------- Curriculum Architecture ----------
  function getPartId(catId, unitIdx, partIdx) {
    const u = String(unitIdx + 1).padStart(2, '0');
    const p = String(partIdx + 1).padStart(2, '0');
    return `${catId}_u${u}_p${p}`;
  }

  function getCategoryUnits(catObj) {
    const arch = readJson(STORAGE.ARCH_CACHE, {});
    if (arch[catObj.id] && Array.isArray(arch[catObj.id].units)) {
      return arch[catObj.id].units;
    }
    return catObj.units.map((uTitle, uIdx) => ({
      unitId: `${catObj.id}_u${String(uIdx + 1).padStart(2, '0')}`,
      title: `Unit ${String(uIdx + 1).padStart(2, '0')}: ${uTitle}`,
      parts: PART_TOPICS.map((pTitle, pIdx) => ({
        partId: getPartId(catObj.id, uIdx, pIdx),
        title: `Part ${String(pIdx + 1).padStart(2, '0')}: ${uTitle} — ${pTitle}`,
      })),
    }));
  }

  function getPartState(partId) {
    const map = getProgressMap();
    return map[partId]?.state || 'not_started';
  }

  function isPartUnlocked(catObj, unitIdx, partIdx) {
    if (unitIdx === 0 && partIdx === 0) return true;
    const units = getCategoryUnits(catObj);
    let prevPartId = null;
    if (partIdx > 0) {
      prevPartId = units[unitIdx].parts[partIdx - 1].partId;
    } else if (unitIdx > 0) {
      const prevUnit = units[unitIdx - 1];
      prevPartId = prevUnit.parts[prevUnit.parts.length - 1].partId;
    }
    if (!prevPartId) return true;
    const prevState = getPartState(prevPartId);
    return prevState === 'reading_completed' || prevState === 'mastered' || prevState === 'assessment_pending';
  }

  function getCategoryProgress(catObj) {
    const units = getCategoryUnits(catObj);
    let total = 0;
    let mastered = 0;
    let completed = 0;
    units.forEach((u) => {
      u.parts.forEach((p) => {
        total++;
        const st = getPartState(p.partId);
        if (st === 'mastered') mastered++;
        if (st === 'mastered' || st === 'reading_completed') completed++;
      });
    });
    const pct = total ? Math.round((completed / total) * 100) : 0;
    return { total, mastered, completed, pct };
  }

  function getCompletedPartEntries() {
    const map = getProgressMap();
    const out = [];
    CATEGORIES.forEach((cat) => {
      const units = getCategoryUnits(cat);
      units.forEach((u, uIdx) => {
        u.parts.forEach((p, pIdx) => {
          const rec = map[p.partId];
          if (rec && (rec.state === 'reading_completed' || rec.state === 'mastered' || rec.state === 'revision_recommended')) {
            out.push({ cat, unit: u, unitIdx: uIdx, part: p, partIdx: pIdx, rec });
          }
        });
      });
    });
    return out;
  }

  // ---------- 16-Section Reading Resource Generator + Groq Cache ----------
  function buildLocalPartResource(catObj, unitIdx, partIdx) {
    const units = getCategoryUnits(catObj);
    const unit = units[unitIdx];
    const part = unit.parts[partIdx];
    const terms = getCategoryTerms(catObj, unitIdx, partIdx, 8);
    const primary = terms.slice(0, 4);
    const secondary = terms.slice(4, 8);

    const termBullets = primary
      .map((t) => `<li><strong>${esc(t[3])}</strong>: ${esc(t[4])}</li>`)
      .join('');
    const deepExplain = terms
      .map((t) => `<p><strong>${esc(t[3])}</strong> — ${esc(t[4])} ${esc(t[5] || '')}</p>`)
      .join('');
    const relatedList = secondary.map((t) => esc(t[3])).join(' • ') || esc(catObj.title);

    const sections = [
      { title: SECTION_TITLES[0], html: `<p><strong>${esc(part.title)}</strong> forms a foundational pillar of <em>${esc(catObj.title)}</em>. At the undergraduate, postgraduate, and UGC NET/JRF levels, mastering this module connects core theoretical vocabulary to experimental design and clinical or real-world interpretation.</p>` },
      { title: SECTION_TITLES[1], html: `<ul><li>Define and differentiate key constructs including ${primary.map((t) => esc(t[3])).join(', ')}.</li><li>Trace the conceptual mechanisms linking empirical findings in ${esc(unit.title)} to broader psychological theory.</li><li>Evaluate strengths, methodological boundaries, and applied implications.</li></ul>` },
      { title: SECTION_TITLES[2], html: `<p>Within ${esc(catObj.title)}, ${esc(unit.title)} investigates how underlying mechanisms organize behavior, cognition, or measurement. Core operational definitions anchor every subsequent hypothesis.</p>` },
      { title: SECTION_TITLES[3], html: deepExplain },
      { title: SECTION_TITLES[4], html: `<ul>${termBullets}</ul>` },
      { title: SECTION_TITLES[5], html: `<p>Theoretical frameworks in ${esc(catObj.title)} bridge descriptive observation and falsifiable prediction. Compare structural, functional, and process-oriented models across ${primary.map((t) => esc(t[3])).join(' and ')}.</p>` },
      { title: SECTION_TITLES[6], html: `<p>Key pioneers and contemporary investigators in ${esc(catObj.title)} established standardized paradigms, psychometric instruments, and neurocognitive or behavioral benchmarks still cited in UGC NET Paper II.</p>` },
      { title: SECTION_TITLES[7], html: `<p>Historically, ${esc(unit.title)} progressed from early philosophical introspection and laboratory measurement toward modern integrative, cross-cultural, and computational frameworks.</p>` },
      { title: SECTION_TITLES[8], html: `<p>Empirical studies consistently emphasize controlled replication, effect-size reporting, and ecological validity when testing constructs such as <strong>${esc(primary[0]?.[3] || catObj.title)}</strong>.</p>` },
      { title: SECTION_TITLES[9], html: `<p><strong>Applied Vignette:</strong> Consider how ${esc(primary[0]?.[3] || 'the core construct')} operates in a university assessment, clinical intake, or organizational setting: ${esc(primary[0]?.[5] || primary[0]?.[4] || '')}</p>` },
      { title: SECTION_TITLES[10], html: `<p>Practitioners apply these principles in diagnostic formulation, educational intervention, workplace optimization, and evidence-based policy.</p>` },
      { title: SECTION_TITLES[11], html: `<p><strong>Critical Evaluation:</strong> While classical models offer parsimony, critics highlight cultural generalizability limits, measurement artifacts, and bidirectional causality that require multi-method triangulation.</p>` },
      { title: SECTION_TITLES[12], html: `<p>Cross-linked concepts for revision: <strong>${relatedList}</strong>.</p>` },
      { title: SECTION_TITLES[13], html: `<p>In summary, ${esc(part.title)} integrates ${terms.length} core concepts within ${esc(catObj.title)}, preparing you for synchronized recall games and analytical MCQs.</p>` },
      { title: SECTION_TITLES[14], html: `<ul><li>Standard University Textbook Reference: Core Chapters on ${esc(catObj.title)} (${esc(unit.title)}).</li><li>NTA UGC NET / JRF Paper II Syllabus Alignment: ${esc(catObj.title)}.</li></ul>` },
      { title: SECTION_TITLES[15], html: `<p>Complete the <strong>Knowledge-Check Assessment</strong> below (minimum 60% accuracy) to mark this part <em>Mastered</em>, earn XP, and unlock the next part.</p>` },
    ];

    return {
      partId: part.partId,
      version: '1.0',
      estimatedMinutes: 6,
      source: 'Academic Core + QBank',
      sections,
      terms,
    };
  }

  function getPartResource(catObj, unitIdx, partIdx) {
    const units = getCategoryUnits(catObj);
    const partId = units[unitIdx].parts[partIdx].partId;
    const cache = readJson(STORAGE.CONTENT_CACHE, {});
    if (cache[partId] && Array.isArray(cache[partId].sections) && cache[partId].sections.length === 16) {
      return cache[partId];
    }
    const built = buildLocalPartResource(catObj, unitIdx, partIdx);
    cache[partId] = built;
    writeJson(STORAGE.CONTENT_CACHE, cache);
    return built;
  }

  // ---------- Optional Groq AI Call (Proxy First, Local Key Fallback) ----------
  async function callGroqOperation(operation, payload) {
    const proxyUrl = (localStorage.getItem(STORAGE.PROXY_URL) || '').trim();
    const localKey = (localStorage.getItem(STORAGE.LOCAL_GROQ_KEY) || '').trim();
    if (!proxyUrl && !localKey) {
      throw new Error('Configure a Groq Backend Proxy URL (recommended) or API Key in Profile → Settings.');
    }

    if (proxyUrl) {
      const resp = await fetch(proxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ operation, payload }),
      });
      const json = await resp.json();
      if (!resp.ok || !json.ok) throw new Error(json.error || 'Backend Groq proxy error');
      return json.data;
    }

    const resp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        temperature: 0.35,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content: `You are the Psycholexicon academic engine. Operation: ${operation}. Return ONLY valid JSON.`,
          },
          { role: 'user', content: JSON.stringify(payload) },
        ],
      }),
    });
    const data = await resp.json();
    if (!resp.ok) throw new Error(data?.error?.message || 'Groq API error');
    return JSON.parse(data?.choices?.[0]?.message?.content || '{}');
  }

  // ---------- Adaptive Difficulty & Question Engine (Phase 2) ----------
  function computeAdaptiveDifficulty() {
    const st = getStats();
    const recent = st.recentAccuracy || [];
    if (recent.length < 2) return 'BEGINNER';
    const avg = recent.slice(-5).reduce((a, b) => a + b, 0) / Math.min(5, recent.length);
    if (avg >= 82) return 'ADVANCED';
    if (avg >= 60) return 'INTERMEDIATE';
    return 'BEGINNER';
  }

  function generateQuestionsFromEntries(entries, gameCategory, difficulty, count) {
    const qb = getQbank();
    const allItems = qb.items || [];
    const pool = [];

    entries.forEach((entry) => {
      const res = getPartResource(entry.cat, entry.unitIdx, entry.partIdx);
      (res.terms || []).forEach((t) => {
        pool.push({ item: t, entry });
      });
    });

    if (!pool.length && appState.unrestrictedPlay) {
      allItems.slice(0, 24).forEach((t) => {
        pool.push({
          item: t,
          entry: {
            cat: CATEGORIES[0],
            part: { partId: 'unrestricted_pool', title: 'Unrestricted Psychology Pool' },
          },
        });
      });
    }

    const typeMap = {
      my_reading: ['Definition Identification', 'Terminology Guessing', 'Multiple-Choice Challenge'],
      revision: ['Word Association', 'Concept Matching', 'Multiple-Choice Challenge'],
      concept_battle: ['Terminology Guessing', 'Definition Identification', 'Concept Matching'],
      theory_challenge: ['Theory Identification', 'Researcher Identification', 'Concept Differentiation'],
      mastery_challenge: ['Scenario-Based Reasoning', 'Critical Thinking Challenge', 'Multiple-Choice Challenge'],
      assessment: ['Knowledge Check', 'Concept Differentiation', 'Scenario-Based Reasoning'],
    };
    const types = typeMap[gameCategory] || typeMap.my_reading;

    const shuffled = pool.slice().sort(() => Math.random() - 0.5).slice(0, count);
    return shuffled.map((row, idx) => {
      const t = row.item;
      const qType = types[idx % types.length];
      const distractors = allItems
        .filter((x) => x[0] !== t[0])
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);

      let prompt = '';
      let options = [];
      let correctAnswer = '';

      if (qType === 'Terminology Guessing' || qType === 'Word Association') {
        prompt = `[${qType}] Which psychological term matches this description: "${t[4]}"`;
        correctAnswer = t[3];
        options = [t[3], ...distractors.map((d) => d[3])];
      } else if (qType === 'Scenario-Based Reasoning' || qType === 'Critical Thinking Challenge') {
        prompt = `[${qType}] ${t[5] || t[4]} — Identify the primary mechanism or concept demonstrated:`;
        correctAnswer = t[3];
        options = [t[3], ...distractors.map((d) => d[3])];
      } else {
        prompt = `[${qType}] What is the accurate academic definition of "${t[3]}"?`;
        correctAnswer = t[4];
        options = [t[4], ...distractors.map((d) => d[4])];
      }

      options = options.sort(() => Math.random() - 0.5);
      return {
        questionId: `q_${row.entry.part.partId}_${t[0]}_${idx}`,
        sourcePartId: row.entry.part.partId,
        sourceTitle: `${row.entry.cat.title} • ${row.entry.part.title}`,
        questionType: qType,
        difficulty,
        prompt,
        options,
        correctAnswer,
        explanation: t[5] || t[4],
        learningObjective: `Master ${t[3]} in ${row.entry.cat.title}`,
      };
    });
  }

  // ---------- Award XP, Streaks & Achievements ----------
  function awardProgressXP(xpGain, accuracyPct, label) {
    const st = getStats();
    const today = new Date().toISOString().slice(0, 10);
    if (st.lastStudyDate && st.lastStudyDate !== today) {
      st.streak = (st.streak || 1) + 1;
    }
    st.lastStudyDate = today;
    st.xp = (st.xp || 0) + xpGain;
    st.gamesPlayed = (st.gamesPlayed || 0) + 1;
    if (typeof accuracyPct === 'number') {
      st.recentAccuracy = [...(st.recentAccuracy || []), accuracyPct].slice(-20);
    }
    st.matchHistory = [
      { label, xp: xpGain, accuracy: accuracyPct, date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      ...(st.matchHistory || []),
    ].slice(0, 15);

    const achs = new Set(st.achievements || []);
    if (st.xp >= 50) achs.add('First Spark (50+ XP)');
    if (st.xp >= 250) achs.add('Scholar Initiate (250+ XP)');
    if (getCompletedPartEntries().length >= 1) achs.add('First Part Mastered');
    if (getCompletedPartEntries().length >= 5) achs.add('Synaptic Streak (5 Parts)');
    if ((accuracyPct || 0) >= 85) achs.add('Precision Analyst (85%+)');
    st.achievements = Array.from(achs);

    saveStats(st);
  }

  // ---------- Helpers ----------
  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatStateBadge(st) {
    const labels = {
      not_started: ['Not Started', ''],
      in_progress: ['In Progress', 'is-progress'],
      reading_completed: ['Reading Completed', 'is-progress'],
      assessment_pending: ['Assessment Pending', 'is-revision'],
      mastered: ['Mastered ✓', 'is-mastered'],
      revision_recommended: ['Revision Recommended', 'is-revision'],
    };
    const [txt, cls] = labels[st] || labels.not_started;
    return `<span class="pm-badge ${cls}">${txt}</span>`;
  }

  // ---------- Shell Mounting & Rendering ----------
  function ensureShell() {
    if (document.getElementById('pm-root')) return;

    // Default to Dark Theme for Deep Purple/Navy gaming identity if user hasn't picked light
    if (!localStorage.getItem(STORAGE.THEME)) {
      localStorage.setItem(STORAGE.THEME, 'dark');
    }
    if (localStorage.getItem(STORAGE.THEME) === 'dark') {
      document.documentElement.classList.add('dark-theme');
    }

    const root = document.createElement('div');
    root.id = 'pm-root';
    root.innerHTML = `
      <header class="pm-topbar">
        <div class="pm-brand">
          <div class="pm-logo-badge">Ψ</div>
          <div style="min-width:0">
            <div class="pm-brand-title">PSYCHOLEXICON</div>
            <div class="pm-brand-sub">Where Psychology Becomes Play</div>
          </div>
        </div>
        <div class="pm-topbar-actions">
          <span id="pm-top-xp" class="pm-xp-pill">⚡ 0 XP</span>
          <button id="pm-theme-btn" type="button" class="pm-icon-btn" title="Toggle Light/Dark">🌓</button>
        </div>
      </header>

      <main id="pm-body" class="pm-body"></main>

      <nav class="pm-bottom-nav" aria-label="Main Navigation">
        <button type="button" class="pm-nav-btn active" data-pm-tab="home"><span class="pm-nav-ico">🏠</span><span>HOME</span></button>
        <button type="button" class="pm-nav-btn" data-pm-tab="read"><span class="pm-nav-ico">📚</span><span>READ</span></button>
        <button type="button" class="pm-nav-btn" data-pm-tab="play"><span class="pm-nav-ico">🎮</span><span>PLAY</span></button>
        <button type="button" class="pm-nav-btn" data-pm-tab="arena"><span class="pm-nav-ico">⚔️</span><span>ARENA</span></button>
        <button type="button" class="pm-nav-btn" data-pm-tab="profile"><span class="pm-nav-ico">👤</span><span>PROFILE</span></button>
      </nav>
    `;
    document.body.appendChild(root);

    root.querySelectorAll('[data-pm-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.tab = btn.getAttribute('data-pm-tab');
        appState.subView = 'main';
        render();
      });
    });

    document.getElementById('pm-theme-btn').addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark-theme');
      localStorage.setItem(STORAGE.THEME, isDark ? 'dark' : 'light');
    });
  }

  function render() {
    ensureShell();
    const st = getStats();
    document.getElementById('pm-top-xp').textContent = `⚡ ${st.xp || 0} XP`;

    document.querySelectorAll('.pm-nav-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-pm-tab') === appState.tab);
    });

    const body = document.getElementById('pm-body');
    body.scrollTop = 0;

    if (appState.tab === 'home') renderHome(body);
    else if (appState.tab === 'read') renderRead(body);
    else if (appState.tab === 'play') renderPlay(body);
    else if (appState.tab === 'arena') renderArena(body);
    else if (appState.tab === 'profile') renderProfile(body);
  }

  // ---------- HOME TAB ----------
  function renderHome(body) {
    const st = getStats();
    const completed = getCompletedPartEntries();
    const diff = computeAdaptiveDifficulty();
    const firstCat = CATEGORIES[0];
    const resumeTarget = st.lastStudiedPartId
      ? findPartById(st.lastStudiedPartId)
      : { cat: firstCat, unitIdx: 0, partIdx: 0 };

    body.innerHTML = `
      <div class="pm-screen">
        <div class="pm-hero">
          <div class="pm-hero-tag">Synchronized Reading → Gaming Ecosystem</div>
          <h2>Reading Generates Knowledge.<br>Knowledge Powers Play.</h2>
          <p>Study structured university modules, pass reading assessments, and unlock adaptive games built strictly from what you have mastered.</p>
          <div class="pm-card-row" style="margin-top:0.25rem">
            <span class="pm-badge">🔥 Streak: ${st.streak || 1}d</span>
            <span class="pm-badge">✅ Studied Parts: ${completed.length}</span>
            <span class="pm-badge">🎯 Level: ${diff}</span>
          </div>
        </div>

        <div class="pm-card">
          <div class="pm-card-row">
            <span class="pm-section-title">Continue Studying</span>
            <span class="pm-badge is-progress">${esc(resumeTarget.cat.title)}</span>
          </div>
          <div style="font-weight:700;font-size:0.94rem">
            ${esc(getCategoryUnits(resumeTarget.cat)[resumeTarget.unitIdx].parts[resumeTarget.partIdx].title)}
          </div>
          <div class="pm-card-row">
            <button id="pm-home-resume" type="button" class="pm-btn pm-btn-primary" style="flex:1">Open 16-Section Reader →</button>
          </div>
        </div>

        <div class="pm-card">
          <div class="pm-card-row">
            <span class="pm-section-title">Adaptive Recommendation</span>
            <span class="pm-badge">${diff}</span>
          </div>
          <p style="font-size:0.84rem;color:var(--pm-muted)">
            ${completed.length === 0
              ? 'Complete your first Reading Part + Knowledge Check in READ to unlock synchronized games in PLAY.'
              : `You have ${completed.length} studied part(s) synced. Launch a Revision Arena or Concept Battle challenge now!`}
          </p>
          <div class="pm-card-row">
            <button id="pm-home-go-read" type="button" class="pm-btn pm-btn-secondary" style="flex:1">Explore 20 Categories</button>
            <button id="pm-home-go-play" type="button" class="pm-btn pm-btn-neon" style="flex:1">Play Synced Games</button>
          </div>
        </div>

        <div class="pm-card">
          <div class="pm-card-row">
            <span class="pm-section-title">Classic Exam & Arcade Mode</span>
            <button id="pm-open-legacy" type="button" class="pm-btn pm-btn-secondary pm-btn-sm">Open UGC NET / CUET Hub →</button>
          </div>
          <p style="font-size:0.78rem;color:var(--pm-muted)">Access the existing 11+11 UGC NET / CUET-PG curriculum and Free Game mode anytime.</p>
        </div>
      </div>
    `;

    document.getElementById('pm-home-resume').addEventListener('click', () => {
      appState.tab = 'read';
      appState.catId = resumeTarget.cat.id;
      appState.unitIdx = resumeTarget.unitIdx;
      appState.partIdx = resumeTarget.partIdx;
      appState.subView = 'reader';
      render();
    });
    document.getElementById('pm-home-go-read').addEventListener('click', () => {
      appState.tab = 'read';
      appState.subView = 'main';
      render();
    });
    document.getElementById('pm-home-go-play').addEventListener('click', () => {
      appState.tab = 'play';
      appState.subView = 'main';
      render();
    });
    document.getElementById('pm-open-legacy').addEventListener('click', () => {
      document.getElementById('pm-root').classList.add('hidden');
      if (typeof window.openSubCategoryHub === 'function') window.openSubCategoryHub();
    });
  }

  function findPartById(partId) {
    for (const cat of CATEGORIES) {
      const units = getCategoryUnits(cat);
      for (let u = 0; u < units.length; u++) {
        for (let p = 0; p < units[u].parts.length; p++) {
          if (units[u].parts[p].partId === partId) {
            return { cat, unitIdx: u, partIdx: p };
          }
        }
      }
    }
    return { cat: CATEGORIES[0], unitIdx: 0, partIdx: 0 };
  }

  // ---------- READ TAB ----------
  function renderRead(body) {
    if (appState.subView === 'category') return renderCategoryUnits(body);
    if (appState.subView === 'unit') return renderUnitParts(body);
    if (appState.subView === 'reader') return renderReader(body);
    if (appState.subView === 'assessment') return renderAssessment(body);

    const cardsHtml = CATEGORIES.map((cat, idx) => {
      const prog = getCategoryProgress(cat);
      return `
        <button type="button" class="pm-cat-card" data-pm-cat="${cat.id}">
          <div class="pm-card-row" style="width:100%">
            <span class="pm-cat-icon">${cat.icon}</span>
            <span class="pm-badge">${String(idx + 1).padStart(2, '0')}</span>
          </div>
          <div class="pm-cat-title">${esc(cat.title)}</div>
          <div style="width:100%">
            <div class="pm-cat-meta"><span>${prog.completed}/${prog.total} Parts</span><span>${prog.pct}%</span></div>
            <div class="pm-progress-track" style="margin-top:0.25rem"><div class="pm-progress-fill" style="width:${prog.pct}%"></div></div>
          </div>
        </button>
      `;
    }).join('');

    body.innerHTML = `
      <div class="pm-screen">
        <div class="pm-card-row">
          <div>
            <div class="pm-section-title">20 Psychology Categories</div>
            <div style="font-size:0.78rem;color:var(--pm-muted)">CATEGORY → UNITS → PARTS → 16-SECTION READER</div>
          </div>
          <span class="pm-badge">20 / 20</span>
        </div>
        <div class="pm-cat-grid">${cardsHtml}</div>
      </div>
    `;

    body.querySelectorAll('[data-pm-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.catId = btn.getAttribute('data-pm-cat');
        appState.subView = 'category';
        render();
      });
    });
  }

  function renderCategoryUnits(body) {
    const cat = CATEGORIES.find((c) => c.id === appState.catId) || CATEGORIES[0];
    const units = getCategoryUnits(cat);
    const prog = getCategoryProgress(cat);

    body.innerHTML = `
      <div class="pm-screen">
        <div class="pm-card-row">
          <button id="pm-back-cats" type="button" class="pm-btn pm-btn-secondary pm-btn-sm">← 20 Categories</button>
          <span class="pm-badge">${prog.pct}% Mastered</span>
        </div>

        <div class="pm-card">
          <div class="pm-card-row">
            <h2 style="font-family:'Space Grotesk',sans-serif;font-size:1.12rem;font-weight:700">${cat.icon} ${esc(cat.title)}</h2>
          </div>
          <div class="pm-progress-track"><div class="pm-progress-fill" style="width:${prog.pct}%"></div></div>
          <div style="font-size:0.78rem;color:var(--pm-muted)">${units.length} Academic Units • ${prog.completed} of ${prog.total} Parts Completed</div>
        </div>

        ${units.map((u, uIdx) => {
          const doneCount = u.parts.filter((p) => {
            const s = getPartState(p.partId);
            return s === 'mastered' || s === 'reading_completed';
          }).length;
          return `
            <button type="button" class="pm-list-item" data-pm-unit="${uIdx}">
              <div style="min-width:0">
                <div style="font-weight:700;font-size:0.9rem">${esc(u.title)}</div>
                <div style="font-size:0.74rem;color:var(--pm-muted)">${doneCount}/${u.parts.length} Parts Completed</div>
              </div>
              <span class="pm-badge">Open →</span>
            </button>
          `;
        }).join('')}
      </div>
    `;

    document.getElementById('pm-back-cats').addEventListener('click', () => {
      appState.subView = 'main';
      render();
    });
    body.querySelectorAll('[data-pm-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.unitIdx = Number(btn.getAttribute('data-pm-unit'));
        appState.subView = 'unit';
        render();
      });
    });
  }

  function renderUnitParts(body) {
    const cat = CATEGORIES.find((c) => c.id === appState.catId) || CATEGORIES[0];
    const units = getCategoryUnits(cat);
    const unit = units[appState.unitIdx] || units[0];

    body.innerHTML = `
      <div class="pm-screen">
        <div class="pm-card-row">
          <button id="pm-back-units" type="button" class="pm-btn pm-btn-secondary pm-btn-sm">← Units</button>
          <span class="pm-badge">${esc(cat.title)}</span>
        </div>

        <div class="pm-card">
          <div style="font-weight:700;font-size:1rem">${esc(unit.title)}</div>
          <div style="font-size:0.76rem;color:var(--pm-muted)">Sequential Unlocking: Complete reading + Knowledge Check to unlock the next part.</div>
        </div>

        ${unit.parts.map((p, pIdx) => {
          const unlocked = isPartUnlocked(cat, appState.unitIdx, pIdx);
          const st = getPartState(p.partId);
          return `
            <button type="button" class="pm-list-item ${unlocked ? '' : 'is-locked'}" data-pm-part="${pIdx}" ${unlocked ? '' : 'disabled'}>
              <div style="min-width:0">
                <div style="font-weight:700;font-size:0.86rem">${esc(p.title)}</div>
                <div style="margin-top:0.35rem">${unlocked ? formatStateBadge(st) : '<span class="pm-badge is-locked">🔒 Locked</span>'}</div>
              </div>
              <span style="font-size:0.9rem">${unlocked ? '📖' : '🔒'}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;

    document.getElementById('pm-back-units').addEventListener('click', () => {
      appState.subView = 'category';
      render();
    });
    body.querySelectorAll('[data-pm-part]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.partIdx = Number(btn.getAttribute('data-pm-part'));
        appState.activeSectionIdx = 0;
        appState.readerSearch = '';
        appState.subView = 'reader';
        render();
      });
    });
  }

  function renderReader(body) {
    const cat = CATEGORIES.find((c) => c.id === appState.catId) || CATEGORIES[0];
    const units = getCategoryUnits(cat);
    const unit = units[appState.unitIdx];
    const part = unit.parts[appState.partIdx];
    const resource = getPartResource(cat, appState.unitIdx, appState.partIdx);
    const prefs = getReaderPrefs();
    const bookmarks = readJson(STORAGE.BOOKMARKS, {});
    const highlights = readJson(STORAGE.HIGHLIGHTS, {});

    // Mark in_progress + last studied
    const map = getProgressMap();
    if (!map[part.partId] || map[part.partId].state === 'not_started') {
      map[part.partId] = { state: 'in_progress', updatedAt: Date.now() };
      saveProgressMap(map);
    }
    const st = getStats();
    st.lastStudiedPartId = part.partId;
    saveStats(st);

    const fontCls = prefs.fontSize === 'lg' ? 'pm-font-lg' : prefs.fontSize === 'sm' ? 'pm-font-sm' : 'pm-font-md';
    const q = (appState.readerSearch || '').trim().toLowerCase();
    const visibleSections = resource.sections.filter((sec) => !q || sec.title.toLowerCase().includes(q) || sec.html.toLowerCase().includes(q));
    const isBookmarked = !!bookmarks[part.partId];

    // Native DND / App Pinning status
    let focusBadge = 'Focus: Optional';
    if (window.AndroidFocusBridge) {
      try {
        const fs = JSON.parse(window.AndroidFocusBridge.getStatusJson());
        focusBadge = `DND: ${fs.dndOn ? 'ON' : 'OFF'} • Pin: ${fs.pinned ? 'ON' : 'OFF'}`;
      } catch (_) {}
    }

    body.innerHTML = `
      <div class="pm-screen">
        <div class="pm-card-row">
          <button id="pm-back-parts" type="button" class="pm-btn pm-btn-secondary pm-btn-sm">← Parts</button>
          <span class="pm-badge">⏱ ~${resource.estimatedMinutes} min • ${focusBadge}</span>
        </div>

        <div class="pm-reader-toolbar">
          <div class="pm-card-row">
            <div style="font-weight:700;font-size:0.84rem;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(part.title)}</div>
            <div style="display:flex;gap:0.3rem;flex-shrink:0">
              <button id="pm-font-dec" type="button" class="pm-btn pm-btn-secondary pm-btn-sm">A-</button>
              <button id="pm-font-inc" type="button" class="pm-btn pm-btn-secondary pm-btn-sm">A+</button>
              <button id="pm-bookmark-btn" type="button" class="pm-btn pm-btn-secondary pm-btn-sm">${isBookmarked ? '🔖 Saved' : '🔖'}</button>
            </div>
          </div>
          <div class="pm-card-row">
            <input id="pm-reader-search" type="search" class="pm-input" placeholder="Search within 16 sections..." value="${esc(appState.readerSearch)}" />
            <button id="pm-groq-enrich" type="button" class="pm-btn pm-btn-neon pm-btn-sm" title="Expand with Groq AI">✨ AI</button>
          </div>
          <div class="pm-pill-scroll">
            ${resource.sections.map((s, idx) => `<button type="button" class="pm-pill-tab ${idx === appState.activeSectionIdx ? 'active' : ''}" data-pm-secjump="${idx}">${idx + 1}</button>`).join('')}
          </div>
        </div>

        <div id="pm-groq-status" style="font-size:0.75rem;color:var(--pm-neon)"></div>

        ${visibleSections.map((sec, idx) => {
          const hlKey = `${part.partId}_s${idx}`;
          const isHl = !!highlights[hlKey];
          return `
            <article id="pm-sec-${idx}" class="pm-reader-section ${fontCls} ${isHl ? 'is-highlighted' : ''}">
              <div class="pm-card-row">
                <h3>${esc(sec.title)}</h3>
                <button type="button" class="pm-btn pm-btn-secondary pm-btn-sm" data-pm-hl="${hlKey}">${isHl ? '★ Highlighted' : '☆ Highlight'}</button>
              </div>
              <div>${sec.html}</div>
            </article>
          `;
        }).join('')}

        <div class="pm-card">
          <div class="pm-card-row">
            <div>
              <div style="font-weight:700;font-size:0.92rem">Complete Reading & Unlock Next Part</div>
              <div style="font-size:0.75rem;color:var(--pm-muted)">Pass the Knowledge-Check Assessment (60%+) to master this part and sync it to PLAY.</div>
            </div>
          </div>
          <button id="pm-start-assessment" type="button" class="pm-btn pm-btn-primary">Start Knowledge-Check Assessment →</button>
        </div>
      </div>
    `;

    document.getElementById('pm-back-parts').addEventListener('click', () => {
      appState.subView = 'unit';
      render();
    });

    document.getElementById('pm-font-dec').addEventListener('click', () => {
      const order = ['sm', 'md', 'lg'];
      const cur = order.indexOf(getReaderPrefs().fontSize);
      writeJson(STORAGE.READER_PREFS, { fontSize: order[Math.max(0, cur - 1)] });
      render();
    });
    document.getElementById('pm-font-inc').addEventListener('click', () => {
      const order = ['sm', 'md', 'lg'];
      const cur = order.indexOf(getReaderPrefs().fontSize);
      writeJson(STORAGE.READER_PREFS, { fontSize: order[Math.min(2, cur + 1)] });
      render();
    });

    document.getElementById('pm-bookmark-btn').addEventListener('click', () => {
      const bm = readJson(STORAGE.BOOKMARKS, {});
      if (bm[part.partId]) delete bm[part.partId];
      else bm[part.partId] = { title: part.title, catTitle: cat.title, savedAt: Date.now() };
      writeJson(STORAGE.BOOKMARKS, bm);
      render();
    });

    document.getElementById('pm-reader-search').addEventListener('input', (e) => {
      appState.readerSearch = e.target.value;
      render();
    });

    body.querySelectorAll('[data-pm-secjump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-pm-secjump'));
        appState.activeSectionIdx = idx;
        const target = document.getElementById(`pm-sec-${idx}`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    body.querySelectorAll('[data-pm-hl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-pm-hl');
        const hl = readJson(STORAGE.HIGHLIGHTS, {});
        if (hl[key]) delete hl[key];
        else hl[key] = { partTitle: part.title, savedAt: Date.now() };
        writeJson(STORAGE.HIGHLIGHTS, hl);
        render();
      });
    });

    document.getElementById('pm-groq-enrich').addEventListener('click', async () => {
      const statusEl = document.getElementById('pm-groq-status');
      statusEl.textContent = 'Generating university-depth PART_CONTENT via Groq...';
      try {
        const data = await callGroqOperation('PART_CONTENT', {
          categoryTitle: cat.title,
          unitTitle: unit.title,
          partId: part.partId,
          partTitle: part.title,
          sectionTitles: SECTION_TITLES,
        });
        if (Array.isArray(data.sections) && data.sections.length >= 4) {
          const cache = readJson(STORAGE.CONTENT_CACHE, {});
          cache[part.partId] = {
            ...resource,
            version: 'groq-1.0',
            source: 'Groq AI Verified',
            sections: data.sections.map((s, i) => ({
              title: s.title || SECTION_TITLES[i] || `Section ${i + 1}`,
              html: s.html || `<p>${esc(s.content || '')}</p>`,
            })),
          };
          writeJson(STORAGE.CONTENT_CACHE, cache);
          render();
        } else {
          statusEl.textContent = 'Invalid Groq JSON schema; keeping verified local academic content.';
        }
      } catch (err) {
        statusEl.textContent = err.message;
      }
    });

    document.getElementById('pm-start-assessment').addEventListener('click', () => {
      const entry = { cat, unit, unitIdx: appState.unitIdx, part, partIdx: appState.partIdx };
      const qs = generateQuestionsFromEntries([entry], 'assessment', computeAdaptiveDifficulty(), 5);
      appState.activeAssessment = { entry, questions: qs, idx: 0, correct: 0, answered: false };
      appState.subView = 'assessment';
      render();
    });
  }

  function renderAssessment(body) {
    const a = appState.activeAssessment;
    if (!a || !a.questions.length) {
      appState.subView = 'reader';
      return render();
    }

    if (a.idx >= a.questions.length) {
      const pct = Math.round((a.correct / a.questions.length) * 100);
      const passed = pct >= 60;
      const map = getProgressMap();
      map[a.entry.part.partId] = {
        state: passed ? 'mastered' : 'revision_recommended',
        scorePct: pct,
        updatedAt: Date.now(),
      };
      saveProgressMap(map);
      awardProgressXP(passed ? 40 : 15, pct, `Assessment: ${a.entry.part.title}`);

      body.innerHTML = `
        <div class="pm-screen">
          <div class="pm-hero">
            <div class="pm-hero-tag">Reading Assessment Result</div>
            <h2>${passed ? 'Part Mastered! 🎉' : 'Revision Recommended 📚'}</h2>
            <p>Score: ${a.correct}/${a.questions.length} (${pct}%) • Earned +${passed ? 40 : 15} XP</p>
          </div>
          <div class="pm-card">
            <p style="font-size:0.86rem;color:var(--pm-muted)">
              ${passed
                ? 'Next Part unlocked! This module is now synced into PLAY for Concept Battles, Revision Arena, and all 7 Arcades.'
                : 'Score 60%+ to unlock the next Part. Review the 16-section reader and retry.'}
            </p>
            <div class="pm-card-row">
              <button id="pm-ass-back-unit" type="button" class="pm-btn pm-btn-secondary" style="flex:1">Back to Parts</button>
              <button id="pm-ass-go-play" type="button" class="pm-btn pm-btn-primary" style="flex:1">Play Synced Games →</button>
            </div>
          </div>
        </div>
      `;
      document.getElementById('pm-ass-back-unit').addEventListener('click', () => {
        appState.subView = 'unit';
        render();
      });
      document.getElementById('pm-ass-go-play').addEventListener('click', () => {
        appState.tab = 'play';
        appState.subView = 'main';
        render();
      });
      return;
    }

    const q = a.questions[a.idx];
    body.innerHTML = `
      <div class="pm-screen">
        <div class="pm-card-row">
          <button id="pm-ass-cancel" type="button" class="pm-btn pm-btn-secondary pm-btn-sm">← Reader</button>
          <span class="pm-badge">Q ${a.idx + 1} / ${a.questions.length} • ${q.difficulty}</span>
        </div>
        <div class="pm-card">
          <div class="pm-section-title">${esc(q.questionType)}</div>
          <div style="font-weight:700;font-size:0.95rem;line-height:1.45">${esc(q.prompt)}</div>
          <div style="display:flex;flex-direction:column;gap:0.5rem;margin-top:0.35rem">
            ${q.options.map((opt, oIdx) => `<button type="button" class="pm-option-btn" data-pm-opt="${oIdx}">${esc(opt)}</button>`).join('')}
          </div>
          <div id="pm-ass-fb" style="font-size:0.82rem;color:var(--pm-muted)"></div>
          <button id="pm-ass-next" type="button" class="pm-btn pm-btn-primary hidden">Next Question →</button>
        </div>
      </div>
    `;

    document.getElementById('pm-ass-cancel').addEventListener('click', () => {
      appState.subView = 'reader';
      render();
    });

    body.querySelectorAll('[data-pm-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (a.answered) return;
        a.answered = true;
        const chosen = q.options[Number(btn.getAttribute('data-pm-opt'))];
        const ok = chosen === q.correctAnswer;
        if (ok) a.correct++;
        body.querySelectorAll('[data-pm-opt]').forEach((b) => {
          const val = q.options[Number(b.getAttribute('data-pm-opt'))];
          if (val === q.correctAnswer) b.classList.add('is-correct');
          else if (b === btn && !ok) b.classList.add('is-wrong');
        });
        document.getElementById('pm-ass-fb').innerHTML = `<strong>${ok ? 'Correct!' : 'Incorrect.'}</strong> ${esc(q.explanation)}`;
        document.getElementById('pm-ass-next').classList.remove('hidden');
      });
    });

    document.getElementById('pm-ass-next').addEventListener('click', () => {
      a.idx++;
      a.answered = false;
      render();
    });
  }

  // ---------- PLAY TAB (Synchronized Reading-to-Game Engine) ----------
  function renderPlay(body) {
    if (appState.subView === 'game') return renderGameSession(body);

    const completed = getCompletedPartEntries();
    const diff = computeAdaptiveDifficulty();
    const canPlay = completed.length > 0 || appState.unrestrictedPlay;

    const modes = [
      { id: 'my_reading', title: 'My Reading Challenges', desc: 'Questions strictly from your completed Parts' },
      { id: 'revision', title: 'Revision Arena', desc: 'Mixed spaced-repetition across studied Parts' },
      { id: 'concept_battle', title: 'Concept Battle', desc: 'Terminology guessing, definitions & matching' },
      { id: 'theory_challenge', title: 'Theory Challenge', desc: 'Theories, researchers & concept differentiation' },
      { id: 'mastery_challenge', title: 'Mastery Challenge', desc: 'Scenario reasoning & critical thinking' },
    ];

    body.innerHTML = `
      <div class="pm-screen">
        <div class="pm-card">
          <div class="pm-card-row">
            <span class="pm-section-title">Reading-to-Game Sync</span>
            <span class="pm-badge ${completed.length ? 'is-mastered' : 'is-revision'}">${completed.length} Parts Synced • ${diff}</span>
          </div>
          <p style="font-size:0.8rem;color:var(--pm-muted)">
            ${completed.length
              ? `Synced to: ${completed.slice(0, 3).map((e) => esc(e.cat.title)).join(', ')}${completed.length > 3 ? '…' : ''}`
              : 'No completed Parts yet. Complete a Reading Assessment in READ, or enable Unrestricted Challenge below.'}
          </p>
          <label style="display:flex;align-items:center;gap:0.5rem;font-size:0.78rem;font-weight:600;cursor:pointer">
            <input id="pm-unrestricted-chk" type="checkbox" ${appState.unrestrictedPlay ? 'checked' : ''} />
            Allow Unrestricted Challenge (include unstudied psychology pool)
          </label>
        </div>

        <div class="pm-section-title">5 Synchronized Game Modes</div>
        ${modes.map((m) => `
          <div class="pm-card">
            <div class="pm-card-row">
              <div style="min-width:0">
                <div style="font-weight:700;font-size:0.94rem">${m.title}</div>
                <div style="font-size:0.76rem;color:var(--pm-muted)">${m.desc}</div>
              </div>
              <button type="button" class="pm-btn pm-btn-primary pm-btn-sm" data-pm-mode="${m.id}" ${canPlay ? '' : 'disabled style="opacity:0.5"'}>Play →</button>
            </div>
          </div>
        `).join('')}

        <div class="pm-section-title">7 Full-Screen Arcades (Synced to Studied Material)</div>
        <div class="pm-cat-grid">
          ${ARCADES.map((a) => `
            <button type="button" class="pm-cat-card" data-pm-arcade="${a.id}" ${canPlay ? '' : 'disabled style="opacity:0.5"'}>
              <div class="pm-cat-icon">${a.icon}</div>
              <div class="pm-cat-title">${a.name}</div>
              <div class="pm-cat-meta"><span>${a.desc}</span></div>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    document.getElementById('pm-unrestricted-chk').addEventListener('change', (e) => {
      appState.unrestrictedPlay = e.target.checked;
      render();
    });

    body.querySelectorAll('[data-pm-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const modeId = btn.getAttribute('data-pm-mode');
        const qs = generateQuestionsFromEntries(completed, modeId, diff, 8);
        if (!qs.length) return;
        appState.activeGame = { modeId, questions: qs, idx: 0, correct: 0, answered: false };
        appState.subView = 'game';
        render();
      });
    });

    body.querySelectorAll('[data-pm-arcade]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const arcId = btn.getAttribute('data-pm-arcade');
        const arc = ARCADES.find((x) => x.id === arcId);
        if (!arc) return;
        launchSyncedArcade(arc, completed);
      });
    });
  }

  function launchSyncedArcade(arc, completedEntries) {
    const terms = [];
    completedEntries.forEach((e) => {
      const res = getPartResource(e.cat, e.unitIdx, e.partIdx);
      (res.terms || []).forEach((t) => terms.push({ term: t[3], def: t[4], exp: t[5], cat: e.cat.title, partId: e.part.partId }));
    });
    const payload = {
      arcadeId: arc.id,
      syncedCount: completedEntries.length,
      terms: terms.slice(0, 30),
    };
    writeJson('pl_active_module_payload', payload);

    const wrap = document.getElementById('arc-fullscreen-wrap');
    const frame = document.getElementById('arc-fullscreen-frame');
    if (wrap && frame) {
      const theme = document.documentElement.classList.contains('dark-theme') ? 'dark' : 'light';
      frame.src = `${arc.file}?theme=${theme}&level=1&embed=1`;
      wrap.classList.remove('hidden');
      frame.onload = () => {
        try { frame.contentWindow.postMessage({ type: 'pl_module_payload', payload }, '*'); } catch (_) {}
      };
    }
  }

  function renderGameSession(body) {
    const g = appState.activeGame;
    if (!g || !g.questions.length) {
      appState.subView = 'main';
      return render();
    }

    if (g.idx >= g.questions.length) {
      const pct = Math.round((g.correct / g.questions.length) * 100);
      const xp = g.correct * 10 + 15;
      awardProgressXP(xp, pct, `Game: ${g.modeId.replace(/_/g, ' ')}`);

      body.innerHTML = `
        <div class="pm-screen">
          <div class="pm-hero">
            <div class="pm-hero-tag">Challenge Complete</div>
            <h2>${g.correct} / ${g.questions.length} Correct (${pct}%)</h2>
            <p>+${xp} XP added • Adaptive Difficulty is now ${computeAdaptiveDifficulty()}</p>
          </div>
          <button id="pm-game-done" type="button" class="pm-btn pm-btn-primary">Back to PLAY Hub</button>
        </div>
      `;
      document.getElementById('pm-game-done').addEventListener('click', () => {
        appState.subView = 'main';
        render();
      });
      return;
    }

    const q = g.questions[g.idx];
    body.innerHTML = `
      <div class="pm-screen">
        <div class="pm-card-row">
          <button id="pm-game-quit" type="button" class="pm-btn pm-btn-secondary pm-btn-sm">← Exit Game</button>
          <span class="pm-badge">Q ${g.idx + 1}/${g.questions.length} • ${q.difficulty}</span>
        </div>
        <div class="pm-card">
          <div style="font-size:0.7rem;color:var(--pm-neon);font-weight:700">Source: ${esc(q.sourceTitle)}</div>
          <div style="font-weight:700;font-size:0.94rem;line-height:1.45">${esc(q.prompt)}</div>
          <div style="display:flex;flex-direction:column;gap:0.5rem">
            ${q.options.map((o, i) => `<button type="button" class="pm-option-btn" data-pm-gopt="${i}">${esc(o)}</button>`).join('')}
          </div>
          <div id="pm-game-fb" style="font-size:0.82rem;color:var(--pm-muted)"></div>
          <button id="pm-game-next" type="button" class="pm-btn pm-btn-primary hidden">Next Challenge →</button>
        </div>
      </div>
    `;

    document.getElementById('pm-game-quit').addEventListener('click', () => {
      appState.subView = 'main';
      render();
    });
    body.querySelectorAll('[data-pm-gopt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (g.answered) return;
        g.answered = true;
        const chosen = q.options[Number(btn.getAttribute('data-pm-gopt'))];
        const ok = chosen === q.correctAnswer;
        if (ok) g.correct++;
        body.querySelectorAll('[data-pm-gopt]').forEach((b) => {
          const val = q.options[Number(b.getAttribute('data-pm-gopt'))];
          if (val === q.correctAnswer) b.classList.add('is-correct');
          else if (b === btn && !ok) b.classList.add('is-wrong');
        });
        document.getElementById('pm-game-fb').innerHTML = `<strong>${ok ? 'Correct!' : 'Incorrect.'}</strong> ${esc(q.explanation)}`;
        document.getElementById('pm-game-next').classList.remove('hidden');
      });
    });
    document.getElementById('pm-game-next').addEventListener('click', () => {
      g.idx++;
      g.answered = false;
      render();
    });
  }

  // ---------- ARENA TAB ----------
  function renderArena(body) {
    const st = getStats();
    body.innerHTML = `
      <div class="pm-screen">
        <div class="pm-hero">
          <div class="pm-hero-tag">Competitive Arena</div>
          <h2>Solo Blitz & Seed Rooms</h2>
          <p>Live 1v1 Firebase Realtime matchmaking is slated for Phase 3. Right now, challenge friends with deterministic Room Seed Codes or check your Match History.</p>
        </div>

        <div class="pm-card">
          <div class="pm-section-title">Room Seed Challenge (Offline-Ready)</div>
          <div class="pm-card-row">
            <input id="pm-room-code" type="text" class="pm-input" placeholder="Enter 6-char room code (e.g. PSYNET)" value="PSYNET" />
            <button id="pm-room-launch" type="button" class="pm-btn pm-btn-primary pm-btn-sm">Start</button>
          </div>
        </div>

        <div class="pm-card">
          <div class="pm-section-title">Recent Match & Assessment History</div>
          ${(st.matchHistory || []).length
            ? st.matchHistory.map((m) => `
              <div class="pm-card-row" style="border-bottom:1px solid var(--pm-border);padding-bottom:0.35rem">
                <span style="font-size:0.8rem;font-weight:600">${esc(m.label)}</span>
                <span class="pm-badge is-mastered">+${m.xp} XP (${m.accuracy}%)</span>
              </div>
            `).join('')
            : '<div style="font-size:0.8rem;color:var(--pm-muted)">No matches played yet.</div>'}
        </div>
      </div>
    `;

    document.getElementById('pm-room-launch').addEventListener('click', () => {
      const completed = getCompletedPartEntries();
      appState.unrestrictedPlay = completed.length === 0;
      const qs = generateQuestionsFromEntries(completed, 'mastery_challenge', computeAdaptiveDifficulty(), 8);
      appState.activeGame = { modeId: 'arena_room_blitz', questions: qs, idx: 0, correct: 0, answered: false };
      appState.tab = 'play';
      appState.subView = 'game';
      render();
    });
  }

  // ---------- PROFILE TAB ----------
  function renderProfile(body) {
    const st = getStats();
    const completed = getCompletedPartEntries();
    const bookmarks = Object.values(readJson(STORAGE.BOOKMARKS, {}));
    const proxyUrl = localStorage.getItem(STORAGE.PROXY_URL) || '';
    const localKey = localStorage.getItem(STORAGE.LOCAL_GROQ_KEY) || '';

    body.innerHTML = `
      <div class="pm-screen">
        <div class="pm-card">
          <div class="pm-card-row">
            <div>
              <div style="font-weight:700;font-size:1.05rem">Psychology Scholar</div>
              <div style="font-size:0.78rem;color:var(--pm-muted)">Adaptive Tier: ${computeAdaptiveDifficulty()} • Streak: ${st.streak || 1}d</div>
            </div>
            <span class="pm-xp-pill">⚡ ${st.xp || 0} XP</span>
          </div>
        </div>

        <div class="pm-card">
          <div class="pm-section-title">Achievements (${(st.achievements || []).length})</div>
          <div style="display:flex;flex-wrap:wrap;gap:0.4rem">
            ${(st.achievements || []).length
              ? st.achievements.map((a) => `<span class="pm-badge is-mastered">🏆 ${esc(a)}</span>`).join('')
              : '<span style="font-size:0.8rem;color:var(--pm-muted)">Complete your first Part or Game to earn achievements.</span>'}
          </div>
        </div>

        <div class="pm-card">
          <div class="pm-section-title">Bookmarks (${bookmarks.length}) & Studied Parts (${completed.length})</div>
          ${bookmarks.slice(0, 5).map((b) => `<div style="font-size:0.8rem">🔖 <strong>${esc(b.catTitle)}</strong>: ${esc(b.title)}</div>`).join('') || '<div style="font-size:0.8rem;color:var(--pm-muted)">No bookmarks saved yet.</div>'}
        </div>

        <div class="pm-card">
          <div class="pm-section-title">Groq AI & Backend Settings</div>
          <label style="font-size:0.75rem;color:var(--pm-muted)">Secure Backend Proxy URL (Firebase Cloud Function)</label>
          <input id="pm-cfg-proxy" type="url" class="pm-input" placeholder="https://your-region-project.cloudfunctions.net/psycholexiconGroq" value="${esc(proxyUrl)}" />
          <label style="font-size:0.75rem;color:var(--pm-muted)">Optional Local Testing Groq Key (never hardcoded in APK)</label>
          <input id="pm-cfg-key" type="password" class="pm-input" placeholder="gsk_..." value="${esc(localKey)}" />
          <button id="pm-cfg-save" type="button" class="pm-btn pm-btn-primary pm-btn-sm">Save Configuration</button>
          <div id="pm-cfg-msg" style="font-size:0.75rem;color:var(--pm-success)"></div>
        </div>

        <div class="pm-card">
          <div class="pm-card-row">
            <span class="pm-section-title">Psycholexicon Plus</span>
            <span class="pm-badge">₹79/mo • ₹599/yr</span>
          </div>
          <p style="font-size:0.78rem;color:var(--pm-muted)">Google Play Billing & Firebase subscription sync will activate in Phase 4.</p>
        </div>
      </div>
    `;

    document.getElementById('pm-cfg-save').addEventListener('click', () => {
      localStorage.setItem(STORAGE.PROXY_URL, document.getElementById('pm-cfg-proxy').value.trim());
      localStorage.setItem(STORAGE.LOCAL_GROQ_KEY, document.getElementById('pm-cfg-key').value.trim());
      document.getElementById('pm-cfg-msg').textContent = 'Settings saved locally.';
    });
  }

  // ---------- Global Android Back Navigation Hook ----------
  const prevBack = window.onNativeBackPressed;
  window.onNativeBackPressed = function () {
    const arcWrap = document.getElementById('arc-fullscreen-wrap');
    if (arcWrap && !arcWrap.classList.contains('hidden')) {
      arcWrap.classList.add('hidden');
      const f = document.getElementById('arc-fullscreen-frame');
      if (f) f.src = 'about:blank';
      return 'handled';
    }

    const root = document.getElementById('pm-root');
    if (root && !root.classList.contains('hidden')) {
      if (appState.subView === 'assessment') { appState.subView = 'reader'; render(); return 'handled'; }
      if (appState.subView === 'reader') { appState.subView = 'unit'; render(); return 'handled'; }
      if (appState.subView === 'unit') { appState.subView = 'category'; render(); return 'handled'; }
      if (appState.subView === 'category') { appState.subView = 'main'; render(); return 'handled'; }
      if (appState.subView === 'game') { appState.subView = 'main'; render(); return 'handled'; }
      if (appState.tab !== 'home') { appState.tab = 'home'; appState.subView = 'main'; render(); return 'handled'; }
      return 'exit';
    }

    if (typeof prevBack === 'function') return prevBack();
    return 'exit';
  };

  // Boot Master Shell after DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
