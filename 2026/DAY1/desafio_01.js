const fs = require("fs")

const input = fs.readFileSync("input.txt", "utf8")
const ids = input.trim().split(/\r?\n/).map(Number);

const frequencia = {};

for(let i = 0; i < ids.length; i++){
    const numero = ids[i];
    if(frequencia[numero]){
        frequencia[numero]++;
    } else {
        frequencia[numero] = 1;
    }
}

const entradas = Object.entries(frequencia);
// entradas.sort((a,b) => b[1] - a[1]);
entradas.sort((a,b) => a[1] - b[1]);


// const maioresnafrequencia = entradas.slice(0,3)
const menoresnafrequencia = entradas.slice(0,3)

let multiplicacao = 1;
for(const [numero, frequencia] of menoresnafrequencia){
    multiplicacao *= numero;
}
console.log(multiplicacao);