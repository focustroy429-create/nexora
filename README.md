# NEXORA — starter technique

Plateforme professionnelle internationale, bilingue (FR/EN), responsive et installable en PWA.

## Prérequis
- Node.js 20 LTS ou plus récent
- npm
- PostgreSQL 16 ou plus récent
- Visual Studio Code
- Git (recommandé)

## Démarrage local
1. Décompresser le projet et ouvrir le dossier `nexora` dans VS Code.
2. Copier `backend/.env.example` vers `backend/.env` et renseigner les paramètres PostgreSQL.
3. Créer une base PostgreSQL nommée `nexora`.
4. Exécuter `database/schema.sql` dans cette base.
5. Dans un terminal à la racine :
   ```bash
   npm install
   npm run dev
   ```
6. Frontend : http://localhost:5173
7. API : http://localhost:4000/api/health

## Scripts
- `npm run dev` : lance frontend et backend
- `npm run dev:client` : frontend seul
- `npm run dev:server` : backend seul
- `npm run build` : construit le frontend
- `npm run start` : lance le backend en mode production

## PWA / hors ligne
Après la première visite en ligne, le service worker met en cache l'interface essentielle. Le mode hors ligne affiche une page de secours. Les données métier ne sont pas encore synchronisées hors ligne : cette étape nécessitera l'authentification, IndexedDB, une file d'attente idempotente et des règles de résolution des conflits.

## Sécurité
- Les mots de passe ne sont jamais stockés en clair.
- Les secrets restent dans les fichiers `.env` (jamais dans Git).
- L'API utilise Helmet, CORS configurable et une limite de requêtes.
- Avant une mise en production : HTTPS, gestion complète des sessions, validation des entrées, tests d'autorisation, sauvegardes et audit de sécurité.

## État du projet
Cette livraison est le socle initial exécutable : page d'accueil responsive, sélecteur FR/EN, API de santé, schéma PostgreSQL initial et PWA de base. Les comptes, la messagerie, la recherche et les collaborations seront développés par modules et testés avant activation.
