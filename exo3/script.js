"use strict"; // Ici on utilise le mode strict (vu dans le slide 51)

// Ici on utilise un tableau (vu dans le slide 38)
const Students = [
    [1000, "JOHN", "DOE", 14, 5],
    [2000, "BOB", "CARLTON", 7, 1],
    [3000, "RAYANE", "SMITH", 13, 3]
];

// Ici on utilise une fonction avec un paramètre (vu dans le slide 45)
function B(note) {
    return note >= 10; // Ici on utilise un opérateur de comparaison (vu dans le slide 41)
}

// Ici on utilise une fonction (vu dans le slide 45)
function A() {
    // Ici on utilise une boucle forEach (vu dans le slide 44) avec un callback (vu dans le slide 47)
    Students.forEach(function (s) {
        let result = "AJOURNÉ"; // Ici on utilise une variable let (vu dans le slide 51)
        // Ici on utilise une condition if (vu dans le slide 42)
        if (B(s[3])) {
            result = "ADMIS";
        }
        console.log(`${s[0]}: ${result}`); // Ici on utilise un template literal (vu dans le slide 141)
    });
}