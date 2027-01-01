# Parelles — specification

Agent-facing. English. Decisions taken later are in [`STATE.md`](STATE.md), which overrides this file.
Where this file and `CLAUDE.md` disagree, `CLAUDE.md` wins.

## 1. Goal

Static site for ESO students (12–16) about **pairs of confusable concepts** in plane geometry, solid geometry and
measurement. Each pair is seen (Mira), guessed (Endevina) and told in one's own words (Explica).

### Purpose, in the owner's words (2026-12-25)

> Les matemàtiques sovint es viuen amb por/recança/desconfiança/inseguretat, al meu país. Cal revertir aquesta tendència, però sense
> infantilitzar i sense perdre "el rigor que forma part de la bellesa de les matemàtiques"

> Jo prioritzo les matemàtiques rigoroses, però també sóc conscient que hem d'arribar a crear curiositat en nens i nenes que tenen 12, 13,
> 14 i 15 anys

Order of priorities for any text, drawing or interaction: **(1) it is exactly true; (2) it makes a 12–15-year-old want to know why;
(3) it treats them as intelligent**: no confetti, mascots, baby talk or forced enthusiasm (a confetti effect was built and removed for this).

### It must never remind a student of an exam

- No score, counter («1 de 6»), grade, ticks and crosses, green/red states, «Correcte», «Comprova», «resposta bona».
- No «choose the sentence that explains it well», nothing asked before looking, no numbered questions, no list of questions.
- The mathematics is explained as a curiosity by the figures themselves, not as a correction by a teacher.
- **Not an exam does not mean hiding whether the guess was right.** The student must know at once whether it was right, partly right or
  wrong (owner, point B6). It is told by the story (word, curtain, light, who peeks out), never by a mark.
- A mistake is never punished: no dark stage, no red, no scolding. The figure that was chosen says «Jo no!», with humour.
- **No «Fet!»** nor congratulations. The owner removed it from the three challenges, even when the student reaches the goal: the text starts straight
  with the fact, and its colour is enough to show that it is done. Suite 6 checks it.

Suite 6 of `tests/parelles.test.js` enforces the vocabulary part.

## 2. Hard constraints

- HTML + CSS + classic scripts, no build, must work under `file://`. No network, no ES modules, no `fetch`, no Workers.
- CSP `style-src 'self'`: no `style` attributes (SVG uses classes); widths set through CSSOM only if ever needed.
- CSP `frame-ancestors 'self' https://step-quiz.net` (`_headers`): the teachers' tour (`tour.html` of `operacions`) shows this site in a frame.
- No `Math.random`. Riddles come in a fixed order.
- Student data never leaves the browser. `localStorage` always in `try/catch`; the site works without it.
- Student-facing texts ≤ 40 words, typographic apostrophe `’`, `«…»`, decimal comma.
- Text contrast ≥ 4.5:1 in both themes (`tests/contrast.test.js`). Colour never carries meaning alone.
- Nothing moves by itself. The curtain opens once, when the student taps (0.5 s; instantly under `prefers-reduced-motion`), and does
  not replay when the screen is restored. Reaching the goal of a challenge must not shift the layout (`.reserva` keeps the height).
- Whoever speaks behind the curtain is not in the DOM until the curtain opens.
- Controls ≥ 44 px high; everything fits at 320 px without horizontal scroll.

## 3. Data model (`data/parelles/<id>.js`, pushed to `window.PARELLES`)

One table of traits feeds the three modes. `val: [A, B]` with `S` (always), `V` (sometimes), `N` (never).

```js
{ id, bloc: 'plana'|'espai'|'mesura', cursos: ['2ESO'], inclusio: true,   // inclusio only if every A is a B
  femeni: true,                                                          // only if both nouns are feminine: «Totes dues», «l’altra» (Textos.tots)
  titol: ['rectes perpendiculars', 'secants'],                           // only if the title is not «A.nom i B.nom»: a pair about a relation has a plural title (Comu.titol)
  A: { nom, el, del, El, to: 'h-blau', gran, mini, formes },             // to: hue class; gran/mini: names in figures.js;
  B: { … },                                                              // formes: accent-free word forms for the reader
  llibre: { text, url },                                                 // link to the author's textbook activity
  trets: [{ id, val, diu, nosaltres?, nega?, no?, pista, pregunta?, contra?, nom?, matis?, revers?, dins?, feble?, nomesSi?, possible? }],
  mira: { lema /* '' = no line under the title */, cartes: [{ text, trets }, { text, trets }],
          comuns: [{ text, tret, perque?: { r, dibuix } }],               // perque: «Saps per què? Si vols, t’ho explico…» opens r and its drawing
          repte: { dibuix, titol, text, control, min, max, pas, inici, bo: [values], fet, trams?: [{ fins, diu }], diu },  // see «Challenges» below
          solapes: [{ p, r, dibuix?, abans? }],                          // abans: the drawing shows while closed
          relacio: { dibuix, punts: [{ frase, detall? }] } },            // frase: big statement; detall: its explanation, below
  endevina: { endevinalles: [ { diu, tret, per, gran?, nega? }           // speaker computed: who satisfies the trait always (nega: true → who never does);
                                                                         // gran: another drawing of it
                            | { diu, altre: { nom, gran, to }, val?, per } // somebody else speaks: «un cub», «la capacitat»; val: what A and
                                                                         // B do about it ('N' never, 'V' sometimes; default ['N','N'])
                            | { diu, smm: true, ok: 0|1|2, dibuix, per } ],  // «Sempre, de vegades o mai?»
              final?: { p, r, dibuix } },                                // last act: a curiosity about both things, nothing to guess. Optional
  explica: { model, vague, relacio?: { qui, diu } },
  lector: { mots, expressions, noms, adjs, sols, temes, compara, tapa, anula, ortografia, escriptura, conceptes, negaTot?,
            iguals?, verbs?, alies?, costats?, duesMides?,                // see §4, «Rules added with lot 3»
            confusions: [{ si(reading, text), qui, diu, ver? }], millor?: [{ si: [words], qui, diu }] } }
```

