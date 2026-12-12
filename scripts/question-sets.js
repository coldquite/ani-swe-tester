"use strict";
const modern = (q) => q.dates.some((d) => d >= "2022");
const sets = {
  all: ["Všechny aktuální otázky · historické", () => true],
  modern: ["Moderní zkoušky (2022–2026)", modern],
  old: [
    "Starší zkoušky — aktuální témata",
    (q) => q.dates.some((d) => d < "2022"),
  ],
  study: ["Studijní materiály", (q) => !q.dates.length],
  frequent: ["Nejčastější otázky", (q) => q.dates.length > 1],
};
lectures.forEach((name, i) => {
  if (i) sets["p" + i] = ["P" + i + " · " + name, (q) => q.lecture === i];
});
const bank = [...questions, ...aiQuestions];
const blocks = [...lectures, "NIF", "DBpedia"];
blocks[11] = "SHACL a ShEx";
const blockName = (i) => (i > 11 ? blocks[i] : "P" + i + " · " + blocks[i]);
sets.ai = ["AI-generated — všechny otázky", (q) => q.origin === "ai"];
sets.combined = ["Všechny aktuální otázky — včetně AI-generated", () => true];
blocks.forEach((name, i) => {
  if (i)
    sets["ai" + i] = [
      "AI-generated · " + blockName(i),
      (q) => q.origin === "ai" && q.lecture === i,
    ];
});
function getQuestions(id) {
  const list = (
    id === "combined" || id.startsWith("ai") ? bank : questions
  ).filter(sets[id][1]);
  return id === "frequent"
    ? list.sort((a, b) => b.dates.length - a.dates.length)
    : list;
}
function shuffleArray(array) {
  for (var i = array.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  return array;
}

// Exclude related skills even when a different lecture introduces the same concept.
const conflicts = [
  "schema rdfs ai-p1-03 ai-p3-01 ai-p3-02",
  "triple literal iri ai-p2-01",
  "language multi ai-p2-03 ai-p5-10 ai-p11-09",
  "formats format named ai-p2-05 ai-p6-05",
  "json ai-p2-07",
  "base ai-p5-03",
  "range ai-p3-04 ai-p3-05 ai-p11-06 ai-p11-19",
  "functional ai-p4-01 ai-p4-07",
  "inverse ai-p4-12",
  "owa ai-p4-10 ai-p11-01",
  "forms ask describe compare ai-p5-01 ai-p6-06",
  "filter optional ai-p5-07",
  "service federation ai-p6-05",
  "expand ai-p5-08 ai-p5-09",
  "clear drop ai-p6-04 ai-p6-08",
  "principles fourth ai-p7-01",
  "star2 star3 star5 ai-p7-02 ai-p7-03",
  "redirect ai-p8-06",
  "pattern hierarchy ai-p8-01",
  "blank ai-p8-02",
  "reify star ai-p8-03",
  "void ai-p8-05 ai-dbpedia-04",
  "invisible ai-p9-01",
  "micro ai-p9-03 ai-p9-04",
  "dc ai-p10-03",
  "labels hidden alt ai-p10-05",
  "cube components slice ai-p10-08",
  "implicit ai-p11-03",
  "duplicate ai-p11-07",
  "links ai-dbpedia-05",
  "ai-p1-02 ai-p10-01",
  "ai-p4-09 ai-p11-11",
  "ai-p4-11 ai-p11-18",
].map((s) => new Set(s.split(" ")));
const neighbors = new Map(
  bank.map((q) => [
    q.id,
    new Set(conflicts.filter((g) => g.has(q.id)).flatMap((g) => [...g])),
  ]),
);
function examQuestions(mode = "history") {
  const chosen = [],
    topics = new Set(),
    used = new Set(),
    blocked = new Set();
  const firstAI = Math.random() < 0.5;
  for (const points of [3, 3, 2, 2, 2, 2, 2, 2, 2]) {
    const ai =
      mode === "ai" ||
      (mode === "mixed" && (chosen.length % 2 === 0) === firstAI);
    const pool = (ai ? aiQuestions : questions).filter(
      (q) => q.points === points && !topics.has(q.topic) && !blocked.has(q.id),
    );
    const fresh = pool.filter((q) => !used.has(q.lecture));
    const options = fresh.length ? fresh : pool;
    const recent = options.filter(modern);
    const candidates = recent.length && Math.random() < 0.77 ? recent : options;
    const q = candidates[Math.floor(Math.random() * candidates.length)];
    chosen.push(q);
    topics.add(q.topic);
    used.add(q.lecture);
    for (const id of neighbors.get(q.id)) blocked.add(id);
  }
  return shuffleArray(chosen);
}
