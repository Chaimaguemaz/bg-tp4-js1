"use strict";

function B(moyenne) {
    return moyenne >= 10;
}

function A() {
    const Students = [
        { id: 1000, nom: "JOHN", prenom: "DOE", moyenne: 14, x: 5 },
        { id: 2000, nom: "BOB", prenom: "CARLTON", moyenne: 7, x: 1 },
        { id: 3000, nom: "RAYANE", prenom: "SMITH", moyenne: 13, x: 3 }
    ];

    for (const student of Students) {
        const admis = B(student.moyenne);
        const resultat = admis ? "ADMIS" : "AJOURNÉ";
        console.log(student.id + ": " + resultat);
    }
}