const contenedor = document.querySelector(".hearts");

function crearCorazon() {
  const corazon = document.createElement("div");
  corazon.classList.add("heart");
  corazon.innerHTML = "❤";

  // posición horizontal aleatoria
  corazon.style.left = Math.random() * 100 + "vw";

  // tamaño aleatorio
  const size = Math.random() * 18 + 14;
  corazon.style.fontSize = size + "px";

  // duración aleatoria
  const duracion = Math.random() * 5 + 6;
  corazon.style.animationDuration = duracion + "s";

  // algunos giran, otros no
  const gira = Math.random() > 0.5;
  corazon.style.setProperty(
    "--rotacion",
    gira ? (Math.random() * 360 - 180) + "deg" : "0deg"
  );

  contenedor.appendChild(corazon);

  setTimeout(() => {
    corazon.remove();
  }, duracion * 1000);
}

// frecuencia de aparición
setInterval(crearCorazon, 350);
