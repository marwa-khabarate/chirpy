# Chirpy

Mini réseau social des TP 1 et 2 de React, construit avec Vite, React et TypeScript.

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


## TP 2 — Fil dynamique

- Les exercices 2.1 à 2.9 sont dans `src/exercices/2-1.tsx` à `2-9.tsx`.
- Le compteur et les bascules utilisent des setters fonctionnels quand ils dépendent de la valeur précédente. Les résultats de recherche et la somme des compteurs sont calculés pendant le rendu.
- Le formulaire de l’exercice 2.5 lit `FormData` à l’envoi. Celui de Chirpy est contrôlé pour afficher le compteur et valide la publication avec Zod.
- Dans l’exercice 2.7, une clé par index conserverait les champs non contrôlés des mauvaises tâches après une suppression. Chaque clé correspond à l’identifiant d’une tâche.
- Le fil est trié par date ou par nombre de likes. Seules les publications du compte de démonstration, Alice Martin, peuvent être supprimées.
- Le bouton « Poster » et le raccourci `Ctrl + Entrée` ou `Cmd + Entrée` utilisent la même validation. `Entrée` seule ajoute une nouvelle ligne.
- Les likes, les publications et les abonnements vivent en mémoire. Ils repartent des données de démonstration au rechargement.

### Réponses aux exercices du TP 2

| Exercice | Réponse |
| --- | --- |
| 2.1 | Les trois appels lisent le même instantané de `count`. Les fonctions de mise à jour s’enchaînent et le compteur avance de trois. |
| 2.2 | Appeler `onDelete(id)` pendant le rendu donne `void` à `onClick`. En JavaScript, la suppression se déclencherait dès l’affichage. La fonction fléchée attend le clic. |
| 2.3 | L’objet muté garde la même référence. Un nouvel objet permet à React de détecter le changement et d’afficher le bon compteur. |
| 2.4 | Copier `posts` dans l’état cache les modifications du parent. La liste filtrée se déduit directement des props et du texte recherché. |
| 2.5 | Le champ non contrôlé suffit ici, puisque la valeur sert seulement à l’envoi. `FormData` la retrouve grâce à l’attribut `name`. |
| 2.6 | `0 && …` vaut `0`, un nombre que React affiche. `count > 0` produit un booléen et masque le badge quand le compteur vaut zéro. |
| 2.7 | Après la suppression de la première tâche, des clés par index garderaient les deux premiers champs avec leurs anciennes valeurs et enlèveraient le dernier. Les identifiants conservent le champ associé à chaque tâche. |
| 2.8 | Les deux compteurs sont dans le parent commun. La somme se calcule avec `a + b`. |
| 2.9 | `z.input` infère les données à fournir au schéma. `z.infer` décrit les données validées, avec `newsletter` à `false` par défaut. |

[Énoncé et kit de styles du TP 2](https://github.com/REACT2627/tp2_states)
