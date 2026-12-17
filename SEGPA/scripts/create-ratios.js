require("dotenv").config();
const mongoose = require("mongoose");
const Exercice = require("../models/Exercice");
const exercises = [
  {
    _id: "c32604341170293028bbd752",
    name: "Calculer un pourcentage",
    subject: "Mathématiques",
    area: "Pourcentages",
    difficulty: 1,
    rewardPolicy: "standard5",
  },
  {
    _id: "ca14bbc988155e4cb28bb409",
    name: "Trouver un effectif",
    subject: "Mathématiques",
    area: "Pourcentages",
    difficulty: 2,
    rewardPolicy: "standard5",
  },
  {
    _id: "916c1742b56444462ffda251",
    name: "Comparer les pourcentages",
    subject: "Mathématiques",
    area: "Proportionnalité",
    difficulty: 1,
    rewardPolicy: "standard5",
  },
  {
    _id: "723e22801049c0b3892be201",
    name: "Passer par 1",
    subject: "Mathématiques",
    area: "Proportionnalité",
    difficulty: 2,
    rewardPolicy: "standard5",
  },
  {
    _id: "df8fd80aa5884cee217b9d12",
    name: "Appliquer le coefficient",
    subject: "Mathématiques",
    area: "Proportionnalité",
    difficulty: 3,
    rewardPolicy: "standard5",
  },
  {
    _id: "d4f14eae6dbd1cbd366aa9ef",
    name: "Compléter dans les deux sens",
    subject: "Mathématiques",
    area: "Proportionnalité",
    difficulty: 4,
    rewardPolicy: "standard5",
  },
];
async function main() {
  if (!process.env.MONGODB_URL)
    throw Error(
      "MONGODB_URL absente. Lance cette commande depuis la racine du backend.",
    );
  await mongoose.connect(process.env.MONGODB_URL + "Perso");
  for (const exercise of exercises) {
    const existing = await Exercice.findById(exercise._id).lean();
    if (existing && existing.name !== exercise.name)
      throw Error(
        "Identifiant déjà utilisé : " +
          exercise._id +
          ". Aucun exercice existant n’a été remplacé.",
      );
    await Exercice.updateOne(
      { _id: exercise._id },
      { $setOnInsert: exercise },
      { upsert: true },
    );
    console.log(exercise.name + " : " + exercise._id);
  }
}
main()
  .catch((e) => {
    console.error(e.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
