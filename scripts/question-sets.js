"use strict";
const modern = (q) => q.dates.some((d) => d >= "2022");
const sets = {
  all: ["Všechny aktuální otázky", () => true],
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
function getQuestions(id) {
  const list = questions.filter(sets[id][1]);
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

// One question per topic. Prefer recent exams without fixing a syllabus ratio.
function examQuestions() {
  const chosen = [];
  for (const points of [3, 3, 2, 2, 2, 2, 2, 2, 2]) {
    const pool = questions.filter(
      (q) => q.points === points && !chosen.some((x) => x.topic === q.topic),
    );
    const recent = pool.filter(modern);
    const candidates = recent.length && Math.random() < 0.77 ? recent : pool;
    const fresh = candidates.filter(
      (q) => !chosen.some((x) => x.lecture === q.lecture),
    );
    chosen.push(shuffleArray(fresh.length ? fresh : candidates).pop());
  }
  return shuffleArray(chosen);
}
