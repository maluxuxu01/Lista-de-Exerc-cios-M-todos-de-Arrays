// Criando um array com 5 elementos
let cores = ["Vermelho", "Verde", "Azul", "Amarelo", "Preto"];

let coresCriado = cores.slice(1, 3);

console.log("Array original:", cores);


console.log("Array criado:", coresCriado);

console.log("O array original foi alterado? No slice(), NUNCA! Veja o tamanho:", cores.length);
