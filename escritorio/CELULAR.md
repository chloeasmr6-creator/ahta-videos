# Escritório no celular
- No celular NÃO existe 3D ao vivo (travava o aparelho do dono). `filme()` em base.html toca arquivos da pasta f/ do artifact.
- f/geral{,1..7}_{n,d}.mp4: escritório inteiro parado em 8 ângulos (45 em 45 graus). f/giro_{n,d}.bin: 120 fotos webp para girar com o dedo.
- f/<sala>_{n,d}.mp4 e .jpg: cada sala de perto. `GIRO` em base.html: posição de cada sala em cada ângulo.
- Computador usa o 3D ao vivo. Se o cenário mudar, refazer com filma.py (fotos, geral, geralgiro, geralgirofilmes, perto) a partir de fonte_3d_para_filmar.html (lá chamado index_v13.html).
- Para mudar só vídeos, textos ou números, basta editar base.html e rodar montar.py; os filmes não mudam.
