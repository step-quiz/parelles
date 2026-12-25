/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: tests/parelles.test.js
 * ROL: Les dades de cada parella i els dibuixos:
 *   1. El catàleg i els fitxers de data/parelles/ quadren.
 *   2. Cada taula de trets és coherent, i qui parla a cada endevinalla surt de la taula.
 *   3. Els reptes: el valor bo hi és, no és el de sortida, i els nombres dels textos i dels
 *      dibuixos es tornen a calcular aquí (independentment del codi).
 *   4. Els dibuixos: SVG ben format per a tots els valors; el costat dels rombes no canvia.
 *   5. Textos curts (com a molt 40 paraules).
 *   6. No recorda un examen: cap comptador, cap nota, cap «Correcte».
 *   7. Però sempre queda clar com ha anat (Sí, Gairebé, No: paraula, teló i llum), i la
 *      solució dels llibres de text només surt després de tres frases que no ho expliquen.
 * ÚS: node tests/parelles.test.js
 * ============================================================================
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { suite, ok, eq, finish } = require('./harness');
const ARREL = path.resolve(__dirname, '..');
const CATALEG = require('../data/cataleg.js');
const Taula = require('../js/motor/taula.js');
const Figures = require('../js/motor/figures.js');
const T = require('../js/ui/textos.js');
const fitxers = fs.readdirSync(path.join(ARREL, 'data', 'parelles')).filter(f => f.endsWith('.js'));
const PARELLES = fitxers.map(f => require('../data/parelles/' + f));
const css = fs.readFileSync(path.join(ARREL, 'css', 'tokens.css'), 'utf8');

suite('1. Catàleg i fitxers');
{
    eq('ids del catàleg, únics', new Set(CATALEG.map(c => c.id)).size, CATALEG.length);
    PARELLES.forEach((p, i) => {
        eq(`${p.id}: el nom del fitxer és l’id`, fitxers[i], p.id + '.js');
        const c = CATALEG.find(x => x.id === p.id) || {};
        eq(`${p.id}: mateix bloc, cursos i tons que al catàleg`, JSON.stringify([c.bloc, c.cursos, c.tons]), JSON.stringify([p.bloc, p.cursos, [p.A.to, p.B.to]]));
        eq(`${p.id}: el títol del catàleg és el de la parella`, (c.a + ' ' + c.b).toLowerCase(), p.A.nom + ' i ' + p.B.nom);
    });
    const mal = CATALEG.filter(c => !T.blocs[c.bloc] || c.cursos.some(k => !T.cursos[k]) || c.tons.some(h => !css.includes('.' + h + ' {')) || c.tons[0] === c.tons[1]);
    ok('blocs, cursos i tons coneguts, i els dos tons de cada parella són diferents', !mal.length, mal.map(c => c.id).join(', '));
    const dib = CATALEG.filter(c => (c.dibuix ? !Figures.noms.cartell.includes(c.dibuix) : !c.minis || c.minis.some(m => !Figures.noms.mini.includes(m))));
    ok('cada cartell té el seu dibuix', !dib.length, dib.map(c => c.id).join(', '));
}

suite('2. Les taules de trets i «Endevina»');
for (const p of PARELLES) {
    const e = Taula.errors(p);
    ok(`${p.id}: la taula és coherent i totes les endevinalles tenen resposta`, !e.length, e.join('; '));
    const l = p.endevina.endevinalles;
    const quiParla = l.filter(q => !q.smm).map(q => Taula.solucio(p, q));
    ok(`${p.id}: quatre o cinc endevinalles, i també hi parlen tots dos i algú altre`, l.length >= 4 && l.length <= 5 && quiParla.includes(2) && quiParla.includes(3), quiParla.join(' '));
    ok(`${p.id}: no parla mai el mateix tres vegades seguides`, quiParla.every((q, i) => i < 2 || q !== quiParla[i - 1] || q !== quiParla[i - 2]), quiParla.join(' '));
    // el nom de qui parla no pot sortir a l'endevinalla
    const noms = [p.A.formes, p.B.formes].join(' ').split(' ').concat(l.filter(q => q.altre).map(q => q.altre.nom.split(' ').pop()));
    const canta = l.filter(q => !q.smm && noms.some(n => new RegExp(`(^|[^a-zà-ú])${n}([^a-zà-ú]|$)`, 'i').test(q.diu)));
    ok(`${p.id}: cap endevinalla no diu el nom de qui parla`, !canta.length, canta.map(q => q.diu).join(' | '));
}

