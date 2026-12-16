# SmartStage

Application web Full Stack de consultation et de gestion des offres de stage (TP intégrateur M117 – Architecture Web pour IA, EST Béni Mellal, Bachelor 2IADS).

**Étudiant(e) :** ELKAHF Abdelbait

## Architecture

```text
React (Vite + Tailwind v4)  ──HTTP/JSON──▶  Controller NestJS  ──▶  Service NestJS  ──▶  Prisma ORM  ──▶  MySQL
         ▲                                                                                                  │
         └──────────────────────────────────────── Réponse JSON ────────────────────────────────────────────┘
```

```mermaid
flowchart LR
  React["React (Vite + Tailwind CSS v4)<br/>localhost:5173"] -->|HTTP REST| Controller["StagesController<br/>(NestJS 11)"]
  Controller --> Service["StagesService"]
  Service --> Prisma["PrismaService<br/>(Prisma 6)"]
  Prisma -->|SQL| MySQL[("MySQL (XAMPP)<br/>smartstage.stages")]
  MySQL -->|Données| Prisma -->|JSON| React
```

- `frontend/` : React 19, Vite 8, Tailwind CSS v4 (`http://localhost:5173`)
- `backend/` : NestJS 11, Prisma 6, MySQL (`http://localhost:3000`)

## Prérequis

- Node.js 22 LTS
- pnpm 10 (`npm i -g pnpm@10`)
- XAMPP (Apache + MySQL) avec phpMyAdmin

## Installation et lancement

### 1. Création de la base de données MySQL (vide)
1. Démarrer **Apache** et **MySQL** dans XAMPP, puis ouvrir phpMyAdmin (`http://localhost/phpmyadmin`).
2. Créer uniquement une base de données **vide** nommée `smartstage` (`utf8mb4_unicode_ci`) sans créer de table manuellement.

### 2. Backend (NestJS + Prisma)
```bash
cd backend
pnpm install
cp .env.example .env                     # adapter DATABASE_URL si besoin
pnpm prisma generate                     # génère le client Prisma
pnpm prisma migrate dev --name init      # synchronise le modèle Stage et crée la table `stages`
```

Insérer les 5 offres initiales : dans phpMyAdmin → base `smartstage` → onglet **SQL**, exécuter le script [`backend/prisma/seed.sql`](backend/prisma/seed.sql) (ou via l'onglet **Insérer**).

```bash
pnpm start:dev                           # http://localhost:3000
```

### 3. Frontend (React + Vite + Tailwind CSS v4)
```bash
cd frontend
pnpm install
cp .env.example .env
pnpm dev                                 # http://localhost:5173
```

## Routes de l'API REST

| Méthode | Route | Fonctionnalité |
|---|---|---|
| `GET` | `/stages` | Liste des offres |
| `GET` | `/stages/:id` | Détails d'une offre (`404` si inexistante, `400` si id invalide) |
| `GET` | `/stages/ville/:ville` | Filtrage par ville |
| `POST` | `/stages` | Ajout d'une offre |
| `PATCH` | `/stages/:id` | Modification d'une offre |
| `DELETE` | `/stages/:id` | Suppression d'une offre |

## Captures d'écran

### Base de données, Prisma et serveur frontend

| Génération Prisma & migration | Tables MySQL dans phpMyAdmin | Démarrage Vite (`frontend`) |
|---|---|---|
| ![Prisma generate & migrate](screenshots/prisma-migrate.png) | ![Tables phpMyAdmin](screenshots/phpmyadmin-tables.png) | ![Démarrage Vite](screenshots/frontend-vite.png) |

### Interface React (consultation, recherche, filtrage et CRUD)

#### Liste des offres
![Liste des offres SmartStage](screenshots/app-liste.jpg)

#### Recherche par titre et filtrage par ville (responsive)

| Recherche par titre (`data`) | Filtrage par ville (`Rabat`) | Aucun résultat |
|---|---|---|
| ![Recherche par titre](screenshots/app-recherche.png) | ![Filtrage par ville](screenshots/app-filtre-ville.jpg) | ![Aucun résultat](screenshots/app-aucun-resultat.jpg) |

#### Détails, ajout et modification d'une offre

| Détails d'une offre | Ajout d'une offre | Modification d'une offre |
|---|---|---|
| ![Détails d'une offre](screenshots/app-details.png) | ![Ajouter une offre](screenshots/app-ajouter.png) | ![Modifier une offre](screenshots/app-modifier.png) |

## Remarques
- `frontend/src/services/stageService.mock.js` + `frontend/src/data/stages.js` : version simulée de l'étape 3.
- `frontend/src/services/stageService.js` : appels HTTP `fetch` vers l'API NestJS (étape 10).
