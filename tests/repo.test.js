/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: tests/repo.test.js
 * ROL: Comprovacions de tot el repositori (sense navegador):
 *   1. Cada fitxer local que citen l'HTML i els CSS existeix; l'ordre dels scripts.
 *   2. Cap petició a internet (també fa que funcioni amb doble clic). L'única adreça
 *      externa que hi pot haver és l'enllaç al llibre, que és un <a>, no una petició.
 *   3. Cap Math.random, cap atribut style (la CSP no els deixaria).
 *   4. Cada JS i cada CSS té la capçalera estàndard amb el seu camí.
 *   5. Llicència, atribució del README, _headers amb connect-src 'none'.
 * ÚS: node tests/repo.test.js
 * ============================================================================
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { suite, ok, eq, finish } = require('./harness');

const ARREL = path.resolve(__dirname, '..');
const read = f => fs.readFileSync(path.join(ARREL, f), 'utf8');
const exists = f => fs.existsSync(path.join(ARREL, f));
function llista(dir, ext) {
    const out = [];
    for (const e of fs.readdirSync(path.join(ARREL, dir), { withFileTypes: true })) {
        const rel = dir + '/' + e.name;
        if (e.isDirectory()) out.push(...llista(rel, ext));
        else if (e.name.endsWith(ext)) out.push(rel);
    }
    return out;
}
const html = read('index.html');
const jss = [...llista('js', '.js'), ...llista('data', '.js')];
const csss = llista('css', '.css');
const sense = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"])\/\/[^\n]*/g, '$1'); // sense comentaris

suite('1. Fitxers citats i ordre dels scripts');
{
    const falten = [];
    for (const m of html.matchAll(/\b(?:src|href)="([^"#]+)"/g)) if (!exists(m[1].split('?')[0])) falten.push('index.html → ' + m[1]);
    for (const f of csss) for (const m of read(f).matchAll(/url\('([^')]+)'\)/g)) if (!exists(path.join('css', m[1]))) falten.push(f + ' → ' + m[1]);
    ok('tots els fitxers que citen index.html i els CSS existeixen', !falten.length, falten.join(', '));
    const scripts = [...html.matchAll(/<script src="([^"?]+)/g)].map(m => m[1]);
    const dades = llista('data/parelles', '.js');
    eq('carrega totes les parelles de data/parelles/', scripts.filter(s => s.startsWith('data/parelles/')).sort().join(' '), dades.sort().join(' '));
    eq(
        'ordre: catàleg → parelles → motors → textos → comu → pantalles → app',
        scripts.filter(s => !s.startsWith('data/parelles/')).join(' '),
        'data/cataleg.js js/motor/lector.js js/motor/taula.js js/motor/resposta.js js/motor/figures.js js/motor/figures-plana.js js/motor/figures-espai.js js/motor/figures-mesura.js js/motor/figures-poligons.js js/motor/figures-segments.js js/motor/figures-formes.js js/motor/figures-rectes.js js/motor/figures-angles.js js/motor/figures-rodons.js js/motor/figures-capacitat.js js/ui/textos.js js/ui/comu.js js/ui/llista.js js/ui/mira.js js/ui/endevina.js js/ui/explica.js js/ui/app.js'
    );
    eq('tots els JS es carreguen', scripts.slice().sort().join(' '), jss.slice().sort().join(' '));
    ok('la lletra és local i porta la llicència', exists('vendor/lletres/figtree-latin-wght-normal.woff2') && exists('vendor/lletres/LLICENCIA-figtree.txt'));
}

suite('2. Cap petició a internet (i funciona amb doble clic)');
{
    ok('cap adreça de fora a index.html ni als CSS', !/(?:src|href)="(?:https?:)?\/\//.test(html) && !csss.some(f => /https?:\/\/|@import/.test(sense(read(f)))));
    ok('cap <script type="module"> ni script dins de l’HTML', !/type="module"/.test(html) && !/<script(?![^>]*\bsrc=)/.test(html));
    const prohibits = [];
    for (const f of jss) {
        const s = sense(read(f)).replace(/'https:\/\/llibre\.step-quiz\.net\/[\w.#-]+'/g, "''");
        for (const [nom, re] of [
            ['fetch(', /\bfetch\s*\(/],
            ['XMLHttpRequest', /XMLHttpRequest/],
            ['Worker', /new\s+Worker\b/],
            ['import', /^\s*import\s/m],
            ['adreça http', /https?:\/\//],
            ['eval', /\beval\s*\(|new\s+Function\s*\(/],
        ])
            if (re.test(s)) prohibits.push(`${f}: ${nom}`);
    }
    ok('cap fetch, XMLHttpRequest, Worker, import, adreça http ni eval a js/ ni data/', !prohibits.length, prohibits.join(', '));
}

suite('3. Atzar i estils en línia');
{
    const amb = jss.filter(f => /Math\.random/.test(sense(read(f))));
    ok('cap Math.random', !amb.length, amb.join(', '));
    const estil = jss.concat('index.html').filter(f => /\sstyle=\\?["']/.test(sense(read(f))));
    ok('cap atribut style', !estil.length, estil.join(', '));
}

suite('4. Capçaleres dels fitxers');
{
    const mal = jss.concat(csss).filter(f => !read(f).includes(`FITXER: ${f}`));
    ok(`els ${jss.length} JS i els ${csss.length} CSS tenen la capçalera amb el seu camí`, !mal.length, mal.join(', '));
}

suite('5. Llicència, atribució i capçaleres de Cloudflare');
{
    ok('LICENSE i LLICENCIA.md', exists('LICENSE') && exists('LLICENCIA.md'));
    const bloc =
        "<!-- atribucio-centre:inici -->\n\n---\n\nMaterial desenvolupat per **David Arso Civil** per al Departament de Matemàtiques de l'INS Miquel Tarradell.\nContingut sota CC BY-NC-SA 4.0, codi sota llicència MIT. Vegeu [`LLICENCIA.md`](LLICENCIA.md).\n\n<!-- atribucio-centre:final -->";
    ok('el README acaba amb el bloc d’atribució', read('README.md').trimEnd().endsWith(bloc));
    ok("_headers: la CSP diu connect-src 'none'", /connect-src 'none'/.test(read('_headers')));
    ok('_headers: només step-quiz.net (el tour) pot mostrar el web dins d’un marc', /frame-ancestors 'self' https:\/\/step-quiz\.net$/m.test(read('_headers')));
    ok('CLAUDE.md porta el bloc de regles comunes', /<!-- regles-comunes:inici -->[\s\S]+<!-- regles-comunes:fi -->/.test(read('CLAUDE.md')));
}

finish('REPOSITORI');
