# ANI-SWE · Pokrytí teorie 2026/2027

[Procvičování](https://coldquite.github.io/ani-swe-tester/index.html?set=ai) · [Přehled obou bank](https://coldquite.github.io/ani-swe-tester/overview.html) · [Rozbor zkoušek](exam-style.md) · [Audit původních zdrojů](../question-bank-audit.md)

67 historických otázek a 100 samostatně označených cvičných otázek AI-generated. Nové otázky nemají přiřazený termín. U 69 jsou dvě hodnoticí kritéria, u 31 tři. Každé má cenu jednoho bodu. Odpověď bez správné části získá nulu.

## Jak číst tabulky

Jednotkou je dovednost ve výuce daného bloku. Počet historických otázek vychází z hlavního zařazení do přednášky. Při hodnocení pokrytí lze využít otázku z jiné části, proto má i úvod nenulové pokrytí. Dovednosti se mohou mezi bloky překrývat. Bez nového ID se samostatná další otázka nevytvořila.

- **Plně** – student musí v odpovědi předvést danou dovednost nebo ji přímo ukazuje řešený příklad.
- **Částečně** – ověřen je dílčí krok, chybí například úsudek v opačném směru.
- **Ne** – samostatný důkaz o pokrytí chybí.
- **Mimo teorii** – administrativní informace, plné návrhy a obsáhlé analýzy se do jmenovatele nezapočítávají.

Před doplněním bylo ze 156 položek mapy 48 plně pokrytých, 50 částečně a 58 bez pokrytí. Po doplnění je 148 plně pokrytých. Jde o redakční posouzení vybraných dovedností. Nelze z něj vyčíst pravděpodobnost otázky ani úspěchu u zkoušky.

## Pokrytí podle přednášek

|Blok|Strany PDF|Dovednosti|Historické|AI|Celkem|Plně před|Plně po|Zbývá|
|---|---|---:|---:|---:|---:|---:|---:|---|
|[P1](./lecture-01.md)|1–22|5|0|3|3|2/5|5/5|Podrobný technologický zásobník se ověřuje v P2–P6.|
|[P2](./lecture-02.md)|23–48|16|17|7|24|8/16|15/16|Podrobnosti zkráceného RDF/XML.|
|[P3](./lecture-03.md)|49–56|10|3|8|11|2/10|10/10|Bez zásadní mezery ve vybraných dovednostech.|
|[P4](./lecture-04.md)|57–69|17|5|12|17|5/17|17/17|Bez zásadní mezery ve vybraných dovednostech.|
|[P5](./lecture-05.md)|70–91|14|7|10|17|4/14|14/14|Bez zásadní mezery ve vybraných dovednostech.|
|[P6](./lecture-06.md)|92–112|13|6|8|14|4/13|12/13|Detailní mapování XML výsledků.|
|[P7](./lecture-07.md)|113–125|10|10|3|13|7/10|10/10|Bez zásadní mezery ve vybraných dovednostech.|
|[P8](./lecture-08.md)|126–138|11|7|6|13|4/11|10/11|Vlastní datové typy zůstávají doplňkem.|
|[P9](./lecture-09.md)|139–153|10|3|6|9|3/10|9/10|Podrobnosti znovupoužití částí hCard.|
|[P10](./lecture-10.md)|154–180|15|8|8|16|6/15|14/15|Podrobný zápis klíče řezu.|
|[NIF](./lecture-nif.md)|181–213|6|0|5|5|0/6|5/6|Alternativní identifikátory s hashem kontextu.|
|[P11](./lecture-11.md)|214–235|21|1|19|20|1/21|20/21|Detailní syntaxe ShExJ.|
|[DBpedia](./lecture-dbpedia.md)|236–282|8|0|5|5|2/8|7/8|Parametry výběru konkrétní verze kolekce.|
|Celkem|1–282|156|67|100|167|48/156|148/156|8 doplňkových položek|

## Podle významu

Hodnoty označují plně pokryté dovednosti před doplněním → po doplnění / počet vybraných dovedností. Core jsou základy potřebné pro další látku. Important zahrnuje další samostatně zkoušitelné úsudky. Supplementary zahrnuje užší technické podrobnosti. Prázdná skupina má jmenovatel 0.

|Blok|Core|Important|Supplementary|
|---|---|---|---|
|P1|1 → 3 / 3|1 → 2 / 2|0 → 0 / 0|
|P2|5 → 7 / 7|3 → 8 / 8|0 → 0 / 1|
|P3|2 → 6 / 6|0 → 2 / 2|0 → 2 / 2|
|P4|4 → 7 / 7|1 → 10 / 10|0 → 0 / 0|
|P5|3 → 6 / 6|1 → 8 / 8|0 → 0 / 0|
|P6|3 → 5 / 5|1 → 7 / 7|0 → 0 / 1|
|P7|2 → 3 / 3|5 → 7 / 7|0 → 0 / 0|
|P8|1 → 2 / 2|3 → 7 / 7|0 → 1 / 2|
|P9|1 → 3 / 3|2 → 5 / 5|0 → 1 / 2|
|P10|2 → 6 / 6|4 → 8 / 8|0 → 0 / 1|
|NIF|0 → 2 / 2|0 → 3 / 3|0 → 0 / 1|
|P11|0 → 7 / 7|1 → 12 / 12|0 → 1 / 2|
|DBpedia|0 → 1 / 1|2 → 6 / 6|0 → 0 / 1|
|Celkem|24 → 58 / 58|24 → 85 / 85|0 → 5 / 13|

## Hranice a výběr

P10 má dva titulní snímky (s. 154 a 164), obě části začínají vlastním číslováním. NIF a DBpedia mají samostatné prezentace bez pořadového čísla. Interní klíče 12 a 13 slouží pouze filtrům. Odkazy do PDF jsou číslovány od 1. U dvou snímků na stránce uvádíme rozsah celé strany. Technické příklady předpokládají obvyklé deklarace prefixů a ex: jako ukázkový jmenný prostor.

U P11 je proti jiným blokům více nových položek, protože historický fond zde samostatně zkouší jen implicitní cíl. Volíme krátké protiklady a místní podmínky, nikoli validaci celého grafu. Ve druhém čtení přibyl rozdíl sh:node a sh:class. Záměrně nevyžadujeme memorování delších serializací, konfiguračních parametrů a okrajových variant. Hash URI ve smyslu strategie publikace není samostatně vyloženo v aktuálním bloku Linked Data. Fragmenty a hash v NIF mají jiný účel.

## Kontrola překryvů

Z prvních 101 položek byly vyřazeny tři překryvy a jedna položka byla doplněna. Historické otázky zůstávají beze změny.

|Vyřazený návrh|Již pokryto|Důvod|
|---|---|---|
|Identita stejně pojmenovaných měst|links, same|Stejná rozhodující podmínka identity.|
|Obor hodnot foaf:publications|range|Jiný predikát by opakoval stejný postup odvození typu.|
|Kraj, rok, teplota a jednotka|components|Řešený příklad už rozděluje region, rok, měřenou veličinu a jednotku.|

Ve smíšeném testu se střídají zdroje před zamícháním, takže jsou vždy zastoupeny poměrem 4 ku 5 nebo 5 ku 4. Výběr preferuje různé přednášky, vylučuje stejné téma a ručně vyznačené skupiny příbuzných dovedností v [question-sets.js](../../scripts/question-sets.js). To je praktická ochrana proti známým překryvům, nikoli automatická sémantická kontrola všech budoucích otázek.

## Ověření

Příkaz `node tests/check.cjs` ověřuje obě banky, odkazy na dokumentaci, identifikátory a třicet tisíc simulací. Pro každý režim kontroluje počet otázek, bodové složení, původ a konflikty. Odkazy do PDF vedou přímo na soubory v assets/pdf. Formální upřesnění a odkazy na specifikace jsou v jednotlivých auditech.
