# AllStreams

**Przeglądarka na komputer, która łączy setki witryn z filmami, serialami, anime i transmisjami na żywo w jednym oknie oraz blokuje wyskakujące okna, przekierowania i reklamy.**

Zbudowana na Electron; działa w systemach Linux, Windows i macOS. Lista witryn pochodzi z [fmhy.net/video](https://fmhy.net/video).

🌍 [English](README.en.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Português](README.pt.md) · [Nederlands](README.nl.md) · [Svenska](README.sv.md) · [Polski](README.pl.md) · [Čeština](README.cs.md) · [Magyar](README.hu.md) · [Română](README.ro.md) · [Ελληνικά](README.el.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [العربية](README.ar.md) · [فارسی](README.fa.md) · [हिन्दी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md) · [ไทย](README.th.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

![Ekran główny](screenshots/where-to-watch.png)

---

## Spis treści

- [Najważniejsze funkcje](#najważniejsze-funkcje)
- [Zrzuty ekranu](#zrzuty-ekranu)
- [Skróty klawiszowe](#skróty-klawiszowe)
- [Funkcje w szczegółach](#funkcje-w-szczegółach)
- [Instalacja](#instalacja)
- [Aktualizacje](#aktualizacje)
- [Rozwój i budowanie](#rozwój-i-budowanie)
- [Folder danych, synchronizacja i kopia zapasowa](#folder-danych-synchronizacja-i-kopia-zapasowa)
- [Prywatność](#prywatność)
- [Dodawanie witryny](#dodawanie-witryny)
- [Dodawanie języka](#dodawanie-języka)
- [Licencja](#licencja)

---

## Najważniejsze funkcje

| | |
|---|---|
| 🛡️ **Ochrona przed wyskakującymi oknami i reklamami** | Nowe okna/wyskakujące okna, przekierowania do obcych witryn oraz żądania reklam i trackerów są blokowane. |
| 🎞️ **Odkrywaj** | Filmy i seriale na czasie, popularne, nowe i najwyżej oceniane z TMDB oraz propozycje na podstawie tego, co oglądałeś. |
| 🔎 **Wyszukiwanie we wszystkich witrynach** | Wyszukuje film lub serial na setkach witryn jednocześnie; wyniki są pokazywane według witryny lub łączone według tytułu, z filtrami roku, typu i gatunku. |
| 📍 **Gdzie obejrzeć** | Wybierz dopasowanie z TMDB i zobacz na żywo, które witryny mają ten film, łącznie z innymi wersjami i kontynuacjami, a także oficjalne serwisy streamingowe, które oferują go w Twoim kraju. |
| 🗂️ **Karty** | Trzymaj kilka witryn lub filmów otwartych obok siebie; kliknij wynik środkowym przyciskiem lub z `Ctrl`, aby otworzyć go w nowej karcie. |
| ⌨️ **Paleta poleceń** | `Ctrl+P` znajduje dowolną witrynę, zapisany film, playlistę, wpis historii, profil lub polecenie po wpisaniu kilku liter. |
| ⏯️ **Kontynuuj tam, gdzie skończyłeś** | Każdy obejrzany film/odcinek jest zapisywany, pozycja wideo jest zapamiętywana co 5 sekund i przywracana po ponownym otwarciu strony. |
| 📚 **Biblioteka** | Lista Do obejrzenia później, playlisty z pozycjami z różnych witryn, obserwowane seriale, historia oglądania i statystyki oglądania. |
| 📥 **Import watchlisty** | Przenieś swoją watchlistę z Letterboxd, IMDb lub Trakt (CSV) i sprawdź, gdzie obejrzeć każdy tytuł. |
| 🔔 **Nowe odcinki** | Obserwowane seriale są sprawdzane w TMDB; nowy odcinek zostaje oznaczony w bibliotece i ogłoszony powiadomieniem. |
| 💬 **Napisy** | Wczytaj lokalny plik z napisami lub wyszukaj je w OpenSubtitles (z własnym kluczem) i wyświetl na wideo dowolnej witryny. |
| ⏩ **Pomijanie czołówek** | Klika przycisk „Pomiń czołówkę” samej witryny; `Ctrl+.` ręcznie przewija o 85 sekund. |
| ✕ **Zamykanie wyskakujących okien** | Zamyka wyskakujące okna strony, które otwierają się same (powitanie, Discord, nowa domena…); `Ctrl+Shift+X` zamyka każde inne. |
| 🎹 **Klawisze multimedialne** | Klawisze odtwórz/wstrzymaj, następny i poprzedni na klawiaturze lub w słuchawkach sterują wideo, nawet gdy aplikacja działa w tle. |
| ⏭️ **Automatycznie następny odcinek** | Podczas napisów końcowych następny odcinek zaczyna się po 10-sekundowym odliczaniu; gdy strona nie ma przycisku „dalej”, sprawdzany jest adres następnego odcinka. |
| 🔊 **Wzmocnienie i wyrównywanie głośności** | `Ctrl+↑` powyżej 100% wzmacnia ciche filmy do 300%; wyrównywanie podgłaśnia ciche dialogi i ścisza głośne sceny. |
| 🎌 **Synchronizacja listy anime** | Odcinki obejrzane do końca na witrynach z anime są oznaczane jako obejrzane na AniList lub MyAnimeList. |
| 🌐 **Bezpieczny DNS i proxy** | DNS przez HTTPS (Cloudflare, Google, Quad9, AdGuard lub własny serwer) omija blokady na poziomie DNS; ruch witryn może iść przez proxy HTTP / SOCKS. |
| 🤖 **Zdalne sterowanie (MCP)** | Claude i inni klienci MCP na tym komputerze mogą wyszukiwać, otwierać strony, przełączać karty i sterować odtwarzaczem. |
| 🔗 **Linki allstreams://** | Skopiuj link do dowolnej strony; otwarty gdzie indziej, otwiera ją w AllStreams w nowej karcie. |
| 🌙 **Wyłącznik czasowy** | Wstrzymuje wideo (lub zamyka aplikację) po 15–120 minutach lub po zakończeniu bieżącego filmu. |
| ⭐ **Ulubione** | Otwieraj ulubione witryny jednym klawiszem: `Ctrl+1…9`. |
| 🖼️ **Obraz w obrazie i miniodtwarzacz** | Przenieś wideo do okna PiP lub zmniejsz aplikację do małego okna zawsze na wierzchu. |
| 👥 **Profile** | Osobne ulubione, biblioteka, historia, ustawienia i logowania do witryn (ciasteczka) dla każdej osoby. |
| 🔒 **Kontrola rodzicielska** | PIN dla każdego profilu chroni ustawienia i ukrywa wybrane grupy witryn. |
| 🎨 **Motywy** | Ciemny, jasny lub zgodny z systemem. |
| 🩺 **Sprawdzanie stanu witryn** | Wykrywa witryny, które nie działają lub przeniosły się na nową domenę; aktualizuje przeniesioną witrynę jednym kliknięciem. |
| 🎬 **Integracja z TMDB** | Z własnym kluczem TMDB wyszukiwanie pokazuje plakaty, rok, ocenę i opis. |
| 🌍 **26 języków** | 26 języków interfejsu; język systemu jest wykrywany automatycznie. |
| ☁️ **Synchronizacja** | Utrzymuj te same ulubione, bibliotekę, historię i ustawienia na swoich komputerach dzięki folderowi synchronizowanemu przez Dropbox, iCloud Drive, OneDrive lub Syncthing. |
| 💾 **Kopia zapasowa** | Eksport / przywracanie danych profilu jako jeden plik JSON. |
| 🔄 **Aktualizacje** | Aplikacja sprawdza nowe wersje na GitHubie, pokazuje zmiany i po twojej zgodzie aktualizuje się w aplikacji. Lista witryn aktualizuje się bez nowej wersji. |

---

## Zrzuty ekranu

### Ekran główny
Strona filmu otwarta z wyszukiwania: wyskakujące okna, przekierowania i reklamy są blokowane; na pasku narzędzi są pole wyszukiwania, wybór witryny, biblioteka, zapisywanie, obraz w obrazie, miniodtwarzacz, napisy, wyłącznik czasowy i ulubione.

![Ekran główny](screenshots/main.png)

### Wyszukiwanie w wielu witrynach
Wyszukiwanie zaczyna się od ulubionych witryn i obejmuje wszystkie włączone witryny. Zawiera filtry grup, ostatnie wyszukiwania, filtry roku / typu / gatunku, widoki „Według strony / Według tytułu” oraz widok „gdzie obejrzeć”.

![Wyszukiwanie](screenshots/search.png)

### Gdzie obejrzeć
Kliknij dopasowanie z TMDB, aby zobaczyć, które witryny je mają, na żywo podczas wyszukiwania, wraz z czasem odpowiedzi każdej witryny. Inne lata i kontynuacje są oznaczone. Filtry roku, typu i gatunku znajdują się nad wynikami.

![Gdzie obejrzeć](screenshots/where-to-watch.png)

### Paleta poleceń
`Ctrl+P`: wpisz kilka liter, aby przejść do witryny, zapisanego filmu, playlisty, wpisu historii, profilu lub polecenia.

![Paleta poleceń](screenshots/palette.png)

### Biblioteka
Oglądaj dalej (z pozycją wznowienia), Do obejrzenia później, Historia, Seriale, Odkrywaj, Statystyki i playlisty.

![Biblioteka](screenshots/library.png)

### Seriale
Każdy oglądany serial z ostatnim odcinkiem, przyciskiem „Następny odcinek” i etykietą „Nowy”, gdy ukaże się nowszy odcinek (TMDB).

![Seriale](screenshots/series.png)

### Kalendarz premier
Odcinki twoich seriali z ostatniego tygodnia i te zaplanowane na najbliższe dwa miesiące, dzień po dniu.

![Kalendarz premier](screenshots/calendar.png)

### Odkrywaj
Rekomendacje „Dla ciebie” na podstawie historii oglądania oraz listy popularnych, nowych, najwyżej ocenianych i zyskujących popularność z TMDB.

![Odkrywaj](screenshots/discover.png)

### Statystyki oglądania (jasny motyw)
Czas oglądania w tym tygodniu i łącznie, ukończone filmy, seria dni, ostatnie 7 dni i najczęściej oglądane witryny.

![Statystyki](screenshots/statistics.png)

### Ustawienia
Pogrupowane w karty z nawigacją boczną: Ogólne (profile, język, motyw, start), Odtwarzanie, Wyszukiwanie i usługi (równoczesne wyszukiwania, klucze TMDB i OpenSubtitles), Witryny (grupy, pojedyncze witryny, sprawdzanie stanu), Prywatność i bezpieczeństwo (historia, statystyki, kontrola rodzicielska), Dane i synchronizacja (folder synchronizacji, kopia zapasowa) oraz Aktualizacje.

![Ustawienia](screenshots/settings.png)

### Kontrola rodzicielska
PIN dla każdego profilu; wybrane grupy są ukryte podczas blokady, a ustawienia wymagają PIN-u.

![Kontrola rodzicielska](screenshots/parental-lock.png)

---

## Skróty klawiszowe

Menu aplikacji jest ukryte, ale wszystkie jego skróty działają. W macOS używaj `Cmd` zamiast `Ctrl`.

### Nawigacja

| Skrót | Działanie |
|---|---|
| `Alt + ←` | Wstecz (na początku strony otwartej z wyników wyszukiwania: powrót do wyników) |
| `Alt + →` | Dalej |
| `F5` | Odśwież |
| `Ctrl + PageUp` | Poprzednia witryna |
| `Ctrl + PageDown` | Następna witryna |
| `Ctrl + T` | Nowa karta (z bieżącą witryną) |
| `Ctrl + W` | Zamknij kartę |
| `Ctrl + Tab` / `Ctrl + Shift + Tab` | Następna / poprzednia karta |
| `F11` | Pełny ekran |
| `F12` | Narzędzia deweloperskie (DevTools; ukryte, gdy kontrola rodzicielska jest włączona) |

### Ulubione

| Skrót | Działanie |
|---|---|
| `Ctrl + D` | Dodaj / usuń bieżącą witrynę z ulubionych |
| `Ctrl + 1` … `Ctrl + 9` | Otwórz ulubioną witrynę 1–9 |

### Wyszukiwanie, biblioteka i odtwarzacz

| Skrót | Działanie |
|---|---|
| `Ctrl + P` | Paleta poleceń |
| `Ctrl + K` | Przejdź do pola wyszukiwania |
| `Ctrl + L` | Pokaż/ukryj panel biblioteki |
| `Ctrl + S` | Zapisz bieżącą stronę (do obejrzenia później / dodaj do playlisty) |
| `Ctrl + Shift + ←` | Poprzednia pozycja playlisty |
| `Ctrl + Shift + →` | Następna pozycja playlisty |
| `Ctrl + Shift + P` | Obraz w obrazie |
| `Ctrl + Shift + M` | Miniodtwarzacz |
| `Ctrl + Shift + S` | Wyłącznik czasowy |
| `Ctrl + Shift + U` | Napisy |
| `Ctrl + Shift + X` | Zamknij wyskakujące okno na wierzchu |
| `Ctrl + Shift + N` | Włącz / wyłącz wyrównywanie głośności |

### Odtwarzacz wideo

Działają, gdy witryna ma fokus, na głównym wideo strony (nawet w iframe):

| Skrót | Działanie |
|---|---|
| `Ctrl + →` / `Ctrl + ←` | Przewiń do przodu / do tyłu o 10 sekund |
| `Ctrl + ↑` / `Ctrl + ↓` | Głośniej / ciszej; powyżej 100% głośność jest wzmacniana do 300% |
| `Ctrl + ]` / `Ctrl + [` | Szybciej / wolniej (kroki 0,25×) |
| `Ctrl + \` | Normalna prędkość |
| `Ctrl + Space` | Odtwórz / wstrzymaj |
| `Ctrl + .` | Pomiń 85 sekund (czołówka) |

Działają też klawisze multimedialne klawiatury i słuchawek, nawet gdy AllStreams jest w tle (o ile strona ma wideo): **odtwórz/wstrzymaj**, **następny** (następna pozycja playlisty, w przeciwnym razie następny odcinek na stronie) i **poprzedni** (poprzednia pozycja playlisty, w przeciwnym razie 10 sekund wstecz).

### Okna

| Skrót | Działanie |
|---|---|
| `Ctrl + ,` | Ustawienia |
| `F1` | O programie |
| `Esc` | Zamknij otwarty panel / okno dialogowe / paletę, opuść pole wyszukiwania lub widok „gdzie obejrzeć” |
| `Enter` | Potwierdź (podczas zmiany nazwy playlisty) |

### Przyciski paska narzędzi

| Przycisk | Działanie |
|---|---|
| `←` `→` `⟳` `⌂` | Wstecz, dalej, odśwież, strona główna witryny |
| 🔍 Pole wyszukiwania | Szukaj we wszystkich witrynach (strzałka rozwijana pokazuje ostatnie wyszukiwania) |
| ↩ Wyniki | Powrót do wyników wyszukiwania (widoczny na stronie otwartej z wyników) |
| `‹` wybór witryny `›` | Poprzednia witryna / lista witryn / następna witryna |
| ＋ | Nowa karta |
| 📚 | Biblioteka |
| 🔖 | Zapisz tę stronę |
| ⧉ | Obraz w obrazie |
| ▣ | Miniodtwarzacz |
| 💬 | Napisy |
| 🌙 | Wyłącznik czasowy (podczas działania pokazuje pozostałe minuty) |
| ☆ / ★ | Dodaj / usuń ulubione |
| ⚙ | Ustawienia |

---

## Funkcje w szczegółach

### Bezpieczeństwo i blokowanie reklam
- **Blokowanie wyskakujących okien:** żądania otwarcia okna przez witryny są odrzucane; każde okno, które nie należy do aplikacji, jest niszczone od razu po pojawieniu się.
- **Ochrona przed przekierowaniami:** ramka główna może przechodzić tylko do własnych domen witryny (i jej wymienionych mirrorów); przekierowania reklamowe są blokowane.
- **Skrypt przeciw wyskakującym oknom:** wstrzykiwany do każdej strony i iframe; wyłącza `window.open`, `alert`, `confirm`, `prompt` i otwiera linki `target="_blank"` w miejscu.
- **Bloker reklam i trackerów:** oparty na [Ghostery adblocker](https://github.com/ghostery/adblocker) (EasyList itd.); można go wyłączyć w ustawieniach.
- **Uprawnienia:** dozwolone są tylko pełny ekran i blokada wskaźnika; powiadomienia, geolokalizacja, kamera itd. są odrzucane.

### Wyszukiwanie w wielu witrynach
- Najpierw przeszukiwane są ulubione, a potem wszystkie inne włączone witryny, zaczynając od tych, które na tym komputerze działają najlepiej: jak często witryna odpowiadała, czy miała wyniki i jak szybko, na podstawie wcześniejszych wyszukiwań (najnowsze liczą się najbardziej). Najedź na nazwę witryny, aby zobaczyć jej liczby.
- Liczbę witryn przeszukiwanych jednocześnie można ustawić (1–32, domyślnie 6; zmiana dotyczy też trwającego wyszukiwania).
- Na ekranie wyszukiwania można wybrać grupy do przeszukania.
- Wyniki mogą być pokazywane **według witryny** lub **łączone według tytułu**.
- Powtórzenie wyszukiwania od razu pokazuje jego wyniki. Ostatnich 30 wyszukiwań jest wyświetlanych na ekranie wyszukiwania; kliknij jedno, aby wrócić do jego wyników. Przy włączonym **Zapamiętuj wyszukiwania** (Ustawienia → Prywatność i bezpieczeństwo, domyślnie włączone) ostatnie 20 zakończonych wyszukiwań wraz z wynikami zostaje zachowanych po zamknięciu aplikacji; wyłączenie tej opcji lub „Wyczyść” je usuwa.
- **Powrót do wyników:** strona otwarta z wyników pokazuje „↩ Wyniki” na pasku narzędzi, a `Alt+←` na jej pierwszej stronie również tam wraca: wyniki, filtry i pozycja przewinięcia takie, jakie je zostawiłeś.
- Kliknij wynik środkowym przyciskiem lub z `Ctrl`, aby otworzyć go w nowej karcie i mieć wyniki dalej przed sobą.
- Wyszukiwanie można zatrzymać w dowolnym momencie.
- **Co jest oglądane:** puste pole wyszukiwania podpowiada zaznaczoną nazwę filmu lub serialu otwartego na stronie: Enter szuka go na innych stronach, pisanie go zastępuje.
- **Filtry:** zakres lat dotyczy dopasowań z TMDB i wyników z witryn, których tytuł zawiera rok (wyniki bez roku pozostają widoczne); typ (film / serial) i gatunek filtrują dopasowania z TMDB.
- **Gdzie obejrzeć:** kliknij dopasowanie z TMDB, aby wyświetlić witryny, które mają ten film, aktualizowane na żywo podczas wyszukiwania. Najpierw dokładne dopasowania (ten sam tytuł, rok ± 1), z ulubionymi na początku; potem inne lata (remaki, oznaczone „inny rok”) i kontynuacje (tytuł zaczynający się od tytułu filmu, oznaczone „powiązane”).
- **Oficjalne serwisy:** widok „Gdzie obejrzeć” pokazuje też serwisy streamingowe, które oferują tytuł w Twoim kraju (abonament, za darmo, z reklamami, wypożyczenie, zakup), z linkiem do TMDB. Dane pochodzą z JustWatch przez TMDB; kraj jest brany z ustawienia regionu w systemie. Wymaga własnego klucza TMDB; można wyłączyć w ustawieniach.
- Każdy wynik można dodać z jego menu do listy Do obejrzenia później lub do playlisty.

### Odkrywaj
- Biblioteka → Odkrywaj: Dla Ciebie (propozycje na podstawie tego, co oglądałeś), Na czasie, Popularne, Nowe i Najwyżej oceniane, dla filmów lub seriali, z filtrem gatunku. Wymaga własnego klucza TMDB.
- Kliknij tytuł, aby zobaczyć, gdzie go obejrzeć.

### Seriale
- Strony odcinków są rozpoznawane (S02E05, „sezon 2 odcinek 5”...), a serial pojawia się w Biblioteka → Seriale z ostatnio obejrzanym odcinkiem i linkiem do następnego.
- **Nowe odcinki:** z kluczem TMDB obserwowane seriale są sprawdzane kilka razy dziennie. Gdy wyemitowano odcinek nowszy niż ten, do którego doszedłeś, zostaje oznaczony jako „Nowy” w Biblioteka → Seriale, a powiadomienie pojawia się jeden raz. Można wyłączyć w ustawieniach.
- **Kalendarz premier:** Biblioteka → Kalendarz pokazuje dzień po dniu odcinki obserwowanych seriali wydane w ostatnim tygodniu i te zaplanowane na najbliższe dwa miesiące (dane TMDB, korzysta ze sprawdzania nowych odcinków). Wydany odcinek otwiera się tam, gdzie skończyłeś.

### Napisy
- `Ctrl+Shift+U` lub 💬: wczytaj lokalny plik `.srt` / `.vtt` albo wyszukaj w [OpenSubtitles](https://www.opensubtitles.com/consumers) z własnym kluczem API i wyświetl napisy na wideo strony, nawet w iframe. Synchronizację czasu można przesunąć.

### Oglądaj dalej i historia
- Strony filmów/odcinków (nie strona główna ani strony wyszukiwania witryny) są zapisywane z tytułem i obrazem okładki (`og:image`).
- Główne wideo strony (dłuższe niż minuta, nawet w iframe) jest wykrywane, a jego pozycja zapisywana co 5 sekund.
- Gdy strona zostanie ponownie otwarta, a zapisana pozycja przekracza 30 sekund, wideo przewija się do niej i pojawia się komunikat „Wznawianie od …”.
- Historię można wyłączyć w ustawieniach i wyczyścić pojedynczo lub w całości.

### Statystyki oglądania
- Biblioteka → Statystyki: czas oglądania w tym tygodniu i łącznie, ukończone filmy, seria dni, wykres słupkowy ostatnich 7 dni i najczęściej oglądane witryny.
- Liczone tylko podczas odtwarzania wideo i przy włączonej historii; przechowywane wyłącznie na tym komputerze (`stats.json`, uwzględniany w kopiach zapasowych) i można je wyczyścić.

### Paleta poleceń
- `Ctrl+P` otwiera pole wyszukiwania obejmujące wszystko: polecenia, witryny (najpierw ulubione), playlisty, listę Do obejrzenia później, ostatnią historię i profile.
- Dopasowanie przybliżone („vmt” znajduje Vumeto), akcenty są ignorowane; pierwszy wiersz zawsze proponuje „Szukaj we wszystkich witrynach: …”.
- `↑` `↓` do poruszania się, `Enter` do uruchomienia, `Esc` do zamknięcia.

### Biblioteka i playlisty
- **Oglądaj dalej:** niedokończone pozycje.
- **Do obejrzenia później:** zapisane pozycje.
- **Historia:** każda odwiedzona strona z treścią.
- **Playlisty:** pozycje z dowolnej witryny; tworzenie, zmiana nazwy, usuwanie, zmiana kolejności przeciąganiem. Podczas odtwarzania z playlisty skróty przenoszą do poprzedniej/następnej pozycji.
- **Watchlista:** zaimportuj eksport CSV swojej watchlisty z Letterboxd, IMDb lub Trakt (odczytywane są kolumny tytułu i roku, duplikaty są pomijane). Kliknij tytuł, aby wyszukać go na wszystkich witrynach w widoku „Gdzie obejrzeć”.

### Witryny
- **Ponad 480 witryn** pogrupowanych jako filmy i seriale, anime, kreskówki, dramy azjatyckie, telewizja na żywo, sport na żywo, powtórki sportowe, klasyka, archiwa filmowe, kino niezależne, wspólne oglądanie i inne.
- Grupy lub pojedyncze witryny można wyłączyć w ustawieniach.
- **Przy starcie otwórz:** pierwszą ulubioną, ostatnią witrynę, ostatnią stronę lub pierwszą witrynę z listy.
- **Lista aktualizuje się sama:** zainstalowane aplikacje co 6 godzin pobierają `src/data/sites.js` z GitHuba (odczytywany jako dane, nigdy nie uruchamiany, sprawdzany wpis po wpisie) i od razu używają nowej listy, bez ponownego uruchamiania; nowa wersja nie jest potrzebna.
- **Cotygodniowe sprawdzanie:** w każdy poniedziałek workflow GitHub Actions porównuje listę z [fmhy.net/video](https://fmhy.net/video), sprawdza każdą witrynę i otwiera pull request, który dodaje nowe witryny, przenosi zmienione domeny i usuwa martwe.

### Sprawdzanie stanu witryn
- Uruchamiane na żądanie z ustawień lub automatycznie raz dziennie (1 minutę po starcie).
- Sprawdza każdą witrynę w osobnej sesji z 24 równoległymi żądaniami: **działa**, **nie działa** lub **przeniesiona** (przekierowuje do obcej domeny).
- Witryny za weryfikacją Cloudflare są uznawane za działające.
- Przeniesioną witrynę można przełączyć na nową domenę jednym kliknięciem.
- Obok każdej strony widać czas odpowiedzi (z przekierowaniami): zielony poniżej 1 s, pomarańczowy powyżej 3 s. Strony niedostępne lub przeniesione można wyłączyć jednym kliknięciem, z możliwością cofnięcia przez 10 sekund.

### Odtwarzacz
- **Obraz w obrazie:** natywny PiP dla głównego wideo strony; gdy witryna odmawia, używany jest miniodtwarzacz.
- **Miniodtwarzacz:** okno zmniejsza się do rogu ekranu i pozostaje na wierzchu; naciśnij ponownie, aby przywrócić.
- **Sterowanie klawiaturą:** przewijanie, głośność, prędkość i odtwarzanie/wstrzymanie głównego wideo (zobacz [Odtwarzacz wideo](#odtwarzacz-wideo)).
- **Wzmocnienie głośności:** przy 100% `Ctrl+↑` idzie dalej do 125%, 150%… aż do 300% przez Web Audio; `Ctrl+↓` najpierw cofa wzmocnienie. Odtwarzacze, które strumieniują z innego adresu bez zgody na to (CORS), pozostają nietknięte, bo wzmocnienie by je wyciszyło; informuje o tym komunikat.
- **Wyrównywanie głośności:** Ustawienia → Odtwarzanie → Wyrównuj głośność (lub `Ctrl+Shift+N`) przepuszcza wideo przez kompresor: ciche dialogi głośniej, wybuchy ciszej. Domyślnie wyłączone.
- **Pomijanie czołówek:** przycisk „Pomiń czołówkę” (streszczenie, napisy końcowe) samej witryny jest klikany automatycznie; `Ctrl+.` ręcznie przewija o 85 sekund. Można to wyłączyć w ustawieniach.
- **Zamykanie wyskakujących okien:** okna, które strona otwiera sama (powitanie, Discord / Telegram, nowa domena, komunikaty o blokerze reklam), są zamykane ich własnym przyciskiem zamknięcia; okna otwarte przez Ciebie, odtwarzacz i pola wyszukiwania pozostają nietknięte, a linki prowadzące na zewnątrz nigdy nie są klikane. Można wyłączyć w ustawieniach. `Ctrl+Shift+X` (także w palecie poleceń) ręcznie zamyka wyskakujące okno na wierzchu, nawet takie, które automatyczne sprawdzanie zostawia w spokoju; jeśli jego przycisk zamknięcia nic nie robi, okno zostaje ukryte. Warstwa nałożona na wideo (reklama lub komunikat nad odtwarzaczem) też jest zamykana jej własnym przyciskiem; elementów sterujących odtwarzacza nigdy się nie dotyka.
- **Klawisze multimedialne:** odtwórz/wstrzymaj, następny i poprzedni na klawiaturze lub w słuchawkach (zobacz [Odtwarzacz wideo](#odtwarzacz-wideo)).
- **Automatycznie następny odcinek:** pod koniec strona i ramki jej odtwarzacza są przeszukiwane pod kątem linku „następny odcinek”; przejście następuje po 10-sekundowym odliczaniu, które można anulować lub pominąć („Odtwórz teraz”). Na stronach odcinków odliczanie zaczyna się podczas napisów końcowych: domyślnie 60 sekund przed końcem (Ustawienia → Odtwarzanie → Odliczanie do następnego odcinka: na samym końcu, 30, 60, 90 lub 120 sekund); inne filmy czekają na ostatnie 15 sekund. Gdy strona nie ma linku do następnego odcinka, jego adres jest odgadywany z bieżącego (numer odcinka + 1) i proponowany tylko wtedy, gdy witryna na niego odpowiada. Wyjście w trakcie napisów nadal zalicza odcinek jako obejrzany. Można to wyłączyć w ustawieniach.
- **Wyłącznik czasowy:** 15, 30, 45, 60, 90 lub 120 minut albo „Po zakończeniu tego filmu”; „+10 min” go przedłuża. Powiadomienie pojawia się minutę wcześniej. Po upływie czasu wideo jest wstrzymywane i opuszczany jest pełny ekran albo aplikacja się zamyka (ustawienie). Automatyczny następny odcinek jest wstrzymany, gdy wyłącznik czeka na koniec filmu, oraz przez 5 minut po jego zadziałaniu.

### Karty
- `Ctrl+T` lub ＋ otwiera nową kartę z bieżącą witryną; kliknięcie środkowym przyciskiem lub z `Ctrl` wyniku wyszukiwania, pozycji biblioteki albo serialu otwiera je w nowej karcie. Maksymalnie 10 kart.
- Przy więcej niż jednej karcie pod paskiem narzędzi pojawia się pasek kart: kliknij, aby przełączyć, środkowy przycisk lub ✕, aby zamknąć (`Ctrl+W`), `Ctrl+Tab` / `Ctrl+Shift+Tab`, aby przechodzić między nimi. Przy jednej karcie okno wygląda jak dotąd.
- Opuszczenie karty wstrzymuje jej wideo. Wszystko inne (kontynuacja oglądania, historia, napisy, następny odcinek, pomijanie intro) dotyczy karty na wierzchu.
- Każda karta przechodzi tylko do domen własnej witryny.

### Linki allstreams://
- Menu zapisywania 🔖 ma **Kopiuj link AllStreams**: `allstreams://open?url=…`. Otwarty w przeglądarce lub czacie na komputerze z AllStreams, otwiera stronę w nowej karcie.
- Także `allstreams://search?q=…` (szukaj we wszystkich witrynach) i `allstreams://film?title=…&year=…&type=movie|tv&id=<TMDB id>` („gdzie obejrzeć”).
- Otwierają się tylko strony witryn z listy; witryna ukryta przez kontrolę rodzicielską — nie.

### Sieć
- **Bezpieczny DNS:** Ustawienia → Sieć → Bezpieczny DNS (DNS przez HTTPS): Cloudflare, Google, Quad9, AdGuard (blokuje też domeny reklamowe) lub własny adres DNS-over-HTTPS. Adresy witryn są wtedy sprawdzane w sposób szyfrowany, co omija blokady DNS dostawcy internetu. Dotyczy od razu całej aplikacji.
- **Proxy:** `scheme://host:port` z http, https, socks4 lub socks5 (na przykład Tor pod `socks5://127.0.0.1:9050`). Przenosi ruch witryn, wyszukiwania, sprawdzania witryn, TMDB i aktualizacji. Puste = połączenie bezpośrednie.

### Zdalne sterowanie (MCP)
- Ustawienia → Sieć → **Zdalne sterowanie (MCP)** uruchamia wbudowany serwer [MCP](https://modelcontextprotocol.io), dzięki czemu Claude (Claude Code, Claude Desktop) lub dowolny inny klient MCP może sterować aplikacją: „znajdź Diunę i ją odtwórz”, „pauza”, „ile zostało z tego odcinka?”.
- Połączenie odbywa się przez **HTTPS**, z certyfikatem utworzonym na tym komputerze (`mcp-cert.pem` w folderze danych; jego odcisk SHA-256 jest widoczny w ustawieniach w sekcji „Certyfikat”). Claude Code musi mu ufać przez `NODE_EXTRA_CA_CERTS`.
- **Kopiuj polecenie Claude Code** kopiuje dwa wiersze, na przykład w systemie Linux / macOS:
  `export NODE_EXTRA_CA_CERTS="$HOME/.config/allstreams/mcp-cert.pem"`
  `claude mcp add --transport http allstreams https://127.0.0.1:7884/mcp --header "Authorization: Bearer <token>"`
  Umieść pierwszy wiersz w profilu powłoki (`~/.bashrc`, `~/.zshrc`; w systemie Windows jest to wiersz `setx`, uruchamiany raz), otwórz nowy terminal i uruchom drugi wiersz. Jeśli już używasz `NODE_EXTRA_CA_CERTS` dla innego certyfikatu, umieść oba certyfikaty w jednym pliku.
- Narzędzia:

  | Narzędzie | Co robi |
  |---|---|
  | `search` | Przeszukuje wszystkie witryny i zwraca znalezione strony (tytuł, witryna, URL) |
  | `open` | Otwiera stronę z wyników / biblioteki lub witrynę po nazwie; opcjonalnie w nowej karcie |
  | `tabs` | Wyświetla, przełącza, otwiera i zamyka karty |
  | `player` | Odtwarzanie, pauza, przewijanie, głośność (ze wzmocnieniem), prędkość, następny odcinek, obraz w obrazie, miniodtwarzacz |
  | `now_playing` | Aktywna karta: witryna, tytuł, adres, sezon / odcinek, pozycja i czas trwania |
  | `library` | Kontynuuj oglądanie, obejrzyj później, seriale (z adresem następnego odcinka), historia, playlisty |
  | `subtitles` | Przeszukuje OpenSubtitles (Twój klucz), wyświetla napisy na wideo, wyłącza je |
  | `sleep_timer` | Uruchamia wyłącznik czasowy, ustawia „koniec tego wideo”, anuluje go lub odczytuje |
- **Bezpieczeństwo:** domyślnie wyłączone. Nasłuchuje tylko na `127.0.0.1`, przez TLS; każde żądanie wymaga tokenu (**Nowy token** go zastępuje), musi wskazywać ten komputer jako hosta i nie może pochodzić ze strony internetowej (żądania przeglądarki są odrzucane). Otwierają się tylko witryny z listy, nigdy dowolny adres; grupy ukryte przez kontrolę rodzicielską są pomijane w każdej odpowiedzi i nie da się ich otworzyć; ustawień, profili ani PIN-u nie można w ten sposób zmienić. Każde polecenie wyświetla powiadomienie w aplikacji.
- Z innego komputera: przekieruj port przez SSH (`ssh -L 7884:127.0.0.1:7884 <this computer>`) i użyj tam tego samego polecenia.

### Synchronizacja listy anime
- Ustawienia → Wyszukiwanie i usługi → Synchronizacja listy anime: połącz AniList i / lub MyAnimeList. Gdy odcinek na witrynie z grupy **Anime** zostanie obejrzany do końca (lub opuszczony podczas napisów, by przejść do następnego), zostaje oznaczony na Twojej liście jako obejrzany: postęp tylko rośnie, ukończony serial pozostaje nietknięty, a ostatni odcinek oznacza go jako ukończony.
- Serial jest dopasowywany ściśle po tytule i sezonie; gdy dopasowanie nie jest pewne, nic się nie zmienia.
- Każda usługa wymaga identyfikatora klienta API: AniList na anilist.co/settings/developer (adres przekierowania `https://anilist.co/api/v2/oauth/pin`), MyAnimeList na myanimelist.net/apiconfig (typ „other”, adres przekierowania `http://localhost/allstreams`). Logowanie odbywa się w małym oknie aplikacji.
- Tokeny zostają na tym komputerze (`accounts.json`, zaszyfrowane systemowym pękiem kluczy, jeśli jest dostępny) i nie trafiają do kopii zapasowych ani pliku synchronizacji.

### Profile
- Każdy profil ma własne ulubione, bibliotekę, historię, ustawienia i **osobną sesję przeglądarki** (ciasteczka, logowania do witryn).
- Profile można tworzyć, zmieniać ich nazwy i usuwać w ustawieniach; przełączenie uruchamia aplikację ponownie.
- Przy więcej niż jednym profilu nazwa aktywnego profilu pojawia się w tytule okna.

### Kontrola rodzicielska
- Ustawienia → Kontrola rodzicielska: ustaw 4–8-cyfrowy PIN dla bieżącego profilu. Przechowywany jest tylko solony skrót scrypt.
- Podczas blokady: ustawienia (a więc także usuwanie profilu i przywracanie kopii zapasowej) wymagają PIN-u, wybrane grupy witryn są wszędzie ukryte (lista, menu, wyszukiwanie, paleta), a DevTools są wyłączone.
- Opcjonalnie: pytaj o PIN przy otwieraniu tego profilu (dla profilu rodzica).
- Po 5 błędnych próbach okno PIN-u czeka 30 sekund. „Zablokuj teraz” ponownie blokuje po odblokowaniu.

### Motywy
- Ustawienia → Motyw: systemowy, ciemny lub jasny. Dotyczy od razu wszystkich okien; „systemowy” na bieżąco podąża za ustawieniem systemu operacyjnego.

### TMDB
- Wpisz w ustawieniach własny klucz API [TMDB](https://www.themoviedb.org/settings/api) (klucz v3 lub token odczytu v4), aby przy każdym wyszukiwaniu widzieć plakat, rok, ocenę, gatunki i opis dla maksymalnie 12 filmów/seriali. Pozostaw puste, aby wyłączyć TMDB.
- Dopasowania z TMDB włączają filtr gatunku i widok „gdzie obejrzeć”; nazwy gatunków są w języku aplikacji.

### Języki
Arabski, czeski, niemiecki, grecki, angielski, hiszpański, perski, francuski, hindi, węgierski, indonezyjski, włoski, japoński, koreański, niderlandzki, polski, portugalski, rumuński, rosyjski, szwedzki, tajski, turecki, ukraiński, wietnamski, chiński uproszczony i chiński tradycyjny. Zmiana języka nie wymaga ponownego uruchomienia.

---

## Instalacja

Pobierz pakiet dla swojego systemu z [najnowszego wydania](https://github.com/tanaydin/AllStreams/releases/latest):

| Platforma | Pakiet |
|---|---|
| Linux | `AllStreams-<version>-linux-x86_64.AppImage` lub `.deb` |
| Windows | `AllStreams-<version>-win-setup-x64.exe` (instalator; także arm64) lub `-win-portable.exe` |
| macOS | `AllStreams-<version>-mac-arm64.dmg` (Apple silicon) lub `-mac-x64.dmg` (Intel) |

macOS z Homebrew:

```bash
brew install --cask tanaydin/allstreams/allstreams
```

Windows ze Scoop lub winget:

```powershell
scoop bucket add allstreams https://github.com/tanaydin/scoop-allstreams
scoop install allstreams

winget install tanaydin.AllStreams
```

Linux AppImage:

```bash
chmod +x AllStreams-*-linux-x86_64.AppImage
./AllStreams-*-linux-x86_64.AppImage
```

Aplikacja dla macOS nie jest jeszcze notaryzowana: jeśli macOS zgłasza, że jest uszkodzona, uruchom raz `xattr -dr com.apple.quarantine /Applications/AllStreams.app`.

---

## Aktualizacje

- Przy starcie i raz dziennie aplikacja pyta GitHuba o najnowsze wydanie (można to wyłączyć w Ustawienia → Aktualizacje; „Sprawdź aktualizacje” tam, w oknie O programie i w menu sprawdza od razu). Okno pokazuje informacje o wydaniu i oferuje Aktualizuj / Później / Pomiń tę wersję / Strona pobierania.
- **Instalator Windows i AppImage dla Linuksa** pobierają aktualizację w tle i instalują ją przy ponownym uruchomieniu.
- **macOS, `.deb` i przenośny `.exe`** też aktualizują się w aplikacji: nowy pakiet jest pobierany; aplikacja macOS i `.exe` są podmieniane po zamknięciu aplikacji i uruchamiane ponownie (w folderze bez prawa zapisu system prosi o hasło administratora; aplikacja uruchomiona prosto z Pobranych jest instalowana w Aplikacjach), a `.deb` jest instalowany po podaniu hasła w oknie systemu. Jeśli aktualizacji nie da się zainstalować, aplikacja proponuje Spróbuj ponownie lub stronę pobierania; z Homebrew możesz też uruchomić `brew upgrade --cask allstreams`.
- **Lista witryn** aktualizuje się na każdej platformie bez nowej wersji (zobacz [Witryny](#witryny)).

---

## Rozwój i budowanie

Wymagania: Node.js 20+ i npm. Przed wysłaniem pull requesta przeczytaj [CONTRIBUTING.md](../CONTRIBUTING.md).

```bash
npm install          # install dependencies
npm start            # run in development mode

npm run dist         # package for the current platform
npm run dist:linux   # AppImage + deb
npm run dist:win     # NSIS + portable
npm run dist:mac     # dmg
```

Wynik trafia do `dist/`; ikona aplikacji to `build/icon.png`.

### Testy

```bash
npm test             # unit tests (node --test)
npm run test:e2e     # end-to-end smoke test in Electron, network blocked, temporary data folder
```

Na Linuksie bez ekranu uruchom test end-to-end poleceniem `xvfb-run -a npm run test:e2e`.

GitHub Actions (`.github/workflows/build.yml`) uruchamia oba zestawy testów, a następnie buduje pakiety dla Linuksa, Windows i macOS. Push do `main` publikuje wydanie, gdy wersja w `package.json` nie ma jeszcze tagu `v<wersja>` (podnieś wersję, aby wydać); wypchnięcie tagu `v*` również publikuje wydanie. Informacje o wydaniu pochodzą z komunikatu commita „Release x.y.z” i commitów od poprzedniego tagu (`scripts/release-notes.sh`), a następnie aktualizowane są tap Homebrew, bucket Scoop i winget ([packaging/README.md](../packaging/README.md)).

`.github/workflows/sites.yml` uruchamia cotygodniowe sprawdzanie listy witryn (`node scripts/site-report.js`; dodaj `--apply`, aby edytować listę lokalnie).

### Zmienne środowiskowe

| Zmienna | Opis |
|---|---|
| `ALLSTREAMS_GA_ID` | Identyfikator pomiaru Google Analytics 4 (opcjonalnie) |
| `ALLSTREAMS_GA_SECRET` | Klucz tajny API GA4 Measurement Protocol (opcjonalnie) |
| `ALLSTREAMS_USER_DATA` | Użyj innego folderu danych (używane przez testy) |

Jeśli obie są puste, analityka jest całkowicie wyłączona, a użytkownik nigdy nie jest pytany. Można je też przechowywać w `src/data/analytics.local.json` (`{ "measurementId": "…", "apiSecret": "…" }`), który git ignoruje; w CI pochodzą z sekretów `ALLSTREAMS_GA_ID` i `ALLSTREAMS_GA_SECRET`.

---

## Folder danych, synchronizacja i kopia zapasowa

Wszystkie dane znajdują się w folderze danych użytkownika (wspólnym dla wersji deweloperskiej i spakowanej):

| Platforma | Lokalizacja |
|---|---|
| Linux | `~/.config/allstreams/` |
| Windows | `%APPDATA%\allstreams\` |
| macOS | `~/Library/Application Support/allstreams/` |

Pliki profilu: `settings.json`, `favorites.json`, `library.json`, `history.json`, `stats.json`, `series.json`, `searches.json` (zapamiętane wyszukiwania), `accounts.json` (logowanie do AniList / MyAnimeList, nigdy nie synchronizowane ani nie kopiowane).
Pliki globalne: `profiles.json` (profile i skróty ich PIN-ów kontroli rodzicielskiej), `site-list.json` (lista witryn pobrana z GitHuba), `site-health.json`, `site-overrides.json` (domeny przeniesionych witryn), `search-templates.json` (pamięć podręczna szablonów wyszukiwania), `sync.json` (folder synchronizacji tego komputera), `analytics-id.json`, `mcp.json` (token zdalnego sterowania tego komputera), `mcp-cert.pem` / `mcp-key.pem` (jego certyfikat HTTPS i klucz prywatny, utworzone na tym komputerze).
Profil domyślny używa samego folderu; pozostałe profile znajdują się w `profiles/<id>/`.

**Synchronizacja:** Ustawienia → Dane i synchronizacja → Wybierz folder…: na każdym komputerze wybierz folder, który Dropbox, iCloud Drive, OneDrive, Syncthing lub podobna usługa utrzymuje w synchronizacji. Ulubione, biblioteka, historia, seriale, statystyki i ustawienia aktywnego profilu są tam zapisywane przy każdej zmianie jako `AllStreams-sync.json` (inne profile: `AllStreams-sync-<name>.json`). Gdy komputer znajdzie nowsze dane zapisane przez inny, pyta, czy je wczytać (aplikacja uruchomi się ponownie), czy zachować własne. Ostatnia witryna i strona pozostają osobne dla każdego komputera.

**Kopia zapasowa:** Ustawienia → Dane i synchronizacja → Kopia zapasowa → Eksportuj… / Importuj…. Ustawienia, ulubione, biblioteka, historia i statystyki aktywnego profilu są zapisywane do `allstreams-backup-YYYY-MM-DD.json`. Import wymaga potwierdzenia i uruchamia aplikację ponownie.

---

## Prywatność

- Do anonimowych statystyk użytkowania używany jest **Google Analytics 4**. Jest to **opcjonalne**: domyślnie włączone i można je w każdej chwili wyłączyć w ustawieniach. Wersje zbudowane bez danych GA4 nigdy niczego nie wysyłają.
- Wysyłane są: nazwy zdarzeń i ogólne wartości (nazwa strony, wersja, język, platforma) z losowym identyfikatorem klienta (UUID). Po dwóch minutach rzeczywistego odtwarzania film jest wysyłany raz jako odsłona strony o tytule **„Tytuł filmu (rok)”** (rok pochodzi ze strony lub z TMDB, jeśli ustawiono klucz), za każdym razem z nowym losowym identyfikatorem i stałym adresem zamiast prawdziwego, dzięki czemu tytuły można policzyć, ale nigdy powiązać z Tobą ani ze sobą.
- **Kraj:** pobierany z ustawienia regionu systemu (na przykład `PL`), nie z adresu IP; wysyłany ze zdarzeniami użycia i raportami błędów, nigdy z tytułami filmów.
- **Raporty błędów** podlegają tej samej zgodzie: nieobsłużone błędy i awarie procesów są wysyłane jako zdarzenia `app_error` z typem błędu, jego pierwszym wierszem oczyszczonym ze ścieżek plików, adresów, adresów e-mail i identyfikatorów, miejscem w kodzie aplikacji, w którym wystąpił, wersją i platformą. Ten sam błąd jest wysyłany raz na uruchomienie, maksymalnie 10 na uruchomienie.
- Żądania analityczne używają własnej sesji, oddzielnej od blokera reklam chroniącego witryny.
- **TMDB** (tylko z własnym kluczem): wyszukiwany tekst, nazwy obserwowanych seriali (aby znaleźć nowe odcinki) i oglądany tytuł (dla oficjalnych serwisów) trafiają do TMDB, jak w każdej aplikacji korzystającej z TMDB.
- Adresy URL i wyszukiwane frazy **nigdy** nie są wysyłane do statystyk. Zapamiętane wyszukiwania, historia oglądania i statystyki pozostają na tym komputerze i można je wyłączyć w ustawieniach.
- **AniList / MyAnimeList** (tylko po ich połączeniu): nazwa serialu anime i odcinek, który skończyłeś oglądać, trafiają do tej usługi, aby zaktualizować Twoją listę.

---

## Dodawanie witryny

Dopisz wiersz do `src/data/sites.js`:

```js
{ group: "movies", name: "ExampleSite", url: "https://example.site/", domains: ["example.site", "example-mirror.to"] },
```

- `group`: identyfikator grupy; jej wyświetlana nazwa to klucz `group_<id>` w plikach językowych.
- `domains`: sama witryna i jej domeny lustrzane; nawigacja jest dozwolona tylko do nich.

Po wypchnięciu zmiany do `main` zainstalowane aplikacje otrzymają nową witrynę w ciągu sześciu godzin, bez nowego wydania.

---

## Dodawanie języka

1. Skopiuj `src/locales/en.json` do `src/locales/<code>.json`.
2. Przetłumacz wartości (klucze pozostaw bez zmian).
3. Uruchom aplikację ponownie; język pojawi się automatycznie w ustawieniach.

---

## Licencja

MIT, zobacz [LICENSE](../LICENSE).

> AllStreams jest tylko przeglądarką; nie hostuje ani nie rozpowszechnia żadnych treści. Za treści i ich legalność odpowiadają wymienione witryny stron trzecich. Użytkownicy są odpowiedzialni za przestrzeganie prawa obowiązującego w ich kraju.
