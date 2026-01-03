// TEXTO PRINCIPAL
const texto = "Te amo más de lo que las palabras pueden decir ❤️";
let i = 0;

function escribirTexto() {
  if (i < texto.length) {
    document.getElementById("titulo").innerHTML += texto.charAt(i);
    i++;
    setTimeout(escribirTexto, 50);
  }
}

escribirTexto();

// LETRAS DE LA CANCIÓN
const letras = [
  { tiempo: 39, texto: "Quiero ser tu piel en el invierno" },
  { tiempo: 43, texto: "Para que el frío en ti no pueda entrar" },
  { tiempo: 14, texto: "Y si te tengo, lo tengo todo ❤️" }
];

const audio = document.getElementById("musica");
const letraDiv = document.getElementById("letra");
let indice = 0;

audio.addEventListener("timeupdate", () => {
  if (indice < letras.length && audio.currentTime >= letras[indice].tiempo) {
    letraDiv.style.opacity = 0;

    setTimeout(() => {
      letraDiv.innerText = letras[indice].texto;
      letraDiv.style.opacity = 1;
      indice++;
    }, 500);
  }
});
// BOTÓN PARA INICIAR TODO
const playBtn = document.getElementById("playBtn");

playBtn.addEventListener("click", () => {
  audio.play();              // ▶️ inicia la canción
  playBtn.style.display = "none"; // oculta el botón
});
