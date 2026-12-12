# Informacja o danych i prywatności — OPP A2 v2.4.3 beta

Niniejsza informacja opisuje działanie sprawdzonego kodu tej wersji, nie jest certyfikatem bezpieczeństwa ani pełną polityką RODO. Kontakt z autorem: opp.a2.polska@gmail.com.

## Lokalizacja i ustawienia

Aplikacja wykorzystuje dokładną lokalizację, prędkość, kierunek, czas i dokładność pomiaru GPS do rozpoznawania przejazdu oraz obliczeń. Dane odczytywane są przez usługę GPS również przy wygaszonym ekranie, gdy czuwanie jest aktywne. W sprawdzonym kodzie nie stwierdzono wysyłania bieżących odczytów GPS do serwera projektu. Odczyty są przekazywane między usługą GPS i interfejsem na urządzeniu. Nie jest to pełny audyt bezpieczeństwa.

Ustawienia, dane tras i stan pomocniczy przejazdu są zapisywane lokalnie przez WebView. Aplikacja nie wymaga zakładania konta. Czuwanie można wyłączyć w aplikacji, a dostęp do lokalizacji cofnąć w ustawieniach Androida. Dane lokalne można usunąć przez wyczyszczenie danych aplikacji lub jej odinstalowanie (spowoduje to utratę ustawień i map).

## Internet i usługi zewnętrzne

Pobieranie danych tras używa `router.project-osrm.org` i `routing.openstreetmap.de`. Wysyłane są zdefiniowane punkty autostrady i parametry zapytania o trasę; operatorzy tych usług mogą otrzymywać IP oraz techniczne dane połączenia. Nie są to serwery prowadzone przez autora OPP A2. Pobieranie danych może wymagać ponowienia przy problemach z usługą. Po zapisaniu tras pomiar może działać bez internetu.

GitHub, BuyCoffee.to i poczta elektroniczna to odrębne usługi, które stosują własne zasady prywatności. Dobrowolne wsparcie finansowe odbywa się poza aplikacją.

## Kontakt

W przypadku zgłoszenia błędu autor otrzymuje dane zawarte w wiadomości, w tym adres nadawcy. Nie przesyłaj informacji, których nie potrzeba do rozwiązania problemu. Pytania dotyczące prywatności i usunięcia korespondencji kieruj na opp.a2.polska@gmail.com.

Dane map: [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright).
