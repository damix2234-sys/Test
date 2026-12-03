# Księga Poległych

Turowa strategia na Androida: podbój kontynentów w świecie **Malazańskiej Księgi Poległych**.

*Na podstawie cyklu „Malazańska Księga Poległych” Stevena Eriksona; świat stworzony przez Stevena Eriksona i Iana C. Esslemonta.*

Projekt jest niezależny od innych gier w tym repozytorium.

**Pobierz APK:** [`release/KsiegaPoleglych.apk`](release/KsiegaPoleglych.apk) (Android 7.0 lub nowszy, układ pionowy i poziomy).

## Co jest w wersji 0.1

### Kampania
Dziesięć rozdziałów, po jednym na każdy tom sagi. W każdym rozdziale wybierasz frakcję: łącznie są 34 kombinacje rozdziału i frakcji.

| Tom | Rozdział |
|---|---|
| I | Ogrody Księżyca |
| II | Bramy Domu Umarłych |
| III | Wspomnienia lodu |
| IV | Dom łańcuchów |
| V | Przypływy nocy |
| VI | Łowcy kości |
| VII | Wicher śmierci |
| VIII | Myto Ogarów |
| IX | Pył snów |
| X | Okaleczony Bóg |

Każdy rozdział ma:
- własny układ sił na starcie;
- cele dla każdej frakcji;
- wydarzenia z książek, np. posiłki, zarazy, przebudzenia i zdrady.

### Mapa
- Układ kontynentów, miast i krain zgodny z kanoniczną mapą świata Malazańskiej Księgi Poległych.
- 613 prowincji i 478 nazwanych miejsc.
- Ukształtowanie terenu wpływa na bitwy: góry, pogórza, pustynie, odhany, lasy, dżungle, bagna, lody i rzeki.
- Obszary otataralu, na których magia nie działa.

### Frakcje i bohaterowie
- 26 frakcji, m.in.:
  - Imperium Malazańskie i Łowcy Kości;
  - Tiste Andii i Darujhistan;
  - Armia Caladana Brooda i Szkarłatna Gwardia;
  - Domena Pannionu i Armia Apokalipsy (Wicher);
  - Tiste Edur i Królestwo Letheru;
  - T’lan Imass, Forkrul Assail i wiele innych.
- 85 kanonicznych bohaterów: dowódcy, magowie, skrytobójcy i intryganci. Bohaterowie wzmacniają armię, mogą zostać ranni albo polec, a niektórzy powracają.
- Magia grot (warrenów):
  - Uderzenie grotą;
  - Podróż grotą;
  - Uzdrowienie.
- Skrytobójcy mogą przeprowadzać zamachy na bohaterów wroga.

### Wojska z barwami i klasami
- **73 rodzaje kanonicznych oddziałów w 11 klasach.** Przykłady:
  - legioniści, piechota morska i saperzy Imperium;
  - jazda Wickan;
  - Szare Miecze;
  - Tenescowri;
  - Czarni Moranthowie na quorlach;
  - wojownicy T’lan Imass;
  - K’risnan;
  - Szare Hełmy;
  - K’Chain Che’Malle.
- **Klasy:** piechota, ciężka piechota, wojownicy, strzelcy, jazda, saperzy, magowie, elita, hordy, latający i potwory.
  - Każda klasa ma inny atak, obronę, koszt i żołd oraz własne premie, np.:
    - jazda na równinach;
    - strzelcy w górach i lasach;
    - saperzy przy szturmie miast;
    - magowie, osłabiani przez otataral.
- **Oznaczenia na mapie:** każda armia nosi herb swojej frakcji (np. skrzyżowane miecze Imperium, księżyc Andii, płomień Darujhistanu, młot Brooda) oraz ikonę klasy głównego oddziału.
  - Gwiazdka oznacza bohatera w armii.
  - Gdy znaczników jest dużo, rozsuwają się, a cienka linia prowadzi do ich prowincji.
- **Rekrutacja:** wybierasz rodzaj oddziału. Ruch i atak to suwak dla każdego rodzaju wojsk.
- **Raport z bitwy:** pokazuje skład obu stron, straty każdego oddziału i los bohaterów.
- **Umocnienia:** trzy poziomy murów, każdy daje +20% obrony.

### Reszta
- **Gospodarka:** złoto, pobór i żołd.
- **Dyplomacja:** wojny, pokój, rozejmy, sojusze i wezwania sojuszników.
- **Talia Smoków:** co pięć miesięcy odkrywa się karta, która pomaga albo szkodzi wybranej frakcji.
- **Sztuczna inteligencja** prowadzi wszystkie frakcje.
- **Trzy poziomy trudności:**
  - Łatwy: 3 miesiące spokoju na starcie;
  - Normalny;
  - Trudny.
