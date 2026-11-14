/** Every visible text of the dashboard, and the columns it reads, in one place. */
export const board = {
  name: 'Tableau de bord',
  description: 'Les chiffres de l’activité, mois par mois.',
  columns: { date: 'date', category: 'categorie', amount: 'montant' },
  currency: 'XOF',
  kpis: { total: 'Total', count: 'Lignes', average: 'Moyenne', trend: 'Dernier mois' },
  byMonth: 'Par mois',
  byCategory: 'Par catégorie',
  latest: 'Dernières lignes',
  source: 'Source',
  sample: 'exemple intégré (pose DATA_CSV_URL pour lire ton tableur)',
  readAt: 'lu à',
  unreadable: 'lignes illisibles, non comptées',
  headers: { date: 'Date', category: 'Catégorie', amount: 'Montant' },
  noData: 'Aucune donnée lisible.',
};

export function money(amount: number): string {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: board.currency, maximumFractionDigits: 0 }).format(amount);
}
