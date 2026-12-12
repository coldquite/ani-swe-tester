# P5 · SPARQL Query

lecture-01_merged.pdf · s. 70–91 · [Metodika a souhrn](coverage-report.md)

## Mapa dovedností

|Dovednost|Priorita|Před|Historická ID|Nové ID|Po|
|---|---|---|---|---|---|
|Formy dotazu, ASK a DESCRIBE|Core|Plně|forms, ask, describe, compare|—|Plně|
|Volitelná shoda|Core|Plně|optional|—|Plně|
|Účel filtru|Core|Plně|filter|—|Plně|
|Rozvinutí hranatých závorek|Important|Plně|expand|—|Plně|
|SELECT a CONSTRUCT|Core|Částečně|forms|ai-p5-01|Plně|
|Shoda vzoru|Core|Ne|—|ai-p5-02|Plně|
|BASE a PREFIX|Important|Částečně|base|ai-p5-03|Plně|
|UNION|Core|Ne|—|ai-p5-04|Plně|
|Modifikátory řešení|Important|Ne|—|ai-p5-05|Plně|
|Stránkování|Important|Ne|—|ai-p5-06|Plně|
|Filtr a OPTIONAL|Important|Částečně|optional, filter|ai-p5-07|Plně|
|Anonymní uzel ve vzoru|Important|Částečně|expand|ai-p5-08|Plně|
|Zkratky vzoru|Important|Částečně|expand|ai-p5-09|Plně|
|Jazykový filtr|Important|Částečně|language|ai-p5-10|Plně|
|Organizace či detaily|Low relevance|Mimo teorii|—|—|Mimo teorii|

## Rozhodnutí

Plně pokryto před doplněním 4/14, částečně 6. Po doplnění plně 14/14. Řádky bez nového ID buď už ověřuje uvedená otázka, nebo zůstávají otevřené níže.

**Vynecháno** · Psaní celého dotazu nad živým endpointem patří do praktické části.

**Výklad a omezení** · Na s. 78 BASE řeší relativní IRI. PREFIX neimportuje schéma. Prefix rdf: končí #, nikoli #type.

**Zbývá** · Bez zásadní mezery ve vybraných dovednostech.

https://www.w3.org/TR/sparql11-query/

## Nové otázky a důvody výběru

### ai-p5-01 · SELECT a CONSTRUCT

Jak se liší výstup SELECT a CONSTRUCT? Mění CONSTRUCT zdrojová data?

**Co navíc procvičí** · vazby, graf ze šablony, bez zápisu do zdroje. Odhalí omyl „CONSTRUCT ukládá data“.

3 b. · s. 74 (snímky 9–10), s. 76 (snímky 13–14)

### ai-p5-02 · Shoda vzoru

Vyhoví vzoru ?x ex:p ?y . ?x ex:q ?z . data ex:a ex:p 1 . ex:b ex:q 2 . bez dalších trojic?

**Co navíc procvičí** · žádné řešení, sdílená vazba. Odhalí omyl „stačí dvě nezávislé shody“.

2 b. · s. 75 (snímky 11–12), s. 76 (snímky 13–14)

### ai-p5-03 · BASE a PREFIX

Při BASE &lt;https://ex.org/a/&gt; a PREFIX e: &lt;https://ex.org/b/&gt; rozviňte &lt;x&gt; a e:x.

**Co navíc procvičí** · relativní IRI, prefixované jméno. Odhalí omyl „oba výrazy používají BASE“.

2 b. · s. 78 (snímky 17–18), s. 83 (snímky 27–28)

### ai-p5-04 · UNION

Co vrátí SELECT ?x WHERE { { ?x a ex:A } UNION { ?x a ex:B } }, obsahuje-li graf pouze zápis „ex:t a ex:A, ex:B .“?

**Co navíc procvičí** · dva řádky, nezávislost větví. Odhalí omyl „UNION vždy odstraní duplicity“.

2 b. · s. 80 (snímky 21–22)

### ai-p5-05 · Modifikátory řešení

Zaručují DISTINCT i REDUCED odstranění všech duplicitních řádků?

**Co navíc procvičí** · záruka DISTINCT, volnost REDUCED. Odhalí omyl „oba dávají stejnou záruku“.

2 b. · s. 82 (snímky 25–26)

### ai-p5-06 · Stránkování

Co vybere OFFSET 10 s LIMIT 5 a jak zajistíte stabilní stránky nad neměnnými daty?

**Co navíc procvičí** · přeskočení deseti, nejvýše pět, jednoznačné řazení. Odhalí omyl „OFFSET označuje číslo stránky“.

3 b. · s. 81 (snímky 23–24), s. 82 (snímky 25–26)

### ai-p5-07 · Filtr a OPTIONAL

U osoby bez věku porovnejte OPTIONAL { ?x ex:vek ?v . FILTER(?v &gt; 18) } a stejný vzor s filtrem až za OPTIONAL. Osoba už odpovídá povinné části.

**Co navíc procvičí** · zachování uvnitř, vyřazení venku, nenavázaná proměnná. Odhalí omyl „umístění filtru nehraje roli“.

3 b. · s. 79 (snímky 19–20), s. 90 (snímky 41–42)

### ai-p5-08 · Anonymní uzel ve vzoru

Vyhledá _:b ex:p ?v ve WHERE jen uzel se značkou _:b z původního souboru?

**Co navíc procvičí** · odmítnutí odkazu do souboru, role proměnné. Odhalí omyl „vyhledá jen anonymní uzly“.

2 b. · s. 85 (snímky 31–32)

### ai-p5-09 · Zkratky vzoru

Kolik trojic vyjadřuje ?x a ex:A, ex:B ; ex:p 1 . a co se opakuje?

**Co navíc procvičí** · tři vzory, význam čárky, význam středníku. Odhalí omyl „čárka znamená alternativu“.

3 b. · s. 86 (snímky 33–34), s. 87 (snímky 35–36)

### ai-p5-10 · Jazykový filtr

Vybere FILTER(LANG(?n) = "en") také "colour"@en-GB? Proč?

**Co navíc procvičí** · nevybere, přesná shoda tagu. Odhalí omyl „regionální přípona se zahodí“.

2 b. · s. 79 (snímky 19–20), s. 89 (snímky 39–40)