Trait fields. The figure that has the trait says them, so everything is **first person singular, lower case, no full stop**:

| Field | Meaning | Example |
|---|---|---|
| `diu` | the trait | «tinc una sola base» |
| `nosaltres` | irregular plural (regular ones: `PLURAL` in `resposta.js`) | «som cossos de revolució» |
| `nega` | true statement of the one that does not always satisfy it; `[forA, forB]` if neither does (`['V', 'N']`) | «puc no tenir els angles rectes» |
| `no` | fixed negative form | «no tinc cap vèrtex» |
| `pista` | hint after «Que …?» (sentence, capital and full stop) | «Compta’m les bases.» |
| `pregunta`, `contra` | the other figure asks for its half; `contra` = short echo, default «I jo?» | «Com són els meus angles?», «I els meus?» |
| `nom` | noun phrase for comparisons | «les bases» → «En les bases no som iguals.» |
| `matis` | nuance added after `nega` when `val` is `V` | «Però si els tinc rectes, també soc un quadrat.» |
| `revers` | id of the trait the other figure satisfies instead (or `[forA, forB]`) | `una` ↔ `dues` |
| `dins` | ids that already imply it: not repeated if one of them was said | `quatre` in `costats` |
| `feble` | reply when the student only gives a true but secondary fact | how it is computed |
| `possible` | the trait itself says «puc …», so «pot» in the student’s sentence is not read as «sometimes» | «puc quedar fora del triangle» |

**Challenges.** `Figures.repte(dibuix, value, …)` draws the scene and `Figures.dades(dibuix, value)` returns every number that a text may show: `{a}`, `{b}`,
`{c}`, `{P}`, `{L}`, `{A}`, `{V}`, `{capes}`, plus `valor`, the text beside the slider. A number that is not exact already carries «uns» («uns 9,8 cm»). Text for a
value: `fet` if it is in `bo`; else the first `trams` entry with value ≤ `fins`; else `diu`. `mira.js` reserves the height of the longest of them.
Never compute a number inside a data file: the tests compare `dades` with the drawing.

**Pairs about a relation** (lot 3, group 2): perpendicular or secant *to a line*, equal or similar *to a figure*. The one that speaks is a single coloured object, and what it is compared with is always grey (`h-gris`, never a hue of the pair) and is called
«l’altra recta», «l’original». So the first person singular still works, and nothing else in the engine changes.

Speakers in Endevina: 0 A · 1 B · 2 both · 3 somebody else. Never write the answer by hand when a trait can give it. Every pair needs
at least one riddle for «tots dos» and one for «algú altre»; a riddle must not contain the name of its speaker.

## 4. Sentence reader (`js/motor/lector.js`, pure) and replies (`js/motor/resposta.js`, pure)

`Lector.llegeix(text, pair)` → `{ ver: 'be'|'mig'|'fals'|'vague', dites, errors, confusio, falta, comu, feble, tema, relacio, faltes, senseVerb, lectura }`.

Pipeline: tokens → lemmas (synonyms, multiword expressions, Damerau–Levenshtein typos) → clauses and their subject →
assertions (who, concept, sign, modality; ellipsis «i el rombe no», «també», contrast words, comparisons «es diferencien en …») →
each assertion checked against the trait table → verdict. `lector.conceptes` maps `noun:adjective`, `noun:number` or a bare lemma to
`[trait, sign]`. `lector.confusions` are typical misconceptions detected on the raw reading, each with its own reply.

**A figure never agrees with something false** («Sí», «És veritat», «Vas bé»), and never denies something true. When the reader does not understand, it stays
neutral: the pair's `vague`, or the question about the topic without «Vas bé». Over 2,500 sentences in `tests/frases-noves.js` check exactly this, for all
the pairs. When in doubt between judging and not judging, do not judge.

Rules added with lot 2 (they also serve lot 1), covered by both files of sentences:

- A concept may mean something else depending on who it is said of: `rectangles: ['rectangles', 1, { B: ['quadrats', -1] }]` (third element, by subject).
- The complement of a comparison is not a subject: in «el costat és més llarg que l’altura» only «costat» is, and the sentence counts as a contrast.
- With `inclusio`, «B és un A + adjective» describes B («l’el·lipse és una circumferència aixafada»), except after «si», where the condition is about A.
- `negaTot: true`: a negation covers its whole clause even if the noun comes first («un poliedre no té costats»).
- In «X és (com) un Y …» what follows describes X, in every pair («el con és com un cilindre acabat en punta»); after «com», Y is not a subject. «Tant X com Y» is both.
- «no pot», «no … mai» and «cap X» are universal: `mai` in the assertion. Against a `V` trait they are false («Que no tinc mai els quatre angles rectes?»).
  «Pot no tenir» still means «sometimes», and «es pot + infinitive» says nothing about frequency.
- «Un rombe no és mai un quadrat», «el quadrat no és un rombe»: `relacioFalsa`; the reply is `explica.relacio` without its «És veritat, ».
- Conditions describe the consequence: «un rombe amb un angle recte és un quadrat», «si el con tingués dues bases, seria un cilindre».
- A negated conjunction («té les sis cares iguals i l’ortoedre no») is true if one of its parts fails. «Ni … ni …» denies each part.
- A count that is not in `conceptes` («vuit cares») is false if it is larger than the known one or closes the clause; «quatre arestes de cada mida» is not
  judged. «Dos angles iguals» says that not all of them are.
