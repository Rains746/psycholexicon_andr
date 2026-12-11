/**
 * Psycholexicon Secure Backend Proxy for Groq AI
 * Deploy as a Firebase Cloud Function (HTTPS) or Node/Express service.
 * Keeps GROQ_API_KEY strictly on the server (never in Android source code).
 *
 * Supported operations:
 *  - CATEGORY_ARCHITECTURE
 *  - UNIT_EXPANSION
 *  - PART_CONTENT
 *  - GAME_GENERATION
 *  - REVISION_GENERATION
 *  - ADAPTIVE_RECOMMENDATION
 */

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const DEFAULT_MODEL = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

const ALLOWED_OPS = new Set([
  "CATEGORY_ARCHITECTURE",
  "UNIT_EXPANSION",
  "PART_CONTENT",
  "GAME_GENERATION",
  "REVISION_GENERATION",
  "ADAPTIVE_RECOMMENDATION",
]);

const PREDEFINED_CATEGORIES = [
  "General Psychology",
  "Cognitive Psychology",
  "Biological Psychology",
  "Developmental Psychology",
  "Social Psychology",
  "Personality Psychology",
  "Abnormal Psychology",
  "Clinical Psychology",
  "Educational Psychology",
  "Experimental Psychology",
  "Research Methodology",
  "Psychological Statistics",
  "Learning and Behavioural Psychology",
  "Industrial and Organizational Psychology",
  "Health Psychology",
  "Positive Psychology",
  "Counseling Psychology",
  "Community Psychology",
  "Psychometrics and Psychological Assessment",
  "History and Systems of Psychology",
];

function buildSystemPrompt(operation) {
  return [
    "You are the academic curriculum and assessment engine for Psycholexicon.",
    "Return ONLY valid JSON matching the requested schema. No markdown fences.",
    "Never rename or replace the 20 predefined psychology categories.",
    "Maintain university-level undergraduate/postgraduate/UGC-NET academic rigor.",
    `Current operation: ${operation}`,
  ].join(" ");
}

exports.psycholexiconGroq = async (req, res) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") return res.status(204).send("");
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Server GROQ_API_KEY is not configured." });
  }

  const { operation, payload } = req.body || {};
  if (!ALLOWED_OPS.has(operation)) {
    return res.status(400).json({ error: "Unsupported Groq operation." });
  }
  if (payload?.categoryTitle && !PREDEFINED_CATEGORIES.includes(payload.categoryTitle)) {
    return res.status(400).json({ error: "Category is not in the 20 predefined categories." });
  }

  try {
    const upstream = await fetch(GROQ_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: DEFAULT_MODEL,
        temperature: 0.35,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: buildSystemPrompt(operation) },
          { role: "user", content: JSON.stringify({ operation, payload }) },
        ],
      }),
    });

    if (!upstream.ok) {
      const errText = await upstream.text();
      return res.status(upstream.status).json({ error: "Groq upstream error", detail: errText });
    }

    const data = await upstream.json();
    const raw = data?.choices?.[0]?.message?.content || "{}";
    const parsed = JSON.parse(raw);

    return res.status(200).json({
      ok: true,
      operation,
      version: "1.0.0",
      generatedAt: new Date().toISOString(),
      data: parsed,
    });
  } catch (err) {
    return res.status(500).json({ error: "Failed to process Groq response", detail: err.message });
  }
};
