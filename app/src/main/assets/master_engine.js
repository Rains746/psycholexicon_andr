/* ==========================================================================
   PSYCHOLEXICON MASTER ENGINE (PHASE 1 + PHASE 2)
   "Where Psychology Becomes Play."
   READING GENERATES KNOWLEDGE -> KNOWLEDGE POWERS GAMES -> PERFORMANCE GUIDES PROGRESSION
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE = {
    PROGRESS: 'pl_master_progress_v1',
    EPISODES: 'pl_master_episodes_v1',
    PREMIUM: 'pl_master_premium_v1',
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
    playCatId: null,
    unitIdx: 0,
    partIdx: 0,
    unrestrictedPlay: false,
    readerSearch: '',
    activeSectionIdx: 0,
    readMinutes: 10,
    readingSecondsLeft: 600,
    readingTimerId: null,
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
  function isPremiumUser() {
    return localStorage.getItem(STORAGE.PREMIUM) !== 'free';
  }

  function applyTheme(isDark) {
    document.documentElement.classList.toggle('dark-theme', !!isDark);
    document.documentElement.classList.toggle('dark', !!isDark);
    localStorage.setItem(STORAGE.THEME, isDark ? 'dark' : 'light');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#0B0E1D' : '#FFFFFF');
    const btn = document.getElementById('pm-theme-btn');
    if (btn) btn.textContent = isDark ? '☀️' : '🌙';
  }

  function ensureShell() {
    if (document.getElementById('pm-root')) return;

    // Default to Dark Theme for Deep Purple/Navy gaming identity if user hasn't picked light
    if (!localStorage.getItem(STORAGE.THEME)) {
      localStorage.setItem(STORAGE.THEME, 'light');
    }
    applyTheme(localStorage.getItem(STORAGE.THEME) === 'dark');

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

    applyTheme(localStorage.getItem(STORAGE.THEME) === 'dark');
    document.getElementById('pm-theme-btn').addEventListener('click', () => {
      const nextDark = !document.documentElement.classList.contains('dark-theme');
      applyTheme(nextDark);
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
            <span class="pm-section-title">Free Game vs. Premium Mode</span>
            <span class="pm-badge ${isPremiumUser() ? 'is-mastered' : 'is-progress'}">${isPremiumUser() ? '👑 Premium Active' : '🆓 Free Plan'}</span>
          </div>
          <p style="font-size:0.78rem;color:var(--pm-muted)">
            <strong>Free Game:</strong> Instant 10-question psychology quiz with zero focus lock. <strong>Premium:</strong> Full 20 categories, Focus Mode &amp; Landscape Story Quests.
          </p>
          <div class="pm-card-row">
            <button id="pm-launch-free-game" type="button" class="pm-btn pm-btn-secondary" style="flex:1">🆓 Play Free Game</button>
            <button id="pm-toggle-plan" type="button" class="pm-btn pm-btn-primary" style="flex:1">${isPremiumUser() ? 'Switch to Free' : '👑 Unlock Premium'}</button>
          </div>
          <button id="pm-open-legacy" type="button" class="pm-btn pm-btn-secondary pm-btn-sm" style="margin-top:0.2rem">Open UGC NET / CUET-PG Hub →</button>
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
    document.getElementById('pm-launch-free-game').addEventListener('click', () => {
      launchFreeQuickGame();
    });
    document.getElementById('pm-toggle-plan').addEventListener('click', () => {
      const next = isPremiumUser() ? 'free' : 'premium';
      localStorage.setItem(STORAGE.PREMIUM, next);
      render();
    });
    document.getElementById('pm-open-legacy').addEventListener('click', () => {
      document.getElementById('pm-root').classList.add('hidden');
      if (typeof window.openSubCategoryHub === 'function') window.openSubCategoryHub();
    });
  }

  function launchFreeQuickGame() {
    const qb = getQbank();
    const items = (qb.items || []).slice().sort(() => Math.random() - 0.5).slice(0, 10);
    if (!items.length) return;
    const allItems = qb.items || [];
    const qs = items.map((t, idx) => {
      const dist = allItems.filter((x) => x[0] !== t[0]).sort(() => Math.random() - 0.5).slice(0, 3);
      const opts = [t[3], ...dist.map((d) => d[3])].sort(() => Math.random() - 0.5);
      return {
        prompt: `Free Game Q${idx + 1}/10: Which psychological term matches "${t[4]}"?`,
        options: opts,
        correctAnswer: t[3],
        explanation: t[5] || t[4],
      };
    });

    const body = document.getElementById('pm-body');
    let idx = 0;
    let score = 0;
    let answered = false;

    function drawFreeQ() {
      if (idx >= qs.length) {
        const pct = Math.round((score / qs.length) * 100);
        awardProgressXP(score * 5 + 10, pct, 'Free Game Quick Quiz');
        body.innerHTML = `
          <div class="pm-screen">
            <div class="pm-hero">
              <div class="pm-hero-tag">Free Game Complete</div>
              <h2>${score} / ${qs.length} Correct (${pct}%)</h2>
              <p>Upgrade to Premium anytime for 20-Category 16-Section Reading, Focus Lock & Landscape Story Mind Quests.</p>
            </div>
            <div class="pm-card-row">
              <button id="pm-fg-again" type="button" class="pm-btn pm-btn-secondary" style="flex:1">Play Again</button>
              <button id="pm-fg-home" type="button" class="pm-btn pm-btn-primary" style="flex:1">Back to Home</button>
            </div>
          </div>
        `;
        document.getElementById('pm-fg-again').addEventListener('click', launchFreeQuickGame);
        document.getElementById('pm-fg-home').addEventListener('click', () => { appState.tab = 'home'; render(); });
        return;
      }

      const q = qs[idx];
      body.innerHTML = `
        <div class="pm-screen">
          <div class="pm-card-row">
            <button id="pm-free-exit" type="button" class="pm-btn pm-btn-secondary pm-btn-sm">← Home</button>
            <span class="pm-badge is-progress">🆓 Free Game • ${idx + 1}/${qs.length}</span>
          </div>
          <div class="pm-card">
            <div style="font-weight:700;font-size:0.94rem;line-height:1.45">${esc(q.prompt)}</div>
            <div style="display:flex;flex-direction:column;gap:0.5rem">
              ${q.options.map((o, i) => `<button type="button" class="pm-option-btn" data-pm-fopt="${i}">${esc(o)}</button>`).join('')}
            </div>
            <div id="pm-free-fb" style="font-size:0.82rem;color:var(--pm-muted)"></div>
            <button id="pm-free-next" type="button" class="pm-btn pm-btn-primary hidden">Next Question →</button>
          </div>
        </div>
      `;
      document.getElementById('pm-free-exit').addEventListener('click', () => { appState.tab = 'home'; render(); });
      body.querySelectorAll('[data-pm-fopt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const chosen = q.options[Number(btn.getAttribute('data-pm-fopt'))];
          const ok = chosen === q.correctAnswer;
          if (ok) score++;
          body.querySelectorAll('[data-pm-fopt]').forEach((b) => {
            const val = q.options[Number(b.getAttribute('data-pm-fopt'))];
            if (val === q.correctAnswer) b.classList.add('is-correct');
            else if (b === btn && !ok) b.classList.add('is-wrong');
          });
          document.getElementById('pm-free-fb').innerHTML = `<strong>${ok ? 'Correct!' : 'Incorrect.'}</strong> ${esc(q.explanation)}`;
          document.getElementById('pm-free-next').classList.remove('hidden');
        });
      });
      document.getElementById('pm-free-next').addEventListener('click', () => {
        idx++;
        answered = false;
        drawFreeQ();
      });
    }
    drawFreeQ();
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
    if (appState.subView === 'focus_gate') return renderFocusGate(body);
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
        appState.subView = 'focus_gate';
        render();
      });
    });
  }

  function stopReadingTimer() {
    if (appState.readingTimerId) {
      clearInterval(appState.readingTimerId);
      appState.readingTimerId = null;
    }
    try {
      if (window.AndroidFocusBridge && typeof window.AndroidFocusBridge.setSprintLocked === 'function') {
        window.AndroidFocusBridge.setSprintLocked(false);
      }
    } catch (_) {}
  }

  function renderFocusGate(body) {
    stopReadingTimer();
    const cat = CATEGORIES.find((c) => c.id === appState.catId) || CATEGORIES[0];
    const units = getCategoryUnits(cat);
    const unit = units[appState.unitIdx];
    const part = unit.parts[appState.partIdx];

    let hasBridge = false;
    let dndOn = false;
    let dndPerm = false;
    let pinned = false;
    if (window.AndroidFocusBridge && typeof window.AndroidFocusBridge.getStatusJson === 'function') {
      hasBridge = true;
      try {
        const st = JSON.parse(window.AndroidFocusBridge.getStatusJson());
        dndOn = !!st.dndOn;
        dndPerm = !!st.dndPermission;
        pinned = !!st.pinned;
      } catch (_) {}
    }

    const ready = !hasBridge || (dndOn && pinned);

    body.innerHTML = `
      <div class="pm-screen">
        <div class="pm-card-row">
          <button id="pm-fg-back" type="button" class="pm-btn pm-btn-secondary pm-btn-sm">← Parts</button>
          <span class="pm-badge ${ready ? 'is-mastered' : 'is-revision'}">${ready ? 'Focus Ready' : 'Locked'}</span>
        </div>

        <div class="pm-card">
          <div class="pm-section-title">${esc(cat.title)}</div>
          <div style="font-weight:700;font-size:1rem">${esc(part.title)}</div>
          <div style="font-size:0.78rem;color:var(--pm-muted)">Select your Reading Time Limit and enable Focus Lock before starting.</div>
        </div>

        <div class="pm-card">
          <div class="pm-section-title">Focus Reading Duration</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:0.45rem">
            ${[5, 10, 25, 0].map((m) => `
              <button type="button" class="pm-btn ${appState.readMinutes === m ? 'pm-btn-primary' : 'pm-btn-secondary'} pm-btn-sm" data-pm-rmin="${m}">${m === 0 ? '∞ Endless' : m + 'm'}</button>
            `).join('')}
          </div>
        </div>

        <div class="pm-focus-box">
          <div class="pm-card-row">
            <span class="pm-section-title">Focus Mode Lock Requirements</span>
            <span class="pm-badge ${ready ? 'is-mastered' : 'is-revision'}">${ready ? 'Unlocked' : 'Required'}</span>
          </div>

          <div class="pm-focus-row">
            <div style="font-size:0.82rem;font-weight:600">
              Do Not Disturb: <span style="color:${dndOn ? 'var(--pm-success)' : 'var(--pm-danger)'}">${dndOn ? 'ON' : dndPerm ? 'OFF' : 'Permission Needed'}</span>
            </div>
            <button id="pm-fg-dnd" type="button" class="pm-btn pm-btn-primary pm-btn-sm">${dndOn ? 'DND On ✓' : 'Turn On DND'}</button>
          </div>

          <div class="pm-focus-row">
            <div style="font-size:0.82rem;font-weight:600">
              App Pinning: <span style="color:${pinned ? 'var(--pm-success)' : 'var(--pm-danger)'}">${pinned ? 'PINNED' : 'NOT PINNED'}</span>
            </div>
            <button id="pm-fg-pin" type="button" class="pm-btn pm-btn-primary pm-btn-sm">${pinned ? 'Pinned ✓' : 'Pin App Now'}</button>
          </div>
        </div>

        <button id="pm-fg-start" type="button" class="pm-btn pm-btn-primary" ${ready ? '' : 'disabled style="opacity:0.5"'}>
          Start ${appState.readMinutes === 0 ? 'Endless' : appState.readMinutes + '-Min'} Focused Reading →
        </button>
      </div>
    `;

    document.getElementById('pm-fg-back').addEventListener('click', () => {
      appState.subView = 'unit';
      render();
    });

    body.querySelectorAll('[data-pm-rmin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.readMinutes = Number(btn.getAttribute('data-pm-rmin'));
        render();
      });
    });

    document.getElementById('pm-fg-dnd').addEventListener('click', () => {
      if (window.AndroidFocusBridge) window.AndroidFocusBridge.enableDnd();
      setTimeout(() => { if (appState.subView === 'focus_gate') render(); }, 600);
    });

    document.getElementById('pm-fg-pin').addEventListener('click', () => {
      if (window.AndroidFocusBridge) window.AndroidFocusBridge.pinApp();
      setTimeout(() => { if (appState.subView === 'focus_gate') render(); }, 600);
    });

    document.getElementById('pm-fg-start').addEventListener('click', () => {
      if (!ready) return;
      appState.readingSecondsLeft = appState.readMinutes * 60;
      try {
        if (window.AndroidFocusBridge && typeof window.AndroidFocusBridge.setSprintLocked === 'function') {
          window.AndroidFocusBridge.setSprintLocked(true);
        }
      } catch (_) {}
      appState.subView = 'reader';
      render();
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
    const isEndless = appState.readMinutes === 0;
    if (!appState.readingTimerId) {
      appState.readingTimerId = setInterval(() => {
        if (appState.subView !== 'reader') {
          stopReadingTimer();
          return;
        }
        if (isEndless) {
          appState.readingSecondsLeft = (appState.readingSecondsLeft || 0) + 1;
        } else {
          appState.readingSecondsLeft = Math.max(0, appState.readingSecondsLeft - 1);
        }
        const tEl = document.getElementById('pm-read-timer');
        if (tEl) {
          const m = String(Math.floor(appState.readingSecondsLeft / 60)).padStart(2, '0');
          const s = String(appState.readingSecondsLeft % 60).padStart(2, '0');
          tEl.textContent = isEndless ? `⏱ ∞ ${m}:${s}` : `⏱ ${m}:${s}`;
        }
        if (!isEndless && appState.readingSecondsLeft <= 0) {
          stopReadingTimer();
        }
      }, 1000);
    }
    const rMin = String(Math.floor(appState.readingSecondsLeft / 60)).padStart(2, '0');
    const rSec = String(appState.readingSecondsLeft % 60).padStart(2, '0');
    let focusBadge = 'Focus Active';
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
          <span id="pm-read-timer" class="pm-badge is-progress">${isEndless ? `⏱ ∞ ${rMin}:${rSec}` : `⏱ ${rMin}:${rSec}`}</span>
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
          <div class="pm-card-row" style="flex-wrap:wrap">
            <button id="pm-mark-read-done" type="button" class="pm-btn pm-btn-neon" style="flex:1">✓ Complete Reading &amp; Unlock Quest</button>
            <button id="pm-start-assessment" type="button" class="pm-btn pm-btn-primary" style="flex:1">Knowledge Check →</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('pm-back-parts').addEventListener('click', () => {
      stopReadingTimer();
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

    document.getElementById('pm-mark-read-done').addEventListener('click', () => {
      stopReadingTimer();
      const pMap = getProgressMap();
      const prev = pMap[part.partId]?.state;
      if (prev !== 'mastered') {
        pMap[part.partId] = { state: 'reading_completed', updatedAt: Date.now() };
        saveProgressMap(pMap);
      }
      awardProgressXP(20, 100, `Read: ${part.title}`);
      appState.tab = 'play';
      appState.playCatId = cat.id;
      appState.subView = 'episode_map';
      render();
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

  // ---------- PLAY TAB (Landscape Animated Story Mind Quest, Reading-Boundary Synced) ----------
  const CATEGORY_HEROES = {
    cat_01: { hero: 'Dr. Kabir', role: 'Behavioral Investigator', setting: 'Foundation Archives', accent: '#A78BFA' },
    cat_02: { hero: 'Maya', role: 'Neuro-Lab Intern', setting: 'Sector 7 Cognitive Lab', accent: '#22D3EE' },
    cat_03: { hero: 'Dr. Elena', role: 'Synaptic Specialist', setting: 'Neural Telemetry Bay', accent: '#34D399' },
    cat_04: { hero: 'Ananya', role: 'Child & Lifespan Fellow', setting: 'Milestone Observatory', accent: '#FBBF24' },
    cat_05: { hero: 'Rhea', role: 'Crisis Mediator', setting: 'Metro Townhall Arena', accent: '#F472B6' },
    cat_06: { hero: 'Vikram', role: 'Trait Profiler', setting: 'Case Dossier Vault', accent: '#C084FC' },
    cat_07: { hero: 'Dr. Aarav', role: 'On-Call Resident', setting: 'Ward 4 Triage Suite', accent: '#FB7185' },
    cat_08: { hero: 'Dr. Meera', role: 'Clinical Supervisor', setting: 'Diagnostic Consult Room', accent: '#60A5FA' },
    cat_09: { hero: 'Prof. Dev', role: 'Instructional Designer', setting: 'Adaptive Classroom Lab', accent: '#FBBF24' },
    cat_10: { hero: 'Zoya', role: 'Experimentalist', setting: 'Psychophysics Chamber', accent: '#22D3EE' },
    cat_11: { hero: 'Arjun', role: 'Field Methodologist', setting: 'Research Ethics Board', accent: '#A78BFA' },
    cat_12: { hero: 'Neha', role: 'Quantitative Analyst', setting: 'Inference Command Deck', accent: '#34D399' },
    cat_13: { hero: 'Rohan', role: 'Conditioning Trainer', setting: 'Skinner Lab Wing B', accent: '#FBBF24' },
    cat_14: { hero: 'Sanya', role: 'Org Strategist', setting: 'Executive Operations Hub', accent: '#60A5FA' },
    cat_15: { hero: 'Dr. Tara', role: 'Health Psychologist', setting: 'Stress Recovery Clinic', accent: '#FB7185' },
    cat_16: { hero: 'Ishaan', role: 'Well-Being Coach', setting: 'Flow & Resilience Studio', accent: '#34D399' },
    cat_17: { hero: 'Kavya', role: 'Counseling Therapist', setting: 'Empathy Sanctuary', accent: '#C084FC' },
    cat_18: { hero: 'Samir', role: 'Community Advocate', setting: 'Civic Action Center', accent: '#22D3EE' },
    cat_19: { hero: 'Dr. Priya', role: 'Psychometric Architect', setting: 'Norm Calibration Lab', accent: '#A78BFA' },
    cat_20: { hero: 'Prof. Sen', role: 'Systems Historian', setting: 'Leipzig & Nalanda Hall', accent: '#FBBF24' },
  };

  function getHeroAvatarSvg(heroObj, happy) {
    const c = heroObj.accent || '#A78BFA';
    const mouth = happy
      ? '<path d="M26 42 Q34 49 42 42" stroke="#141026" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
      : '<path d="M27 43 Q34 40 41 43" stroke="#141026" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    return `<svg viewBox="0 0 68 68" width="56" height="56" xmlns="http://www.w3.org/2000/svg">
      <circle cx="34" cy="34" r="30" fill="${c}" opacity="0.22"/>
      <path d="M16 62 C18 49 50 49 52 62" fill="#EDE9FE"/>
      <circle cx="34" cy="31" r="15" fill="#FDE68A"/>
      <path d="M19 28 C20 14 48 14 49 28 C44 21 24 21 19 28 Z" fill="#312E81"/>
      <circle cx="28" cy="32" r="2.2" fill="#141026"/>
      <circle cx="40" cy="32" r="2.2" fill="#141026"/>
      ${mouth}
    </svg>`;
  }

  function getQuestStarsMap() {
    return readJson(STORAGE.EPISODES, {});
  }

  function isPartReadForQuest(partId) {
    const st = getPartState(partId);
    return st === 'reading_completed' || st === 'mastered';
  }

  function getCategoryQuests(catObj) {
    const units = getCategoryUnits(catObj);
    const quests = [];
    let qNum = 1;
    units.forEach((u, uIdx) => {
      u.parts.forEach((p, pIdx) => {
        quests.push({
          epNum: qNum++,
          cat: catObj,
          unit: u,
          unitIdx: uIdx,
          part: p,
          partIdx: pIdx,
          unlocked: isPartReadForQuest(p.partId),
        });
      });
    });
    return quests;
  }

  function setNativeLandscape(on) {
    try {
      if (window.AndroidFocusBridge && typeof window.AndroidFocusBridge.setLandscape === 'function') {
        window.AndroidFocusBridge.setLandscape(!!on);
      }
    } catch (_) {}
  }

  function closeQuestOverlay() {
    if (appState.questTimerId) {
      clearInterval(appState.questTimerId);
      appState.questTimerId = null;
    }
    const el = document.getElementById('pm-quest-overlay');
    if (el) el.remove();
    setNativeLandscape(false);
  }

  function renderPlay(body) {
    if (appState.subView === 'episode_map') return renderCategoryQuests(body);

    const diff = computeAdaptiveDifficulty();
    const cardsHtml = CATEGORIES.map((cat) => {
      const qs = getCategoryQuests(cat);
      const hero = CATEGORY_HEROES[cat.id] || CATEGORY_HEROES.cat_01;
      const unlockedCount = qs.filter((e) => e.unlocked).length;
      const pct = qs.length ? Math.round((unlockedCount / qs.length) * 100) : 0;
      return `
        <button type="button" class="pm-cat-card" data-pm-playcat="${cat.id}">
          <div class="pm-card-row" style="width:100%">
            <span class="pm-cat-icon">${cat.icon}</span>
            <span class="pm-badge ${unlockedCount > 0 ? 'is-mastered' : ''}">${unlockedCount}/${qs.length} Quests</span>
          </div>
          <div class="pm-cat-title">${esc(cat.title)}</div>
          <div style="font-size:0.68rem;color:var(--pm-accent-2);font-weight:600">Hero: ${esc(hero.hero)}</div>
          <div style="width:100%">
            <div class="pm-cat-meta"><span>${unlockedCount > 0 ? 'Story Ready' : 'Read Part 1'}</span><span>${pct}%</span></div>
            <div class="pm-progress-track" style="margin-top:0.25rem"><div class="pm-progress-fill" style="width:${pct}%"></div></div>
          </div>
        </button>
      `;
    }).join('');

    body.innerHTML = `
      <div class="pm-screen">
        <div class="pm-hero">
          <div class="pm-hero-tag">Landscape Story Adventure • Reading-Boundary Synced</div>
          <h2>Mind Quests</h2>
          <p>Step into a timed horizontal story adventure with each category's protagonist. Reading Part 1 unlocks Quest 1—unread parts stay locked.</p>
          <div class="pm-card-row" style="margin-top:0.2rem">
            <span class="pm-badge">⏱ 02:30 Solo Missions</span>
            <span class="pm-badge">🎯 Tier: ${diff}</span>
          </div>
        </div>
        <div class="pm-cat-grid">${cardsHtml}</div>
      </div>
    `;

    body.querySelectorAll('[data-pm-playcat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.playCatId = btn.getAttribute('data-pm-playcat');
        appState.subView = 'episode_map';
        render();
      });
    });
  }

  function renderCategoryQuests(body) {
    const cat = CATEGORIES.find((c) => c.id === appState.playCatId) || CATEGORIES[0];
    const hero = CATEGORY_HEROES[cat.id] || CATEGORY_HEROES.cat_01;
    const quests = getCategoryQuests(cat);
    const starsMap = getQuestStarsMap();
    const unlockedCount = quests.filter((e) => e.unlocked).length;

    body.innerHTML = `
      <div class="pm-screen">
        <div class="pm-card-row">
          <button id="pm-ep-back" type="button" class="pm-btn pm-btn-secondary pm-btn-sm">← All Categories</button>
          <span class="pm-badge">${unlockedCount}/${quests.length} Unlocked</span>
        </div>

        <div class="pm-hero">
          <div class="pm-card-row">
            <div class="pm-char-avatar">${getHeroAvatarSvg(hero, true)}</div>
            <div style="min-width:0;flex:1">
              <div class="pm-hero-tag">${esc(hero.setting)}</div>
              <h2>${esc(hero.hero)} — ${esc(hero.role)}</h2>
              <p>${unlockedCount === 0 ? 'Read Part 1 to start Quest 1.' : `${unlockedCount} Story Quest(s) unlocked.`}</p>
            </div>
          </div>
        </div>

        ${quests.map((ep) => {
          const stars = starsMap[ep.part.partId] || 0;
          const starStr = stars > 0 ? '★'.repeat(stars) + '☆'.repeat(3 - stars) : '☆☆☆';
          return `
            <div class="pm-episode-card ${ep.unlocked ? 'is-unlocked' : 'is-locked'}">
              <div class="pm-card-row">
                <span class="pm-badge ${ep.unlocked ? 'is-mastered' : 'is-locked'}">
                  ${ep.unlocked ? `UNLOCKED (Part ${ep.partIdx + 1} Read) • ⏱ 02:30` : `🔒 LOCKED`}
                </span>
                <span class="pm-stars">${starStr}</span>
              </div>
              <div style="font-weight:700;font-size:0.94rem">Quest ${ep.epNum}: ${esc(ep.part.title)}</div>
              <div style="font-size:0.75rem;color:var(--pm-muted)">${esc(ep.unit.title)}</div>
              <div class="pm-card-row" style="margin-top:0.2rem">
                ${ep.unlocked
                  ? `<button type="button" class="pm-btn pm-btn-primary pm-btn-sm" style="flex:1" data-pm-startep="${ep.epNum}">▶ Launch Landscape Story Quest ${ep.epNum}</button>`
                  : `<button type="button" class="pm-btn pm-btn-secondary pm-btn-sm" style="flex:1" data-pm-goread="${ep.unitIdx}:${ep.partIdx}">📖 Read Part ${ep.partIdx + 1} to Unlock →</button>`
                }
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    document.getElementById('pm-ep-back').addEventListener('click', () => {
      appState.subView = 'main';
      render();
    });

    body.querySelectorAll('[data-pm-startep]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const epNum = Number(btn.getAttribute('data-pm-startep'));
        const ep = quests.find((e) => e.epNum === epNum);
        if (!ep || !ep.unlocked) return;
        launchLandscapeStoryQuest(ep, hero);
      });
    });

    body.querySelectorAll('[data-pm-goread]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [uIdx, pIdx] = btn.getAttribute('data-pm-goread').split(':').map(Number);
        appState.tab = 'read';
        appState.catId = cat.id;
        appState.unitIdx = uIdx;
        appState.partIdx = pIdx;
        appState.activeSectionIdx = 0;
        appState.subView = 'reader';
        render();
      });
    });
  }

  function launchLandscapeStoryQuest(ep, hero) {
    closeQuestOverlay();
    setNativeLandscape(true);

    const diff = computeAdaptiveDifficulty();
    const storyBeats = [
      {
        chapter: 'Chapter 1 • The Opening Crisis',
        narration: `${hero.hero} steps into ${hero.setting}. The containment console locks down—only a concept from ${ep.part.title} can open the first gate.`,
        speech: `"System alert! Help me apply the exact principle from ${ep.part.title} before we lose time!"`,
      },
      {
        chapter: 'Chapter 2 • The Escalation',
        narration: `The first gate slides open, revealing a secondary anomaly. ${hero.hero} spots a colleague struggling with conflicting data.`,
        speech: `"Wait—look at this pattern! Which concept explains what's happening here?"`,
      },
      {
        chapter: 'Chapter 3 • Under Pressure',
        narration: `Alarms pulse across ${hero.setting}. One wrong move costs 15 seconds on the mission clock!`,
        speech: `"We're running out of time—verify the core mechanism right now!"`,
      },
      {
        chapter: 'Chapter 4 • Final Breakthrough',
        narration: `One final override stands between ${hero.hero} and mission success. Synthesize what you studied to stabilize ${hero.setting}!`,
        speech: `"Last lock! Choose the decisive concept to clear Quest ${ep.epNum}!"`,
      },
    ];

    const qs = generateQuestionsFromEntries([ep], 'mastery_challenge', diff, 4).map((q, i) => ({
      ...q,
      beat: storyBeats[i] || storyBeats[0],
    }));

    const qState = {
      ep,
      hero,
      questions: qs,
      idx: 0,
      correct: 0,
      lives: 3,
      timeLeft: 150,
      answered: false,
      shake: false,
    };

    const overlay = document.createElement('div');
    overlay.id = 'pm-quest-overlay';
    overlay.className = 'pm-quest-overlay';
    document.body.appendChild(overlay);

    appState.questTimerId = setInterval(() => {
      qState.timeLeft = Math.max(0, qState.timeLeft - 1);
      const tEl = document.getElementById('pm-q-timer');
      if (tEl) {
        const m = String(Math.floor(qState.timeLeft / 60)).padStart(2, '0');
        const s = String(qState.timeLeft % 60).padStart(2, '0');
        tEl.textContent = `⏱ ${m}:${s}`;
        tEl.classList.toggle('is-urgent', qState.timeLeft <= 30);
      }
      if (qState.timeLeft <= 0) {
        clearInterval(appState.questTimerId);
        appState.questTimerId = null;
        renderQuestOutcome();
      }
    }, 1000);

    function formatClock(sec) {
      return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
    }

    function renderQuestOutcome() {
      if (appState.questTimerId) {
        clearInterval(appState.questTimerId);
        appState.questTimerId = null;
      }
      const cleared = qState.timeLeft > 0 && qState.lives > 0 && qState.correct >= 2;
      const pct = Math.round((qState.correct / qState.questions.length) * 100);
      const stars = !cleared ? 0 : pct >= 90 && qState.timeLeft >= 45 ? 3 : pct >= 70 ? 2 : 1;
      const xp = cleared ? qState.correct * 15 + Math.round(qState.timeLeft / 5) : 10;

      if (stars > 0) {
        const sMap = getQuestStarsMap();
        sMap[ep.part.partId] = Math.max(sMap[ep.part.partId] || 0, stars);
        writeJson(STORAGE.EPISODES, sMap);
      }
      awardProgressXP(xp, pct, `Mind Quest ${ep.epNum}: ${ep.cat.title}`);

      overlay.innerHTML = `
        <div class="pm-quest-hud">
          <span class="pm-badge">Quest ${ep.epNum} • ${esc(ep.cat.title)}</span>
          <span class="pm-quest-timer">⏱ ${formatClock(qState.timeLeft)} Left</span>
          <button id="pm-q-exit" type="button" class="pm-btn pm-btn-secondary pm-btn-sm">Exit to Portrait</button>
        </div>
        <div class="pm-quest-stage">
          <div class="pm-story-scene">
            <div class="pm-char-row">
              <div class="pm-char-avatar">${getHeroAvatarSvg(hero, cleared)}</div>
              <div class="pm-speech-bubble">
                ${cleared
                  ? `"We made it! Using ${esc(ep.part.title)}, ${esc(hero.setting)} is completely stabilized!"`
                  : `"Time ran out in ${esc(hero.setting)}! Let's review ${esc(ep.part.title)} and try again."`}
              </div>
            </div>
            <div class="pm-story-narration">
              <strong>Story Epilogue:</strong> ${esc(hero.hero)} (${esc(hero.role)}) resolved ${qState.correct}/${qState.questions.length} story encounters strictly using concepts from <em>${esc(ep.part.title)}</em>.
            </div>
          </div>
          <div class="pm-quest-choices" style="align-items:center;text-align:center">
            <div style="font-size:1.35rem;font-weight:800;font-family:'Space Grotesk',sans-serif">${cleared ? 'QUEST CLEARED!' : 'MISSION TIMED OUT'}</div>
            <div class="pm-stars" style="font-size:1.7rem">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
            <div class="pm-badge is-mastered">+${xp} Time-Bonus XP • ${pct}% Accuracy</div>
            <button id="pm-q-finish-btn" type="button" class="pm-btn pm-btn-primary" style="width:100%;margin-top:0.35rem">Return to Quest Map</button>
          </div>
        </div>
      `;

      const exitFn = () => { closeQuestOverlay(); render(); };
      document.getElementById('pm-q-exit').addEventListener('click', exitFn);
      document.getElementById('pm-q-finish-btn').addEventListener('click', exitFn);
    }

    function renderQuestStage() {
      if (qState.lives <= 0 || qState.timeLeft <= 0 || qState.idx >= qState.questions.length) {
        return renderQuestOutcome();
      }
      const q = qState.questions[qState.idx];
      overlay.innerHTML = `
        <div class="pm-quest-hud">
          <button id="pm-q-quit" type="button" class="pm-btn pm-btn-secondary pm-btn-sm">✕ Exit</button>
          <span class="pm-badge">Quest ${ep.epNum} • ${qState.idx + 1}/${qState.questions.length}</span>
          <span id="pm-q-timer" class="pm-quest-timer ${qState.timeLeft <= 30 ? 'is-urgent' : ''}">⏱ ${formatClock(qState.timeLeft)}</span>
          <span class="pm-badge">${'❤️'.repeat(qState.lives)}${'🖤'.repeat(3 - qState.lives)}</span>
        </div>

        <div class="pm-quest-stage">
          <div class="pm-story-scene ${qState.shake ? 'is-shake' : ''}">
            <div>
              <div style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#22D3EE;margin-bottom:0.4rem">
                ${esc(q.beat.chapter)} • ${esc(hero.setting)}
              </div>
              <div class="pm-char-row">
                <div class="pm-char-avatar">${getHeroAvatarSvg(hero, false)}</div>
                <div class="pm-speech-bubble">${esc(q.beat.speech)}</div>
              </div>
            </div>
            <div class="pm-story-narration">
              <div>${esc(q.beat.narration)}</div>
              <div style="margin-top:0.35rem;font-weight:700;color:#F8FAFC">${esc(q.prompt)}</div>
            </div>
          </div>

          <div class="pm-quest-choices">
            ${q.options.map((o, i) => `<button type="button" class="pm-quest-opt" data-pm-qopt="${i}">${esc(o)}</button>`).join('')}
            <div id="pm-q-fb" style="font-size:0.75rem;color:#A5A1C2;min-height:1.1rem">⚠ Wrong choice: -15s & -1 life</div>
            <button id="pm-q-next" type="button" class="pm-btn pm-btn-primary pm-btn-sm hidden">Advance Story →</button>
          </div>
        </div>
      `;
      qState.shake = false;

      document.getElementById('pm-q-quit').addEventListener('click', () => {
        closeQuestOverlay();
        render();
      });

      overlay.querySelectorAll('[data-pm-qopt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (qState.answered) return;
          qState.answered = true;
          const chosen = q.options[Number(btn.getAttribute('data-pm-qopt'))];
          const ok = chosen === q.correctAnswer;
          if (ok) {
            qState.correct++;
          } else {
            qState.lives = Math.max(0, qState.lives - 1);
            qState.timeLeft = Math.max(0, qState.timeLeft - 15);
            qState.shake = true;
          }
          overlay.querySelectorAll('[data-pm-qopt]').forEach((b) => {
            const val = q.options[Number(b.getAttribute('data-pm-qopt'))];
            if (val === q.correctAnswer) b.classList.add('is-correct');
            else if (b === btn && !ok) b.classList.add('is-wrong');
          });
          document.getElementById('pm-q-fb').innerHTML = `<strong style="color:${ok ? '#34D399' : '#F87171'}">${ok ? 'Gate Unlocked!' : '-15s Penalty!'}</strong> ${esc(q.explanation)}`;
          document.getElementById('pm-q-next').classList.remove('hidden');
        });
      });

      document.getElementById('pm-q-next').addEventListener('click', () => {
        qState.idx++;
        qState.answered = false;
        renderQuestStage();
      });
    }

    renderQuestStage();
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

    if (document.getElementById('pm-quest-overlay')) { closeQuestOverlay(); render(); return 'handled'; }
    const root = document.getElementById('pm-root');
    if (root && !root.classList.contains('hidden')) {
      if (appState.subView === 'assessment') { appState.subView = 'reader'; render(); return 'handled'; }
      if (appState.subView === 'focus_gate') { appState.subView = 'unit'; render(); return 'handled'; }
      if (appState.subView === 'reader') { stopReadingTimer(); appState.subView = 'unit'; render(); return 'handled'; }
      if (appState.subView === 'unit') { appState.subView = 'category'; render(); return 'handled'; }
      if (appState.subView === 'category') { appState.subView = 'main'; render(); return 'handled'; }
      if (appState.subView === 'game') { appState.subView = 'episode_map'; render(); return 'handled'; }
      if (appState.subView === 'episode_map') { appState.subView = 'main'; render(); return 'handled'; }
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
