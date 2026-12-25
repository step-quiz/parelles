# Text and mathematics review

One row per built pair. The assistant drafts the texts; the owner reviews them sentence by sentence in the artifact «Textos de
Parelles, frase per frase» (see `docs/STATE.md`) before a lot is published. If a text changes later, set its row back to `pending`.

| Pair | Drafted | Texts reviewed | Mathematics reviewed | Published |
|---|---|---|---|---|
| `quadrat-rombe` | 2026-12-25 | 2026-12-25 | 2026-12-25 | no |
| `con-cilindre` | 2026-12-25 | 2026-12-25 | 2026-12-25 | no |
| `area-perimetre` | 2026-12-25 | 2026-12-25 | 2026-12-25 | no |

The texts of the interface (`js/ui/textos.js`) were approved on 2026-12-25.

## Historical claims made in the texts

None. The owner deleted Eudoxus from `con-cilindre` (2026-12-25), and the assistant deleted Dido from `area-perimetre` for the same reason: a curiosity
has to be a mathematical fact.

## Mathematical claims worth a second look

- `area-perimetre`, riddle 2: scaling a figure by 2 multiplies its perimeter by 2 and its area by 4. The riddle says «sense
  canviar la seva forma»: without similarity the claim is false.
- `area-perimetre`, riddle 1: walking once along the edge of a field covers exactly its perimeter. (A picture frame does not: its outer edge is longer.)
- `area-perimetre`, flap 2: isoperimetric theorem, «de totes les figures planes que tenen el mateix perímetre, el cercle sempre és la que té més àrea».
  With 12 m of rope: equilateral triangle 6.93 m², square 9 m², circle 11.46 m².
- `area-perimetre`, challenge: 4 × 3 needs the least fence **among the five fields shown** (whole metres). Among all rectangles of 12 m² the square of side
  √12 m needs less (13.86 m), so the text says «tots aquests camps».
- `area-perimetre`, relation (his example): rectangles of 3 cm × 4 cm and 6 cm × 2 cm have the same area, 12 cm², and perimeters of 14 cm and 16 cm.
- `area-perimetre`, riddle 5: 4 m × 4 m has more area than 12 m × 1 m (16 > 12 m²) and less perimeter (16 < 26 m).
- `quadrat-rombe`: because definitions are inclusive, the rhombus never says «no tinc els angles rectes» but «puc no tenir els
  angles rectes», and never «no som iguals» but «no sempre som iguals».
- `quadrat-rombe`, challenge, `mira.repte.diu`: unequal diagonals prove that the tiles are not squares, not that they are rhombi (that follows from the
  equal sides). Hence «Són rombes **però no quadrats**, i ho pots veure perquè…» (his choice, 2026-12-25).
- `con-cilindre`, last act: a frustum needs a cut parallel to the base; the question says so.
- `con-cilindre`, riddle 4: a right triangle turned around its hypotenuse gives two cones that share their base (the foot of the altitude always
  lies inside the hypotenuse). Checked numerically for 3-4-5.
- `con-cilindre`, flap 2: «exactament tres» holds for equal base and equal height, and the sentence says so («sempre que»). The condition is sufficient,
  not necessary (r = 2, h = 1 against R = 1, H = 4 also gives one third), so never write «només si» there.
- `area-perimetre`, last act: x² = 4x has only one positive solution, x = 4, so 4 m × 4 m is the only square whose area (m²) and perimeter (m) are the
  same number. The coincidence depends on the unit; the text says «si mesures en metres».
