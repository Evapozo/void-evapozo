// Para añadir contenido solo tienes que añadir una línea a esta lista.
// El orden de la lista es el orden en pantalla. en una tienda real el array se sustituiría por datos del servidor o de una API.
const elementos = [
  // Fila 1
  { tipo: "prenda", nombre: "Chaqueta Oscura", precio: 159, archivo: "img/chaqueta-oscura.jpg" },
  { tipo: "prenda", nombre: "Chaqueta Clara", precio: 159, archivo: "img/chaqueta-clara.jpg" },
  { tipo: "media", archivo: "img/detalle.jpg", descripcion: "Detalle de la chaqueta" },
  { tipo: "prenda", nombre: "Camiseta Verde", precio: 55, archivo: "img/camiseta-verde.jpg" },
  // Fila 2
  { tipo: "media", archivo: "img/sudaderas.jpg", descripcion: "Sudaderas negra y granate" },
  { tipo: "prenda", nombre: "Sudadera Negra", precio: 69, archivo: "img/sudadera-negra.jpg", nuevo: true },
  { tipo: "prenda", nombre: "Sudadera Granate", precio: 69, archivo: "img/sudadera-granate.jpg", nuevo: true },
  { tipo: "prenda", nombre: "Camiseta Rosa", precio: 55, archivo: "img/camiseta-rosa.jpg" },
  // Fila 3
  { tipo: "media", archivo: "video/campana.mp4", descripcion: "Vídeo de la campaña de invierno", grande: true },
  { tipo: "media", archivo: "img/campana.jpg", descripcion: "Modelo en el campo", grande: true }
];

const tallas = ["S", "M", "L", "XL"];
const cesta = [];

const rejilla = document.getElementById("rejilla");
const contador = document.getElementById("contador");

// Devuelve un <video> o un <img> según la extensión del archivo
function crearMedia(archivo, texto) {
  if (archivo.endsWith(".mp4")) {
    return `<video src="${archivo}" autoplay muted loop playsinline aria-label="${texto}"></video>`;
  }
  return `<img src="${archivo}" alt="${texto}" loading="lazy">`;
}

function crearTarjeta(item) {
  if (item.tipo === "media") {
    return `<div class="media${item.grande ? " grande" : ""}">${crearMedia(item.archivo, item.descripcion)}</div>`;
  }

  const botones = tallas
    .map(talla => `<button type="button" data-nombre="${item.nombre}" data-talla="${talla}">${talla}</button>`)
    .join("");

  return `
    <article>
      <div class="foto">
        ${item.nuevo ? '<span class="etiqueta">New in</span>' : ""}
        ${crearMedia(item.archivo, item.nombre)}
        <div class="tallas">${botones}</div>
        <button type="button" class="mas" aria-label="Ver tallas de ${item.nombre}" aria-expanded="false">+</button>
      </div>
      <div class="info">
        <h3>${item.nombre}</h3>
        <p>${item.precio.toFixed(2).replace(".", ",")} €</p>
      </div>
    </article>`;
}

rejilla.innerHTML = elementos.map(crearTarjeta).join("");

// Abre o cierra el recuadro de tallas de una foto
function mostrarTallas(foto, abrir) {
  foto.classList.toggle("abierta", abrir);
  foto.querySelector(".mas").setAttribute("aria-expanded", abrir);
}

// Un solo "escuchador" para todos los botones de la rejilla
rejilla.addEventListener("click", evento => {
  const mas = evento.target.closest(".mas");
  if (mas) {
    const foto = mas.closest(".foto");
    const estabaAbierta = foto.classList.contains("abierta");
    // Cierra las demás para que solo haya un recuadro abierto
    rejilla.querySelectorAll(".foto.abierta").forEach(f => mostrarTallas(f, false));
    mostrarTallas(foto, !estabaAbierta);
    return;
  }

  const boton = evento.target.closest("button[data-talla]");
  if (!boton) return;

  cesta.push({ nombre: boton.dataset.nombre, talla: boton.dataset.talla });
  contador.textContent = cesta.length;
  mostrarTallas(boton.closest(".foto"), false);
});
