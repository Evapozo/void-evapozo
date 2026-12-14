# VOID · E-commerce de moda urbana

Maquetación *mobile-first* de una tienda online de moda minimalista, con catálogo interactivo y cesta de la compra. Desarrollada con HTML5, Sass, Bootstrap 5.3 y JavaScript.

**[Ver la demo en vivo](https://evapozo.github.io/void-storefront/src/html/index.html)**

## Vista en escritorio

La portada recibe al usuario con una imagen a pantalla completa y una cabecera transparente, con acceso directo a las categorías, el buscador, el perfil y la cesta.

![Portada de VOID en escritorio](src/media-bruto/img/portada.png)

## Vista en móvil

En pantallas pequeñas, la portada cambia a una imagen vertical y la navegación se simplifica en un menú lateral.

<p align="center">
  <img src="src/media-bruto/img/portada-movil.png" alt="Portada de VOID en móvil" width="220">
</p>

## Funcionalidades

- **Catálogo generado con JavaScript** a partir de un array de datos, combinando productos, fotografía y vídeo.
- **Galería por producto** para pasar entre varias fotos de cada prenda.
- **Selector de talla** sobre la propia imagen, adaptado a ratón y a pantallas táctiles.
- **Cesta lateral** para añadir, eliminar y cambiar cantidades, con subtotal y barra de progreso hasta el envío gratuito.
- **Cabecera dinámica**, transparente sobre la portada y blanca al hacer scroll.
- **Validación de formularios** en el inicio de sesión y la newsletter.
- **Imagen adaptada a cada dispositivo** mediante `<picture>`.

### Catálogo

<p align="center">
  <img src="src/media-bruto/img/catalogo.jpg" alt="Catálogo de productos" width="600">
</p>

### Cesta de la compra

<p align="center">
  <img src="src/media-bruto/img/cesta.png" alt="Cesta de la compra" width="240">
</p>

## Tecnologías

| Área | Herramientas |
| --- | --- |
| Estructura | HTML5 semántico |
| Estilos | Sass (SCSS), Bootstrap 5.3, Bootstrap Icons |
| Interactividad | JavaScript (ES6+) y componentes de Bootstrap |
| Diseño | UI Kit definido en Figma |

## Decisiones de desarrollo

- **Personalización de Bootstrap desde Sass:** colores, tipografía y bordes se redefinen mediante variables antes de importar el framework.
- **Estilos organizados en parciales** para separar variables, botones, cabecera y productos.
- **Accesibilidad:** etiquetas ARIA, textos para lectores de pantalla y avisos dinámicos en la cesta.
- **Recursos optimizados:** imágenes en formato WebP y carga diferida en el catálogo.

## Cómo ejecutarlo

```bash
git clone https://github.com/Evapozo/void-storefront.git
cd void-storefront
```

Abre `src/html/index.html` en el navegador. No requiere instalación.

Para modificar los estilos, compila `src/scss/custom.scss` con la extensión **Live Sass Compiler** de VS Code (configuración incluida).

## Estructura

```
src/
├── html/          Páginas: portada e inicio de sesión
├── scss/          Estilos propios y Bootstrap
├── css/           CSS compilado y fuentes de iconos
├── js/            Catálogo, cesta, formularios y cabecera
├── media/         Imágenes, vídeo y audio optimizados
├── media-bruto/   Recursos originales
└── img/           Imágenes de apoyo y capturas
```

## Alcance y próximos pasos

Es un proyecto de maquetación front-end: no tiene servidor, los formularios no envían datos, la cesta se vacía al recargar y el pago no está implementado.

- [ ] Guardar la cesta con `localStorage`
- [ ] Páginas de categoría y de producto
- [ ] Buscador funcional
- [ ] Lanzamiento de la colección de invierno, con vídeo y audio ambiental

## Validación

Capturas de validación: [portada](src/img/readme/validacion-index.png) · [inicio de sesión](src/img/readme/validacion-login.png) · [CSS](src/img/readme/validacion-css.png)

## Créditos y licencias

Fotografía y vídeo de Pexels, audio de Pixabay y logotipo generado con IA. El detalle de autores y licencias está en [LICENCIAS.md](LICENCIAS.md).

---

Proyecto desarrollado por [@Evapozo](https://github.com/Evapozo).
