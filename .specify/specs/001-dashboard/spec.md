# 001 — Tableau de bord

## Ce qui existe
- Les données viennent d'un tableur publié en CSV (Google Sheets : Fichier → Partager → Publier sur
  le web → CSV) dont l'adresse est dans la variable `DATA_CSV_URL` ; sans elle, un exemple
  (`src/data/sample.csv`).
- Colonnes attendues (réglables dans `src/content.ts`) : `date` (AAAA-MM-JJ), `categorie`, `montant`.
- Quatre chiffres clés : total, nombre de lignes, moyenne, évolution du dernier mois.
- Un graphique par mois, la répartition par catégorie, les dernières lignes.
- Les données sont relues toutes les 5 minutes au plus ; la source et l'heure de lecture sont dites.

## À faire avec la personne
1. Publier son tableur en CSV et poser `DATA_CSV_URL` dans la console Pono.
2. Dire quelles colonnes portent la date, la catégorie et le montant (`src/content.ts`).
3. Ajouter les filtres dont elle a besoin (période, catégorie), un export CSV (skill `exports`).

## Critères d'acceptation
- Une ligne illisible est comptée à part, jamais additionnée en silence.
- Le tableau de bord se lit sur un téléphone.
