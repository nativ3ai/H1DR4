# Verifying an archived Expo ’98 page

The English-language Expo ’98 roster displays **Zairie**. Its link contains **Zaire**. A separate page uses **Zaire** as the flag’s alternative text and points to a GIF that Arquivo.pt preserved separately. Follow those references to see which capture supports each observation.

This exercise reveals a Bellingcat challenge answer. [Guia em português](expo98-arquivo-pt.md).

## Read the page, then check the original HTML

Open the [archived roster](https://arquivo.pt/wayback/19961104104040/http://www.expo98.pt:80/en/participantes/paises.html). In Figure 1, find **Zairie** between Algeria and United Arab Emirates. Then compare the visible label with the underlying link.

![Three annotated panels show the archived roster label, its HTML link destination, and the flag image's alternative text](evidence/expo98-roster-comparison.png)

*Figure 1. H1DR4 comparison of the [Arquivo.pt roster screenshot](https://arquivo.pt/screenshot?url=https%3A%2F%2Farquivo.pt%2FnoFrame%2Freplay%2F19961104104040%2Fhttp%3A%2F%2Fwww.expo98.pt%3A80%2Fen%2Fparticipantes%2Fpaises.html) and the two original HTML captures below.*

1. In the [roster metadata](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fpaises.html), choose capture `19961104104040` and open `linkToOriginalFile`. Search for `participant=Zaire`. The same anchor displays `Zairie`.
2. In the [flag-page metadata](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2F), choose `19961104110411` and open its original file. Search for `flags/Zaire.gif`. The image uses `alt="Zaire"` and its enclosing link points to `paises/zaire.html`.
3. Open the [flag image’s capture history](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fflags%2FZaire.gif). It has a separate capture at `19961104102151`. Open the original GIF to reproduce Figure 2.

![The original 60 by 57 pixel GIF referenced by the archived flag page](evidence/expo98-zaire.gif)

*Figure 2. The unmodified flag file captured at 10:21:51 UTC. Its filename and the HTML alternative text supply the spelling. [Original GIF](https://arquivo.pt/noFrame/replay/19961104102151id_/http://www.expo98.pt:80/en/participantes/flags/Zaire.gif).*

## Follow the links and record the gaps

```mermaid
flowchart LR
    A["Roster · 10:40:40 UTC"] -->|"visible label"| B["Zairie"]
    A -->|"href · participant=Zaire"| C["CGI destination · no index result"]
    D["Flag page · 11:04:11 UTC"] -->|"alt"| E["Zaire"]
    D -->|"href · paises/zaire.html"| F["Country page · no index result"]
    D -->|"src · flags/Zaire.gif"| G["Original GIF · 10:21:51 UTC"]
```

The Arquivo.pt index returned zero results for the [CGI destination](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fcgi%2Fshow_participant.cgi%3Flanguage%3Den%26participant%3DZaire) and the [country page](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fpaises%2Fzaire.html), including the HTTP and HTTPS variants with and without `www`. Their contents remain unresolved.

All three files were captured on **4 November 1996**. The roster footer gives 30 October 1996 as its update date, and the two HTML captures belong to different URLs. A later capture of the same roster or a dated edit record would be needed to establish whether the visible label changed.

## Verify the files

| Original Arquivo.pt file | Capture time (UTC) | SHA-256 |
| --- | --- | --- |
| [Roster HTML](https://arquivo.pt/noFrame/replay/19961104104040id_/http://www.expo98.pt:80/en/participantes/paises.html) | 10:40:40 | `89aa6ed4ec27b3d669e7a8c8d8057dac8e3c9cd02c862e819253fcbfaf5b5372` |
| [Flag-page HTML](https://arquivo.pt/noFrame/replay/19961104110411id_/http://www.expo98.pt:80/en/participantes/) | 11:04:11 | `18c3576e949741c1beeded5bf120b6068ba6ca33f0e91865a194e002d216eeea` |
| [Flag GIF](https://arquivo.pt/noFrame/replay/19961104102151id_/http://www.expo98.pt:80/en/participantes/flags/Zaire.gif) | 10:21:51 | `143a1e79c5eaad35d19a47bd2ba4690503c5e23c8877cd997f3600b551fa15ce` |

The [H1DR4 dossier](https://h1dr4.dev/cases/read?type=dossier&id=eda3ada0-effb-4816-8e26-3d3b7aab8f19&tip=818) gives the attachments and timeline in the case reader. Arquivo.pt describes the original-file field in its [replay documentation](https://sobre.arquivo.pt/en/help/replay-options/).
