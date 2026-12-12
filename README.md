# ANI-SWE Tester

Český statický trenažér otevřených otázek pro teoretickou část zkoušky na FIT ČVUT. Bez sestavení, síťových závislostí a automatického hodnocení.

Otevřete [test](https://coldquite.github.io/ani-swe-tester/) nebo [přehled](https://coldquite.github.io/ani-swe-tester/overview.html). V procvičování si po odkrytí odpovědi přidělte body. Přeskočená otázka má nulu. Chybné odpovědi lze opakovat na konci. Při opuštění stránky se odpovědi neukládají. Simulace vybírá z celého souboru, preferuje novější otázky a různé přednášky. Poměr témat není oficiální.

## Obsah

- [Audit a licence](docs/question-bank-audit.md)
- scripts/questions.js obsahuje jedinou banku. Strany odkazují do sloučeného PDF, číslováno od 1. V sekci Podklady a licence lze lokálně vybrat soubor. Při přechodu na jinou stránku se výběr ruší.
- scripts/question-sets.js definuje filtry a výběr testu. P1 a samostatná sbírka zatím nemají způsobilé otázky.
- Test banky a simulací spustíte příkazem `node tests/check.cjs`. Pro lokální HTTP lze použít `python3 -m http.server`.

## Publikace

V nastavení GitHub Pages vyberte GitHub Actions. Workflow static.yml nasazuje kořen projektu při zápisu do main nebo ručním spuštění. PDF do repozitáře nepatří.
