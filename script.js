const iconGiocatore1 = "X";
let posizioniGiocatore1 = [

]

let countGiocatore1 = 0;

const score =  {
wins: 0, loses: 0
}

const iconGiocatore2 = "O";
let posizioniGiocatore2 = [

]

let countGiocatore2 = 0;

const combinazioni = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
    [1, 5, 9],
    [3, 5, 7],
    [1, 4, 7],
    [2, 5, 8],
    [3, 6, 9],

];

let turno = 1;
let caselle = document.querySelectorAll(".casella");

function controlloVittoriaPlayer1() {

    for (let combo of combinazioni) {

        if (
            posizioniGiocatore1.includes(combo[0]) &&
            posizioniGiocatore1.includes(combo[1]) &&
            posizioniGiocatore1.includes(combo[2])) {

            document.getElementById("Risultato").textContent = "Player1 ha vinto";
            score.wins += 1;

            countGiocatore1 = 0;
            countGiocatore2 = 0;
            posizioniGiocatore1 = [];
            posizioniGiocatore2 = [];

            document.querySelector("#Player1").textContent = 0;
            document.querySelector("#Player2").textContent = 0;

            document.querySelectorAll(".paragraf").forEach(p => {
                p.textContent = "";
            });

            turno = 1;

            return;
        }
    }
}

function controlloVittoriaPlayer2() {

    for (let combo of combinazioni) {

        if (
            posizioniGiocatore2.includes(combo[0]) &&
            posizioniGiocatore2.includes(combo[1]) &&
            posizioniGiocatore2.includes(combo[2])) {

            document.getElementById("Risultato").textContent = "Player2 ha vinto";
            score.loses += 1;
            alert(score.wins + " " + score.loses);

            countGiocatore1 = 0;
            countGiocatore2 = 0;
            posizioniGiocatore1 = [];
            posizioniGiocatore2 = [];

            document.querySelector("#Player1").textContent = 0;
            document.querySelector("#Player2").textContent = 0;

            document.querySelectorAll(".paragraf").forEach(p => {
                p.textContent = "";
            });

            turno = 1;

            return;
        }
    }
}


function manageBattle(casella, posizione) {
    let p = casella.querySelector(".paragraf");
    if(p.textContent === "") {
        if(turno === 1) {
            p.textContent = iconGiocatore1;
            posizioniGiocatore1.push(posizione);
            countGiocatore1 += 1;
            QuantitaGiocatore1 = document.querySelector("#Player1");
            QuantitaGiocatore1.textContent = countGiocatore1;
            controlloVittoriaPlayer1();
            turno = 2;
           
        }
        else {
            p.textContent = iconGiocatore2;
            posizioniGiocatore2.push(posizione);
            countGiocatore2 += 1;
            QuantitaGiocatore2 = document.querySelector("#Player2");
            QuantitaGiocatore2.textContent = countGiocatore2;
            controlloVittoriaPlayer2();
            turno = 1;;
        }
    }
    else {
        alert("Casella gia occupata!");
    }
}

    





