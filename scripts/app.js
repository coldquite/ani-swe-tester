"use strict";
const $ = (id) => document.getElementById(id);
const esc = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const params = new URLSearchParams(location.search);
const overview = document.body.classList.contains("overview");
const exam = !overview && params.get("mode") === "exam";
let set = Object.hasOwn(sets, params.get("set")) ? params.get("set") : "all";
const hasStudyOnly = getQuestions("study").length > 0;
if (set === "study" && !hasStudyOnly) set = overview ? "combined" : "all";
const originLabel = (q) =>
  q.origin === "ai"
    ? "AI-generated"
    : q.dates.length
      ? "Zkouška"
      : "Studijní materiály";
const badge = (q) =>
  '<span class="sourceTag ' +
  (q.origin === "ai" ? "ai" : "") +
  '">' +
  originLabel(q) +
  "</span>";
let mode = ["history", "ai", "mixed"].includes(params.get("source"))
  ? params.get("source")
  : "history";
if (overview && !params.has("set")) set = "combined";
const app = $("app"),
  options = $("options");
const files = {};
let dirty = false;
window.addEventListener("beforeunload", (e) => {
  if (dirty) {
    e.preventDefault();
    e.returnValue = true;
  }
});
function navigation() {
  $("nav").innerHTML = [
    ["index.html?set=" + set, "Procvičování", !overview && !exam],
    ["index.html?mode=exam", "Simulace zkoušky", exam],
    [
      "overview.html?set=" + (set === "all" ? "combined" : set),
      "Přehled otázek",
      overview,
    ],
  ]
    .map(
      ([url, label, on]) =>
        "<a " +
        (on ? 'class="active" aria-current="page"' : "") +
        ' href="' +
        url +
        '">' +
        label +
        "</a>",
    )
    .join("");
}
navigation();
function setRank(id) {
  if (id === "all") return 0;
  if (id === "combined") return 1;
  if (id === "ai") return 2;
  return 3;
}
function selector() {
  return (
    '<label>Sada otázek<select id="set">' +
    Object.entries(sets)
      .filter(([id]) => id !== "study" || hasStudyOnly)
      .sort(([a], [b]) => setRank(a) - setRank(b))
      .map(
        ([id, [label]]) =>
          '<option value="' +
          id +
          '" ' +
          (id === set ? "selected" : "") +
          ">" +
          label +
          " (" +
          getQuestions(id).length +
          ")</option>",
      )
      .join("") +
    "</select></label>"
  );
}
function pdf(type, p) {
  return (
    '<a data-file="' +
    type +
    '" data-page="' +
    p +
    '" href="#' +
    type +
    '">s. ' +
    p +
    "</a>"
  );
}
function linkFiles() {
  document.querySelectorAll("[data-file]").forEach((a) => {
    const type = a.dataset.file;
    if (files[type]) {
      a.href = files[type] + "#page=" + a.dataset.page;
      a.target = "_blank";
      a.rel = "noopener";
      a.onclick = null;
    } else {
      a.title = "Vyberte vlastní PDF pro otevření stránky";
      a.onclick = (e) => {
        e.preventDefault();
        $(type).click();
      };
    }
  });
}
for (const type of ["lecture", "study"]) {
  $(type).onchange = () => {
    const file = $(type).files[0];
    if (!file || file.type !== "application/pdf") return;
    if (files[type]) URL.revokeObjectURL(files[type]);
    files[type] = URL.createObjectURL(file);
    linkFiles();
    $(type).closest("details").open = true;
    $(type).closest("details").querySelector("summary").textContent =
      "PDF připojeno · klikněte znovu na číslo stránky";
  };
}
function sources(q) {
  if (q.origin === "ai")
    return (
      '<div class="sources muted"><strong>' +
      q.block +
      " · " +
      esc(q.lectureName) +
      "</strong><p>" +
      esc(q.topic) +
      " · " +
      q.id +
      "</p><p>Vlastní PDF · " +
      q.pages
        .map(
          (p, i) =>
            pdf("lecture", p) +
            (q.slides[i].includes("–") ? " (snímky " : " (snímek ") +
            q.slides[i] +
            ")",
        )
        .join(", ") +
      "</p>" +
      (q.refs.length
        ? "<details><summary>Technické zdroje</summary>" +
          q.refs
            .map(
              (url) =>
                '<p><a target="_blank" rel="noopener" href="' +
                url +
                '">' +
                esc(url) +
                "</a></p>",
            )
            .join("") +
          "</details>"
        : "") +
      "</div>"
    );
  return (
    '<div class="sources muted"><p>Přednáška ' +
    q.lecture +
    " · " +
    q.pages.map((p) => pdf("lecture", p)).join(", ") +
    " · <small>vlastní PDF</small></p><details><summary>Původ a znění · počet termínů " +
    q.dates.length +
    "</summary>" +
    q.sources
      .map(
        (r) =>
          "<p>" +
          (r.date
            ? '<a target="_blank" rel="noopener" href="' +
              r.url +
              '">' +
              r.date +
              "</a> · " +
              r.section
            : "ni-swe fix.pdf · " + pdf("study", r.page)) +
          " · č. " +
          r.item +
          (r.points
            ? " · původně " + r.points + " b."
            : r.reportedPoints
              ? " · ve sbírce " + r.reportedPoints + " b."
              : "") +
          "<br>" +
          esc(r.original) +
          "</p>",
      )
      .join("") +
    "</details></div>"
  );
}
function answer(q) {
  return (
    '<div class="answer"><h3>Vzorová odpověď</h3>' +
    esc(q.textAnswer) +
    "</div><h3>Vysvětlení</h3><p>" +
    esc(q.note) +
    "</p>" +
    (q.example
      ? "<strong>" + q.syntax + "</strong><pre>" + esc(q.example) + "</pre>"
      : "") +
    (q.prefixes
      ? "<details><summary>Prefixy k příkladu</summary><pre>" +
        esc(q.prefixes) +
        "</pre></details>"
      : "") +
    (q.criteria
      ? '<section class="rubric"><h3>Hodnocení · cvičné</h3><p>Za každou správnou část si přičtěte 1 bod. Pro plný počet splňte všechna kritéria.</p><ul>' +
        q.criteria.map((c) => "<li>" + esc(c) + "</li>").join("") +
        "</ul><p><strong>Častá chyba</strong> · " +
        esc(q.error) +
        ". Za chybnou část ani prázdnou odpověď body nepřičítejte.</p></section>"
      : "") +
    sources(q)
  );
}
function empty() {
  return (
    '<div class="panel">' +
    (set === "p1"
      ? "K úvodní přednášce nemáme samostatnou doloženou otázku."
      : "Pro tuto kombinaci filtrů nemáme žádné otázky.") +
    "</div>"
  );
}
function showOverview() {
  options.innerHTML =
    '<h1>Přehled otázek</h1><div class="filters">' +
    selector() +
    '<label>Téma<select id="topic"><option value="">Všechna témata</option>' +
    [...new Set(bank.map((q) => q.topic))]
      .sort((a, b) => a.localeCompare(b, "cs"))
      .map((t) => "<option>" + t + "</option>")
      .join("") +
    '</select></label></div><div class="filters"><label>Hledat<input type="search" id="search" placeholder="Otázka, odpověď nebo datum"></label>' +
    '<label>Původ<select id="origin"><option value="">Všechny zdroje</option><option value="history">Historické zkoušky</option><option value="ai">AI-generated</option>' +
    (hasStudyOnly ? '<option value="study">Pouze studijní materiály</option>' : '') +
    '<option>část A</option><option>rekonstrukce A</option><option>starší formát</option><option value="sbírka">Také ve sbírce</option></select></label><label>Přednáška<select id="block"><option value="">Všechny přednášky</option>' +
    blocks
      .map((_, i) =>
        i ? '<option value="' + i + '">' + blockName(i) + "</option>" : "",
      )
      .join("") +
    "</select></label></div>";
  function filter(event) {
    if (event?.target.id === "origin" && $("origin").value) {
      const isAI = $("origin").value === "ai";
      if (
        $("set").value !== "combined" &&
        isAI !== $("set").value.startsWith("ai")
      )
        $("set").value = "combined";
    }
    if (event?.target.id === "set") $("origin").value = "";
    set = $("set").value;
    navigation();
    const term = $("search").value.trim().toLowerCase();
    const list = getQuestions(set).filter(
      (q) =>
        (!$("block").value || q.lecture === Number($("block").value)) &&
        (!$("topic").value || q.topic === $("topic").value) &&
        (!$("origin").value ||
          ($("origin").value === "history" && q.dates.length) ||
          ($("origin").value === "ai" && q.origin === "ai") ||
          ($("origin").value === "study" &&
            !q.dates.length &&
            q.origin !== "ai") ||
          q.sources.some((r) => r.section === $("origin").value)) &&
        [q.id, q.topic, q.text, q.textAnswer, q.note, q.example, ...q.dates]
          .join(" ")
          .toLowerCase()
          .includes(term),
    );
    app.innerHTML =
      '<div class="row"><strong>Počet otázek · ' +
      list.length +
      " / " +
      getQuestions(set).length +
      '</strong><button id="reset">Zrušit filtry</button></div>' +
      (list.length
        ? list
            .map(
              (q) =>
                '<article id="' +
                q.id +
                '"><div class="row"><span class="badge">' +
                (q.block || "P" + q.lecture) +
                " · " +
                q.topic +
                "</span>" +
                badge(q) +
                "<small>" +
                q.points +
                " b." +
                (q.origin === "ai"
                  ? ""
                  : " · počet termínů " + q.dates.length) +
                "</small></div><h2>" +
                esc(q.text) +
                "</h2><small>" +
                q.dates.join(" · ") +
                "</small><details><summary>Odpověď a zdroje</summary>" +
                answer(q) +
                "</details></article>",
            )
            .join("")
        : empty());
    $("reset").onclick = () => {
      set = "combined";
      showOverview();
    };
    linkFiles();
  }
  options.oninput = filter;
  filter();
}
let list = [],
  index = 0,
  drafts = [],
  scores = [],
  phase = "write";
