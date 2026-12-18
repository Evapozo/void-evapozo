# VOID · E-commerce de moda urbana

Maquetación *mobile-first* de una tienda online de moda minimalista, con catálogo interactivo y cesta de la compra. Desarrollada con HTML5, Sass, Bootstrap 5.3 y JavaScript.

**[Ver la demo en vivo](https://evapozo.github.io/void-storefront/src/html/index.html)** · **[Reporte de testing](TESTING.md)** · **[Licencias](LICENCIAS.md)**

---

## Vistas previas

| Escritorio | Móvil |
| :---: | :---: |
| ![Portada de VOID en escritorio](src/media-bruto/img/portada.png) | <img src="src/media-bruto/img/portada-movil.png" alt="Portada de VOID en móvil" width="220"> |

La portada recibe al usuario con una imagen a pantalla completa y cabecera transparente con acceso a categorías, buscador, perfil y cesta. En pantallas pequeñas, la imagen cambia a formato vertical y la navegación se simplifica en un menú lateral.

---

## Funcionalidades

- **Catálogo dinámico (JS):** generado a partir de un array de datos, combinando productos, fotografía y vídeo.
- **Galería por producto:** permite alternar entre varias fotos de cada prenda.
- **Selector de talla:** integrado sobre la propia imagen y adaptado a ratón y pantallas táctiles.
- **Cesta lateral:** añadir, eliminar y modificar cantidades, con subtotal y barra de progreso hasta el envío gratuito.
- **Cabecera dinámica:** transparente sobre la portada y blanca al hacer scroll.
- **Validación de formularios:** en el inicio de sesión y la newsletter.
- **Imágenes responsivas:** adaptadas a cada dispositivo mediante `<picture>`.

<p align="center">
  <img src="src/media-bruto/img/catalogo.jpg" alt="Catálogo de productos" width="580">
    
  <img src="src/media-bruto/img/cesta.png" alt="Cesta de la compra" width="220">
</p>

---

## Multimedia y requisitos técnicos

- **Imágenes responsivas:** uso de `<picture>` con `.webp` (incluyendo *media query* en el hero para escritorio/móvil) y respaldo `.jpg` en las imágenes estáticas (`index.html`).
- **Audio y vídeo:** vídeo de campaña integrado en la rejilla dinámica (`productos.js`) con soporte `.webm` / `.mp4`, y audio ambiental (`<audio controls>`) con `.ogg` / `.mp3` en control manual sin *autoplay* invasivo.
- **Testeo multi-dispositivo y repositorio:** pruebas cross-browser/cross-device documentadas en [TESTING.md](TESTING.md) y recursos centralizados en la carpeta `/media/`.

> **¿Por qué no se incluye `controls` en el vídeo de la rejilla?**
> El vídeo funciona como un **escaparate ambiental en bucle** (`autoplay`, `muted`, `loop`, `playsinline`) dentro del catálogo. Ocultar los controles nativos mantiene la estética minimalista de la marca, evita tapar el encuadre y previene clics accidentales sobre las tarjetas en móvil y escritorio.

---

## Tecnologías y decisiones de desarrollo

| Área | Herramientas |
| --- | --- |
| Estructura | HTML5 semántico |
| Estilos | Sass (SCSS), Bootstrap 5.3, Bootstrap Icons |
| Interactividad | JavaScript (ES6+) y componentes de Bootstrap |
| Diseño | UI Kit definido en Figma |

- **Personalización de Bootstrap desde Sass:** colores, tipografía y bordes redefinidos mediante variables antes de importar el framework.
- **Estilos organizados en parciales:** separación modular de variables, botones, cabecera y productos.
- **Accesibilidad:** etiquetas ARIA, textos para lectores de pantalla y avisos dinámicos en la cesta.
- **Optimización de recursos:** imágenes en formato WebP y carga diferida (*lazy loading*) en el catálogo.

---

## Estructura del proyecto

```text
src/
├── html/          Páginas: portada e inicio de sesión
├── scss/          Estilos propios y Bootstrap
├── css/           CSS compilado y fuentes de iconos
├── js/            Catálogo, cesta, formularios y cabecera
├── media/         Imágenes, vídeo y audio optimizados
├── media-bruto/   Recursos originales
└── img/           Imágenes de apoyo y capturas