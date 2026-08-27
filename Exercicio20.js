// Criando a lista de produtos
let produtos = [
    "Arroz",
    "Feijão",
    "Macarrão",
    "Leite",
    "Café",
    "Açúcar"
];
console.log("=== LISTA INICIAL ===");
console.log(produtos);

let existeCafe = produtos.includes("Café");
console.log("\n1. O 'Café' existe na lista?:", existeCafe); 


let posicaoCafe = produtos.indexOf("Café");
console.log(`2. A posição do 'Café' na lista é: ${posicaoCafe}`); 

let copiaParcial = produtos.slice(2, 5);
console.log("3. Cópia parcial gerada (índices 2 a 4):", copiaParcial);

produtos.splice(3, 1);
console.log("4. Lista após remover o 'Leite':", produtos);

let listaEmTexto = produtos.join(" -> ");
console.log("5. Lista final formatada em texto:");
console.log(listaEmTexto);
