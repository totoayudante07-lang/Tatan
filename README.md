# Tatan — 0.0.1
Prototipo de un pequeño mundo interactivo. No contiene fotografías originales.

## Probar
Publicar mediante GitHub Pages (Settings > Pages > Deploy from a branch > main > /root). No subir recuerdos personales a un sitio público. Abrir la URL publicada en Chrome o Safari. Para iPhone, Compartir > Añadir a pantalla de inicio.

Localmente, si tienes Python: `python -m http.server 8000` y abre http://localhost:8000. No abrir index.html directamente: los módulos y service worker necesitan HTTP(S).

## Auditoría
`npm test` con Node 22 ejecuta seis pruebas sin dependencias. Revisar en Safari real antes de entrega. Arte provisional, sin sonido ni recuerdos; movimiento limitado a rectángulo, sin colisiones con decoración. Motor Canvas provisional. El modo offline requiere una primera visita y almacenamiento conservado. Incrementar CACHE en sw.js en cada versión publicada.