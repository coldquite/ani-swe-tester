const aiQuestions = [
  {
    "id": "ai-p1-01",
    "origin": "ai",
    "lecture": 1,
    "block": "P1",
    "lectureName": "Úvod a znalostní grafy",
    "topic": "Znalostní graf",
    "text": "Co je znalostní graf? Uveďte příklad vztahu mezi entitami.",
    "textAnswer": "Síť entit a pojmenovaných vztahů, například osoba pracuje pro univerzitu.",
    "note": "Hrana vyjadřuje konkrétní vztah. Stejnou univerzitu lze sdílet napříč mnoha záznamy a dotazy.",
    "criteria": [
      "entity propojené vztahy",
      "příklad s významem hrany"
    ],
    "error": "graf je jen obrázek",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      8,
      10
    ],
    "slides": [
      "15–16",
      "19–20"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-p1-02",
    "origin": "ai",
    "lecture": 1,
    "block": "P1",
    "lectureName": "Úvod a znalostní grafy",
    "topic": "Význam dat",
    "text": "Stačí k integraci dvou tabulek shoda názvu sloupce „cena“? Zdůvodněte.",
    "textAnswer": "Ne. Musíme znát význam hodnoty, například měnu a to, zda zahrnuje DPH.",
    "note": "Stejná syntaxe umožní načíst hodnoty. Sdílený slovník a jednotky pomohou zjistit, zda je lze porovnat.",
    "criteria": [
      "odmítnutí shody názvů jako důkazu",
      "konkrétní chybějící význam"
    ],
    "error": "stejný formát zaručuje stejný význam",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      11,
      16
    ],
    "slides": [
      "21–22",
      "31–32"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-p1-03",
    "origin": "ai",
    "lecture": 1,
    "block": "P1",
    "lectureName": "Úvod a znalostní grafy",
    "topic": "Instance a schéma",
    "text": "Které tvrzení patří do schématu a které mezi data o instancích? „Každý básník je člověk.“ „Eva je básnířka.“",
    "textAnswer": "První vymezuje vztah tříd, druhé přiřazuje konkrétní Evu do třídy.",
    "note": "V diagramu na s. 14 je oddělena hierarchie od jejích konkrétních členů. Obě úrovně lze popsat v RDF.",
    "criteria": [
      "vztah tříd",
      "přiřazení instance"
    ],
    "error": "Eva je podtřídou básníků",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      14
    ],
    "slides": [
      "27–28"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-p2-01",
    "origin": "ai",
    "lecture": 2,
    "block": "P2",
    "lectureName": "Resource Description Framework",
    "topic": "Platnost predikátu",
    "text": "Je _:a _:p \"Eva\" . platná trojice v Turtle? Zdůvodněte.",
    "textAnswer": "Ne. Anonymní uzel může být subjektem, predikátem musí být IRI.",
    "note": "Ani pojmenování značkou _:p z uzlu neudělá IRI. V pozici predikátu smí stát také zkratka a pro rdf:type.",
    "criteria": [
      "neplatnost",
      "požadavek IRI na druhé pozici"
    ],
    "error": "anonymní uzel může být predikátem",
    "example": "_:a <https://example.org/name> \"Eva\" .",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      27
    ],
    "slides": [
      "9–10"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/rdf11-concepts/"
    ]
  },
  {
    "id": "ai-p2-02",
    "origin": "ai",
    "lecture": 2,
    "block": "P2",
    "lectureName": "Resource Description Framework",
    "topic": "IRI a URI",
    "text": "Jak se liší IRI od URI z hlediska znaků? Musí IRI označovat síťový dokument?",
    "textAnswer": "IRI dovoluje i vybrané znaky mimo ASCII. Může identifikovat třeba člověka.",
    "note": "URI používá omezenou znakovou sadu ASCII. Síťová dostupnost popisu není podmínkou identity zdroje.",
    "criteria": [
      "rozdíl abeced",
      "možnost označit člověka"
    ],
    "error": "každé IRI je soubor",
    "example": "https://example.org/Brno-město",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      29,
      40
    ],
    "slides": [
      "13–14",
      "35–36"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/rdf11-concepts/"
    ]
  },
  {
    "id": "ai-p2-03",
    "origin": "ai",
    "lecture": 2,
    "block": "P2",
    "lectureName": "Resource Description Framework",
    "topic": "Typ literálu",
    "text": "Jaké datové typy mají v RDF 1.1 literály \"pes\" a \"pes\"@cs?",
    "textAnswer": "První má xsd:string, druhý rdf:langString s jazykem cs.",
    "note": "Označení „netypovaný“ na s. 31 popisuje zápis bez explicitního typu. V modelu RDF 1.1 má každý literál datový typ.",
    "criteria": [
      "xsd:string",
      "rdf:langString s tagem"
    ],
    "error": "oba nemají typ",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      31,
      40
    ],
    "slides": [
      "17–18",
      "35–36"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/rdf11-concepts/"
    ]
  },
  {
    "id": "ai-p2-04",
    "origin": "ai",
    "lecture": 2,
    "block": "P2",
    "lectureName": "Resource Description Framework",
    "topic": "Hodnota a zápis",
    "text": "Jsou \"01\"^^xsd:integer a \"1\"^^xsd:integer stejným RDF termem? A hodnotou?",
    "textAnswer": "Termy se liší lexikální podobou, oba ale označují číslo jedna.",
    "note": "Rovnost termů porovnává i zapsaný řetězec. Převod na číselnou hodnotu úvodní nulu nezachová.",
    "criteria": [
      "různé termy",
      "shodná hodnota",
      "role lexikální podoby"
    ],
    "error": "číselná rovnost stačí ke shodě termů",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      31,
      40
    ],
    "slides": [
      "17–18",
      "35–36"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/rdf11-concepts/"
    ]
  },
  {
    "id": "ai-p2-05",
    "origin": "ai",
    "lecture": 2,
    "block": "P2",
    "lectureName": "Resource Description Framework",
    "topic": "TriG a Turtle",
    "text": "Co vyjadřuje v TriG zápis ex:g { ex:a ex:p ex:b . }? Lze jej beze změny použít v Turtle?",
    "textAnswer": "Trojice patří do grafu ex:g. Samotné Turtle bloky pojmenovaných grafů nepodporuje.",
    "note": "Předpokládáme deklarovaný prefix ex:. Jméno označuje graf, nikoli subjekt obsažené trojice.",
    "criteria": [
      "zařazení do ex:g",
      "omezení Turtle"
    ],
    "error": "závorky označují anonymní uzel",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      34,
      38
    ],
    "slides": [
      "23–24",
      "31–32"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/trig/"
    ]
  },
  {
    "id": "ai-p2-06",
    "origin": "ai",
    "lecture": 2,
    "block": "P2",
    "lectureName": "Resource Description Framework",
    "topic": "RDF/XML",
    "text": "Co označuje rdf:about u rdf:Description a co rdf:resource u vnořeného prvku vlastnosti?",
    "textAnswer": "rdf:about určuje subjekt, rdf:resource objekt identifikovaný IRI.",
    "note": "Název prvku vlastnosti dává predikát. Textový obsah by v jednoduchém případě vytvořil literál.",
    "criteria": [
      "subjekt",
      "objekt jako zdroj"
    ],
    "error": "rdf:resource je textový literál",
    "example": "<rdf:Description xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\" xmlns:ex=\"https://example.org/\" rdf:about=\"urn:a\"><ex:p rdf:resource=\"urn:b\"/></rdf:Description>",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      35,
      36
    ],
    "slides": [
      "25–26",
      "27–28"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/rdf-syntax-grammar/"
    ]
  },
  {
    "id": "ai-p2-07",
    "origin": "ai",
    "lecture": 2,
    "block": "P2",
    "lectureName": "Resource Description Framework",
    "topic": "Odkaz v JSON-LD",
    "text": "Bez typového mapování vlastnosti se v JSON-LD objeví hodnota \"https://example.org/b\". Je to odkaz? Jak jej vyjádřit jednoznačně?",
    "textAnswer": "Je to řetězcový literál. Pro odkaz použiji objekt s @id.",
    "note": "Samotný vzhled URL neurčuje druh hodnoty. Kontext ji může mapovat na IRI, pokud to výslovně předepíšeme.",
    "criteria": [
      "rozpoznání literálu",
      "objekt s @id"
    ],
    "error": "každá URL v řetězci je odkaz",
    "example": "{\"@id\":\"urn:a\",\"urn:p\":{\"@id\":\"https://example.org/b\"}}",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      39
    ],
    "slides": [
      "33–34"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/json-ld11/"
    ]
  },
  {
    "id": "ai-p3-01",
    "origin": "ai",
    "lecture": 3,
    "block": "P3",
    "lectureName": "Ontology Engineering · RDFS",
    "topic": "Deklarace třídy",
    "text": "Jak v Turtle deklarujete ex:Auto jako třídu a ex:vuz jako její instanci?",
    "textAnswer": "ex:Auto a rdfs:Class . ex:vuz a ex:Auto .",
    "note": "Zkratka a znamená rdf:type. První výrok klasifikuje samotnou třídu, druhý konkrétní vůz.",
    "criteria": [
      "deklarace třídy",
      "typ vozu"
    ],
    "error": "vůz je podtřídou",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      50
    ],
    "slides": [
      "3–4"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/rdf-schema/"
    ]
  },
  {
    "id": "ai-p3-02",
    "origin": "ai",
    "lecture": 3,
    "block": "P3",
    "lectureName": "Ontology Engineering · RDFS",
    "topic": "Dědičnost tříd",
    "text": "Pes je podtřídou savce a savec podtřídou zvířete. Co plyne o Rexovi typu Pes? Platí postup i obráceně?",
    "textAnswer": "Rex je savec i zvíře. Ze samotného typu zvíře příslušnost ke psům neplyne.",
    "note": "rdfs:subClassOf přenáší členství směrem k obecnější třídě a je tranzitivní.",
    "criteria": [
      "typ savec",
      "typ zvíře",
      "odmítnutí opačné implikace"
    ],
    "error": "každé zvíře je pes",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      51,
      55
    ],
    "slides": [
      "5–6",
      "13–14"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/rdf-schema/"
    ]
  },
  {
    "id": "ai-p3-03",
    "origin": "ai",
    "lecture": 3,
    "block": "P3",
    "lectureName": "Ontology Engineering · RDFS",
    "topic": "Podvlastnost",
    "text": "Co plyne z ex:home rdfs:subPropertyOf ex:address . ex:a ex:home ex:b .?",
    "textAnswer": "Také ex:a ex:address ex:b . Dvojice se přenese na obecnější vlastnost.",
    "note": "Jde o vztah vlastností, proto na rozdíl od překlepu na s. 51 píšeme rdfs:subPropertyOf. Obrácený směr obecně neplatí.",
    "criteria": [
      "správná trojice",
      "směr zobecnění"
    ],
    "error": "subjekt a objekt se prohodí",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      51,
      56
    ],
    "slides": [
      "5–6",
      "15–16"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/rdf-schema/"
    ]
  },
  {
    "id": "ai-p3-04",
    "origin": "ai",
    "lecture": 3,
    "block": "P3",
    "lectureName": "Ontology Engineering · RDFS",
    "topic": "Více domén",
    "text": "ex:p má dvě rdfs:domain, ex:A a ex:B. Je použití ex:x ex:p ex:y bez typu ex:x chybou? Co odvodíme?",
    "textAnswer": "Ne. ex:x je instancí ex:A i ex:B.",
    "note": "Každá deklarace působí samostatně na subjekt. RDFS nevyžaduje, aby typ byl v datech předem zapsán.",
    "criteria": [
      "typ subjektu",
      "obě třídy",
      "odlišení od validace"
    ],
    "error": "stačí jedna z domén",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      53
    ],
    "slides": [
      "9–10"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/rdf-schema/"
    ]
  },
  {
    "id": "ai-p3-05",
    "origin": "ai",
    "lecture": 3,
    "block": "P3",
    "lectureName": "Ontology Engineering · RDFS",
    "topic": "Řetězení pravidel",
    "text": "ex:w je podvlastnost ex:p. Oborem hodnot ex:p je ex:C. Co lze ve dvou krocích odvodit z ex:a ex:w ex:b?",
    "textAnswer": "Nejprve ex:a ex:p ex:b . Potom ex:b a ex:C .",
    "note": "Rozšíření vztahu umožní použít range obecnější vlastnosti. Není nutné mezivýsledek ručně dopisovat.",
    "criteria": [
      "obecnější vztah",
      "typ objektu",
      "správné pořadí pravidel"
    ],
    "error": "typ ex:C získá ex:a",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      51,
      52
    ],
    "slides": [
      "5–6",
      "7–8"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/rdf-schema/"
    ]
  },
  {
    "id": "ai-p3-06",
    "origin": "ai",
    "lecture": 3,
    "block": "P3",
    "lectureName": "Ontology Engineering · RDFS",
    "topic": "Seznam a kontejner",
    "text": "Čím se liší ukončení rdf:List od výčtu členů rdf:Seq?",
    "textAnswer": "Poslední buňka seznamu odkazuje přes rdf:rest na rdf:nil. Seq nemá značku konce.",
    "note": "rdf:first označuje položku. rdf:rest vede k dalšímu článku, ne přímo ke druhé položce jako v chybném příkladu na s. 54. Jde o konvenci zápisu, nikoli kontrolu úplnosti.",
    "criteria": [
      "konec seznamu",
      "otevřenost Seq"
    ],
    "error": "nejvyšší index Seq zakazuje další členy",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      53,
      54
    ],
    "slides": [
      "9–10",
      "11–12"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/rdf-schema/"
    ]
  },
  {
    "id": "ai-p3-07",
    "origin": "ai",
    "lecture": 3,
    "block": "P3",
    "lectureName": "Ontology Engineering · RDFS",
    "topic": "Volba kontejneru",
    "text": "Který kontejner RDF zvolíte pro neuspořádanou skupinu a který pro alternativní verze překladu?",
    "textAnswer": "Pro skupinu rdf:Bag, pro alternativy rdf:Alt.",
    "note": "rdf:Seq naopak vyjadřuje pořadí. Samotný kontejner neprovádí výběr za aplikaci.",
    "criteria": [
      "Bag",
      "Alt"
    ],
    "error": "Seq znamená alternativy",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      53
    ],
    "slides": [
      "9–10"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/rdf-schema/"
    ]
  },
  {
    "id": "ai-p3-08",
    "origin": "ai",
    "lecture": 3,
    "block": "P3",
    "lectureName": "Ontology Engineering · RDFS",
    "topic": "Popis pojmu",
    "text": "Čím se liší rdfs:isDefinedBy od rdfs:seeAlso?",
    "textAnswer": "isDefinedBy odkazuje na zdroj definice, seeAlso obecně na doplňující informace.",
    "note": "První vlastnost je podvlastností druhé. Odkaz na další četbu nemusí nést definici.",
    "criteria": [
      "zdroj definice",
      "obecný odkaz"
    ],
    "error": "oba odkazy nutně určují identitu",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      54
    ],
    "slides": [
      "11–12"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/rdf-schema/"
    ]
  },
  {
    "id": "ai-p4-01",
    "origin": "ai",
    "lecture": 4,
    "block": "P4",
    "lectureName": "Ontology Engineering · OWL",
    "topic": "Inverzní funkčnost",
    "text": "ex:p je owl:InverseFunctionalProperty. Platí ex:a ex:p ex:c a ex:b ex:p ex:c. Co plyne a proč?",
    "textAnswer": "ex:a a ex:b označují stejné individuum. Ke stejnému objektu vede tato vlastnost nejvýše od jednoho individua.",
    "note": "U běžné funkčnosti se naopak porovnávají objekty při shodě subjektu. Dvě jména nejsou důkaz různosti.",
    "criteria": [
      "identita a a b",
      "společný objekt",
      "omezení počtu subjektů"
    ],
    "error": "oba subjekty musejí být odlišné",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      66
    ],
    "slides": [
      "19–20"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/owl2-primer/"
    ]
  },
  {
    "id": "ai-p4-02",
    "origin": "ai",
    "lecture": 4,
    "block": "P4",
    "lectureName": "Ontology Engineering · OWL",
    "topic": "Symetrie a asymetrie",
    "text": "Platí p(a,b). Co pro p(b,a) znamená symetrie a co asymetrie vlastnosti p?",
    "textAnswer": "Symetrie vyžaduje i opačný vztah, asymetrie jej vylučuje.",
    "note": "Pouhá absence deklarace symetrie opačný vztah nezakazuje. Správný název je owl:SymmetricProperty.",
    "criteria": [
      "vynucení obráceného vztahu",
      "zákaz při asymetrii"
    ],
    "error": "asymetrie je jen chybějící symetrie",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      66
    ],
    "slides": [
      "19–20"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/owl2-primer/"
    ]
  },
  {
    "id": "ai-p4-03",
    "origin": "ai",
    "lecture": 4,
    "block": "P4",
    "lectureName": "Ontology Engineering · OWL",
    "topic": "Tranzitivita",
    "text": "Vztah p je tranzitivní. Platí p(a,b) a p(b,c). Plyne p(a,c)? A p(c,a)?",
    "textAnswer": "První ano, druhý obecně ne. Tranzitivita skládá vztahy ve směru hran.",
    "note": "Pro opačný směr by byl nutný další předpoklad, například symetrie.",
    "criteria": [
      "složení hran",
      "neodvoditelnost opačného směru"
    ],
    "error": "tranzitivita obrací hrany",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      66
    ],
    "slides": [
      "19–20"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/owl2-primer/"
    ]
  },
  {
    "id": "ai-p4-04",
    "origin": "ai",
    "lecture": 4,
    "block": "P4",
    "lectureName": "Ontology Engineering · OWL",
    "topic": "Reflexivita",
    "text": "Co znamená, když je vlastnost p v OWL reflexivní? Jak se liší od ireflexivní?",
    "textAnswer": "Reflexivní p platí pro každé individuum vůči sobě. Ireflexivní takovou dvojici zakazuje.",
    "note": "Jde o všechny prvky interpretační domény, nikoli jen o výslovně uvedené dvojice.",
    "criteria": [
      "všechny smyčky",
      "žádné smyčky"
    ],
    "error": "stačí jedna smyčka",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      67
    ],
    "slides": [
      "21–22"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/owl2-primer/"
    ]
  },
  {
    "id": "ai-p4-05",
    "origin": "ai",
    "lecture": 4,
    "block": "P4",
    "lectureName": "Ontology Engineering · OWL",
    "topic": "Disjunktní třídy",
    "text": "Třídy A a B jsou owl:disjointWith. Co se stane, pokud je x instancí obou?",
    "textAnswer": "Ontologie je nekonzistentní, protože průnik těchto tříd musí být prázdný.",
    "note": "Otevřený svět dovoluje doplnit chybějící informace, ne současně splnit protikladná tvrzení.",
    "criteria": [
      "nekonzistence",
      "prázdný průnik"
    ],
    "error": "odstraní se poslední výrok",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      60,
      68
    ],
    "slides": [
      "7–8",
      "23–24"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/owl2-primer/"
    ]
  },
  {
    "id": "ai-p4-06",
    "origin": "ai",
    "lecture": 4,
    "block": "P4",
    "lectureName": "Ontology Engineering · OWL",
    "topic": "Operace s třídami",
    "text": "x patří do A. Stačí to pro členství v sjednocení A a B? A pro průnik A s doplňkem B?",
    "textAnswer": "Pro sjednocení ano. Pro průnik musíme navíc vědět, že x do B nepatří.",
    "note": "owl:unionOf připouští i členství v obou třídách. U owl:complementOf nestačí chybějící záznam o B.",
    "criteria": [
      "sjednocení",
      "požadavek nečlenství",
      "otevřený svět"
    ],
    "error": "chybějící typ dokazuje doplněk",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      60,
      61
    ],
    "slides": [
      "7–8",
      "9–10"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/owl2-primer/"
    ]
  },
  {
    "id": "ai-p4-07",
    "origin": "ai",
    "lecture": 4,
    "block": "P4",
    "lectureName": "Ontology Engineering · OWL",
    "topic": "Výčet individuí",
    "text": "Třída je přes owl:oneOf definována výčtem ex:a a ex:b. Má nutně právě dva členy? Jak to zajistíte?",
    "textAnswer": "Ne. Obě jména mohou označovat totéž. Přidám ex:a owl:differentFrom ex:b .",
    "note": "Výčet uzavírá možnosti členství. Třetí jméno může označovat některé z těchto individuí.",
    "criteria": [
      "možnost jediného člena",
      "explicitní odlišnost"
    ],
    "error": "počet jmen určuje počet členů",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      59,
      62
    ],
    "slides": [
      "5–6",
      "11–12"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/owl2-primer/"
    ]
  },
  {
    "id": "ai-p4-08",
    "origin": "ai",
    "lecture": 4,
    "block": "P4",
    "lectureName": "Ontology Engineering · OWL",
    "topic": "Kvantifikátory",
    "text": "Porovnejte owl:someValuesFrom a owl:allValuesFrom pro vlastnost p a třídu C. Co platí při nulovém počtu hodnot?",
    "textAnswer": "some vyžaduje aspoň jednu hodnotu z C, all vyžaduje všechny hodnoty v C. Bez hodnot platí jen all.",
    "note": "Nulový počet v interpretaci se liší od prázdného výpisu v neúplných datech. some dovoluje i hodnoty mimo C.",
    "criteria": [
      "existence",
      "univerzální podmínka",
      "prázdná množina"
    ],
    "error": "all vynucuje existenci",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      64
    ],
    "slides": [
      "15–16"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/owl2-primer/"
    ]
  },
  {
    "id": "ai-p4-09",
    "origin": "ai",
    "lecture": 4,
    "block": "P4",
    "lectureName": "Ontology Engineering · OWL",
    "topic": "Kvalifikovaná kardinalita",
    "text": "Omezení dovoluje nejvýše dvě děti typu Student. Je s tím slučitelné mít tři různé děti, z nichž právě dvě studují?",
    "textAnswer": "Ano. owl:maxQualifiedCardinality počítá pouze hodnoty z uvedené třídy.",
    "note": "Nekvalifikované maximum dvě by zahrnulo i třetí dítě. Počítají se různá individua.",
    "criteria": [
      "slučitelnost",
      "omezení na studenty"
    ],
    "error": "maximum platí pro všechny děti",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      65
    ],
    "slides": [
      "17–18"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/owl2-primer/"
    ]
  },
  {
    "id": "ai-p4-10",
    "origin": "ai",
    "lecture": 4,
    "block": "P4",
    "lectureName": "Ontology Engineering · OWL",
    "topic": "Záporné tvrzení",
    "text": "Jak se liší chybějící vztah p(a,b) od owl:NegativePropertyAssertion pro tutéž dvojici?",
    "textAnswer": "Chybějící vztah může být pravdivý. Záporné tvrzení výslovně říká, že neplatí.",
    "note": "Záporné tvrzení se týká konkrétní dvojice. Nevylučuje jiné hodnoty vlastnosti.",
    "criteria": [
      "neznámá pravdivost",
      "výslovné popření"
    ],
    "error": "absence znamená nepravdu",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      63
    ],
    "slides": [
      "13–14"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/owl2-primer/"
    ]
  },
  {
    "id": "ai-p4-11",
    "origin": "ai",
    "lecture": 4,
    "block": "P4",
    "lectureName": "Ontology Engineering · OWL",
    "topic": "Konkrétní hodnota",
    "text": "Jak se liší omezení owl:hasValue ex:Eva od owl:someValuesFrom ex:Person pro stejnou vlastnost?",
    "textAnswer": "První vyžaduje konkrétní Evu, druhé nějakou instanci Person.",
    "note": "hasValue nepředepisuje, že Eva je jediná hodnota. Její typ je samostatná informace.",
    "criteria": [
      "konkrétní individuum",
      "libovolný člen třídy"
    ],
    "error": "hasValue vylučuje další hodnoty",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      64
    ],
    "slides": [
      "15–16"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/owl2-primer/"
    ]
  },
  {
    "id": "ai-p4-12",
    "origin": "ai",
    "lecture": 4,
    "block": "P4",
    "lectureName": "Ontology Engineering · OWL",
    "topic": "Ekvivalentní vlastnosti",
    "text": "Jaký vztah q odvodíte z p(a,b), je-li p owl:equivalentProperty q? Co by změnilo owl:inverseOf?",
    "textAnswer": "Při ekvivalenci q(a,b), při inverzi q(b,a).",
    "note": "Ekvivalence zachovává uspořádané dvojice oběma směry implikace. Inverze mění pořadí argumentů.",
    "criteria": [
      "stejné pořadí",
      "obrácené pořadí"
    ],
    "error": "ekvivalence zaměňuje argumenty",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      65
    ],
    "slides": [
      "17–18"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/owl2-primer/"
    ]
  },
  {
    "id": "ai-p5-01",
    "origin": "ai",
    "lecture": 5,
    "block": "P5",
    "lectureName": "SPARQL Query",
    "topic": "SELECT a CONSTRUCT",
    "text": "Jak se liší výstup SELECT a CONSTRUCT? Mění CONSTRUCT zdrojová data?",
    "textAnswer": "SELECT vrací řešení s vazbami proměnných, CONSTRUCT sestaví podle šablony RDF graf. Zdroj nemění.",
    "note": "Jedna shoda může vytvořit více trojic. Stejné výsledné trojice se v grafu sloučí.",
    "criteria": [
      "vazby",
      "graf ze šablony",
      "bez zápisu do zdroje"
    ],
    "error": "CONSTRUCT ukládá data",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      74,
      76
    ],
    "slides": [
      "9–10",
      "13–14"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-query/"
    ]
  },
  {
    "id": "ai-p5-02",
    "origin": "ai",
    "lecture": 5,
    "block": "P5",
    "lectureName": "SPARQL Query",
    "topic": "Shoda vzoru",
    "text": "Vyhoví vzoru ?x ex:p ?y . ?x ex:q ?z . data ex:a ex:p 1 . ex:b ex:q 2 . bez dalších trojic?",
    "textAnswer": "Ne. Oba vzory vyžadují tutéž vazbu ?x, zde se subjekty liší.",
    "note": "Základní grafový vzor vyžaduje současnou shodu všech částí. S různými proměnnými pro subjekty by řešení vzniklo.",
    "criteria": [
      "žádné řešení",
      "sdílená vazba"
    ],
    "error": "stačí dvě nezávislé shody",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      75,
      76
    ],
    "slides": [
      "11–12",
      "13–14"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-query/"
    ]
  },
  {
    "id": "ai-p5-03",
    "origin": "ai",
    "lecture": 5,
    "block": "P5",
    "lectureName": "SPARQL Query",
    "topic": "BASE a PREFIX",
    "text": "Při BASE <https://ex.org/a/> a PREFIX e: <https://ex.org/b/> rozviňte <x> a e:x.",
    "textAnswer": "Vznikne https://ex.org/a/x a https://ex.org/b/x.",
    "note": "BASE je základ pro relativní IRI. PREFIX pojmenovává jmenný prostor, jak ukazuje druhý výraz.",
    "criteria": [
      "relativní IRI",
      "prefixované jméno"
    ],
    "error": "oba výrazy používají BASE",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      78,
      83
    ],
    "slides": [
      "17–18",
      "27–28"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-query/"
    ]
  },
  {
    "id": "ai-p5-04",
    "origin": "ai",
    "lecture": 5,
    "block": "P5",
    "lectureName": "SPARQL Query",
    "topic": "UNION",
    "text": "Co vrátí SELECT ?x WHERE { { ?x a ex:A } UNION { ?x a ex:B } }, obsahuje-li graf pouze zápis „ex:t a ex:A, ex:B .“?",
    "textAnswer": "Dva řádky s ex:t. Každá větev přispěje jednou shodou.",
    "note": "UNION výsledky spojí i s opakováním. Pro jediný řádek použijeme SELECT DISTINCT.",
    "criteria": [
      "dva řádky",
      "nezávislost větví"
    ],
    "error": "UNION vždy odstraní duplicity",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      80
    ],
    "slides": [
      "21–22"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-query/"
    ]
  },
  {
    "id": "ai-p5-05",
    "origin": "ai",
    "lecture": 5,
    "block": "P5",
    "lectureName": "SPARQL Query",
    "topic": "Modifikátory řešení",
    "text": "Zaručují DISTINCT i REDUCED odstranění všech duplicitních řádků?",
    "textAnswer": "Jen DISTINCT. REDUCED dovoluje opakování omezit, ale nemusí je odstranit.",
    "note": "Porovnávají se celé výsledné vazby po projekci, nikoli hodnoty jednoho libovolného sloupce.",
    "criteria": [
      "záruka DISTINCT",
      "volnost REDUCED"
    ],
    "error": "oba dávají stejnou záruku",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      82
    ],
    "slides": [
      "25–26"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-query/"
    ]
  },
  {
    "id": "ai-p5-06",
    "origin": "ai",
    "lecture": 5,
    "block": "P5",
    "lectureName": "SPARQL Query",
    "topic": "Stránkování",
    "text": "Co vybere OFFSET 10 s LIMIT 5 a jak zajistíte stabilní stránky nad neměnnými daty?",
    "textAnswer": "Přeskočí deset řešení a vrátí nejvýše dalších pět. Použiji ORDER BY s jednoznačným pořadím.",
    "note": "Při shodných klíčích pomůže další klíč. Bez určeného pořadí není zaručena stejná stránka.",
    "criteria": [
      "přeskočení deseti",
      "nejvýše pět",
      "jednoznačné řazení"
    ],
    "error": "OFFSET označuje číslo stránky",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      81,
      82
    ],
    "slides": [
      "23–24",
      "25–26"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-query/"
    ]
  },
  {
    "id": "ai-p5-07",
    "origin": "ai",
    "lecture": 5,
    "block": "P5",
    "lectureName": "SPARQL Query",
    "topic": "Filtr a OPTIONAL",
    "text": "U osoby bez věku porovnejte OPTIONAL { ?x ex:vek ?v . FILTER(?v > 18) } a stejný vzor s filtrem až za OPTIONAL. Osoba už odpovídá povinné části.",
    "textAnswer": "Uvnitř zůstane osoba bez vazby ?v. Vnější filtr její řešení odstraní.",
    "note": "Neúspěch uvnitř nepřeruší levou shodu. Porovnání nenavázané proměnné venku vyvolá chybu výrazu a filtr řešení nepřijme.",
    "criteria": [
      "zachování uvnitř",
      "vyřazení venku",
      "nenavázaná proměnná"
    ],
    "error": "umístění filtru nehraje roli",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      79,
      90
    ],
    "slides": [
      "19–20",
      "41–42"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-query/"
    ]
  },
  {
    "id": "ai-p5-08",
    "origin": "ai",
    "lecture": 5,
    "block": "P5",
    "lectureName": "SPARQL Query",
    "topic": "Anonymní uzel ve vzoru",
    "text": "Vyhledá _:b ex:p ?v ve WHERE jen uzel se značkou _:b z původního souboru?",
    "textAnswer": "Ne. Značka funguje podobně jako proměnná bez projekce, může se shodovat i s IRI.",
    "note": "Značka ve vzoru není identifikátor uloženého uzlu. Opakování v jednom základním vzoru vyžaduje stejnou vazbu.",
    "criteria": [
      "odmítnutí odkazu do souboru",
      "role proměnné"
    ],
    "error": "vyhledá jen anonymní uzly",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      85
    ],
    "slides": [
      "31–32"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-query/"
    ]
  },
  {
    "id": "ai-p5-09",
    "origin": "ai",
    "lecture": 5,
    "block": "P5",
    "lectureName": "SPARQL Query",
    "topic": "Zkratky vzoru",
    "text": "Kolik trojic vyjadřuje ?x a ex:A, ex:B ; ex:p 1 . a co se opakuje?",
    "textAnswer": "Tři. Čárka zachová subjekt a predikát rdf:type, středník jen subjekt ?x.",
    "note": "Zkratka a v pozici predikátu zastupuje rdf:type. Nejde o volbu mezi třídami.",
    "criteria": [
      "tři vzory",
      "význam čárky",
      "význam středníku"
    ],
    "error": "čárka znamená alternativu",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      86,
      87
    ],
    "slides": [
      "33–34",
      "35–36"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-query/"
    ]
  },
  {
    "id": "ai-p5-10",
    "origin": "ai",
    "lecture": 5,
    "block": "P5",
    "lectureName": "SPARQL Query",
    "topic": "Jazykový filtr",
    "text": "Vybere FILTER(LANG(?n) = \"en\") také \"colour\"@en-GB? Proč?",
    "textAnswer": "Ne. Tag en-GB se nerovná řetězci en.",
    "note": "LANG vrací jazykový tag. Přesná rovnost neprovádí shodu jazykových rozsahů.",
    "criteria": [
      "nevybere",
      "přesná shoda tagu"
    ],
    "error": "regionální přípona se zahodí",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      79,
      89
    ],
    "slides": [
      "19–20",
      "39–40"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-query/"
    ]
  },
  {
    "id": "ai-p6-01",
    "origin": "ai",
    "lecture": 6,
    "block": "P6",
    "lectureName": "SPARQL Update, federace a protokoly",
    "topic": "Mazání dat",
    "text": "Lze v DELETE DATA použít ?x pro všechny osoby se zadaným jménem? Jakou operaci zvolíte?",
    "textAnswer": "Ne. Použiji DELETE s WHERE, kde se ?x naváže.",
    "note": "DELETE DATA pracuje s konkrétními daty bez proměnných a anonymních uzlů. Mažou se jen určené trojice.",
    "criteria": [
      "zákaz proměnných",
      "vzor ve WHERE"
    ],
    "error": "DELETE DATA vyhodnocuje proměnné",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      94,
      95
    ],
    "slides": [
      "5–6",
      "7–8"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-update/"
    ]
  },
  {
    "id": "ai-p6-02",
    "origin": "ai",
    "lecture": 6,
    "block": "P6",
    "lectureName": "SPARQL Update, federace a protokoly",
    "topic": "Změna hodnoty",
    "text": "V jakém pořadí proběhne jediná operace DELETE … INSERT … WHERE? Vyhodnotí se WHERE po smazání znovu?",
    "textAnswer": "Nejdřív se získají řešení WHERE, pak se maže a nakonec vkládá podle stejných řešení.",
    "note": "Nová trojice tedy může použít původní hodnotu. Na s. 95 filtr s > vybere novější knihy, ačkoli popis mluví o starších.",
    "criteria": [
      "první vyhodnocení",
      "mazání před vložením",
      "stejné vazby"
    ],
    "error": "INSERT už nezná původní vazby",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      95,
      96
    ],
    "slides": [
      "7–8",
      "9–10"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-update/"
    ]
  },
  {
    "id": "ai-p6-03",
    "origin": "ai",
    "lecture": 6,
    "block": "P6",
    "lectureName": "SPARQL Update, federace a protokoly",
    "topic": "Přenos grafů",
    "text": "Graf A obsahuje jen t, graf B jen u, kde t a u jsou různé trojice. Porovnejte COPY, ADD a MOVE z A do B, vždy z původního stavu.",
    "textAnswer": "COPY ponechá A a v B bude jen t. ADD ponechá A a v B budou t i u. MOVE nahradí B obsahem A a odstraní pojmenovaný graf A.",
    "note": "Uvažujeme dva různé pojmenované grafy v úložišti evidujícím prázdné grafy. Jen ADD zachová původní obsah cíle.",
    "criteria": [
      "stav po COPY",
      "stav po ADD",
      "stav po MOVE"
    ],
    "error": "COPY slučuje oba obsahy",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      98,
      99
    ],
    "slides": [
      "13–14",
      "15–16"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-update/"
    ]
  },
  {
    "id": "ai-p6-04",
    "origin": "ai",
    "lecture": 6,
    "block": "P6",
    "lectureName": "SPARQL Update, federace a protokoly",
    "topic": "Vytvoření grafu",
    "text": "K čemu slouží CREATE GRAPH <urn:g>? Je nutné před každým INSERT DATA vytvářet graf ručně?",
    "textAnswer": "CREATE založí prázdný pojmenovaný graf. Ne, neprázdné vložení může graf samo vytvořit.",
    "note": "Na rozdíl od zkratky na s. 94 má úložiště nový graf při vložení dat vytvořit, pokud to podporuje. Prázdný blok vložení to nezaručuje.",
    "criteria": [
      "prázdný graf",
      "možnost implicitního vzniku"
    ],
    "error": "CREATE načte obsah z IRI",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      94,
      98
    ],
    "slides": [
      "5–6",
      "13–14"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-update/"
    ]
  },
  {
    "id": "ai-p6-05",
    "origin": "ai",
    "lecture": 6,
    "block": "P6",
    "lectureName": "SPARQL Update, federace a protokoly",
    "topic": "GRAPH proti SERVICE",
    "text": "Znamená GRAPH <urn:g> totéž co SERVICE <https://ex.org/sparql>?",
    "textAnswer": "Ne. GRAPH vybírá pojmenovaný graf datasetu, SERVICE předává vzor službě SPARQL.",
    "note": "IRI grafu nemusí být adresa služby. Výsledky vzdálené části lze spojit přes společné proměnné.",
    "criteria": [
      "výběr grafu",
      "vzdálená služba"
    ],
    "error": "GRAPH provede vzdálený HTTP dotaz",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      96,
      101
    ],
    "slides": [
      "9–10",
      "19–20"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-federated-query/"
    ]
  },
  {
    "id": "ai-p6-06",
    "origin": "ai",
    "lecture": 6,
    "block": "P6",
    "lectureName": "SPARQL Update, federace a protokoly",
    "topic": "Formáty výsledků",
    "text": "Co v JSON výsledku SELECT vyjadřují head.vars a results.bindings? Jak se liší výsledek ASK?",
    "textAnswer": "vars uvádí proměnné, bindings řešení s jejich hodnotami. ASK má místo tabulky položku boolean.",
    "note": "U nenavázané proměnné vazba v příslušném řešení chybí. Grafové výsledky se zapisují serializací RDF.",
    "criteria": [
      "názvy proměnných",
      "vazby",
      "boolean"
    ],
    "error": "bindings je RDF graf",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      103,
      104,
      105
    ],
    "slides": [
      "23–24",
      "25–26",
      "27–28"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-protocol/"
    ]
  },
  {
    "id": "ai-p6-07",
    "origin": "ai",
    "lecture": 6,
    "block": "P6",
    "lectureName": "SPARQL Update, federace a protokoly",
    "topic": "SPARQL Protocol",
    "text": "Kterými HTTP metodami lze poslat dotaz a kterou aktualizaci podle SPARQL Protocol? Uveďte typ těla přímého POST pro aktualizaci.",
    "textAnswer": "Dotaz přes GET či POST, aktualizaci přes POST. Přímé tělo aktualizace má application/sparql-update.",
    "note": "Formulářový POST nese kódovaný parametr. U přímého POST je v těle samotný text operace.",
    "criteria": [
      "metody dotazu",
      "metoda aktualizace",
      "typ obsahu"
    ],
    "error": "GET slouží i k aktualizaci",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      106,
      107,
      108,
      109
    ],
    "slides": [
      "29–30",
      "31–32",
      "33–34",
      "35–36"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-protocol/"
    ]
  },
  {
    "id": "ai-p6-08",
    "origin": "ai",
    "lecture": 6,
    "block": "P6",
    "lectureName": "SPARQL Update, federace a protokoly",
    "topic": "Graph Store HTTP",
    "text": "Čím se při zaslání RDF do existujícího grafu liší PUT a POST v Graph Store HTTP Protocol?",
    "textAnswer": "PUT obsah nahradí, POST dodané trojice přidá.",
    "note": "Cíl je určen požadavkem. GET získá reprezentaci bez požadavku na tělo s CONSTRUCT, na s. 111 jde o ekvivalentní dotaz.",
    "criteria": [
      "náhrada PUT",
      "sloučení POST"
    ],
    "error": "obě metody vždy přepisují graf",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      111,
      112
    ],
    "slides": [
      "39–40",
      "41–42"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/sparql11-http-rdf-update/"
    ]
  },
  {
    "id": "ai-p7-01",
    "origin": "ai",
    "lecture": 7,
    "block": "P7",
    "lectureName": "Linked Data",
    "topic": "Dereference",
    "text": "V čem je pro cizí aplikaci rozdíl mezi lokálním číslem 42 a dereferencovatelným HTTP URI osoby?",
    "textAnswer": "URI dává globální jméno a umožňuje získat popis přes HTTP. Číslo vyžaduje znalost místního systému.",
    "note": "Klient může z popisu sledovat další odkazy. Stažený dokument není osoba.",
    "criteria": [
      "globální identifikace",
      "získání popisu"
    ],
    "error": "číslo samo jednoznačně identifikuje osobu napříč systémy",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      115,
      117,
      118
    ],
    "slides": [
      "5–6",
      "9–10",
      "11–12"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-p7-02",
    "origin": "ai",
    "lecture": 7,
    "block": "P7",
    "lectureName": "Linked Data",
    "topic": "Otevřenost dat",
    "text": "Dataset používá RDF, HTTP URI i externí odkazy, ale licence zakazuje další šíření. Kolik hvězd otevřených dat splňuje?",
    "textAnswer": "Žádnou. Otevřená licence je podmínkou už první hvězdy.",
    "note": "Požadavky se sčítají. Použití Linked Data ještě nezaručuje právo data dále šířit.",
    "criteria": [
      "nula",
      "nutnost otevřené licence"
    ],
    "error": "technický formát zaručuje otevřenost",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      123
    ],
    "slides": [
      "21–22"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-p7-03",
    "origin": "ai",
    "lecture": 7,
    "block": "P7",
    "lectureName": "Linked Data",
    "topic": "Čtvrtá hvězda",
    "text": "Co chybí otevřenému tříhvězdičkovému CSV s lokálními kódy pro čtvrtou hvězdu? Jsou už nutné externí odkazy?",
    "textAnswer": "Použít webové identifikátory URI a otevřené standardy, například RDF. Externí propojení přidává až pátá hvězda.",
    "note": "Jiní vydavatelé musí mít možnost na konkrétní položku odkázat. Samotné URL celého souboru nestačí.",
    "criteria": [
      "identifikace položek",
      "odlišení páté úrovně"
    ],
    "error": "musí už existovat odkazy ven",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      123
    ],
    "slides": [
      "21–22"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-p8-01",
    "origin": "ai",
    "lecture": 8,
    "block": "P8",
    "lectureName": "Linked Data Publishing",
    "topic": "Přirozený a sdílený klíč",
    "text": "Jak pomůže ISBN dvěma vydavatelům při konstrukci URI? Budou jejich URI shodná?",
    "textAnswer": "ISBN lze použít jako společný klíč pro párování vydání. Při různých základních URI budou výsledná URI odlišná.",
    "note": "Přirozený klíč už existuje v datech. Sdílený klíč navíc znají různé systémy.",
    "criteria": [
      "párování přes ISBN",
      "vliv základu URI"
    ],
    "error": "stejný klíč zaručí stejný řetězec URI",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      129,
      130
    ],
    "slides": [
      "7–8",
      "9–10"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-p8-02",
    "origin": "ai",
    "lecture": 8,
    "block": "P8",
    "lectureName": "Linked Data Publishing",
    "topic": "Vícečlenný vztah",
    "text": "Osoba má dvě adresy. Proč nestačí k osobě přidat dvě ulice a dvě města? Navrhněte řešení v RDF.",
    "textAnswer": "Ztratí se párování. Pro každou adresu vytvořím uzel, spojím jej s osobou a připojím k němu ulici a město.",
    "note": "Pořadí nezávislých trojic neurčuje příslušnost hodnot. Uzel může být anonymní.",
    "criteria": [
      "ztráta vazby",
      "samostatné uzly",
      "seskupení údajů"
    ],
    "error": "rozhoduje pořadí trojic",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      133
    ],
    "slides": [
      "15–16"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-p8-03",
    "origin": "ai",
    "lecture": 8,
    "block": "P8",
    "lectureName": "Linked Data Publishing",
    "topic": "Kvalifikace vztahu",
    "text": "Jak v RDF zachytit, že Eva pracovala pro firmu od roku 2020, pokud se datum týká právě tohoto zaměstnání?",
    "textAnswer": "Vytvořím uzel zaměstnání s vazbami na Evu, firmu a počátek.",
    "note": "Datum u Evy by nerozlišilo více zaměstnání. Uzel popisuje konkrétní vztah, nemusí popisovat syntaxi trojice.",
    "criteria": [
      "uzel zaměstnání",
      "vazby účastníků a data"
    ],
    "error": "datum je vlastností firmy jako celku",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      134
    ],
    "slides": [
      "17–18"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-p8-04",
    "origin": "ai",
    "lecture": 8,
    "block": "P8",
    "lectureName": "Linked Data Publishing",
    "topic": "Způsob publikace",
    "text": "Kdy zvolíte RDF dump a kdy SPARQL endpoint? Uveďte příklad pro oba.",
    "textAnswer": "Dump pro místní zpracování celé kopie, endpoint pro vzdálený výběr, třeba seznam měst.",
    "note": "Dump zachycuje snímek dat. Služba vyhodnotí dotaz na serveru a může omezit výsledky.",
    "criteria": [
      "celá kopie s příkladem",
      "cílený dotaz s příkladem"
    ],
    "error": "dump je služba pro dotazování",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      135
    ],
    "slides": [
      "19–20"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-p8-05",
    "origin": "ai",
    "lecture": 8,
    "block": "P8",
    "lectureName": "Linked Data Publishing",
    "topic": "Objevení dat",
    "text": "Jak může klient z HTML najít související RDF dokument a kde hledat popis VoID bez znalosti jeho přesné adresy?",
    "textAnswer": "V HTML vyhledá odkaz link s typem RDF a href. Na serveru může zkusit /.well-known/void.",
    "note": "První cesta vede k datům stránky, druhá k metadatům datasetu. Server je musí poskytovat.",
    "criteria": [
      "odkaz v HTML",
      "cesta k VoID"
    ],
    "error": "každý server automaticky zveřejňuje VoID",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      136,
      137
    ],
    "slides": [
      "21–22",
      "23–24"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-p8-06",
    "origin": "ai",
    "lecture": 8,
    "block": "P8",
    "lectureName": "Linked Data Publishing",
    "topic": "Přesun dat",
    "text": "Jak se liší stavové kódy 307 a 308 při přesunu datasetu? Co se stane s metodou požadavku?",
    "textAnswer": "307 je dočasné, 308 trvalé přesměrování. Při následování obou se metoda zachová.",
    "note": "Při dočasném přesunu má klient nadále používat původní adresu. Nový dokument nemusí být totožný s popisovanou entitou.",
    "criteria": [
      "dočasnost versus trvalost",
      "zachovaná metoda"
    ],
    "error": "oba kódy mění POST na GET",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      138
    ],
    "slides": [
      "25"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.rfc-editor.org/rfc/rfc9110.html"
    ]
  },
  {
    "id": "ai-p9-01",
    "origin": "ai",
    "lecture": 9,
    "block": "P9",
    "lectureName": "Web Annotations",
    "topic": "Čtení RDFa",
    "text": "Jakou trojici vyjadřuje <span about=\"urn:a\" property=\"urn:name\">Eva</span> v RDFa bez nastaveného jazyka?",
    "textAnswer": "<urn:a> <urn:name> \"Eva\" .",
    "note": "about určí subjekt, property predikát a prostý obsah hodnotu. Na rozdíl od zjednodušení na s. 140 funguje RDFa také v HTML5.",
    "criteria": [
      "správný subjekt",
      "predikát",
      "literál"
    ],
    "error": "Eva je IRI",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      141,
      142
    ],
    "slides": [
      "5–6",
      "7–8"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/rdfa-core/",
      "https://www.w3.org/TR/html-rdfa/"
    ]
  },
  {
    "id": "ai-p9-02",
    "origin": "ai",
    "lecture": 9,
    "block": "P9",
    "lectureName": "Web Annotations",
    "topic": "Odkaz v RDFa",
    "text": "Co je objektem u <a about=\"urn:a\" rel=\"urn:knows\" href=\"urn:b\">Bob</a> v RDFa? Proč?",
    "textAnswer": "IRI urn:b. Vztah rel směřuje k cíli href.",
    "note": "Text Bob je popiskem odkazu. V tomto zápisu nevzniká automaticky literál se jménem osoby.",
    "criteria": [
      "IRI objektu",
      "role href a rel"
    ],
    "error": "objektem je řetězec Bob",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      142
    ],
    "slides": [
      "7–8"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/rdfa-core/",
      "https://www.w3.org/TR/html-rdfa/"
    ]
  },
  {
    "id": "ai-p9-03",
    "origin": "ai",
    "lecture": 9,
    "block": "P9",
    "lectureName": "Web Annotations",
    "topic": "Identita položky",
    "text": "Rozlište itemscope, itemtype a itemid v mikrodatech.",
    "textAnswer": "itemscope zakládá položku, itemtype uvádí její typ a itemid globální identifikátor konkrétní položky.",
    "note": "Více lidí může mít stejný typ. Identifikátor osoby se liší od URL třídy.",
    "criteria": [
      "položka",
      "typ",
      "identifikátor"
    ],
    "error": "itemtype identifikuje jednoho člověka",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      145
    ],
    "slides": [
      "13–14"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://html.spec.whatwg.org/multipage/microdata.html"
    ]
  },
  {
    "id": "ai-p9-04",
    "origin": "ai",
    "lecture": 9,
    "block": "P9",
    "lectureName": "Web Annotations",
    "topic": "Hodnota itemprop",
    "text": "Jakou hodnotu má v položce mikrodat <a itemprop=\"url\" href=\"https://ex.org/\">Domů</a>? A co <span itemprop=\"name\">Eva</span>?",
    "textAnswer": "První hodnotou je https://ex.org/, druhou text Eva.",
    "note": "Pravidlo pro hodnotu závisí na HTML prvku. U odkazu rozhoduje href, u běžného span text.",
    "criteria": [
      "URL z href",
      "text ze span"
    ],
    "error": "oba prvky předávají zobrazený text",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      145,
      153
    ],
    "slides": [
      "13–14",
      "29–30"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://html.spec.whatwg.org/multipage/microdata.html"
    ]
  },
  {
    "id": "ai-p9-05",
    "origin": "ai",
    "lecture": 9,
    "block": "P9",
    "lectureName": "Web Annotations",
    "topic": "Mikroformáty",
    "text": "Jak klasické hCard označí jméno a jak se jeho mechanismus liší od mikrodat?",
    "textAnswer": "hCard používá dohodnuté třídy HTML, např. fn uvnitř vcard. Mikrodata používají zvláštní atributy jako itemprop.",
    "note": "U klasických mikroformátů závisí výklad tříd na konvenci formátu. Stejná jména tříd mohou kolidovat.",
    "criteria": [
      "konvence class",
      "ukázka fn",
      "odlišení itemprop"
    ],
    "error": "hCard používá atribut itemtype",
    "example": "<div class=\"vcard\"><span class=\"fn\">Eva</span></div>",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      146,
      148,
      150,
      151
    ],
    "slides": [
      "15–16",
      "19–20",
      "23–24",
      "25–26"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://html.spec.whatwg.org/multipage/microdata.html"
    ]
  },
  {
    "id": "ai-p9-06",
    "origin": "ai",
    "lecture": 9,
    "block": "P9",
    "lectureName": "Web Annotations",
    "topic": "Open Graph",
    "text": "K čemu slouží metadata Open Graph a které dvě hodnoty mohou ovlivnit náhled odkazu?",
    "textAnswer": "Popisují sdílený objekt pro sociální sítě. Například og:title určuje název a og:image obrázek.",
    "note": "Klient může číst metadata bez odhadování titulku z obsahu. Výsledný vzhled závisí na klientovi.",
    "criteria": [
      "účel",
      "dva vhodné údaje"
    ],
    "error": "Open Graph určuje styl stránky",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      143
    ],
    "slides": [
      "9–10"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-p10-01",
    "origin": "ai",
    "lecture": 10,
    "block": "P10",
    "lectureName": "Prominent Ontologies and Vocabularies I a II",
    "topic": "Opětovné použití slovníků",
    "text": "Proč upřednostnit existující slovník před vlastním? Kdy jej rozšířit?",
    "textAnswer": "Usnadní sdílení významu napříč datasety. Vlastní pojem doplním, pokud dostupné termíny nevystihují zamýšlený význam.",
    "note": "Pouhá podobnost názvu nestačí. Před použitím je třeba ověřit význam a očekávané typy.",
    "criteria": [
      "interoperabilita",
      "důvod rozšíření"
    ],
    "error": "stejný název vždy stačí",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      155,
      165
    ],
    "slides": [
      "3–4",
      "3–4"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-p10-02",
    "origin": "ai",
    "lecture": 10,
    "block": "P10",
    "lectureName": "Prominent Ontologies and Vocabularies I a II",
    "topic": "FOAF",
    "text": "Jak ve FOAF odlišíte osobu od jejího účtu a jak je propojíte?",
    "textAnswer": "Použiji foaf:Person, foaf:OnlineAccount a vztah foaf:account od osoby k účtu.",
    "note": "Jedna osoba může vystupovat pod různými účty. Jméno účtu není jméno osoby.",
    "criteria": [
      "obě třídy",
      "směr vlastnosti"
    ],
    "error": "osoba a její účet jsou totéž",
    "example": "ex:eva a foaf:Person ; foaf:account ex:ucet . ex:ucet a foaf:OnlineAccount .",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      157,
      158
    ],
    "slides": [
      "7–8",
      "9–10"
    ],
    "dates": [],
    "sources": [],
    "refs": [],
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix foaf: <http://xmlns.com/foaf/0.1/> ."
  },
  {
    "id": "ai-p10-03",
    "origin": "ai",
    "lecture": 10,
    "block": "P10",
    "lectureName": "Prominent Ontologies and Vocabularies I a II",
    "topic": "Role Dublin Core",
    "text": "Autor napsal článek a vydavatelství jej zpřístupnilo. Jak je rozlišíte v Dublin Core?",
    "textAnswer": "Autora uvedu jako dcterms:creator a vydavatelství jako dcterms:publisher.",
    "note": "Role se mohou sejít u jednoho subjektu, přesto popisují odlišné odpovědnosti.",
    "criteria": [
      "tvůrce",
      "vydavatel"
    ],
    "error": "publisher nutně napsal článek",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      161,
      162
    ],
    "slides": [
      "15–16",
      "17–18"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-p10-04",
    "origin": "ai",
    "lecture": 10,
    "block": "P10",
    "lectureName": "Prominent Ontologies and Vocabularies I a II",
    "topic": "Pojem a schéma SKOS",
    "text": "Jak se liší skos:Concept, skos:ConceptScheme a skos:Collection?",
    "textAnswer": "Concept je pojem, ConceptScheme systém pojmů, Collection seskupení členů například pro zobrazení.",
    "note": "Pro příslušnost ke schématu slouží skos:inScheme. Členství v kolekci nezakládá hierarchii. Pro uspořádanou kolekci platí skos:memberList, nikoli memberLists ze s. 169.",
    "criteria": [
      "pojem",
      "systém",
      "seskupení"
    ],
    "error": "kolekce je nadřazený pojem",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      167,
      168,
      169
    ],
    "slides": [
      "7–8",
      "9–10",
      "11–12"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/skos-reference/"
    ]
  },
  {
    "id": "ai-p10-05",
    "origin": "ai",
    "lecture": 10,
    "block": "P10",
    "lectureName": "Prominent Ontologies and Vocabularies I a II",
    "topic": "Notace",
    "text": "Kam v SKOS patří klasifikační kód a kam český preferovaný název?",
    "textAnswer": "Kód do skos:notation, název do skos:prefLabel s @cs.",
    "note": "Datový typ kódu může označovat konkrétní notační systém. Název je lexikální popisek.",
    "criteria": [
      "notation",
      "prefLabel s jazykem"
    ],
    "error": "kód musí být skrytý název",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      170
    ],
    "slides": [
      "13–14"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/skos-reference/"
    ]
  },
  {
    "id": "ai-p10-06",
    "origin": "ai",
    "lecture": 10,
    "block": "P10",
    "lectureName": "Prominent Ontologies and Vocabularies I a II",
    "topic": "Hierarchie SKOS",
    "text": "A skos:broader B a B skos:broader C. Co lze odvodit mezi A a C? Je C obecnější?",
    "textAnswer": "C je obecnější. Platí A skos:broaderTransitive C, přímé skos:broader z řetězce neplyne.",
    "note": "broader není deklarováno jako tranzitivní. Pro průchod po více úrovních slouží širší tranzitivní vztah.",
    "criteria": [
      "směr",
      "tranzitivní vztah",
      "bez povinné přímé hrany"
    ],
    "error": "broader se vždy řetězí",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      170,
      171
    ],
    "slides": [
      "13–14",
      "15–16"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/skos-reference/"
    ]
  },
  {
    "id": "ai-p10-07",
    "origin": "ai",
    "lecture": 10,
    "block": "P10",
    "lectureName": "Prominent Ontologies and Vocabularies I a II",
    "topic": "Mapování SKOS",
    "text": "Jak se při řetězení liší skos:exactMatch a skos:closeMatch?",
    "textAnswer": "exactMatch je tranzitivní, closeMatch takovou záruku nemá.",
    "note": "Přibližná shoda se může postupně rozcházet. Ani exactMatch ze s. 171 netvrdí úplnou identitu zdrojů jako owl:sameAs.",
    "criteria": [
      "tranzitivita exactMatch",
      "omezení closeMatch"
    ],
    "error": "obě relace jsou tranzitivní",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      171,
      172
    ],
    "slides": [
      "15–16",
      "17–18"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/skos-reference/"
    ]
  },
  {
    "id": "ai-p10-08",
    "origin": "ai",
    "lecture": 10,
    "block": "P10",
    "lectureName": "Prominent Ontologies and Vocabularies I a II",
    "topic": "Struktura kostky",
    "text": "K čemu slouží qb:structure a k čemu qb:dataSet? Uveďte směr obou vazeb.",
    "textAnswer": "qb:structure vede z datasetu k definici struktury, qb:dataSet z pozorování k datasetu.",
    "note": "Definice určuje komponenty. Konkrétní pozorování jim přiřazuje hodnoty pro určitou kombinaci dimenzí.",
    "criteria": [
      "dataset ke struktuře",
      "pozorování k datasetu"
    ],
    "error": "pozorování je definice struktury",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      174,
      176,
      179
    ],
    "slides": [
      "II · 21–22",
      "II · 25–26",
      "II · 31–32"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/vocab-data-cube/"
    ]
  },
  {
    "id": "ai-nif-01",
    "origin": "ai",
    "lecture": 12,
    "block": "NIF",
    "lectureName": "The NLP Interchange Format",
    "topic": "Účel NIF",
    "text": "Jak NIF omezuje počet převodníků mezi nástroji pro zpracování textu?",
    "textAnswer": "Nástroje si předávají anotace ve společném modelu RDF/OWL, místo převodů mezi každou dvojicí formátů.",
    "note": "Tokenizátor a rozpoznávač entit mohou doplňovat stejnou reprezentaci textu. NIF sám neurčuje použitý algoritmus.",
    "criteria": [
      "sdílený model",
      "omezení párových převodů"
    ],
    "error": "NIF je konkrétní tokenizátor",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      186,
      188,
      189
    ],
    "slides": [
      "6",
      "8",
      "9"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-nif-02",
    "origin": "ai",
    "lecture": 12,
    "block": "NIF",
    "lectureName": "The NLP Interchange Format",
    "topic": "Kontext a úsek",
    "text": "Jaký je rozdíl mezi nif:isString a nif:anchorOf? Jak se úsek propojí s kontextem?",
    "textAnswer": "isString nese celý text kontextu, anchorOf text úseku. Z úseku vede nif:referenceContext ke kontextu.",
    "note": "Stejný řetězec se může v textu objevit vícekrát. Výskyt rozliší kontext a pozice.",
    "criteria": [
      "celý text",
      "úsek",
      "odkaz na kontext"
    ],
    "error": "anchorOf vždy identifikuje celý dokument",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      196,
      198,
      200
    ],
    "slides": [
      "16",
      "18",
      "20"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-nif-03",
    "origin": "ai",
    "lecture": 12,
    "block": "NIF",
    "lectureName": "The NLP Interchange Format",
    "topic": "Offsety NIF",
    "text": "Jaký úsek řetězce „Eva čte“ označuje #char=4,7 a proč?",
    "textAnswer": "„čte“. Počítáme od nuly, začátek je zahrnut a konec nikoli.",
    "note": "Mezera je čtvrtý znak. Hranice 4 leží za ní a hranice 7 za posledním písmenem.",
    "criteria": [
      "úsek čte",
      "polootevřený interval od nuly"
    ],
    "error": "koncový index je zahrnut",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      199,
      208
    ],
    "slides": [
      "19",
      "28"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-nif-04",
    "origin": "ai",
    "lecture": 12,
    "block": "NIF",
    "lectureName": "The NLP Interchange Format",
    "topic": "Odkaz na entitu",
    "text": "Jak u anotace NIF odlišíte zmínku „Praha“ od města samotného?",
    "textAnswer": "Zmínka má identifikátor textového úseku. Přes itsrdf:taIdentRef odkáže na IRI města.",
    "note": "Více různých výskytů může odkazovat na tutéž entitu. Skóre jistoty není identifikátor.",
    "criteria": [
      "úsek textu",
      "odkaz na zdroj"
    ],
    "error": "zmínka a město mají být owl:sameAs",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      193,
      205,
      206
    ],
    "slides": [
      "13",
      "25",
      "26"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-nif-05",
    "origin": "ai",
    "lecture": 12,
    "block": "NIF",
    "lectureName": "The NLP Interchange Format",
    "topic": "Řetězení služeb NIF",
    "text": "Musí první služba v řetězci NIF dostat už anotovaný graf? Jak může výsledek využít další služba?",
    "textAnswer": "Ne, může přijmout prostý text a vydat NIF s tokeny. Další služba k nim doplní například slovní druhy.",
    "note": "Při zachování identifikátorů úseků není třeba znovu určovat, kterého výskytu se údaj týká.",
    "criteria": [
      "prostý text na vstupu",
      "rozšíření anotací"
    ],
    "error": "každý krok vyžaduje nový textový dokument",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      190,
      191,
      192,
      211
    ],
    "slides": [
      "10",
      "11",
      "12",
      "31"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-p11-01",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "Odvozování a validace",
    "text": "Eva má podle OWL alespoň jedno dítě, ale graf žádné neuvádí. Je to spor? Projde Eva při kontrole sh:minCount 1 na ex:child?",
    "textAnswer": "Samo o sobě to není spor v OWL. Při kontrole daného grafu Eva neprojde, cesta nemá hodnotu.",
    "note": "OWL připouští neznámé dítě. SHACL kontroluje dostupné hodnoty pro vybraný uzel, další dítě do grafu nedoplní.",
    "criteria": [
      "bez nutného sporu",
      "otevřený svět",
      "porušení minima"
    ],
    "error": "OWL automaticky zapíše dítě",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      215,
      223,
      64
    ],
    "slides": [
      "3–4",
      "19–20",
      "P4 · 15–16"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/",
      "https://shex.io/shex-semantics/",
      "https://www.w3.org/TR/owl2-primer/"
    ]
  },
  {
    "id": "ai-p11-02",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "Druhy tvarů",
    "text": "Jak podle sh:path rozlišíte NodeShape a PropertyShape a co kontrolují?",
    "textAnswer": "NodeShape nemá sh:path a hodnotí samotný uzel. PropertyShape má cestu a kontroluje hodnoty dosažitelné po ní.",
    "note": "Uzel může přes sh:property odkazovat na několik tvarů vlastností. Cesta patří těmto tvarům.",
    "criteria": [
      "role NodeShape",
      "role PropertyShape"
    ],
    "error": "NodeShape musí mít vlastní cestu",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      215,
      217,
      221
    ],
    "slides": [
      "3–4",
      "7–8",
      "15–16"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/"
    ]
  },
  {
    "id": "ai-p11-03",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "Výběr uzlů",
    "text": "Jaký je rozdíl mezi sh:targetNode ex:Person a sh:targetClass ex:Person? Co je focus node?",
    "textAnswer": "První vybere samotný uzel ex:Person, druhý jeho instance. Focus node je právě kontrolovaný uzel.",
    "note": "Třída jako hodnota targetNode není pokynem projít její členy. U targetClass se uplatní také hierarchie podtříd.",
    "criteria": [
      "konkrétní uzel",
      "instance",
      "význam focus node"
    ],
    "error": "oba cíle vyberou stejné osoby automaticky",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      218,
      219
    ],
    "slides": [
      "9–10",
      "11–12"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/"
    ]
  },
  {
    "id": "ai-p11-04",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "Směr cíle",
    "text": "Graf obsahuje jen ex:a ex:p ex:b . Který uzel vyberou sh:targetSubjectsOf ex:p a sh:targetObjectsOf ex:p?",
    "textAnswer": "První ex:a, druhý ex:b.",
    "note": "Cílení sleduje pozici v trojici. Nevyžaduje deklaraci typu subjektu ani objektu.",
    "criteria": [
      "subjekt a",
      "objekt b"
    ],
    "error": "cílem je predikát p",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      220
    ],
    "slides": [
      "13–14"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/"
    ]
  },
  {
    "id": "ai-p11-05",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "Typ a povinnost",
    "text": "Tvar vlastnosti má pouze sh:path ex:age a sh:datatype xsd:integer. Projde uzel bez věku a uzel s hodnotou \"20\" bez typu v Turtle?",
    "textAnswer": "Bez věku ano. S řetězcem ne, jde o xsd:string. Pro povinný věk přidám sh:minCount 1.",
    "note": "Typ se ověřuje pro každou přítomnou hodnotu. Číslice v řetězci nezmění jeho datový typ.",
    "criteria": [
      "prázdná množina vyhoví",
      "řetězec nevyhoví",
      "důvod v datovém typu"
    ],
    "error": "datatype vyžaduje existenci",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      222,
      223
    ],
    "slides": [
      "17–18",
      "19–20"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/"
    ]
  },
  {
    "id": "ai-p11-06",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "Třída hodnoty",
    "text": "Stačí pro sh:class ex:Address, že hodnotou je IRI? Jak byste vyžadovali jen IRI?",
    "textAnswer": "Nestačí, uzel musí být instancí ex:Address. Jen IRI vyžaduje sh:nodeKind sh:IRI.",
    "note": "Také anonymní uzel s příslušným typem může splnit sh:class. Zápis samotného IRI typ nedokládá.",
    "criteria": [
      "členství ve třídě",
      "nodeKind"
    ],
    "error": "každé IRI má požadovaný typ",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      222,
      234
    ],
    "slides": [
      "17–18",
      "41–42"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/"
    ]
  },
  {
    "id": "ai-p11-07",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "Přesný počet",
    "text": "Jak v SHACL vyžádat právě jedno jméno? Poruší požadavek dvojí zápis stejné trojice ve stejném grafu?",
    "textAnswer": "sh:minCount 1 a sh:maxCount 1 na cestě ke jménu. Stejná trojice se počítá jen jednou.",
    "note": "Omezení počítá odlišné hodnotové uzly. Dva jazykové tagy mohou vytvořit dvě různé hodnoty.",
    "criteria": [
      "minimum",
      "maximum",
      "jedna hodnota po opakování"
    ],
    "error": "opakovaný zápis vždy poruší maximum",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      223,
      235
    ],
    "slides": [
      "19–20",
      "43–44"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/"
    ]
  },
  {
    "id": "ai-p11-08",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "Složená cesta",
    "text": "Tvar obsahuje sh:path (ex:knows ex:email) a sh:minCount 1. Stačí, aby ze dvou známých měl e-mail jen jeden?",
    "textAnswer": "Ano. Z kontrolovaného uzlu je po celé cestě dosažitelný alespoň jeden e-mail.",
    "note": "Minimum se vztahuje na výslednou množinu. Popis na s. 216 naznačuje každého známého, k tomu by bylo třeba kontrolovat každého zvlášť.",
    "criteria": [
      "ano",
      "počet koncových hodnot"
    ],
    "error": "minimum platí pro každého známého",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      216,
      221
    ],
    "slides": [
      "5–6",
      "15–16"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/"
    ]
  },
  {
    "id": "ai-p11-09",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "Jazyky v SHACL",
    "text": "Vyhoví hodnoty \"Praha\"@cs a \"Praga\"@cs omezení sh:uniqueLang true? Co při změně druhého tagu na it?",
    "textAnswer": "Ne, jazyk cs se opakuje. Po změně na it ano.",
    "note": "Porovnávají se jazykové tagy, nikoli odlišnost textů. Povolené jazyky by omezilo sh:languageIn.",
    "criteria": [
      "opakování cs",
      "výsledek po změně"
    ],
    "error": "rozhoduje shoda řetězce",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      224
    ],
    "slides": [
      "21–22"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/"
    ]
  },
  {
    "id": "ai-p11-10",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "Logické podmínky",
    "text": "Hodnota splňuje oba tvary ze seznamu. Projde sh:or a sh:xone?",
    "textAnswer": "U sh:or ano, u sh:xone ne.",
    "note": "or požaduje alespoň jeden splněný tvar. xone vyžaduje právě jeden, sh:and všechny.",
    "criteria": [
      "alespoň jeden",
      "právě jeden"
    ],
    "error": "or je výlučné",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      225
    ],
    "slides": [
      "23–24"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/"
    ]
  },
  {
    "id": "ai-p11-11",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "Kvalifikovaný počet",
    "text": "Tři hodnoty ex:p splňují sh:minCount 2. Jen jedna odpovídá sh:qualifiedValueShape. Projde i sh:qualifiedMinCount 2?",
    "textAnswer": "Ne. Všech hodnot je dost, ale vyhovující je pouze jedna.",
    "note": "Kvalifikovaná podmínka počítá jen hodnoty splňující vložený tvar. Ostatní se do tohoto minima nezapočtou.",
    "criteria": [
      "neprojde",
      "počítání podmnožiny"
    ],
    "error": "kvalifikované minimum počítá vše",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      226
    ],
    "slides": [
      "25–26"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/"
    ]
  },
  {
    "id": "ai-p11-12",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "Meze a vzory",
    "text": "Projde číslo 18 podmínkou sh:minExclusive 18? A řetězec \"b7\" podmínkou sh:pattern \"^B\" s sh:flags \"i\"?",
    "textAnswer": "Číslo ne, musí být větší než 18. Řetězec ano, na začátku stojí b a nezáleží na velikosti.",
    "note": "Pro zahrnutí hranice by bylo třeba minInclusive. Znak ^ ukotvuje začátek řetězce.",
    "criteria": [
      "ostrá mez",
      "začátek bez rozlišení velikosti"
    ],
    "error": "exclusive zahrnuje mez",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      223,
      224
    ],
    "slides": [
      "19–20",
      "21–22"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/"
    ]
  },
  {
    "id": "ai-p11-13",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "Výsledek validace",
    "text": "Co vybírá SELECT u omezení SHACL-SPARQL a kde zjistíte kontrolovaný uzel u nalezeného porušení?",
    "textAnswer": "Řešení identifikují porušení. V záznamu sh:ValidationResult je uzel uveden přes sh:focusNode.",
    "note": "Standardní zpráva má sh:conforms a při porušení odkazy sh:result. Výpis řešení zde není seznam úspěšných uzlů.",
    "criteria": [
      "výběr porušení",
      "focusNode v záznamu"
    ],
    "error": "výsledky označují úspěšné uzly",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      227,
      233
    ],
    "slides": [
      "27–28",
      "39–40"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/"
    ]
  },
  {
    "id": "ai-p11-14",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "ShEx",
    "text": "Co v ShEx kontroluje NodeConstraint a co TripleConstraint? Uveďte příklad.",
    "textAnswer": "První omezuje uzel, třeba na IRI. Druhé popisuje trojice s daným predikátem, například právě jedno jméno typu xsd:string.",
    "note": "Omezení uzlu lze použít i uvnitř omezení trojice k určení přípustné hodnoty.",
    "criteria": [
      "omezení uzlu",
      "omezení trojic",
      "příklad obou"
    ],
    "error": "obě omezují jen počet hran",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      228,
      230,
      231
    ],
    "slides": [
      "29–30",
      "33–34",
      "35–36"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://shex.io/shex-semantics/"
    ]
  },
  {
    "id": "ai-p11-15",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "Uzavřený tvar",
    "text": "Uzavřený tvar ShEx povoluje jen jméno. Uzel má navíc rdf:type. Projde bez výjimek? Jak obdobnou výjimku zapíšete u uzavřeného SHACL tvaru?",
    "textAnswer": "Ne. V SHACL uvedu sh:ignoredProperties ( rdf:type ) při sh:closed true.",
    "note": "Také typ je odchozí hrana. Uzavřenost tvaru se týká povolených predikátů, nikoli předpokladu uzavřeného světa v OWL.",
    "criteria": [
      "nepovolený predikát",
      "výjimka ignoredProperties"
    ],
    "error": "rdf:type se vždy ignoruje",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      232,
      226
    ],
    "slides": [
      "37–38",
      "25–26"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/",
      "https://shex.io/shex-semantics/"
    ]
  },
  {
    "id": "ai-p11-16",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "SHACL a ShEx",
    "text": "Porovnejte zápis pravidel a popis výsledků v SHACL a ShEx.",
    "textAnswer": "SHACL používá graf RDF a standardní slovník validační zprávy. ShEx lze zapsat například v ShExC nebo ShExJ a určuje shodu uzlu s tvarem.",
    "note": "RDF připouští více serializací. S. 233 zjednodušuje diagnostiku ShEx, konkrétní nástroj může dodat i důvody neúspěchu.",
    "criteria": [
      "zápis SHACL",
      "zápis ShEx",
      "rozdíl ve vykazování"
    ],
    "error": "SHACL vyžaduje jedinou textovou serializaci",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      233
    ],
    "slides": [
      "39–40"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/",
      "https://shex.io/shex-semantics/"
    ]
  },
  {
    "id": "ai-p11-17",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "Dvojice vlastností",
    "text": "Hodnoty ex:p jsou A a B, u ex:q jen A. Projde sh:path ex:p se sh:equals ex:q? A se sh:disjoint ex:q?",
    "textAnswer": "Neprojde ani jedno. Množiny se liší v B, ale sdílejí A.",
    "note": "equals požaduje rovnost množin. disjoint vyžaduje prázdný průnik, nikoli pouze nerovnost.",
    "criteria": [
      "nerovnost",
      "společné A"
    ],
    "error": "disjoint znamená nerovnost",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      224
    ],
    "slides": [
      "21–22"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/"
    ]
  },
  {
    "id": "ai-p11-18",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "Povolené a povinné hodnoty",
    "text": "Vlastnost nemá žádnou hodnotu. Projde sh:in (ex:A ex:B)? Co se změní po přidání sh:hasValue ex:A?",
    "textAnswer": "Samotné sh:in projde. Po přidání sh:hasValue uzel neprojde, chybí ex:A.",
    "note": "Každá existující hodnota musí patřit do výčtu. Teprve hasValue vyžaduje výskyt konkrétního člena.",
    "criteria": [
      "prázdná množina u in",
      "povinné A u hasValue"
    ],
    "error": "výčet automaticky vyžaduje přítomnost hodnoty",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      226
    ],
    "slides": [
      "25–26"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/"
    ]
  },
  {
    "id": "ai-p11-19",
    "origin": "ai",
    "lecture": 11,
    "block": "P11",
    "lectureName": "Quality Assurance",
    "topic": "Vnořený tvar",
    "text": "Adresa je instancí ex:Address, ale chybí jí povinné PSČ dle ex:AddressShape. Projde hodnota přes sh:class ex:Address? A přes sh:node ex:AddressShape?",
    "textAnswer": "Kontrolou třídy projde. Vnořenému tvaru nevyhoví, protože vyžaduje PSČ.",
    "note": "sh:class ověřuje členství ve třídě. sh:node vyžaduje shodu hodnotového uzlu s odkazovaným tvarem, i když tento uzel nebyl přímo vybrán cílem.",
    "criteria": [
      "členství vyhoví",
      "vnořený tvar selže",
      "důvod v povinném PSČ"
    ],
    "error": "typ automaticky zaručuje shodu s tvarem",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      225,
      222
    ],
    "slides": [
      "23–24",
      "17–18"
    ],
    "dates": [],
    "sources": [],
    "refs": [
      "https://www.w3.org/TR/shacl/"
    ]
  },
  {
    "id": "ai-dbpedia-01",
    "origin": "ai",
    "lecture": 13,
    "block": "DBpedia",
    "lectureName": "KGs in Action · DBpedia",
    "topic": "DBpedia",
    "text": "Jaký je vztah Wikipedie, DBpedie a ontologie DBpedie?",
    "textAnswer": "DBpedia získává z Wikipedie strukturovaná data do znalostního grafu. Ontologie poskytuje společné třídy a vlastnosti.",
    "note": "Článek je dokument, kdežto extrahované výroky lze kombinovat napříč články a dotazovat pomocí SPARQL.",
    "criteria": [
      "extrakce do grafu",
      "úloha ontologie"
    ],
    "error": "DBpedia je kopie HTML stránek",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      239,
      241,
      251
    ],
    "slides": [
      "4",
      "6",
      "16"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-dbpedia-02",
    "origin": "ai",
    "lecture": 13,
    "block": "DBpedia",
    "lectureName": "KGs in Action · DBpedia",
    "topic": "Extrakce infoboxů",
    "text": "Porovnejte mapovanou a generickou extrakci z infoboxu DBpedie. Kde lze sjednotit jednotky?",
    "textAnswer": "Mapovaná extrakce převádí pole na vlastnosti ontologie a může převádět jednotky. Generická zachytí i nenamapovaná pole.",
    "note": "Na s. 246 se plocha převádí podle jednotky v mapování. Samotné převzetí názvu pole význam mezi jazyky nesjednotí.",
    "criteria": [
      "vazba na ontologii",
      "nenamapovaná pole",
      "normalizace"
    ],
    "error": "generická extrakce vyžaduje úplné mapování",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      245,
      246,
      247,
      248
    ],
    "slides": [
      "10",
      "11",
      "12",
      "13"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-dbpedia-03",
    "origin": "ai",
    "lecture": 13,
    "block": "DBpedia",
    "lectureName": "KGs in Action · DBpedia",
    "topic": "Text a struktura DBpedie",
    "text": "Který výstup DBpedie využijete pro anotaci odstavců článku a proč nestačí infobox?",
    "textAnswer": "Textovou extrakci, která zachovává strukturu textu a odkazy. Infobox obsahuje jen vybraná pole.",
    "note": "Informace o zmínkách je vázána na textový kontext. Kombinace s údaji z Wikidat poskytne další fakta, ne pozici v článku.",
    "criteria": [
      "textová extrakce",
      "omezení infoboxu"
    ],
    "error": "infobox obsahuje všechny věty článku",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      249,
      250
    ],
    "slides": [
      "14",
      "15"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-dbpedia-04",
    "origin": "ai",
    "lecture": 13,
    "block": "DBpedia",
    "lectureName": "KGs in Action · DBpedia",
    "topic": "Databus",
    "text": "Je DBpedia Databus úložiště všech datových souborů? Jak pomáhá s opakováním experimentu?",
    "textAnswer": "Je to registr metadat s odkazy na soubory. Pomůže určit použité verze a sestavit kolekci.",
    "note": "Soubory mohou být u různých vydavatelů. Evidence verze a původu umožní určit použitý vstup, nezaručí jeho trvalou dostupnost.",
    "criteria": [
      "registr s odkazy",
      "verze či kolekce"
    ],
    "error": "všechna data musí být v registru fyzicky",
    "example": "",
    "syntax": "Příklad",
    "points": 2,
    "pages": [
      266,
      267,
      268
    ],
    "slides": [
      "31",
      "32",
      "33"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  },
  {
    "id": "ai-dbpedia-05",
    "origin": "ai",
    "lecture": 13,
    "block": "DBpedia",
    "lectureName": "KGs in Action · DBpedia",
    "topic": "Výběr datového souboru",
    "text": "Které artefakty DBpedie použijete pro názvy entit, přiřazení tříd a propojení identických entit?",
    "textAnswer": "Labels pro názvy, Instance Types pro třídy a SameAs links pro identitu.",
    "note": "Každý soubor poskytuje jiný druh tvrzení. Shodný textový popisek sám nespojuje identity.",
    "criteria": [
      "názvy",
      "typy",
      "identita"
    ],
    "error": "typy jsou uloženy jako popisky",
    "example": "",
    "syntax": "Příklad",
    "points": 3,
    "pages": [
      272,
      274,
      275
    ],
    "slides": [
      "37",
      "39",
      "40"
    ],
    "dates": [],
    "sources": [],
    "refs": []
  }
];
