// Criando o array contendo 8 músicas
let playlist = [
    "Bohemian Rhapsody",
    "Billie Jean",
    "Hotel California",
    "Shape of You",
    "Blinding Lights",
    "Stayin Alive",
    "Lose Yourself",
    "Yellow"
];
console.log("🎵 PLAYLIST INICIAL 🎵");
console.log(playlist);

let temMusica = playlist.includes("Hotel California");
console.log(`\n1. 'Hotel California' está na playlist?: ${temMusica}`);


let indiceMusica = playlist.indexOf("Hotel California");
console.log(`2. Posição de 'Hotel California': ${indiceMusica}`);

let miniPlaylist = playlist.slice(1, 4);
console.log("3. Mini seleção favoritada:", miniPlaylist);

playlist.splice(3, 1);
console.log("4. Playlist após remover 'Shape of You':", playlist);


playlist.sort();
console.log("5. Playlist ordenada de A-Z:", playlist);


playlist.reverse();
console.log("6. Playlist invertida de Z-A:", playlist);

let playlistFormatada = playlist.join("\n📻 "); 
console.log("\n📻 --- PLAYLIST FINAL --- 📻");
console.log("📻 " + playlistFormatada);
