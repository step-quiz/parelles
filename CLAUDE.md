# CLAUDE.md — parelles

<!-- regles-comunes:inici -->
## Regles comunes de Step Quiz

*Aquest bloc és igual a tots els repositoris de `step-quiz`. Les regles específiques d'aquest
repositori, si n'hi ha més avall, manen sobre aquestes quan diuen una altra cosa.*

- **Llengua.** Parla amb l'usuari en català. Tot el que veu l'alumnat, també en català.
- **L'usuari.** David, llicenciat en Matemàtiques i professor d'ESO i Batxillerat a Catalunya.
  Programa en C i dissenya algorismes; d'HTML, CSS, JS, Git, GitHub, Codespaces i LaTeX en sap
  el que cal per fer-los servir, no més. Quan hagi de fer alguna cosa (pull, push, commit, pujar
  un ZIP, compilar…), dona-li els passos numerats, amb les ordres o els textos per copiar i
  enganxar, i explica què fa cada pas.
- **ZIP.** Els ZIP que lliuris, l'usuari els puja a `_uploads/` (GitHub → `_uploads/` →
  *Add file* → *Upload files*), i el workflow `unzip-upload.yml` els descomprimeix a l'arrel i en
  fa commit. Per tant, les rutes de dins del ZIP comencen a l'arrel del repositori (`js/app.js`,
  no `projecte/js/app.js`): cap carpeta que ho contingui tot. El que hi hagi a `.github/` s'ignora;
  els workflows es canvien des del web de GitHub.
- **Publicació.** Els webs es publiquen amb Cloudflare Pages a cada commit de `main`. Cap missatge
  de commit pot portar `[skip ci]`, `[ci skip]` ni `[cf-pages-skip]`, tampoc els dels workflows
  que desen fitxers generats: Cloudflare no publicaria aquell commit.
- **Webs estàtiques.** HTML, CSS i JavaScript sense compilació ni servidor, si aquest repositori
  no diu el contrari. Cap dada personal de l'alumnat en un repositori públic.
- **Documentació.** Si canvies el comportament, posa al dia el README i els documents que el
  descriuen en el mateix commit. Si el codi i un document no coincideixen, el que s'ha
  d'arreglar és el document.
- **Proves.** Abans de lliurar res, passa les proves del repositori i digues-ne el resultat.
<!-- regles-comunes:fi -->

## This repository

**Parelles** (`parelles.step-quiz.net`): two concepts that look alike but are not the same, in three modes (Mira, Endevina,
Explica). Read first:

- [`README.md`](README.md): what exists and where
- [`docs/SPEC.md`](docs/SPEC.md): design rules and data format
- [`docs/STATE.md`](docs/STATE.md): lots, decisions already taken by the owner, pending work. Update it with every change
- [`docs/REVISIO.md`](docs/REVISIO.md): which texts and which mathematics the owner has reviewed

**Exactly true first, curiosity second, never childish** (SPEC §1). It must not remind a student of an exam: no score, counter,
ticks, right/wrong colours, «Correcte» or test-like prompts. But how a guess went must always be clear, and the solution is not given away.

**Before writing any student-facing text, read SPEC §7**: the owner's style, with his own corrections as examples. Mark every sentence
you write or rewrite so that he can review it (`node tools/textos.js pagina <dir> <previous.json>`).

**Every Markdown file is written in English for a cold-start assistant.** Exceptions kept verbatim because they are shared by all
the repositories: the block of common rules above, the attribution block of the README and `LLICENCIA.md`. Everything a student
sees, code comments and commit messages are in Catalan.

**It must work by double-clicking `index.html`** (`file://`): classic scripts, no ES modules, no `fetch`, no network, no `style`
attributes (CSP), no `Math.random`.

**The owner validates mathematics and texts.** No pair is published before he has reviewed it sentence by sentence. If you change a
text afterwards, set the pair back to `pending` in `docs/REVISIO.md`. Inclusive definitions, as in his textbook.

**Drawings are made by code** (`js/motor/figures.js`). Never copy a drawing or a text from a book.

Tests (from the repository root; only Node and Python 3 needed):

```
node tests/run-all.js
```

After touching a CSS or JS file, run `python3 tools/versio.py` before delivering (it refreshes the `?v=` hashes in the HTML).
