# Come verificare una pagina archiviata dell’Expo ’98

Nell’elenco dei partecipanti in inglese si legge **Zairie**. Il link della stessa voce contiene **Zaire**. In una seconda pagina, il testo alternativo della bandiera riporta **Zaire** e rimanda a un GIF che Arquivo.pt ha conservato separatamente. Ogni osservazione si può controllare nel file di origine.

Questa guida rivela la risposta a una sfida di Bellingcat. [Scheda senza soluzione](expo98-worksheet-it.md) · [English guide](expo98-arquivo-en.md) · [Guía en español](expo98-arquivo-es.md) · [Guia em português](expo98-arquivo-pt.md).

## Confronta la schermata con il codice HTML

Apri l’[elenco archiviato](https://arquivo.pt/wayback/19961104104040/http://www.expo98.pt:80/en/participantes/paises.html). Cerca **Zairie** tra **Algeria** e **United Arab Emirates**. Nella Figura 1, il primo pannello mostra la scritta visibile, il secondo evidenzia il parametro del link e il terzo indica gli attributi dell’immagine nella pagina delle bandiere.

![Confronto annotato tra la scritta nell’elenco, il parametro del link e il testo alternativo della bandiera](evidence/expo98-roster-comparison.png)

*Figura 1. Confronto di H1DR4 basato sulla [schermata di Arquivo.pt](https://arquivo.pt/screenshot?url=https%3A%2F%2Farquivo.pt%2FnoFrame%2Freplay%2F19961104104040%2Fhttp%3A%2F%2Fwww.expo98.pt%3A80%2Fen%2Fparticipantes%2Fpaises.html) e sui due file HTML originali indicati qui sotto.*

1. Nei [metadati dell’elenco](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fpaises.html), cerca l’acquisizione `19961104104040` e apri `linkToOriginalFile`. Il link con il parametro `participant=Zaire` mostra la scritta `Zairie`.
2. Nei [metadati della pagina delle bandiere](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2F), apri il file originale dell’acquisizione `19961104110411`. Cerca `flags/Zaire.gif`. L’immagine ha l’attributo `alt="Zaire"` e il link che la racchiude punta a `paises/zaire.html`.
3. Apri la [cronologia delle acquisizioni del GIF](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fflags%2FZaire.gif). L’immagine ha una propria acquisizione, `19961104102151`. Apri il file originale e confrontalo con la Figura 2.

![GIF originale di 60 per 57 pixel richiamato dall’HTML della pagina delle bandiere](evidence/expo98-zaire.gif)

*Figura 2. GIF originale, acquisito alle 10:21:51 UTC. La grafia si può controllare nel nome del file e nel testo alternativo registrato nell’HTML. [GIF originale su Arquivo.pt](https://arquivo.pt/noFrame/replay/19961104102151id_/http://www.expo98.pt:80/en/participantes/flags/Zaire.gif).*

## Segui i link e annota che cosa manca

```mermaid
flowchart LR
    A["Elenco · 10:40:40 UTC"] -->|"testo visibile"| B["Zairie"]
    A -.->|"href · participant=Zaire"| C["Destinazione CGI · nessun risultato"]
    D["Pagina delle bandiere · 11:04:11 UTC"] -->|"alt"| E["Zaire"]
    D -.->|"href · paises/zaire.html"| F["Scheda del paese · nessun risultato"]
    D -->|"src · flags/Zaire.gif"| G["GIF originale · 10:21:51 UTC"]
```

Le linee tratteggiate indicano destinazioni di cui non abbiamo potuto verificare il contenuto. Le ricerche nell’indice di Arquivo.pt per la [destinazione CGI](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fcgi%2Fshow_participant.cgi%3Flanguage%3Den%26participant%3DZaire) e per la [scheda del paese](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fpaises%2Fzaire.html) hanno restituito zero risultati, anche per le varianti HTTP e HTTPS con e senza `www`. Per verificare che cosa contenevano quelle pagine servirebbe una copia.

L’archivio ha acquisito tutti e tre i file il **4 novembre 1996**. A piè di pagina, l’elenco riporta il **30 ottobre 1996** come data dell’ultimo aggiornamento. Le due pagine HTML hanno indirizzi diversi. Per stabilire se la scritta nell’elenco sia stata corretta dopo la prima acquisizione servirebbe un’altra copia datata dello stesso elenco o un registro delle modifiche.

## Verifica i file

| File originale di Arquivo.pt | Orario di acquisizione (UTC) | SHA-256 |
| --- | --- | --- |
| [HTML dell’elenco](https://arquivo.pt/noFrame/replay/19961104104040id_/http://www.expo98.pt:80/en/participantes/paises.html) | 10:40:40 | `89aa6ed4ec27b3d669e7a8c8d8057dac8e3c9cd02c862e819253fcbfaf5b5372` |
| [HTML della pagina delle bandiere](https://arquivo.pt/noFrame/replay/19961104110411id_/http://www.expo98.pt:80/en/participantes/) | 11:04:11 | `18c3576e949741c1beeded5bf120b6068ba6ca33f0e91865a194e002d216eeea` |
| [GIF della bandiera](https://arquivo.pt/noFrame/replay/19961104102151id_/http://www.expo98.pt:80/en/participantes/flags/Zaire.gif) | 10:21:51 | `143a1e79c5eaad35d19a47bd2ba4690503c5e23c8877cd997f3600b551fa15ce` |

Il [dossier H1DR4](https://h1dr4.dev/cases/read?type=dossier&id=eda3ada0-effb-4816-8e26-3d3b7aab8f19&tip=818) raccoglie gli allegati e la cronologia. La [guida di Arquivo.pt](https://sobre.arquivo.pt/en/help/replay-options/) spiega come aprire i file originali.
