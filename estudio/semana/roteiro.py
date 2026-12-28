R=[l.split('|') for l in """inicio|É domingo de noite, e já bate aquela tristeza: amanhã é segunda.
inicio|O dia existe porque a Terra gira.
inicio|O ano existe porque a Terra dá uma volta no Sol.
inicio|Só que nenhum ciclo do céu dura exatamente sete dias.
inicio|Mesmo assim, o mundo inteiro obedece à semana.
inicio|Como funciona isso?
lua|A primeira pista está na Lua.
lua|Da Lua escura até a meia Lua, passa mais ou menos uma semana.
lua|Até a Lua cheia, mais uma.
lua|Há milhares de anos, os babilônios, onde hoje é o Iraque, já marcavam dias especiais de sete em sete no mês da Lua.
lua|Só que a conta não fecha.
lua|O ciclo da Lua leva vinte e nove dias e meio, e sempre sobra um pedaço.
astros|A segunda pista também está no céu.
astros|Olhando sem telescópio, os antigos viam sete astros passeando entre as estrelas.
astros|O Sol, a Lua, Marte, Mercúrio, Júpiter, Vênus e Saturno.
astros|Sete astros, sete dias.
roma|Em Roma, a semana antiga tinha oito dias, de um dia de mercado até o outro.
roma|Aos poucos, ela perdeu espaço para a de sete.
roma|Ali conviviam duas tradições: a semana dos judeus, com descanso no sábado, e a semana dos astros.
roma|No ano trezentos e vinte e um, o imperador Constantino fez do domingo um dia oficial de descanso.
nomes|E os astros continuam escondidos no calendário.
nomes|Em espanhol, lunes é o dia da Lua, e martes é o dia de Marte.
nomes|Em inglês, sábado é o dia de Saturno.
nomes|E por que, em português, é segunda-feira?
nomes|No século seis, um bispo de Braga, onde hoje é Portugal, criticava os dias com nomes de deuses antigos.
nomes|Ficaram os nomes que a igreja já usava, com números.
nomes|Feira vem do latim féria, que quer dizer dia de festa ou de descanso.
nomes|E a conta começa no domingo.
nomes|Por isso, não existe primeira-feira.
nomes|E a segunda, coitada, tem festa até no nome.
troca|E já tentaram mudar a semana?
troca|Em mil setecentos e noventa e três, a França criou uma semana de dez dias.
troca|O calendário novo durou uns doze anos, e acabou abandonado.
troca|Em mil novecentos e vinte e nove, a União Soviética testou uma semana de cinco dias.
troca|Cada trabalhador ganhou uma cor, e cada cor folgava em um dia diferente.
troca|Só que marido e mulher podiam folgar em dias separados.
troca|Depois, ainda testaram seis dias.
troca|E, em mil novecentos e quarenta, os sete dias voltaram.
fim|Então, quem decidiu?
fim|Ninguém decidiu sozinho.
fim|A Lua deu uma pista, os astros deram os nomes, e o costume fez o resto.
fim|A semana é um combinado entre as pessoas.
fim|Ah, tá!""".split('\n')]
SUB=[('exatamente sete dias','exatamente 7 dias'),('de sete em sete','de 7 em 7'),('doze anos','12 anos'),('seis dias','6 dias'),('vinte e nove dias','29 dias'),('sete astros','7 astros'),('Sete astros','7 astros'),('os sete dias','os 7 dias'),('sete dias','7 dias'),('oito dias','8 dias'),('de sete','de 7'),('trezentos e vinte e um','321'),('século seis','século 6'),('mil setecentos e noventa e três','1793'),('dez dias','10 dias'),('mil novecentos e vinte e nove','1929'),('cinco dias','5 dias'),('mil novecentos e quarenta','1940')]
