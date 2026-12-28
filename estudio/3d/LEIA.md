# Estúdio 3D (estilo aprovado pelo dono em 27/12/2026: todos os vídeos novos são assim)
Rodar tudo de dentro desta pasta (estudio/3d).
- `kit3d.js`: personagem do canal (`pessoa`, sempre camisa verde-água e cabelo cacheado), `faisca`, casas, árvores, prédios, carros, nuvens, sala, luz (`amb`, `est`), câmera (`S.cam`), letreiros (`hud`, `placa`), tela final (`fim`). `mundo.js`: represa, torres, cidade e casa.
- `<projeto>/cenas.js`: `cena(inicio,fim,S=>{...;return t=>{...}})`, uma cena a cada 2 a 6 segundos, tempos iguais aos de palavras.json. Modelos de qualidade: energia, sono, aviao. Desenhos NOVOS para cada tema; reaproveitar as funções dos modelos copiando.
- `<projeto>/palavras.json`: lista [palavra, inicio, fim, pontuação, nº da frase] (sai do estudio/sinc.py). `<projeto>/short.json`: título e trechos do Short.
- `python3 foto.py <projeto> t1 t2 ...` (e `-v` para vertical): folha <projeto>/folha.jpg. OLHAR todas as cenas antes de renderizar: rosto tampado, texto cortado, cena escura.
- `python3 rende.py <projeto> 0` e `... 1` juntos, em segundo plano (`-v` para o Short; `--so 0-11` só algumas cenas): um mp4 por cena em <projeto>/seg ou segv. Cerca de 100 quadros por minuto por máquina: vídeo longo de 25 a 40 minutos.
- `python3 som.py <projeto> <video ou áudio com narração e música>`: acrescenta sons de ambiente (escrever os do tema novo dentro de som.py) e gera mix.wav. `python3 monta.py <projeto> saida.mp4 [-v]`: junta tudo, abaixo de 95 MB.
- `capa.py` e capa/cenas.js: capas em 3D.
- Nada de Math.random nem estado que dependa do quadro anterior: cada cena pode ser gerada por um trabalhador diferente.
