# STATE — parelles

Agent memory. English. Update on every change. Spec: [`SPEC.md`](SPEC.md); where they disagree, this file wins.

## Lots

| Lot | Content | State |
|---|---|---|
| 1 | Skeleton + `quadrat-rombe`, `con-cilindre`, `area-perimetre` | all texts approved by the owner; **online since 2026-12-25** at https://parelles.step-quiz.net |
| 2 | The other nine pairs of `data/cataleg.js` | built and tested 2026-12-25. `circumferencia-ellipse` and `aresta-costat` approved 2026-12-26 and online; `altura-costat`, `hexagon-regular-irregular` and `prisma-piramide`, the same day, and online too. The last four (`longitud-circumferencia-area-cercle`, `circumferencia-cercle`, `cub-ortoedre`, `area-volum`) approved that evening and online since 19:38 UTC (commit `e6e5a03`): **lot 2 is finished**. Nothing says «Aviat» any more |
| 3 | The remaining 24 pairs of the approved catalogue, in five groups (list below) | group 1 (`quadrat-rectangle`, `equilater-isosceles`, `radi-diametre`, `diametre-corda`) approved 2026-12-26, in `PARELLES-setze-parelles.zip`. A fifth pair, `rombe-romboide`, was built and he removed it |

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

- `unzip-upload.yml`: a ZIP dropped in `_uploads/` is extracted at the root, committed, and then `tests.yml` is started.
- `tests.yml`: `node tests/run-all.js` on every push.

`comuns.yml` is not needed: the only files shared with `step-quiz-commons` are `LICENSE` and `LLICENCIA.md` (identical today). If the site ever takes a
shared module, add the workflow here and an entry in `step-quiz-commons/comuns.json`.

**Partial deliveries.** This project also holds pairs he has not reviewed, and the repository is public, so never zip the folder as it is. Use
`eines/fes-zip.py <out.zip> <approved pair ids…>` (kept with the snapshot, see below): it leaves out the data file, the `<script>` and the «built» of every other
pair, and runs the whole suite on the result (the path of that staged copy is its last line of output). The tests work with any set of pairs. Then copy the staged
folder over a fresh clone and run `scripts/fes_zip.py` of the owner's account skill `web-step-quiz` there: the ZIP carries only what differs from `main`, and the
script prints the numbered steps he wants with every delivery. `eines/z1.js` checks the clone in a browser (`VIVES=<approved ids>`; the rest must say «Aviat»).

Not uploaded yet: `PARELLES-setze-parelles.zip` (round 12). Uploaded by him so far: all twelve pairs of lots 1 and 2 (last ZIP, 2026-12-26 at 19:38 UTC, commit `e6e5a03`: repository = project at that moment). On 2026-12-25 he uploaded `parelles-lector.zip`, the corrected reader (before it, figures could say «Sí» or «És veritat» to
a false sentence such as «Cap rombe és un quadrat»). Checked the next day file by file: repository = ZIP, workflows green, site serving it.

Cloudflare Pages: connected to the repository, no framework, no build command, no output directory, custom domain `parelles.step-quiz.net`. It publishes
every commit of `main`.

## Snapshot

The repository wins for what is online. The artifact «Proposta de Parelles» keeps a full copy of the project, **including the pairs he has not reviewed yet**, under `copia/`
(`read_file`; names without a known extension carry an extra `.txt`, a leading dot becomes `punt-`), plus the agent's own checks in
`copia/eines/` (Playwright walkthroughs; `llegeix.js` prints what the figures answer to every test sentence).

## Pending

- Owner: upload `PARELLES-setze-parelles.zip`.
- Assistant: build group 2 (he said yes in the dialog of round 12).

## Order of lot 3 (the assistant's plan, 2026-12-26; he may change it)

1. quadrat-rectangle, equilater-isosceles, radi-diametre, diametre-corda (approved 2026-12-26)
2. convex-concau, recta-segment, secants-perpendiculars, complementaris-suplementaris, iguals-semblants
3. poliedre-revolucio, piramide-con, cercle-esfera, piramide-tetraedre, cara-base
4. volum-capacitat, metre-metre-quadrat, magnitud-unitat, massa-pes, area-lateral-total
5. mediatriu-bisectriu, gir-simetria, central-inscrit, altura-generatriu, rao-longituds-arees

## Catalogue for lot 3 (approved with C1; ids are stable)

Plana: quadrat-rectangle, equilater-isosceles, convex-concau, radi-diametre, diametre-corda, recta-segment,
secants-perpendiculars, complementaris-suplementaris, central-inscrit, iguals-semblants, mediatriu-bisectriu, gir-simetria.
Espai: poliedre-revolucio, piramide-con, cercle-esfera, altura-generatriu, piramide-tetraedre, cara-base.
Mesura: volum-capacitat, metre-metre-quadrat, magnitud-unitat, area-lateral-total, rao-longituds-arees, massa-pes.
