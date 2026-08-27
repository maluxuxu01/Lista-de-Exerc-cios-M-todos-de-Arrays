// Criando um array com 8 nomes fora de ordem
let alunos = ["Gisele", "Bruna", "Vitor", "Amanda", "Rafael", "Caio", "Zélia", "Leonardo"];

console.log("=== 1. LISTA ORIGINAL ===");
console.log(alunos);

alunos.sort();
console.log("\n=== 2. LISTA ORDENADA (A-Z) ===");
console.log(alunos);

alunos.reverse();
console.log("\n=== 3. LISTA INVERTIDA (Z-A) ===");
console.log(alunos);

let stringFinal = alunos.join(" | ");
console.log("\n=== 4. STRING FINAL FORMADA ===");
console.log(stringFinal);
