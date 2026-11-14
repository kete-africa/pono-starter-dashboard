# Constitution — Tableau de bord

## I. Le cas d'abord
Un tableau de bord répond en un coup d'œil à « où en est-on ? ». Chaque chiffre dit d'où il vient et sur quelle période ; rien n'est affiché sans sa source.

## II. Simple et lisible
Une page fait une chose. Pas de dépendance ajoutée sans besoin réel. TypeScript strict.

## III. Les textes au même endroit
Tout texte visible vit dans `src/content.ts`, en français d'abord.

## IV. Aucun secret dans le dépôt
Les clés sont des variables d'environnement. `.env` n'est jamais commité.

## V. Prouvé avant d'être poussé
`pnpm typecheck` et `pnpm build` passent ; la preview a été ouverte et regardée.

## VI. Accessible et rapide
Contraste suffisant, navigation au clavier, images avec un texte alternatif, rien de lourd sans
raison sur la première page.
