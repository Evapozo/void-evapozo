// Para añadir contenido solo tienes que añadir una línea a esta lista.
// El orden de la lista es el orden en pantalla. en una tienda real el array se sustituiría por datos del servidor o de una API.
const elementos = [
  // Fila 1
  { tipo: "prenda", nombre: "Chaqueta Oscura", precio: 159, archivo: "../media/img/snow1.webp" },
  { tipo: "prenda", nombre: "Chaqueta Clara", precio: 159, archivo: "../media/img/snow2.webp" },
  { tipo: "media", archivo: "../media/img/snow6.webp", descripcion: "Detalle de la chaqueta" },
  { tipo: "prenda", nombre: "Camiseta Verde", precio: 55, archivo: "../media/img/glasses.webp" },
  // Fila 2
  { tipo: "media", archivo: "../media/img/sudaderas.jpg", descripcion: "Sudaderas negra y granate" },
  { tipo: "prenda", nombre: "Sudadera Negra", precio: 69, archivo: "../media/img/snow3.webp", nuevo: true },
  { tipo: "prenda", nombre: "Sudadera Granate", precio: 69, archivo: "../media/img/snow4.webp", nuevo: true },
  { tipo: "prenda", nombre: "Camiseta Rosa", precio: 55, archivo: "../media/img/snow5.webp" },
  // Fila 3
  { tipo: "media", archivo: "../media/video/video1.mp4", descripcion: "Vídeo de la campaña de invierno", grande: true },
  { tipo: "media", archivo: "../media/img/snow7.webp", descripcion: "Modelo en el campo", grande: true }
];

const tallas = ["XS", "S", "M", "L", "XL", "XXL"];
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

// ---------- CESTA ----------
const cestaLista = document.getElementById("cesta-lista");
const cestaCantidad = document.getElementById("cesta-cantidad");
const cestaTotal = document.getElementById("cesta-total");

const formatearPrecio = precio => `${precio.toFixed(2).replace(".", ",")} €`;

// Vuelve a dibujar la cesta a partir del array
function pintarCesta() {
  cestaLista.innerHTML = cesta.map((prenda, posicion) => `
    <div class="d-flex gap-3 py-3 border-bottom">
      <img src="${prenda.archivo}" alt="" width="88" height="130" class="object-fit-cover">
      <div class="flex-grow-1">
        <p class="mb-1">${prenda.nombre}</p>
        <p class="small text-secondary mb-2">Talla ${prenda.talla}</p>
        <p class="fs-5 fw-bold mb-0">${formatearPrecio(prenda.precio)}</p>
      </div>
      <button type="button" class="btn-close small align-self-start" data-posicion="${posicion}"
        aria-label="Eliminar ${prenda.nombre}, talla ${prenda.talla}"></button>
    </div>`).join("") || `<p class="py-3">Tu cesta está vacía.</p>`;

  const total = cesta.reduce((suma, prenda) => suma + prenda.precio, 0);
  cestaTotal.textContent = formatearPrecio(total);
  cestaCantidad.textContent = `(${cesta.length})`;
  contador.textContent = cesta.length;
  contador.closest("button").setAttribute("aria-label", `Abrir cesta de la compra, ${cesta.length} productos`);
}

// Clics en las tarjetas
rejilla.addEventListener("click", evento => {
  const mas = evento.target.closest(".mas");
  if (mas) {
    const foto = mas.closest(".foto");
    const estabaAbierta = foto.classList.contains("abierta");
    rejilla.querySelectorAll(".foto.abierta").forEach(f => mostrarTallas(f, false));
    mostrarTallas(foto, !estabaAbierta);
    return;
  }

  const boton = evento.target.closest("button[data-talla]");
  if (!boton) return;

  const prenda = elementos.find(item => item.nombre === boton.dataset.nombre);
  cesta.push({ ...prenda, talla: boton.dataset.talla });
  pintarCesta();
  mostrarTallas(boton.closest(".foto"), false);
});

// Clic en la X de la cesta
cestaLista.addEventListener("click", evento => {
  const quitar = evento.target.closest("button[data-posicion]");
  if (!quitar) return;

  cesta.splice(Number(quitar.dataset.posicion), 1);
  pintarCesta();
});

pintarCesta();