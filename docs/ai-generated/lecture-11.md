# P11 · Quality Assurance

lecture-01_merged.pdf · s. 214–235 · [Metodika a souhrn](coverage-report.md)

## Mapa dovedností

|Dovednost|Priorita|Před|Historická ID|Nové ID|Po|
|---|---|---|---|---|---|
|Implicitní cíl třídy|Important|Plně|implicit|—|Plně|
|Odvozování a validace|Core|Částečně|owa|ai-p11-01|Plně|
|Druhy tvarů|Core|Ne|—|ai-p11-02|Plně|
|Výběr uzlů|Core|Částečně|implicit|ai-p11-03|Plně|
|Směr cíle|Important|Ne|—|ai-p11-04|Plně|
|Typ a povinnost|Core|Ne|—|ai-p11-05|Plně|
|Třída hodnoty|Core|Částečně|range|ai-p11-06|Plně|
|Přesný počet|Core|Částečně|duplicate|ai-p11-07|Plně|
|Složená cesta|Important|Ne|—|ai-p11-08|Plně|
|Jazyky v SHACL|Important|Částečně|multi|ai-p11-09|Plně|
|Logické podmínky|Important|Ne|—|ai-p11-10|Plně|
|Kvalifikovaný počet|Important|Ne|—|ai-p11-11|Plně|
|Meze a vzory|Important|Ne|—|ai-p11-12|Plně|
|Výsledek validace|Important|Ne|—|ai-p11-13|Plně|
|ShEx|Core|Ne|—|ai-p11-14|Plně|
|Uzavřený tvar|Important|Ne|—|ai-p11-15|Plně|
|SHACL a ShEx|Important|Ne|—|ai-p11-16|Plně|
|Dvojice vlastností|Supplementary|Ne|—|ai-p11-17|Plně|
|Podrobný zápis schématu ShExJ|Supplementary|Ne|—|—|Ne|
|Povolené a povinné hodnoty|Important|Ne|—|ai-p11-18|Plně|
|Vnořený tvar|Important|Ne|—|ai-p11-19|Plně|
|Organizace či detaily|Low relevance|Mimo teorii|—|—|Mimo teorii|

## Rozhodnutí

Plně pokryto před doplněním 1/21, částečně 5. Po doplnění plně 20/21. Řádky bez nového ID buď už ověřuje uvedená otázka, nebo zůstávají otevřené níže.

**Vynecháno** · Rozsáhlé úlohy nahrazují krátké kontroly jednotlivých podmínek.

**Výklad a omezení** · SHACL popisuje podmínky v RDF, které má různé serializace. S. 233 zjednodušuje možnosti diagnostiky ShEx. Uvažujeme validaci bez dodatečného OWL odvozování.

**Zbývá** · Detailní syntaxe ShExJ.

https://www.w3.org/TR/shacl/ https://shex.io/shex-semantics/

## Nové otázky a důvody výběru

### ai-p11-01 · Odvozování a validace

Eva má podle OWL alespoň jedno dítě, ale graf žádné neuvádí. Je to spor? Projde Eva při kontrole sh:minCount 1 na ex:child?

**Co navíc procvičí** · bez nutného sporu, otevřený svět, porušení minima. Odhalí omyl „OWL automaticky zapíše dítě“.

3 b. · s. 215 (snímky 3–4), s. 223 (snímky 19–20), s. 64 (P4, snímky 15–16)

### ai-p11-02 · Druhy tvarů

Jak podle sh:path rozlišíte NodeShape a PropertyShape a co kontrolují?

**Co navíc procvičí** · role NodeShape, role PropertyShape. Odhalí omyl „NodeShape musí mít vlastní cestu“.

2 b. · s. 215 (snímky 3–4), s. 217 (snímky 7–8), s. 221 (snímky 15–16)

### ai-p11-03 · Výběr uzlů

Jaký je rozdíl mezi sh:targetNode ex:Person a sh:targetClass ex:Person? Co je focus node?

**Co navíc procvičí** · konkrétní uzel, instance, význam focus node. Odhalí omyl „oba cíle vyberou stejné osoby automaticky“.

3 b. · s. 218 (snímky 9–10), s. 219 (snímky 11–12)

### ai-p11-04 · Směr cíle

Graf obsahuje jen ex:a ex:p ex:b . Který uzel vyberou sh:targetSubjectsOf ex:p a sh:targetObjectsOf ex:p?

**Co navíc procvičí** · subjekt a, objekt b. Odhalí omyl „cílem je predikát p“.

2 b. · s. 220 (snímky 13–14)

### ai-p11-05 · Typ a povinnost

Tvar vlastnosti má pouze sh:path ex:age a sh:datatype xsd:integer. Projde uzel bez věku a uzel s hodnotou "20" bez typu v Turtle?

**Co navíc procvičí** · prázdná množina vyhoví, řetězec nevyhoví, důvod v datovém typu. Odhalí omyl „datatype vyžaduje existenci“.

3 b. · s. 222 (snímky 17–18), s. 223 (snímky 19–20)

### ai-p11-06 · Třída hodnoty

Stačí pro sh:class ex:Address, že hodnotou je IRI? Jak byste vyžadovali jen IRI?

**Co navíc procvičí** · členství ve třídě, nodeKind. Odhalí omyl „každé IRI má požadovaný typ“.

