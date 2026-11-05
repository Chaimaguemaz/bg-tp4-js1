const produit = { nom: "Clavier", prix: 3500, quantite: 10 };

const valeurStock = produit.prix * produit.quantite;
console.log("=== Question 1 ===");
console.log("Produit : " + produit.nom);
console.log("Valeur totale du stock : " + valeurStock + " DA");

const catalogue = [
  { nom: "Clavier", prix: 3500,  quantite: 10 },
  { nom: "Souris",  prix: 1800,  quantite: 25 },
  { nom: "Écran",   prix: 28000, quantite: 5  },
  { nom: "Casque",  prix: 6000,  quantite: 12 },
  { nom: "Webcam",  prix: 4500,  quantite: 8  }
];

let somme = 0;
for (const p of catalogue) {
  somme = somme + p.prix;
}
const prixMoyen = somme / catalogue.length;

console.log("\n=== Question 2 ===");
console.log("Prix moyen du catalogue : " + prixMoyen + " DA");
console.log("Produits dont le prix dépasse le prix moyen :");

for (const p of catalogue) {
  if (p.prix > prixMoyen) {
    console.log("- " + p.nom + " : " + p.prix + " DA");
  }
}

const totalArticles = catalogue.reduce((total, p) => total + p.quantite, 0);
const valeurGlobale = catalogue.reduce((total, p) => total + p.prix * p.quantite, 0);

console.log("\n=== Question 3 ===");
console.log("Nombre total d'articles : " + totalArticles);
console.log("Valeur globale du stock : " + valeurGlobale + " DA");

function valeurStockProduit(p) {
  return p.prix * p.quantite;
}

console.log("\n=== Question 4 ===");
for (const p of catalogue) {
  console.log("Valeur du stock de " + p.nom + " : " + valeurStockProduit(p) + " DA");
}

function appliquerTraitement(liste, traitement) {
  for (const p of liste) {
    traitement(p);
  }
}

function afficherNom(p) {
  console.log("- " + p.nom);
}

function afficherPrix(p) {
  console.log("- " + p.nom + " : " + p.prix + " DA");
}

console.log("\n=== Question 5 ===");
console.log("Noms des produits :");
appliquerTraitement(catalogue, afficherNom);

console.log("Prix des produits :");
appliquerTraitement(catalogue, afficherPrix);