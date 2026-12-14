"use strict"; // Ici on utilise le mode strict (vu dans le slide 51)

// Ici on utilise un tableau (vu dans le slide 38)
const etudiants = ["Etudiant1", "Etudiant2", "Etudiant3"];

// Ici on utilise un objet (vu dans le slide 39)
const etudiant = { nom: "John", prenom: "DOE", age: 30 };

// Ici on utilise un tableau d'objets (vu dans le slide 40)
const tabEtudiants = [
    { nom: "nom1", prenom: "prenom1", age: 21 },
    { nom: "nom2", prenom: "prenom2", age: 22 },
    { nom: "nom3", prenom: "prenom3", age: 23 }
];

// Ici on utilise une fonction (vu dans le slide 45)
function f1() {
    // Ici on utilise une boucle forEach (vu dans le slide 44) avec un callback (vu dans le slide 47)
    etudiants.forEach(function (e) {
        console.log(e); // Ici on utilise console.log (vu dans le slide 33)
    });
}

// Ici on utilise une fonction (vu dans le slide 45)
function f2() {
    console.log(etudiant); // Ici on affiche un objet (vu dans le slide 39)
}

// Ici on utilise une fonction (vu dans le slide 45)
function f3() {
    // Ici on utilise une boucle forEach (vu dans le slide 44) avec un callback (vu dans le slide 47)
    tabEtudiants.forEach(function (e) {
        // Ici on utilise un template literal (vu dans le slide 141)
        console.log(`${e.nom}-${e.prenom}-${e.age}`);
    });
}