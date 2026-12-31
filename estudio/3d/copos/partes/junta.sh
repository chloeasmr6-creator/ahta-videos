cd "$(dirname "$0")"; I=../../impostor/partes
cat 00.js $I/0.js $I/1b.js $I/1.js <(sed '/^const cartao/,$d' $I/1c.js) <(grep '^const anel' $I/2.js) <(sed -n '/^const RP=/p;/^const pinguim=/,/return{g,c,i,s,pose/p' ../../pinguins/partes/2.js) ev.js 2.js > ../cenas.js
