cd "$(dirname "$0")"; { cat partes/0a.js; echo '{'; cat partes/0b.js partes/[1-9].js; echo '}'; } > cenas.js
