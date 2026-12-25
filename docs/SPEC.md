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
  A: { nom, el, del, El, to: 'h-blau', gran, mini, formes },             // to: hue class; gran/mini: names in figures.js;
  B: { … },                                                              // formes: accent-free word forms for the reader
  llibre: { text, url },                                                 // link to the author's textbook activity
  trets: [{ id, val, diu, nosaltres?, nega?, no?, pista, pregunta?, contra?, nom?, matis?, revers?, dins?, feble?, nomesSi? }],
  mira: { lema /* '' = no line under the title */, cartes: [{ text, trets }, { text, trets }], comuns: [{ text, tret }],
          repte: { dibuix, titol, text, control, min, max, pas, inici, bo: [values], diu, fet },   // {a} value, {b} 180 − value, {P} perimeter
          solapes: [{ p, r, dibuix?, abans? }],                          // abans: the drawing shows while closed
          relacio: { dibuix, punts: [{ frase, detall? }] } },            // frase: big statement; detall: its explanation, below
  endevina: { endevinalles: [ { diu, tret, per }                         // speaker computed: who satisfies the trait always
                            | { diu, altre: { nom, gran, to }, val?, per } // somebody else speaks: «un cub», «la capacitat»; val: what A and
                                                                         // B do about it ('N' never, 'V' sometimes; default ['N','N'])
                            | { diu, smm: true, ok: 0|1|2, dibuix, per } ],  // «Sempre, de vegades o mai?»
              final: { p, r, dibuix } },                                 // last act: a curiosity, nothing to guess
  explica: { model, vague, relacio?: { qui, diu } },
  lector: { mots, expressions, noms, adjs, sols, temes, compara, tapa, anula, ortografia, escriptura, conceptes,
            confusions: [{ si(reading, text), qui, diu, ver? }], millor?: [{ si: [words], qui, diu }] } }