2 b. · s. 222 (snímky 17–18), s. 234 (snímky 41–42)

### ai-p11-07 · Přesný počet

Jak v SHACL vyžádat právě jedno jméno? Poruší požadavek dvojí zápis stejné trojice ve stejném grafu?

**Co navíc procvičí** · minimum, maximum, jedna hodnota po opakování. Odhalí omyl „opakovaný zápis vždy poruší maximum“.

3 b. · s. 223 (snímky 19–20), s. 235 (snímky 43–44)

### ai-p11-08 · Složená cesta

Tvar obsahuje sh:path (ex:knows ex:email) a sh:minCount 1. Stačí, aby ze dvou známých měl e-mail jen jeden?

**Co navíc procvičí** · ano, počet koncových hodnot. Odhalí omyl „minimum platí pro každého známého“.

2 b. · s. 216 (snímky 5–6), s. 221 (snímky 15–16)

### ai-p11-09 · Jazyky v SHACL

Vyhoví hodnoty "Praha"@cs a "Praga"@cs omezení sh:uniqueLang true? Co při změně druhého tagu na it?

**Co navíc procvičí** · opakování cs, výsledek po změně. Odhalí omyl „rozhoduje shoda řetězce“.

2 b. · s. 224 (snímky 21–22)

### ai-p11-10 · Logické podmínky

Hodnota splňuje oba tvary ze seznamu. Projde sh:or a sh:xone?

**Co navíc procvičí** · alespoň jeden, právě jeden. Odhalí omyl „or je výlučné“.

2 b. · s. 225 (snímky 23–24)

### ai-p11-11 · Kvalifikovaný počet

Tři hodnoty ex:p splňují sh:minCount 2. Jen jedna odpovídá sh:qualifiedValueShape. Projde i sh:qualifiedMinCount 2?

**Co navíc procvičí** · neprojde, počítání podmnožiny. Odhalí omyl „kvalifikované minimum počítá vše“.

2 b. · s. 226 (snímky 25–26)

### ai-p11-12 · Meze a vzory

Projde číslo 18 podmínkou sh:minExclusive 18? A řetězec "b7" podmínkou sh:pattern "^B" s sh:flags "i"?

**Co navíc procvičí** · ostrá mez, začátek bez rozlišení velikosti. Odhalí omyl „exclusive zahrnuje mez“.

2 b. · s. 223 (snímky 19–20), s. 224 (snímky 21–22)

### ai-p11-13 · Výsledek validace

Co vybírá SELECT u omezení SHACL-SPARQL a kde zjistíte kontrolovaný uzel u nalezeného porušení?

**Co navíc procvičí** · výběr porušení, focusNode v záznamu. Odhalí omyl „výsledky označují úspěšné uzly“.

2 b. · s. 227 (snímky 27–28), s. 233 (snímky 39–40)

### ai-p11-14 · ShEx

Co v ShEx kontroluje NodeConstraint a co TripleConstraint? Uveďte příklad.

**Co navíc procvičí** · omezení uzlu, omezení trojic, příklad obou. Odhalí omyl „obě omezují jen počet hran“.

3 b. · s. 228 (snímky 29–30), s. 230 (snímky 33–34), s. 231 (snímky 35–36)

### ai-p11-15 · Uzavřený tvar

Uzavřený tvar ShEx povoluje jen jméno. Uzel má navíc rdf:type. Projde bez výjimek? Jak obdobnou výjimku zapíšete u uzavřeného SHACL tvaru?

**Co navíc procvičí** · nepovolený predikát, výjimka ignoredProperties. Odhalí omyl „rdf:type se vždy ignoruje“.

2 b. · s. 232 (snímky 37–38), s. 226 (snímky 25–26)

### ai-p11-16 · SHACL a ShEx

Porovnejte zápis pravidel a popis výsledků v SHACL a ShEx.

**Co navíc procvičí** · zápis SHACL, zápis ShEx, rozdíl ve vykazování. Odhalí omyl „SHACL vyžaduje jedinou textovou serializaci“.

3 b. · s. 233 (snímky 39–40)

### ai-p11-17 · Dvojice vlastností

Hodnoty ex:p jsou A a B, u ex:q jen A. Projde sh:path ex:p se sh:equals ex:q? A se sh:disjoint ex:q?

**Co navíc procvičí** · nerovnost, společné A. Odhalí omyl „disjoint znamená nerovnost“.

2 b. · s. 224 (snímky 21–22)

### ai-p11-18 · Povolené a povinné hodnoty

Vlastnost nemá žádnou hodnotu. Projde sh:in (ex:A ex:B)? Co se změní po přidání sh:hasValue ex:A?

**Co navíc procvičí** · prázdná množina u in, povinné A u hasValue. Odhalí omyl „výčet automaticky vyžaduje přítomnost hodnoty“.

2 b. · s. 226 (snímky 25–26)

### ai-p11-19 · Vnořený tvar

Adresa je instancí ex:Address, ale chybí jí povinné PSČ dle ex:AddressShape. Projde hodnota přes sh:class ex:Address? A přes sh:node ex:AddressShape?

**Co navíc procvičí** · členství vyhoví, vnořený tvar selže, důvod v povinném PSČ. Odhalí omyl „typ automaticky zaručuje shodu s tvarem“.

3 b. · s. 225 (snímky 23–24), s. 222 (snímky 17–18)
