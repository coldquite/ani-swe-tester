# NIF · The NLP Interchange Format

lecture-01_merged.pdf · s. 181–213 · [Metodika a souhrn](coverage-report.md)

## Mapa dovedností

|Dovednost|Priorita|Před|Historická ID|Nové ID|Po|
|---|---|---|---|---|---|
|Účel NIF|Core|Ne|—|ai-nif-01|Plně|
|Kontext a úsek|Core|Ne|—|ai-nif-02|Plně|
|Offsety NIF|Important|Ne|—|ai-nif-03|Plně|
|Odkaz na entitu|Important|Ne|—|ai-nif-04|Plně|
|Řetězení služeb NIF|Important|Ne|—|ai-nif-05|Plně|
|Kontextový hash místo pozic|Supplementary|Ne|—|—|Ne|
|Organizace či detaily|Low relevance|Mimo teorii|—|—|Mimo teorii|

## Rozhodnutí

Plně pokryto před doplněním 0/6, částečně 0. Po doplnění plně 5/6. Řádky bez nového ID buď už ověřuje uvedená otázka, nebo zůstávají otevřené níže.

**Vynecháno** · NIF má vlastní číslování 1–33. Parametry příkazové řádky konkrétní služby nejsou předmětem teorie.

**Výklad a omezení** · U offsetů počítáme hranice znaků v uvedeném jednoduchém textu. Nepředpokládáme automatickou shodu bajtů a znaků.

**Zbývá** · Alternativní identifikátory s hashem kontextu.



## Nové otázky a důvody výběru

### ai-nif-01 · Účel NIF

Jak NIF omezuje počet převodníků mezi nástroji pro zpracování textu?

**Co navíc procvičí** · sdílený model, omezení párových převodů. Odhalí omyl „NIF je konkrétní tokenizátor“.

2 b. · s. 186 (snímek 6), s. 188 (snímek 8), s. 189 (snímek 9)

### ai-nif-02 · Kontext a úsek

Jaký je rozdíl mezi nif:isString a nif:anchorOf? Jak se úsek propojí s kontextem?

**Co navíc procvičí** · celý text, úsek, odkaz na kontext. Odhalí omyl „anchorOf vždy identifikuje celý dokument“.

3 b. · s. 196 (snímek 16), s. 198 (snímek 18), s. 200 (snímek 20)

### ai-nif-03 · Offsety NIF

Jaký úsek řetězce „Eva čte“ označuje #char=4,7 a proč?

**Co navíc procvičí** · úsek čte, polootevřený interval od nuly. Odhalí omyl „koncový index je zahrnut“.

2 b. · s. 199 (snímek 19), s. 208 (snímek 28)

### ai-nif-04 · Odkaz na entitu

Jak u anotace NIF odlišíte zmínku „Praha“ od města samotného?

**Co navíc procvičí** · úsek textu, odkaz na zdroj. Odhalí omyl „zmínka a město mají být owl:sameAs“.

2 b. · s. 193 (snímek 13), s. 205 (snímek 25), s. 206 (snímek 26)

### ai-nif-05 · Řetězení služeb NIF

Musí první služba v řetězci NIF dostat už anotovaný graf? Jak může výsledek využít další služba?

**Co navíc procvičí** · prostý text na vstupu, rozšíření anotací. Odhalí omyl „každý krok vyžaduje nový textový dokument“.

2 b. · s. 190 (snímek 10), s. 191 (snímek 11), s. 192 (snímek 12), s. 211 (snímek 31)
