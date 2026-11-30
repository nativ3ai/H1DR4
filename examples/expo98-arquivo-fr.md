# Vérifier une page web archivée — corrigé illustré

La liste des pays de l’Expo ’98 affiche **Zairie**. Le lien de la même entrée contient **Zaire**. Une autre page utilise **Zaire** comme texte alternatif et renvoie à un GIF conservé séparément par Arquivo.pt.

Ce corrigé révèle la réponse au [défi de Bellingcat](https://challenge.bellingcat.com/challenge/111/). Pour commencer sans la solution, ouvrez la [fiche d’activité](expo98-worksheet-fr.md).

## Comparer le texte affiché et le code HTML

Ouvrez la [liste des pays archivée](https://arquivo.pt/wayback/19961104104040/http://www.expo98.pt:80/en/participantes/paises.html). Dans la figure 1, repérez **Zairie** entre Algeria et United Arab Emirates, puis suivez le lien dans le HTML original.

![Montage annoté montrant le nom affiché, le paramètre de son lien et le texte alternatif sur la page des drapeaux](evidence/expo98-roster-comparison.png)

*Figure 1. Montage réalisé par H1DR4 à partir de la [capture d’écran d’Arquivo.pt](https://arquivo.pt/screenshot?url=https%3A%2F%2Farquivo.pt%2FnoFrame%2Freplay%2F19961104104040%2Fhttp%3A%2F%2Fwww.expo98.pt%3A80%2Fen%2Fparticipantes%2Fpaises.html) et des deux fichiers HTML indiqués ci-dessous. Les annotations en anglais indiquent le nom affiché, le lien et le texte alternatif.*

1. Dans les [métadonnées de la liste](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fpaises.html), choisissez `19961104104040` et ouvrez `linkToOriginalFile`. Cherchez `participant=Zaire`. Le texte de ce même lien est `Zairie`.
2. Dans les [métadonnées de la page des drapeaux](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2F), ouvrez le fichier original de `19961104110411`. Cherchez `flags/Zaire.gif`. La balise contient `alt="Zaire"` et le lien qui entoure l’image pointe vers `paises/zaire.html`.
3. Consultez [l’historique du fichier image](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fflags%2FZaire.gif). La capture `19961104102151` permet d’ouvrir le GIF original.

![GIF original du drapeau, de 60 pixels sur 57, vers lequel pointe la page des drapeaux](evidence/expo98-zaire.gif)

*Figure 2. GIF original sans retouche, capturé le 4 novembre 1996 à 10 h 21 min 51 s UTC. Le nom du fichier et le texte alternatif de la page des drapeaux donnent la graphie Zaire. [Fichier original conservé par Arquivo.pt](https://arquivo.pt/noFrame/replay/19961104102151id_/http://www.expo98.pt:80/en/participantes/flags/Zaire.gif).*

## Suivre les liens et signaler les lacunes

```mermaid
flowchart TB
    A["Liste des pays · 10:40:40 UTC"] -->|"Texte affiché"| B["Zairie"]
    A -->|"href · participant=Zaire"| C["Page de destination CGI · aucun résultat dans l’index"]
    D["Page des drapeaux · 11:04:11 UTC"] -->|"alt"| E["Zaire"]
    D -->|"href · paises/zaire.html"| F["Page du pays · aucun résultat dans l’index"]
    D -->|"src · flags/Zaire.gif"| G["GIF original · 10:21:51 UTC"]
```

L’index d’Arquivo.pt ne renvoie aucun résultat pour la [destination CGI](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fcgi%2Fshow_participant.cgi%3Flanguage%3Den%26participant%3DZaire) ni pour la [page du pays](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fpaises%2Fzaire.html) dans les variantes testées, en HTTP et HTTPS, avec et sans `www`. Le contenu de ces deux pages reste à vérifier.

Les trois fichiers ont été capturés le **4 novembre 1996**. Le pied de page de la liste indique une mise à jour le **30 octobre 1996**. Les deux captures HTML concernent des adresses différentes. Pour établir que le nom affiché a changé, il faudrait retrouver une autre capture de la même liste ou une trace datée de la modification.

## Contrôler les fichiers sources

| Fichier original d’Arquivo.pt | Heure de capture (UTC) | Empreinte SHA-256 |
| --- | --- | --- |
| [HTML de la liste](https://arquivo.pt/noFrame/replay/19961104104040id_/http://www.expo98.pt:80/en/participantes/paises.html) | 10:40:40 | `89aa6ed4ec27b3d669e7a8c8d8057dac8e3c9cd02c862e819253fcbfaf5b5372` |
| [HTML de la page des drapeaux](https://arquivo.pt/noFrame/replay/19961104110411id_/http://www.expo98.pt:80/en/participantes/) | 11:04:11 | `18c3576e949741c1beeded5bf120b6068ba6ca33f0e91865a194e002d216eeea` |
| [GIF du drapeau](https://arquivo.pt/noFrame/replay/19961104102151id_/http://www.expo98.pt:80/en/participantes/flags/Zaire.gif) | 10:21:51 | `143a1e79c5eaad35d19a47bd2ba4690503c5e23c8877cd997f3600b551fa15ce` |

Le [dossier H1DR4](https://h1dr4.dev/cases/read?type=dossier&id=eda3ada0-effb-4816-8e26-3d3b7aab8f19&tip=818) rassemble la chronologie et les pièces consultables. Le [script de contrôle des pièces jointes](expo98-check-attachments.mjs) vérifie les deux images du dossier et compare le GIF à l’original archivé. La [documentation d’Arquivo.pt](https://sobre.arquivo.pt/en/help/replay-options/) explique comment accéder aux fichiers originaux.
