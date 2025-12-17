/* =============================================================
   RIPASSO JAVASCRIPT – CICLI (FOCUS TOTALE)
   Tutti i cicli + esempi pratici
   Focus speciale sul CICLO FOR
   ============================================================= */

/* =============================================================
   1️⃣ COS'È UN CICLO
   ============================================================= */

// Un ciclo serve a RIPETERE del codice
// finché una condizione è vera

// Senza ciclo dovresti riscrivere lo stesso codice mille volte


/* =============================================================
   2️⃣ CICLO FOR – STRUTTURA BASE
   ============================================================= */

/* Struttura del ciclo for:

for (inizializzazione; condizione; incremento) {
  codice da ripetere
}

- inizializzazione → punto di partenza
- condizione → quando il ciclo continua
- incremento → come si avanza
*/


/* =============================================================
   3️⃣ FOR CLASSICO – ESEMPIO SEMPLICE
   ============================================================= */

for (let i = 0; i < 5; i++) {
  console.log("Iterazione numero:", i);
}

/* COSA SUCCEDE:
1️⃣ i parte da 0
2️⃣ controlla se i < 5
3️⃣ esegue il codice
4️⃣ i aumenta di 1
5️⃣ ripete finché la condizione è falsa
*/


/* =============================================================
   4️⃣ FOR + ARRAY (CASO PIÙ IMPORTANTE)
   ============================================================= */

const numeri = [10, 20, 30, 40];

for (let i = 0; i < numeri.length; i++) {
  // i è l'indice dell'array
  console.log("Indice:", i, "Valore:", numeri[i]);
}

/* REGOLA D'ORO:
   quando lavori con array → usa length
*/


/* =============================================================
   5️⃣ FOR – SOMMA DEI VALORI
   ============================================================= */

let somma = 0;

for (let i = 0; i < numeri.length; i++) {
  somma = somma + numeri[i];
}

console.log("Somma:", somma);


/* =============================================================
   6️⃣ FOR + CONDIZIONE IF
   ============================================================= */

// stampiamo solo i numeri maggiori di 20

for (let i = 0; i < numeri.length; i++) {
  if (numeri[i] > 20) {
    console.log("Maggiore di 20:", numeri[i]);
  }
}


/* =============================================================
   7️⃣ FOR + ARRAY DI OGGETTI
   ============================================================= */

const studenti = [
  { nome: "Marco", voto: 28 },
  { nome: "Laura", voto: 18 },
  { nome: "Paolo", voto: 15 }
];

for (let i = 0; i < studenti.length; i++) {
  const studente = studenti[i];

  console.log(studente.nome, studente.voto);
}


/* =============================================================
   8️⃣ FOR – CREARE UN NUOVO ARRAY
   ============================================================= */

// vogliamo creare un array solo con i promossi

const promossi = [];

for (let i = 0; i < studenti.length; i++) {
  if (studenti[i].voto >= 18) {
    promossi.push(studenti[i]);
  }
}

console.log(promossi);


/* =============================================================
   9️⃣ FOR – BREAK E CONTINUE
   ============================================================= */

// break → interrompe il ciclo

for (let i = 0; i < numeri.length; i++) {
  if (numeri[i] === 30) {
    break;
  }
  console.log(numeri[i]);
}

// continue → salta l'iterazione corrente

for (let i = 0; i < numeri.length; i++) {
  if (numeri[i] === 20) {
    continue;
  }
  console.log("Valore:", numeri[i]);
}


/* =============================================================
   🔟 CICLO WHILE
   ============================================================= */

let contatore = 0;

while (contatore < 3) {
  console.log("While:", contatore);
  contatore++;
}

/* while:
   - controlla la condizione PRIMA
   - rischio loop infinito se dimentichi incremento
*/


/* =============================================================
   1️⃣1️⃣ CICLO DO WHILE
   ============================================================= */

let numero = 0;

do {
  console.log("Do while:", numero);
  numero++;
} while (numero < 3);

/* do while:
   - esegue ALMENO una volta
   - poi controlla la condizione
*/


/* =============================================================
   1️⃣2️⃣ FOREACH (CONFRONTO CON FOR)
   ============================================================= */

numeri.forEach((valore, indice) => {
  console.log("Indice:", indice, "Valore:", valore);
});

/* DIFFERENZA MENTALE:
   for → controllo totale
   forEach → più leggibile, meno controllo
*/


/* =============================================================
   1️⃣3️⃣ COME SCEGLIERE IL CICLO GIUSTO
   ============================================================= */

/*
- Devo controllare indice? → for
- Devo fermarmi con break? → for
- Devo solo scorrere? → forEach
- Non so quante volte? → while

Se sai QUESTO,
hai capito i cicli.
*/

/*
DOMANDA 1: devo CICLARE? → forEach
DOMANDA 2: devo CREARE un nuovo array? → map / filter
DOMANDA 3: devo trovare un elemento? → find
DOMANDA 4: devo calcolare un valore finale? → reduce

Se sai rispondere a queste domande,
SAI usare gli array.
*/
