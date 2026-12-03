const fs = require("fs");

const input = fs.readFileSync("input.txt", "utf8");
const matriz = input.trim().split(/\r?\n/).map(linha => [...linha]);

const pontos = [];

for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
        if (matriz[i][j] === "#") {
            pontos.push([i, j]);
        }
    }
}

const conjunto = new Set(pontos.map(([x, y]) => `${x},${y}`));

let quadrados = 0;

for (let a = 0; a < pontos.length; a++) {
    for (let b = a + 1; b < pontos.length; b++) {
        const [x1, y1] = pontos[a];
        const [x2, y2] = pontos[b];

        const dx = x2 - x1;
        const dy = y2 - y1;

        const candidatos = [
            [
                [x1 - dy, y1 + dx],
                [x2 - dy, y2 + dx]
            ],
            [
                [x1 + dy, y1 - dx],
                [x2 + dy, y2 - dx]
            ]
        ];

        for (const [p3, p4] of candidatos) {
            if (
                conjunto.has(`${p3[0]},${p3[1]}`) &&
                conjunto.has(`${p4[0]},${p4[1]}`)
            ) {
                quadrados++;
            }
        }
    }
}

console.log(quadrados / 4);