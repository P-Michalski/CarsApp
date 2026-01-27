# Cars App

Aplikacja typu Full-Stack do zarządzania kolekcją samochodów, zbudowana w oparciu o nowoczesny frontend w React oraz solidny backend w .NET 8 (Clean Architecture).

## Technologie

### Frontend (`/Cars`)
Aplikacja SPA zbudowana przy użyciu:
- **React 19** + **Vite** - szybki i nowoczesny silnik aplikacji.
- **TailwindCSS v4** - stylizacja utility-first.
- **shadcn.ui** - komponenty UI (Dialogi, Dropdowny itd.).
- **Lottie** - animacje.
- **react-router-dom** - routing po stronie klienta.
- **axios** - komunikacja z API.
- **sonner** - powiadomienia (toasty).

### Backend (`/CarsWebApplication`)
REST API zbudowane w architekturze Clean Architecture:
- **.NET 8 Web API**
- **Clean Architecture** (podział na warstwy: API, Application, Domain, Infrastructure).
- **Entity Framework Core** + **SQLite** - baza danych.
- **JWT Authentication** - bezpieczne logowanie użytkowników.
- **Swashbuckle.AspNetCore** - dokumentacja API.

## Uruchomienie projektu

### Wymagania wstępne
- Node.js (v18+)
- .NET SDK 8.0

### 1. Uruchomienie Backendu

Przejdź do katalogu API i uruchom serwer:

```bash
cd CarsWebApplication/Cars.API
dotnet run
```
Backend domyślnie wystartuje na porcie skonfigurowanym w `launchSettings.json` (zazwyczaj `http://localhost:5000` lub `https://localhost:7001`). Dostępny będzie również Swagger UI.

### 2. Uruchomienie Frontendu

W nowym terminalu przejdź do katalogu aplikacji klienckiej:

```bash
cd Cars
npm install
npm run dev
```
Aplikacja będzie dostępna pod adresem wskazanym przez Vite (zazwyczaj `http://localhost:5173`).

## Struktura Projektu

- **`Cars/`** - Kod źródłowy aplikacji frontendowej.
  - `src/` - komponenty, strony i logika React.
  - `public/` - zasoby statyczne.
- **`CarsWebApplication/`** - Rozwiązanie backendowe .NET.
  - `Cars.API` - warstwa prezentacji (kontrolery).
  - `Cars.Application` - logika biznesowa (CQRS, serwisy).
  - `Cars.Domain` - encje domenowe (Samochód, Użytkownik).
  - `Cars.Infrastructure` - dostęp do danych i implementacja serwisów zewnętrznych.

## Główne Funkcjonalności

- Przeglądanie listy samochodów.
- Dodawanie, edycja i usuwanie wpisów (CRUD).
- Rejestracja i logowanie użytkowników.
- Responsywny i animowany interfejs użytkownika.
