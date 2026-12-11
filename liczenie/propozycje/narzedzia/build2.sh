F=/home/user/Latka-gra/liczenie/propozycje/wzory2-pix.js
head -1 $F > /tmp/w/hdr.js; sed -n '/^const WZFIX2/,$p' $F > /tmp/w/tail.js
python3 -I /tmp/w/pix/gen2.py > /tmp/w/body.js && cat /tmp/w/hdr.js /tmp/w/body.js /tmp/w/tail.js > $F