- `conceptes` may map to `null`, or to `null` for one subject: understood, but not judged. In `expressions`, a final `$` means «end of clause».
- Dimensions count as one idea even across commas: `igualmida` («igual d’alt, ample i llarg») and `mesdunamida` («més alt que ample»).
- «**Un** té… i **l’altre**…» (also after «el con i el cilindre es diferencien perquè…»): `pronom()` reads «un/una» + verb as one of the two, without saying which, and
  each assertion carries `rol: 'un'|'altre'`. The reply is the question about the topic; «Vas bé» only if some assignment of the two roles makes every part true.
  Suite 7 of `tests/lector.test.js` builds such sentences from every trait of every pair: nobody may deny them.
- An expression may give several lemmas: `['cercle te area', '@B dins']` says who and what. «O les dues coses», after «diferents», denies nothing.
- Coordinated nouns share the adjective («els costats i els angles iguals»). `π` is read as «pi»; `el.lipse` and `el-lipse`, as «el·lipse».

Rules added with lot 3 (2026-12-26). They serve every pair; the options are per pair:

- The third element of a concept may use the keys `'A+'`, `'B+'`, `'AB+'`: only when the thing is *affirmed*. «El radi no passa pel centre» is a good explanation, but «el radi passa pel centre»
  cannot be denied (it starts there): `passa: ['dues', 1, { 'A+': ['toca', 1] }]`.
- The lemma `@COM` in an expression marks a comparison: «el doble del radi» already speaks of both.
- «Sempre» + a negative concept is universal («sempre té els costats diferents» is false against a `V`). In «B pot ser A si té …» the «pot» belongs to the relation, not to the condition.
- «**Només** té un eix», «un sol eix»: true or false according to the largest count the figure always has (`nTeMes()`), but only where the plain count would have been accepted.
- A claim with no subject («els angles sumen 200 graus») that is false of both figures is false. It used to get a «Vas bé».
- «**Alguns** costats iguals» never speaks of all of them (`quants: 'alguns'`): neutral, unless the pair has an expression for it.
- `iguals: { doscostats: 'costat' }`: set phrases that also set the noun. After one of them, «i **l’altre** pot ser més llarg» is the remaining side, not the other figure.
- `costats: 4, duesMides: 'mesdunamida'`: «dos costats de 6 cm i dos de 4 cm», «quatre costats de 4 cm» are read whole (`costatsAmbMida()`), but only if they add up to `costats`. Otherwise a number after «de» is
  a measure, never a count.
- `adjs.saltre: 'angle'` + `'angle:saltre': ['suma', -1]`: any sum of angles that is not in the data.
- `alies: { rodona: 'cercle' }`: one word replaced before looking for expressions. `verbs`: lemmas that count as a verb («el diàmetre, de vora a vora passant pel centre»). «=» is read as «és».
- «s’anomena», «es diu», «es converteix en» work like «és»: «si la corda passa pel centre es diu diàmetre».
- «**Perquè**» stops a negation («no són iguals perquè tenen una altra mida»), and «i **poden**…» does not reach back over the «i» («es tallen en un punt i poden formar angles diferents»).
- «Cap a» is a direction, never a negation («va cap als dos costats»). «**Quan** …» at the start of the sentence is read as «si». «L’un al costat de l’altre», «l’un amb l’altre» speak of nobody in particular.
- «Si són iguals, també són semblants» is the inclusion (`A-es-B`); «si són secants, són perpendiculars», with no condition, is false (`B-es-A`). «Una secant **pot no ser** perpendicular» is `B-no-es-A`.
- In a pair about a relation, the word of the pair may also be an adjective («iguals»): expressions give it back its meaning (`['angles iguals', 'angle igual']`), and what is left is the figure.
- A trait that both satisfy and both deny («cap de les dues és paral·lela») is answered with «És veritat, no…», not with «Sí, totes dues no…».
- A condition without a subject describes the consequence: «**si** té totes les cares planes, **és** un poliedre» is about the polyhedron; «si té una superfície corba, **no és** un poliedre» says that a polyhedron has none (only without `inclusio`; also after «surt», «obtens»).
- «X **s’assembla a** Y, però…» goes on speaking of X. «… i **el que** surt de la vora és l’inscrit»: the subject comes at the end, so the search for it is longer after «i el que».
- «linscrit», «lesfera», «laltre»: an article written without its apostrophe is split, if the rest is a word of the pair.
- When a figure has examples (`poliedre-revolucio`), their names are `formes` of the figure: «l’esfera no té vèrtexs» is about the solid of revolution. A list of them («un cub, un prisma o una piràmide») is a single expression, with its commas.
- `expressions` and `confusions` may be built by functions at the top of the data file (`grans()`, `poligons()`, `exemples()`, `opera()`, `gruix()`…): use one when a pattern has more than about ten forms. A confusion with `ver: 'mig'` is something true that deserves its own reply.
- An unknown word is «corrected» to the nearest known one: «graus» → «grans», «recte» → «recta». Where that is wrong, give the pair an expression with an empty lemma: `['graus', '']`.

`Resposta.conversa(pair, reading, attempt, Textos)` → `[{ qui: 'A'|'B'|'AB', diu }]`, the lines the figures say, in the order in which
they appear in the sentence. Rules:

- A figure repeats, in the first person, what was rightly said about it: «Sí, tinc un vèrtex i una sola base.»
- If something said about it is false: first time, it is surprised and gives a hint, without the answer («Que tinc dues bases
  iguals? Compta’m les bases.»); second time, it states the facts («No tinc dues bases. Tinc una sola base.»).
