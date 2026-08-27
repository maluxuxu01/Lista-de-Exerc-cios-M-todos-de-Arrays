// Criando o array com 6 nomes de alunos
const alunos = ["Ana", "Carlos", "João", "Mariana", "Pedro", "Beatriz"];

const nomeBusca = "João";

const posicao = alunos.indexOf(nomeBusca);

if (posicao !== -1) {
    console.log(`${nomeBusca} está na posição ${posicao}`);
} else {
    console.log(`${nomeBusca} não foi encontrado na lista.`);
}
