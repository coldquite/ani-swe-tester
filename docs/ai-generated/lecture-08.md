# P8 · Linked Data Publishing

lecture-01_merged.pdf · s. 126–138 · [Metodika a souhrn](coverage-report.md)

## Mapa dovedností

|Dovednost|Priorita|Před|Historická ID|Nové ID|Po|
|---|---|---|---|---|---|
|Vzory a struktura URI|Important|Plně|pattern, hierarchy, slug|—|Plně|
|Popisky, odkazy a jazyk|Core|Plně|label, link, multi|—|Plně|
|Popis datasetu|Important|Plně|void|—|Plně|
|Reifikace a opakované vlastnosti|Important|Plně|reify, objects|—|Plně|
|Přirozený a sdílený klíč|Important|Částečně|pattern|ai-p8-01|Plně|
|Vícečlenný vztah|Core|Částečně|blank|ai-p8-02|Plně|
|Kvalifikace vztahu|Important|Částečně|reify|ai-p8-03|Plně|
|Způsob publikace|Important|Ne|—|ai-p8-04|Plně|
|Objevení dat|Important|Částečně|void|ai-p8-05|Plně|
|Přesun dat|Supplementary|Částečně|redirect|ai-p8-06|Plně|
|Vlastní datový typ a jeho interpretace|Supplementary|Ne|—|—|Ne|
|Organizace či detaily|Low relevance|Mimo teorii|—|—|Mimo teorii|

## Rozhodnutí

Plně pokryto před doplněním 4/11, částečně 5. Po doplnění plně 10/11. Řádky bez nového ID buď už ověřuje uvedená otázka, nebo zůstávají otevřené níže.

**Vynecháno** · Konkrétní čísla knih ani názvy dopravců nejsou podstatné.

**Výklad a omezení** · Stejný klíč u dvou vydavatelů automaticky nezakládá owl:sameAs. Pro zachování metody rozlišujeme 307 a 308.

**Zbývá** · Vlastní datové typy zůstávají doplňkem.

https://www.w3.org/TR/rdf11-concepts/ https://www.rfc-editor.org/rfc/rfc9110.html

## Nové otázky a důvody výběru

### ai-p8-01 · Přirozený a sdílený klíč

Jak pomůže ISBN dvěma vydavatelům při konstrukci URI? Budou jejich URI shodná?

**Co navíc procvičí** · párování přes ISBN, vliv základu URI. Odhalí omyl „stejný klíč zaručí stejný řetězec URI“.

2 b. · s. 129 (snímky 7–8), s. 130 (snímky 9–10)

### ai-p8-02 · Vícečlenný vztah

Osoba má dvě adresy. Proč nestačí k osobě přidat dvě ulice a dvě města? Navrhněte řešení v RDF.

**Co navíc procvičí** · ztráta vazby, samostatné uzly, seskupení údajů. Odhalí omyl „rozhoduje pořadí trojic“.

3 b. · s. 133 (snímky 15–16)

### ai-p8-03 · Kvalifikace vztahu

Jak v RDF zachytit, že Eva pracovala pro firmu od roku 2020, pokud se datum týká právě tohoto zaměstnání?

**Co navíc procvičí** · uzel zaměstnání, vazby účastníků a data. Odhalí omyl „datum je vlastností firmy jako celku“.

2 b. · s. 134 (snímky 17–18)

### ai-p8-04 · Způsob publikace

Kdy zvolíte RDF dump a kdy SPARQL endpoint? Uveďte příklad pro oba.

**Co navíc procvičí** · celá kopie s příkladem, cílený dotaz s příkladem. Odhalí omyl „dump je služba pro dotazování“.

2 b. · s. 135 (snímky 19–20)

### ai-p8-05 · Objevení dat

Jak může klient z HTML najít související RDF dokument a kde hledat popis VoID bez znalosti jeho přesné adresy?

**Co navíc procvičí** · odkaz v HTML, cesta k VoID. Odhalí omyl „každý server automaticky zveřejňuje VoID“.

2 b. · s. 136 (snímky 21–22), s. 137 (snímky 23–24)

### ai-p8-06 · Přesun dat

Jak se liší stavové kódy 307 a 308 při přesunu datasetu? Co se stane s metodou požadavku?

**Co navíc procvičí** · dočasnost versus trvalost, zachovaná metoda. Odhalí omyl „oba kódy mění POST na GET“.

2 b. · s. 138 (snímek 25)
