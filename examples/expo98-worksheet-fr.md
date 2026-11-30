# Vérifier une page web archivée

Une activité de 20 à 30 minutes à partir du site de l’Expo ’98 conservé par Arquivo.pt. Un navigateur et un éditeur de texte suffisent. Aucun compte n’est nécessaire.

**Hypothèse à examiner** — Le nom affiché dans la liste des pays est le même que celui qui figure dans l’adresse du lien. Relevez vos observations avant de conclure.

## Relever les indices

1. Ouvrez la [liste des pays archivée](https://arquivo.pt/wayback/19961104104040/http://www.expo98.pt:80/en/participantes/paises.html). Repérez l’entrée entre **Algeria** et **United Arab Emirates**. Notez le nom affiché et l’heure de la capture. Relevez séparément la date inscrite en bas de page.
2. Ouvrez les [métadonnées de capture de la liste](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fpaises.html). Repérez la capture `19961104104040` et suivez le lien indiqué par `linkToOriginalFile`. Si le fichier HTML se télécharge, ouvrez-le dans un éditeur de texte. Cherchez le nom affiché et relevez, dans le lien correspondant, la valeur qui suit `participant=`.
3. Dans les [métadonnées de la page des drapeaux](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2F), ouvrez le fichier original de la capture `19961104110411`. Cherchez la valeur relevée à l’étape précédente. Dans la balise de l’image correspondante, notez son texte alternatif (`alt`), son chemin (`src`) et l’adresse du lien qui entoure l’image (`href`).
4. Reconstituez l’adresse complète de l’image à partir de son chemin et de l’adresse originale de la page. Cherchez-la dans [Arquivo.pt](https://arquivo.pt/) et notez l’heure de capture de l’image si elle a été conservée. Pour aller plus loin, cherchez aussi les deux pages de destination. Notez les adresses exactes testées, y compris quand la recherche ne renvoie aucun résultat.

| Élément vérifié | Texte, adresse ou résultat exact | Heure de capture (UTC) | Ce que la source permet d’établir |
| --- | --- | --- | --- |
| Liste telle qu’elle s’affiche | | | |
| Lien dans le HTML original de la liste | | | |
| Balise de l’image dans le HTML de la page des drapeaux | | | |
| Fichier image archivé séparément | | | |
| Pages de destination | | | |

## Formuler un constat en deux phrases

- Le nom affiché et la valeur du paramètre correspondent-ils ? Citez les deux sources qui permettent de vérifier votre réponse.
- Pouvez-vous déterminer si le nom affiché a été modifié après la capture de la liste ? Indiquez la pièce qu’il vous faudrait pour trancher.

**Pour l’animation** — Distribuez cette fiche avant le [corrigé illustré et son schéma des sources](expo98-arquivo-fr.md), qui donnent la réponse au défi de Bellingcat. Activité préparée par H1DR4 à partir des captures originales d’Arquivo.pt.
