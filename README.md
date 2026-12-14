# Chirpy

Mini réseau social du TP 1 de React, construit avec Vite, React et TypeScript.

```sh
npm ci
npm run dev
```

Vérifications locales avec `npm run build` et `npm run lint`.

## Le TP

- Les exercices A1 à A7 sont dans `src/exercices/`.
- `src/data/seed.ts` contient les trois profils et les cinq posts fictifs du fil. Un post contient une photo.
- `Layout` reçoit l’en-tête, le contenu et la barre latérale. `PostCard` compose l’en-tête, le corps typé et les compteurs.
- Les suggestions et les compteurs sont statiques au jour 1.

## Réponses aux exercices

- **A1.** Une balise JSX écrite en minuscule est interprétée comme une balise native. `Post` commence donc par une majuscule, `class` devient `className` et `content` est déclaré comme une chaîne.
- **A2.** Sept changements dans le HTML, puis un fragment pour regrouper les éléments. Les attributs deviennent `htmlFor`, `className`, `tabIndex={0}` et `onClick={onTrack}`. Le champ se ferme avec `/>`, le commentaire passe entre accolades et le style devient un objet.
- **A3.** TypeScript refuse `variant="warning"` puisque le type autorise seulement `primary` et `danger`. Le bouton accepte aussi l’absence de `onClick`.
- **A4.** Le compteur est dérivé de `text.length` pendant le rendu. Avec `Bonjour`, le résultat est « 7 caractères ».
- **A5.** Si on omet `children` de l’interface, TypeScript signale que la propriété `children` n’existe pas sur `PanelProps`.
- **A6.** `forEach` renvoie `undefined` alors que `map` produit le tableau d’éléments à afficher. Sans clé, React avertit que chaque enfant de la liste doit avoir une clé unique.
- **A7.** `UserCard` assemble la fiche. `UserIdentity` reçoit le profil pour afficher l’identité et `UserActions` reçoit l’identifiant qui suffit à ses boutons.

`PostCard` reçoit le post complet pour distribuer ses champs. Ses enfants reçoivent uniquement les données qu’ils affichent.

[Énoncé du TP](https://github.com/REACT2627/tp1_components) · [Photo du Haut Atlas, Radosław Botev, domaine public](https://commons.wikimedia.org/wiki/File:HighAtlasMorocco.jpg)
