# P6 · SPARQL Update, federace a protokoly

lecture-01_merged.pdf · s. 92–112 · [Metodika a souhrn](coverage-report.md)

## Mapa dovedností

|Dovednost|Priorita|Před|Historická ID|Nové ID|Po|
|---|---|---|---|---|---|
|INSERT DATA a vzor|Core|Plně|insert|—|Plně|
|Vyprázdnění a odstranění|Core|Plně|clear, drop|—|Plně|
|Import dat|Important|Plně|load|—|Plně|
|Úloha SERVICE a federace|Core|Plně|service, federation|—|Plně|
|Mazání dat|Core|Částečně|insert|ai-p6-01|Plně|
|Změna hodnoty|Important|Ne|—|ai-p6-02|Plně|
|Přenos grafů|Core|Ne|—|ai-p6-03|Plně|
|Vytvoření grafu|Important|Částečně|drop|ai-p6-04|Plně|
|GRAPH proti SERVICE|Important|Částečně|service|ai-p6-05|Plně|
|Formáty výsledků|Important|Částečně|forms|ai-p6-06|Plně|
|SPARQL Protocol|Important|Ne|—|ai-p6-07|Plně|
|Graph Store HTTP|Important|Ne|—|ai-p6-08|Plně|
|Struktura výsledků v XML|Supplementary|Ne|—|—|Ne|
|Organizace či detaily|Low relevance|Mimo teorii|—|—|Mimo teorii|

## Rozhodnutí

Plně pokryto před doplněním 4/13, částečně 4. Po doplnění plně 12/13. Řádky bez nového ID buď už ověřuje uvedená otázka, nebo zůstávají otevřené níže.

**Vynecháno** · Adresa starého IMDb endpointu a celé požadavky s kódováním bajtů jsou vedlejší.

**Výklad a omezení** · S. 94 zjednodušuje vznik grafu. S. 95 navíc používá ve filtru pro starší knihy obrácené znaménko. Neprázdný INSERT do neexistujícího grafu jej má vytvořit, pokud to úložiště umožňuje. GET na s. 111 nepotřebuje tělo s CONSTRUCT.

**Zbývá** · Detailní mapování XML výsledků.

https://www.w3.org/TR/sparql11-update/ https://www.w3.org/TR/sparql11-http-rdf-update/ https://www.w3.org/TR/sparql11-protocol/ https://www.w3.org/TR/sparql11-federated-query/

## Nové otázky a důvody výběru

### ai-p6-01 · Mazání dat

Lze v DELETE DATA použít ?x pro všechny osoby se zadaným jménem? Jakou operaci zvolíte?

**Co navíc procvičí** · zákaz proměnných, vzor ve WHERE. Odhalí omyl „DELETE DATA vyhodnocuje proměnné“.

2 b. · s. 94 (snímky 5–6), s. 95 (snímky 7–8)

### ai-p6-02 · Změna hodnoty

V jakém pořadí proběhne jediná operace DELETE … INSERT … WHERE? Vyhodnotí se WHERE po smazání znovu?

**Co navíc procvičí** · první vyhodnocení, mazání před vložením, stejné vazby. Odhalí omyl „INSERT už nezná původní vazby“.

3 b. · s. 95 (snímky 7–8), s. 96 (snímky 9–10)

### ai-p6-03 · Přenos grafů

Graf A obsahuje jen t, graf B jen u, kde t a u jsou různé trojice. Porovnejte COPY, ADD a MOVE z A do B, vždy z původního stavu.

**Co navíc procvičí** · stav po COPY, stav po ADD, stav po MOVE. Odhalí omyl „COPY slučuje oba obsahy“.

3 b. · s. 98 (snímky 13–14), s. 99 (snímky 15–16)

### ai-p6-04 · Vytvoření grafu

K čemu slouží CREATE GRAPH &lt;urn:g&gt;? Je nutné před každým INSERT DATA vytvářet graf ručně?

**Co navíc procvičí** · prázdný graf, možnost implicitního vzniku. Odhalí omyl „CREATE načte obsah z IRI“.

2 b. · s. 94 (snímky 5–6), s. 98 (snímky 13–14)

### ai-p6-05 · GRAPH proti SERVICE

Znamená GRAPH &lt;urn:g&gt; totéž co SERVICE &lt;https://ex.org/sparql&gt;?

**Co navíc procvičí** · výběr grafu, vzdálená služba. Odhalí omyl „GRAPH provede vzdálený HTTP dotaz“.

2 b. · s. 96 (snímky 9–10), s. 101 (snímky 19–20)

### ai-p6-06 · Formáty výsledků

Co v JSON výsledku SELECT vyjadřují head.vars a results.bindings? Jak se liší výsledek ASK?

**Co navíc procvičí** · názvy proměnných, vazby, boolean. Odhalí omyl „bindings je RDF graf“.

3 b. · s. 103 (snímky 23–24), s. 104 (snímky 25–26), s. 105 (snímky 27–28)

### ai-p6-07 · SPARQL Protocol

Kterými HTTP metodami lze poslat dotaz a kterou aktualizaci podle SPARQL Protocol? Uveďte typ těla přímého POST pro aktualizaci.

**Co navíc procvičí** · metody dotazu, metoda aktualizace, typ obsahu. Odhalí omyl „GET slouží i k aktualizaci“.

3 b. · s. 106 (snímky 29–30), s. 107 (snímky 31–32), s. 108 (snímky 33–34), s. 109 (snímky 35–36)

### ai-p6-08 · Graph Store HTTP

Čím se při zaslání RDF do existujícího grafu liší PUT a POST v Graph Store HTTP Protocol?

**Co navíc procvičí** · náhrada PUT, sloučení POST. Odhalí omyl „obě metody vždy přepisují graf“.

2 b. · s. 111 (snímky 39–40), s. 112 (snímky 41–42)
