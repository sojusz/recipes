# Książka kucharska

Aplikacja dla osób, które nie wiedzą, co ugotować z tego, co mają w lodówce. Dodajesz składniki, wyszukujesz przepisy zawierające wybrany składnik, oglądasz szczegóły i zapisujesz ulubione.

## Funkcje

- dodawanie składników do listy (bez duplikatów, z walidacją pustego pola)
- wyszukiwanie przepisów po wybranym składniku
- strona szczegółów przepisu: zdjęcie, kategoria, lista składników z miarami, instrukcja
- ulubione przepisy zapisywane w przeglądarce
- formularz oceny przepisu z walidacją (imię, ocena 1-5, komentarz)
- informacja o ładowaniu danych oraz obsługa błędów i braku wyników

## Instalacja i uruchomienie

1. Sklonuj repozytorium: `git clone https://github.com/sojusz/recipes.git`
2. Wejdź do folderu projektu: `cd ksiazkaKucharska`
3. Zainstaluj zależności: `npm install`
4. Uruchom aplikację: `npm run dev`
5. Otwórz w przeglądarce adres wyświetlony w terminalu

Konfiguracja: klucz API nie jest potrzebny.

## Zrzuty ekranu

<img width="911" height="437" alt="image" src="https://github.com/user-attachments/assets/4f2e1013-e900-4023-8d52-8a87635f666c" />


<img width="908" height="439" alt="image" src="https://github.com/user-attachments/assets/88b24ac6-8d72-4067-95cb-14e4101fa237" />


<img width="436" height="430" alt="image" src="https://github.com/user-attachments/assets/5fd9fd8e-3e83-4659-93b8-de9a55fba838" />


## Struktura folderów

- `src/pages/` - podstrony: `Home.jsx`, `RecipeDetails.jsx`, `Favourites.jsx`
- `src/components/` - komponenty wielokrotnego użytku: `IngredientInput.jsx`, `RecipeList.jsx`, `RatingForm.jsx`
- `src/context/` - `FavouritesContext.jsx` (stan ulubionych dostępny w całej aplikacji)
- `src/App.jsx` - nawigacja, routing i stan listy składników
- `src/App.css` - style aplikacji
- `docs/` - zrzuty ekranu do dokumentacji

## Użyte biblioteki

- **React** - budowa interfejsu z komponentów
- **React Router** - podstrony bez przeładowania strony
- **Vite** - narzędzie do uruchamiania i budowania projektu

## Użyte API

- [TheMealDB](https://www.themealdb.com/api.php) - przepisy (GET)
- [JSONPlaceholder](https://jsonplaceholder.typicode.com) - testowe API do wysyłania formularza oceny (POST). Niczego nie zapisuje, to tylko demonstracja.

## Znane błędy i ograniczenia

- Darmowa wersja TheMealDB pozwala filtrować tylko po jednym składniku naraz.
- Oceny z formularza nie są zapisywane, bo JSONPlaceholder tylko udaje zapis.

## Link do działającej wersji

wersja online nie jest dostępna

## Schemat komponentów

```
App
├── nawigacja (Link)
└── Routes
    ├── Home
    │   ├── IngredientInput
    │   └── RecipeList
    ├── RecipeDetails
    │   └── RatingForm
    └── Favourites
```

`FavouriteProvider` otacza trasy i udostępnia ulubione przez Context.

## Najważniejsze komponenty

**RecipeList** (`src/components/RecipeList.jsx`) - pobiera przepisy dla jednego składnika.
```jsx
<RecipeList ingredient="chicken_breast" />
```
Trzyma stany: przepisy, ładowanie i błąd. Efekt pobiera dane ponownie za każdym razem, gdy zmieni się prop `ingredient`.

**IngredientInput** (`src/components/IngredientInput.jsx`) - pole tekstowe z przyciskiem dodającym składnik do listy. Pomija puste wartości i duplikaty.
```jsx
<IngredientInput ingredients={ingredients} onAdd={setIngredients} />
```

**FavouritesContext** (`src/context/FavouritesContext.jsx`) - udostępnia listę ulubionych oraz funkcje `toggleFavourite` (dodaj lub usuń) i `isFavourite` (czy przepis jest już ulubiony). Dane są zapisywane w `localStorage`, więc przetrwają odświeżenie strony. Context pozwala czytać te same dane na stronie szczegółów i na stronie ulubionych bez przekazywania propsów.
```jsx
const { toggleFavourite, isFavourite } = useFavourite()
```

## Co było najtrudniejsze

Najtrudniejszym wyzwaniem dla mnie był kontekst. Nauczyć się go i zaimplementować, żeby móc zrobić ulubione przepisy.

## Plany na przyszłość

- własny hook do pobierania danych (stany ładowania i błędu powtarzają się w dwóch komponentach)
- wyszukiwanie po kilku składnikach naraz
