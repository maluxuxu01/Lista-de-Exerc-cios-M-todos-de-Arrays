let playlist = [
     "Numb",
    "In The End",
    "Enter Sandman",
    "Fear of the Dark",
    "Breaking the Law",
    "Master of Puppets",
    "The Trooper",
    "Paranoid"
];

let opcao = 1;

while (opcao != 0) {

    console.log("\n===== MINHA PLAYLIST =====");
    console.log("1 - Pesquisar música");
    console.log("2 - Criar seleção");
    console.log("3 - Remover música");
    console.log("4 - Inserir música");
    console.log("5 - Ordenar A-Z");
    console.log("6 - Inverter playlist");
    console.log("7 - Exibir playlist");
    console.log("0 - Sair");

    opcao = Number(prompt("Escolha uma opção:"));

    // Pesquisar música
    if (opcao == 1) {

        let musica = prompt("Digite o nome da música:");

        if (playlist.includes(musica)) {
            let posicao = playlist.indexOf(musica);

            console.log("A música existe na playlist.");
            console.log("Posição: " + posicao);
        } else {
            console.log("Essa música não está na playlist.");
        }
    }

    // Criar seleção
    else if (opcao == 2) {

        let inicio = Number(prompt("Digite a posição inicial:"));
        let fim = Number(prompt("Digite a posição final:"));

        let selecao = playlist.slice(inicio, fim);

        console.log("Nova seleção:");
        console.log(selecao.join(" | "));
    }

    // Remover música
    else if (opcao == 3) {

        let posicao = Number(prompt("Digite a posição da música:"));

        if (posicao >= 0 && posicao < playlist.length) {

            console.log("Música removida: " + playlist[posicao]);

            playlist.splice(posicao, 1);

        } else {
            console.log("Posição inválida.");
        }
    }

    // Inserir música
    else if (opcao == 4) {

        let musica = prompt("Digite o nome da música:");
        let posicao = Number(prompt("Digite a posição onde deseja colocar:"));

        playlist.splice(posicao, 0, musica);

        console.log("Música adicionada!");
    }

    // Ordenar
    else if (opcao == 5) {

        playlist.sort();

        console.log("Playlist organizada em ordem alfabética.");
    }

    // Inverter
    else if (opcao == 6) {

        playlist.reverse();

        console.log("Playlist invertida.");
    }

    // Exibir
    else if (opcao == 7) {

        console.log("\nPlaylist:");
        console.log(playlist.join(" | "));
    }

    else if (opcao == 0) {
        console.log("Programa encerrado.");
    }

    else {
        console.log("Opção inválida.");
    }
}
