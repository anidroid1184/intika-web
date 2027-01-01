# Intika Web

Prototipo de una sexshop en línea, rosa e inclusiva, para personas mayores de 18 años. La tienda se organiza por lo que cada persona necesita y no por género.

**Verla en línea:** https://anidroid1184.github.io/intika-web/

| Portada | Tienda |
| --- | --- |
| ![Portada](capturas/portada.png) | ![Tienda](capturas/tienda.png) |
| **Compra por necesidad** | **Guía de lubricantes** |
| ![Necesidades](capturas/necesidades.png) | ![Guía](capturas/guia.png) |
| **Envío discreto** | **Ficha de producto** |
| ![Envío](capturas/envio.png) | ![Ficha](capturas/ficha.png) |

## Qué incluye

- Aviso de edad al entrar y botón de salida rápida que tapa la tienda.
- 21 productos de ejemplo con buscador, categorías, orden y ficha con materiales, ruido y uso seguro.
- Filtros por necesidad: primera vez, afirmación de género, movilidad reducida en las manos, piel sensible, distancia, posparto y menopausia.
- Test de tres preguntas para elegir.
- Guía que dice qué lubricante va con cada material.
- Envío discreto, con el nombre que la persona elija en la etiqueta.
- Bolsa y pedido de prueba. No cobra ni envía nada.

## Cómo usarlo

No necesita instalación ni compilación. Clona el repositorio y sirve la carpeta:

    git clone https://github.com/anidroid1184/intika-web.git
    cd intika-web
    python3 -m http.server 8000

y entra a http://localhost:8000.

## Archivos

- `datos.js`: productos, necesidades, test y reglas de lubricantes. Es lo que se edita para cambiar el catálogo.
- `arte.js`: ilustraciones de los empaques.
- `app.js`: funcionamiento de la tienda.
- `estilo.css`: colores y diseño.

## Publicar tu propia copia

Haz un fork y, en Settings > Pages, elige la rama `main` y la carpeta raíz. Cada cambio en `main` actualiza el sitio.

## Planes a futuro

- Seguir trabajando el diseño y probarlo con personas de distintas poblaciones.
- Catálogo, fotos y precios reales, con las indicaciones de uso revisadas por un profesional de salud sexual.
- Pagos, inventario y envíos con un servidor.
- Verificación de edad y tratamiento de datos según la ley del país donde se venda.
