# Can a screenshot tell you what a link points to?

An H1DR4 source-checking worksheet using Arquivo.pt’s Expo ’98 archive. Allow about 20–30 minutes. A browser and a text editor are enough. [Ficha em português](expo98-worksheet-pt.md).

You have an archived roster and a claim to test: the name shown in the roster is the same as the name encoded in its link. Record what each capture shows and what it leaves unanswered.

## Collect the evidence

1. Open the [archived roster](https://arquivo.pt/wayback/19961104104040/http://www.expo98.pt:80/en/participantes/paises.html). Find the entry between **Algeria** and **United Arab Emirates**. Copy the visible label and write down the archive capture time. Record the date printed in the page footer separately.
2. Open the [roster’s capture metadata](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fpaises.html). Find capture `19961104104040` and follow its `linkToOriginalFile`. If the result downloads, open the HTML file in a text editor. Search for the label you copied. Record the value after `participant=` in the link on the same line.
3. Open the [second page’s capture metadata](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2F). Open the original file for capture `19961104110411`. Search for the name from the link parameter and locate the matching image tag. Record its `alt` (alternative text), its `src` (file path), and its enclosing link.
4. Resolve the image path against the second page’s original URL. Look up the full image URL in [Arquivo.pt](https://arquivo.pt/). Record the image’s own capture timestamp if you find it. For an extra check, do the same with both links that lead away from the two pages. Record zero results where applicable, including the exact URL you searched.

| Evidence | Exact text, path, or result | Capture time (UTC) | What it establishes |
| --- | --- | --- | --- |
| Roster as displayed |  |  |  |
| Original roster HTML link |  |  |  |
| Original second-page image tag |  |  |  |
| Separately archived image |  |  |  |
| Linked pages |  |  |  |

## Write a two-sentence finding

- State whether the displayed label and link parameter match. Cite both sources.
- Can you tell whether anyone edited the roster after the first capture? Say what additional record would help you decide.

**For facilitators.** Share this page before revealing the findings. The [annotated answer and source diagram](expo98-arquivo-en.md) contain the solution and include timestamps and SHA-256 values for checking the original files.