- If only one figure was described, the other asks for its half («I jo? Quantes bases tinc?»).
- If the sentence is good, both have spoken and they close together («Ara ja no ens confondràs.»).
- With inclusive definitions a `V` trait is never denied: «puc no tenir», «no sempre som iguals», «podem ser diferents».
- Nobody speaks twice in a row; a line is at most 40 words. At most one `matis` per figure.
- «I a mi em calculen amb 2πr» but «I jo em multiplico per 2»: `aMi()` in `resposta.js` tells what others do to the figure from what it does itself. In the plural, «Sí, **a** tots dos ens mesuren…».
- Two negatives agree with «I jo tampoc.», «Jo tampoc!», not with «també».

**The solution is not given away** (owner, point B7): only after three different sentences that do not explain it (`COPS` in
`js/ui/explica.js`; resending the same sentence does not count) the button «Veure la solució dels llibres de text» appears. It shows
`explica.model` under «Els llibres de text ho diuen així:», and the student decides: «Volia dir això» (done) or «La canvio». Once the
sentence is good, no solution is offered. Nothing is graded. Test sentences live in `tests/frases.js`; a sentence the reader
gets wrong is added there first, then fixed.

## 5. Screens

- **List**: one poster per catalogue entry, ground colour = block; pairs without a data file show «Aviat». The size of the title comes from the width of the *poster* (`cqi`), not of the
  screen: 7.65 em leaves room for its longest word («Circumferència», 7.08 em). With a word longer than 7.65 em, change that number in `.cartell-nom`.
- **Mira**: duo (two big figures, one card each) · «Tots dos», where a curiosity may carry an explanation that only opens on demand (`perque`: «Saps per què? Si vols, t’ho
  explico…», his words; it is a flap whose key in `st.mira.obertes` is `c0`, `c1`…) · challenge with one slider · two flaps · relation (big statements, each with
  an optional explanation in body text). When a text says «aquest altre camp», the drawing must show it (`fet` argument of `Figures.repte`).
  `?projector=1` enlarges it and hides navigation. Opening a pair always lands here, straight on the poster.
  A name with a word of 12 letters or more («Circumferència», «Perpendicular») gets smaller type in its card (`.llarg`) and 2 × 2 buttons with the icon beside the word in
  Endevina (`.llargues`): both classes come from `Comu.llarg`.
- **Endevina**: speech bubble whose tail points at the stage · curtain · four characters to tap (or three words). After tapping, the explanation
  replaces the characters and the curtain opens in one of three clearly different ways (`Taula.resultat`):

  | | Bubble | Curtain and light | In front of the curtain |
  |---|---|---|---|
  | `si` | «Sí, soc el con!» | wide open, rays of light | nobody |
  | `mig` | «Gairebé: som tots dos!», «Gairebé: soc només el con!» | right half stays half closed, soft light | the missing one: «I jo també!»; or the extra one: «Jo no!» / «Jo només de vegades!» |
  | `no` | «No, soc el con!» | rises, plain background | the chosen one: «Jo no!», «Jo només de vegades!» (it holds sometimes), «Nosaltres no!» |

  `mig` = named one of two, or both when it was only one. «Sempre, de vegades o mai?» has only `si` and `no`. Button: «Una altra», then
  «I l’última», then «I una curiositat»: this is the only progress cue. Last act: question, «Obre el teló», drawing and answer. A pair without `final`
  (`aresta-costat`, the owner deleted it) ends with the fifth riddle: its panel carries «Ara, explica-ho tu» and «Torna a jugar», and the mode is marked as
  done when that curtain opens.
- **Explica**: chat. Both figures open («Sempre ens confonen. Com ens distingeixes?»), the student's field is indented, «Digues-ho», replies with the
  speaker's icon. Spelling notes are one grey line («S’escriu: vèrtex.»).

## 6. Look

Flat colours, light from the top left (`f1` light, `f0` middle, `f3` shaded plane), no outlines, flat cast shadow. Ground =
block colour. Figure hues = those of `operacions/js/vocabulari` (same figure, same colour in both sites); when both members
of a pair share a hue there, the second one changes. When the figure is a segment (`seg`: radius, diameter, chord) its circle is white (`blanc`), because the colour belongs to the segment. `h-gris` is for a figure that is neither of the two (the frustum between prism and pyramid).
Controls are neutral ink so that colour belongs to the figures. The curtain (`--telo*`) is the only decorative element and the only one with its own
colour. Type: Figtree variable (self-hosted, OFL): first member in weight 900, second in 300. Never copy drawings or texts from books.

**What a text says about a drawing must be true in the drawing.** Solids are computed in three dimensions and projected (`E.camera`, `E.convex` in
`figures.js`), and suites «3 bis», «3 ter» and «3 quater» of `tests/parelles.test.js` measure the SVG: lengths, angles, areas, counts. A new drawing with numbers needs a check there. Class names are
shared with `css/parelles.css`: `.barra` is also the top bar, and its `width` would resize an SVG `<rect>`.

Drawings of the first three pairs live in `figures.js`, together with the drawing kit; those of lot 2, in `figures-plana.js`, `figures-espai.js` and `figures-mesura.js`; those of lot 3,
in `figures-poligons.js` (quadrilaterals, triangles), `figures-segments.js` (radius, diameter, chord), `figures-formes.js` (convex and concave, equal and similar), `figures-rectes.js` (lines and angles), `figures-angles.js` (angles of a circumference), `figures-rodons.js` (solids of revolution: `E.rodo` gives the exact silhouette of any profile; polyhedra; the ramp) and `figures-capacitat.js` (boxes with walls). Each of these is a function that receives the kit (`E`) and adds to `E.GRAN`, `E.REPTE`, `E.DADES` and `E.DIBUIX`
through `Figures.afegeix`. A new file has to be listed in `index.html`, in the Node branch of `figures.js` and in `tools/textos.js`.

