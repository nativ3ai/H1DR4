# Como verificar uma página arquivada da Expo ’98

Neste exercício, vais comparar o que aparece numa página antiga com o que ficou guardado no HTML. O exemplo usa duas páginas da Expo ’98 preservadas pelo Arquivo.pt. Podes repetir a comparação sem conta.

**Atenção:** o exercício inclui a solução de um desafio da Bellingcat.

## 1. Regista o que aparece no ecrã

Abre a [lista arquivada de países participantes](https://arquivo.pt/wayback/19961104104040/http://www.expo98.pt:80/en/participantes/paises.html). Entre a Argélia e os Emirados Árabes Unidos, a página mostra **Zairie**. A captura de ecrã regista o texto tal como aparece na reprodução do Arquivo.pt.

![Comparação anotada da lista de países da Expo ’98, da ligação HTML e do texto alternativo da bandeira](https://ahtgtkqykrwekcdhevcs.supabase.co/storage/v1/object/public/h1dr4-investigation-evidence/evidence/2026/11/30/1796035224287-3abaf0d31e12-expo98-archive-evidence.png)

*Figura 1. Comparação anotada pela H1DR4 a partir das capturas do Arquivo.pt. Consulta também a [captura de ecrã original](https://arquivo.pt/screenshot?url=https%3A%2F%2Farquivo.pt%2FnoFrame%2Freplay%2F19961104104040%2Fhttp%3A%2F%2Fwww.expo98.pt%3A80%2Fen%2Fparticipantes%2Fpaises.html).*

## 2. Compara o HTML das duas páginas

1. Abre os metadados da [lista de países](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2Fpaises.html&maxItems=2) e da [página das bandeiras](https://arquivo.pt/textsearch?versionHistory=http%3A%2F%2Fwww.expo98.pt%2Fen%2Fparticipantes%2F&maxItems=2). Em cada resposta, procura o registo com a data de captura indicada na tabela abaixo e abre o endereço em `linkToOriginalFile` para consultar o HTML preservado.
2. Na lista, procura `participant=Zaire`. A ligação contém `Zaire` no destino e apresenta `Zairie` como texto visível.
3. Na [página arquivada das bandeiras](https://arquivo.pt/wayback/19961104110411/http://www.expo98.pt:80/en/participantes/), procura a imagem com `alt="Zaire"`. Este é um campo de outra página, identificado pela sua própria captura.

## 3. Distingue as datas

| Evidência | Data | O que documenta |
| --- | --- | --- |
| Rodapé da lista | 30 de outubro de 1996 | Data de atualização indicada na página. |
| Captura da lista | 4 de novembro de 1996, 10:40:40 UTC | Momento em que o Arquivo.pt capturou a lista com o texto `Zairie` e a ligação `participant=Zaire`. |
| Captura das bandeiras | 4 de novembro de 1996, 11:04:11 UTC | Momento em que o Arquivo.pt capturou a outra página com o texto alternativo `Zaire`. |

```mermaid
flowchart LR
    A["Lista de países · 10:40:40 UTC"] --> B["Texto visível: Zairie"]
    A --> C["Destino da ligação: Zaire"]
    D["Página das bandeiras · 11:04:11 UTC"] --> E["Texto alternativo: Zaire"]
    B --> F["Duas capturas, dois endereços"]
    C --> F
    E --> F
    F --> G["Data de eventual alteração por determinar"]
```

As duas capturas ocorreram no mesmo dia, com 23 minutos e 31 segundos de intervalo. Como correspondem a endereços diferentes, o intervalo deixa por determinar se houve uma alteração e quando. O [registo retrospetivo da Expo ’98](https://www.expo98.pt/pt/participantes) ajuda a identificar o participante pelo nome posterior.

Consulta o [dossiê público da H1DR4](https://h1dr4.dev/cases/read?type=dossier&id=eda3ada0-effb-4816-8e26-3d3b7aab8f19&tip=795) para ver o diagrama original e a comparação completa. Para saber como recuperar o ficheiro original de uma captura, consulta a [documentação do Arquivo.pt](https://sobre.arquivo.pt/en/help/replay-options/).
