#!/usr/bin/env python3
"""
PROJECTE: parelles (Step Quiz, vanilla JS)
FITXER: tests/docs_vs_codi.py
ROL: Que la documentació diu el mateix que el codi:
  - les rutes entre `cometes` del README existeixen;
  - la taula de parelles del README té cada cartell de data/cataleg.js (id, títol, bloc,
    curs i si ja funciona), i el títol diu quantes n'hi ha;
  - docs/REVISIO.md té una fila per parella feta;
  - els modes, els blocs, els cursos i les claus de localStorage del README són els del codi.
ÚS: python3 tests/docs_vs_codi.py   (només biblioteca estàndard)
"""
import pathlib
import re
import sys

ARREL = pathlib.Path(__file__).resolve().parent.parent
llegeix = lambda rel: (ARREL / rel).read_text(encoding='utf-8')
errors = []


def comprova(cond, msg):
    if not cond:
        errors.append(msg)


readme = llegeix('README.md')
revisio = llegeix('docs/REVISIO.md')
textos = llegeix('js/ui/textos.js')
cataleg = llegeix('data/cataleg.js')

# 1. Rutes citades
for ruta in re.findall(r'`([^`\s#?*<]+\.(?:js|css|html|py|yml|md|svg))(?:[?#][^`]*)?`', readme):
    if ruta.startswith('.github/'):
        continue  # els workflows es creen des del web de GitHub
    comprova((ARREL / ruta).exists(), f'README.md cita `{ruta}`, que no existeix')

# 2. Parelles
blocs = re.findall(r"(\w+): '[^']+'", re.search(r'blocs: \{([^}]*)\}', textos).group(1))
modes = re.findall(r"(\w+): '[^']+'", re.search(r'modes: \{([^}]*)\}', textos).group(1))
cursos = re.findall(r"'(\dESO)': '", textos)
targetes = re.findall(r"id: '([^']+)', a: '([^']+)', b: '([^']+)', bloc: '(\w+)', cursos: \[([^\]]*)\]", cataleg)
fetes = {f.stem for f in (ARREL / 'data' / 'parelles').glob('*.js')}
comprova(f'## The {len(targetes)} pairs' in readme, f'README.md: el títol ha de dir «The {len(targetes)} pairs»')
for pid, a, b, bloc, cc in targetes:
    fila = f"| `{pid}` | {a} {b} | `{bloc}` | {', '.join(re.findall(r'[0-9]ESO', cc))} | {'built' if pid in fetes else 'soon'} |"
    comprova(fila in readme, f'README.md: la fila de `{pid}` ha de ser: {fila}')
for pid in fetes:
    comprova(re.search(rf'^\| `{re.escape(pid)}` \|', revisio, re.M) is not None, f'docs/REVISIO.md: falta la fila de `{pid}`')

# 3. Adreces i claus
for m in modes:
    comprova(f'`#{m}`' in readme, f'README.md: falta el mode `#{m}`')
for c in cursos:
    comprova(f'`?curs={c.lower()}`' in readme or f'`{c.lower()}`' in readme, f'README.md: falta el curs `{c.lower()}` a les adreces')
for b in blocs:
    comprova(f'`{b}`' in readme, f'README.md: falta el bloc `{b}` a les adreces')
for clau in re.findall(r"'(parelles:v1:\w+)'", llegeix('js/ui/comu.js')):
    comprova(f'`{clau}`' in readme, f'README.md: falta la clau `{clau}`')

if errors:
    print(f'✗ parelles: {len(errors)} discrepàncies entre la documentació i el codi:')
    for e in errors:
        print('  - ' + e)
    sys.exit(1)
print('✓ parelles: la documentació quadra amb el codi.')
