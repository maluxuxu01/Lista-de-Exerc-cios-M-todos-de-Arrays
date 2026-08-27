// Criando o array inicial com 10 nomes de alunos
let alunos = [
    "Mariana", "Carlos", "Ana", "Pedro", "Beatriz", 
    "Gustavo", "Julia", "Ricardo", "Fernanda", "Lucas"
];

console.log("=== LISTA INICIAL DE ALUNOS ===");
console.log(alunos);
console.log("===============================\n");


let operacao = 1; 


if (operacao === 1) {
    let buscaNome = "Ana";
    let existe = alunos.includes(buscaNome);
    console.log("[OPERAÇÃO 1] O aluno(a) \"" + buscaNome + "\" existe na lista?", existe);
} 


else if (operacao === 2) {
    let alunoPosicao = "Pedro";
    let indice = alunos.indexOf(alunoPosicao);
    if (indice !== -1) {
        console.log("[OPERAÇÃO 2]", alunoPosicao, "está na posição/índice:", indice);
    } else {
        console.log("[OPERAÇÃO 2] Aluno", alunoPosicao, "não foi encontrado.");
    }
} 


else if (operacao === 3) {
    let subLista = alunos.slice(1, 4);
    console.log("[OPERAÇÃO 3] Parte selecionada da lista:", subLista);
} 


else if (operacao === 4) {
    console.log("Antes da remoção:", alunos);
    alunos.splice(2, 1); 
    console.log("[OPERAÇÃO 4] Lista após remover o aluno da posição 2:", alunos);
} 


else if (operacao === 5) {
    console.log("Antes da inserção:", alunos);
    alunos.splice(3, 0, "Rodrigo");
    console.log("[OPERAÇÃO 5] Lista após inserir 'Rodrigo' na posição 3:", alunos);
} 


else if (operacao === 6) {
    alunos.sort();
    console.log("[OPERAÇÃO 6] Lista ordenada em ordem alfabética (A-Z):", alunos);
} 


else if (operacao === 7) {
    alunos.reverse();
    console.log("[OPERAÇÃO 7] Lista com a ordem invertida de trás para frente:", alunos);
} 


else if (operacao === 8) {
    let listaTexto = alunos.join(" - ");
    console.log("[OPERAÇÃO 8] Lista de alunos formatada em texto:");
    console.log(listaTexto);
} 


else {
    console.log("Código de operação inválido! Escolha um número de 1 a 8.");
}
