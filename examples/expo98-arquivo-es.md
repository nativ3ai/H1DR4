# Cómo verificar una página archivada de la Expo ’98

La lista de participantes en inglés muestra **Zairie**. El enlace de esa misma entrada contiene **Zaire**. En otra página, el texto alternativo de la bandera dice **Zaire** y su etiqueta apunta a un GIF que Arquivo.pt conservó por separado. Cada observación se puede comprobar en su archivo de origen.

Esta guía revela la solución de un reto de Bellingcat. [Ficha de trabajo sin la solución](expo98-worksheet-es.md) · [English guide](expo98-arquivo-en.md) · [Guia em português](expo98-arquivo-pt.md).

## Compara lo que se ve con lo que dice el HTML

Abre la [lista archivada](https://arquivo.pt/wayback/19961104104040/http://www.expo98.pt:80/en/participantes/paises.html) y busca la entrada entre **Algeria** y **United Arab Emirates**. En la Figura 1, el primer panel muestra el texto visible. El segundo señala el parámetro del enlace. El tercero señala los atributos de la imagen en la otra página.

![Comparación anotada de la entrada de la lista, el destino del enlace y el texto alternativo de la bandera](evidence/expo98-roster-comparison.png)

*Figura 1. Comparación de H1DR4 a partir de la [captura de pantalla de Arquivo.pt](https://arquivo.pt/screenshot?url=https%3A%2F%2Farquivo.pt%2FnoFrame%2Freplay%2F19961104104040%2Fhttp%3A%2F%2Fwww.expo98.pt%3A80%2Fen%2Fparticipantes%2Fpaises.html) y de los dos archivos HTML enlazados abajo.*

1. En los [metadatos de la lista](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fpaises.html), busca la captura `19961104104040` y abre `linkToOriginalFile`. El enlace con `participant=Zaire` muestra el texto `Zairie`.
2. En los [metadatos de la página de banderas](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2F), abre el archivo de la captura `19961104110411`. Busca `flags/Zaire.gif`. La etiqueta tiene `alt="Zaire"` y el enlace que la envuelve lleva a `paises/zaire.html`.
3. Consulta el [historial de capturas del GIF](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fflags%2FZaire.gif). La imagen tiene su propia captura, `19961104102151`. Abre el archivo original y compáralo con la Figura 2.

![GIF original de 60 por 57 píxeles citado en el HTML de la página de banderas](evidence/expo98-zaire.gif)

*Figura 2. GIF sin modificar, capturado a las 10:21:51 UTC. La grafía se comprueba en el nombre del archivo y en el atributo HTML de la página que lo referencia. [GIF original en Arquivo.pt](https://arquivo.pt/noFrame/replay/19961104102151id_/http://www.expo98.pt:80/en/participantes/flags/Zaire.gif).*

## Sigue los enlaces y registra qué falta

```mermaid
flowchart LR
    A["Lista · 10:40:40 UTC"] -->|"texto visible"| B["Zairie"]
    A -.->|"href · participant=Zaire"| C["Destino CGI · sin resultados en el índice"]
    D["Página de banderas · 11:04:11 UTC"] -->|"alt"| E["Zaire"]
    D -.->|"href · paises/zaire.html"| F["Ficha del país · sin resultados en el índice"]
    D -->|"src · flags/Zaire.gif"| G["GIF original · 10:21:51 UTC"]
```

Las flechas discontinuas llevan a destinos cuyo contenido sigue sin comprobarse. Las consultas de historial de Arquivo.pt devolvieron cero resultados para el [destino CGI](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fcgi%2Fshow_participant.cgi%3Flanguage%3Den%26participant%3DZaire) y la [ficha del país](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fpaises%2Fzaire.html), también en las variantes HTTP y HTTPS con y sin `www`. El resultado describe esas consultas al índice. Para establecer qué contenían las páginas habría que encontrar una copia.

Los tres archivos se capturaron el **4 de noviembre de 1996**. El pie de la lista indica que se actualizó el **30 de octubre de 1996**. Las dos capturas HTML corresponden a direcciones distintas. Para comprobar si alguien corrigió la grafía visible después de la primera captura haría falta otra copia fechada de la misma lista o un registro de cambios.

## Comprueba los archivos

| Archivo original de Arquivo.pt | Hora de captura (UTC) | SHA-256 |
| --- | --- | --- |
| [HTML de la lista](https://arquivo.pt/noFrame/replay/19961104104040id_/http://www.expo98.pt:80/en/participantes/paises.html) | 10:40:40 | `89aa6ed4ec27b3d669e7a8c8d8057dac8e3c9cd02c862e819253fcbfaf5b5372` |
| [HTML de la página de banderas](https://arquivo.pt/noFrame/replay/19961104110411id_/http://www.expo98.pt:80/en/participantes/) | 11:04:11 | `18c3576e949741c1beeded5bf120b6068ba6ca33f0e91865a194e002d216eeea` |
| [GIF de la bandera](https://arquivo.pt/noFrame/replay/19961104102151id_/http://www.expo98.pt:80/en/participantes/flags/Zaire.gif) | 10:21:51 | `143a1e79c5eaad35d19a47bd2ba4690503c5e23c8877cd997f3600b551fa15ce` |

El [expediente de H1DR4](https://h1dr4.dev/cases/read?type=dossier&id=eda3ada0-effb-4816-8e26-3d3b7aab8f19&tip=818) reúne los adjuntos y la cronología. La [documentación de Arquivo.pt](https://sobre.arquivo.pt/en/help/replay-options/) explica cómo abrir los archivos originales.
