// Ici on utilise un objet (vu dans le slide 39) avec des propriétés de type string et number (vu dans le slide 37)
const produit = { nom: "Clavier", prix: 3500, quantite: 10 };

// Ici on utilise une constante (vu dans le slide 51) et l'accès aux propriétés de l'objet
const valeurStock = produit.prix * produit.quantite;
console.log("=== Question 1 ===");
// Ici on utilise console.log (vu dans le slide 33) avec la concaténation de chaînes
console.log("Produit : " + produit.nom);
console.log("Valeur totale du stock : " + valeurStock + " DA");

// Ici on utilise un tableau d'objets (vu dans le slide 40)
const catalogue = [
  { nom: "Clavier", prix: 3500,  quantite: 10 },
  { nom: "Souris",  prix: 1800,  quantite: 25 },
  { nom: "Écran",   prix: 28000, quantite: 5  },
  { nom: "Casque",  prix: 6000,  quantite: 12 },
  { nom: "Webcam",  prix: 4500,  quantite: 8  }
];

// Ici on utilise une variable let (vu dans le slide 51) car sa valeur change à chaque tour de boucle
let somme = 0;
// Ici on utilise une boucle for...of pour parcourir le tableau
for (const p of catalogue) {
  somme = somme + p.prix; // On additionne les prix
}
// La moyenne = somme des prix / nombre de produits (length = taille du tableau)
const prixMoyen = somme / catalogue.length;

console.log("\n=== Question 2 ===");
console.log("Prix moyen du catalogue : " + prixMoyen + " DA");
console.log("Produits dont le prix dépasse le prix moyen :");

for (const p of catalogue) {
  // Ici on utilise une condition if (vu dans le slide 42) avec un opérateur de comparaison (vu dans le slide 41)
  if (p.prix > prixMoyen) {
    console.log("- " + p.nom + " : " + p.prix + " DA");
  }
}

// Ici on utilise reduce avec une fonction fléchée pour calculer une somme (0 = valeur de départ)
const totalArticles = catalogue.reduce((total, p) => total + p.quantite, 0);
// Même principe : on additionne prix × quantité de chaque produit
const valeurGlobale = catalogue.reduce((total, p) => total + p.prix * p.quantite, 0);

console.log("\n=== Question 3 ===");
console.log("Nombre total d'articles : " + totalArticles);
console.log("Valeur globale du stock : " + valeurGlobale + " DA");

// Ici on utilise une fonction avec un paramètre (vu dans le slide 45) qui retourne un résultat
function valeurStockProduit(p) {
  return p.prix * p.quantite;
}

console.log("\n=== Question 4 ===");
for (const p of catalogue) {
  // On appelle la fonction pour chaque produit du tableau
  console.log("Valeur du stock de " + p.nom + " : " + valeurStockProduit(p) + " DA");
}

// Ici on utilise une fonction qui reçoit une autre fonction en paramètre : un callback (vu dans le slide 47)
function appliquerTraitement(liste, traitement) {
  for (const p of liste) {
    traitement(p); // On exécute le callback sur chaque produit
  }
}

// Premier callback : affiche seulement le nom
function afficherNom(p) {
  console.log("- " + p.nom);
}

// Deuxième callback : affiche le nom et le prix
function afficherPrix(p) {
  console.log("- " + p.nom + " : " + p.prix + " DA");
}

console.log("\n=== Question 5 ===");
console.log("Noms des produits :");
// On passe la fonction afficherNom SANS parenthèses (on la donne, on ne l'appelle pas)
appliquerTraitement(catalogue, afficherNom);

console.log("Prix des produits :");
appliquerTraitement(catalogue, afficherPrix);