suite('3. Els reptes');
for (const p of PARELLES) {
    const r = p.mira.repte;
    const valors = [];
    for (let v = r.min; v <= r.max; v += r.pas) valors.push(v);
    ok(`${p.id}: el valor bo es pot triar i no és el de sortida`, r.bo.every(b => valors.includes(b)) && valors.includes(r.inici) && !r.bo.includes(r.inici));
}
{
    const P = Figures.CAMPS.map(([a, b]) => 2 * (a + b));
    const r = PARELLES.find(p => p.id === 'area-perimetre').mira.repte;
    ok('tots els camps fan 12 m²', Figures.CAMPS.every(([a, b]) => a * b === 12));
    eq('els valors bons són els de menys perímetre', JSON.stringify(P.map((x, i) => (x === Math.min(...P) ? i : -1)).filter(i => i >= 0)), JSON.stringify(r.bo));
    ok(`el text diu ${Math.min(...P)} m, i és poc més de la meitat de ${P[0]} m`, r.fet.includes(Math.min(...P) + ' m') && Math.min(...P) / P[0] > 0.5 && Math.min(...P) / P[0] < 0.6);
    // la mateixa corda, 12 m
    const areas = [(Math.sqrt(3) / 4) * 4 ** 2, 3 ** 2, 12 ** 2 / (4 * Math.PI)].map(x => (Math.round(x * 10) / 10).toString().replace('.', ',') + ' m²');
    const d = Figures.dibuix('corda', 'h-verd', 'h-taronja');
    ok(`amb 12 m de corda: ${areas.join(', ')}`, areas.every(a => d.includes('>' + a + '<')));
}
{
    // Les dues endevinalles de «Sempre, de vegades o mai?» amb dibuix
    const lloc = (nom, re) => [...Figures.dibuix(nom, 'h-blau', 'h-lila').matchAll(re)];
    const rombes = lloc('tresRombes', /points="([^"]+)"/g).map(m => m[1].split(' ').map(x => x.split(',').map(Number)));
    const mida = P => P.map((p, i) => Math.hypot(p[0] - P[(i + 1) % 4][0], p[1] - P[(i + 1) % 4][1]));
    const cos = P => Math.abs((P[1][0] - P[0][0]) * (P[3][0] - P[0][0]) + (P[1][1] - P[0][1]) * (P[3][1] - P[0][1])) / (mida(P)[0] * mida(P)[3]);
    const tots = rombes.flatMap(mida);
    ok('tres rombes amb el mateix costat, i només el del mig té els angles rectes', rombes.length === 3 && Math.max(...tots) - Math.min(...tots) < 0.05 && rombes.map(P => cos(P) < 0.001).join() === 'false,true,false');
    const diu = lloc('dosCamps', />([^<>]+)<\/text>/g).map(m => m[1]).join(' · ');
    eq('els dos camps: 12 × 1 i 4 × 4', diu, [[12, 1], [4, 4]].flatMap(([a, b]) => [`${a * b} m²`, `${2 * (a + b)} m de tanca`]).join(' · '));
}
{
    // el costat del rombe central és sempre el mateix, i els angles són els que diu
    const r = PARELLES.find(p => p.id === 'quadrat-rombe').mira.repte;
    const mal = [];
    for (let v = r.min; v <= r.max; v += r.pas) {
        const P = /class="f0 centre" points="([^"]+)"/
            .exec(Figures.repte('paret', v, 'h-blau', 'h-lila'))[1]
            .split(' ')
            .map(s => s.split(',').map(Number));
        const c = P.map((p, i) => Math.hypot(p[0] - P[(i + 1) % 4][0], p[1] - P[(i + 1) % 4][1]));
        const u = [P[1][0] - P[0][0], P[1][1] - P[0][1]],
            w = [P[3][0] - P[0][0], P[3][1] - P[0][1]];
        const a = (Math.acos((u[0] * w[0] + u[1] * w[1]) / (c[0] * c[3])) * 180) / Math.PI;
        if (Math.max(...c) - Math.min(...c) > 0.05 || Math.abs(a - v) > 0.1) mal.push(v);
    }
    ok('la paret: els costats són iguals i l’angle és el del control, per a cada valor', !mal.length, mal.join(', '));
}

