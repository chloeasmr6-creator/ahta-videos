cd "$(dirname "$0")"; I=../../impostor/partes
cat 00.js $I/0.js $I/1b.js $I/1.js <(sed '/^const cartao/,$d' $I/1c.js) ev.js 2.js > ../cenas.js
