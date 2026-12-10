"use strict";

let stickers = [
    "Bezdomny", "India Scammer", "Kukiriniaż", "Boomer", "Scam call", "Ten wkurzający kolega", "Twój stary", "67 Kid"
]

function drawSticker(){
    let index = Math.floor(Math.random() * stickers.length);
    return stickers[index];

}

function drawRank(){
let roll = Math.random()
if (roll < 0.01) return "UltraLegendary";
if (roll < 0.05) return "Legendary";
if (roll < 0.2) return "Epic";
if (roll < 0.4) return "SuperRare"
return "Rare"
}


let counter = 0;
let table = document.getElementById("album");

function addToAlbum(){
    let sticker = drawSticker();
    let rank = drawRank();
    counter = counter + 1;
    let row = table.insertRow();
    row.insertCell().textContent = counter;
    row.insertCell().textContent = sticker;
    row.insertCell().textContent = rank;
    row.classList.add(rank);
}




let btn = document.getElementById("draw-btn");
btn.addEventListener("click", addToAlbum);
