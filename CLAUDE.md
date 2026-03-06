# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## Projects

| Projet | Dossier | Port |
|---|---|---|
| Frontend Angular 21 | `ecole/` | 4200 |
| Backend NestJS | `ecole-backend/` | 3000 |

---

## Frontend — `ecole/`

### Commands
```bash
npm start          # Dev server at http://localhost:4200 (hot reload)
npm run build      # Production build → dist/
npm run watch      # Build with file watching (development config)
npm test           # Run unit tests with Vitest
```

### Architecture
- **Standalone components** — no NgModules; components declare their own imports
- **Signals API** — use `signal()`, `computed()`, `effect()` for reactivity; `toSignal()`/`toObservable()` for RxJS interop
- **HttpClient** — all services use `HttpClient` + `inject()` to call the backend REST API
- **Socket.io** — `SocketService` (`core/socket.service.ts`) provides real-time updates via `on<T>(event)` Observable
- **Routing** — lazy-loaded routes in `app.routes.ts`; all pages use `loadComponent`
- **Config** — `app.config.ts` provides `provideRouter`, `provideHttpClient(withFetch())`
- **Styles** — SCSS; design system via CSS custom properties in `src/styles.scss`

### Key files
```
src/app/
  core/
    api.config.ts          # API_BASE_URL = 'http://localhost:3000'
    socket.service.ts      # Socket.io client (shared)
  models/                  # TypeScript interfaces (id: string — MongoDB ObjectId)
    classe.model.ts
    eleve.model.ts
    matiere.model.ts
    note.model.ts          # Note, BulletinMatiere, Trimestre
    planning.model.ts      # Creneau, JourSemaine
  services/                # HttpClient + WebSocket signal-based services
  components/              # Reusable: sidebar, stat-card, page-header, badge
  pages/                   # dashboard, classes-list, create-classe, classe-eleves,
                           # eleves-list, create-eleve, bulletin, matieres-list,
                           # create-matiere, ajouter-notes, planning
```

### TypeScript
Strict mode fully enabled. Target ES2022. All model IDs are `string` (MongoDB ObjectId).

### Testing
Vitest (not Karma). `.spec.ts` co-located. DOM: jsdom. Globals available without imports.

---

## Backend — `ecole-backend/`

### Commands
```bash
npm run start:dev  # Dev server with watch (port 3000)
npm run build      # Compile TypeScript → dist/
npm run seed       # Remplir la base MongoDB (remet à zéro et insère les données)
npm start          # Production (node dist/main)
```

### Architecture
- **NestJS 10** with Mongoose + MongoDB Atlas
- **5 modules** : `classes`, `eleves`, `matieres`, `notes`, `planning`
- **WebSocket** : `EventsGateway` (socket.io) — émet des événements sur chaque mutation CRUD
- **DatabaseSeeder** : auto-seed au démarrage si la base est vide
- **seed.ts** : script standalone (`npm run seed`) — vide et re-remplit la base

### Database
- **MongoDB Atlas** — URI dans `.env` (`MONGODB_URI`)
- **Mongoose schemas** avec `toJSON: { virtuals: true }` → le champ `id` (string) est exposé automatiquement

### REST API
| Ressource | Endpoints |
|---|---|
| `GET/POST /classes` | Liste / Création |
| `GET/PATCH/DELETE /classes/:id` | Lecture / Mise à jour / Suppression |
| `GET /eleves?classe_id=` | Filtrer par classe |
| `GET /notes/bulletin/:eleveId?trimestre=` | Bulletin d'un élève |
| Même pattern pour `/matieres`, `/planning` | CRUD complet |

### WebSocket events
Chaque mutation CRUD émet un événement socket : `classe:created`, `eleve:updated`, `note:deleted`, etc.
Le frontend écoute ces événements pour mettre à jour les signals en temps réel.

### Key files
```
src/
  app.module.ts            # MongooseModule.forRoot, tous les modules importés
  main.ts                  # CORS, ValidationPipe, IoAdapter (socket.io)
  database.seeder.ts       # Auto-seed au démarrage (OnApplicationBootstrap)
  seed.ts                  # Script standalone de remplissage
  gateway/
    events.gateway.ts      # WebSocketGateway — émet les événements domaine
    events.module.ts
  classes/                 # entities/ dto/ classes.service/controller/module
  eleves/
  matieres/
  notes/                   # + getBulletin(eleveId, trimestre)
  planning/
```

### .env
```
PORT=3000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.txccnfw.mongodb.net/ecole?appName=Cluster0
CORS_ORIGIN=http://localhost:4200
```

---

## Agents IA (`/.claude/agents/`)
- `component-creator` — crée des composants réutilisables dans `components/`
- `page-creator` — crée des pages routées dans `pages/`
- `service-integrator` — crée des services HTTP et les intègre dans les pages
