// Ordre des cartes et des niveaux de Maths 3e. Le catalogue décide des exercices publiés.
const order = [
  ["division", "Division", ["operation", "equality", "division"]],
  ["diviseurs", "Diviseurs", ["recognize", "list"]],
  ["pgcd", "PGCD", ["choose", "write"]],
  ["fractions", "Fractions irréductibles", ["factors", "gcd"]],
  [
    "fractionOperations",
    "Additions et soustractions de fractions",
    ["same", "multiple", "product"],
  ],
  [
    "fractionMultiplications",
    "Multiplication de fractions",
    ["integer", "fractions"],
  ],
  ["statistics", "Statistiques", ["frequency", "mean", "median", "range"]],
];
module.exports = function groupCatalog(catalog, docs, rows, recent) {
  const names = new Map(docs.map((x) => [String(x._id), x.name])),
    stats = new Map(rows.map((x) => [String(x._id), x])),
    latest = new Map(recent.map((x) => [x.id, x]));
  const groups = new Map(),
    seen = new Set();
  for (const entry of catalog) {
    const id = String(entry.exerciceId);
    if (seen.has(id)) continue;
    seen.add(id);
    const def = order.find(
      ([key, title]) =>
        entry.activity === key ||
        title.toLowerCase() === entry.activity.toLowerCase(),
    );
    const [key, title, modes] = def || [entry.activity, entry.activity, []];
    if (!groups.has(key))
      groups.set(key, {
        key,
        title,
        rank: def ? order.indexOf(def) : Infinity,
        items: [],
      });
    const stat = stats.get(id),
      last = latest.get(id),
      rank = modes.indexOf(entry.mode);
    groups
      .get(key)
      .items.push({
        id,
        name: names.get(id) || entry.name || entry.mode,
        count: stat?.attemptCount ?? 0,
        rate: stat?.rate == null ? null : Math.round(stat.rate * 10000) / 100,
        date: last?.lastDate ?? null,
        score: last?.lastScore ?? null,
        max: last?.lastMaxScore ?? null,
        rank: rank < 0 ? Infinity : rank,
      });
  }
  return [...groups.values()]
    .sort((a, b) => a.rank - b.rank)
    .map(({ key, title, items }) => ({
      key,
      title,
      items: items
        .sort((a, b) => a.rank - b.rank)
        .map(({ rank, ...rest }) => rest),
    }));
};
