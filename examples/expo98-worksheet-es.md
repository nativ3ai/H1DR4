# ¿Puede una captura de pantalla mostrar adónde lleva un enlace?

Ficha de verificación de fuentes de H1DR4 con el archivo de la Expo ’98 de Arquivo.pt. Duración aproximada de 20 a 30 minutos. Basta con un navegador y un editor de texto. [English worksheet](expo98-worksheet-en.md) · [Ficha em português](expo98-worksheet-pt.md).

Tienes una lista de participantes archivada y una afirmación que comprobar. El nombre que aparece en la lista coincide con el que figura en el enlace. Anota qué muestra cada captura y qué preguntas quedan abiertas.

## Recoge las pruebas

1. Abre la [lista archivada](https://arquivo.pt/wayback/19961104104040/http://www.expo98.pt:80/en/participantes/paises.html). Busca la entrada entre **Algeria** y **United Arab Emirates**. Copia el nombre tal como aparece y anota la hora de captura del archivo. Registra por separado la fecha impresa al pie de la página.
2. Abre los [metadatos de captura de la lista](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fpaises.html). Busca la captura `19961104104040` y sigue el enlace de `linkToOriginalFile`. Si se descarga un archivo HTML, ábrelo en un editor de texto. Busca el nombre que copiaste y anota el valor que aparece después de `participant=` en el enlace de esa misma línea.
3. Abre los [metadatos de la segunda página](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2F). Abre el archivo original de la captura `19961104110411`. Busca el nombre del parámetro y localiza la etiqueta de imagen correspondiente. Anota su atributo `alt` (texto alternativo), su atributo `src` (ruta del archivo) y el enlace que envuelve la imagen.
4. Usa la dirección original de la segunda página para obtener la URL completa de la imagen a partir de su ruta. Busca esa URL en [Arquivo.pt](https://arquivo.pt/). Si hay una captura de la imagen, registra su fecha y hora. Como comprobación adicional, busca también las direcciones de destino de los dos enlaces de las páginas. Si alguna búsqueda devuelve cero resultados, apunta también la URL exacta que consultaste.

| Prueba | Texto exacto, ruta o resultado | Fecha y hora de captura (UTC) | Qué permite comprobar |
| --- | --- | --- | --- |
| Lista tal como se muestra |  |  |  |
| Enlace en el HTML original de la lista |  |  |  |
| Etiqueta de imagen en el HTML de la segunda página |  |  |  |
| Imagen archivada por separado |  |  |  |
| Páginas de destino de los enlaces |  |  |  |

## Resume tu conclusión en dos frases

- Indica si el nombre visible coincide con el parámetro del enlace. Cita las dos fuentes.
- ¿Puedes determinar si alguien modificó la lista tras la primera captura? Explica qué registro adicional te ayudaría a comprobarlo.

**Para docentes.** Comparte la ficha antes de mostrar la solución. La [guía ilustrada en español](expo98-arquivo-es.md) y sus versiones [en inglés](expo98-arquivo-en.md) y [en portugués](expo98-arquivo-pt.md) revelan la respuesta a un reto de Bellingcat e incluyen un diagrama de fuentes, las marcas de tiempo y los valores SHA-256 de los archivos originales.
