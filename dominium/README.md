# Dominium

Turowa wielka strategia na Androida: prawdziwa mapa świata, współczesne państwa, wojny, dyplomacja i podboje.
Własna gra w gatunku strategii prowincjonalnych. Rozwijana od zera i niezależna od innych projektów w tym repozytorium.

**Pobierz APK:** [`release/Dominium.apk`](release/Dominium.apk)

## Co jest w wersji 0.1
- **Mapa świata:** 2619 prowincji i 198 państw z polskimi nazwami.
  - Małe jednostki administracyjne są połączone, a ogromne regiony podzielone (np. Syberia, Australia Zachodnia), żeby prowincje miały porównywalne rozmiary.
  - Wyspy i cieśniny mają połączenia morskie.
- **Rozgrywka:** wybierasz dowolne państwo i grasz w turach (1 tura = 1 miesiąc, start: styczeń 2026).
- **Gospodarka:** dochód z PKB prowincji i żołd za wojsko. Pobór zależy od liczby ludności. Zdobyte ziemie dają pełny dochód dopiero po kilku latach.
- **Wojsko:** rekrutacja w prowincjach i ruch o jedną prowincję na turę. Bitwy zależą od liczebności, jakości armii (zamożności kraju), premii obrońcy i umocnionych stolic. Puste prowincje broni pospolite ruszenie.
- **Dyplomacja:** wypowiadanie wojen, pokój, 18-miesięczny rozejm, sojusze obronne, prezenty i stosunki między państwami.
- **Sztuczna inteligencja:** wszystkie państwa prowadzą własną politykę. Rekrutują i bronią granic, atakują słabszych sąsiadów, zawierają pokój po zdobyciu kilku prowincji albo gdy przegrywają, tworzą sojusze i składają Ci propozycje.
- **Mapa i interfejs:**
  - mapa polityczna i dyplomatyczna;
  - liczebność wojsk na prowincjach;
  - nazwy państw zmieniają się razem z granicami;
  - kronika świata i raport po każdej turze;
  - automatyczny zapis gry.

![Menu](docs/menu.png)
![Gra](docs/gra.png)
![Atak](docs/atak.png)
![Dyplomacja](docs/dyplomacja.png)

## Sterowanie
- przeciąganie jednym palcem – przesuwanie mapy, dwoma palcami – przybliżanie;
- dotknięcie prowincji – szczegóły i akcje (Rekrutuj, Przesuń / atakuj);
- 🤝 Dyplomacja · 🗺️ zmiana trybu mapy · ☰ menu · **Koniec tury**.

## Budowanie
```
# dane mapy (opcjonalnie – gotowe pliki są w web/src/data)
pip install shapely mapbox-earcut numpy pillow
mkdir -p data/raw   # pliki Natural Earth 1:10m: admin_0_countries, admin_1_states_provinces_lakes, populated_places (GeoJSON)
python3 tools/build_map.py --preview

# gra
cd web && npm install && npm run build
cd ../android && ./gradlew assembleRelease
```
Kod gry: `web/src` (`map.js` – renderer WebGL, `game.js` – zasady, `ai.js` – sztuczna inteligencja, `ui.js` – interfejs).

## Licencje danych
- Mapa: [Natural Earth](https://www.naturalearthdata.com) – domena publiczna.
- three.js – licencja MIT.
