const elementos = [
  // Fila 1
  {
    tipo: "prenda", nombre: "Chaqueta Tecnica Negra", precio: 159,
    colores: [
      {
        nombre: "Negro", hex: "#111111", archivo: "../media/img/chaqueta2.webp",
        fotos: ["../media/img/chaqueta1.webp" ]
      },
      {
        nombre: "Blanco", hex: "#f2f2f2", archivo: "../media/img/chaqueta_b2.webp",
        fotos: ["../media/img/chaqueta_b1.webp"]
      }
    ]
  },
  {
    tipo: "prenda", nombre: "Chaqueta Tecnica Blanca", precio: 159,
    colores: [
      {
        nombre: "Blanco", hex: "#f2f2f2", archivo: "../media/img/chaqueta_b2.webp",
        fotos: ["../media/img/chaqueta_b1.webp"]
      },
      {
        nombre: "Negro", hex: "#111111", archivo: "../media/img/chaqueta2.webp",
        fotos: ["../media/img/chaqueta1.webp" ]
      }
    ]
  },
  { tipo: "media", archivo: "../media/img/snow6.webp", descripcion: "Detalle de la chaqueta" },
  { tipo: "media", archivo: "../media/img/snow7.webp", descripcion: "Modelo en la nieve", grande: true },
  {
    tipo: "prenda", nombre: "Gafas Ski", precio: 55, categoria: "accesorio",
    archivo: "../media/img/gafas.webp",
    fotos: ["../media/img/gafas2.webp"]
  },
  // Fila 2
  {
    tipo: "prenda", nombre: "Gafas Ski Rojas", precio: 55, archivo: "../media/img/gafas_rojas2.webp", nuevo: true,
    fotos: ["../media/img/gafas_rojas.webp"], tallas: ["ONE SIZE"]
  },
  { tipo: "media", archivo: "../media/img/snow3.webp", descripcion: "Imagen 3" },
  {
    tipo: "prenda", nombre: "Pantalon Tecnico", precio: 69, nuevo: true,
    colores: [
       {
        nombre: "Negro", hex: "#111111", archivo: "../media/img/pantalon1.webp",
        fotos: ["../media/img/pantalon2.webp" ]
      },
      {
        nombre: "Blanco", hex: "#f2f2f2", archivo: "../media/img/pantalon_b2.webp",
        fotos: ["../media/img/pantalon_b1.webp"]
      }
    ]
  },
  {
    tipo: "prenda", nombre: "Chaqueta Tecnica", precio: 55, archivo: "../media/img/chaqueta2.webp",
    fotos: ["../media/img/chaqueta1.webp", "../media/img/snow2.webp"]
    
  },
  { tipo: "media", archivo: "../media/video/video1.mp4", descripcion: "Vídeo de la campaña de invierno", grande: true },
  {
    tipo: "prenda", nombre: "Gorro de Lana", precio: 25, categoria: "accesorio",
    archivo: "../media/img/gorro.webp"
  },
  {
    tipo: "prenda", nombre: "Bufanda", precio: 35, categoria: "accesorio",
    archivo: "../media/img/bufanda1.webp"
    
  },
  {
    tipo: "prenda", nombre: "Pantalon Tecnico", precio: 69, archivo: "../media/img/snow7.webp",
    fotos: ["../media/img/snow1.webp", "../media/img/snow3.webp"]
  }
];

// Devuelve las tallas del artículo (o ONE SIZE si es accesorio)
function obtenerTallas(item) {
  if (Array.isArray(item.tallas) && item.tallas.length > 0) return item.tallas;
  if (item.categoria === "accesorio" || item.tipo === "accesorio") return ["ONE SIZE"];
  return ["XS", "S", "M", "L", "XL"];
}

const cesta = [];

// Fotos de una prenda según el color seleccionado
function fotosDe(prenda, color = 0) {
  const origen = prenda.colores ? prenda.colores[color] : prenda;
  return [origen.archivo, ...(origen.fotos || [])];
}

