# Księga Poległych

Strategia na Androida, w której czas płynie (z pauzą i przyspieszaniem): podbój kontynentów w świecie **Malazańskiej Księgi Poległych**.

*Na podstawie cyklu „Malazańska Księga Poległych” Stevena Eriksona; świat stworzony przez Stevena Eriksona i Iana C. Esslemonta.*

Projekt jest niezależny od innych gier w tym repozytorium.

**Pobierz APK:** [`release/KsiegaPoleglych.apk`](release/KsiegaPoleglych.apk) (Android 7.0 lub nowszy, układ pionowy i poziomy).

## Nowe w wersji 0.2: czas rzeczywisty

### Czas
- **Gra ciągła:** czas płynie sam, a z nim mijają miesiące. Przy tempie 1× miesiąc trwa 4 minuty.
- **Tempo:** ¼×, ½×, 1×, 2×, 4×, 8× albo 16× (wtedy miesiąc trwa 15 sekund).
- **Pauza:** zatrzymuje czas. Rozkazy można wydawać także w czasie pauzy.
- **Następny miesiąc:** przewija czas od razu do początku kolejnego miesiąca i pokazuje raport z tego, co się wydarzyło.
- Gdy otwarte jest okno dialogowe, czas stoi.

### Marsz po drogach
- Armia wyrusza jako kolumna i maszeruje po drogach łączących środki prowincji. Marsz widać na mapie: znacznik armii przesuwa się, a przed nim biegnie przerywana linia trasy.
- Marsz do sąsiedniej prowincji trwa zależnie od odległości (przy tempie 1×):
  - zwykle od 1 do 3 minut;
  - najkrótsze odcinki kilkadziesiąt sekund;
  - najdłuższe, zwłaszcza przeprawy morskie, najwyżej 5 minut.
- Dalsza trasa to suma odcinków.
- Tempo kolumny wyznacza jej najwolniejszy oddział:
  - jazda 135%, latający 140%;
  - ciężka piechota 85%, saperzy i pospolite ruszenie 90%.
- **Celem marszu może być:**
  - prowincja (własna, sojusznicza albo wroga – wtedy szturm);
  - dowolny punkt na drodze – armia dochodzi tam, zatrzymuje się i czeka;
  - inna armia (dołączenie albo atak);
  - trwająca bitwa (posiłki).
- **Rozkazy dla armii w polu:**
  - 🧭 Nowy cel – także dla części wojsk (kolumna się dzieli);
  - ✋ Stój – armia staje w miejscu, nawet w połowie drogi;
  - 🏠 Do prowincji – powrót do najbliższej własnej prowincji.
- Dwie armie, które staną w tym samym miejscu, łączą się w jedną.
- Rekruci szkolą się minutę, zanim mogą wymaszerować.
- Wojska, które właśnie walczyły albo zdobyły prowincję, mogą z niej znowu wyruszyć dopiero po minucie odpoczynku.

### Mgła wojny
- Po wyborze frakcji widzisz tylko armie:
  - w swoich prowincjach i w prowincjach sojuszników;
  - w prowincjach, w których stoją lub przez które maszerują Twoje armie;
  - w bitwach, w których bierzesz udział.
- Siły w pozostałych prowincjach są nieznane („?”). Poznasz je, gdy dojdzie do walki albo gdy Twoja armia wejdzie na daną prowincję.
- Gdy wroga armia wkracza na Twoje ziemie, dostajesz ostrzeżenie.
- Frakcje komputera nie są ograniczone mgłą wojny.

### Bitwy trwające dwie minuty
- Gdy wrogie armie się spotkają (na drodze albo pod murami prowincji), zaczyna się bitwa, która trwa 2 minuty czasu gry.
- **Panel bitwy pokazuje przebieg starcia:**
  - zegar do końca bitwy i pasek przewagi;
  - skład obu stron i straty każdego oddziału;
  - bohaterów i kronikę walki.
- Panel można **zwinąć** do małego znacznika z zegarem i w tym czasie grać dalej.
- **➕ Posiłki:** lista Twoich prowincji i armii, ułożona według czasu dojścia, z oznaczeniem, które zdążą przed końcem bitwy. Posiłki z innych regionów dołączają do walki, gdy dotrą na miejsce.
- **🏳️ Odwrót:** wycofuje Twoje wojska z bitwy kosztem dziesiątej części oddziałów.
- Po bitwie panel pokazuje wynik: straty, końcowy skład stron i los bohaterów.

## Co jest w grze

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
- 613 prowincji i 478 nazwanych miejsc, połączonych siecią dróg i szlaków morskich.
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
- 85 kanonicznych bohaterów: dowódcy, magowie, skrytobójcy i intryganci. Bohaterowie maszerują z armiami i wzmacniają je, mogą zostać ranni albo polec, a niektórzy powracają.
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
  - Każda klasa ma inny atak, obronę, koszt, żołd i tempo marszu oraz własne premie, np.:
    - jazda na równinach;
    - strzelcy w górach i lasach;
    - saperzy przy szturmie miast;
    - magowie, osłabiani przez otataral.
- **Oznaczenia na mapie:** każda armia nosi herb swojej frakcji (np. skrzyżowane miecze Imperium, księżyc Andii, płomień Darujhistanu, młot Brooda) oraz ikonę klasy głównego oddziału.
  - Armia w marszu ma proporzec wskazujący kierunek, armia stojąca na drodze – kwadratową flagę, a armia w odwrocie – przerywaną ramkę.
  - Gwiazdka oznacza bohatera w armii.
  - Gdy znaczników jest dużo, rozsuwają się, a cienka linia prowadzi do ich miejsca.
