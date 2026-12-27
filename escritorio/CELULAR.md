# Escritório no celular
- No celular NÃO existe 3D ao vivo (travava o aparelho do dono). `filme()` em base.html toca arquivos da pasta f/ do artifact.
- f/geral{,1..7}_{n,d}.mp4: escritório inteiro parado em 8 ângulos (45 em 45 graus). f/giro_{n,d}.bin: 120 fotos webp para girar com o dedo.
- f/<sala>_{n,d}.mp4 e .jpg: cada sala de perto. `GIRO` em base.html: posição de cada sala em cada ângulo.
- Computador usa o 3D ao vivo. Se o cenário mudar, refazer com filma.py (fotos, geral, geralgiro, geralgirofilmes, perto) a partir de fonte_3d_para_filmar.html (lá chamado index_v13.html).
- Para mudar só vídeos, textos ou números, basta editar base.html e rodar montar.py; os filmes não mudam.
- 27/12: o giro agora fica em f/g0..7{n,d}.json (o .bin era recusado com erro 415 no visualizador). 3d.js só é baixado no computador e precisa ser enviado junto com index.html se mudar.
- Testar SEMPRE com real.py (visualizador real, via skill artifact-emulator), não só com servidor local.
- O aplicativo grava em estado/abertura (db) os tempos reais e os erros do celular do dono: ler antes de mexer em desempenho.
