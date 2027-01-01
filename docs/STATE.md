# STATE — parelles

Agent memory. English. Update on every change. Spec: [`SPEC.md`](SPEC.md); where they disagree, this file wins.

## Lots

| Lot | Content | State |
|---|---|---|
| 1 | Skeleton + `quadrat-rombe`, `con-cilindre`, `area-perimetre` | all texts approved by the owner; **online since 2026-12-25** at https://parelles.step-quiz.net |
| 2 | The other nine pairs of `data/cataleg.js` | built and tested 2026-12-25. `circumferencia-ellipse` and `aresta-costat` approved 2026-12-26 and online; `altura-costat`, `hexagon-regular-irregular` and `prisma-piramide`, the same day, and online too. The last four (`longitud-circumferencia-area-cercle`, `circumferencia-cercle`, `cub-ortoedre`, `area-volum`) approved that evening and online since 19:38 UTC (commit `e6e5a03`): **lot 2 is finished**. Nothing says «Aviat» any more |
| 3 | What was left of the approved catalogue (list below) | group 1 (`quadrat-rectangle`, `equilater-isosceles`, `radi-diametre`, `diametre-corda`) approved 2026-12-26 and online since 22:53 UTC (commit `12fce4a`: repository = project at that moment, 16 pairs). A fifth pair, `rombe-romboide`, was built and he removed it. Group 2: five built the same night; on 2026-12-27 he approved `convex-concau`, `secants-perpendiculars` and `iguals-semblants` (in the ZIP of that day, 19 pairs) and removed `recta-segment` and `complementaris-suplementaris`. Group 3: of the 15 pairs left he chose four in the artifact «Parelles que queden» (`poliedre-revolucio`, `volum-capacitat`, `central-inscrit`, `piramide-con`); built and tested the night of 2026-12-27, approved without a single change on 2027-01-01 and in `PARELLES-1-gener.zip`. The other eleven are out: with these four the catalogue is complete, 23 pairs, and **lot 3 is finished** |

## Decisions taken by the owner (artifact «Proposta de Parelles»)

Artifact: https://claude.ai/artifact/QLmqnV3gEK9gKWLG8yAUFU (slug `bd04f482-fd22-4704-97d1-d4480048769b`; `respostes`, `cataleg`, `rep`).

- A1 name «Parelles», repo `step-quiz/parelles`, `parelles.step-quiz.net`. A2 one trait table per pair. A3 inclusive definitions, always.
- **B1 («Mira») approved** 2026-12-25, after a first mock-up he found too much like a textbook. The photos of a popular-science book he
  sent are *examples of organisation, not to be copied*.
- B3 rule-based reader, knowing it will sometimes fail. B4 superseded by B7 (see below).
- C1 first batch of 12 pairs as proposed. **C2 rejected**: no printed sheet to collect students' sentences.
- D1 deep links and projector mode from lot 1. D2 no points and no code; three marks per pair and «Copia les meves frases».
- E1 work in lots; the user reviews every text sentence by sentence before a lot is published.
- **«Rombe i romboide» is out** (2026-12-26, after seeing it built): «elimina rombe i romboide, perquè no m'agrada, no el vull». Do not propose it again, nor any other pair with the word *romboide*.
- **«Angles complementaris i suplementaris» and «Recta i segment» are out** (2026-12-27, after seeing them built): «perquè no m'agraden». Do not propose them again.
- 2026-12-27: before building more pairs, he chooses them from a list with the challenge and the curiosity of each one («Només faré les que vulguis»): he had removed 3 of the 10 pairs of lot 3 once they were built.
- 2026-12-27, evening: «Només en vull 4 parelles més». Yes to `central-inscrit`, `piramide-con`, `poliedre-revolucio` and `volum-capacitat`. **The other eleven are out, do not propose them again**: `cercle-esfera`, `altura-generatriu`, `metre-metre-quadrat`, `gir-simetria`,
  `piramide-tetraedre`, `area-lateral-total`, `mediatriu-bisectriu`, `rao-longituds-arees`, `cara-base`, `magnitud-unitat`, `massa-pes`.
