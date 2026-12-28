# Como o código de barras funciona?

## Fontes (abertas em 27/12/2026)
| Frases | O que o roteiro diz | Fonte |
|---|---|---|
| 6 a 10 | Espelho móvel faz o laser varrer o código; barra preta absorve mais luz e reflete menos que o branco; um sensor transforma a luz que volta em sinal elétrico | Scanbot, fabricante de leitores: https://scanbot.io/blog/how-does-a-laser-barcode-scanner-work/ |
| 2, 32, 40 | O laser ilumina o código, sensores leem a luz refletida, e o computador da loja liga o código à descrição e ao preço | Smithsonian Magazine: https://www.smithsonianmag.com/smithsonian-institution/supermarket-scanner-changed-way-we-buy-groceries-forever-180984293/ |
| 12, 13, 24, 25, 29, 34, 35 | 95 fatias iguais, pretas ou brancas; padrões diferentes nas duas metades permitem ler dos dois lados; o dígito verificador pega todo erro de um único número; o prefixo costuma indicar a entidade GS1 da empresa, não onde o produto foi feito | Wikiwand (cópia da Wikipedia, artigo do EAN): https://www.wikiwand.com/en/Japanese_Article_Number |
| 14, 15, 18 a 21, 27, 28 | 13 números; cada número desenhado tem 7 fatias (2 barras e 2 espaços); o primeiro não é desenhado, sai do padrão dos 6 da esquerda; conta do dígito verificador | Universidade de Linköping, Suécia: https://www.da.isy.liu.se/vanheden/pdf/ean13.pdf |
| 14, 19, 21 | Confirma as 7 fatias, os grupos 1 + 6 + 6 e o primeiro número escondido | Cognex, fabricante de leitores: https://cmbdn.cognex.com/ean |
| 36 a 39 | 1949, praia, código Morse, dedos na areia, linhas finas e grossas; estreia em 26/6/1974, em Ohio, com chiclete | Smithsonian Magazine: https://www.smithsonianmag.com/innovation/history-bar-code-180956704/ |

## Ressalvas
- Os números das frases são os índices do roteiro, começando em 0.
- As 95 fatias foram conferidas por conta: 12 números x 7 = 84, mais 3 + 5 + 3 das marcas de início, meio e fim.
- Frase 15: vale para o 7 na metade DIREITA (1000100, o inverso do 0111011 da esquerda). Na metade esquerda o desenho é outro, por isso o texto diz "um dos desenhos do sete".
- Trocar dois números vizinhos de lugar nem sempre é percebido (cerca de 90% dos casos). Por isso o roteiro só promete "um único número trocado".
- Frase 31 fala só de produto embalado de fábrica: há códigos reservados ao uso interno das lojas, e o roteiro não afirma nada sobre eles.
- Frases 34 e 35: a fonte aberta é a Wikiwand. A página de perguntas da GS1 Brasil foi aberta, mas veio sem as respostas. O roteiro não cita o 789 porque nenhuma fonte aberta tratou dele.
- A história da praia é o relato do próprio inventor, contado pela Smithsonian. A revista chama de lenda parte da história do chiclete, mas as duas matérias dela dão o chiclete como primeiro item. Não citar nomes nem marcas na tela.
- Frase 6 diz "em muitos caixas" porque outros leitores usam câmera.

## YouTube (vídeo longo)
**Título:** Como o código de barras funciona?

**Descrição:**
Você passa o pacote no caixa e, num bipe, aparecem o nome e o preço. Só que o preço não está nos risquinhos! Neste vídeo: como a luz lê as listras, como um risco vira número, o número escondido, o fiscal que pega erros e a ideia que nasceu na areia da praia.

Fontes:
Smithsonian Magazine: https://www.smithsonianmag.com/innovation/history-bar-code-180956704/ e https://www.smithsonianmag.com/smithsonian-institution/supermarket-scanner-changed-way-we-buy-groceries-forever-180984293/
Universidade de Linköping: https://www.da.isy.liu.se/vanheden/pdf/ean13.pdf
Cognex: https://cmbdn.cognex.com/ean
Scanbot: https://scanbot.io/blog/how-does-a-laser-barcode-scanner-work/
Wikiwand: https://www.wikiwand.com/en/Japanese_Article_Number

Narração feita com voz de IA.
#AhTá #Curiosidades #ComoFunciona

**Tags:** código de barras, como funciona o código de barras, leitor de código de barras, EAN 13, laser, supermercado, dígito verificador, preço no código de barras, história do código de barras, invenções, tecnologia, curiosidades, como funciona, ah tá

## Short (YouTube e Instagram)
Frases e duração em short.md.
**Título:** O preço NÃO está no código de barras
**Letreiro:** O PREÇO NÃO ESTÁ|NO CÓDIGO DE BARRAS
**Descrição:**
Os risquinhos guardam um número, e não o preço. A luz lê o claro e o escuro, e o computador da loja procura o resto numa lista.
Fontes: Smithsonian Magazine, Universidade de Linköping e Scanbot.
Narração feita com voz de IA.
#AhTá #Curiosidades #ComoFunciona
