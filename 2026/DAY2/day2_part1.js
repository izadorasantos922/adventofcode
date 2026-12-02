const fs = require("fs")

const input = fs.readFileSync("input.txt", "utf8")
const caminhoColorido = input.trim();

const cores = ['r', 'o', 'y', 'g', 'b', 'v'];

let posicaoAtual = 0;
let distanciaTotal = 0;

for (const instrucao of caminhoColorido) {

    do {
        posicaoAtual++;
        distanciaTotal++;

    } while (cores[posicaoAtual % 6] !== instrucao);

}

console.log(distanciaTotal);
