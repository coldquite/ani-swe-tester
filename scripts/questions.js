const lectures = ["", "Úvod", "RDF", "RDFS", "OWL", "SPARQL Query", "SPARQL Update a federace", "Linked Data", "Publikování dat", "Webové anotace", "Slovníky a Data Cube", "SHACL"];
const questions = [
  {
    "id": "triple",
    "text": "Co je trojice v RDF? Uveďte příklad.",
    "textAnswer": "Trojice (subjekt, predikát, objekt) vyjadřuje tvrzení o zdroji. Například ex:Eva ex:knows ex:Jan .",
    "note": "Subjekt určuje, o kom něco říkáme. Predikát je IRI vztahu nebo vlastnosti. Objektem může být IRI, anonymní uzel nebo literál.",
    "example": "ex:Eva ex:knows ex:Jan .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n",
    "topic": "RDF",
    "lecture": 2,
    "pages": [
      26,
      27
    ],
    "points": 2,
    "dates": [
      "2025-01-14"
    ],
    "sources": [
      {
        "source": 19,
        "page": 1,
        "item": 1,
        "original": "What is a triple? Provide an example of a triple.",
        "points": null,
        "date": "2025-01-14",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2025-01-14"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "literal",
    "text": "Může být literál subjektem RDF trojice? Zdůvodněte.",
    "textAnswer": "Ne. V RDF 1.1 může být subjektem pouze IRI nebo anonymní uzel. Literál smí být jen objektem.",
    "note": "Chceme-li mluvit o člověku jménem Eva, zvolíme pro něj uzel a jméno uložíme jako hodnotu. Ani řetězec vypadající jako URL není IRI.",
    "example": "ex:person7 ex:name \"Eva\" .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n",
    "topic": "RDF",
    "lecture": 2,
    "pages": [
      27,
      30,
      31
    ],
    "points": 2,
    "dates": [
      "2025-01-14",
      "2026-01-20"
    ],
    "sources": [
      {
        "source": 19,
        "page": 1,
        "item": 2,
        "original": "Can literal be a subject in an RDF triple? If so, provide an example.",
        "points": null,
        "date": "2025-01-14",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2025-01-14"
      },
      {
        "source": 20,
        "page": 1,
        "item": 2,
        "original": "Může být literál subjektem? Jestli ano, vysvětlit proč.",
        "points": null,
        "date": "2026-01-20",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-20"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "iri",
    "text": "Lze IRI v RDF opatřit datovým typem?",
    "textAnswer": "Ne. Datový typ patří literálu. Samotné IRI může datový typ označovat.",
    "note": "Odlište IRI zdroje, typ zdroje vyjádřený pomocí rdf:type a IRI datového typu za ^^. V příkladu má typ integer hodnota věku.",
    "example": "ex:Eva ex:age \"23\"^^xsd:integer .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .\n",
    "topic": "RDF",
    "lecture": 2,
    "pages": [
      29,
      31,
      40
    ],
    "points": 2,
    "dates": [
      "2026-01-13"
    ],
    "sources": [
      {
        "source": 22,
        "page": 1,
        "item": 6,
        "original": "Může mít IRI v RDF specifikovaný datový typ? (2 b.)",
        "points": 2,
        "date": "2026-01-13",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-13"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "blank",
    "text": "Co je blank node a k čemu slouží?",
    "textAnswer": "Je to anonymní uzel bez IRI. Hodí se třeba pro složenou adresu, kterou nepotřebujeme globálně pojmenovat.",
    "note": "Značka _:a propojuje výskyty téhož uzlu v jednom zápisu. Stejná značka v nezávislém dokumentu nezaručuje stejný uzel.",
    "example": "ex:Eva ex:address [ ex:city \"Praha\" ; ex:zip \"16000\" ] .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n",
    "topic": "RDF",
    "lecture": 2,
    "pages": [
      30,
      36
    ],
    "points": 2,
    "dates": [
      "2016-01-20",
      "2019-01-06",
      "2019-06-05"
    ],
    "sources": [
      {
        "source": 4,
        "page": 1,
        "item": 5,
        "original": "Co je to blank node ? [5b]",
        "points": 5,
        "date": "2016-01-20",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2016-01-20"
      },
      {
        "source": 14,
        "page": 1,
        "item": 6,
        "original": "Co je to blank node ? [5b]",
        "points": 5,
        "date": "2019-06-05",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2019-06-05"
      },
      {
        "source": 15,
        "page": 1,
        "item": 7,
        "original": "Co je to blank node?",
        "points": null,
        "date": "2019-01-06",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2019-01-06"
      },
      {
        "source": 21,
        "page": 3,
        "item": 8,
        "original": "Co je to blank node?",
        "date": null,
        "section": "sbírka",
        "reportedPoints": null
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "duplicate",
    "text": "Co se stane, když do téhož RDF grafu znovu vložíme stejnou trojici?",
    "textAnswer": "Graf se nezmění. Je to množina trojic, takže stejný prvek v něm není dvakrát.",
    "note": "Stejná trojice může být členem dvou různých grafů. Pozor také na nové anonymní uzly při dalším importu a na opakované řádky výsledku SELECT.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "RDF",
    "lecture": 2,
    "pages": [
      27
    ],
    "points": 2,
    "dates": [
      "2026-01-20"
    ],
    "sources": [
      {
        "source": 20,
        "page": 1,
        "item": 3,
        "original": "Co se stane, když do triplestore uložíme triple, který se tam již nachází.",
        "points": null,
        "date": "2026-01-20",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-20"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "objects",
    "text": "Může mít stejná dvojice subjektu a predikátu více různých objektů? Uveďte příklad.",
    "textAnswer": "Ano. Každý odlišný objekt dává jinou trojici. Eva může znát Jana i Ivu.",
    "note": "Samotné RDF neukládá omezení počtu hodnot. Čárka v Turtle zde rozvine zápis na dvě trojice se společným subjektem i predikátem.",
    "example": "ex:Eva ex:knows ex:Jan, ex:Iva .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n",
    "topic": "RDF",
    "lecture": 2,
    "pages": [
      27,
      135
    ],
    "points": 2,
    "dates": [
      "2022-01-06"
    ],
    "sources": [
      {
        "source": 17,
        "page": 1,
        "item": 12,
        "original": "Můžu mít různé objekty pro stejný subjekt a predikát? Vysvětlete na příkladu",
        "points": null,
        "date": "2022-01-06",
        "section": "rekonstrukce A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2022-01-06"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "subjects",
    "text": "Mohou se dvě trojice lišit jen subjektem?",
    "textAnswer": "Ano. Dva lidé mohou mít například stejné jméno.",
    "note": "Odlišná IRI subjektů stačí k odlišení trojic. Shodné jméno samo o sobě nedokazuje totožnost osob.",
    "example": "ex:a ex:name \"Eva\" .\nex:b ex:name \"Eva\" .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n",
    "topic": "RDF",
    "lecture": 2,
    "pages": [
      27,
      34
    ],
    "points": 2,
    "dates": [
      "2024-01-09"
    ],
    "sources": [
      {
        "source": 18,
        "page": 1,
        "item": 7,
        "original": "může graf obsahovat dva různé triplety, který budou mít rozdílný subject, ale stejný predicate a object?",
        "points": null,
        "date": "2024-01-09",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2024-01-09"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "language",
    "text": "Jak uvedete jazyk řetězcového literálu? Uveďte příklad.",
    "textAnswer": "Za řetězec připojím @ a jazykovou značku BCP 47, například \"Praha\"@cs.",
    "note": "Jazyk se váže na konkrétní literál. V RDF 1.1 má takový literál datový typ rdf:langString, který už do zápisu s @ nepřidáváme pomocí ^^.",
    "example": "ex:city rdfs:label \"Praha\"@cs .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n",
    "topic": "Literály",
    "lecture": 2,
    "pages": [
      31,
      84,
      133
    ],
    "points": 2,
    "dates": [
      "2025-01-14"
    ],
    "sources": [
      {
        "source": 19,
        "page": 1,
        "item": 4,
        "original": "Can we specify the language of a string literal? If so, provide an example.",
        "points": null,
        "date": "2025-01-14",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2025-01-14"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "multi",
    "text": "Jak zapíšete tutéž hodnotu v několika jazycích?",
    "textAnswer": "Pro každý překlad použiji samostatný literál s vlastní jazykovou značkou a zopakuji vlastnost.",
    "note": "Jednomu literálu nelze přidělit dva jazyky. Při dotazování lze ze všech popisků vybrat příslušný jazyk pomocí LANG nebo LANGMATCHES.",
    "example": "ex:city rdfs:label \"Praha\"@cs, \"Prague\"@en .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n",
    "topic": "Literály",
    "lecture": 8,
    "pages": [
      133,
      169
    ],
    "points": 2,
    "dates": [
      "2024-01-09"
    ],
    "sources": [
      {
        "source": 18,
        "page": 1,
        "item": 4,
        "original": "jak lze zapsat hodnotu literálu ve více jazycích",
        "points": null,
        "date": "2024-01-09",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2024-01-09"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "syntaxes",
    "text": "Vyjmenujte čtyři serializace RDF.",
    "textAnswer": "Turtle, N-Triples, RDF/XML a JSON-LD.",
    "note": "Všechny mohou zapsat stejný RDF graf. N-Triples zapisuje trojici na řádek, Turtle nabízí zkratky, další dva formáty vycházejí z XML a JSON.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "Serializace",
    "lecture": 2,
    "pages": [
      26,
      33,
      40
    ],
    "points": 2,
    "dates": [
      "2022-01-06"
    ],
    "sources": [
      {
        "source": 17,
        "page": 1,
        "item": 10,
        "original": "4 typy serializace rdf",
        "points": null,
        "date": "2022-01-06",
        "section": "rekonstrukce A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2022-01-06"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "base",
    "text": "K čemu slouží @base v Turtle?",
    "textAnswer": "Nastavuje základní IRI pro vyhodnocování následujících relativních odkazů.",
    "note": "Odkaz <eva> se zde vyhodnotí jako https://example.org/lide/eva. Počáteční lomítko by vedlo od kořene serveru. @prefix naopak přiřazuje jméno jmennému prostoru.",
    "example": "@base <https://example.org/lide/> .\n<eva> <https://example.org/name> \"Eva\" .",
    "syntax": "Turtle",
    "prefixes": "",
    "topic": "Serializace",
    "lecture": 2,
    "pages": [
      38
    ],
    "points": 2,
    "dates": [
      "2015-01-27",
      "2016-01-20"
    ],
    "sources": [
      {
        "source": 1,
        "page": 1,
        "item": 5,
        "original": "co znamena v turtle syntaxi @base [5b]",
        "points": 5,
        "date": "2015-01-27",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-27"
      },
      {
        "source": 4,
        "page": 1,
        "item": 8,
        "original": "Co znamena @base v Turtle [5b]",
        "points": 5,
        "date": "2016-01-20",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2016-01-20"
      },
      {
        "source": 21,
        "page": 7,
        "item": 28,
        "original": "Co znamená v turtle syntaxi @base [5b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 5
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "json",
    "text": "Co je JSON-LD?",
    "textAnswer": "Formát pro zápis propojených dat v JSON. Kontext mapuje krátké názvy na IRI, @id identifikuje uzel.",
    "note": "Dokument lze přenášet samostatně nebo vložit do HTML. V příkladu je name predikát s plným IRI a Eva je literál.",
    "example": "{\"@context\":{\"name\":\"https://schema.org/name\"},\"@id\":\"https://example.org/e\",\"name\":\"Eva\"}",
    "syntax": "JSON-LD",
    "prefixes": "",
    "topic": "Serializace",
    "lecture": 2,
    "pages": [
      39,
      40
    ],
    "points": 2,
    "dates": [
      "2017-01-11",
      "2018-01-12"
    ],
    "sources": [
      {
        "source": 9,
        "page": 1,
        "item": 3,
        "original": "Co je JSON-LD? [15b]",
        "points": 15,
        "date": "2017-01-11",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2017-01-11"
      },
      {
        "source": 11,
        "page": 1,
        "item": 3,
        "original": "Co je JSON-LD? [15b]",
        "points": 15,
        "date": "2018-01-12",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2018-01-12"
      },
      {
        "source": 21,
        "page": 4,
        "item": 17,
        "original": "Co je JSON-LD? [15b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 15
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "named",
    "text": "Jaký je rozdíl mezi pojmenovaným a výchozím grafem v RDF datasetu?",
    "textAnswer": "Dataset má jeden výchozí graf bez jména a nula či více dvojic jméno–graf. Jménem může být v RDF 1.1 IRI nebo anonymní uzel.",
    "note": "Ve SPARQL volí GRAPH <iri> konkrétní pojmenovaný graf. Prostý vzor se vyhodnocuje nad výchozím grafem, který nemusí být sjednocením ostatních.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "Pojmenované grafy",
    "lecture": 2,
    "pages": [
      34,
      94,
      106
    ],
    "points": 2,
    "dates": [
      "2025-01-14",
      "2026-01-20"
    ],
    "sources": [
      {
        "source": 19,
        "page": 1,
        "item": 5,
        "original": "What is a named graph in RDF? How does it differ from a default graph?",
        "points": null,
        "date": "2025-01-14",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2025-01-14"
      },
      {
        "source": 20,
        "page": 1,
        "item": 6,
        "original": "Jaké jsou rozdíly mezi jmenným grafem (named graph) a nepojmenovaným grafem, co má jmenný graf navíc.",
        "points": null,
        "date": "2026-01-20",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-20"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "uses",
    "text": "Uveďte tři způsoby využití pojmenovaných grafů.",
    "textAnswer": "Lze oddělit data podle zdroje, evidovat práva k celé skupině trojic a dotazovat se jen nad vybranou částí datasetu.",
    "note": "Například importy dvou škol dostanou samostatná IRI grafů. K nim lze připojit vydavatele a licenci. Při dotazu lze omezit zdroj pomocí GRAPH.",
    "example": "SELECT ?s WHERE { GRAPH <https://example.org/skola1> { ?s ?p ?o } }",
    "syntax": "SPARQL",
    "prefixes": "",
    "topic": "Pojmenované grafy",
    "lecture": 2,
    "pages": [
      34,
      134,
      106
    ],
    "points": 2,
    "dates": [
      "2016-01-18",
      "2017-01-16",
      "2018-01-15",
      "2026-01-13"
    ],
    "sources": [
      {
        "source": 6,
        "page": 1,
        "item": 7,
        "original": "Alespoň tři způsoby použití pojmenovaných grafů [5b]",
        "points": 5,
        "date": "2016-01-18",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2016-01-18"
      },
      {
        "source": 8,
        "page": 1,
        "item": 3,
        "original": "Alespoň tři způsoby použití pojmenovaných grafů (15b)",
        "points": 15,
        "date": "2017-01-16",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2017-01-16"
      },
      {
        "source": 10,
        "page": 1,
        "item": 4,
        "original": "3 způsoby použití named graph",
        "points": null,
        "date": "2018-01-15",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2018-01-15"
      },
      {
        "source": 21,
        "page": 10,
        "item": 40,
        "original": "Alespoň tři způsoby použití pojmenovaných grafů [5b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 5
      },
      {
        "source": 22,
        "page": 1,
        "item": 5,
        "original": "Jaké je využití pojmenovaných grafů? (2 b.)",
        "points": 2,
        "date": "2026-01-13",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-13"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "format",
    "text": "Popište formát, který umožňuje uvést jméno grafu u trojice.",
    "textAnswer": "V N-Quads lze za objekt před tečku přidat čtvrtý člen, jméno grafu.",
    "note": "Vynecháme-li jméno, patří trojice do výchozího grafu. Poslední IRI v ukázce označuje graf, nikoli další objekt.",
    "example": "<https://ex.org/a> <https://ex.org/name> \"Eva\" <https://ex.org/g> .",
    "syntax": "N-Quads",
    "prefixes": "",
    "topic": "Pojmenované grafy",
    "lecture": 2,
    "pages": [
      34
    ],
    "points": 2,
    "dates": [
      "2026-01-13"
    ],
    "sources": [
      {
        "source": 22,
        "page": 1,
        "item": 1,
        "original": "Jaký formát umožňuje specifikovat pojmenovaný graf pro RDF triply? - popište (2 b.)",
        "points": 2,
        "date": "2026-01-13",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-13"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "formats",
    "text": "Vyjmenujte tři serializace podporující pojmenované grafy.",
    "textAnswer": "N-Quads, TriG a JSON-LD.",
    "note": "N-Quads přidává jméno k trojici, TriG sdružuje trojice do bloků. V JSON-LD lze použít objekt s @id a @graph. Samotný Turtle zapisuje jediný graf.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "Pojmenované grafy",
    "lecture": 2,
    "pages": [
      33,
      34,
      39,
      40
    ],
    "points": 2,
    "dates": [
      "2015-01-13",
      "2015-01-20"
    ],
    "sources": [
      {
        "source": 2,
        "page": 1,
        "item": 5,
        "original": "3 příklady RDF serializace s podporou grafu [5b]",
        "points": 5,
        "date": "2015-01-20",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-20"
      },
      {
        "source": 3,
        "page": 1,
        "item": 8,
        "original": "Vyjmenujte alespoň 3 RDF formáty serializace s podporoou grafů [5b]",
        "points": 5,
        "date": "2015-01-13",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-13"
      },
      {
        "source": 21,
        "page": 8,
        "item": 30,
        "original": "3 příklady RDF serializace s podporou grafu [5b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 5
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "reify",
    "text": "Co znamená reifikace v RDF?",
    "textAnswer": "Tvrzení popíšeme pomocí samostatného uzlu typu rdf:Statement s vlastnostmi rdf:subject, rdf:predicate a rdf:object.",
    "note": "K uzlu můžeme přidat původ tvrzení nebo čas. Samotný popis tvrzení ještě neznamená, že v grafu platí i popisovaná trojice.",
    "example": "_:s a rdf:Statement ; rdf:subject ex:Eva ;\n  rdf:predicate ex:knows ; rdf:object ex:Jan ;\n  ex:source ex:report .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .\n",
    "topic": "Reifikace",
    "lecture": 2,
    "pages": [
      42,
      43
    ],
    "points": 2,
    "dates": [
      "2015-01-13"
    ],
    "sources": [
      {
        "source": 3,
        "page": 1,
        "item": 3,
        "original": "Co znamena slovo reification [15b]",
        "points": 15,
        "date": "2015-01-13",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-13"
      },
      {
        "source": 21,
        "page": 8,
        "item": 32,
        "original": "Reification",
        "date": null,
        "section": "sbírka",
        "reportedPoints": null
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "star",
    "text": "Jaká je výhoda RDF-star? Ukažte ji na příkladu.",
    "textAnswer": "Trojici lze použít uvnitř další trojice a stručně k ní připojit metadata, například zdroj.",
    "note": "V syntaxi RDF-star z přednášky nahrazuje citovaná trojice několik výroků klasické reifikace. Citace sama původní tvrzení nepotvrzuje. Ukázka vyžaduje podporu této syntaxe.",
    "example": "<< ex:Eva ex:knows ex:Jan >> ex:source ex:report .",
    "syntax": "Turtle-star",
    "prefixes": "@prefix ex: <https://example.org/> .\n",
    "topic": "Reifikace",
    "lecture": 2,
    "pages": [
      42,
      43,
      44
    ],
    "points": 3,
    "dates": [
      "2022-01-11"
    ],
    "sources": [
      {
        "source": 16,
        "page": 1,
        "item": 1,
        "original": "Výhody RDF star. Ukažte na příkladu.",
        "points": null,
        "date": "2022-01-11",
        "section": "rekonstrukce A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2022-01-11"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "rdfs",
    "text": "K čemu slouží RDF Schema?",
    "textAnswer": "RDFS popisuje slovník pomocí tříd, vlastností, jejich hierarchií, definičních oborů a oborů hodnot.",
    "note": "Z členství ve třídě Student a vztahu podtřídy lze odvodit členství ve třídě Person. Jde o odvozování znalostí, nikoli kontrolu úplnosti záznamu.",
    "example": "ex:Student rdfs:subClassOf ex:Person .\nex:Eva a ex:Student .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n",
    "topic": "RDFS",
    "lecture": 3,
    "pages": [
      50,
      51,
      52,
      53
    ],
    "points": 2,
    "dates": [
      "2026-01-13"
    ],
    "sources": [
      {
        "source": 22,
        "page": 1,
        "item": 9,
        "original": "K čemu slouží RDF schema (RDFS) (2 b.)",
        "points": 2,
        "date": "2026-01-13",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-13"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "schema",
    "text": "Jaký je rozdíl mezi RDF a RDFS?",
    "textAnswer": "RDF je grafový datový model tvořený trojicemi. RDFS poskytuje slovník k popisu tříd a vlastností a pravidla pro odvozování.",
    "note": "Tvrzení o Evě i deklaraci hierarchie zapíšeme jako RDF. Teprve s významem rdfs:subClassOf odvodíme, že Eva je osoba.",
    "example": "ex:Eva a ex:Student .\nex:Student rdfs:subClassOf ex:Person .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n",
    "topic": "RDFS",
    "lecture": 3,
    "pages": [
      50,
      51
    ],
    "points": 2,
    "dates": [
      "2022-01-06"
    ],
    "sources": [
      {
        "source": 17,
        "page": 1,
        "item": 1,
        "original": "Popište rozdíl mezi RDF a RDFS",
        "points": null,
        "date": "2022-01-06",
        "section": "rekonstrukce A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2022-01-06"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "range",
    "text": "Co vyjadřuje rdfs:range?",
    "textAnswer": "Udává třídu, do níž patří hodnoty dané vlastnosti. Z p rdfs:range C a x p y plyne y rdf:type C.",
    "note": "Range se týká objektu, domain subjektu. Chybějící explicitní typ objektu není sám o sobě chyba. Při více deklarovaných oborech hodnot platí všechny.",
    "example": "ex:livesIn rdfs:range ex:City .\nex:Eva ex:livesIn ex:Praha .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n",
    "topic": "RDFS",
    "lecture": 3,
    "pages": [
      52,
      53
    ],
    "points": 2,
    "dates": [
      "2026-01-13"
    ],
    "sources": [
      {
        "source": 22,
        "page": 1,
        "item": 8,
        "original": "Co definuje rdfs:range? (2 b.)",
        "points": 2,
        "date": "2026-01-13",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-13"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "properties",
    "text": "Kdy použijete owl:ObjectProperty a kdy owl:DatatypeProperty? Uveďte příklady.",
    "textAnswer": "Objektová vlastnost propojuje dvě individua, datová spojuje individuum s literálem. Například zná člověka a má věk 23.",
    "note": "Rozhoduje způsob modelování hodnoty. Město jako zdroj s vlastním IRI je vhodné pro objektovou vlastnost, jeho textový název pro datovou.",
    "example": "ex:knows a owl:ObjectProperty .\nex:age a owl:DatatypeProperty .\nex:Eva ex:knows ex:Jan ; ex:age 23 .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix owl: <http://www.w3.org/2002/07/owl#> .\n",
    "topic": "OWL",
    "lecture": 4,
    "pages": [
      62,
      63
    ],
    "points": 3,
    "dates": [
      "2025-01-14",
      "2026-01-20"
    ],
    "sources": [
      {
        "source": 19,
        "page": 1,
        "item": 3,
        "original": "When would you define owl:ObjectProperty and when owl:DatatypeProperty? Provide an example.",
        "points": null,
        "date": "2025-01-14",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2025-01-14"
      },
      {
        "source": 20,
        "page": 1,
        "item": 1,
        "original": "Rozdíl mezi owl:ObjectProperty a owl:DatatypeProperty a uvést příklady.",
        "points": null,
        "date": "2026-01-20",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-20"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "functional",
    "text": "Co znamená funkční vlastnost v OWL? Anna má přes ex:hasHusband hodnoty ex:Jim a ex:Jack. Co plyne z funkčnosti?",
    "textAnswer": "Každý subjekt má nejvýše jednu různou hodnotu. U této objektové vlastnosti proto Jim a Jack označují stejné individuum.",
    "note": "Funkčnost nevyžaduje existenci hodnoty. Různá IRI nemusí označovat různé osoby. Teprve tvrzení o jejich odlišnosti by vedlo k nekonzistenci.",
    "example": "ex:hasHusband a owl:ObjectProperty, owl:FunctionalProperty .\nex:Anna ex:hasHusband ex:Jim, ex:Jack .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix owl: <http://www.w3.org/2002/07/owl#> .\n",
    "topic": "OWL",
    "lecture": 4,
    "pages": [
      66,
      59
    ],
    "points": 3,
    "dates": [
      "2022-01-06",
      "2026-01-20"
    ],
    "sources": [
      {
        "source": 17,
        "page": 1,
        "item": 9,
        "original": "ex:hasHusband je označeno jako owl:functionalProperty . Vysvětlete, co to znamená. Byl tam k tomu příklad: ex:Anna ex:hasHusband ex:Jim ex:Anna ex:hasHusband ex:Jack",
        "points": null,
        "date": "2022-01-06",
        "section": "rekonstrukce A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2022-01-06"
      },
      {
        "source": 20,
        "page": 1,
        "item": 4,
        "original": "Co je funkční (functional) vlastnost, uvést na příkladu.",
        "points": null,
        "date": "2026-01-20",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-20"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "inverse",
    "text": "Vysvětlete owl:inverseOf na příkladu.",
    "textAnswer": "Jde o vztah dvou objektových vlastností s obráceným směrem. Pokud Eva má dítě Jana, Jan má rodiče Evu.",
    "note": "Pro inverzní p a q platí p(x,y) právě tehdy, když q(y,x). U symetrie by se v obou směrech používal stejný predikát.",
    "example": "ex:hasChild owl:inverseOf ex:hasParent .\nex:Eva ex:hasChild ex:Jan .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix owl: <http://www.w3.org/2002/07/owl#> .\n",
    "topic": "OWL",
    "lecture": 4,
    "pages": [
      65
    ],
    "points": 3,
    "dates": [
      "2022-01-11"
    ],
    "sources": [
      {
        "source": 16,
        "page": 1,
        "item": 6,
        "original": "Jaký význam má owl:inverseOf? Ukázat na příkladu.",
        "points": null,
        "date": "2022-01-11",
        "section": "rekonstrukce A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2022-01-11"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "same",
    "text": "Jak se liší owl:sameAs a owl:equivalentClass?",
    "textAnswer": "owl:sameAs vyjadřuje identitu individuí. owl:equivalentClass říká, že dvě třídy mají právě stejné instance.",
    "note": "Členství v ekvivalentních třídách lze odvozovat oběma směry. Shodný rozsah tříd nevyžaduje totožnost jejich názvů ani metadat.",
    "example": "ex:Praha owl:sameAs ex:Prague .\nex:Person owl:equivalentClass ex:Human .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix owl: <http://www.w3.org/2002/07/owl#> .\n",
    "topic": "OWL",
    "lecture": 4,
    "pages": [
      59,
      60
    ],
    "points": 2,
    "dates": [
      "2022-01-11"
    ],
    "sources": [
      {
        "source": 16,
        "page": 1,
        "item": 7,
        "original": "Je nějaký rozdíl mezi owl:sameAs a owl:equivalentClass? Pokud ano, popsat jaký.",
        "points": null,
        "date": "2022-01-11",
        "section": "rekonstrukce A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2022-01-11"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "owa",
    "text": "Vysvětlete na příkladu předpoklad otevřeného světa (OWA).",
    "textAnswer": "Z absence tvrzení nelze odvodit jeho nepravdivost. Nevíme-li nic o Eviných dětech, neplyne z toho, že je bezdětná.",
    "note": "Znalostní báze může být neúplná. Zamítnutí dotazu nad aktuálním grafem proto není důkazem logické negace. Tu je nutné doložit dalšími axiomy.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "OWL",
    "lecture": 4,
    "pages": [
      58,
      59
    ],
    "points": 3,
    "dates": [
      "2022-01-06"
    ],
    "sources": [
      {
        "source": 17,
        "page": 1,
        "item": 8,
        "original": "Popsat a na příkladu ukázat Open World Assumption - OWA.",
        "points": null,
        "date": "2022-01-06",
        "section": "rekonstrukce A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2022-01-06"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "forms",
    "text": "Jaké jsou čtyři základní formy dotazu SPARQL?",
    "textAnswer": "SELECT vrací vazby proměnných, ASK pravdivostní hodnotu, CONSTRUCT a DESCRIBE RDF graf.",
    "note": "U CONSTRUCT určí podobu grafu šablona. U DESCRIBE vybírá způsob popisu služba. Operace měnící data patří do SPARQL Update.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "SPARQL Query",
    "lecture": 5,
    "pages": [
      74,
      76,
      77
    ],
    "points": 2,
    "dates": [
      "2015-01-06"
    ],
    "sources": [
      {
        "source": 5,
        "page": 1,
        "item": 7,
        "original": "Vyjmenovat základní typy SPARQL dotazů [5b]",
        "points": 5,
        "date": "2015-01-06",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-06"
      },
      {
        "source": 21,
        "page": 6,
        "item": 24,
        "original": "Vyjmenovat základní typy SPARQL dotazů [5b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 5
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "ask",
    "text": "Co zjišťuje ASK a jaký výsledek vrací?",
    "textAnswer": "Vrací true, pokud existuje alespoň jedno řešení vzoru dotazu, jinak false.",
    "note": "Stačí jediná shoda. Výstup neobsahuje nalezené hodnoty ani jejich počet. Prázdný vzor ASK {} má jedno prázdné řešení.",
    "example": "ASK WHERE { ?s ?p ?o }",
    "syntax": "SPARQL",
    "prefixes": "",
    "topic": "SPARQL Query",
    "lecture": 5,
    "pages": [
      77
    ],
    "points": 2,
    "dates": [
      "2015-01-27",
      "2024-01-09"
    ],
    "sources": [
      {
        "source": 1,
        "page": 1,
        "item": 3,
        "original": "Popsat co dela ASK [15b]",
        "points": 15,
        "date": "2015-01-27",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-27"
      },
      {
        "source": 18,
        "page": 1,
        "item": 3,
        "original": "co je výsledkem ASK query",
        "points": null,
        "date": "2024-01-09",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2024-01-09"
      },
      {
        "source": 21,
        "page": 7,
        "item": 27,
        "original": "Popsat co dela ASK [15b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 15
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "describe",
    "text": "Co vrací SPARQL DESCRIBE a kdo určuje obsah výsledku?",
    "textAnswer": "Vrací jeden RDF graf popisující vybrané zdroje. Přesný obsah určuje implementace služby.",
    "note": "Zdroje lze vybrat přímo pomocí IRI nebo proměnnými vázanými ve WHERE. Standard nepředepisuje, že musí být zahrnuty všechny příchozí hrany.",
    "example": "DESCRIBE <https://example.org/eva>",
    "syntax": "SPARQL",
    "prefixes": "",
    "topic": "SPARQL Query",
    "lecture": 5,
    "pages": [
      77
    ],
    "points": 2,
    "dates": [
      "2015-01-13",
      "2015-01-20",
      "2016-01-18",
      "2022-01-11",
      "2026-01-20"
    ],
    "sources": [
      {
        "source": 2,
        "page": 1,
        "item": 2,
        "original": "Co to je SPARQL DESCRIBE a jaký má výstup [15b]",
        "points": 15,
        "date": "2015-01-20",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-20"
      },
      {
        "source": 3,
        "page": 1,
        "item": 2,
        "original": "Co to je SPARQL DESCRIBE a jaký má výstup [15b]",
        "points": 15,
        "date": "2015-01-13",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-13"
      },
      {
        "source": 6,
        "page": 1,
        "item": 3,
        "original": "SPARQL DESCRIBE + výstup [15b]",
        "points": 15,
        "date": "2016-01-18",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2016-01-18"
      },
      {
        "source": 16,
        "page": 1,
        "item": 10,
        "original": "Co je výstupem DESCRIBE <anyURI>?",
        "points": null,
        "date": "2022-01-11",
        "section": "rekonstrukce A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2022-01-11"
      },
      {
        "source": 20,
        "page": 1,
        "item": 5,
        "original": "Co dělá příkaz DESCRIBE.",
        "points": null,
        "date": "2026-01-20",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-20"
      },
      {
        "source": 21,
        "page": 6,
        "item": 25,
        "original": "SPARQL DESCRIBE + výstup [15b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 15
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "compare",
    "text": "Porovnejte ASK a DESCRIBE. Uveďte příklady.",
    "textAnswer": "ASK ověřuje existenci řešení a vrací boolean. DESCRIBE vrací RDF graf s popisem vybraných zdrojů.",
    "note": "První dotaz testuje, zda o Evě existuje nějaká odchozí hrana. Druhý žádá službu o popis Evy. Jde o dva samostatné dotazy.",
    "example": "ASK { <https://example.org/eva> ?p ?o }\n\nDESCRIBE <https://example.org/eva>",
    "syntax": "SPARQL",
    "prefixes": "",
    "topic": "SPARQL Query",
    "lecture": 5,
    "pages": [
      77
    ],
    "points": 3,
    "dates": [
      "2026-01-13",
      "2026-01-20"
    ],
    "sources": [
      {
        "source": 20,
        "page": 1,
        "item": 8,
        "original": "Popsat rozdíl mezi DESCRIBE a ASK, uvést na příkladech.",
        "points": null,
        "date": "2026-01-20",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-20"
      },
      {
        "source": 22,
        "page": 1,
        "item": 3,
        "original": "Jaký je rozdíl mezi SPARQL ASK a DESCRIBE? (3 b.)",
        "points": 3,
        "date": "2026-01-13",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-13"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "filter",
    "text": "K čemu slouží FILTER ve SPARQL?",
    "textAnswer": "Omezí řešení vzoru na ta, pro která se výraz vyhodnotí jako pravdivý.",
    "note": "Nepravda i chyba výrazu dané řešení vyřadí. Podmínka s nenavázanou proměnnou proto může zrušit účinek OPTIONAL.",
    "example": "SELECT ?x WHERE { ?x <https://example.org/age> ?a . FILTER(?a >= 18) }",
    "syntax": "SPARQL",
    "prefixes": "",
    "topic": "SPARQL Query",
    "lecture": 5,
    "pages": [
      78,
      79
    ],
    "points": 2,
    "dates": [
      "2018-01-15"
    ],
    "sources": [
      {
        "source": 10,
        "page": 1,
        "item": 6,
        "original": "Co to je FILTER",
        "points": null,
        "date": "2018-01-15",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2018-01-15"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "optional",
    "text": "Jak se liší povinný a volitelný vzor v dotazu SPARQL? Uveďte příklad.",
    "textAnswer": "Povinný vzor vyžaduje shodu. OPTIONAL rozšíří řešení při shodě, jinak zachová původní vazby.",
    "note": "Zde musí mít osoba jméno. Bez věku ve výsledku zůstane s nenavázanou proměnnou ?age. Více odpovídajících věků může vytvořit více řádků.",
    "example": "PREFIX ex: <https://example.org/>\nSELECT ?name ?age WHERE {\n  ?x ex:name ?name .\n  OPTIONAL { ?x ex:age ?age }\n}",
    "syntax": "SPARQL",
    "prefixes": "",
    "topic": "SPARQL Query",
    "lecture": 5,
    "pages": [
      79,
      90
    ],
    "points": 3,
    "dates": [
      "2026-01-13"
    ],
    "sources": [
      {
        "source": 22,
        "page": 1,
        "item": 7,
        "original": "Jaký je rozdíl mezi povinným a volitelným vzorem v SPARQL dotazu? - ukažte na příkladu (3 b.)",
        "points": 3,
        "date": "2026-01-13",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-13"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "expand",
    "text": "Rozepište všechny trojice ze zápisu [ :p \"m\" ] :q \"w\" .",
    "textAnswer": "Vzniknou dvě trojice se stejným anonymním subjektem, jedna s predikátem :p a druhá s :q.",
    "note": "Hranaté závorky vytvoří jediný uzel. Vnitřní dvojice mu přiřadí hodnotu m a vnější dvojice hodnotu w. Jméno _:b je lokální.",
    "example": "_:b :p \"m\" .\n_:b :q \"w\" .",
    "syntax": "Turtle",
    "prefixes": "@prefix : <https://example.org/> .\n",
    "topic": "Turtle",
    "lecture": 5,
    "pages": [
      85,
      30
    ],
    "points": 3,
    "dates": [
      "2024-01-09"
    ],
    "sources": [
      {
        "source": 18,
        "page": 1,
        "item": 1,
        "original": "vypište všechny trojice z následujícího grafu: [:p „m“] :q „w“ .",
        "points": null,
        "date": "2024-01-09",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2024-01-09"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "insert",
    "text": "Jaký je rozdíl mezi INSERT DATA a INSERT s WHERE?",
    "textAnswer": "INSERT DATA vkládá konkrétní data bez proměnných. INSERT s WHERE dosazuje řešení vzoru do šablony.",
    "note": "Šablona může použít proměnné a vytvořit nové trojice. Při nulovém počtu řešení se nic nevloží. V ukázce druhá operace převezme jméno z první.",
    "example": "PREFIX ex: <https://example.org/>\nINSERT DATA { ex:Eva ex:name \"Eva\" } ;\nINSERT { ?x ex:label ?n } WHERE { ?x ex:name ?n }",
    "syntax": "SPARQL Update",
    "prefixes": "",
    "topic": "SPARQL Update",
    "lecture": 6,
    "pages": [
      94,
      95,
      96
    ],
    "points": 2,
    "dates": [
      "2015-01-20",
      "2015-01-27"
    ],
    "sources": [
      {
        "source": 1,
        "page": 1,
        "item": 6,
        "original": "Jaký je rozdíl mezi INSERT a INSERT DATA[5b]",
        "points": 5,
        "date": "2015-01-27",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-27"
      },
      {
        "source": 2,
        "page": 1,
        "item": 6,
        "original": "Jaký je rozdíl mezi SPARQL INSERT DATA a SPARQL INSERT [5b] (fakt, takhle to bylo)",
        "points": 5,
        "date": "2015-01-20",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-20"
      },
      {
        "source": 21,
        "page": 8,
        "item": 29,
        "original": "Jaký je rozdíl mezi INSERT a INSERT DATA[5b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 5
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "clear",
    "text": "Co provede operace CLEAR ve SPARQL Update?",
    "textAnswer": "Odstraní všechny trojice z určeného grafu nebo skupiny grafů.",
    "note": "Cílem může být DEFAULT, GRAPH s konkrétním IRI, NAMED nebo ALL. U úložiště evidujícího prázdné grafy zůstane graf zachován.",
    "example": "CLEAR GRAPH <https://example.org/g>",
    "syntax": "SPARQL Update",
    "prefixes": "",
    "topic": "SPARQL Update",
    "lecture": 6,
    "pages": [
      97
    ],
    "points": 2,
    "dates": [
      "2019-01-18"
    ],
    "sources": [
      {
        "source": 12,
        "page": 1,
        "item": 2,
        "original": "Vysvětlete příkaz CLEAR u SPARQL [5b]",
        "points": 5,
        "date": "2019-01-18",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2019-01-18"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "drop",
    "text": "Porovnejte CLEAR a DROP ve SPARQL Update.",
    "textAnswer": "CLEAR vyprázdní graf, DROP odstraní pojmenovaný graf i s obsahem.",
    "note": "Rozdíl se projeví v úložišti, které eviduje prázdné grafy. Výchozí graf musí existovat i po DROP DEFAULT, proto zůstane prázdný.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "SPARQL Update",
    "lecture": 6,
    "pages": [
      97,
      98
    ],
    "points": 2,
    "dates": [
      "2019-01-06"
    ],
    "sources": [
      {
        "source": 15,
        "page": 1,
        "item": 8,
        "original": "Vysvětlete příkaz CLEAR a DROP u SPARQL",
        "points": null,
        "date": "2019-01-06",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2019-01-06"
      },
      {
        "source": 21,
        "page": 3,
        "item": 9,
        "original": "Vysvětlete příkaz CLEAR a DROP u SPARQL",
        "date": null,
        "section": "sbírka",
        "reportedPoints": null
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "load",
    "text": "Co dělá příkaz LOAD?",
    "textAnswer": "Načte RDF ze zdroje určeného IRI a přidá trojice do cílového grafu. Bez INTO GRAPH použije výchozí graf.",
    "note": "První IRI označuje čtený dokument, druhé cíl v úložišti. Načtení samo nevymaže dřívější obsah.",
    "example": "LOAD <https://example.org/data.ttl> INTO GRAPH <https://example.org/g>",
    "syntax": "SPARQL Update",
    "prefixes": "",
    "topic": "SPARQL Update",
    "lecture": 6,
    "pages": [
      96
    ],
    "points": 2,
    "dates": [
      "2019-06-05"
    ],
    "sources": [
      {
        "source": 14,
        "page": 1,
        "item": 2,
        "original": "Vysvětlete příkaz LOAD u SPARQL [5b]",
        "points": 5,
        "date": "2019-06-05",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2019-06-05"
      },
      {
        "source": 21,
        "page": 4,
        "item": 12,
        "original": "Vysvětlete příkaz LOAD u SPARQL [5b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 5
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "service",
    "text": "K čemu je klíčové slovo SERVICE ve SPARQL?",
    "textAnswer": "Určí endpoint, na kterém se má vyhodnotit vnořený grafový vzor.",
    "note": "Výsledné vazby se kombinují se zbytkem dotazu pomocí sdílených proměnných. GRAPH naproti tomu vybírá graf uvnitř datasetu.",
    "example": "SELECT ?s WHERE { SERVICE <https://example.org/sparql> { ?s ?p ?o } }",
    "syntax": "SPARQL",
    "prefixes": "",
    "topic": "Federace",
    "lecture": 6,
    "pages": [
      101,
      102
    ],
    "points": 2,
    "dates": [
      "2016-01-20",
      "2017-01-11",
      "2018-01-12",
      "2026-01-13"
    ],
    "sources": [
      {
        "source": 4,
        "page": 1,
        "item": 7,
        "original": "K cemu slouzi SPARQL SERVICE ? [5b]",
        "points": 5,
        "date": "2016-01-20",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2016-01-20"
      },
      {
        "source": 9,
        "page": 1,
        "item": 7,
        "original": "K čemu slouží SPARQL SERVICE? [5b]",
        "points": 5,
        "date": "2017-01-11",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2017-01-11"
      },
      {
        "source": 11,
        "page": 1,
        "item": 7,
        "original": "K čemu slouží SPARQL SERVICE? [5b]",
        "points": 5,
        "date": "2018-01-12",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2018-01-12"
      },
      {
        "source": 21,
        "page": 5,
        "item": 20,
        "original": "K čemu slouží SPARQL SERVICE? [5b]j",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 5
      },
      {
        "source": 22,
        "page": 1,
        "item": 4,
        "original": "K čemu slouží v SPARQL keyword SERVICE? (2 b.)",
        "points": 2,
        "date": "2026-01-13",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-13"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "federation",
    "text": "Jaký je účel federovaného dotazu SPARQL?",
    "textAnswer": "V jediném dotazu lze kombinovat data z více zdrojů bez jejich předchozího sloučení do jednoho úložiště.",
    "note": "Například jeden endpoint vrátí IRI měst a druhý doplní jejich počet obyvatel. Vazby se spojí přes sdílenou proměnnou pro město. Vzdálená část se označí SERVICE.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "Federace",
    "lecture": 6,
    "pages": [
      100,
      101
    ],
    "points": 2,
    "dates": [
      "2022-01-11",
      "2025-01-14"
    ],
    "sources": [
      {
        "source": 16,
        "page": 1,
        "item": 11,
        "original": "Federated SPARQL query.",
        "points": null,
        "date": "2022-01-11",
        "section": "rekonstrukce A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2022-01-11"
      },
      {
        "source": 19,
        "page": 1,
        "item": 6,
        "original": "what is a purpose of a federated SPARQL query?",
        "points": null,
        "date": "2025-01-14",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2025-01-14"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "principles",
    "text": "Vyjmenujte čtyři zásady Linked Data.",
    "textAnswer": "Pojmenovat věci pomocí URI. Používat HTTP URI. Při vyhledání URI poskytovat užitečné standardizované informace. Odkazovat na další URI.",
    "note": "Identifikátor dovoluje dvěma vydavatelům mluvit o stejné věci. HTTP umožní získat popis v RDF a odkazy vedou k dalším datům.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "Linked Data",
    "lecture": 7,
    "pages": [
      116,
      117,
      118
    ],
    "points": 3,
    "dates": [
      "2016-01-20",
      "2019-01-06",
      "2022-01-06"
    ],
    "sources": [
      {
        "source": 4,
        "page": 1,
        "item": 3,
        "original": "3 vlastnosti Linked Data [15b]",
        "points": 15,
        "date": "2016-01-20",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2016-01-20"
      },
      {
        "source": 15,
        "page": 1,
        "item": 6,
        "original": "Vyjmenovat vlastnosti Linked Data",
        "points": null,
        "date": "2019-01-06",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2019-01-06"
      },
      {
        "source": 17,
        "page": 1,
        "item": 7,
        "original": "Jaké jsou 4 vlastnosti linked data",
        "points": null,
        "date": "2022-01-06",
        "section": "rekonstrukce A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2022-01-06"
      },
      {
        "source": 21,
        "page": 3,
        "item": 7,
        "original": "Vyjmenovat vlastnosti Linked Data",
        "date": null,
        "section": "sbírka",
        "reportedPoints": null
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "fourth",
    "text": "Co požaduje čtvrtá zásada Linked Data?",
    "textAnswer": "Zahrnout odkazy na další URI, aby klient mohl objevovat související zdroje.",
    "note": "Například místo pouhého názvu státu uvedeme u města odkaz na zdroj popisující stát. Klient pak může získat i údaje jiného vydavatele.",
    "example": "ex:Praha ex:country <http://dbpedia.org/resource/Czech_Republic> .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n",
    "topic": "Linked Data",
    "lecture": 7,
    "pages": [
      118,
      119
    ],
    "points": 2,
    "dates": [
      "2022-01-11"
    ],
    "sources": [
      {
        "source": 16,
        "page": 1,
        "item": 2,
        "original": "Vysvětlete a popište 4. zásadu Linked data.",
        "points": null,
        "date": "2022-01-11",
        "section": "rekonstrukce A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2022-01-11"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "links",
    "text": "Uveďte tři druhy odkazů realizujících čtvrtou zásadu Linked Data.",
    "textAnswer": "Vztahové odkazy propojují související entity, identitní spojují dvě označení téže entity a slovníkové odkazují na pojmy slovníku.",
    "note": "První řádek spojuje město a stát, druhý dvě jména téhož města a třetí město s třídou z externího slovníku.",
    "example": "ex:Praha ex:country ex:CZ ;\n  owl:sameAs <http://dbpedia.org/resource/Prague> ;\n  a <https://schema.org/City> .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix owl: <http://www.w3.org/2002/07/owl#> .\n",
    "topic": "Linked Data",
    "lecture": 7,
    "pages": [
      118,
      119
    ],
    "points": 3,
    "dates": [
      "2024-01-09"
    ],
    "sources": [
      {
        "source": 18,
        "page": 1,
        "item": 2,
        "original": "napsat 3 varianty implementace linků 4. pricipu linked dat",
        "points": null,
        "date": "2024-01-09",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2024-01-09"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "web",
    "text": "Porovnejte web dokumentů a web propojených dat.",
    "textAnswer": "Na webu dokumentů navigujeme mezi stránkami přes hypertextové odkazy. Linked Data identifikují i jednotlivé věci a propojují je typovanými vztahy v RDF.",
    "note": "Odkaz z článku na jinou stránku sám často neříká, jak spolu témata souvisejí. Predikát jako místo narození dává vztahu strojově zpracovatelný význam.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "Linked Data",
    "lecture": 7,
    "pages": [
      114,
      115,
      116,
      122
    ],
    "points": 3,
    "dates": [
      "2017-01-11",
      "2018-01-12"
    ],
    "sources": [
      {
        "source": 9,
        "page": 1,
        "item": 1,
        "original": "Srovnat svět dokumentů a svět Linked Data [15b]",
        "points": 15,
        "date": "2017-01-11",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2017-01-11"
      },
      {
        "source": 11,
        "page": 1,
        "item": 1,
        "original": "Srovnat svět dokumentů a svět Linked Data [15b]",
        "points": 15,
        "date": "2018-01-12",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2018-01-12"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "star2",
    "text": "Co navíc oproti jedné hvězdě vyžaduje druhá hvězda otevřených dat?",
    "textAnswer": "Data musejí být navíc strukturovaná a strojově čitelná.",
    "note": "Pro první stupeň stačí dostupnost na webu s otevřenou licencí. Tabulka v Excelu může splnit druhý stupeň, obrázek tabulky nikoli.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "Otevřená data",
    "lecture": 7,
    "pages": [
      123
    ],
    "points": 2,
    "dates": [
      "2015-01-06",
      "2016-01-18"
    ],
    "sources": [
      {
        "source": 5,
        "page": 1,
        "item": 4,
        "original": "Co musí splňovat ** open data oproti * [5b]",
        "points": 5,
        "date": "2015-01-06",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-06"
      },
      {
        "source": 6,
        "page": 1,
        "item": 4,
        "original": "V čem je rozdíl u zásady 2* oproti 1* [5b]",
        "points": 5,
        "date": "2016-01-18",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2016-01-18"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "star3",
    "text": "Čím se liší třetí hvězda otevřených dat od druhé?",
    "textAnswer": "Třetí stupeň navíc vyžaduje neproprietární formát.",
    "note": "Strojově čitelnou tabulku zveřejníme například jako CSV. Nadále platí požadavek otevřené licence i strukturovaných dat.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "Otevřená data",
    "lecture": 7,
    "pages": [
      123
    ],
    "points": 2,
    "dates": [
      "2015-01-27"
    ],
    "sources": [
      {
        "source": 1,
        "page": 1,
        "item": 4,
        "original": "V čem je rozdíl u zásady 3* oproti 2* [5b]",
        "points": 5,
        "date": "2015-01-27",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-27"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "star5",
    "text": "Co přidává pátá hvězda oproti čtvrté?",
    "textAnswer": "Odkazy na jiná data, které dodávají kontext.",
    "note": "Čtvrtý stupeň zavádí identifikaci pomocí otevřených standardů W3C. Pro pátý můžeme u vlastní statistiky odkazovat na obce z externího registru.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "Otevřená data",
    "lecture": 7,
    "pages": [
      123
    ],
    "points": 2,
    "dates": [
      "2016-01-20"
    ],
    "sources": [
      {
        "source": 4,
        "page": 1,
        "item": 4,
        "original": "V čem je rozdíl u zásady 5* oproti 4* [5b]",
        "points": 5,
        "date": "2016-01-20",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2016-01-20"
      },
      {
        "source": 21,
        "page": 5,
        "item": 21,
        "original": "V čem je rozdíl u zásady 5* oproti 4* [5b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 5
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "html",
    "text": "Jak dá prohlížeč najevo, že preferuje HTML před RDF, a jak server formát potvrdí?",
    "textAnswer": "Klient pošle Accept: text/html. Server podporující vyjednávání vybere dostupnou reprezentaci a v odpovědi uvede Content-Type: text/html.",
    "note": "Accept popisuje preference příjemce. Content-Type popisuje skutečně přenášený obsah. Samotná preference nezaručuje dostupnost HTML.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "HTTP",
    "lecture": 7,
    "pages": [
      120,
      121
    ],
    "points": 2,
    "dates": [
      "2019-01-14"
    ],
    "sources": [
      {
        "source": 13,
        "page": 1,
        "item": 4,
        "original": "Jak technicky zajístíte, aby prohlížeč pod danou URL () dostal lidsky čitelnou html stránku a ne strojově čitelnou entitu [5b]",
        "points": 5,
        "date": "2019-01-14",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2019-01-14"
      },
      {
        "source": 21,
        "page": 4,
        "item": 16,
        "original": "Jak technicky zajístíte, aby prohlížeč pod danou URL dostal lidsky čitelnou html stránku a ne strojově čitelnou entitu [5b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 5
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "negotiation",
    "text": "Jak klient vyjedná serializaci přes HTTP? Ukažte požadavek i odpověď s hlavičkami.",
    "textAnswer": "Klient vypíše přijatelné typy v Accept, server označí vybranou reprezentaci pomocí Content-Type.",
    "note": "Při výběru podle Accept doporučuje Vary sdíleným cache rozlišit varianty. Zde server vrátí Turtle a ukončí tělo zavřením spojení.",
    "example": "GET /data HTTP/1.1\nHost: example.org\nAccept: text/turtle\n\nHTTP/1.1 200 OK\nContent-Type: text/turtle\nVary: Accept\nConnection: close\n\n<https://example.org/a> <https://example.org/name> \"Eva\" .",
    "syntax": "HTTP",
    "prefixes": "",
    "topic": "HTTP",
    "lecture": 7,
    "pages": [
      120,
      121,
      111
    ],
    "points": 3,
    "dates": [
      "2024-01-09"
    ],
    "sources": [
      {
        "source": 18,
        "page": 1,
        "item": 5,
        "original": "jakým způsobem si klient může s využitím HTTP protokolu určit v jakém formátu dostane serializovaná data od serveru, uveďte request a response s požadovanými hlavičkami",
        "points": null,
        "date": "2024-01-09",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2024-01-09"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "redirect",
    "text": "Proč může prohlížeč při požadavku na /resource/Prague skončit na /page/Prague?",
    "textAnswer": "První URI označuje město, druhé dokument o něm. Při strategii 303 server odkáže přes Location na HTML popis odpovídající preferenci klienta.",
    "note": "Klient odešle další GET na URI dokumentu. Jiný Accept může vést k RDF reprezentaci. Jde o modelový průběh, konkrétní nasazení může používat jiné adresy.",
    "example": "GET /resource/Prague HTTP/1.1\nHost: example.org\nAccept: text/html\n\nHTTP/1.1 303 See Other\nLocation: /page/Prague\nContent-Length: 0\n\nGET /page/Prague HTTP/1.1\nHost: example.org\nAccept: text/html\n\nHTTP/1.1 200 OK\nContent-Type: text/html; charset=utf-8\nConnection: close\n\n<!doctype html><title>Praha</title><p>Praha</p>",
    "syntax": "HTTP",
    "prefixes": "",
    "topic": "HTTP",
    "lecture": 7,
    "pages": [
      117,
      120,
      121
    ],
    "points": 3,
    "dates": [
      "2015-01-20"
    ],
    "sources": [
      {
        "source": 2,
        "page": 1,
        "item": 3,
        "original": "Proč dochází po připojení z browseru k přesměrování z …/resource/Prague na …/Page/Prague [15b]",
        "points": 15,
        "date": "2015-01-20",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-20"
      },
      {
        "source": 21,
        "page": 10,
        "item": 36,
        "original": "Proč dochází k přesměrování z http://dbpedia.org/resource/Prague na http://dbpedia.org/page/Prague. Jaký je mezi nimi rozdíl? (15 bodu)",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 15
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "pattern",
    "text": "Co je patterned IRI? Uveďte příklad.",
    "textAnswer": "IRI vytvořené podle předvídatelného vzoru, například https://example.org/people/42 pro osobu s číslem 42.",
    "note": "Stejná pravidla se použijí pro všechny osoby. Čitelný segment určí druh zdroje, stabilní klíč rozliší jednotlivé osoby. Klient by přesto měl sledovat publikované odkazy.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "Publikování",
    "lecture": 8,
    "pages": [
      128
    ],
    "points": 2,
    "dates": [
      "2017-01-16",
      "2019-06-05"
    ],
    "sources": [
      {
        "source": 8,
        "page": 1,
        "item": 1,
        "original": "Co to znamená Patterned IRI? (15b)",
        "points": 15,
        "date": "2017-01-16",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2017-01-16"
      },
      {
        "source": 14,
        "page": 1,
        "item": 1,
        "original": "Uveďte příklad patterned IRI [5b]",
        "points": 5,
        "date": "2019-06-05",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2019-06-05"
      },
      {
        "source": 21,
        "page": 4,
        "item": 11,
        "original": "Uveďte příklad patterned IRI [5b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 5
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "hierarchy",
    "text": "Uveďte příklad hierarchického URI a vysvětlete jeho stavbu.",
    "textAnswer": "https://example.org/books/42/chapters/3 označuje třetí kapitolu knihy 42.",
    "note": "Segmenty cesty zachycují vztah celku a části. Je to konvence vydavatele, z cesty samotné neplyne formální RDF tvrzení o vztahu.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "Publikování",
    "lecture": 8,
    "pages": [
      128
    ],
    "points": 2,
    "dates": [
      "2015-01-20",
      "2018-01-12",
      "2019-01-06"
    ],
    "sources": [
      {
        "source": 2,
        "page": 1,
        "item": 4,
        "original": "Příklad Hierachical URI () [5b]",
        "points": 5,
        "date": "2015-01-20",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-20"
      },
      {
        "source": 11,
        "page": 1,
        "item": 4,
        "original": "Pattern hierarchický IRI [5b]",
        "points": 5,
        "date": "2018-01-12",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2018-01-12"
      },
      {
        "source": 15,
        "page": 1,
        "item": 5,
        "original": "Příklad Hierarchical URI ()",
        "points": null,
        "date": "2019-01-06",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2019-01-06"
      },
      {
        "source": 21,
        "page": 3,
        "item": 6,
        "original": "Příklad Hierarchical URI",
        "date": null,
        "section": "sbírka",
        "reportedPoints": null
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "slug",
    "text": "Vysvětlete na příkladu URL slug.",
    "textAnswer": "Slug je čitelný segment adresy odvozený z názvu. Z „Heavy Metal“ můžeme vytvořit heavy-metal.",
    "note": "Běžně se sjednotí velikost písmen a mezery se nahradí pomlčkami. Dva názvy mohou dát stejný výsledek, proto někdy přidáme stabilní klíč.",
    "example": "https://example.org/genres/heavy-metal",
    "syntax": "URL",
    "prefixes": "",
    "topic": "Publikování",
    "lecture": 8,
    "pages": [
      129
    ],
    "points": 2,
    "dates": [
      "2015-01-13"
    ],
    "sources": [
      {
        "source": 3,
        "page": 1,
        "item": 4,
        "original": "Na příkladu vysvětlit URI () Slug [5b]",
        "points": 5,
        "date": "2015-01-13",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-13"
      },
      {
        "source": 21,
        "page": 9,
        "item": 33,
        "original": "URI Slug",
        "date": null,
        "section": "sbírka",
        "reportedPoints": null
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "link",
    "text": "Ukažte na příkladu vzor Link Not Label.",
    "textAnswer": "Pokud hodnota představuje samostatnou entitu, odkážu na ni přes IRI a popisek přidám k této entitě.",
    "note": "Místo textu „Praha“ v údaji o bydlišti odkazuje Eva na uzel města. K témuž uzlu lze připojit souřadnice nebo další jazykové varianty názvu.",
    "example": "ex:Eva ex:livesIn ex:Praha .\nex:Praha rdfs:label \"Praha\"@cs .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n",
    "topic": "Publikování",
    "lecture": 8,
    "pages": [
      132
    ],
    "points": 2,
    "dates": [
      "2017-01-11",
      "2018-01-12"
    ],
    "sources": [
      {
        "source": 9,
        "page": 1,
        "item": 5,
        "original": "Uvést na příkladu, co je Link Not Label [5b]",
        "points": 5,
        "date": "2017-01-11",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2017-01-11"
      },
      {
        "source": 11,
        "page": 1,
        "item": 5,
        "original": "Uvést na příkladu, co je Link Not Label [5b]",
        "points": 5,
        "date": "2018-01-12",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2018-01-12"
      },
      {
        "source": 21,
        "page": 5,
        "item": 19,
        "original": "Uvést na příkladu, co je Link Not Label [5b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 5
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "label",
    "text": "Co znamená vzor Label Everything? Uveďte příklad.",
    "textAnswer": "Každému zdroji přidáme lidsky čitelný název, typicky pomocí rdfs:label.",
    "note": "Uživatel pak vidí smysluplný název i u zdroje s číselným IRI. Popisky se hodí také pro třídy a vlastnosti. Identitu nadále určuje IRI.",
    "example": "ex:city42 rdfs:label \"Praha\"@cs, \"Prague\"@en .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n",
    "topic": "Publikování",
    "lecture": 8,
    "pages": [
      132,
      133
    ],
    "points": 2,
    "dates": [
      "2026-01-20"
    ],
    "sources": [
      {
        "source": 20,
        "page": 1,
        "item": 7,
        "original": "Co znamená „label for everything“, uvést příklad.",
        "points": null,
        "date": "2026-01-20",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-20"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "void",
    "text": "Co je dataset ve VoID a jak ho popíšete?",
    "textAnswer": "Soubor RDF trojic, které jeden poskytovatel publikuje, spravuje nebo agreguje. Popis se zapisuje jako instance void:Dataset.",
    "note": "Dataset lze opatřit názvem, popisem a přístupovým bodem. Nejde o totéž co jeden pojmenovaný graf. Vymezení kolekce souvisí i s jejím poskytovatelem.",
    "example": "ex:data a void:Dataset ; dcterms:title \"Města\"@cs ;\n  dcterms:description \"Seznam měst\"@cs .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix dcterms: <http://purl.org/dc/terms/> .\n@prefix void: <http://rdfs.org/ns/void#> .\n",
    "topic": "VoID",
    "lecture": 8,
    "pages": [
      137
    ],
    "points": 2,
    "dates": [
      "2015-01-27"
    ],
    "sources": [
      {
        "source": 1,
        "page": 1,
        "item": 2,
        "original": "Jak se definuje dataset podle voidu [15b]",
        "points": 15,
        "date": "2015-01-27",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-27"
      },
      {
        "source": 21,
        "page": 7,
        "item": 26,
        "original": "Jak se definuje dataset podle voidu [15b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 15
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "micro",
    "text": "Co jsou mikrodata v HTML a jaké mají výhody?",
    "textAnswer": "Microdata jsou atributy HTML pro zápis položek a jejich vlastností přímo v dokumentu. Stroje mohou číst strukturované údaje z viditelného obsahu.",
    "note": "itemscope zakládá položku, itemtype určuje typ a itemprop přiřazuje vlastnost. Lze využít různé slovníky a omezit duplikaci textu.",
    "example": "<div itemscope itemtype=\"https://schema.org/Person\">\n  <span itemprop=\"name\">Eva</span>\n</div>",
    "syntax": "HTML",
    "prefixes": "",
    "topic": "Microdata",
    "lecture": 9,
    "pages": [
      144,
      145,
      151
    ],
    "points": 2,
    "dates": [
      "2022-01-06"
    ],
    "sources": [
      {
        "source": 17,
        "page": 1,
        "item": 2,
        "original": "Co jsou to mikrodata a jejich výhody…",
        "points": null,
        "date": "2022-01-06",
        "section": "rekonstrukce A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2022-01-06"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "annotations",
    "text": "Vyjmenujte tři mechanismy pro anotování obsahu HTML probírané v kurzu.",
    "textAnswer": "RDFa, Microdata a mikroformáty.",
    "note": "RDFa přímo vyjadřuje RDF trojice, Microdata pracují s položkami a mikroformáty používají dohodnuté názvy tříd. Ne všechny jsou samy o sobě serializací RDF. Další možností vložení strukturovaných dat je JSON-LD.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "Webové anotace",
    "lecture": 9,
    "pages": [
      140,
      144,
      146,
      137
    ],
    "points": 2,
    "dates": [
      "2022-01-06"
    ],
    "sources": [
      {
        "source": 17,
        "page": 1,
        "item": 11,
        "original": "3 typy anotace rdf v html",
        "points": null,
        "date": "2022-01-06",
        "section": "rekonstrukce A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2022-01-06"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "invisible",
    "text": "Jak v RDFa zapsat literál, který nebude vidět v textu stránky?",
    "textAnswer": "Hodnotu uvedu v atributu content spolu s property, například na prvku meta.",
    "note": "Procesor RDFa přečte hodnotu z atributu, uživatel ji v těle stránky neuvidí. V běžném prvku lze současně zobrazit jiné znění.",
    "example": "<meta property=\"https://schema.org/name\" content=\"Eva\">",
    "syntax": "RDFa",
    "prefixes": "",
    "topic": "RDFa",
    "lecture": 9,
    "pages": [
      141,
      143
    ],
    "points": 2,
    "dates": [
      "2026-01-13"
    ],
    "sources": [
      {
        "source": 22,
        "page": 1,
        "item": 2,
        "original": "Jak v RDFa vytvořit literál, který bude v textu stránky neviditelný? (2 b.)",
        "points": 2,
        "date": "2026-01-13",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-13"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "dc",
    "text": "Uveďte tři vlastnosti ze slovníku DCMI Terms.",
    "textAnswer": "dcterms:title pro název, dcterms:description pro popis a dcterms:modified pro datum změny.",
    "note": "Prefix dcterms zde označuje http://purl.org/dc/terms/. Pozor na odlišný jmenný prostor původní patnáctice prvků Dublin Core.",
    "example": "ex:data dcterms:title \"Města\"@cs ;\n  dcterms:description \"Přehled obcí\"@cs ;\n  dcterms:modified \"2026-01-03\"^^xsd:date .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .\n@prefix dcterms: <http://purl.org/dc/terms/> .\n",
    "topic": "Dublin Core",
    "lecture": 10,
    "pages": [
      161,
      162,
      137
    ],
    "points": 2,
    "dates": [
      "2015-01-06"
    ],
    "sources": [
      {
        "source": 5,
        "page": 1,
        "item": 6,
        "original": "3 vlastnosti z dcterms [5b]",
        "points": 5,
        "date": "2015-01-06",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-06"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "labels",
    "text": "Jaké vlastnosti SKOS se používají pro názvy pojmů?",
    "textAnswer": "skos:prefLabel je preferovaný název, skos:altLabel alternativní název a skos:hiddenLabel skrytý vyhledávací tvar.",
    "note": "Pro jeden jazyk smí být nejvýše jeden preferovaný název. Stejný literál u stejného zdroje nemá současně zastávat dvě z těchto rolí.",
    "example": "ex:cz skos:prefLabel \"Česko\"@cs ;\n  skos:altLabel \"Česká republika\"@cs ;\n  skos:hiddenLabel \"Čekso\"@cs .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix skos: <http://www.w3.org/2004/02/skos/core#> .\n",
    "topic": "SKOS",
    "lecture": 10,
    "pages": [
      169
    ],
    "points": 2,
    "dates": [
      "2015-01-13",
      "2015-01-20"
    ],
    "sources": [
      {
        "source": 2,
        "page": 1,
        "item": 7,
        "original": "Popište způsoby pojmenovávání ve SKOS [5b]",
        "points": 5,
        "date": "2015-01-20",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-20"
      },
      {
        "source": 3,
        "page": 1,
        "item": 6,
        "original": "Jaky skos:? se pouziva pro oznaceni nazvu[5b]",
        "points": 5,
        "date": "2015-01-13",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-13"
      },
      {
        "source": 21,
        "page": 9,
        "item": 34,
        "original": "Jaky koncept ve SKOSu se pouziva pro oznaceni nazvu?",
        "date": null,
        "section": "sbírka",
        "reportedPoints": null
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "hidden",
    "text": "K čemu slouží skos:hiddenLabel?",
    "textAnswer": "Pro zápis tvaru využitelného při vyhledávání, který se nemá běžně zobrazovat jako název.",
    "note": "Typickým příkladem je překlep. Hodnota zůstává v RDF dostupná, skrytí je doporučení pro uživatelské rozhraní.",
    "example": "ex:animals skos:prefLabel \"animals\"@en ; skos:hiddenLabel \"aminals\"@en .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix skos: <http://www.w3.org/2004/02/skos/core#> .\n",
    "topic": "SKOS",
    "lecture": 10,
    "pages": [
      169
    ],
    "points": 2,
    "dates": [
      "2017-01-11",
      "2018-01-12",
      "2019-06-05"
    ],
    "sources": [
      {
        "source": 9,
        "page": 1,
        "item": 6,
        "original": "K čemu slouží skos:hiddenLabel? [5b]",
        "points": 5,
        "date": "2017-01-11",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2017-01-11"
      },
      {
        "source": 11,
        "page": 1,
        "item": 6,
        "original": "K čemu slouží skos:hiddenLabel? [5b]",
        "points": 5,
        "date": "2018-01-12",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2018-01-12"
      },
      {
        "source": 14,
        "page": 1,
        "item": 5,
        "original": "K čemu slouží skos:hiddenLabel? [5b]",
        "points": 5,
        "date": "2019-06-05",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2019-06-05"
      },
      {
        "source": 21,
        "page": 4,
        "item": 13,
        "original": "K čemu slouží skos:hiddenLabel? [5b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 5
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "alt",
    "text": "Do kterého slovníku patří altLabel a k čemu slouží?",
    "textAnswer": "skos:altLabel označuje alternativní název pojmu, například synonymum nebo zkratku.",
    "note": "Na rozdíl od preferovaného názvu může mít pojem v jednom jazyce více alternativ. Ty lze nabízet uživatelům při hledání.",
    "example": "ex:eu skos:prefLabel \"Evropská unie\"@cs ; skos:altLabel \"EU\"@cs .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix skos: <http://www.w3.org/2004/02/skos/core#> .\n",
    "topic": "SKOS",
    "lecture": 10,
    "pages": [
      169
    ],
    "points": 2,
    "dates": [
      "2019-01-06"
    ],
    "sources": [
      {
        "source": 15,
        "page": 1,
        "item": 3,
        "original": "K čemu a v čem se používá altLabel",
        "points": null,
        "date": "2019-01-06",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2019-01-06"
      },
      {
        "source": 21,
        "page": 2,
        "item": 3,
        "original": "K čemu a v čem se používá altLabel",
        "date": null,
        "section": "sbírka",
        "reportedPoints": null
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "cube",
    "text": "K čemu se používá slovník RDF Data Cube?",
    "textAnswer": "K zápisu a publikování vícerozměrných statistických dat v RDF včetně struktury a jednotlivých pozorování.",
    "note": "Například pro každý region a rok evidujeme počet obyvatel. Region a rok určují pozici v kostce, počet je měřená hodnota a jednotka může být atributem.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "RDF Data Cube",
    "lecture": 10,
    "pages": [
      173,
      174,
      175
    ],
    "points": 2,
    "dates": [
      "2026-01-20"
    ],
    "sources": [
      {
        "source": 20,
        "page": 1,
        "item": 9,
        "original": "K čemu můžeme použít RDF Data Cube.",
        "points": null,
        "date": "2026-01-20",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2026-01-20"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "components",
    "text": "Jaké jsou tři druhy komponentních vlastností v RDF Data Cube?",
    "textAnswer": "qb:DimensionProperty určuje souřadnici, qb:MeasureProperty měřenou veličinu a qb:AttributeProperty doplňující údaj.",
    "note": "Například rok a region jsou dimenze, očekávaná délka života je míra a jednotka měření je atribut. Použité komponenty popisuje qb:DataStructureDefinition.",
    "example": "",
    "syntax": "",
    "prefixes": "",
    "topic": "RDF Data Cube",
    "lecture": 10,
    "pages": [
      174,
      176,
      177,
      178
    ],
    "points": 2,
    "dates": [
      "2017-01-11",
      "2018-01-15"
    ],
    "sources": [
      {
        "source": 9,
        "page": 1,
        "item": 4,
        "original": "Napsat komponenty Datacube Vocabulary [5b]",
        "points": 5,
        "date": "2017-01-11",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2017-01-11"
      },
      {
        "source": 10,
        "page": 1,
        "item": 3,
        "original": "Jaké jsou typy ComponentProperty v datacube vocabulary?",
        "points": null,
        "date": "2018-01-15",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2018-01-15"
      },
      {
        "source": 21,
        "page": 5,
        "item": 18,
        "original": "Napsat komponenty Data Cube Vocabulary [5b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 5
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "life",
    "text": "Jak v RDF Data Cube definujete vlastnost pro očekávanou délku života?",
    "textAnswer": "Jako qb:MeasureProperty s číselným oborem hodnot, například xsd:decimal.",
    "note": "Délka života je měřená hodnota pozorování. V definici struktury na ni odkážeme přes qb:measure. Rok a region určují, ke kterému pozorování patří.",
    "example": "ex:lifeExpectancy a rdf:Property, qb:MeasureProperty ;\n  rdfs:label \"Očekávaná délka života\"@cs ;\n  rdfs:range xsd:decimal .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .\n@prefix qb: <http://purl.org/linked-data/cube#> .\n",
    "topic": "RDF Data Cube",
    "lecture": 10,
    "pages": [
      177,
      176
    ],
    "points": 2,
    "dates": [
      "2016-01-18"
    ],
    "sources": [
      {
        "source": 6,
        "page": 1,
        "item": 8,
        "original": "Vlastnost očekávaného věku dožití v DataCube [5b]",
        "points": 5,
        "date": "2016-01-18",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2016-01-18"
      },
      {
        "source": 21,
        "page": 10,
        "item": 39,
        "original": "Vlastnost očekávaného věku dožití v DataCube [5b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 5
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "slice",
    "text": "Co je řez datovou kostkou? Uveďte příklad v Turtle.",
    "textAnswer": "Řez je skupina pozorování se společnými hodnotami zvolených dimenzí. Například zafixujeme region Praha a sledujeme různé roky.",
    "note": "Klíč řezu udává fixované dimenze, samotný řez určí jejich hodnoty a odkáže na pozorování. Jde o výřez popisu, struktura datasetu i pozorování jsou definovány zvlášť.",
    "example": "ex:data qb:slice ex:prahaSlice .\nex:byRegion a qb:SliceKey ; qb:componentProperty ex:region .\nex:prahaSlice a qb:Slice ; qb:sliceStructure ex:byRegion ;\n  ex:region ex:Praha ; qb:observation ex:o1, ex:o2 .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix qb: <http://purl.org/linked-data/cube#> .\n",
    "topic": "RDF Data Cube",
    "lecture": 10,
    "pages": [
      175,
      176
    ],
    "points": 3,
    "dates": [
      "2015-01-13",
      "2015-01-20",
      "2018-01-12"
    ],
    "sources": [
      {
        "source": 2,
        "page": 1,
        "item": 1,
        "original": "Popsat a uvést příklad Datacube řezu v Turtle [15b]",
        "points": 15,
        "date": "2015-01-20",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-20"
      },
      {
        "source": 3,
        "page": 1,
        "item": 1,
        "original": "Popsat a uvést příklad Datacube řezu v Turtle [15b]",
        "points": 15,
        "date": "2015-01-13",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2015-01-13"
      },
      {
        "source": 11,
        "page": 1,
        "item": 2,
        "original": "Co je to slice v Data Cube a uvest priklad [15b]",
        "points": 15,
        "date": "2018-01-12",
        "section": "starší formát",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2018-01-12"
      },
      {
        "source": 21,
        "page": 8,
        "item": 31,
        "original": "Popsat a uvést příklad Datacube řezu v Turtle [15b]",
        "date": null,
        "section": "sbírka",
        "reportedPoints": 15
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  },
  {
    "id": "implicit",
    "text": "Co znamená zápis ex:Person a rdfs:Class, sh:NodeShape . v grafu tvarů SHACL?",
    "textAnswer": "ex:Person je třída i uzlový tvar. Jeho implicitním cílem jsou instance této třídy v datovém grafu.",
    "note": "V úvahu se berou také instance podtříd podle pravidel SHACL. Samotné určení cíle ještě neukládá například povinnost mít jméno. Bez omezení nevznikne porušení.",
    "example": "ex:Person a rdfs:Class, sh:NodeShape .",
    "syntax": "Turtle",
    "prefixes": "@prefix ex: <https://example.org/> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n@prefix sh: <http://www.w3.org/ns/shacl#> .\n",
    "topic": "SHACL",
    "lecture": 11,
    "pages": [
      219
    ],
    "points": 2,
    "dates": [
      "2024-01-09"
    ],
    "sources": [
      {
        "source": 18,
        "page": 1,
        "item": 6,
        "original": "co říká následující SHACL validace: ex:Person a rdfs:Class, sh:NodeShape .",
        "points": null,
        "date": "2024-01-09",
        "section": "část A",
        "url": "https://fit-wiki.cz/škola/předměty/mi-swe/swe_zkouska_2024-01-09"
      }
    ],
    "status": "aktuální",
    "origin": "zkouška"
  }
];
