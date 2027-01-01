cd "$(dirname "$0")"; I=../../impostor/partes
cat 00.js $I/0.js $I/1b.js $I/1.js <(sed '/^const cartao/,$d' $I/1c.js) <(grep '^const anel' $I/2.js) <(sed -n '/^const conta=/p;/^const papel=/p' ../../copos/partes/2.js) ev.js 1.js 2.js > ../cenas.js
