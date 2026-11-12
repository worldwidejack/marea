#!/bin/zsh
# Mockup della schermata iniziale di MAREA: 3 gruppi Codex (brief-comune + brief-gN), 2 immagini ciascuno. Uso: zsh lancia.sh
cd "${0:A:h}/../../../.." || exit 1
R=assets/concept/titolo/codex; REF1=assets/concept/ui/hud2_3_mario.jpg; REF2=tests/out/shots/boot_iphone_spawn.png
for g in 1 2 3; do
  cat $R/brief-comune.txt $R/brief-g$g.txt | codex exec -C "$PWD" -s workspace-write --skip-git-repo-check -i $REF1 -i $REF2 -o $R/g$g-risposta.md > $R/g$g-log.txt 2>&1 &
done
wait
ls -la assets/concept/titolo/*.png 2>/dev/null; grep -h "usage limit" $R/g?-log.txt | head -1
