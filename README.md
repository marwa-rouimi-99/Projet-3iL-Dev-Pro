# TMP Backend — séances 9 à 12

Node 22 recommandé. `npm run seance9` fonctionne sans dépendances. Pour Express et Prisma : `npm install` (connexion Internet nécessaire).

- S9 : `npm run seance9`
- S10 : `npm run seance10` (GET uniquement)
- S11 : `npm start` (CRUD REST). Importer TMP.postman_collection.json dans Postman. Arrêter le serveur précédent avec Ctrl+C avant de changer de séance.
- S12 : créer une base MySQL `tmp`, copier `.env.example` vers `.env`, renseigner les identifiants. `npx prisma validate`, `npm run db:migrate`, `npm run db:generate`, `npm run db:check`. Branche Git suggérée par le cours : `feature/prisma-init`.

Prisma 6.19 est choisi pour conserver la configuration classique du cours. Le schéma inclut les exercices Subject, Message, dates et relation. La migration doit être générée sur votre MySQL. L'API REST reste en mémoire : le CRUD Prisma est une étape ultérieure. Aucun secret réel ni node_modules fourni. Les données de démonstration sont fictives. Les réponses DELETE 204 n'ont pas de corps conformément à HTTP.

Tests HTTP : GET /teachers (200), POST avec nom/prenom (201), PUT /teachers/1 (200), DELETE /teachers/1 (204), GET /teachers/999 (404), POST {} (400). Réinitialiser le serveur pour retrouver les données initiales.
