# Tableau

Les chiffres d'une feuille publiée en CSV : total, évolution, répartition par catégorie.

- `domain.ts` : lire le CSV (champs entre guillemets compris), écarter les lignes illisibles.
- `server.ts` : `loadData`, lit la feuille (`DATA_CSV_URL`) au plus toutes les cinq minutes, sinon
  l'exemple `sample.csv`.
- Cas d'usage servi : « le gérant voit ses chiffres sans ouvrir le tableur ».
- Règle : une ligne illisible est comptée et signalée, jamais inventée.
