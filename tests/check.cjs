const { readFileSync } = require("node:fs");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const code = ["questions", "question-sets"]
  .map((name) =>
    readFileSync(__dirname + "/../scripts/" + name + ".js", "utf8"),
  )
  .join("\n");
const { questions, examQuestions, getQuestions } = vm.runInNewContext(
  code + "\n;({questions,examQuestions,getQuestions})",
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
for (let i = 0; i < 10000; i++) {
  const list = examQuestions();
  assert.equal(list.length, 9);
  assert.equal(new Set(list.map((q) => q.topic)).size, 9);
  assert.equal(list.filter((q) => q.points === 2).length, 7);
  assert.equal(list.filter((q) => q.points === 3).length, 2);
}
console.log("OK · " + questions.length + " otázek · 10 000 simulací");
