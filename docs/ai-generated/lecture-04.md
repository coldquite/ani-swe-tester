# P4 · Ontology Engineering · OWL

lecture-01_merged.pdf · s. 57–69 · [Metodika a souhrn](coverage-report.md)

## Mapa dovedností

|Dovednost|Priorita|Před|Historická ID|Nové ID|Po|
|---|---|---|---|---|---|
|Otevřený svět|Core|Plně|owa|—|Plně|
|Identita a ekvivalence tříd|Core|Plně|same|—|Plně|
|Funkčnost bez předpokladu různých jmen|Core|Plně|functional|—|Plně|
|Objektové a datové vlastnosti|Core|Plně|properties|—|Plně|
|Obrácený vztah|Important|Plně|inverse|—|Plně|
|Inverzní funkčnost|Core|Částečně|functional|ai-p4-01|Plně|
|Symetrie a asymetrie|Important|Ne|—|ai-p4-02|Plně|
|Tranzitivita|Important|Ne|—|ai-p4-03|Plně|
|Reflexivita|Important|Ne|—|ai-p4-04|Plně|
|Disjunktní třídy|Core|Částečně|same|ai-p4-05|Plně|
|Operace s třídami|Important|Ne|—|ai-p4-06|Plně|
|Výčet individuí|Important|Částečně|functional|ai-p4-07|Plně|
|Kvantifikátory|Core|Ne|—|ai-p4-08|Plně|
|Kvalifikovaná kardinalita|Important|Ne|—|ai-p4-09|Plně|
|Záporné tvrzení|Important|Částečně|owa|ai-p4-10|Plně|
|Konkrétní hodnota|Important|Ne|—|ai-p4-11|Plně|
|Ekvivalentní vlastnosti|Important|Částečně|inverse|ai-p4-12|Plně|
|Organizace či detaily|Low relevance|Mimo teorii|—|—|Mimo teorii|

## Rozhodnutí

Plně pokryto před doplněním 5/17, částečně 5. Po doplnění plně 17/17. Řádky bez nového ID buď už ověřuje uvedená otázka, nebo zůstávají otevřené níže.

**Vynecháno** · Roky vydání a návrh celé ontologie nejsou cílem.

**Výklad a omezení** · Na s. 66 je překlep SymetricProperty. Správně je owl:SymmetricProperty. Uvažujeme konzistentní OWL 2, pokud úloha netestuje spor.

**Zbývá** · Bez zásadní mezery ve vybraných dovednostech.

https://www.w3.org/TR/owl2-primer/

## Nové otázky a důvody výběru

### ai-p4-01 · Inverzní funkčnost

ex:p je owl:InverseFunctionalProperty. Platí ex:a ex:p ex:c a ex:b ex:p ex:c. Co plyne a proč?

**Co navíc procvičí** · identita a a b, společný objekt, omezení počtu subjektů. Odhalí omyl „oba subjekty musejí být odlišné“.

3 b. · s. 66 (snímky 19–20)

### ai-p4-02 · Symetrie a asymetrie

Platí p(a,b). Co pro p(b,a) znamená symetrie a co asymetrie vlastnosti p?

**Co navíc procvičí** · vynucení obráceného vztahu, zákaz při asymetrii. Odhalí omyl „asymetrie je jen chybějící symetrie“.

2 b. · s. 66 (snímky 19–20)

### ai-p4-03 · Tranzitivita

Vztah p je tranzitivní. Platí p(a,b) a p(b,c). Plyne p(a,c)? A p(c,a)?

**Co navíc procvičí** · složení hran, neodvoditelnost opačného směru. Odhalí omyl „tranzitivita obrací hrany“.

2 b. · s. 66 (snímky 19–20)

### ai-p4-04 · Reflexivita

Co znamená, když je vlastnost p v OWL reflexivní? Jak se liší od ireflexivní?

**Co navíc procvičí** · všechny smyčky, žádné smyčky. Odhalí omyl „stačí jedna smyčka“.

2 b. · s. 67 (snímky 21–22)

### ai-p4-05 · Disjunktní třídy

Třídy A a B jsou owl:disjointWith. Co se stane, pokud je x instancí obou?

**Co navíc procvičí** · nekonzistence, prázdný průnik. Odhalí omyl „odstraní se poslední výrok“.

2 b. · s. 60 (snímky 7–8), s. 68 (snímky 23–24)

### ai-p4-06 · Operace s třídami

x patří do A. Stačí to pro členství v sjednocení A a B? A pro průnik A s doplňkem B?

**Co navíc procvičí** · sjednocení, požadavek nečlenství, otevřený svět. Odhalí omyl „chybějící typ dokazuje doplněk“.

3 b. · s. 60 (snímky 7–8), s. 61 (snímky 9–10)

### ai-p4-07 · Výčet individuí

Třída je přes owl:oneOf definována výčtem ex:a a ex:b. Má nutně právě dva členy? Jak to zajistíte?

**Co navíc procvičí** · možnost jediného člena, explicitní odlišnost. Odhalí omyl „počet jmen určuje počet členů“.

2 b. · s. 59 (snímky 5–6), s. 62 (snímky 11–12)

### ai-p4-08 · Kvantifikátory

Porovnejte owl:someValuesFrom a owl:allValuesFrom pro vlastnost p a třídu C. Co platí při nulovém počtu hodnot?

**Co navíc procvičí** · existence, univerzální podmínka, prázdná množina. Odhalí omyl „all vynucuje existenci“.

3 b. · s. 64 (snímky 15–16)

### ai-p4-09 · Kvalifikovaná kardinalita

Omezení dovoluje nejvýše dvě děti typu Student. Je s tím slučitelné mít tři různé děti, z nichž právě dvě studují?

**Co navíc procvičí** · slučitelnost, omezení na studenty. Odhalí omyl „maximum platí pro všechny děti“.

2 b. · s. 65 (snímky 17–18)

### ai-p4-10 · Záporné tvrzení

Jak se liší chybějící vztah p(a,b) od owl:NegativePropertyAssertion pro tutéž dvojici?

**Co navíc procvičí** · neznámá pravdivost, výslovné popření. Odhalí omyl „absence znamená nepravdu“.

2 b. · s. 63 (snímky 13–14)

### ai-p4-11 · Konkrétní hodnota

Jak se liší omezení owl:hasValue ex:Eva od owl:someValuesFrom ex:Person pro stejnou vlastnost?

**Co navíc procvičí** · konkrétní individuum, libovolný člen třídy. Odhalí omyl „hasValue vylučuje další hodnoty“.

2 b. · s. 64 (snímky 15–16)

### ai-p4-12 · Ekvivalentní vlastnosti

Jaký vztah q odvodíte z p(a,b), je-li p owl:equivalentProperty q? Co by změnilo owl:inverseOf?

**Co navíc procvičí** · stejné pořadí, obrácené pořadí. Odhalí omyl „ekvivalence zaměňuje argumenty“.

2 b. · s. 65 (snímky 17–18)
