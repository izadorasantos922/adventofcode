
const fs = require("fs");

const input = fs.readFileSync("input.txt", "utf8");

const matriz = input.trim().split(/\r?\n/).map(linha => [...linha]);

let quadrados = 0;

for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {

        if (matriz[i][j] !== "#") continue;

        for (
            let lado = 1;
            i + lado < matriz.length && j + lado < matriz[i].length;
            lado++
        ) {
            if (
                matriz[i][j + lado] === "#" &&
                matriz[i + lado][j] === "#" &&
                matriz[i + lado][j + lado] === "#"
            ) {
                quadrados++;
            }
        }
    }
}

console.log(quadrados);
