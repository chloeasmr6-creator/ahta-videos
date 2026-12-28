R=[l.split('|') for l in """inicio|Você passa o pacote de arroz no caixa, e bipe!
inicio|Na mesma hora, aparecem o nome e o preço.
inicio|Só que ali só tem uns risquinhos.
inicio|E o preço nem está escrito neles.
inicio|Como funciona isso?
luz|Tudo começa com a luz.
luz|Em muitos caixas, um espelho que se mexe faz um raio laser varrer as listras.
luz|O branco devolve muita luz.
luz|O preto engole quase tudo.
luz|Um sensor sente esse claro e escuro, e transforma em sinal elétrico.
luz|Ou seja: o leitor também lê os espaços em branco.
numero|Mas como um risco vira número?
numero|Imagine o código cortado em noventa e cinco fatias, todas da mesma largura.
numero|Cada fatia é preta ou branca.
numero|E cada número desenhado ocupa sete fatias.
numero|Um dos desenhos do sete é assim: uma preta, três brancas, uma preta, duas brancas.
numero|Quando fatias pretas ficam juntas, a gente vê uma barra grossa.
segredo|Agora, conte os números embaixo das barras.
segredo|No código mais comum, são treze.
segredo|Só que nas barras tem apenas doze desenhados.
segredo|O primeiro está escondido!
segredo|Ele aparece no jeito de desenhar os seis números da esquerda.
virado|E se o pacote passar de cabeça para baixo?
virado|Sem problema.
virado|A metade esquerda e a direita seguem padrões diferentes.
virado|Assim, o computador percebe de que lado começou.
erro|E se ele ler um número errado?
erro|É para isso que serve o último número: ele é um fiscal.
erro|O computador faz uma conta com os outros doze, e o resultado tem que bater com ele.
erro|Se um único número estiver trocado, a conta não fecha.
preco|E o preço, cadê?
preco|Nos produtos que já vêm embalados de fábrica, o código funciona como um nome em números.
preco|O computador da loja procura esse nome numa lista, e encontra o produto e o preço.
preco|E tem mais uma pegadinha.
preco|Os primeiros números não garantem o país onde o produto foi feito.
preco|Em geral, eles mostram em qual entidade a empresa se registrou.
praia|E essa ideia nasceu na praia!
praia|Em mil novecentos e quarenta e nove, um inventor pensava no código Morse, feito de pontos e traços.
praia|Ele puxou os dedos pela areia, e viu linhas finas e grossas.
praia|A estreia no supermercado só veio em mil novecentos e setenta e quatro, com um pacote de chiclete.
fim|Então, o risquinho não guarda o preço.
fim|Ele guarda um número, escrito em preto e branco.
fim|A luz lê, o computador procura, e a loja responde.
fim|Ah, tá!""".split('\n')]
SUB=[('noventa e cinco fatias','95 fatias'),('sete fatias','7 fatias'),('desenhos do sete','desenhos do 7'),('são treze','são 13'),('apenas doze','apenas 12'),('seis números','6 números'),('outros doze','outros 12'),('mil novecentos e quarenta e nove','1949'),('mil novecentos e setenta e quatro','1974')]
