set -e
# montar.sh <projeto> <saida.mp4>
P=$1; cd /home/claude/estudio; python3 trilha.py $P; N=$(python3 -c "import json;print(int(json.load(open('$P/tempos.json'))['fim']*30))"); M=$((N/2)); rm -f $P/p?.mp4
python3 render.py $P 0 $M p0 & python3 render.py $P $M $N p1 & wait
printf "file p0.mp4\nfile p1.mp4\n" > $P/l.txt
ffmpeg -y -loglevel error -f concat -i $P/l.txt -c copy $P/mudo.mp4 && ffmpeg -y -loglevel error -i $P/mudo.mp4 -i $P/voz.wav -i $P/musica.wav -i $P/efeitos.wav -filter_complex "[1]aresample=48000,highpass=f=70,acompressor=threshold=-20dB:ratio=2:makeup=1.6,asplit[v][k];[2]aresample=48000,volume=0.7[m];[m][k]sidechaincompress=threshold=0.03:ratio=5:attack=30:release=500[md];[3]aresample=48000,volume=0.45[e];[v][md][e]amix=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ac 2 -movflags +faststart $P/$2
ffprobe -v error -show_entries format=duration,size:stream=codec_name,nb_frames -of csv $P/$2
