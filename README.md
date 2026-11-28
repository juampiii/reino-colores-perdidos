# El Reino de los Colores Perdidos

Aventura interactiva en español sobre teoría del color: ocho pruebas, pistas, explicaciones y un final. Sin compilación, sin backend y sin servicios de terceros.

## Probar en local

Requiere Node.js 22 o superior. No hay dependencias que instalar.

```sh
node preview.mjs
```

Abre <http://127.0.0.1:4174/>. El servidor escucha solo en loopback.

Pruebas y comprobaciones de sintaxis:

```sh
node --test tests/*.test.mjs
node --check web/app.js
node --check web/game.js
```

## Docker

```sh
docker compose up -d --build
curl -I http://127.0.0.1:8091/
```

Por defecto el puerto se publica solo en `127.0.0.1:8091`. `ESCAPE_BIND_IP` permite cambiar la IP de publicación; no hay autenticación, así que exponer el juego fuera de una red de confianza lo deja abierto a cualquiera que tenga el enlace.

La imagen se basa en nginx con digest fijado, sistema de archivos de solo lectura, sin capacidades extra y con cabeceras de seguridad (CSP restrictiva, `nosniff`, `X-Robots-Tag`).

## Personalizar el final

Edita `web/finale.json` (título, mensaje, texto del meme y firma). Los valores por defecto también están en `web/app.js`. El editor en `?edit=1` descarga un JSON nuevo; no guarda nada en el servidor. Tras cambiar el archivo, reconstruye la imagen con `docker compose up -d --build`.

## Progreso

El progreso (cristales, ajustes y pistas) se guarda en `localStorage` bajo la clave `reino-colores-v1`. No se sincroniza entre dispositivos y puede perderse en navegación privada o con el almacenamiento bloqueado. "Empezar de nuevo" pide confirmación y borra solo el progreso del juego.

## Accesibilidad

Controles de teclado, soporte de movimiento reducido y contraste revisado en los colores del juego. El sonido es opcional y está sintetizado, sin música de fondo.

## Recursos

- Fuentes Cormorant Garamond y Manrope, con licencia SIL OFL (`web/assets/LICENSE-*.txt`).
- Enlaces de investigación externos (Adobe Color, MDN, WebAIM, WCAG, Material Design) abren sitios de terceros solo si la jugadora lo elige.
- Ilustraciones generadas con una herramienta de imagen; el prompt está en `web/assets/art-direction.txt`.

## Licencia

[MIT](LICENSE)
