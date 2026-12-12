# P3 · Ontology Engineering · RDFS

lecture-01_merged.pdf · s. 49–56 · [Metodika a souhrn](coverage-report.md)

## Mapa dovedností

|Dovednost|Priorita|Před|Historická ID|Nové ID|Po|
|---|---|---|---|---|---|
|RDF versus popis slovníku|Core|Plně|schema, rdfs|—|Plně|
|Odvození typu objektu|Core|Plně|range|—|Plně|
|Deklarace třídy|Core|Částečně|schema|ai-p3-01|Plně|
|Dědičnost tříd|Core|Částečně|rdfs|ai-p3-02|Plně|
|Podvlastnost|Core|Ne|—|ai-p3-03|Plně|
|Více domén|Core|Částečně|range|ai-p3-04|Plně|
|Řetězení pravidel|Important|Ne|—|ai-p3-05|Plně|
|Seznam a kontejner|Important|Ne|—|ai-p3-06|Plně|
|Volba kontejneru|Supplementary|Ne|—|ai-p3-07|Plně|
|Popis pojmu|Supplementary|Ne|—|ai-p3-08|Plně|
|Organizace či detaily|Low relevance|Mimo teorii|—|—|Mimo teorii|

## Rozhodnutí

Plně pokryto před doplněním 2/10, částečně 3. Po doplnění plně 10/10. Řádky bez nového ID buď už ověřuje uvedená otázka, nebo zůstávají otevřené níže.

**Vynecháno** · Kreslení celé hierarchie je návrhová úloha.

**Výklad a omezení** · Na s. 51 opravujeme velikost písmen na rdf:type a rdfs:subPropertyOf. Na s. 54 musí rdf:rest vést k buňce seznamu nebo rdf:nil.

**Zbývá** · Bez zásadní mezery ve vybraných dovednostech.

https://www.w3.org/TR/rdf-schema/

## Nové otázky a důvody výběru

### ai-p3-01 · Deklarace třídy

Jak v Turtle deklarujete ex:Auto jako třídu a ex:vuz jako její instanci?

**Co navíc procvičí** · deklarace třídy, typ vozu. Odhalí omyl „vůz je podtřídou“.

2 b. · s. 50 (snímky 3–4)

### ai-p3-02 · Dědičnost tříd

Pes je podtřídou savce a savec podtřídou zvířete. Co plyne o Rexovi typu Pes? Platí postup i obráceně?

**Co navíc procvičí** · typ savec, typ zvíře, odmítnutí opačné implikace. Odhalí omyl „každé zvíře je pes“.

3 b. · s. 51 (snímky 5–6), s. 55 (snímky 13–14)

### ai-p3-03 · Podvlastnost

Co plyne z ex:home rdfs:subPropertyOf ex:address . ex:a ex:home ex:b .?

**Co navíc procvičí** · správná trojice, směr zobecnění. Odhalí omyl „subjekt a objekt se prohodí“.

2 b. · s. 51 (snímky 5–6), s. 56 (snímky 15–16)

### ai-p3-04 · Více domén

ex:p má dvě rdfs:domain, ex:A a ex:B. Je použití ex:x ex:p ex:y bez typu ex:x chybou? Co odvodíme?

**Co navíc procvičí** · typ subjektu, obě třídy, odlišení od validace. Odhalí omyl „stačí jedna z domén“.

3 b. · s. 53 (snímky 9–10)

### ai-p3-05 · Řetězení pravidel

ex:w je podvlastnost ex:p. Oborem hodnot ex:p je ex:C. Co lze ve dvou krocích odvodit z ex:a ex:w ex:b?

**Co navíc procvičí** · obecnější vztah, typ objektu, správné pořadí pravidel. Odhalí omyl „typ ex:C získá ex:a“.

3 b. · s. 51 (snímky 5–6), s. 52 (snímky 7–8)

### ai-p3-06 · Seznam a kontejner

Čím se liší ukončení rdf:List od výčtu členů rdf:Seq?

**Co navíc procvičí** · konec seznamu, otevřenost Seq. Odhalí omyl „nejvyšší index Seq zakazuje další členy“.

2 b. · s. 53 (snímky 9–10), s. 54 (snímky 11–12)

### ai-p3-07 · Volba kontejneru

Který kontejner RDF zvolíte pro neuspořádanou skupinu a který pro alternativní verze překladu?

**Co navíc procvičí** · Bag, Alt. Odhalí omyl „Seq znamená alternativy“.

2 b. · s. 53 (snímky 9–10)

### ai-p3-08 · Popis pojmu

Čím se liší rdfs:isDefinedBy od rdfs:seeAlso?

**Co navíc procvičí** · zdroj definice, obecný odkaz. Odhalí omyl „oba odkazy nutně určují identitu“.

2 b. · s. 54 (snímky 11–12)