```

Trait fields. The figure that has the trait says them, so everything is **first person singular, lower case, no full stop**:

| Field | Meaning | Example |
|---|---|---|
| `diu` | the trait | «tinc una sola base» |
| `nosaltres` | irregular plural (regular ones: `PLURAL` in `resposta.js`) | «som cossos de revolució» |
| `nega` | true statement of the one that does not always satisfy it | «puc no tenir els angles rectes» |
| `no` | fixed negative form | «no tinc cap vèrtex» |
| `pista` | hint after «Que …?» (sentence, capital and full stop) | «Compta’m les bases.» |
| `pregunta`, `contra` | the other figure asks for its half; `contra` = short echo, default «I jo?» | «Com són els meus angles?», «I els meus?» |
| `nom` | noun phrase for comparisons | «les bases» → «En les bases no som iguals.» |
| `matis` | nuance added after `nega` when `val` is `V` | «Però si els tinc rectes, també soc un quadrat.» |
| `revers` | id of the trait the other figure satisfies instead (or `[forA, forB]`) | `una` ↔ `dues` |
| `dins` | ids that already imply it: not repeated if one of them was said | `quatre` in `costats` |
| `feble` | reply when the student only gives a true but secondary fact | how it is computed |

Speakers in Endevina: 0 A · 1 B · 2 both · 3 somebody else. Never write the answer by hand when a trait can give it. Every pair needs
at least one riddle for «tots dos» and one for «algú altre»; a riddle must not contain the name of its speaker.

## 4. Sentence reader (`js/motor/lector.js`, pure) and replies (`js/motor/resposta.js`, pure)

`Lector.llegeix(text, pair)` → `{ ver: 'be'|'mig'|'fals'|'vague', dites, errors, confusio, falta, comu, feble, tema, relacio, faltes, senseVerb, lectura }`.

Pipeline: tokens → lemmas (synonyms, multiword expressions, Damerau–Levenshtein typos) → clauses and their subject →
assertions (who, concept, sign, modality; ellipsis «i el rombe no», «també», contrast words, comparisons «es diferencien en …») →
each assertion checked against the trait table → verdict. `lector.conceptes` maps `noun:adjective`, `noun:number` or a bare lemma to
`[trait, sign]`. `lector.confusions` are typical misconceptions detected on the raw reading, each with its own reply.

`Resposta.conversa(pair, reading, attempt, Textos)` → `[{ qui: 'A'|'B'|'AB', diu }]`, the lines the figures say, in the order in which
they appear in the sentence. Rules:

- A figure repeats, in the first person, what was rightly said about it: «Sí, tinc un vèrtex i una sola base.»
- If something said about it is false: first time, it is surprised and gives a hint, without the answer («Que tinc dues bases
  iguals? Compta’m les bases.»); second time, it states the facts («No tinc dues bases. Tinc una sola base.»).
- If only one figure was described, the other asks for its half («I jo? Quantes bases tinc?»).
- If the sentence is good, both have spoken and they close together («Ara ja no ens confondràs.»).
- With inclusive definitions a `V` trait is never denied: «puc no tenir», «no sempre som iguals», «podem ser diferents».
- Nobody speaks twice in a row; a line is at most 40 words.

**The solution is not given away** (owner, point B7): only after three different sentences that do not explain it (`COPS` in
`js/ui/explica.js`; resending the same sentence does not count) the button «Veure la solució dels llibres de text» appears. It shows
`explica.model` under «Els llibres de text ho diuen així:», and the student decides: «Volia dir això» (done) or «La canvio». Once the
sentence is good, no solution is offered. Nothing is graded. Test sentences live in `tests/frases.js`; a sentence the reader
gets wrong is added there first, then fixed.

## 5. Screens

- **List**: one poster per catalogue entry, ground colour = block; pairs without a data file show «Aviat».
- **Mira**: duo (two big figures, one card each) · «Tots dos» · challenge with one slider · two flaps · relation (big statements, each with
  an optional explanation in body text). When a text says «aquest altre camp», the drawing must show it (`fet` argument of `Figures.repte`).
  `?projector=1` enlarges it and hides navigation. Opening a pair always lands here, straight on the poster.
- **Endevina**: speech bubble whose tail points at the stage · curtain · four characters to tap (or three words). After tapping, the explanation
  replaces the characters and the curtain opens in one of three clearly different ways (`Taula.resultat`):

  | | Bubble | Curtain and light | In front of the curtain |
  |---|---|---|---|
  | `si` | «Sí, soc el con!» | wide open, rays of light | nobody |
  | `mig` | «Gairebé: som tots dos!», «Gairebé: soc només el con!» | right half stays half closed, soft light | the missing one: «I jo també!»; or the extra one: «Jo no!» / «Jo només de vegades!» |
  | `no` | «No, soc el con!» | rises, plain background | the chosen one: «Jo no!», «Jo només de vegades!» (it holds sometimes), «Nosaltres no!» |

  `mig` = named one of two, or both when it was only one. «Sempre, de vegades o mai?» has only `si` and `no`. Button: «Una altra», then
  «I l’última», then «I una curiositat»: this is the only progress cue. Last act: question, «Obre el teló», drawing and answer.
- **Explica**: chat. Both figures open («Sempre ens confonen. Com ens distingeixes?»), the student's field is indented, «Digues-ho», replies with the
  speaker's icon. Spelling notes are one grey line («S’escriu: vèrtex.»).

## 6. Look

Flat colours, light from the top left (`f1` light, `f0` middle, `f3` shaded plane), no outlines, flat cast shadow. Ground =
block colour. Figure hues = those of `operacions/js/vocabulari` (same figure, same colour in both sites); when both members
of a pair share a hue there, the second one changes. Controls are neutral ink so that colour belongs to the figures. The curtain (`--telo*`) is the
only decorative element and the only one with its own colour. Type: Figtree variable (self-hosted, OFL): first member in weight 900, second in 300.
Never copy drawings or texts from books.

## 7. Voice: the owner's style

Learned from two reviews (2026-12-25). In `quadrat-rombe` he edited 15 of 73 sentences (11 in Mira, 4 in Endevina) and confirmed the rules drawn from
them: «Has entès bé el meu estil». In `con-cilindre`, already rewritten with those rules, he edited 15 of 85 (12 in Mira, 3 in Endevina): 4 deleted,
11 reworded (10 → 14 words on average). In `area-perimetre`, rewritten with everything learned, he edited 8 of 88, all in Mira: none deleted, and longer
(9 → 17 words on average) because he added **explanations and examples**. **None in Explica, and none in the first person**, in any pair. So:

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
| Ask complete questions | «Llavors, què canvia?» | «Llavors, com podem diferenciar-los?» |
| Call each thing by its mathematical name. A comparison may explain a gesture, never rename an object | «cada bandera» · «és pla i no té volum» | «la figura» · «és una figura plana» · «com si fos un tornavís» |
| State the concept, not a picture of it | «dins d’un con hi cap aigua!» | «el con és un cos geomètric que té volum» |
| Every clause has its own verb; contrast in two sentences with «En canvi,» | «Del triangle rectangle ha sortit un con i del rectangle, un cilindre.» | «Girant el triangle ha sortit un con. En canvi, girant el rectangle ha sortit un cilindre.» |
| Compare a magnitude with the same magnitude, and say how exact it is | «el con fa un terç del volum del cilindre» | «el **volum** del con és **exactament** una tercera part del **volum** del cilindre» |
| Finish every comparison | «la mateixa base i la mateixa altura» · «al voltant de la hipotenusa» | «… **que el cilindre**» · «… **en lloc d’un catet**» |
| Negate from the subject: «no … mai» | «Cap con no és un cilindre.» | «Un con no és mai un cilindre.» |
| A flap: the situation, the question, the options to bet on | «Quants cons d’aigua omplen el cilindre?» | «Tenim un cilindre ple d’aigua. Quants cons podrem omplir? Un, dos, tres, quatre o cinc?» |
| The title of a challenge says what to do and what to observe | «Fes girar les banderes» | «Fes girar el pal, com si fos un tornavís, i observa què ocorre amb les figures.» |
| Tell a thing from its measure, with the words we use for each: everyday adjectives first, then a number with its unit, then a whole sentence as an example | «L’àrea mesura una superfície.» | «L’àrea mesura una superfície. **Podem dir que** una superfície és «gran, enorme, petita, llisa, rugosa…», **però si volem posar-hi nombres i unitats, llavors hem de parlar de** l’àrea: «Aquesta taula té una àrea d’1,25 m²».» |
| Say what a concept is used for, with a verb | «Són magnituds de les figures planes.» | «Són magnituds que **usem quan mesurem** figures planes.» |
| Say what for | «Quants metres de tanca necessita?» | «Quants metres de tanca fan falta **per donar una volta sencera**?» |
| After a general fact, an example that the student can check. Do not give the result | «Dues figures amb la mateixa àrea poden tenir perímetres diferents.» | «**Fixa’t en això:** dues figures… **Per exemple, pensa en** dos rectangles que facin 3 cm × 4 cm, o bé 6 cm × 2 cm.» |
| The exact verb between a quantity and its magnitude | «12 m² és una àrea i 12 m és una longitud.» | «12 m² **correspon a** una àrea. **En canvi,** 12 m és una longitud.» |
| Point at what is on the screen | «el camp de 12 m × 1 m» | «**aquest altre camp**» |
| Delete what is not mathematics | «Fixa’t: molts gots tenen aquesta forma.» · «Èudox ho va demostrar fa més de 2300 anys.» · a `lema` that made no sense yet | (nothing) |

Hooks he uses: «Fixa’t:», «Una curiositat:» (lower case after the colon), «Per tant,», «perquè». No chains of colons used as justification
(also in `peces/docs/STATE.md`). A curiosity must be a true, checkable fact that opens a question (a right triangle turned around its hypotenuse
gives two cones; 4 × 4 is the only square whose area and perimeter are the same number), not decoration. A name and a date are not a curiosity: he
deleted Eudoxus and kept the two cones.

«En canvi» marks **every** contrast between two facts, even if it is already on the same screen. The assistant had replaced it with «i» to avoid
repeating it, and he put it back. Only avoid it twice in one sentence: «En canvi, aquest altre camp necessita 26 m de tanca, **tot i que** té la mateixa àrea» (his choice).

**Person**: «tu» for instructions and for where to look; the inclusive plural for what anybody does with mathematics («usem quan mesurem», «podem dir»,
«si volem posar-hi nombres»), and for a shared situation («Tenim un cilindre ple d’aigua»).

**Superfície / àrea**: *superfície* is the thing, *àrea* is its measure. With a number and a unit, always *àrea*.

**He writes on a phone**: `1,25m^2`, `3cm x 4cm`, straight quotes. Typeset it («…», ², ×, a space before the unit, ’, …) without touching the words. He
asked for it («posa les cometes ben escrites i també el m^2»).

When he corrects a claim in Mira, look for the same claim in Explica (`trets`, `vague`, `confusions`): he does not edit it there, but it must agree.

What follows «perquè» must prove exactly what comes before it: unequal diagonals prove «no és un quadrat», not «és un rombe».

The same style, drawn from the reviews of all his sites, was proposed to him on 2026-12-25 as the account skill `estil-textos-mates`. If it is
listed, read it too; inside this repository, this section wins.
