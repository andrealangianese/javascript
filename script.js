/* =============================================================
   RIPASSO JAVASCRIPT – FONDAMENTALI (VERSIONE MOLTO DETTAGLIATA)
   File unico da copiare/incollare su VS Code
   Pensato per STUDENTE DEV
   Teoria + pratica + spiegazione passo passo
   ============================================================= */

/* =============================================================
   1️⃣ VARIABILI: const e let
   ============================================================= */

// Le variabili servono a salvare dati in memoria
// Immaginale come scatole con un nome sopra

const nomeStudente = "Andrea"; // non può cambiare
let etaStudente = 25;           // può cambiare

etaStudente = 26; // riassegnazione

console.log("Nome:", nomeStudente);
console.log("Età:", etaStudente);

// ⚠️ const NON significa valore immutabile
// significa solo che non puoi riassegnare la variabile


/* =============================================================
   2️⃣ TIPI DI DATO
   ============================================================= */

const numero = 10;          // number
const testo = "ciao";       // string
const vero = true;          // boolean
const niente = null;        // null
let nonDefinito;            // undefined

console.log(typeof numero);
console.log(typeof testo);
console.log(typeof vero);
console.log(niente);
console.log(nonDefinito);


/* =============================================================
   3️⃣ ARRAY
   ============================================================= */

// Un array è una lista ordinata

const numeri = [10, 20, 30, 40];

// accesso tramite indice (parte da 0)
console.log(numeri[0]);

// metodi base
numeri.push(50); // aggiunge
numeri.pop();    // rimuove ultimo

// lunghezza array
console.log("Lunghezza:", numeri.length);


/* =============================================================
   4️⃣ CICLI FOR
   ============================================================= */

// ciclo classico
for (let i = 0; i < numeri.length; i++) {
  console.log("Indice:", i, "Valore:", numeri[i]);
}

// esempio pratico: somma valori array
let sommaNumeri = 0;

for (let i = 0; i < numeri.length; i++) {
  sommaNumeri += numeri[i];
}

console.log("Somma array:", sommaNumeri);


/* =============================================================
   5️⃣ CONDIZIONI IF / ELSE
   ============================================================= */

const voto = 17;

if (voto >= 18) {
  console.log("Promosso");
} else {
  console.log("Bocciato");
}


/* =============================================================
   6️⃣ FUNZIONI CLASSICHE
   ============================================================= */

function saluta(nome) {
  return "Ciao " + nome;
}

console.log(saluta("Marco"));

// funzione con logica interna
function èMaggiorenne(età) {
  if (età >= 18) {
    return true;
  }
  return false;
}

console.log(èMaggiorenne(20));
console.log(èMaggiorenne(16));


/* =============================================================
   7️⃣ ARROW FUNCTION
   ============================================================= */

const sommaArrow = (a, b) => a + b;
const quadrato = n => n * n;

console.log(sommaArrow(3, 4));
console.log(quadrato(5));


/* =============================================================
   8️⃣ ARRAY DI OGGETTI
   ============================================================= */

const studenti = [
  { nome: "Marco", voto: 28, età: 22 },
  { nome: "Laura", voto: 18, età: 19 },
  { nome: "Giulia", voto: 30, età: 21 },
  { nome: "Paolo", voto: 15, età: 17 }
];

// ciclo su array di oggetti
for (let i = 0; i < studenti.length; i++) {
  console.log(studenti[i].nome, studenti[i].voto);
}

// filtro manuale
function promossi(lista) {
  const risultato = [];

  for (let i = 0; i < lista.length; i++) {
    if (lista[i].voto >= 18) {
      risultato.push(lista[i]);
    }
  }

  return risultato;
}

console.log(promossi(studenti));


/* =============================================================
   9️⃣ MANIPOLAZIONE STRINGHE
   ============================================================= */

const frase = "JavaScript è potente";

console.log(frase.length);
console.log(frase.toUpperCase());
console.log(frase.includes("potente"));


/* =============================================================
   🔟 DOM MANIPULATION
   ============================================================= */

/* HTML DI RIFERIMENTO:
<h1 id="titolo">Titolo</h1>
<button id="btn">Clicca</button>
*/

const titolo = document.querySelector("#titolo");
const btn = document.querySelector("#btn");

titolo.innerText = "Studio JavaScript";


/* =============================================================
   1️⃣1️⃣ EVENTI
   ============================================================= */

btn.addEventListener("click", () => {
  titolo.innerText = "Hai cliccato!";
});


/* =============================================================
   1️⃣2️⃣ MINI APP – CONTATORE
   ============================================================= */

/* HTML:
<h2 id="counter">0</h2>
<button id="add">+</button>
<button id="remove">-</button>
*/

let count = 0;

const counter = document.querySelector("#counter");
const addBtn = document.querySelector("#add");
const removeBtn = document.querySelector("#remove");

addBtn.addEventListener("click", () => {
  count++;
  counter.innerText = count;
});

removeBtn.addEventListener("click", () => {
  if (count > 0) {
    count--;
    counter.innerText = count;
  }
});


/* =============================================================
   1️⃣3️⃣ COME STUDIARE DA DEV
   ============================================================= */

/*
- Leggi poco alla volta
- Riscrivi senza copiare
- Spiega ogni riga a voce
- Se sai spiegarlo, lo sai
*/
