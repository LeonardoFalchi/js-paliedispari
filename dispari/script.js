/* Pari e Dispari
L’utente sceglie pari o dispari e inserisce un numero da 1 a 5.
Generiamo un numero random (sempre da 1 a 5) per il computer (usando una funzione).
Sommiamo i due numeri
Stabiliamo se la somma dei due numeri è pari o dispari (usando una funzione)
Dichiariamo chi ha vinto. */

//avvio gioco
console.log("Giochiamo a pari e dispari");

//chiedo all'utente di scegliere pari o dispari
let sceltaUtente = prompt("Scegli: pari o dispari");
console.log("Hai scelto:", sceltaUtente);

//chiedo all'utente di scegliere un numero da 1 a 5
let numeroUtente = parseInt(prompt("Scegli un numero da 1 a 5"));
console.log("Hai scelto il numero:", numeroUtente);

//funzione per generare numero random computer da 1 a 5
function numeroRandom () {
    return Math.floor(Math.random() * 5) + 1;
}

//funzione di creazione numero random in un range
function randomNum() {
    return Math.floor(Math.random() * 5) + 1;
}
//chiamo la funzione per ottenere il numero e stamparlo
let numComputer = randomNum();
console.log("Il computer ha generato:", numComputer);

//somma numeri
let somma = numComputer + numeroUtente;
console.log("La somma dei numeri è:", somma);

//funione per controllare se il numero è pari o dispari
function checkPariDispari(num) {
    let risultato;
    if (num % 2 === 0) {
        risultato = "pari"
    } else {
        risultato = "dispari"
    }
    return risultato
}

//controllo somma pari dispari
let risultatoSomma = checkPariDispari(somma);

//dichiarazione vincitore
if (sceltaUtente === risultatoSomma) {
    console.log ("Hai vinto!");
} else {
    console.log ("Ha vinto il computer!");
}



