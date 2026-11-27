# VOID · Práctica de maquetación

Plataforma de moda desarrollada con HTML5, Sass y Bootstrap 5.3 bajo arquitectura *mobile-first*. 

El sitio aprovecha el sistema de rejilla y utilidades de Bootstrap para ofrecer una experiencia editorial, complementada con paneles Offcanvas nativos de Bootstrap tanto para el carrito de compras como para una interfaz de búsqueda interactiva con prendas sugeridas.

## Implementación Futura: *Drop* de Colección de Invierno

Como evolución prevista del proyecto, la pantalla principal (*Home*) está concebida para adaptarse al lanzamiento de un ***drop* de temporada (Colección de Invierno)**. En el sector del *fashion e-commerce*, es habitual reconfigurar dinámicamente el escaparate principal de la tienda para destacar cápsulas o lanzamientos limitados. Para esta fase futura, se integrará el material audiovisual seleccionado (fotografía editorial, vídeo atmosférico y audio ambiental sutil) con el fin de jerarquizar el lanzamiento y reforzar la estética invernal de **VOID**.

## Estructura

```text
void/
├── .vscode/
│   └── settings.json           → Configuración de Live Sass Compiler
├── media-bruto/                → Recursos multimedia originales sin procesar
│   ├── audio/
│   ├── img/
│   └── video/
├── src/                        → Código fuente y recursos optimizados de producción
│   ├── css/
│   │   ├── custom.css          → CSS compilado desde Sass
│   │   ├── bootstrap-icons.min.css → Bootstrap Icons local
│   │   └── fonts/              → Fuentes de Bootstrap Icons
│   ├── img/                    → Imágenes base y capturas de validación
│   ├── js/
│   │   ├── bootstrap.bundle.min.js
│   │   └── script.js           → Validación de formularios + control de Offcanvas + cabecera dinámica
│   ├── media/                  → Recursos multimedia optimizados para la web
│   │   ├── audio/
│   │   ├── img/
│   │   └── video/
│   ├── scss/
│   │   ├── _variables.scss     → Colores, fuentes y bordes del UI Kit
│   │   ├── _botones.scss       → Retoques planos de botones y marca
│   │   ├── _header.scss        → Cabecera dinámica 
│   │   ├── _offcanvas.scss     → Menú lateral de categoría
│   │   ├── custom.scss         → Archivo principal que se compila
│   │   └── bootstrap/          → Fuente SCSS local de Bootstrap 5.3.8
│   ├── index.html              → Home: navbar, hero, categorías, newsletter, footer y paneles offcanvas
│   └── login.html              → Acceso de usuario, formulario
├── .gitignore
├── LICENCIAS.md                → Documentación legal y atribución de recursos (CC0 / Dominio Público)
└── README.md                   → Documentación del proyecto
```

## Propiedad Intelectual

Todos los recursos gráficos, audiovisuales y sonoros empleados cuentan con licencias libres (**Dominio Público / CC0** o equivalentes). El desglose completo de autores, fuentes y licencias se encuentra detallado en [`LICENCIAS.md`](./LICENCIAS.md).

## Capturas de validación

Validación de index.html:
![Validación de index.html](src/img/readme/validacion-index.png)

Validación de login.html:
![Validación de login.html](src/img/readme/validacion-login.png)

Validación de custom.css:
![Validación de custom.css](src/img/readme/validacion-css.png)