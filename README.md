# ANI-SWE Tester

Český statický trenažér teoretické části zkoušky na FIT ČVUT. Bez sestavení, backendu a automatického hodnocení.

[Procvičování](https://coldquite.github.io/ani-swe-tester/) · [AI-generated](https://coldquite.github.io/ani-swe-tester/index.html?set=ai) · [Přehled 167 otázek](https://coldquite.github.io/ani-swe-tester/overview.html) · [Smíšená zkouška](https://coldquite.github.io/ani-swe-tester/index.html?mode=exam&source=mixed)

## Jak trénovat

Zvolte sadu nebo zdroj simulace. Cvičná část A obsahuje sedm dvoubodových a dvě tříbodové otázky. Hranice je 10 z 20. Jde o model podle ledna 2026. Po odevzdání porovnejte odpovědi a přidělte si body. Prázdná odpověď u zkoušky má nulu. Chyby lze zopakovat. Při odchodu se odpovědi neukládají.

- [Historický audit a licence](docs/question-bank-audit.md) · 67 otázek v scripts/questions.js. Všechny použitelné otázky ze sbírky mají také doložený termín.
- [Pokrytí přednášek](docs/ai-generated/coverage-report.md) · 100 doplňkových otázek v scripts/ai-questions.js bez smyšlených dat. P1 má jen nová zadání.
- [Rozbor stylu zkoušek](docs/ai-generated/exam-style.md) · podklad pro obtížnost a délku odpovědí.

Čísla stránek otevírají [přednášky](assets/pdf/lectures.pdf) nebo [sbírku](assets/pdf/study.pdf) na nové kartě. Přechod na stránku pomocí `#page=` závisí na prohlížeči PDF. V příkladech předpokládáme běžné prefixy RDF, RDFS, OWL, XSD a slovníků, ex: označuje ukázkový jmenný prostor.

## Vývoj

Otevřete index.html nebo spusťte `python3 -m http.server`. Test bank a všech režimů spustíte přes `node tests/check.cjs`. Workflow static.yml nasazuje kořen repozitáře na GitHub Pages při zápisu do main nebo při ručním spuštění. Při výměně PDF zachovejte číslování stran nebo aktualizujte odkazy v obou bankách.
