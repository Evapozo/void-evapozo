# VOID · E-commerce de moda urbana

Maquetación *mobile-first* de una tienda online de moda minimalista, con catálogo interactivo y cesta de la compra. Desarrollada con HTML5, Sass, Bootstrap 5.3 y JavaScript.

**[Ver la demo en vivo](https://evapozo.github.io/void-storefront/src/html/index.html)** · **[Reporte de testing](TESTING.md)** · **[Licencias](LICENCIAS.md)**

---

## Vistas previas

### Escritorio
![Portada de VOID en escritorio](src/media-bruto/img/portada.png)

### Móvil
<p align="center">
  <img src="src/media-bruto/img/portada-movil.png" alt="Portada de VOID en móvil" width="220">
</p>

La portada recibe al usuario con una imagen a pantalla completa y cabecera transparente con acceso a categorías, buscador, perfil y cesta. En pantallas pequeñas, la imagen cambia a formato vertical y la navegación se simplifica en un menú lateral.

---

## Funcionalidades

- **Catálogo dinámico (JS):** renderizado desde un array de datos (`productos.js`) que mezcla fichas de producto, fotografía y vídeo de campaña en bucle (`autoplay`, `muted`, `loop`, `playsinline`) sin controles nativos para mantener la estética minimalista.
- **Galería por producto:** permite alternar entre varias vistas o ángulos de cada prenda directamente desde la tarjeta, facilitando revisar cortes, acabados y detalles antes de añadir a la cesta.
- **Selector de color y talla:** permite cambiar entre variantes cromáticas de la prenda y elegir talla sobre la propia imagen, con interacción adaptada tanto a ratón como a pantallas táctiles en móvil para reducir pasos hasta la compra.
- **Cesta lateral (*drawer*):** permite añadir, eliminar y modificar cantidades en tiempo real, recalculando el subtotal y actualizando una barra de progreso visual hacia el umbral de envío gratuito.
- **Cabecera dinámica:** permanece transparente sobre la portada para dar protagonismo al *hero* y cambia a fondo sólido/blanco al hacer *scroll* para asegurar contraste y legibilidad en navegación, buscador, perfil y cesta.
- **Validación de formularios:** comprueba campos y formatos en el inicio de sesión y en la suscripción a la newsletter, orientando al usuario con retroalimentación clara antes del envío.
- **Imágenes responsivas y multimedia:** combina `<picture>` con `.webp` (incluyendo *media query* en el *hero* para escritorio y móvil) y respaldo `.jpg` en piezas estáticas, junto con audio ambiental (`<audio controls>`) en formato `.ogg` / `.mp3` bajo control manual del usuario.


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