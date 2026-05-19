# PersonalTrainer Frontend

React-frontend till PersonalTrainerAPI. Visar och hanterar tranare, klienter och tranings-pass.

## Tech Stack

- React 19
- Vite
- TypeScript
- Tailwind CSS
- Axios (HTTP-anrop)
- React Router (routing)

## Project Structure

- **src/pages** - en sida per resurs (Trainers, Clients, Workouts) + HomePage
- **src/components** - aterbrukbara komponenter (Navbar, kort-komponenter)
- **src/lib/api.ts** - Axios-instans med base-URL fran .env
- **src/lib/types.ts** - TypeScript-typer som speglar backend-DTOs

## Setup

1. Klona repot
2. Installera dependencies:

```
npm install
```

3. Kopiera `.env.example` till `.env` och kontrollera att URL:en till backend stammer:

```
VITE_API_URL=https://localhost:7136/api
```

4. Sakerstall att backend kor (se PersonalTrainerAPI-repot)

5. Starta utvecklings-servern:

```
npm run dev
```

6. Oppna `http://localhost:5173` i webblasaren

## Build

```
npm run build
```

Output hamnar i `dist/`-mappen.

## Sidor

- **/** - Startsida med lankar
- **/trainers** - Lista och formular for tranare
- **/clients** - Lista och formular for klienter
- **/workouts** - Lista och formular for pass

## Connection till backend

All HTTP-kommunikation gar genom `src/lib/api.ts` som ar en delad Axios-instans. Felhantering sker per sida med try/catch och felmeddelanden visas i UI:t.
