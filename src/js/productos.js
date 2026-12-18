const elementos = [
  // Fila 1
    {
    tipo: "prenda", nombre: "Chaqueta Tecnica Negra", precio: 159,
    colores: [
      { nombre: "Negro", hex: "#111111", archivo: "../media/img/snow1.webp",
        fotos: ["../media/img/snow2.webp", "../media/img/snow5.webp"] },
      { nombre: "Blanco", hex: "#f2f2f2", archivo: "../media/img/snow7.2.webp",
        fotos: ["../media/img/snow7.webp", "../media/img/snow6.webp"] }
    ]
  },
  {
    tipo: "prenda", nombre: "Chaqueta Tecnica Blanca", precio: 159,
    colores: [
      { nombre: "Blanco", hex: "#f2f2f2", archivo: "../media/img/snow7.2.webp",
        fotos: ["../media/img/snow7.webp", "../media/img/snow6.webp"] }
    ]
  },
  { tipo: "media", archivo: "../media/img/snow6.webp", descripcion: "Detalle de la chaqueta" },
  { tipo: "media", archivo: "../media/img/snow7.webp", descripcion: "Modelo en el campo", grande: true },
  {
    tipo: "prenda", nombre: "Gafas de Ski", precio: 55, archivo: "../media/img/glasses.webp",
    fotos: ["../media-bruto/img/glasses2.jpeg", "../media/img/snow7.webp"]
  },
  // Fila 2
  { tipo: "media", archivo: "../media-bruto/img/chaqueta_b1.jpeg", descripcion: "Sudaderas negra y granate" },
  {
    tipo: "prenda", nombre: "Sudadera Negra", precio: 69, archivo: "../media/img/snow3.webp", nuevo: true,
    fotos: ["../media/img/snow4.webp", "../media-bruto/img/chaqueta_b1.jpeg"]
  },
  {
    tipo: "prenda", nombre: "Pantalon Tecnico", precio: 69, archivo: "../media/img/snow4.webp", nuevo: true,
    fotos: ["../media/img/snow5.webp", "../media/img/snow3.webp"]
  },
  {
    tipo: "prenda", nombre: "Chaqueta Tecnica", precio: 55, archivo: "../media/img/snow5.webp",
    fotos: ["../media/img/snow7.webp", "../media/img/snow2.webp"]
  },
  { tipo: "media", archivo: "../media/video/video1.mp4", descripcion: "Vídeo de la campaña de invierno", grande: true },
  {
    tipo: "prenda", nombre: "Gorro de Lana", precio: 25, archivo: "../media/img/snow2.webp",
    fotos: ["../media/img/snow3.webp", "../media/img/snow4.webp"]
  },
  {
    tipo: "prenda", nombre: "Guantes de Invierno", precio: 35, archivo: "../media/img/snow1.webp",
    fotos: ["../media/img/snow5.webp", "../media/img/snow6.webp"]
  },
  {
    tipo: "prenda", nombre: "Pantalon Tecnico Azul", precio: 69, archivo: "../media/img/snow7.webp",
    fotos: ["../media/img/snow1.webp", "../media/img/snow3.webp"]
  },
];

