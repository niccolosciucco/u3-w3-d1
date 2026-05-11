// I tipi primitivi in TypeScript sono gli stessi di JS, con l'aggiunta del tipo any

const myName: string = "Niccolò";
const age: number = 23;
const isStudyingTS: boolean = true;

const greet = (name: string) => {
  return "Ciao " + name;
};

const resultGreet: string = greet(myName);

// number

const calculateIva = function (price: number) {
  const result = price * 1.22;
  return result;
};

const resultCalculateIva = calculateIva(20);

const calculateLength = function (s1: string, s2: string) {
  return (s1 + s1).length;
};

const resultCalculateLength: number = calculateLength("ciao", "niccolò");

// Un type union permettere di assegnare più tipi ad una variabile
// let x: string|number
// x può essere sia una stringa che un numero

let x: string | number | undefined;

type Months =
  | "Jan"
  | "Feb"
  | "Mar"
  | "Apr"
  | "May"
  | "Jun"
  | "Jul"
  | "Aug"
  | "Sep"
  | "Oct"
  | "Nov"
  | "Dec";

const month: Months = "Sep";

const numbers: number[] = [1, 2, 3];
const numbers2: Array<number> = [1, 2, 3];

const tupla: [string, string, string, number, number] = ["", "", "", 0, 0];

// I Type sono più generici mentre le Interface sono legati agli oggetti

interface Person {
  firstName: string;
  lastName: string;
  age: number;
}

interface Person {
  email: string;
  phone?: string;
}

interface Studente {
  name: string;
  voto: number;
}

let array: Studente[] = [{ name: "Niccolò", voto: 6 }];

interface Veicolo {
  numeroSerie: number;
}

interface Auto extends Veicolo {
  modello: string;
}

const auto: Auto = { numeroSerie: 12, modello: "full options" };

// Sono dei parametri generici delle interfacce

// Si

interface JsonResponse {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const response: JsonResponse[] = [
  { userId: 1, id: 1, title: "ciao", body: "ciao" },
];
