const canciones = ["./canciones/Snake Eater - Release.mp3",
    "./canciones/Teddybears - Punkrocker (feat. Iggy Pop) [Official Video] - Atlantic Records.mp3",
    "./canciones/The Poet and the Muse - Old Gods of Asgard.mp3"
]
const titulos = ["snake eater",
    "punkrocker",
    "the poet and the muse"
]
const portadas = ["./portadas/Metal_Gear_Solid_3_Snake_Eater_The_First_Bite_cover.webp",
    "./portadas/punkrocker.jpg",
    "./portadas/old gods of asgard.jpg"
]

const imagen = document.getElementById("imagen");
const titulo = document.getElementById("titulo");
const audio = document.getElementById("cancion");
const btn = document.getElementById("play-pausa");

let posicion = 0;

function cambio(){
    titulo.textContent = titulos[posicion];
    imagen.src = portadas[posicion];
    audio.src = canciones[posicion];
}

cambio();

function playPausa(){
    if(audio.paused){
        audio.play();
        btn.textContent = "❚❚";
    }else{
        audio.pause();
        btn.textContent = "▶";
    }
}
function anterior(){
    posicion = (posicion - 1  + canciones.length) % canciones.length;
    cambio();
    audio.play();
}
function siguiente(){
    posicion = (posicion + 1) % canciones.length;
    cambio();
    audio.play();
}