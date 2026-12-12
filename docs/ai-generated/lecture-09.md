# P9 · Web Annotations

lecture-01_merged.pdf · s. 139–153 · [Metodika a souhrn](coverage-report.md)

## Mapa dovedností

|Dovednost|Priorita|Před|Historická ID|Nové ID|Po|
|---|---|---|---|---|---|
|Volba mechanismu a účel mikrodat|Core|Plně|annotations, micro|—|Plně|
|Neviditelná hodnota RDFa|Important|Plně|invisible|—|Plně|
|Samostatný a vložený JSON-LD|Important|Plně|json|—|Plně|
|Čtení RDFa|Core|Částečně|invisible|ai-p9-01|Plně|
|Odkaz v RDFa|Important|Ne|—|ai-p9-02|Plně|
|Identita položky|Core|Částečně|micro|ai-p9-03|Plně|
|Hodnota itemprop|Important|Částečně|micro|ai-p9-04|Plně|
|Mikroformáty|Important|Částečně|annotations|ai-p9-05|Plně|
|Open Graph|Supplementary|Ne|—|ai-p9-06|Plně|
|include-pattern u hCard|Supplementary|Ne|—|—|Ne|
|Organizace či detaily|Low relevance|Mimo teorii|—|—|Mimo teorii|

## Rozhodnutí

Plně pokryto před doplněním 3/10, částečně 4. Po doplnění plně 9/10. Řádky bez nového ID buď už ověřuje uvedená otázka, nebo zůstávají otevřené níže.

**Vynecháno** · Přepis celé vizitky a grafu je praktická úloha.

**Výklad a omezení** · Omezení na XHTML ze s. 140 je historické. RDFa lze použít i v HTML5. U hCard pracujeme s klasickým zápisem z přednášky.

**Zbývá** · Podrobnosti znovupoužití částí hCard.

https://www.w3.org/TR/rdfa-core/ https://www.w3.org/TR/html-rdfa/ https://html.spec.whatwg.org/multipage/microdata.html

## Nové otázky a důvody výběru

### ai-p9-01 · Čtení RDFa

Jakou trojici vyjadřuje &lt;span about="urn:a" property="urn:name"&gt;Eva&lt;/span&gt; v RDFa bez nastaveného jazyka?

**Co navíc procvičí** · správný subjekt, predikát, literál. Odhalí omyl „Eva je IRI“.

3 b. · s. 141 (snímky 5–6), s. 142 (snímky 7–8)

### ai-p9-02 · Odkaz v RDFa

Co je objektem u &lt;a about="urn:a" rel="urn:knows" href="urn:b"&gt;Bob&lt;/a&gt; v RDFa? Proč?

**Co navíc procvičí** · IRI objektu, role href a rel. Odhalí omyl „objektem je řetězec Bob“.

2 b. · s. 142 (snímky 7–8)

### ai-p9-03 · Identita položky

Rozlište itemscope, itemtype a itemid v mikrodatech.

**Co navíc procvičí** · položka, typ, identifikátor. Odhalí omyl „itemtype identifikuje jednoho člověka“.

3 b. · s. 145 (snímky 13–14)

### ai-p9-04 · Hodnota itemprop

Jakou hodnotu má v položce mikrodat &lt;a itemprop="url" href="https://ex.org/"&gt;Domů&lt;/a&gt;? A co &lt;span itemprop="name"&gt;Eva&lt;/span&gt;?

**Co navíc procvičí** · URL z href, text ze span. Odhalí omyl „oba prvky předávají zobrazený text“.

2 b. · s. 145 (snímky 13–14), s. 153 (snímky 29–30)

### ai-p9-05 · Mikroformáty

Jak klasické hCard označí jméno a jak se jeho mechanismus liší od mikrodat?

**Co navíc procvičí** · konvence class, ukázka fn, odlišení itemprop. Odhalí omyl „hCard používá atribut itemtype“.

3 b. · s. 146 (snímky 15–16), s. 148 (snímky 19–20), s. 150 (snímky 23–24), s. 151 (snímky 25–26)

### ai-p9-06 · Open Graph

K čemu slouží metadata Open Graph a které dvě hodnoty mohou ovlivnit náhled odkazu?

**Co navíc procvičí** · účel, dva vhodné údaje. Odhalí omyl „Open Graph určuje styl stránky“.

2 b. · s. 143 (snímky 9–10)
