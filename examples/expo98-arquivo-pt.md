# Como verificar uma página arquivada da Expo ’98

[English guide](expo98-arquivo-en.md).

Neste exercício, vais comparar o que aparece numa página antiga com o que ficou guardado no HTML. O exemplo usa duas páginas da Expo ’98 preservadas pelo Arquivo.pt. Podes repetir a comparação sem conta.

**Atenção:** o exercício inclui a solução de um desafio da Bellingcat.

## 1. Regista o que aparece no ecrã

Abre a [lista arquivada de países participantes](https://arquivo.pt/wayback/19961104104040/http://www.expo98.pt:80/en/participantes/paises.html). Entre a Argélia e os Emirados Árabes Unidos, a página mostra **Zairie**. Na Figura 1, o painel 1 mostra a grafia tal como aparece na reprodução do Arquivo.pt. Os painéis 2 e 3 localizam os campos HTML usados para a comparação.

![Comparação anotada da lista de países da Expo ’98, da ligação HTML e do texto alternativo da bandeira](evidence/expo98-roster-comparison.png)

*Figura 1. Comparação anotada pela H1DR4 a partir das capturas do Arquivo.pt. Consulta também a [captura de ecrã original](https://arquivo.pt/screenshot?url=https%3A%2F%2Farquivo.pt%2FnoFrame%2Freplay%2F19961104104040%2Fhttp%3A%2F%2Fwww.expo98.pt%3A80%2Fen%2Fparticipantes%2Fpaises.html).*

## 2. Compara o HTML das duas páginas

1. Abre os metadados da [lista de países](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fpaises.html&maxItems=2) e da [página das bandeiras](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2F&maxItems=2). Em cada resposta, procura o registo com a data de captura indicada na tabela abaixo e abre o endereço em `linkToOriginalFile` para consultar o HTML preservado.
2. Na lista, procura `participant=Zaire`. A ligação contém `Zaire` no destino e apresenta `Zairie` como texto visível.
3. Na [página arquivada das bandeiras](https://arquivo.pt/wayback/19961104110411/http://www.expo98.pt:80/en/participantes/), procura a imagem com `alt="Zaire"`. Este é um campo de outra página, identificado pela sua própria captura.

Os dois excertos abaixo vêm dos ficheiros HTML preservados. A indentação foi simplificada para facilitar a leitura.

**Lista de países**

```html
<a href="/cgi/show_participant.cgi?language=en&amp;participant=Zaire">
  <font size="4">Zairie</font>
</a>
```

**Página das bandeiras**

```html
<A href="paises/zaire.html" target="Participantes-contents">
  <IMG src="flags/Zaire.gif" alt="Zaire" border=0>
</A>
```

## 3. Segue os destinos das ligações

![GIF de 60 × 57 píxeis preservado pelo Arquivo.pt e referenciado pelo HTML da Expo ’98](evidence/expo98-zaire.gif)

*Figura 2. Ficheiro GIF original, sem alterações, capturado às 10:21:51 UTC. A imagem mostra a bandeira referenciada pelo HTML. A grafia `Zaire` está no caminho do ficheiro e no atributo `alt` do HTML. [GIF no Arquivo.pt](https://arquivo.pt/noFrame/replay/19961104102151id_/http://www.expo98.pt:80/en/participantes/flags/Zaire.gif).*

O [histórico do GIF](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fflags%2FZaire.gif) contém a captura da Figura 2. O [histórico do destino CGI da lista](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fcgi%2Fshow_participant.cgi%3Flanguage%3Den%26participant%3DZaire) e o [histórico do destino da ligação da bandeira](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fpaises%2Fzaire.html) devolveram zero resultados. A pesquisa incluiu também as variantes HTTP e HTTPS com e sem `www`. O conteúdo das duas páginas de destino continua por confirmar.

```mermaid
flowchart LR
    A["Lista de países · 10:40:40 UTC"] -->|"texto visível"| B["Zairie"]
    A -->|"href · participant=Zaire"| C["Página CGI · sem resultado"]
    D["Página das bandeiras · 11:04:11 UTC"] -->|"alt"| E["Zaire"]
    D -->|"href · paises/zaire.html"| F["Página de destino · sem resultado"]
    D -->|"src · flags/Zaire.gif"| G["GIF capturado às 10:21:51 UTC"]
```

## 4. Distingue as datas e verifica os ficheiros

| Evidência | Data | O que documenta |
| --- | --- | --- |
| Rodapé da lista | 30 de outubro de 1996 | Data de atualização indicada na página. |
| GIF da bandeira | 4 de novembro de 1996, 10:21:51 UTC | Captura do ficheiro de imagem da Figura 2. |
| Lista de países | 4 de novembro de 1996, 10:40:40 UTC | Captura do texto `Zairie` e da ligação com `participant=Zaire`. |
| Página das bandeiras | 4 de novembro de 1996, 11:04:11 UTC | Captura da página com o texto alternativo `Zaire` e a referência ao GIF. |

As duas páginas foram capturadas com 23 minutos e 31 segundos de intervalo e têm endereços diferentes. O GIF foi preservado separadamente. Estas datas deixam por determinar se o texto da lista chegou a ser corrigido. Para testar essa hipótese, seria preciso encontrar outra captura da mesma lista ou um registo contemporâneo da alteração. O [registo retrospetivo da Expo ’98](https://www.expo98.pt/pt/participantes) ajuda a identificar o participante pelo nome posterior.

Podes confirmar os ficheiros descarregados através do SHA-256. Os endereços abaixo vêm do campo `linkToOriginalFile` do Arquivo.pt.

| Ficheiro original | Tamanho (bytes) | SHA-256 |
| --- | ---: | --- |
| [Lista](https://arquivo.pt/noFrame/replay/19961104104040id_/http://www.expo98.pt:80/en/participantes/paises.html) | 17 087 | `89aa6ed4ec27b3d669e7a8c8d8057dac8e3c9cd02c862e819253fcbfaf5b5372` |
| [Página das bandeiras](https://arquivo.pt/noFrame/replay/19961104110411id_/http://www.expo98.pt:80/en/participantes/) | 8 741 | `18c3576e949741c1beeded5bf120b6068ba6ca33f0e91865a194e002d216eeea` |
| [GIF da bandeira](https://arquivo.pt/noFrame/replay/19961104102151id_/http://www.expo98.pt:80/en/participantes/flags/Zaire.gif) | 1 831 | `143a1e79c5eaad35d19a47bd2ba4690503c5e23c8877cd997f3600b551fa15ce` |

Consulta o [dossiê público da H1DR4](https://h1dr4.dev/cases/read?type=dossier&id=eda3ada0-effb-4816-8e26-3d3b7aab8f19&tip=795) para ver a comparação original. A [documentação do Arquivo.pt](https://sobre.arquivo.pt/en/help/replay-options/) explica como recuperar o ficheiro original.
