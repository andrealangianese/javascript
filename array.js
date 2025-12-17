/* =============================================================
   RIPASSO JAVASCRIPT – ARRAY (FOCUS COMPLETO)
   Tutti i metodi più usati + esempi pratici
   ============================================================= */

/* =============================================================
   1️⃣ COS'È UN ARRAY
   ============================================================= */

// Un array è una lista ordinata di elementi
// Gli elementi possono essere di QUALSIASI tipo

const esempioArray = [1, "ciao", true, { nome: "Marco" }];

console.log(esempioArray);


/* =============================================================
   2️⃣ ACCESSO AGLI ELEMENTI
   ============================================================= */

const numeri = [10, 20, 30, 40, 50];

// accesso tramite indice (parte da 0)
console.log(numeri[0]); // 10
console.log(numeri[3]); // 40


/* =============================================================
   3️⃣ LENGTH
   ============================================================= */

// length indica quanti elementi ci sono
console.log(numeri.length); // 5

// ultimo elemento
console.log(numeri[numeri.length - 1]);


/* =============================================================
   4️⃣ PUSH / POP
   ============================================================= */

// push → aggiunge alla FINE
numeri.push(60);
console.log(numeri);

// pop → rimuove l'ULTIMO
numeri.pop();
console.log(numeri);


/* =============================================================
   5️⃣ UNSHIFT / SHIFT
   ============================================================= */

// unshift → aggiunge all'INIZIO
numeri.unshift(0);
console.log(numeri);

// shift → rimuove il PRIMO
numeri.shift();
console.log(numeri);


/* =============================================================
   6️⃣ SPLICE (MODIFICA ARRAY)
   ============================================================= */

// splice(indiceInizio, quantiRimuovere, elementiDaAggiungere)

// rimuove 1 elemento dall'indice 2
numeri.splice(2, 1);
console.log(numeri);

// aggiunge elemento all'indice 1
numeri.splice(1, 0, 25);
console.log(numeri);


/* =============================================================
   7️⃣ SLICE (COPIA ARRAY)
   ============================================================= */

// slice NON modifica l'array originale

const parteArray = numeri.slice(1, 4);
console.log(parteArray);
console.log(numeri);


/* =============================================================
   8️⃣ CONCAT
   ============================================================= */

const a = [1, 2];
const b = [3, 4];

const unito = a.concat(b);
console.log(unito);


/* =============================================================
   9️⃣ INCLUDES / INDEXOF
   ============================================================= */

console.log(numeri.includes(30)); // true
console.log(numeri.indexOf(30));  // indice
console.log(numeri.indexOf(999)); // -1


/* =============================================================
   🔟 FOREACH
   ============================================================= */

// forEach serve per CICLARE un array
// NON restituisce un nuovo array

numeri.forEach((numero, indice) => {
  console.log("Indice", indice, "Valore", numero);
});


/* =============================================================
   1️⃣1️⃣ MAP
   ============================================================= */

// map CREA un NUOVO array

const numeriRaddoppiati = numeri.map(numero => {
  return numero * 2;
});

console.log(numeriRaddoppiati);


/* =============================================================
   1️⃣2️⃣ FILTER
   ============================================================= */

// filter CREA un nuovo array con una CONDIZIONE

const numeriGrandi = numeri.filter(numero => numero > 25);
console.log(numeriGrandi);


/* =============================================================
   1️⃣3️⃣ FIND
   ============================================================= */

// find restituisce il PRIMO elemento che soddisfa la condizione

const trovato = numeri.find(numero => numero > 30);
console.log(trovato);


/* =============================================================
   1️⃣4️⃣ REDUCE
   ============================================================= */

// reduce serve per RIDURRE un array a un singolo valore

const somma = numeri.reduce((accumulatore, numero) => {
  return accumulatore + numero;
}, 0);

console.log(somma);


/* =============================================================
   1️⃣5️⃣ ARRAY DI OGGETTI – CASO REALE
   ============================================================= */

const studenti = [
  { nome: "Marco", voto: 28 },
  { nome: "Laura", voto: 18 },
  { nome: "Giulia", voto: 30 },
  { nome: "Paolo", voto: 15 }
];

// nomi studenti
const nomi = studenti.map(studente => studente.nome);
console.log(nomi);

// solo promossi
const promossi = studenti.filter(studente => studente.voto >= 18);
console.log(promossi);

// voto totale
const totaleVoti = studenti.reduce((tot, studente) => {
  return tot + studente.voto;
}, 0);

console.log(totaleVoti);


/* =============================================================
   1️⃣6️⃣ COME RAGIONA UN DEV CON GLI ARRAY
   ============================================================= */

/*
DOMANDA 1: devo CICLARE? → forEach
DOMANDA 2: devo CREARE un nuovo array? → map / filter
DOMANDA 3: devo trovare un elemento? → find
DOMANDA 4: devo calcolare un valore finale? → reduce

Se sai rispondere a queste domande,
SAI usare gli array.
*/
