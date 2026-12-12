const { readFileSync } = require("node:fs");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const code = ["questions", "ai-questions", "question-sets"]
  .map((name) =>
    readFileSync(__dirname + "/../scripts/" + name + ".js", "utf8"),
  )
  .join("\n");
const { questions, aiQuestions, bank, neighbors, examQuestions, getQuestions } =
  vm.runInNewContext(
    code +
      "\n;({questions,aiQuestions,bank,neighbors,examQuestions,getQuestions})",
  );
assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
for (const q of questions) {
  assert(q.text && q.note && q.textAnswer && q.sources.length);
  assert(q.pages.every((p) => p >= 1 && p <= 282));
  assert.equal(
    new Set(q.sources.map((r) => r.date).filter(Boolean)).size,
    q.dates.length,
  );
  assert(getQuestions("p" + q.lecture).includes(q));
}
assert.equal(questions.length, 67);
assert.equal(aiQuestions.length, 100);
assert.equal(new Set(bank.map((q) => q.id)).size, 167);
assert.equal(new Set(bank.map((q) => q.text)).size, 167);
for (const [id, n] of Object.entries({
  all: 67,
  modern: 38,
  old: 34,
  study: 0,
  frequent: 25,
  combined: 167,
  ai: 100,
})) {
  assert.equal(getQuestions(id).length, n);
  if (!["combined", "ai"].includes(id))
    assert(getQuestions(id).every((q) => q.origin === "zkouška"));
}
for (const q of aiQuestions) {
  assert(q.origin === "ai" && !q.dates.length && !q.sources.length);
  assert(
    q.criteria.length === q.points &&
      q.error &&
      q.note &&
      q.textAnswer &&
      q.topic,
  );
  assert(getQuestions("ai" + q.lecture).includes(q));
  assert(
    q.pages.length &&
      q.pages.length === q.slides.length &&
      q.pages.every((p) => p >= 1 && p <= 282),
  );
  const filename =
    q.lecture > 11 ? q.block.toLowerCase() : String(q.lecture).padStart(2, "0");
  assert(
    readFileSync(
      __dirname + "/../docs/ai-generated/lecture-" + filename + ".md",
      "utf8",
    ).includes("### " + q.id + " ·"),
  );
}
for (const mode of ["history", "ai", "mixed"]) {
  for (let i = 0; i < 10000; i++) {
    const list = examQuestions(mode);
    assert.equal(list.length, 9);
    assert.equal(new Set(list.map((q) => q.topic)).size, 9);
    assert.equal(list.filter((q) => q.points === 2).length, 7);
    assert.equal(list.filter((q) => q.points === 3).length, 2);
    const n = list.filter((q) => q.origin === "ai").length;
    assert({ history: [0], ai: [9], mixed: [4, 5] }[mode].includes(n));
    for (const q of list)
      assert(!list.some((x) => x !== q && neighbors.get(q.id).has(x.id)));
  }
  console.log(mode, "OK · 10 000");
}
