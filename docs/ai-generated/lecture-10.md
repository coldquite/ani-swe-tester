# P10 · Prominent Ontologies and Vocabularies I a II

lecture-01_merged.pdf · s. 154–180 · [Metodika a souhrn](coverage-report.md)

## Mapa dovedností

|Dovednost|Priorita|Před|Historická ID|Nové ID|Po|
|---|---|---|---|---|---|
|Základní metadata DCMI|Important|Plně|dc|—|Plně|
|Lexikální popisky|Core|Plně|labels, hidden, alt|—|Plně|
|Účel kostky a typy komponent|Core|Plně|cube, components, life|—|Plně|
|Řez kostkou|Important|Plně|slice|—|Plně|
|Opětovné použití slovníků|Important|Ne|—|ai-p10-01|Plně|
|FOAF|Core|Ne|—|ai-p10-02|Plně|
|Čtení oboru hodnot vlastnosti na příkladu FOAF|Important|Plně|range|—|Plně|
|Role Dublin Core|Important|Částečně|dc|ai-p10-03|Plně|
|Pojem a schéma SKOS|Core|Ne|—|ai-p10-04|Plně|
|Notace|Important|Částečně|labels|ai-p10-05|Plně|
|Hierarchie SKOS|Core|Ne|—|ai-p10-06|Plně|
|Mapování SKOS|Important|Částečně|same|ai-p10-07|Plně|
|Struktura kostky|Core|Částečně|cube|ai-p10-08|Plně|
|Přiřazení rolí v tabulce měření|Important|Plně|components|—|Plně|
|Definice qb:SliceKey|Supplementary|Částečně|slice|—|Částečně|
|Organizace či detaily|Low relevance|Mimo teorii|—|—|Mimo teorii|

## Rozhodnutí

Plně pokryto před doplněním 6/15, částečně 5. Po doplnění plně 14/15. Řádky bez nového ID buď už ověřuje uvedená otázka, nebo zůstávají otevřené níže.

**Vynecháno** · Část I (154–163) pokrývá FOAF a DC, část II (164–180) SKOS a Data Cube. Přepis všech buněk tabulky by testoval návrh.

**Výklad a omezení** · Na s. 169 je skos:memberLists, správně skos:memberList. Na s. 171 nečteme exactMatch jako owl:sameAs.

**Zbývá** · Podrobný zápis klíče řezu.

https://www.w3.org/TR/skos-reference/ https://www.w3.org/TR/vocab-data-cube/

## Nové otázky a důvody výběru

### ai-p10-01 · Opětovné použití slovníků

Proč upřednostnit existující slovník před vlastním? Kdy jej rozšířit?

**Co navíc procvičí** · interoperabilita, důvod rozšíření. Odhalí omyl „stejný název vždy stačí“.

2 b. · s. 155 (snímky 3–4), s. 165 (snímky 3–4)

### ai-p10-02 · FOAF

Jak ve FOAF odlišíte osobu od jejího účtu a jak je propojíte?

**Co navíc procvičí** · obě třídy, směr vlastnosti. Odhalí omyl „osoba a její účet jsou totéž“.

2 b. · s. 157 (snímky 7–8), s. 158 (snímky 9–10)

### ai-p10-03 · Role Dublin Core

Autor napsal článek a vydavatelství jej zpřístupnilo. Jak je rozlišíte v Dublin Core?

**Co navíc procvičí** · tvůrce, vydavatel. Odhalí omyl „publisher nutně napsal článek“.

2 b. · s. 161 (snímky 15–16), s. 162 (snímky 17–18)

### ai-p10-04 · Pojem a schéma SKOS

Jak se liší skos:Concept, skos:ConceptScheme a skos:Collection?

**Co navíc procvičí** · pojem, systém, seskupení. Odhalí omyl „kolekce je nadřazený pojem“.

3 b. · s. 167 (snímky 7–8), s. 168 (snímky 9–10), s. 169 (snímky 11–12)

### ai-p10-05 · Notace

Kam v SKOS patří klasifikační kód a kam český preferovaný název?

**Co navíc procvičí** · notation, prefLabel s jazykem. Odhalí omyl „kód musí být skrytý název“.

2 b. · s. 170 (snímky 13–14)

### ai-p10-06 · Hierarchie SKOS

A skos:broader B a B skos:broader C. Co lze odvodit mezi A a C? Je C obecnější?

**Co navíc procvičí** · směr, tranzitivní vztah, bez povinné přímé hrany. Odhalí omyl „broader se vždy řetězí“.

3 b. · s. 170 (snímky 13–14), s. 171 (snímky 15–16)

### ai-p10-07 · Mapování SKOS

Jak se při řetězení liší skos:exactMatch a skos:closeMatch?

**Co navíc procvičí** · tranzitivita exactMatch, omezení closeMatch. Odhalí omyl „obě relace jsou tranzitivní“.

2 b. · s. 171 (snímky 15–16), s. 172 (snímky 17–18)

### ai-p10-08 · Struktura kostky

K čemu slouží qb:structure a k čemu qb:dataSet? Uveďte směr obou vazeb.

**Co navíc procvičí** · dataset ke struktuře, pozorování k datasetu. Odhalí omyl „pozorování je definice struktury“.

2 b. · s. 174 (snímky 21–22), s. 176 (snímky 25–26), s. 179 (snímky 31–32)
