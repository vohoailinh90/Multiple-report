# fin.sh <id> <url> <cover-note-file>
cd /home/user/Multiple-report; S=/tmp/claude-0/s/587940054185/scratchpad; id=$1
curl -sS -f -o $S/$id.dl.pptx "$2" && cp $S/$id.dl.pptx lessons/$id/$id.pptx || exit 1
python3 $S/cmp.py $id lessons/$id/deck-src lessons/$id/$id.pptx scripts/deckgen/blocks/kit.js
rm -rf $S/r$id; python3 scripts/finish_deck.py $id --cover-note "$(cat $3)" --render $S/r$id 2>&1 | grep -v "^Syntax Warning"
cd $S/r$id; rm -f m*.jpg; n=$(ls s-*.png | wc -l); seq 0 $(((n-1)/12)) | xargs -P3 -I{} sh -c 'ls s-*.png | tail -n +$(({}*12+1)) | head -12 | xargs -I% echo % | xargs sh -c "montage \"\$@\" -tile 3x -geometry 640x+5+5 -quality 84 m{}.jpg" x'; ls m*.jpg | tr '\n' ' '