- 2026-12-26: the site is stop 4 of the teachers' tour (`https://step-quiz.net/tour`, `operacions/tour.html`); `_headers` lets `https://step-quiz.net`
  show it in a frame. Before that, the stop was a grey error page.

### Withdrawn by the owner in chat (2026-12-25), after trying the site: do not bring them back

- **B5**, the screen «Abans de mirar-ho, en què creus que es diferencien?» and the before/after comparison.
- From **B2**, the question «Quina frase ho explica bé?» (choose one of four sentences).
- His reason, which applies to everything else: «ha de ser rigorós però també divulgatiu. És a dir, no vull que recordi un examen.»

### B6 and B7: approved with changes (2026-12-25, second round)

He had tried the site: «m'agrada». «Tria» is now **Endevina** and «Escriu» is **Explica**. His comments, both applied:

- **B6**: «El teló s'ha d'obrir de manera clarament diferent, distingint si l'alumne havia encertat o si no havia encertat.» → three openings (`si`,
  `mig`, `no`; SPEC §5). The first version hid the outcome on purpose; that was a misreading of «no vull que recordi un examen».
- **B7**: «no incloguis el "I com ho dieu vosaltres?", excepte si s'equivoca tres vegades, perquè llavors pots oferir "Veure la solució dels
  llibres de text"». → SPEC §4. This also removed «Volia dir una altra cosa», which led straight to the solution from the first attempt.
- Purpose and priorities he added in chat: SPEC §1. His style: SPEC §7.

## Text review

Artifact «Textos de Parelles, frase per frase» (one field per sentence, same format as `pau/ccss/pistes/editor`):
https://claude.ai/artifact/8b6BWPmhZvmxGpVPpnTNWZ (slug `3d7273a9-0511-4d28-8778-eee03501d766`). Built by `node tools/textos.js pagina <dir> [previous.json]`
(template in `tools/revisio/`), capability `db`. Collections `canvis/<key>` {original, nou, vegades, estat, quan},
`comentaris/<group>` {text, quan}, `de_claude/<key or group>` {text}, `revisades/<pair id>` {quan} (he taps «Ja l’he revisada» at the end of a pair).
When he says «Revisa artifact»: `db_list` canvis (only `estat: 'pendent'`), comentaris and revisades →
check the mathematics → `[{id, original, nou}]` to a file → `node tools/textos.js aplica <file>` → `python3 tools/versio.py` →
`node tests/run-all.js` → `docs/REVISIO.md` → replies → rebuild and republish → set `estat: 'aplicat'` on the
applied `canvis` (never delete them: they are the record of his style). An untouched sentence is approved. His wording is final except for mathematical errors. Keys are derived from the data path, so renaming a data field changes
them: read and apply pending `canvis` **before** restructuring data.

A pair counts as approved when it is in `revisades`, or when he says so in chat. If he has edited a pair without closing it, apply the edits and ask. For each
approved pair: add it to `REVISADES` in `tools/textos.js`, fill its row in `docs/REVISIO.md`, and put its data file in the next ZIP. Pairs are independent
(no data file → «Aviat»), so they can go online one at a time.

`previous.json` decides which sentences are marked «refeta» (previous wording below). It holds, for each pair, the texts he last saw or decided: his approved
texts for the reviewed pairs and, for pairs he has not opened yet, the current texts (nothing to compare with). After a review, rewrite the pending pairs
with what was learned and pass the texts **from before that rewrite**.

Round 2 (2026-12-25): he reviewed only `quadrat-rombe`, on purpose, so that the assistant would learn his style. His 15 edits are applied (one
capital after a colon normalised). With the same rules the assistant rewrote the explanations of `con-cilindre` and `area-perimetre`; the page marks
them («refeta», previous wording below, filter «Les refetes»). `REVISADES` in `tools/textos.js` lists the pairs already reviewed: they go last.

