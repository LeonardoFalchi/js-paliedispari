/* Palidroma
Chiedere all’utente di inserire una parola
Creare una funzione per capire se la parola inserita è palindroma*/


//chiedi parola all'utente
const word = prompt("Inserisci una parola");
console.log("La parola inserita è:",word);


//funzione di revert parola
function palindroma(word) {
    //variabile di stringa revertata
    let revertedWord = "";

    //ciclo di stringa
    for (let i = word.length -1; i>=0; i--) {
        revertedWord += word[i];
    }
    return word === revertedWord;
}

//Output

if (palindroma (word)) {
    console.log("La parola è palindroma");
} else {
    console.log("La parola non è palindroma");
}