## 7. Voice: the owner's style

Learned from the reviews of the nineteen pairs (2026-12-25 to 27). In `quadrat-rombe` he edited 15 of 73 sentences (11 in Mira, 4 in Endevina) and confirmed the rules drawn from
them: «Has entès bé el meu estil». In `con-cilindre`, already rewritten with those rules, he edited 15 of 85 (12 in Mira, 3 in Endevina): 4 deleted,
11 reworded (10 → 14 words on average). In `area-perimetre`, rewritten with everything learned, he edited 8 of 88, all in Mira: none deleted, and longer
(9 → 17 words on average) because he added **explanations and examples**. In `circumferencia-ellipse`, the first pair of lot 2, he edited 10 of 84: 9 in Mira
and the model answer of Explica; none deleted, and longer again (13 → 17 words on average). In `aresta-costat` he edited 13 of 81: 6 in Mira, the model
answer, one riddle, and the four sentences of the last act, deleted (the others, 11 → 14 words). In the next three pairs,
written with everything learned, he edited 1 of 99 (`altura-costat`), 4 of 93 (`hexagon-regular-irregular`) and 2 of 89 (`prisma-piramide`): five edits cut something that was
superfluous, one opens a door («Saps per què?») and one marks an alternative. In the last four he edited 5 of 97 (`longitud-circumferencia-area-cercle`), 5 of 89
(`circumferencia-cercle`), 5 of 84 (`cub-ortoedre`) and 6 of 106 (`area-volum`): almost all of them change a word for a more exact one. In the first four of lot 3, 2 of 96
(`quadrat-rectangle`), 5 of 100 (`radi-diametre`), 7 of 98 (`equilater-isosceles`) and 1 of 99 (`diametre-corda`): more exact words again, and three cuts. In group 2, 3 of 103 (`secants-perpendiculars`), 6 of 124 (`convex-concau`)
and 7 of 95 (`iguals-semblants`, all in Mira): he makes things concrete («dos pentàgons», «una fotocòpia al 100 %») and finishes the comparisons. So:

- **Figures speak in the first person**, like characters: brief, curious, a bit surprised, never teacherly. Keep that tone.
- **Whenever the site explains something** (Mira, the explanation of each riddle), follow his rules. The assistant's drafts were too terse:
  he writes *fewer sentences, but more complete* ones (9 → 11 words on average).

