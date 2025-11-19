// Esercizio 1

// let myPhone = {
// marca: "Pixel",
// modello: "Pixel 7",
// androidVersion: 15,
// rubrica: ["Mamma", "Irvin", "Miki"],

// calls: function(call_name){
//     console.log(`${call_name} mi sta chiamando`);
    
// },

// addContact: function(nuovoContatto){
//     this.rubrica.push(nuovoContatto);
//     console.log(`Contatto ${nuovoContatto} aggiunto alla rubrica.`);
//     },
    
// showContacts: function(){
//     console.log("Rubrica telefonica:");
//     this.rubrica.forEach(function(contatto){
//     console.log(contatto);});
//     }
// }

// myPhone.calls("Mamma");
// myPhone.androidVersion = 16;
// myPhone.addContact("Lisa");
// myPhone.showContacts(); 
// console.log(myPhone);


// Esercizio 2
//Voglio creare un applicativo che simuli una sala da bowling e che mi permetta di effettuare una partita tra piu giocatori.

//Struttero', quindi, un oggetto che abbia delle proprieta' e dei metodi. La proprieta principale sara quella di avere un elenco di giocatori.

//I metodi dovranno consentirmi di:

// CALCOLARE IL PUNTEGGIO DI OGNI GIOCATORE SU 10 TIRI e di DECRETARE IL VINCITORE DELLA PARTITA.


let bowling = {

    giocatori: [
        {name: "Angelo", sername: "Cardone", scores: []},
        {name: "Elisa", sername: "Merli", scores: []},
        {name: "Sara", sername: "Spadafina", scores: []},
    ],

    // .reduce su scores
    // .forEach

    setFinalScore: function () {
        this.giocatori.forEach((giocatore)=> giocatore.finalScore = giocatore.scores.reduce((acc, punteggio)=> acc + punteggio, 0));
    },

// partendo da un giocatore in posizione, dobbiamo verificare il giocatore che ha il punteggio piu alto, se questo e' piu alto del giocatore salvato in let winnen allora prendi il giocatore e sostituiscilo al giocatore salvato in winner
        // .forEach
        // if/else
    setWinner: function(){
        let winner = this.giocatori[0];
        this.giocatori.forEach((giocatore)=> {
            if(giocatore.finalScore > winner.finalScore){
                winner = giocatore;
            }
        })
        console.log(`Il vincitore della partita è: ${winner.name} con un punteggio finale di ${winner.finalScore}`);
    },
    
    // ragionamento: 
// 1. creare numeri casuali da 1 a 10 con Math.random
// 2. .push il numero
// 3. utilizare un for per ciclare 10 volte
// 4. forEach per ogni singolo giocatore
// 5. fare tutta lista al inverso

setScores: function(){
    this.giocatori.forEach((giocatore)=>{
        for(let i=1; i<=10; i++){
            giocatore.scores.push(Math.floor(Math.random() * (10 - 0 + 0) + 0));
        }
    }
)
},


// pushare il giocatore nell Array
// Creare una funzione con 2 parametri nome e cogniome

addPlayer : function (nome, cogniome){

    this.giocatori.push({name: nome, sername: cogniome, scores: []})
}

}

bowling.addPlayer("Leonardo", "Lauria");

bowling.setScores();
bowling.setFinalScore();
bowling.setWinner();
console.log(bowling);
