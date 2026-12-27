R=[l.split('|') for l in """inicio|Você digita o valor, aperta confirmar, e em segundos o dinheiro aparece na conta de outra pessoa.
inicio|Só que nenhum dinheiro viajou.
inicio|Não saiu nota, não saiu moeda, nem de um banco para o outro.
inicio|Então, o que aconteceu nesses segundos?
inicio|Como funciona isso?
chave|Tudo começa antes de você apertar o botão.
chave|Quando você digita uma chave, como o celular da Ana, o seu banco ainda não sabe de quem ela é.
chave|Então ele pergunta para uma lista gigante, guardada pelo Banco Central.
chave|É como uma agenda de contatos do país inteiro.
chave|A lista responde: essa chave é da Ana, nesta conta, neste banco.
chave|É por isso que o nome dela aparece na tela antes de você pagar.
chave|Leia sempre esse nome.
chave|Ele pode ser a sua última chance de perceber um golpe.
banco|Você confirma com a senha.
banco|Agora é a vez do seu banco.
banco|Ele confere se tem saldo, se o valor cabe no seu limite, e se aquilo parece fraude.
banco|Se parecer estranho, ele pode segurar o pagamento para analisar.
cofres|Se estiver tudo certo, ele manda um aviso para o coração do sistema: uma central do Banco Central, que liga todos os bancos.
cofres|E aqui está o segredo.
cofres|É como se os bancos tivessem cofres dentro da mesma sala.
cofres|A central pergunta ao banco da Ana: posso mandar?
cofres|Ele confere a conta dela e responde: pode.
cofres|Então a central faz uma conta simples.
cofres|Tira cem reais do cofre do seu banco, e põe cem reais no cofre do banco dela.
cofres|Pronto.
cofres|O dinheiro só mudou de cofre.
saldo|No mesmo instante, os dois bancos são avisados.
saldo|O seu diminui o seu saldo.
saldo|O dela aumenta o saldo da Ana.
saldo|E se vocês dois usam o mesmo banco?
saldo|Aí nem precisa da central.
saldo|O banco só troca os números dentro dele mesmo.
rapido|E por que é tão rápido?
rapido|Porque a central nunca fecha.
rapido|Nem de madrugada, nem no domingo, nem no Natal.
rapido|A meta do Banco Central é que quase todo Pix termine em até dez segundos.
golpe|Mas tem um detalhe importante.
golpe|Depois que o dinheiro muda de cofre, não existe botão de cancelar.
golpe|Se você caiu em um golpe, avise o seu banco na hora.
golpe|Dá para pedir a devolução, mas ela depende de o dinheiro ainda ser encontrado.
fim|Em dezembro de dois mil e vinte e seis, isso aconteceu mais de trezentos e trinta milhões de vezes, em um único dia.
fim|Dá quase quatro mil Pix por segundo, em média.
fim|E tudo isso para fazer, no fundo, uma coisa só:
fim|diminuir um número aqui, e aumentar um número ali.
fim|Ah, tá!""".split('\n')]
SUB=[('cem reais','R$ 100'),('dez segundos','10 segundos'),('dois mil e vinte e seis','2026'),('trezentos e trinta milhões','330 milhões'),('quatro mil','4.000')]
