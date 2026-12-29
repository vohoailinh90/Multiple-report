# pv.sh ID N: xem trước 3 phần song song, gộp ảnh
cd /home/user/Multiple-report; B=/tmp/claude-0/s/713839799125/scratchpad/pv-$1; mkdir -p $B; k=$(( ($2+2)/3 ))
for i in 0 1 2; do a=$((i*k+1)); b=$(((i+1)*k)); [ $b -gt $2 ] && b=$2; d=$B/$i; rm -rf $d; mkdir -p $d; cp ${SRC:-lessons/$1/deck-src}/*.js $d; node scripts/deckgen/blocks/preview.js $1 $d $a-$b > $B/$i.log 2>&1 & done; wait
cat $B/*.log; rm -f $B/all-*; montage $(ls $B/?/img/p*.png | sort -t p -k 99 | awk -F/ '{print $NF" "$0}' | sort | cut -d' ' -f2) -tile 3x3 -geometry 640x+6+6 $B/all-%d.png; ls $B/all*