const rejilla = document.getElementById("rejilla");
const contador = document.getElementById("contador");

// Crea <video> o <img> según la extensión
function crearMedia(archivo, texto) {
  if (archivo.endsWith(".mp4")) {
    return `<video src="${archivo}" autoplay muted loop playsinline aria-label="${texto}"></video>`;
  }
  return `<img src="${archivo}" alt="${texto}" loading="lazy">`;
}

// Genera el HTML de cada tarjeta o bloque multimedia
function crearTarjeta(item, indice) {
  if (item.tipo === "media") {
    return `<div class="media${item.grande ? " grande" : ""}">${crearMedia(item.archivo, item.descripcion)}</div>`;
  }

  const tallas = obtenerTallas(item);
  const botones = tallas
    .map(talla => `<button type="button" data-nombre="${item.nombre}" data-talla="${talla}">${talla}</button>`)
    .join("");

  const principal = item.colores ? item.colores[0] : item;

  const colores = item.colores ? `
    <div class="colores" role="group" aria-label="Colores de ${item.nombre}">
      ${item.colores.map((color, i) => `<button type="button" class="color${i === 0 ? " activo" : ""}" data-color="${i}" style="--color:${color.hex}" aria-label="${color.nombre}" aria-pressed="${i === 0}"></button>`).join("")}
    </div>` : "";

  const flechas = principal.fotos ? `
    <button type="button" class="flecha anterior" data-mover="-1" aria-label="Foto anterior de ${item.nombre}"><</button>
    <button type="button" class="flecha siguiente" data-mover="1" aria-label="Foto siguiente de ${item.nombre}">></button>` : "";

  return `
    <article>
      <div class="foto" data-indice-elem="${indice}" data-nombre="${item.nombre}">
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

// Abre o cierra el selector de tallas en móvil
function mostrarTallas(foto, abrir) {
  foto.classList.toggle("abierta", abrir);
  foto.querySelector(".mas").setAttribute("aria-expanded", abrir);
}

// ---------- CESTA ----------
const cestaLista = document.getElementById("cesta-lista");
const cestaCantidad = document.getElementById("cesta-cantidad");
const cestaTotal = document.getElementById("cesta-total");

const ENVIO_GRATIS = 100;
const formatearPrecio = precio => `${precio.toFixed(2).replace(".", ",")} €`;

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

// Delegación de eventos en la rejilla: color, flechas, botón + y añadir a cesta
rejilla.addEventListener("click", evento => {
  const circulo = evento.target.closest(".color");
  if (circulo) {
    const articulo = circulo.closest("article");
    const foto = articulo.querySelector(".foto");
    const prenda = elementos[Number(foto.dataset.indiceElem)];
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

  const flecha = evento.target.closest(".flecha");
  if (flecha) {
    const foto = flecha.closest(".foto");
    const prenda = elementos[Number(foto.dataset.indiceElem)];
    const fotos = fotosDe(prenda, Number(foto.dataset.color || 0));
    const indice = (Number(foto.dataset.indice || 0) + Number(flecha.dataset.mover) + fotos.length) % fotos.length;
    foto.dataset.indice = indice;
    foto.querySelector("img").src = fotos[indice];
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

  const foto = boton.closest(".foto");
  const prenda = elementos[Number(foto.dataset.indiceElem)];
  const talla = boton.dataset.talla;
  const color = prenda.colores ? prenda.colores[Number(foto.dataset.color || 0)] : null;
  const nombreColor = color ? color.nombre : undefined;

  const repetida = cesta.find(p => p.nombre === prenda.nombre && p.talla === talla && p.color === nombreColor);
  if (repetida) {
    repetida.cantidad++;
  } else {
    cesta.push({
      ...prenda,
      talla,
      color: nombreColor,
      archivo: color ? color.archivo : prenda.archivo,
      cantidad: 1
    });
  }
  pintarCesta();
  mostrarTallas(foto, false);
});

// Controles de cantidad y eliminación dentro de la cesta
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