Round 3 (2026-12-25): he reviewed `con-cilindre` («Aprèn del meu estil i modifica els teus propis textos pendents»). His 15 edits are applied («enlloc
d’» → «en lloc d’», spelling). The assistant then rewrote:

- `area-perimetre`, almost whole. Dido is out for the same reason as Eudoxus. The riddle of the picture frame is out too: the length of a frame is not
  exactly the perimeter of the picture. Units everywhere (`12 m × 1 m`, also in the slider's value).
- 8 sentences of Explica in `con-cilindre`, which he had not touched but which still said «bandera», «un terç del volum» or «són plans». Pending his yes.
- 3 sentences of the interface. The drawing `tresCons` now goes from the full cylinder to the three cones, like his question.

Round 4 (2026-12-25): he reviewed `area-perimetre` («Has d'aprendre a partir dels meus canvis»): 8 of 88 sentences, all in Mira, applied and typeset. What the
assistant did next:

- `relacio` is now a list of `punts` (big statement + explanation), because his conclusion has 70 words.
- The challenge `camp` shows «aquest altre camp» (12 m × 1 m, paler) and its 26 m of fence once the goal is reached; without it his sentence pointed at nothing.
- «16 m² és la superfície de 16 quadrats» → «16 m² correspon a l’àrea de 16 quadrats», by his own distinction between superfície and àrea.
- The rule «En canvi about once per screen», which the assistant had made up in round 3, was wrong and is gone from SPEC §7.

His answers in chat, the same day: «tot i que» in the challenge of `area-perimetre`; «Fet!» out of `quadrat-rombe` too; the interface and the 9 sentences
rewritten afterwards are approved («Dóna'ls per bons i fes el ZIP»).

Round 5 (2026-12-25): «Ja funciona la web. Continua». The assistant built the nine pairs of lot 2 (about 88 sentences each) with the rules of SPEC §7. Two
interface sentences are new and marked «refeta»: `conversa.iQueAMi` and `conversa.iAMiCurt` (not approved yet).

Round 6 (2026-12-26): he closed `circumferencia-ellipse` with 10 edits («Què pots aprendre del que jo dic de "circumferència i el·lipse"?»). All applied; no
mathematical error, only typesetting (’, «…»). What the assistant did next:

- `explica.relacio.diu` of the same pair takes his «també»: same claim, other place.
- 84 sentences of the eight pending pairs rewritten with the ten new rows of SPEC §7. The page marks them («refeta»).
- Two fixes found on the way. Riddle 4 of `circumferencia-cercle` had cause and effect the wrong way round (radii are equal *because* the points are equidistant).
  The conclusion of `longitud-area-cercle` repeated its cards; now it answers the question of its `lema` (which formula gives a length, which gives an area).
- «Punt mig», his word, instead of «punt mitjà» (`altura-costat`, text and drawing).

Round 7 (2026-12-26): he closed `aresta-costat` with 13 edits («aprèn del que he escrit a "Aresta i costat"»). All applied; one mathematical slip corrected and
reported (the cylinder, see `docs/REVISIO.md`). What the assistant did next:

- He emptied the four sentences of the last act (Euler's sum), so `endevina.final` is now optional and the mode can end with the last riddle (SPEC §3 and §5).
- «En canvi» out of the model answers that are two definitions (it had put it there in round 6), and the other new rows of SPEC §7, in the seven pending
  pairs: 27 sentences, marked on the page.
- The four last acts he had approved are about both things of the pair, and the one he deleted was not. So three pending ones changed, with their drawings: `prisma-piramide`
  (which of the two has the fewest faces), `circumferencia-cercle` (can you cut out only the line? the manhole covers are gone) and `hexagon-regular-irregular`
  (what happens if you close the compass a little). `longitud-area-cercle` keeps the rope around the Earth, which is only about 2πr.
- Reader: his words «en 3D», «en 2D», «a l’espai», «al pla» were already understood. New: an edge or a side that «travessa l’interior», is «una diagonal» or joins
  «dos vèrtexs qualsevol» is false; whatever is said of a cylinder is not judged in this pair; «en té tres», «les té triangulars», «formada per la circumferència i…».

Round 8 (2026-12-26): «Tinc reflexions generals, abans d'entrar en detalls», in chat, about three pairs he had not closed yet (he closed the first two in round 9):

- `altura-costat`: start with «l'altura sempre és menor o igual que un costat», because some students say they are equal; the uses (perimeter, area) come after. New `lema`, cards,
  challenge (find when they measure the same), first flap (the base may be shorter than the height), conclusion with its drawing, first riddle and model answer.
- `hexagon-regular-irregular`: he proposed the curiosity «an irregular hexagon may have equal sides, but not equal angles» and asked if it was right. The second half is false (see
  `docs/REVISIO.md`); the text now gives the true version, with a hexagon of sides 1 to 6 cm, and links it to rhombus, rectangle and square.
- `area-volum`: 2D and 3D, as he did in `aresta-costat`.
- Reader: «menor o igual», «mesuren el mateix», «alhora», «les dues condicions»; one condition is not enough to be regular; anything compared with the base gets its own reply.

He uploaded the ZIP of round 7 at 13:52 that day (commit `996c980`): repository = ZIP, and the site serves the five pairs.

Round 9 (2026-12-26): he closed `altura-costat`, `hexagon-regular-irregular` and `prisma-piramide` with 7 edits in all, and asked in chat whether «Longitud i àrea del cercle» is right («Jo crec que
"longitud" sempre s'ha de dir amb "circumferència"»). It was not, and the proposal he approved did say it well. What the assistant did next:

- His edits applied word for word (typesetting only: ’, …, a space before a full stop). No mathematical error; the heights are discussed in `docs/REVISIO.md`.
- «Saps per què? Si vols, t’ho explico…» is a new piece: `mira.comuns[i].perque` (SPEC §3 and §5), with the drawing `quatreTriangles`. Its text is the explanation of riddle 1, which he had approved.
- The pair is now «Longitud de la circumferència i àrea del cercle», id `longitud-circumferencia-area-cercle` (never published with the old one, so no redirect). «Longitud» is never alone in its texts and
  drawings. New `perque` for π, with `mateixPi`. The last act is now about both things: 1 m more of rope, 16 cm of height, more than 6 km² of area.
- Pending pairs, only where a rule really applied: `circumferencia-cercle` (3 sentences), `cub-ortoedre` (1), `area-volum` (1).
- Reader. It answered «Que tinc dues bases iguals?» to «el con i el cilindre es diferencien perquè un té dues bases i l’altre una», in all twelve pairs: fixed (SPEC §4). «O les dues coses» is no longer false
  for the irregular hexagon. In the pair of the circle, «la longitud és de la circumferència i l’àrea és del cercle» is a good explanation, and who writes «la longitud del cercle» is told whose it is
  (`lector.millor`, both ways). The circle may have a perimeter. «I jo em mesuren…» → «I a mi em mesuren…». The keyboard focus of a flap was clipped by its box, in the whole site: fixed. The replies to the 1,419 earlier sentences did not change; now there are 1,483.

Round 10 (2026-12-26, evening): «ja ho he revisat tot, em penso». 21 edits in the last four pairs. He closed three with the button; `longitud-circumferencia-area-cercle` has his edits but not the button, and
counts as approved because he said so. He had uploaded the ZIP of round 9 at 19:14 (commit `64d70e2`): repository = ZIP. What the assistant did next:

- All 21 applied; one number corrected (the round «plaça» of radius 10 m) and one word discussed (the perimeter), both in `docs/REVISIO.md`.
- In chat: «no m'agrada que els exemples inicials siguin amb quadrat i cub, perquè jo prefereixo que comparis rectangle i ortoedre». New `areaQuadrats` and `volumCubs` (same base, and the highlighted
  unit is now a whole small cube, not one of its faces) and new icons.
- Same claim, other places: «longitud» instead of «llargada» in two explanations of `cub-ortoedre`, and «i per tots els punts» in the model answer of `circumferencia-cercle`. The page marks them.
- Reader: his words «longitud, amplada i altura», «rectangle», «ortoedre», «gruix». It said no to «a l’àrea hi caben quadrats d’1 cm²», almost his own sentence: fixed (`hicap` is hidden by what fits).
  1,515 sentences now; the replies to the earlier ones did not change.

Round 11 (2026-12-26, night): «Comencem el lot 3. Què he de fer, jo?». The assistant chose the order (figures first, then what is about space and measurement) and built group 1:

- Two drawing files, `figures-poligons.js` and `figures-segments.js`, and suite «3 ter», which measures them. Romboide by his own definition (SPEC §7).
- Reader. 250 sentences written after the pairs were built gave 12 bad replies; three later batches (120, 80 and 110, in the voice of a student: no accents, «xq», Spanish, fragments), 7, 2 and 7. All fixed and kept: 1,481
  sentences in `tests/frases-noves.js`, 871 with a verdict in `tests/frases.js`. The new rules are in SPEC §4. The replies to the sentences of the twelve published pairs did not change, except «Sí, **a** tots dos ens mesuren…» (it lacked
  the «a») and one «El regular té costats de 3 cm i de 5 cm», now neutral.
- Four new interface sentences (`docs/REVISIO.md`), pending his review.
- The titles of the posters were cut between 540 and 660 px («Circumferència» on a tablet), also on the published site: fixed, it goes in the next ZIP.
- The catalogue mixes the new pairs with the old ones, so that two similar posters are never together.

Round 12 (2026-12-26, late evening): «Revisa artifact». 15 edits in four of the five pairs of group 1; the fifth, removed (see the decisions). No mathematical error. What the assistant did next:

- All 15 applied (typesetting only: ’). Answers in a dialog: `radi-diametre`, which had 5 edits but not the button, counts as reviewed; two of his corrections go to the same claim in other pairs (4 sentences, `docs/REVISIO.md`); group 2 goes ahead.
- `equilater-isosceles.mira.solapes.0.r` has 41 words after his edit: the test of 40 words lists it as his (`SEUS`).
- Reader: his «alguns costats iguals», which it read as «all of them». No reply to the 4,358 earlier sentences of the sixteen pairs changed.
- The removed pair took with it its drawings (`familia`, `inscrita`, `puntsMitjos`…), its tests and its 173 sentences of the reader. The rules of the reader it had brought (`costats`, `duesMides`, `saltre`) stay: other pairs use them.

Round 13 (2026-12-26, night): group 2 of lot 3, with his yes in the dialog of round 12. The assistant built the five pairs; none is in the public repository until he reviews it (E1).

- Three of them are relations, not objects (perpendicular *to a line*, complementary *to an angle*, similar *to a figure*). The one that speaks is one coloured object; what it is compared with is always grey (SPEC §3, «Pairs about a relation»). New optional field `titol` for their
  plural titles. «Rectes perpendiculars i secants» puts the special case first, as in every inclusive pair, although the approved catalogue said «Rectes secants i perpendiculars» (the reply of this round tells him).
- Two drawing files, `figures-formes.js` and `figures-rectes.js` (about 40 drawings), measured by suite «3 ter». `REPTE.vertex` already existed in `figures-mesura.js` and the new one silently replaced it: renamed, and suite 4 now fails if two files use the same name. Two drawings that nobody used
  any more (`GRAN.cub` of `figures.js`, `GRAN.diametre` of `figures-mesura.js`) are gone.
- Texts: his rules of round 12 from the start («és a dir», «en aquest cas… també», «tantes vegades com vulguem», «cadascun d’ells fa»). No sentence of the approved pairs changed. The last reading found
  statements that were not exact (a line that is «lengthened», the two «meitats» of a line, «perímetre» for the border, «unes 1,41 vegades», a conclusion without its reason: `docs/REVISIO.md`) and, against the fifth revision of the
  account skill `estil-textos-mates` (he saved it on 2026-12-26), twelve sentences with «en» instead of the noun, an operation he always removes or an unfinished comparison. All rewritten before he saw them.
- Reader. Five batches of unseen sentences (777 in all, half of them false, in the voice of a student: no accents, Spanish words, fragments). Bad replies at the first try of each batch: 1 of 233 after the vocabulary had been written looking at the first one, then 11 of 184, 4 of 140,
  6 of 119 and 4 of 101. All fixed and kept: 2,137 sentences in `tests/frases-noves.js`, 936 with a verdict in `tests/frases.js`. The new rules are in SPEC §4. Of the 4,358 earlier conversations, 4 changed, all for the better («És veritat, no tenim…» instead of «Sí, tots dos no tenim…»).
- Phones of 320 px: «circumferència» stuck out of its card, also on the published site. Fixed in `css/parelles.css`, for the next ZIP. A name of 12 letters («Suplementari») now counts as long.

Round 14 (2026-12-27, from 16:51 as he asked): two pairs out, 16 edits (3 `secants-perpendiculars`, 6 `convex-concau`, 7 `iguals-semblants`).

- **The live site had gone back to eight pairs.** At 10:08 (Paris) that morning he had uploaded an old ZIP, `PARELLES-vuit-parelles.zip`, over the sixteen (commit `e5dbdb4`): four pairs disappeared and four said «Aviat». Nothing was lost here. Since then every ZIP carries the whole project,
  so that the next one repairs any state, and has a name with the date instead of the number of pairs. The repository should also refuse such ZIPs: see Deployment.
- Dialog: `iguals-semblants` counts as reviewed although he had not pressed the button; his «Fixa’t bé en els meus…» goes to the 14 hints that began with «Mira’m bé» in five approved pairs, and «un angle de 90°» to the model answer of `secants-perpendiculars`; the tests become a gate for the ZIPs; a list to
  choose the next pairs.
- Typeset or corrected without touching his words: ’, 180° for «180º», 100 %, «entre si» for «entre sí», «la mida no canvia» for «el tamany no canvia», a final «..». Two joints mended: in `convex-concau` his sentence starts with «per exemple», so the next one lost its own «Per exemple»; in `iguals-semblants` he left
  only «Una curiositat:» and moved the fact to the explanation, so both are now one text and the button «Saps per què?» is gone there (with its drawing `totsQuadrats`).
- `iguals-semblants.mira.repte.fet` has 41 words after his edit (`SEUS` in the test of 40 words).
- The two removed pairs took with them their data, their drawings (about 20), their tests and their sentences (1,818 left in `tests/frases-noves.js`, 889 in `tests/frases.js`). The rules of the reader that came with them stay: they are general.

Round 15 (2026-12-27, from 21:51 as he asked): the last four pairs. He had answered «si» to four points of «Parelles que queden», without comments. None of the four is in the public repository until he reviews it (E1), so no ZIP that night.

- Three drawing files: `figures-angles.js`, `figures-rodons.js`, `figures-capacitat.js`; suite «3 quater» measures them. `E.rodo` gives the exact silhouette of any solid of revolution (the union of the ellipses of all its circles), so a chess pawn, a spinning cube or half a sphere need only their profile.
- What changed from the list he had approved, and why (told in the reply): the cup with thicker and thicker walls is a closed box, because the «volume» of an open cup is ambiguous; on the ramp, the cone turns around its vertex instead of going straight down; the pyramid is amber, not red, because red and pink are too alike. The title «Poliedre i cos de revolució» stays: these are the names of his
  textbook, although the assistant had said it would look for another.
- Texts written with the sixth revision of the account skill `estil-textos-mates` (he saved it that day) and with the wording of his 2n 5.6 to 5.10. The last reading found claims that were not exact, listed in `docs/REVISIO.md` (the exterior angle, the box that was not said to be a cube, a number that was called a magnitude).
- Reader. Six batches of unseen sentences (about 980, half of them false, in the voice of a student). Bad replies at the first try of each batch: 10 of 223, 9 of 188, 10 of 130, 5 of 108 and 5 of 100, after a first one that was used to write the vocabulary; most of them were denials of something true. All fixed and kept: 2,565 sentences in `tests/frases-noves.js`, 1,129 with a verdict in
  `tests/frases.js`. The new rules are in SPEC §4. Of the 2,707 earlier sentences of the nineteen pairs, two changed their reply, both for the better (`convex-concau`: «Els angles del convex no superen els 180°» and «Si tots els angles fan menys de 180, el polígon és convex»).

Round 16 (2027-01-01): «Totes les frases estan bé. Ja pots preparar tots els ZIPs pendents». The database of the review page confirmed it: no new edit, comment or answer since 2026-12-27. The four pairs go out exactly as he read them. One ZIP is enough, because each ZIP carries the whole project and the earlier ones were already applied.

Preview of the whole site as an artifact: https://claude.ai/artifact/JZ9jkowXbENZPCn8vrM8KS (slug `8e288ad5-e975-48cd-a504-09b504c3e8b9`)
(rebuild and republish after changes).

## Implementation notes

- What was taken from the book is only how a page is organised: heavy/light title, one line about what both share, one scene and
  ground colour per pair, traits on the drawing with dotted leaders, two short cards, «Tots dos», a boxed curious question.
- `figures.js`: every drawing is a pure function returning an SVG string. `reptes`: `paret` (constant side, slider = angle),
  `banderes` (flag copies every 9°, solid at 360°), `camp` (index into `CAMPS`, all 12 m²).
- `Figures.telo()`: curtain in two halves. The final state is CSS only: `.obert` scales both to 17 % of their width, `.mig` keeps the right one at 44 %,
  `.no` lifts both to 27 % of their height. `.obrint`, added only on the tap, animates it. `Figures.llum()` draws the rays, only for `.si`.
- `Resposta.conversa` output was read in full for the 243 test sentences of lot 1 and the 330 of lot 2. Whole dialogues are tested against strings built from
  the data, so the owner can reword any text without breaking the tests.
- Navigation: real `<a href="?parella=…">` links; plain clicks use `history.pushState`, and if it throws the screen still changes.
- Reader, first pass on unseen sentences (written by the agent, never by students). Lot 1: 44/45, then 50/60 and 33/45 on sentences written to break it. Lot 2:
  312 sentences, half of them false on purpose, gave 51 bad replies, 33 of them a «Sí» or a «Vas bé» to something false; that led to the rules of SPEC §4.
  Afterwards, first pass on new batches: 208/216, 138/144, 113/120. All fixed and kept in `tests/frases-noves.js`. **No real student sentence has been
  tested**, in any lot.
- Never tried on an iPhone or in Safari: only Chromium at 320, 360, 390, 720, 1100 and 1280 px, light and dark.

## Deployment

Repository `step-quiz/parelles` (branch `main`), created by the owner on 2026-12-25; checked that day against this project: identical. The workflows cannot come
in a ZIP (`unzip-upload.yml` ignores `.github/`), so he pasted them on the GitHub website, copied verbatim from `step-quiz/peces`:

- `unzip-upload.yml`: a ZIP dropped in `_uploads/` is extracted at the root, committed, and then `tests.yml` is started. On 2026-12-27 he accepted a version with a gate, adapted from `operacions`: it runs the whole suite before the commit, refuses a ZIP older than the last one (`docs/lliurament.txt`) or a broken one, obeys
  `ESBORRA.txt` and puts the name of the ZIP in the commit message; «igualment» in the name of the ZIP skips the gate. He uploaded it the same day at 17:39, Paris (commit `74b07e1`), identical to the one handed over. It has never run on GitHub: its first run will be the next ZIP, so look at that run.
- `tests.yml`: `node tests/run-all.js` on every push.

`comuns.yml` is not needed: the only files shared with `step-quiz-commons` are `LICENSE` and `LLICENCIA.md` (identical today). If the site ever takes a
shared module, add the workflow here and an entry in `step-quiz-commons/comuns.json`.

**Partial deliveries.** This project also holds pairs he has not reviewed, and the repository is public, so never zip the folder as it is. Use
`eines/fes-zip.py <out.zip> <approved pair ids…>` (kept with the snapshot, see below): it leaves out the data file, the `<script>` and the «built» of every other
pair, writes the date in `docs/lliurament.txt` and runs the whole suite on the result (the path of that staged copy is its last line of output). The tests work with any set of pairs. The ZIP carries the whole project, not only what differs from `main`. Before sending it, extract it over a fresh
clone and check that the tree is the staged copy plus `.github/` and `_uploads/`. `eines/z1.js` checks the clone in a browser (`VIVES=<approved ids>`; the rest must say «Aviat»). Send the numbered steps with every delivery.

Uploaded by him so far: `PARELLES-setze-parelles.zip` (2026-12-26 at 22:53 UTC, commit `12fce4a`, correct), and on 2026-12-27 at 09:08 UTC, by mistake, the old `PARELLES-vuit-parelles.zip` (commit `e5dbdb4`), which left eight pairs online. `PARELLES-27-desembre.zip`, the nineteen, the same day at 17:26, Paris (commits `0353ab0` and `f2d3cb5`): repository = ZIP, the whole suite green on a fresh clone, and the site serves it. Always `git fetch` before claiming anything about the site. On 2026-12-25 he uploaded `parelles-lector.zip`, the corrected reader (before it, figures could say «Sí» or «És veritat» to
a false sentence such as «Cap rombe és un quadrat»). Checked the next day file by file: repository = ZIP, workflows green, site serving it.

Cloudflare Pages: connected to the repository, no framework, no build command, no output directory, custom domain `parelles.step-quiz.net`. It publishes
every commit of `main`.

`PARELLES-1-gener.zip` (handed to him on 2027-01-01, whole project, 23 pairs, nothing left out): adds the four pairs of round 15 with their drawings, the new rules of the reader, tests and documents. It is the first one that goes through the gate; it was rehearsed here against a clone of `main` at `74b07e1`. Check whether `main` already has it before saying so.

## Snapshot

The repository wins for what is online. The artifact «Proposta de Parelles» keeps a full copy of the project, **including the pairs he has not reviewed yet**, under `copia/`
(`read_file`; names without a known extension carry an extra `.txt`, a leading dot becomes `punt-`), plus the agent's own checks in
`copia/eines/` (Playwright walkthroughs; `llegeix.js` prints what the figures answer to every test sentence; `quinze-dibuixos.js` and `quinze-dades.json` are the drawings and the texts of «Parelles que queden», to start each pair he chooses; `unzip-upload.yml` is the workflow with the gate, and
`simula-workflow.py` runs it against a local repository with good, old and broken ZIPs; for the reader, `nv.js` and `nv1.js` print what the figures answer to a file of unseen sentences, `segona.js` the replies of the second attempt, and `compara-lector.js` whether two versions of the project answer the same).

## Pending

- Owner: upload `PARELLES-1-gener.zip` to `_uploads/`.
- Assistant: when he says it is there, `git fetch`, compare the tree with the ZIP, and look at the first run of the workflow with the gate.

## Lot 3, as it was built

1. quadrat-rectangle, equilater-isosceles, radi-diametre, diametre-corda (approved 2026-12-26, online)
2. convex-concau, secants-perpendiculars, iguals-semblants (approved 2026-12-27, online)
3. poliedre-revolucio, volum-capacitat, central-inscrit, piramide-con (approved 2027-01-01, in `PARELLES-1-gener.zip`)

Removed after seeing them built: rombe-romboide, recta-segment, complementaris-suplementaris. Never built, not chosen: the eleven of the decisions above. The catalogue is complete: do not propose new pairs unless he asks.
