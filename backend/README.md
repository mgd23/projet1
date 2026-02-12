# Backend - Rendez-Vous

## Installation

1. Copier `.env.example` en `.env` et ajuster les valeurs (MONGODB_URI, JWT_SECRET, PORT).
2. Installer les dépendances et démarrer le serveur:

```bash
cd backend
npm install
npm run dev   # ou npm start
```

Le serveur écoute par défaut sur `http://localhost:3000`.

## Compte initial
Login: `secretaire`
Password: `Marseille#10` (haché en base)

## Endpoints principaux
- POST `/api/auth/login` { login, password } => { token }
- GET/POST/PUT/DELETE `/api/rvs` (JWT requis)