| Rule | Draft | His version |
|---|---|---|
| Talk to the student and say where to look | «Hi ha rombes ben aixafats.» | «Fixa’t: hi ha rombes ben aixafats.» |
| | «Són rombes, i una diagonal és més llarga…» | «Són rombes però no quadrats, i ho pots veure perquè una diagonal és més llarga…» |
| Say how many and how often; leave no quantifier implicit | «si té els angles rectes» | «si té **tots** els angles rectes» |
| | «Les diagonals es tallen en angle recte.» | «Una curiositat: les seves **dues** diagonals **sempre** són perpendiculars.» |
| | «60° i 120°» | «60° i 120° i 60° i 120°» (the four angles) |
| Answer first, condition later, in two sentences | «Un rombe només és un quadrat quan té els angles rectes.» | «Un rombe no sempre és quadrat. Ho serà només si té els angles de 90°.» |
| Facts, not classifications or deductions | «és un quadrilàter amb els quatre costats iguals» | «té els quatre costats iguals» |
| | «i el quadrat també és un rombe» | «i en el quadrat també es compleix» |
| «Sometimes» is «no té per què» | «Els angles poden ser rectes o no.» | «Els angles no tenen per què ser de 90°.» |
| Do not repeat what the student has just seen or done | «Fet! Has redreçat la paret. … Fixa’t que els costats no han canviat gens.» | «Fet!» + one fact |
| Turn a dry answer into an explanation with a surprise | «No n’hi ha cap.» | «És un efecte 3D… Però són tot rombes!» |
| Ask complete questions, and name both things instead of «-los» or «-les» | «Llavors, què canvia?» · «Llavors, com podem diferenciar-les?» | «Com podem distingir una circumferència d’una el·lipse?» |
| Two lengths are not «iguals»: they measure the same, or have the same length. Give the student something to do | «Per tant, tots els diàmetres són iguals.» | «Per tant, **si dibuixes** un diàmetre, sempre **mesura el mateix** en aquella circumferència.» |
| Say whose | «Els diàmetres no tenen per què ser iguals.» | «Els diàmetres **d’una el·lipse** no tenen per què ser **de la mateixa longitud**.» |
| The answer to a question repeats the noun, not «en» or «la de» | «el contorn d’un ou només en té un» | «el contorn d’un ou només té UN **eix de simetria**» |
| General reason first; then the data, after a colon | «…, i ho pots veure perquè el diàmetre més llarg fa 10 cm i el més curt fa 8 cm.» | «…, i ho pots veure perquè **té diàmetres diferents:** el més llarg fa 10 cm i el més curt fa 8 cm.» |
| Comma before «però», and a verb on each side | «És una el·lipse però no una circumferència» | «És una el·lipse**, però no és** una circumferència» |
| After «En canvi», a long reason goes in a sentence of its own | «En canvi, …, perquè un extrem és més punxegut que l’altre.» | «En canvi, …. **El motiu és que** un extrem de l’ou és més «punxegut» que l’altre.» |
| When a challenge is solved, close with the number that was being compared | «… per tant, és una circumferència.» | «… per tant, és una circumferència. **Tots els diàmetres valen 10 cm.**» |
| «Sempre podem trobar», not «com a mínim» | «Una el·lipse té com a mínim dos eixos de simetria.» | «En una el·lipse **sempre podem trobar** DOS eixos de simetria.» |
| «També» marks an inclusion | «Tota circumferència és una el·lipse.» | «Tota circumferència **també** és una el·lipse.» |
| Say which world we are in: the everyday word, «o sigui», the mathematical one | «És el segment on es troben dues cares d’un poliedre.» | «… **Estem en 3D, o sigui, a l’espai.**» · «… **Estem en 2D, o sigui, al pla.**» |
| An example is a whole sentence with its verb. Two unrelated examples carry different numbers | «Per exemple, una aresta de 3 cm o un costat de 3 cm.» | «Per exemple, **podem dir que** una aresta **fa** 3 cm, i també afirmar que un costat **fa 4 cm**.» |
| Close the argument: both premises first, then the evidence | «No. Una aresta és un segment. En canvi, la vora de la base d’un cilindre és una circumferència.» | «No. Una aresta és un segment, **i un cilindre no té cap segment** on es trobin dues cares. En la base d’un cilindre tenim una circumferència.» («on es trobin dues cares» is the assistant's, see REVISIO) |
| Say where a number comes from | «Els 24 costats s’han ajuntat de dos en dos.» | «Els 24 costats **que hi havia al principi** s’han unit, de dos en dos.» |
| «Però» only for a real opposition. How something is done: a gerund | «Vaig d’un vèrtex a un altre, però travesso l’interior del cub.» | «Vaig d’un vèrtex a un altre **travessant** l’interior del cub.» |
| A definition in one go: no «X és de Y: és Z», and no «En canvi» between two definitions | «L’aresta és d’un poliedre: és el segment on es troben dues cares. En canvi, el costat és d’un polígon: és…» | «L’aresta, **en un poliedre, és** el segment on es troben dues cares. El costat d’un polígon **és qualsevol dels** segments que uneixen dos vèrtexs, seguint la vora.» |
| Cut what already follows from what has just been said | «Tots dos són poliedres i tenen un polígon a la base.» | «Tots dos són poliedres.» |
| | «El diàmetre va d’un punt de la circumferència a un altre passant pel centre i, per tant, fa el doble que el radi.» (model answer: two definitions) | «El diàmetre va d’un punt de la circumferència a un altre passant pel centre.» |
| | «Tinc vuit costats, vuit vèrtexs i vuit angles. En canvi, un hexàgon sempre té sis costats, sis vèrtexs i sis angles.» | «Tinc vuit costats **iguals** i vuit angles **iguals**. Un hexàgon sempre té sis costats.» (what defines it, and the one number that decides) |
| In an example that follows a general rule, give the result and leave the operation to the reader | «Per exemple, una piràmide pentagonal té 2 · 5 = 10 arestes.» | «Per exemple, una piràmide pentagonal té 10 arestes.» |
| The same when the reason is already in the sentence. An operation stays only if it *is* the reason, and then «és a dir» says what it means | «Com que els meus tres angles són iguals, cada angle fa 180° : 3 = 60°.» · «6 · 60° = 360°, una volta sencera» | «…, cadascun d’ells fa 60°.» · «6 · 60° = 360°, **és a dir,** una volta sencera» |
| Answer with the words of the question | «En canvi, amb 2, 2 i 5 no es pot tancar.» («Quants triangles…?») | «En canvi, amb 2, 2 i 5 no es pot **formar cap triangle**.» |
| The special case just described: «En aquest cas», and «també» if the thing is still what it was | «Llavors, el rectangle és un quadrat.» | «**En aquest cas**, el rectangle és **també** un quadrat.» |
| What we can draw is «tant(e)s com vulguem». «Infinits» is for what a figure *has* («té infinits eixos de simetria») | «podem dibuixar infinits radis i infinits diàmetres» | «podem dibuixar **tants radis com vulguem, i el mateix passa amb** els diàmetres» |
| Say which one | «en tens prou amb una sola mida» | «en tens prou amb **la mida d’un costat**» |
| The complete condition, in a hint too | «Pensa de quantes maneres em pots doblegar per la meitat.» | «Pensa de quantes maneres **diferents** em pots doblegar per la meitat, **de manera que els costats encaixin bé**.» |
| One example, and the exact reason | «En una moneda o en un plat no es veu el centre» | «En una moneda **no està marcat el seu centre**» |
| A surprising fact without its reason: ask whether they know why, and offer the explanation only to who wants it | «Una curiositat: els seus sis angles sempre sumen 720°.» | «Una curiositat: els seus sis angles sempre sumen 720°. **Saps per què? Si vols, t’ho explico…**» |
| An alternative: «o bé…, o bé…», each with its own verb | «l’hexàgon irregular té costats diferents o angles diferents» | «l’hexàgon irregular, **o bé té** costats diferents, **o bé té** angles diferents» |
| State a classical theorem as everybody does, without the technical aside | «les tres altures, o les seves prolongacions, sempre es tallen en un mateix punt» | «les tres altures sempre es tallen en un mateix punt» |
| The first example must not be the same kind of thing as its unit: a rectangle and a cuboid made of **small** squares and cubes, never a square of squares nor a cube of cubes | two drawings, 3 × 3 and 3 × 3 × 3 · «quants cubs d’1 cm³ hi caben» | «prefereixo que comparis rectangle i ortoedre» · «quants cubs **petits** d’1 cm³ hi caben» |
| Say who does it, and name the object instead of «aquí» | «si camina amb la corda ben tibant, dibuixa una circumferència» · «Fixa’t: aquí n’hi ha de 6 cm…» | «…, **la cabra** dibuixa una circumferència» · «**En aquest ortoedre** n’hi ha de 6 cm…» |
| Two bounds instead of an approximate value | «has caminat uns 63 m» | «has caminat **entre** 62 m **i** 63 m» |
| Finish the calculation in the unit of the answer | «Queda a uns 16 cm…, ≈ 0,16 m.» | «Queda a uns 16 cm…, ≈ 0,16 m **= 16 cm**.» |
| Next to a formula, the symbols of the units | «si el radi està en centímetres, el resultat està en centímetres quadrats» | «si el radi està en **cm**, el resultat està en **cm²**» |
| The word of geometry, not the everyday one | «vora» · «Quina forma té l’herba…?» · «llargada» · «una línia no té amplada» | «perímetre» · «Quina **figura** forma **tota** l’herba…?» · «longitud» · «una línia no té **gruix**» |
| Ask the reader to choose | «Què s’assembla més a una circumferència?» | «Quin d’aquests objectes escolliries per descriure una circumferència?» |
| No options when the reader can look for the answer | «Quantes formes diferents poden sortir? Una, sis o onze?» | «Quantes formes diferents poden sortir?» |
| The subject first; repeat the preposition | «No comptem com a diferents les formes que…» · «formada per la circumferència i tots els punts…» | «Les formes que… no compten com a diferents.» · «formada per la circumferència i **per TOTS** els punts…» |
| The last act is about the two things of the pair, and gives its reason | «Sumem les cares i els vèrtexs d’un cub, i en restem les arestes…» («sempre surt 2», with no why) | (nothing) |
| Call each thing by its mathematical name. A comparison may explain a gesture, never rename an object | «cada bandera» · «és pla i no té volum» | «la figura» · «és una figura plana» · «com si fos un tornavís» |
| State the concept, not a picture of it | «dins d’un con hi cap aigua!» | «el con és un cos geomètric que té volum» |
| Every clause has its own verb; contrast in two sentences with «En canvi,» | «Del triangle rectangle ha sortit un con i del rectangle, un cilindre.» | «Girant el triangle ha sortit un con. En canvi, girant el rectangle ha sortit un cilindre.» |
| Compare a magnitude with the same magnitude, and say how exact it is | «el con fa un terç del volum del cilindre» | «el **volum** del con és **exactament** una tercera part del **volum** del cilindre» |
| Finish every comparison | «la mateixa base i la mateixa altura» · «al voltant de la hipotenusa» · «és exactament el doble de llarg» | «… **que el cilindre**» · «… **en lloc d’un catet**» · «… **que quan forma 90°**» |
| Negate from the subject: «no … mai» | «Cap con no és un cilindre.» | «Un con no és mai un cilindre.» |
| A flap: the situation, the question, the options to bet on | «Quants cons d’aigua omplen el cilindre?» | «Tenim un cilindre ple d’aigua. Quants cons podrem omplir? Un, dos, tres, quatre o cinc?» |
| The title of a challenge says what to do and what to observe | «Fes girar les banderes» | «Fes girar el pal, com si fos un tornavís, i observa què ocorre amb les figures.» |
| Tell a thing from its measure, with the words we use for each: everyday adjectives first, then a number with its unit, then a whole sentence as an example | «L’àrea mesura una superfície.» | «L’àrea mesura una superfície. **Podem dir que** una superfície és «gran, enorme, petita, llisa, rugosa…», **però si volem posar-hi nombres i unitats, llavors hem de parlar de** l’àrea: «Aquesta taula té una àrea d’1,25 m²».» |
| Say what a concept is used for, with a verb | «Són magnituds de les figures planes.» | «Són magnituds que **usem quan mesurem** figures planes.» |
| Say what for | «Quants metres de tanca necessita?» | «Quants metres de tanca fan falta **per donar una volta sencera**?» |
| After a general fact, an example that the student can check. Do not give the result | «Dues figures amb la mateixa àrea poden tenir perímetres diferents.» | «**Fixa’t en això:** dues figures… **Per exemple, pensa en** dos rectangles que facin 3 cm × 4 cm, o bé 6 cm × 2 cm.» |
| The exact verb between a quantity and its magnitude | «12 m² és una àrea i 12 m és una longitud.» | «12 m² **correspon a** una àrea. **En canvi,** 12 m és una longitud.» |
| Point at what is on the screen | «el camp de 12 m × 1 m» | «**aquest altre camp**» |
| Tie the number to the limit that decides | «l’angle més gran fa 125°.» | «l’angle més gran fa 125°, **és a dir, menys de 180°**.» |
| A curiosity starts from a concrete case, not from the general law | «si dos polígons tenen el mateix nombre de costats, els seus angles sempre sumen el mateix» | «**per exemple, dos pentàgons diferents** sempre compleixen que els seus angles sumen la mateixa quantitat» |
| If the reason is short, the curiosity carries it, and it ends with what is impossible. Then there is no «Saps per què?» | «tots els quadrats són semblants entre ells, i totes les circumferències també» + the button | «tots els quadrats tenen quatre angles de 90° i quatre costats iguals. Per tant, tots ells són semblants entre si. **És impossible dibuixar dos quadrats que NO siguin semblants.**» |
| Say what a thing has turned into, with its name | «el sol ja no és rodó» | «el sol ja no és una circumferència: **s’ha transformat en una el·lipse**» |
| After the special case, what it is in real life | «…, i també continua sent semblant.» | «… **Seria com fer una fotocòpia exactament al 100 %: la mida no canvia.**» |
| Two relations, one comparison at a time | «Els quatre triangles són iguals, i cadascun d’ells és semblant al triangle gran, perquè els seus costats fan…» | «Els quatre triangles són iguals **entre si. En canvi, si comparem** un triangle petit amb el triangle original, **veiem que** són figures semblants, però no iguals.» |
| The condition that is enough, and no more | «només seran perpendiculars si formen angles de 90°» | «… si formen **un angle** de 90°» |
| A line goes on «en els dos sentits»: it has one direction | «Continuo sense fi en totes dues direccions» | «Soc una recta que m’allargo **en els dos sentits**» |
| «L’angle inferior mesura», with an angle (he left «el vèrtex de baix» and «els costats de baix») | «L’angle de baix fa 160°.» | «L’angle **inferior mesura** 160°.» |
| A hint says where to look with «Fixa’t bé en els meus…» | «Mira’m bé els costats.» | «**Fixa’t bé en els meus** costats.» |
| Delete what is not mathematics | «Fixa’t: molts gots tenen aquesta forma.» · «Èudox ho va demostrar fa més de 2300 anys.» · a `lema` that made no sense yet | (nothing) |

Hooks he uses: «Fixa’t:», «Una curiositat:» (lower case after the colon), «Per tant,», «perquè». No chains of colons used as justification
(also in `peces/docs/STATE.md`). A curiosity must be a true, checkable fact that opens a question (a right triangle turned around its hypotenuse
gives two cones; 4 × 4 is the only square whose area and perimeter are the same number), not decoration. A name and a date are not a curiosity: he
deleted Eudoxus and kept the two cones.

«En canvi» marks a contrast between two facts that answer the same question, even if it is already on the same screen. The assistant had replaced it with «i» to
avoid repeating it, and he put it back. It is **not a connector between parallel sentences**: in round 6 the assistant added it to every model answer and he took
it out of `aresta-costat` twice (between two definitions, and after an answer that was already closed), leaving the three real contrasts of the pair. It goes after a semicolon too («…; en canvi, l’el·lipse pot tenir un diàmetre més llarg que un altre»). Only avoid it twice in one sentence: «En canvi, aquest altre camp necessita 26 m de tanca, **tot i que** té la mateixa àrea» (his choice).

**Person**: «tu» for instructions and for where to look; the inclusive plural for what anybody does with mathematics («usem quan mesurem», «podem dir»,
«si volem posar-hi nombres»), and for a shared situation («Tenim un cilindre ple d’aigua»).

**Order** (his, 2026-12-26, for `altura-costat`): open with the comparison that corrects the typical mistake («hi ha alumnes que diuen que són iguals»: «l’altura sempre és
menor o igual que…») and say when the two coincide; only then, what each thing is for (sides → perimeter, height → area).

**2D and 3D** are his words for plane and space, and he wants them in `area-volum` too: «Estem en 2D, o sigui, …» in the cards, and the exponent of the unit (2 in 2D, 3 in 3D).

Inclusive definitions of lot 3: an equilateral triangle is isosceles («com a mínim dos costats iguals», 1r 6.5), and a diameter is a chord (1r 6.2).
Group 2: perpendicular lines are secant (1r 6.2) and equal figures are similar (2n 5.3). Convex and concave polygons exclude each other.

**Longitud** goes with *circumferència*, never with *cercle* (his, 2026-12-26: «jo crec que "longitud" sempre s'ha de dir amb "circumferència"»). The circle is a surface: it has an area and a
perimeter; the length belongs to the line that bounds it. In the two pairs about the circle «longitud» is never alone either: «la longitud de la circumferència», every time, also in the drawings.
Suite «6 bis» of `tests/parelles.test.js` checks it. Edges, sides and diameters do have a length («de la mateixa longitud» is his).

**Capitals** on the number or quantifier that decides, and only there: «sempre podem trobar DOS eixos… només té UN eix». He does the same on his other sites («té DUES
solucions», «el MATEIX pendent», «Agafa TOTS els factors»). One contrast per pair at most: in `con-cilindre` he left «dues bases» and «una sola base» in lower case.

**«Iguals»** is still right for sides, angles, edges and faces, and he left «si té tots els diàmetres iguals» in the same pair. **«En»** is right when its noun is in the
sentence just before («aquí n’hi ha un de llarg i un de curt», left untouched). Quotes mark an everyday word: «més «punxegut»».

**Superfície / àrea**: *superfície* is the thing, *àrea* is its measure. With a number and a unit, always *àrea*.

**He writes on a phone**: `1,25m^2`, `3cm x 4cm`, straight quotes. Typeset it («…», ², ×, a space before the unit, ’, …) without touching the words. He
asked for it («posa les cometes ben escrites i també el m^2»).

When he corrects a claim in Mira, look for the same claim in Explica (`trets`, `vague`, `confusions`): he does not edit it there, but it must agree.

What follows «perquè» must prove exactly what comes before it: unequal diagonals prove «no és un quadrat», not «és un rombe».

**Sentences of his to reuse as templates**: «Totes dues són …. Com podem distingir una … d’una …?» · «Tota circumferència també és una el·lipse. Una el·lipse només
serà una circumferència si té tots els diàmetres iguals.» · «Mou el control fins que …» · «És …, però no és …, i ho pots veure perquè té … diferents: …» · «Un con
no és mai un cilindre.» (`quadrat-rombe` keeps the wordings he approved before these: an approved text is never brought up to date with a later rule.) In a calculation, write the step that the student would have to guess: «hi ha (60 + 120) : 2 = 90
costures», not «dividim 180 entre 2». And leave out the one that only repeats the sentence before it in symbols («el doble del nombre de costats» → «2 · 5»); «4 · 180° = 720°» stays, because it
is the proof.

The same style, drawn from the reviews of all his sites, is in his account skill `estil-textos-mates`. If it is listed, read it too; inside this repository, this
section wins.
