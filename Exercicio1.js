// Criando o array com 5 frutas
const frutas = ["maçã", "laranja", "banana", "uva", "melancia"];

const temBananaIncludes = frutas.includes("banana");
console.log("Com includes():", temBananaIncludes); 

const indiceBanana = frutas.indexOf("banana");
const temBananaIndexOf = indiceBanana !== -1;
console.log("Com indexOf() (Índice:", indiceBanana, "):", temBananaIndexOf);
