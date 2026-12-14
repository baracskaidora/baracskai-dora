# Röpdolgozat – Könyvtári kölcsönzés (props és emit)

**Idő:** 25 perc **Pontszám:** 10 pont (+1 szorgalmi)

## A feladat

Az alkalmazás a kölcsönzött könyveidet listázza. Minden könyvnél megjelenik a címe, a szerzője és a visszahozási határideje, mellette egy **Visszahoztam** gomb. A gombra kattintva a könyv eltűnik a listából.

A komponensek, az adatok, a HTML-szerkezet és a stílusok már **készen vannak**. Neked csak a komponensek közötti **adatátadást (props)** és **eseménykezelést (emit)** kell megírnod.

```
App.vue                  ← itt vannak az adatok (konyvek), itt történik a törlés
 └─ KonyvLista.vue       ← megkapja a listát, minden könyvhöz megjelenít egy KonyvElem-et
     └─ KonyvElem.vue    ← egy könyv adatai + Visszahoztam gomb
```

**Adatok lefelé:** App → KonyvLista → KonyvElem (props)
**Esemény felfelé:** KonyvElem → KonyvLista → App (emit)

A könyv típusa a `src/types/konyv.ts` fájlban található.

## Teendők

A megoldandó részeket `TODO` kommentek jelölik a kódban. A javasolt sorrend:

### `src/components/KonyvElem.vue`
1. Deklaráld a `konyv` propot (típusa: `Konyv`).
2. Deklaráld a `visszahozta` eseményt, amelynek paramétere a könyv `id`-ja (`number`).
3. A mintaszövegek helyett jelenjen meg a könyv címe, szerzője és határideje. A **Visszahoztam** gombra kattintva küldd el a `visszahozta` eseményt a könyv `id`-jával.

### `src/components/KonyvLista.vue`
4. Deklaráld a `konyvek` propot (típusa: `Konyv[]`).
5. Deklaráld a `visszahozta` eseményt (paramétere: `number`).
6. A `konyvek` tömb minden eleméhez jelenjen meg egy `KonyvElem` (`v-for`, `:key`). Add át neki a könyvet, és a `visszahozta` eseményét **küldd tovább** a szülőnek.

### `src/App.vue`
7. Írd meg a `visszahoz` függvény törzsét: törölje a `konyvek` tömbből a kapott `id`-jú könyvet.
8. Add át a `konyvek` tömböt a `KonyvLista` komponensnek, és a `visszahozta` eseményre hívd meg a `visszahoz` függvényt.

### Szorgalmi (+1 pont)
A `KonyvLista.vue` alján lévő „Minden könyvet visszahoztál!” szöveg csak akkor jelenjen meg, ha a lista üres.

## Indítás

```sh
npm install
npm run dev
```

## Ellenőrzés

A kész alkalmazásban 4 könyv jelenik meg. Bármelyik **Visszahoztam** gombra kattintva az adott könyv eltűnik a listából, a többi megmarad.