function practice() {
  options.innerHTML =
    '<div class="filters">' +
    selector() +
    '<label>Pořadí<select id="order"><option value="seq">Postupně</option><option value="random">Náhodně</option></select></label></div>';
  options.onchange = () => {
    if (dirty && !confirm("Zahodit průběh procvičování?")) {
      $("set").value = set;
      $("order").value = options.dataset.order;
      return;
    }
    set = $("set").value;
    navigation();
    options.dataset.order = $("order").value;
    const pool = getQuestions(set);
    start($("order").value === "random" ? shuffleArray(pool) : pool);
  };
  options.onchange();
}
function start(pool) {
  list = pool;
  index = 0;
  drafts = [];
  scores = [];
  dirty = false;
  phase = "write";
  if (!list.length) {
    app.innerHTML = empty();
    return;
  }
  render();
}
function marks(q, i) {
  return (
    '<div class="score" role="group" aria-label="Body za otázku ' +
    (i + 1) +
    '"><strong>Moje body</strong>' +
    Array.from(
      { length: q.points + 1 },
      (_, n) =>
        '<button data-i="' +
        i +
        '" data-n="' +
        n +
        '" aria-pressed="' +
        (scores[i] === n) +
        '" class="' +
        (scores[i] === n ? "chosen" : "") +
        '">' +
        n +
        "</button>",
    ).join("") +
    "</div>"
  );
}
function title(q, i) {
  return (
    '<div class="question"><div class="row"><span>' +
    (exam
      ? "Část A · otázka " + (i + 1)
      : (q.block || "P" + q.lecture) + " · " + q.topic) +
    "</span>" +
    badge(q) +
    "<span>" +
    q.points +
    " b.</span></div><h2>" +
    esc(q.text) +
    "</h2></div>"
  );
}
function render() {
  const q = list[index],
    last = index === list.length - 1,
    checked = phase === "check";
  app.innerHTML =
    '<div class="row"><strong>Otázka ' +
    (index + 1) +
    " z " +
    list.length +
    "</strong><small>" +
    (exam
      ? "Vyplněno " + drafts.filter((t) => t?.trim()).length + " / 9"
      : "Získané body · " + total()) +
    "</small></div>" +
    '<progress value="' +
    (index + 1) +
    '" max="' +
    list.length +
    '"></progress><article>' +
    title(q, index) +
    '<div class="body">' +
    '<label>Vaše odpověď<textarea id="draft" placeholder="Zapište odpověď vlastními slovy…" ' +
    (checked ? "readonly" : "") +
    "></textarea></label>" +
    (checked ? answer(q) + marks(q, index) : "") +
    '<div class="actions">' +
    (exam && index ? '<button id="back">Zpět</button>' : "") +
    (!exam && !checked ? '<button id="skip">Přeskočit</button>' : "") +
    '<button class="primary" id="next" ' +
    (checked && scores[index] == null ? "disabled" : "") +
    ">" +
    (exam
      ? last
        ? "Odevzdat test"
        : "Další otázka"
      : checked
        ? last
          ? "Výsledek"
          : "Další otázka"
        : "Zobrazit odpověď") +
    "</button></div></div></article>" +
    '<button id="restart">Začít znovu</button>';
  $("draft").value = drafts[index] || "";
  $("draft").oninput = (e) => {
    drafts[index] = e.target.value;
    dirty = true;
    if (exam)
      app.querySelector("small").textContent =
        "Vyplněno " + drafts.filter((t) => t?.trim()).length + " / 9";
  };
  if ($("back"))
    $("back").onclick = () => {
      index--;
      render();
    };
  if ($("skip"))
    $("skip").onclick = () => {
      scores[index] = 0;
      advance();
    };
  $("restart").onclick = () => {
    if (!dirty || confirm("Zahodit odpovědi a začít znovu?"))
      exam ? start(examQuestions(mode)) : start(list.slice());
  };
  $("next").onclick = () => {
    if (exam && last) {
      const blank = 9 - drafts.filter((t) => t?.trim()).length;
      if (
        confirm(
          "Odevzdat test? Nevyplněné otázky: " +
            blank +
            ". Odpovědi už nepůjde změnit.",
        )
      )
        review();
    } else if (!exam && !checked) {
      phase = "check";
      render();
    } else advance();
  };
  linkFiles();
}
function advance() {
  dirty = true;
  phase = "write";
  if (++index === list.length) review();
  else render();
  scrollTo(0, 0);
}
function total() {
  return scores.reduce((a, b) => a + b, 0);
}
function review() {
  phase = "review";
  app.innerHTML =
    '<div class="panel"><h1>' +
    (exam ? "Samohodnocení · část A" : "Výsledek procvičování") +
    '</h1><p id="result" aria-live="polite"></p>' +
    "<p>Za každý správný díl odpovědi si přidělte odpovídající část bodů. Prázdná odpověď má při zkoušce 0 bodů.</p>" +
    '<div class="actions"><button id="repeat" disabled>Opakovat chyby</button><button id="again" class="primary">Nový test</button></div></div>' +
    list
      .map((q, i) => {
        if (exam && !drafts[i]?.trim()) scores[i] = 0;
        return (
          "<article>" +
          title(q, i) +
          '<div class="body"><div class="own">' +
          esc(drafts[i] || "Bez odpovědi") +
          "</div>" +
          answer(q) +
          (exam && !drafts[i]?.trim()
            ? "<strong>0 b. · bez odpovědi</strong>"
            : marks(q, i)) +
          "</div></article>"
        );
      })
      .join("") +
    '<a href="#result">Zpět k výsledku ↑</a>';
  $("repeat").onclick = () => {
    const missed = list.filter((q, i) => scores[i] < q.points);
    if (exam) {
      location.href = "index.html?retry=" + missed.map((q) => q.id).join(",");
    } else start(missed);
    scrollTo(0, 0);
  };
  $("again").onclick = () => {
    if (!dirty || confirm("Ukončit hodnocení?")) {
      dirty = false;
      location.href = exam
        ? "index.html?mode=exam&source=" + mode
        : "index.html?set=" + set;
    }
  };
  update();
  linkFiles();
  scrollTo(0, 0);
}
function update() {
  const left = list.filter((_, i) => scores[i] == null).length;
  const max = list.reduce((s, q) => s + q.points, 0);
  dirty = left > 0;
  $("result").textContent =
    total() +
    " / " +
    max +
    " b." +
    (left
      ? " · zbývá ohodnotit " + left
      : exam
        ? total() >= 10
          ? " · Splněno"
          : " · Nesplněno"
        : " · " + Math.round((total() / max) * 100) + " %");
  $("result").className =
    exam && !left ? (total() >= 10 ? "success" : "fail") : "";
  $("repeat").disabled = !!left || total() === max;
}
app.onclick = (e) => {
  const b = e.target.closest("[data-n]");
  if (!b) return;
  scores[+b.dataset.i] = +b.dataset.n;
  for (const el of b.parentNode.querySelectorAll("button")) {
    el.classList.toggle("chosen", b === el);
    el.setAttribute("aria-pressed", String(b === el));
  }
  if (phase === "review") update();
  else {
    dirty = true;
    $("next").disabled = false;
  }
};
if (overview) showOverview();
else if (exam) {
  options.innerHTML =
    '<h1>Simulace zkoušky · část A</h1><p class="muted">Tréninkový model podle ledna 2026 · 7 × 2 + 2 × 3 body · hranice 10 z 20. Skutečné zadání se může lišit. Řešení a sebehodnocení se zobrazí po odevzdání.</p>';
  options.innerHTML +=
    '<label>Zdroj otázek<select id="examSource"><option value="history">Pouze historické otázky</option><option value="ai">Pouze AI-generated</option><option value="mixed">Smíšený test · 4 + 5</option></select></label>';
  const picker = $("examSource");
  picker.value = mode;
  picker.onchange = () => {
    if (dirty && !confirm("Zahodit odpovědi a změnit zdroj?")) {
      picker.value = mode;
      return;
    }
    mode = picker.value;
    history.replaceState(null, "", "?mode=exam&source=" + mode);
    start(examQuestions(mode));
  };
  start(examQuestions(mode));
} else {
  practice();
  const ids = params.get("retry")?.split(",") || [];
  const missed = bank.filter((q) => ids.includes(q.id));
  if (missed.length) {
    options.innerHTML = "<strong>Opakování chyb</strong>";
    start(missed);
  }
}
