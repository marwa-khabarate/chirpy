# Chirpy · TP4

Le TP4 du module 5 ajoute React Router et l’authentification au projet du TP3. Le tag `jour-3` repère le point de départ.

- `/feed` affiche le fil pour les comptes connectés.
- `/login` et `/register` permettent d’ouvrir une session.
- `/profile/:username` affiche les publications et les statistiques du profil.
- La session est vérifiée auprès du serveur au rechargement. Le cache des publications est vidé à chaque changement de compte.

## Démarrer en local

Depuis le dossier qui contient `chirpy/`, préparer le backend du cours dans un dossier voisin. Si le patch du TP3 y est déjà appliqué, lancer directement le backend.

```powershell
git clone https://github.com/REACT2627/backend.git chirpy-backend
cd chirpy-backend
git switch --detach decbe63bc20b2cf119942111809790fe28feb388
git apply --unidiff-zero ../chirpy/backend/tp3.patch
npm ci
$env:DELAY_MS = '400'
npm run dev
```

Dans un autre terminal, depuis `chirpy/` avec Node 22.22 ou plus récent.

```powershell
Copy-Item .env.example .env.local
npm ci
npm run dev -- --strictPort
```

Ouvrir [Chirpy](http://localhost:5173/). Les comptes de démonstration du backend incluent `alice` / `alice123` et `bob` / `bob123`. On peut aussi créer un compte depuis l’application. Le backend garde ses données en mémoire, y compris les comptes inscrits pendant la session de test.

Les vérifications se lancent avec `npm run build` et `npm run lint`.

[Énoncé du TP4](https://github.com/REACT2627/tp4) · [Backend du cours](https://github.com/REACT2627/backend)
