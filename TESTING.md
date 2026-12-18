# Reporte de testing — VOID Storefront

**Fecha:** 18/12/2026

## 1. Pruebas responsive (cross-device)

Pruebas realizadas con el modo de simulación de dispositivos de DevTools, caché desactivada y pestaña **Red (Network)** abierta.

| Dispositivo simulado | Resolución (px) | Navegador | Resultado |
| --- | --- | --- | --- |
| iPhone 16 | 393×852 | Chrome | OK |
| iPad Air | 820×1180 | Edge | OK |
| Escritorio | 1280×720+ | Edge | OK |

## 2. Pruebas multimedia (cross-browser)

| Comprobación | Chrome | Edge |
| --- | --- | --- |
| Imágenes WebP y `srcset` (con respaldo JPG) | OK | OK |
| Vídeo WebM/MP4 | OK | OK |
| Audio OGG/MP3 | OK | OK |
| Red sin errores (404) | OK | OK |

## 3. Evidencias visuales

**Chrome — iPhone 16**
![Hero en iPhone 16](src/media/capturas/hero_iphone.png)
![Carga de imágenes en Chrome](src/media/capturas/img_chrome.png)
![Carga de audio y vídeo en Chrome](src/media/capturas/audio_video_chrome.png)

**Edge — iPad Air y Escritorio**
![Hero en escritorio](src/media/capturas/hero_desktop.png)
![Hero en iPad Air](src/media/capturas/hero_ipad.png)
![Carga de imágenes en Edge](src/media/capturas/img_edge.png)
![Carga de audio y vídeo en Edge](src/media/capturas/audio_video_edge.png)

## 4. Conclusión

- **Incidencias:** Ninguna bloqueante; se mantiene revisada la consola para evitar avisos/errores residuales antes de la entrega.
- **Resultado:** El diseño responsive y los recursos multimedia cargan y se reproducen correctamente en Chrome y Edge.