"use strict";
// I tipi primitivi in TypeScript sono gli stessi di JS, con l'aggiunta del tipo any
const myName = "Niccolò";
const age = 23;
const isStudyingTS = true;
const greet = (name) => {
    return "Ciao " + name;
};
const resultGreet = greet(myName);
// number
const calculateIva = function (price) {
    const result = price * 1.22;
    return result;
};
const resultCalculateIva = calculateIva(20);
const calculateLength = function (s1, s2) {
    return (s1 + s1).length;
};
const resultCalculateLength = calculateLength("ciao", "niccolò");
// Un type union permettere di assegnare più tipi ad una variabile
// let x: string|number
// x può essere sia una stringa che un numero
let x;
const month = "Sep";
const numbers = [1, 2, 3];
const numbers2 = [1, 2, 3];
const tupla = ["", "", "", 0, 0];
let array = [{ name: "Niccolò", voto: 6 }];
const auto = { numeroSerie: 12, modello: "full options" };
const response = [
    { userId: 1, id: 1, title: "ciao", body: "ciao" },
];
