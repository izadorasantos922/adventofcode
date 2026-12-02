const fs = require("fs");

const input = fs.readFileSync("input.txt", "utf8");
let caminhoColorido = input.trim();

const cores = ['r', 'o', 'y', 'g', 'b', 'v'];

let posicaoAtual = 0;
let distanciaTotal = 0;

caminhoColorido = [...caminhoColorido];

while (caminhoColorido.length > 0) {

    let maiorDistancia = 0;
    let melhorInstrucao = '';
    let indiceMelhorInstrucao = -1;

    for (let i = 0; i < caminhoColorido.length; i++) {

        let distancia = 0;

        do {
            distancia++;
        } while (
            cores[(posicaoAtual + distancia) % 6] !== caminhoColorido[i]
        );

        if (distancia > maiorDistancia) {
            maiorDistancia = distancia;
            melhorInstrucao = caminhoColorido[i];
            indiceMelhorInstrucao = i;
        }
    }

    posicaoAtual += maiorDistancia;
    distanciaTotal += maiorDistancia;

    caminhoColorido.splice(indiceMelhorInstrucao, 1);
}

console.log(distanciaTotal);