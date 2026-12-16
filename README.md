# Chirpy · TP 3

Chirpy utilise le backend Express du cours. Le tag `jour-2` correspond à la version du TP2. L’historique de `tp3` contient d’abord le hook avec `useEffect` et `AbortController`, puis la migration vers TanStack Query.

## Lancer le backend

Depuis le dossier qui contient `chirpy/`, dans PowerShell.

```powershell
git clone https://github.com/REACT2627/backend.git chirpy-backend
cd chirpy-backend
git switch --detach decbe63bc20b2cf119942111809790fe28feb388
git apply --check --unidiff-zero ../chirpy/backend/tp3.patch
git apply --unidiff-zero ../chirpy/backend/tp3.patch
npm ci
$env:DELAY_MS = '400'
npm run dev
```

Le patch ajoute `PATCH /posts/:id`, `DELETE /posts/:id` et `POST /posts/:id/favorite`. L’édition et la suppression vérifient côté serveur que le compte connecté est l’auteur. Les favoris sont propres à chaque compte.

## Lancer le frontend

Depuis `chirpy/`, dans un autre terminal PowerShell. Le compte ci-dessous est le compte de développement fourni avec le backend du cours.

```powershell
$session = Invoke-RestMethod -Method Post -Uri http://localhost:3001/auth/login -ContentType 'application/json' -Body '{"username":"alice","password":"alice123"}'
Set-Content -Path .env.local -Encoding utf8 -Value @('VITE_API_URL=http://localhost:3001', ('VITE_DEV_TOKEN=' + $session.token))
npm ci
npm run dev -- --strictPort
```

Ouvrir [Chirpy](http://localhost:5173/). Relancer Vite après une modification de `.env.local`. Les vérifications du frontend s’exécutent avec `npm run build` et `npm run lint`.

Les créations, likes, éditions, suppressions et favoris sont conservés quand on recharge la page. Le backend du cours garde ses données en mémoire et recharge ses données de démonstration au redémarrage. La recherche, le tri et le filtre Favoris sont calculés à partir du fil récupéré. Les abonnements du TP2 restent locaux à la page.

[Énoncé du TP3](https://github.com/REACT2627/tp3_effects) · [Backend du cours](https://github.com/REACT2627/backend)