suite('4. Els dibuixos');
{
    const mal = [];
    let n = 0;
    const mira = (nom, s) => {
        n++;
        const pila = [];
        for (const m of s.matchAll(/<(\/?)([a-z]+)([^<>]*?)(\/?)>/gi)) {
            if (m[1]) {
                if (pila.pop() !== m[2]) return mal.push(nom + ': etiquetes mal tancades');
            } else if (!m[4]) pila.push(m[2]);
        }
        if (pila.length || !s.startsWith('<svg') || /NaN|undefined|null|Infinity/.test(s)) mal.push(nom);
        if (/\sstyle=/.test(s)) mal.push(nom + ': té un atribut style');
        if (!/aria-label="[^"]+"|aria-hidden="true"/.test(s)) mal.push(nom + ': ni nom ni amagat');
    };
    for (const g of Figures.noms.gran) [false, true].forEach(nu => mira('gran ' + g, Figures.gran(g, 'h-blau', nu)));
    for (const m of Figures.noms.mini) mira('mini ' + m, Figures.mini(m, 'h-blau'));
    for (const d of Figures.noms.dibuix) mira('dibuix ' + d, Figures.dibuix(d, 'h-blau', 'h-lila'));
    mira('teló', Figures.telo());
    for (const c of CATALEG) mira('cartell ' + c.id, Figures.cartell({ dibuix: c.dibuix, a: c.minis && c.minis[0], b: c.minis && c.minis[1], hA: c.tons[0], hB: c.tons[1] }));
    for (const p of PARELLES) {
        const r = p.mira.repte;
        for (let v = r.min; v <= r.max; v += r.pas) mira(`repte ${r.dibuix} ${v}`, Figures.repte(r.dibuix, v, p.A.to, p.B.to));
        for (const d of p.mira.solapes.concat(p.mira.relacio, p.endevina.endevinalles).map(x => x.dibuix).filter(Boolean).concat(p.endevina.final.dibuix)) if (!Figures.noms.dibuix.includes(d)) mal.push(p.id + ': no hi ha el dibuix ' + d);
        for (const q of p.endevina.endevinalles) {
            if (q.altre && !Figures.noms.gran.includes(q.altre.gran)) mal.push(p.id + ': no hi ha la figura ' + q.altre.gran);
            if (q.smm && !q.dibuix) mal.push(p.id + ': falta el dibuix de «' + q.diu + '»');
        }
    }
    ok(`${n} dibuixos ben formats, sense style i amb nom accessible`, !mal.length, mal.slice(0, 6).join(', '));
}

