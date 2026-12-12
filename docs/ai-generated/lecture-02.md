# P2 · Resource Description Framework

lecture-01_merged.pdf · s. 23–48 · [Metodika a souhrn](coverage-report.md)

## Mapa dovedností

|Dovednost|Priorita|Před|Historická ID|Nové ID|Po|
|---|---|---|---|---|---|
|Role subjektu a objektu|Core|Plně|triple, literal, iri|—|Plně|
|Anonymní uzel a rozsah značky|Core|Plně|blank|—|Plně|
|Množina trojic a variabilita pozic|Core|Plně|duplicate, objects, subjects|—|Plně|
|Jazykový tag|Core|Plně|language|—|Plně|
|Formáty a základní IRI|Important|Plně|syntaxes, base|—|Plně|
|Grafy v datasetu|Core|Plně|named, uses|—|Plně|
|N-Quads a formáty datasetů|Important|Plně|format, formats|—|Plně|
|Popis výroku a citace|Important|Plně|reify, star|—|Plně|
|Platnost predikátu|Core|Částečně|triple|ai-p2-01|Plně|
|IRI a URI|Important|Částečně|iri|ai-p2-02|Plně|
|Typ literálu|Core|Částečně|language|ai-p2-03|Plně|
|Hodnota a zápis|Important|Ne|—|ai-p2-04|Plně|
|TriG a Turtle|Important|Částečně|formats|ai-p2-05|Plně|
|RDF/XML|Important|Částečně|syntaxes|ai-p2-06|Plně|
|Odkaz v JSON-LD|Important|Částečně|json|ai-p2-07|Plně|
|Zkrácené typované elementy RDF/XML|Supplementary|Ne|—|—|Ne|
|Organizace či detaily|Low relevance|Mimo teorii|—|—|Mimo teorii|

## Rozhodnutí

Plně pokryto před doplněním 8/16, částečně 6. Po doplnění plně 15/16. Řádky bez nového ID buď už ověřuje uvedená otázka, nebo zůstávají otevřené níže.

**Vynecháno** · Náměty diplomových prací a převod celého grafu patří mimo krátkou teorii.

**Výklad a omezení** · Pro literály platí RDF 1.1. Na s. 36 chybí u značky uzlu dvojtečka. RDF-star ve star je syntaxe přednášky, nikoli RDF 1.1.

**Zbývá** · Podrobnosti zkráceného RDF/XML.

https://www.w3.org/TR/rdf11-concepts/ https://www.w3.org/TR/json-ld11/ https://www.w3.org/TR/trig/ https://www.w3.org/TR/rdf-syntax-grammar/

## Nové otázky a důvody výběru

### ai-p2-01 · Platnost predikátu

Je _:a _:p "Eva" . platná trojice v Turtle? Zdůvodněte.

**Co navíc procvičí** · neplatnost, požadavek IRI na druhé pozici. Odhalí omyl „anonymní uzel může být predikátem“.

2 b. · s. 27 (snímky 9–10)

### ai-p2-02 · IRI a URI

Jak se liší IRI od URI z hlediska znaků? Musí IRI označovat síťový dokument?

**Co navíc procvičí** · rozdíl abeced, možnost označit člověka. Odhalí omyl „každé IRI je soubor“.

2 b. · s. 29 (snímky 13–14), s. 40 (snímky 35–36)

### ai-p2-03 · Typ literálu

Jaké datové typy mají v RDF 1.1 literály "pes" a "pes"@cs?

**Co navíc procvičí** · xsd:string, rdf:langString s tagem. Odhalí omyl „oba nemají typ“.

2 b. · s. 31 (snímky 17–18), s. 40 (snímky 35–36)

### ai-p2-04 · Hodnota a zápis

Jsou "01"^^xsd:integer a "1"^^xsd:integer stejným RDF termem? A hodnotou?

**Co navíc procvičí** · různé termy, shodná hodnota, role lexikální podoby. Odhalí omyl „číselná rovnost stačí ke shodě termů“.

3 b. · s. 31 (snímky 17–18), s. 40 (snímky 35–36)

### ai-p2-05 · TriG a Turtle

Co vyjadřuje v TriG zápis ex:g { ex:a ex:p ex:b . }? Lze jej beze změny použít v Turtle?

**Co navíc procvičí** · zařazení do ex:g, omezení Turtle. Odhalí omyl „závorky označují anonymní uzel“.

2 b. · s. 34 (snímky 23–24), s. 38 (snímky 31–32)

### ai-p2-06 · RDF/XML

Co označuje rdf:about u rdf:Description a co rdf:resource u vnořeného prvku vlastnosti?

**Co navíc procvičí** · subjekt, objekt jako zdroj. Odhalí omyl „rdf:resource je textový literál“.

2 b. · s. 35 (snímky 25–26), s. 36 (snímky 27–28)

### ai-p2-07 · Odkaz v JSON-LD

Bez typového mapování vlastnosti se v JSON-LD objeví hodnota "https://example.org/b". Je to odkaz? Jak jej vyjádřit jednoznačně?

**Co navíc procvičí** · rozpoznání literálu, objekt s @id. Odhalí omyl „každá URL v řetězci je odkaz“.

2 b. · s. 39 (snímky 33–34)