- **Rekrutacja:** wybierasz rodzaj oddziału. Przy wymarszu i ataku ustawiasz suwakiem liczbę żołnierzy każdego rodzaju.
- **Umocnienia:** trzy poziomy murów, każdy daje +20% obrony.

### Reszta
- **Gospodarka:** złoto, pobór i żołd rozliczane co miesiąc.
- **Dyplomacja:** wojny, pokój, rozejmy, sojusze i wezwania sojuszników.
- **Talia Smoków:** co pięć miesięcy odkrywa się karta, która pomaga albo szkodzi wybranej frakcji.
- **Sztuczna inteligencja** prowadzi wszystkie pozostałe frakcje: raz w miesiącu zajmuje się dyplomacją, rekrutacją, murami i magią, a co pół minuty czasu gry wydaje rozkazy armiom (ataki, obrona zagrożonych prowincji, posiłki dla bitew).
- **Trzy poziomy trudności:**
  - Łatwy: 3 miesiące spokoju na starcie;
  - Normalny;
  - Trudny.
- **Pozostałe:**
  - kronika świata;
  - kodeks wiedzy o świecie;
  - automatyczny zapis gry co minutę i przy wyjściu z aplikacji; wczytana gra startuje z zatrzymanym czasem.

<p>
<img src="docs/mapa.jpg" width="200" alt="Armie maszerujące po drogach">
<img src="docs/wymarsz.jpg" width="200" alt="Wybór celu marszu na sieci dróg">
<img src="docs/atak.jpg" width="200" alt="Atak w mgle wojny">
<img src="docs/armia.jpg" width="200" alt="Panel armii w marszu">
</p>
<p>
<img src="docs/bitwa.jpg" width="200" alt="Bitwa trwająca dwie minuty">
<img src="docs/raport.jpg" width="200" alt="Wynik bitwy">
<img src="docs/prowincja.jpg" width="200" alt="Prowincja i jej wojska">
<img src="docs/rekrutacja.jpg" width="200" alt="Rekrutacja">
</p>
<p>
<img src="docs/menu.jpg" width="200" alt="Menu">
<img src="docs/rozdzialy.jpg" width="200" alt="Rozdziały">
</p>
<p>
<img src="docs/poziomo.jpg" width="420" alt="Układ poziomy z panelem bitwy">
<img src="docs/frakcja.jpg" width="420" alt="Karta frakcji w mgle wojny">
</p>

## Sterowanie
- **Mapa:** przeciągasz jednym palcem, przybliżasz dwoma.
- **Prowincja:** dotknięcie otwiera szczegóły i akcje.
  - Własna: Rekrutuj, 🧭 Wymarsz, Czary, Zamach, Umocnij.
  - Obca: ⚔️ Atakuj – gra proponuje armie i prowincje, które dotrą najszybciej.
- **Wymarsz:** po naciśnięciu „🧭 Wymarsz” na mapie pojawiają się drogi. Dotknij celu: prowincji, dowolnego miejsca na drodze, armii albo bitwy. W oknie wymarszu wybierasz żołnierzy i bohaterów i widzisz czas marszu.
- **Armia:** dotknięcie znacznika armii otwiera jej panel: skład, cel, czas do celu i rozkazy (🧭 Nowy cel, ✋ Stój, 🏠 Do prowincji).
- **Bitwa:** dotknięcie znacznika bitwy (skrzyżowane miecze z zegarem) albo jej małego znacznika pod górnym paskiem otwiera panel bitwy.
- **Oddziały:** dotknięcie oddziału w prowincji, w armii albo w panelu bitwy otwiera jego kartę: opis, klasę, atak, obronę, koszt i tempo marszu.
- **Dolny pasek:**
  - 🤝 dyplomacja;
  - ⭐ bohaterowie;
  - 🎯 cel rozdziału;
  - 🗺️ tryb mapy;
  - ☰ menu (m.in. włączanie i wyłączanie samoczynnego otwierania panelu bitwy);
  - pauza / wznowienie czasu;
  - tempo czasu;
  - ⏭ **Następny miesiąc**.
- **Przycisk „Wstecz”** zamyka kolejno okna i panele.

## Budowanie
```
# mapa świata (opcjonalnie: gotowe pliki są w web/src/data)
pip install numpy scipy scikit-image shapely mapbox-earcut pillow
python3 tools/build_world.py      # pobiera mapę referencyjną do data/raw/ (nie jest dołączana do repozytorium)

# gra
cd web && npm install && npm run build

# symulacja równowagi: każdy rozdział rozgrywany przez samą sztuczną inteligencję przez 40 miesięcy
npm run sim -- [rozdział] [liczba prób]

# APK
cd ../android && ./gradlew assembleRelease
```
**Klucz podpisu APK nie jest w repozytorium**, bo repozytorium jest publiczne.
- Plik `malazan.keystore` i plik `keystore.properties` (`storeFile`, `storePassword`, `keyAlias`, `keyPassword`) umieść w katalogu `android/signing/`. Ten katalog jest ignorowany przez git.
- Bez tego katalogu APK zostanie podpisany lokalnym kluczem debug.
- Nową wersję da się zainstalować na starą (z zachowaniem zapisów) tylko wtedy, gdy podpisano ją tym samym kluczem.

**Kod gry** jest w `web/src`:
- `map.js`: renderer WebGL, napisy, znaczniki armii, drogi, trasy marszu i znaczniki bitew;
- `game.js`: zasady, gospodarka, dyplomacja i zapisy;
- `field.js`: czas rzeczywisty – zegar, kolumny na drogach, bitwy z posiłkami i odwrotem, szkolenie rekrutów i mgła wojny;
- `ai.js`: sztuczna inteligencja (plany miesięczne i rozkazy dla armii);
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