suite('5. Textos curts (≤ 40 paraules)');
{
    const llargs = [];
    const recorre = (o, cami) => {
        for (const [k, v] of Object.entries(o)) {
            if (k === 'lector' || k === 'formes') continue;
            if (typeof v === 'string') {
                const n = v.split(/\s+/).filter(Boolean).length;
                if (n > 40) llargs.push(`${cami}.${k} (${n})`);
                if (/[^\s] {2,}|\s$|'/.test(v)) llargs.push(`${cami}.${k}: espais de més o apòstrof recte`);
            } else if (v && typeof v === 'object') recorre(v, `${cami}.${k}`);
        }
    };
    PARELLES.forEach(p => recorre(p, p.id));
    recorre(T, 'textos');
    ok('cap text no passa de 40 paraules ni porta apòstrofs rectes', !llargs.length, llargs.join(', '));
}

suite('6. No recorda un examen');
{
    // El professor ho ha demanat: rigorós, però divulgatiu. Ni nota, ni comptador, ni encerts i errors.
    const PROHIBIT = /\b(correct[ea]s?|incorrect\w*|encert\w*|puntuaci\w*|punts?|comprova\w*|exam\w*|test|qüestionari|puntua\w*|corregei\w*)\b|\b(pregunta|exercici) \d|\{\w+\} de \{\w+\}|resposta (bona|correcta)|la teva nota/i;
    const surt = [];
    const recorre = (o, cami) => {
        for (const [k, v] of Object.entries(o)) {
            if (k === 'lector' && cami !== '') recorre({ confusions: v.confusions.map(c => c.diu), millor: (v.millor || []).map(c => c.diu) }, cami + '.lector');
            else if (typeof v === 'string' && PROHIBIT.test(v)) surt.push(`${cami}.${k}: ${v}`);
            else if (v && typeof v === 'object') recorre(v, `${cami}.${k}`);
        }
    };
    PARELLES.forEach(p => recorre(p, p.id));
    recorre(T, 'textos');
    ok('cap text parla de nota, encerts, respostes correctes ni preguntes numerades', !surt.length, surt.join(', '));
    const css = fs.readFileSync(path.join(ARREL, 'css', 'tokens.css'), 'utf8') + fs.readFileSync(path.join(ARREL, 'css', 'parelles.css'), 'utf8');
    ok('cap color d’error als estils', !/--error/.test(css));
    ok('els reptes comencen amb el que ha passat, sense «Fet!» ni felicitacions', PARELLES.every(p => !/^(fet|molt bé|genial|perfecte)\b/i.test(p.mira.repte.fet)));
}

suite('7. Com ha anat, i quan surt la solució');
{
    // «Endevina» i «Explica» de debò, amb una finestra de mentida
    global.window = { Textos: T, Taula, Figures, Resposta: require('../js/motor/resposta.js') };
    for (const f of ['comu', 'endevina', 'explica']) require(`../js/ui/${f}.js`);
    const { Endevina, Explica } = global.window;
    const Lector = require('../js/motor/lector.js');
    const X = T.endevina;
    const mal = [];
    let n = 0;
    for (const p of PARELLES)
        p.endevina.endevinalles.forEach((q, i) => {
            const tancat = Endevina.html(p, { i, tria: null });
            if (/class="actors|escenari obert/.test(tancat)) mal.push(`${p.id} ${i}: qui parla ja és a la pàgina amb el teló tancat`);
            const sol = Taula.solucio(p, q);
            const compleix = k => (k === 2 ? [0, 1] : k < 2 ? [k] : []); // qui diu l'alumne que ho compleix
            for (let tria = 0; tria < (q.smm ? 3 : 4); tria++) {
                n++;
                const h = Endevina.html(p, { i, tria });
                // calculat a part del codi: del tot si és el mateix; en part si coincideixen en algú
                const comu = !q.smm && compleix(tria).some(k => compleix(sol).includes(k));
                const com = tria === sol ? 'si' : comu ? 'mig' : 'no';
                const paraula = T.omple(X[com], { x: '' }).trim();
                const diu = h.match(/id="qui">([^<]+)</)[1];
                if (!h.includes(`class="escenari obert ${com}"`)) mal.push(`${p.id} ${i} tria ${tria}: el teló no s'obre com toca (${com})`);
                if (!diu.startsWith(paraula)) mal.push(`${p.id} ${i} tria ${tria}: «${diu}» no comença amb «${paraula}»`);
                if (/class="llum"/.test(h) !== (com === 'si')) mal.push(`${p.id} ${i} tria ${tria}: la llum és només per al «Sí»`);
                // qui havia triat i no era ho diu ell mateix, i amb rigor: «Jo no!» o «Jo només de vegades!»
                if (com === 'no' && !q.smm) {
                    const v = tria < 2 ? Taula.valor(p, q, tria) : 'N';
                    const esperat = tria === 2 ? X.nosaltresNo : v === 'V' ? X.joNoSempre : X.joNo;
                    if (v === 'S' || !h.includes(`class="dita">${esperat}<`)) mal.push(`${p.id} ${i} tria ${tria}: hauria de dir «${esperat}»`);
                }
            }
        });
    ok(`${n} tries: el teló, la paraula i qui treu el cap diuen com ha anat`, !mal.length, mal.slice(0, 6).join('\n        '));
    eq('tres paraules diferents', new Set([X.si, X.mig, X.no]).size, 3);
    const estils = fs.readFileSync(path.join(ARREL, 'css', 'parelles.css'), 'utf8');
    ok('tres maneres d’obrir-se als estils', ['.obert .meitat', '.mig .meitat.dreta', '.no .meitat'].every(s => estils.includes(s + ' {')) && new Set(['.obert .meitat', '.mig .meitat.dreta', '.no .meitat'].map(s => estils.split(s + ' {')[1].split('}')[0].trim())).size === 3);

    const malament = [];
    for (const p of PARELLES)
        for (const [frase, bona] of [[p.explica.model, true], ['Són dues figures de geometria.', false]])
            for (const intents of [0, 1, 2, 3, 4]) {
                const r = Lector.llegeix(frase, p);
                const h = Explica.html(p, { text: frase, intents, r, model: false, comparat: false, fet: bona }, () => '?');
                if (h.includes('data-model') !== (!bona && intents >= 3)) malament.push(`${p.id}: «${frase}», ${intents} intents`);
                if (h.includes(T.explica.model)) malament.push(`${p.id}: la solució surt sense demanar-la`);
            }
    ok('la solució dels llibres de text: només després de tres frases que no ho expliquen', !malament.length, malament.join(' · '));
    delete global.window;
}

finish('PARELLES');