- **Pozostałe:**
  - kronika świata;
  - kodeks wiedzy o świecie;
  - automatyczny zapis gry.

<p>
<img src="docs/menu.jpg" width="200" alt="Menu">
<img src="docs/rozdzialy.jpg" width="200" alt="Rozdziały">
<img src="docs/mapa.jpg" width="200" alt="Mapa z herbami armii">
<img src="docs/prowincja.jpg" width="200" alt="Prowincja i jej wojska">
</p>
<p>
<img src="docs/rekrutacja.jpg" width="200" alt="Rekrutacja">
<img src="docs/atak.jpg" width="200" alt="Atak">
<img src="docs/raport.jpg" width="200" alt="Raport z bitwy">
</p>
<p>
<img src="docs/poziomo.jpg" width="420" alt="Układ poziomy">
<img src="docs/frakcja.jpg" width="420" alt="Karta frakcji">
</p>

## Sterowanie
- **Mapa:** przeciągasz jednym palcem, przybliżasz dwoma.
- **Prowincja:** dotknięcie otwiera szczegóły i akcje (Rekrutuj, Przesuń / atakuj, Czary, Zamach, Umocnij).
- **Oddziały:** dotknięcie oddziału w prowincji lub w oknie bitwy otwiera jego kartę: opis, klasę, atak, obronę i koszt.
- **Dolny pasek:**
  - 🤝 dyplomacja;
  - ⭐ bohaterowie;
  - 🎯 cel rozdziału;
  - 🗺️ tryb mapy;
  - ☰ menu;
  - **Koniec miesiąca**.
- **Przycisk „Wstecz”** zamyka kolejno okna i panele.

## Budowanie
```
# mapa świata (opcjonalnie: gotowe pliki są w web/src/data)
pip install numpy scipy scikit-image shapely mapbox-earcut pillow
python3 tools/build_world.py      # pobiera mapę referencyjną do data/raw/ (nie jest dołączana do repozytorium)

# gra
cd web && npm install && npm run build

# APK
cd ../android && ./gradlew assembleRelease
```
**Klucz podpisu APK nie jest w repozytorium**, bo repozytorium jest publiczne.
- Plik `malazan.keystore` i plik `keystore.properties` (`storeFile`, `storePassword`, `keyAlias`, `keyPassword`) umieść w katalogu `android/signing/`. Ten katalog jest ignorowany przez git.
- Bez tego katalogu APK zostanie podpisany lokalnym kluczem debug.
- Nową wersję da się zainstalować na starą (z zachowaniem zapisów) tylko wtedy, gdy podpisano ją tym samym kluczem.

**Kod gry** jest w `web/src`:
- `map.js`: renderer WebGL, napisy i znaczniki armii;
- `game.js`: zasady, bitwy, gospodarka i zapisy;
- `ai.js`: sztuczna inteligencja;
- `ui.js`: interfejs;
- `lore.js`: frakcje, bohaterowie, oddziały, rozdziały, karty i kodeks;
- `emblems.js`: herby i ikony klas.

## Źródła i podziękowania
- **Świat, postacie, nazwy i wydarzenia:** cykl „Malazańska Księga Poległych” Stevena Eriksona oraz świat stworzony wspólnie przez Stevena Eriksona i Iana C. Esslemonta. Prawa do świata należą do jego autorów.
  - Wszystkie opisy w grze (frakcje, bohaterowie, oddziały, rozdziały, kodeks) są własnymi streszczeniami przygotowanymi dla tej gry. Nie zawierają cytatów z książek.
- **Geografia:** mapa „The World of the Malazan Empire” Adama Whiteheada (2020), oparta na mapach Stevena Eriksona, Iana C. Esslemonta i Neila Gowera.
  - [atlasoficeandfireblog.wordpress.com](https://atlasoficeandfireblog.wordpress.com/wp-content/uploads/2020/03/world-of-the-malazan-empire.png), także w serwisie [Fantasy Maps Explorer](https://fantasymapsexplorer.com/maps/malazan-world-of-the-malazan-empire).
  - Gra nie zawiera tego obrazu. Skrypt `tools/build_world.py` odczytuje z niego kształt lądów i teren, a potem maluje własną teksturę i dzieli świat na prowincje.
- **Szczegóły regionów:** mapy fanów z forum [Malazan Empire](https://forum.malazanempire.com/), m.in.:
  - [Genabackis](https://forum.malazanempire.com/topic/33549-genabackis-map);
  - [Siedem Miast](https://forum.malazanempire.com/topic/33156-seven-cities-map/);
  - [Quon Tali](https://forum.malazanempire.com/topic/16658-map-of-mainland-quon-tali).
- **Biblioteki:** [three.js](https://threejs.org) na licencji MIT.