const tallas = ["XS", "S", "M", "L", "XL"];
const cesta = [];
// Fotos de una prenda; si tiene colores, las del color elegido
function fotosDe(prenda, color = 0) {
  const origen = prenda.colores ? prenda.colores[color] : prenda;
  return [origen.archivo, ...(origen.fotos || [])];
}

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

  // Si la prenda tiene colores, se empieza con el primero
  const principal = item.colores ? item.colores[0] : item;

  const colores = item.colores ? `
      <div class="colores" role="group" aria-label="Colores de ${item.nombre}">
        ${item.colores.map((color, i) => `<button type="button" class="color${i === 0 ? " activo" : ""}" data-color="${i}" style="--color:${color.hex}" aria-label="${color.nombre}" aria-pressed="${i === 0}"></button>`).join("")}
      </div>` : "";

  const flechas = principal.fotos ? `
        <button type="button" class="flecha anterior" data-mover="-1" aria-label="Foto anterior de ${item.nombre}">&lt;</button>
        <button type="button" class="flecha siguiente" data-mover="1" aria-label="Foto siguiente de ${item.nombre}">&gt;</button>` : "";

  return `
    <article>
      <div class="foto" data-nombre="${item.nombre}">
        ${item.nuevo ? '<span class="etiqueta">New in</span>' : ""}
        ${crearMedia(principal.archivo, item.nombre)}
        ${flechas}
        <div class="tallas">${botones}</div>
        <button type="button" class="mas" aria-label="Ver tallas de ${item.nombre}" aria-expanded="false">+</button>
      </div>
      <div class="info">
        <h3>${item.nombre}</h3>
        <p>${item.precio.toFixed(2).replace(".", ",")} €</p>
      </div>${colores}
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

const ENVIO_GRATIS = 100; // euros necesarios para el envío gratuito
const formatearPrecio = precio => `${precio.toFixed(2).replace(".", ",")} €`;

// Vuelve a dibujar la cesta a partir del array
function pintarCesta() {
  cestaLista.innerHTML = cesta.map((prenda, posicion) => `
    <div class="cesta-item">
      <img src="${prenda.archivo}" alt="">
      <div>
        <p class="nombre">${prenda.nombre}</p>
        <p class="precio">${formatearPrecio(prenda.precio)}</p>
        <p class="talla">Talla ${prenda.talla}${prenda.color ? " · " + prenda.color : ""}</p>
        <div class="controles">
          <div class="cantidad" role="group" aria-label="Cantidad de ${prenda.nombre}">
            <button type="button" data-cambio="-1" data-posicion="${posicion}"
              aria-label="Quitar una unidad" ${prenda.cantidad === 1 ? "disabled" : ""}>−</button>
            <span>${prenda.cantidad}</span>
            <button type="button" data-cambio="1" data-posicion="${posicion}"
              aria-label="Añadir una unidad">+</button>
          </div>
          <button type="button" class="papelera" data-eliminar data-posicion="${posicion}"
            aria-label="Eliminar ${prenda.nombre}, talla ${prenda.talla}">
            <i class="bi bi-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
      <button type="button" class="btn-close eliminar" data-eliminar data-posicion="${posicion}"
        aria-label="Eliminar ${prenda.nombre}, talla ${prenda.talla}"></button>
    </div>`).join("") || `<p class="py-3 text-center">Tu cesta está vacía.</p>`;

  const unidades = cesta.reduce((suma, prenda) => suma + prenda.cantidad, 0);
  const total = cesta.reduce((suma, prenda) => suma + prenda.precio * prenda.cantidad, 0);
  cestaTotal.textContent = formatearPrecio(total);
  document.getElementById("cesta-total-boton").textContent = formatearPrecio(total);
  document.getElementById("cesta-articulos").textContent = `${unidades} ${unidades === 1 ? "artículo" : "artículos"}`;

  const falta = ENVIO_GRATIS - total;
  document.getElementById("envio-mensaje").textContent = falta > 0
    ? `¡Te faltan ${formatearPrecio(falta)} para el envío gratuito!`
    : "¡Tienes envío gratuito!";
  document.getElementById("envio-barra").value = Math.min(100, total / ENVIO_GRATIS * 100);
  cestaCantidad.textContent = `(${unidades})`;
  contador.textContent = unidades;
  contador.closest("button").setAttribute("aria-label", `Abrir cesta de la compra, ${unidades} productos`);
}

// Clics en las tarjetas
rejilla.addEventListener("click", evento => {
  // Círculo de color: cambia la foto y marca el círculo elegido
  const circulo = evento.target.closest(".color");
  if (circulo) {
    const articulo = circulo.closest("article");
    const foto = articulo.querySelector(".foto");
    const prenda = elementos.find(item => item.nombre === foto.dataset.nombre);
    const indice = Number(circulo.dataset.color);
    foto.dataset.color = indice;
    foto.dataset.indice = 0;
    foto.querySelector("img").src = prenda.colores[indice].archivo;
    articulo.querySelectorAll(".color").forEach(c => {
      c.classList.toggle("activo", c === circulo);
      c.setAttribute("aria-pressed", c === circulo);
    });
    return;
  }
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
  const talla = boton.dataset.talla;
  // Si ya está esa prenda en esa talla, solo sube la cantidad
    // Color elegido en la tarjeta (si la prenda tiene colores)
  const color = prenda.colores ? prenda.colores[Number(boton.closest(".foto").dataset.color || 0)] : null;
  const nombreColor = color ? color.nombre : undefined;
  // Si ya está esa prenda en esa talla y color, solo sube la cantidad
  const repetida = cesta.find(p => p.nombre === prenda.nombre && p.talla === talla && p.color === nombreColor);
  if (repetida) {
    repetida.cantidad++;
  } else {
    cesta.push({ ...prenda, talla, color: nombreColor, archivo: color ? color.archivo : prenda.archivo, cantidad: 1 });
  }
  pintarCesta();
  mostrarTallas(boton.closest(".foto"), false);
});

// Clics dentro de la cesta: +, − y X
cestaLista.addEventListener("click", evento => {
  const control = evento.target.closest("button[data-posicion]");
  if (!control) return;

  const posicion = Number(control.dataset.posicion);
  if (control.hasAttribute("data-eliminar")) {
    cesta.splice(posicion, 1);
  } else {
    cesta[posicion].cantidad += Number(control.dataset.cambio);
  }
  pintarCesta();
});

pintarCesta();

// Flechas para pasar las fotos de una prenda
rejilla.addEventListener("click", evento => {
  const flecha = evento.target.closest(".flecha");
  if (!flecha) return;

  const foto = flecha.closest(".foto");
  const prenda = elementos.find(item => item.nombre === foto.dataset.nombre);
  const fotos = fotosDe(prenda, Number(foto.dataset.color || 0));
  // El % hace que después de la última vuelva a la primera
  const indice = (Number(foto.dataset.indice || 0) + Number(flecha.dataset.mover) + fotos.length) % fotos.length;
  foto.dataset.indice = indice;
  foto.querySelector("img").src = fotos[indice];
});