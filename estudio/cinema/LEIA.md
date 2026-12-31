# Mundo E Se: motor de cinema (3D realista, Blender/Cycles por `bpy`)
Teste da abertura "E se a Segunda Guerra nunca tivesse acontecido?" (52 s).
- `sala.py` materiais, móveis, luz, câmera, neblina. `cenas.py` os planos (`python3 cenas.py 7 960 32 .5` faz um quadro de prova em /tmp).
- `filme.py N T` gera a fatia N de T conforme `pedido.json`. Dispara no GitHub por ramo `ese-pedido-NOME` com `ese.yml.modelo` em `.github/workflows/` (ver `pede.sh.modelo`); resultado em `ese-pronto-NOME`, um .mkv por cena.
- Medida: 1344x562, 42 amostras: 1 a 2 min por quadro numa máquina; 1.142 quadros levaram perto de 3 h em 18 máquinas. O campo (cena 5) é o mais pesado: gerar separado.
- `som.py` trilha, ruídos e voz. Precisa de `npm pack tonejs-instrument-cello-wav @audio-samples/piano-mp3-velocity4` extraídos em /tmp/npm.
- `monta.py pasta passo saida.mp4` cor, grão, título e som.
- Créditos para a descrição do vídeo: piano Salamander Grand Piano V3 (Alexander Holm, CC BY 3.0); violoncelo tonejs-instruments (CC BY 3.0); fonte Cormorant Garamond (OFL).
- A voz (Charon, Gemini) leu a instrução em voz alta nos primeiros 19 s: usar só as falas marcadas em `FR`. Não pôr instrução no texto da próxima gravação.
