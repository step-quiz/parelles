/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: tests/parelles.test.js
 * ROL: Les dades de cada parella i els dibuixos:
 *   1. El catàleg i els fitxers de data/parelles/ quadren.
 *   2. Cada taula de trets és coherent, i qui parla a cada endevinalla surt de la taula.
 *   3. Els reptes: el valor bo hi és, no és el de sortida, i els nombres dels textos i dels
 *      dibuixos es tornen a calcular aquí (independentment del codi), a partir de l'SVG.
 *   3 bis, 3 ter i 3 quater. El mateix amb els dibuixos del lot 2 i del lot 3.
 *   4. Els dibuixos: SVG ben format per a tots els valors; el costat dels rombes no canvia.
 *   5. Textos curts (com a molt 40 paraules).
 *   6. No recorda un examen: cap comptador, cap nota, cap «Correcte».
 *   6 bis. La longitud és de la circumferència, no del cercle.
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
        eq(`${p.id}: el títol del catàleg és el de la parella`, (c.a + ' ' + c.b).toLowerCase(), (p.titol || [p.A.nom, p.B.nom]).join(' i '));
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

suite('3 bis. La geometria del lot 2, mesurada als dibuixos');
{
    // una parella que encara diu «Aviat» no té textos: només se'n miren els dibuixos
    const P = id => PARELLES.find(p => p.id === id);
    const textos = (id, f) => !P(id) || f(P(id));
    const valors = r => Array.from({ length: (r.max - r.min) / r.pas + 1 }, (_, i) => r.min + i * r.pas);
    const mou = (id, v) => { const p = P(id), r = p.mira.repte; return Figures.repte(r.dibuix, v, p.A.to, p.B.to, r.bo.includes(v)); };
    const diu = (id, v) => { const r = P(id).mira.repte, t = (r.trams || []).find(x => v <= x.fins); return T.omple(r.bo.includes(v) ? r.fet : t ? t.diu : r.diu, Figures.dades(r.dibuix, v)); };
    const pols = (s, cl) => [...s.matchAll(new RegExp(`<polygon class="${cl}" points="([^"]+)"`, 'g'))].map(m => m[1].split(' ').map(q => q.split(',').map(Number)));
    const lins = (s, cl) => [...s.matchAll(new RegExp(`<line class="${cl}" x1="([^"]+)" y1="([^"]+)" x2="([^"]+)" y2="([^"]+)"`, 'g'))].map(m => m.slice(1).map(Number));
    const cers = (s, cl) => [...s.matchAll(new RegExp(`<circle class="${cl}" cx="([^"]+)" cy="([^"]+)" r="([^"]+)"`, 'g'))].map(m => m.slice(1).map(Number));
    const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const llarg = l => Math.hypot(l[0] - l[2], l[1] - l[3]);
    const costats = Q => Q.map((p, i) => d(p, Q[(i + 1) % Q.length]));
    const angles = Q => Q.map((p, i) => { const q = Q[(i + 1) % Q.length], w = Q[(i + Q.length - 1) % Q.length]; return (Math.acos(((q[0] - p[0]) * (w[0] - p[0]) + (q[1] - p[1]) * (w[1] - p[1])) / (d(p, q) * d(p, w))) * 180) / Math.PI; });
    const quasi = (a, b, e = 0.05) => Math.abs(a - b) <= e;
    const u = x => String(Math.round(x * 10) / 10).replace('.', ',');
    const nums = s => (s.match(/\d+(?:,\d+)?/g) || []).map(x => Number(x.replace(',', '.')));
    const cada = (id, nom, f) => { if (!P(id)) return; const mal = valors(P(id).mira.repte).filter(v => !f(v, mou(id, v), diu(id, v))); ok(`${id}: ${nom}`, !mal.length, 'falla amb ' + mal.join(', ')); };

    cada('circumferencia-ellipse', 'la corda fa 10 cm, els claus són els focus i el text diu el diàmetre curt', (v, s, t) => {
        const k = 18, c = lins(s, 'fil'), e = /<ellipse class="traç"[^>]*rx="([^"]+)" ry="([^"]+)"/.exec(s), b = Math.sqrt(100 - v * v);
        return quasi((llarg(c[0]) + llarg(c[1])) / k, 10) && quasi((c[1][0] - c[0][0]) / k, v) && quasi((2 * e[1]) / k, 10) && quasi((2 * e[2]) / k, b) && (v === 0 || t.includes(u(b) + ' cm'));
    });
    cada('altura-costat', 'altura, 4 cm; base, 6 cm; el costat fa el que diu i només és mínim quan és perpendicular', (v, s, t) => {
        const k = 30, l = [...lins(s, 'fort'), ...lins(s, 'fort gros')].map(llarg).map(x => x / k), b = llarg(lins(s, 'base-tri')[0]) / k, c = Math.hypot(4, v);
        return quasi(b, 6) && l.some(x => quasi(x, 4)) && l.some(x => quasi(x, c)) && (v === 0 ? t.includes('tots dos fan 4 cm') && c === 4 : c > 4 && t.includes(u(c) + ' cm') && t.includes('uns ') === !quasi(c * 10, Math.round(c * 10), 1e-9)) && s.includes('12 cm²');
    });
    cada('hexagon-regular-irregular', 'els sis costats són iguals, els angles són els que diu i sumen 720°', (v, s, t) => {
        const Q = pols(s, 'f0')[0], c = costats(Q), a = angles(Q), b = 180 - v / 2;
        return Q.length === 6 && Math.max(...c) - Math.min(...c) < 0.05 && a.filter(x => quasi(x, v, 0.1)).length === (v === 120 ? 6 : 2) && a.filter(x => quasi(x, b, 0.1)).length === (v === 120 ? 6 : 4) && 2 * v + 4 * b === 720 && (v === 120 || (t.includes(v + '°') && t.includes(b + '°')));
    });
    cada('longitud-circumferencia-area-cercle', 'els nombres surten de 2πr i πr², i les barres comparen amb el cercle de 2 cm', (v, s, t) => {
        const x = nums(t), xs = v === 4 || (x[0] === Number(u(2 * Math.PI * v).replace(',', '.')) && x[1] === Number(u(Math.PI * v * v).replace(',', '.')));
        return xs && s.includes('circumferència: × ' + u(v / 2)) && s.includes('àrea del cercle: × ' + String((v * v) / 4).replace('.', ',')) && quasi(cers(s, 'traç')[0][2] / cers(s, 'primer')[0][2], v / 2, 0.01);
    });
    cada('circumferencia-cercle', 'el punt és a la distància que diu, i el text diu si és dins, a la vora o fora', (v, s, t) => {
        const R = cers(s, 'traç')[0], p = cers(s, 'punt-mou(?: fet)?')[0], k = R[2] / 5;
        return quasi(d(p, R) / k, v, 0.01) && (v === 5 ? t.includes('és un punt de la circumferència') : /no és un punt de la circumferència/i.test(t)) && /(?<!tampoc no )és un punt del cercle/i.test(t) === v <= 5;
    });
    cada('cub-ortoedre', 'la base fa 4 × 4 i l’altura, v; només és un cub quan totes les arestes són iguals', (v, s, t) => {
        const Q = pols(s, 'f0')[0], c = costats(Q), k = c[0] / 4;
        return quasi(c[1] / k, v, 0.01) && (v === 4 ? /és un cub\.$/.test(t) : t.includes(`arestes laterals fan ${v} cm`) && /no és un cub/.test(t));
    });
    cada('area-volum', '4 × 3 × v cubs, i el text diu el volum', (v, s, t) => s.includes(`volum: ${4 * 3 * v} cm³`) && nums(t).includes(12 * v) && pols(s, 'f0').length === 1 && lins(s, 'junta').length === 2 * 3 + 2 * (v - 1) + 2 * 2);
    if (P('prisma-piramide')) ok('prisma-piramide: 100 % és un prisma, 0 % una piràmide i, entremig, cap de les dues coses', /és un prisma\./.test(diu('prisma-piramide', 100)) && /és una piràmide\./.test(diu('prisma-piramide', 0)) && valors(P('prisma-piramide').mira.repte).filter(v => v && v < 100).every(v => /ni un prisma ni una piràmide/.test(diu('prisma-piramide', v))));
    if (P('aresta-costat')) {
        // sis quadrats: 24 costats; cinc plecs n'ajunten 10; un cub, 12 arestes
        const r = P('aresta-costat').mira.repte;
        ok('aresta-costat: 24 costats, 14 de lliures amb cinc plecs, i 12 arestes', r.text.includes(6 * 4 + ' costats') && lins(mou('aresta-costat', 25), 'plec').length === 5 && r.diu.includes(24 - 2 * 5 + ' costats') && r.fet.includes(24 / 2 + ' arestes'));
        // tancat, els sis quadrats només ocupen els vuit vèrtexs d'un cub
        const vs = new Set(pols(mou('aresta-costat', 90), 'f\\d cartro').flat().map(p => p.map(x => Math.round(x)).join()));
        eq('aresta-costat: quan es tanca, només queden vuit vèrtexs', vs.size, 8);
    }

    const D = (nom, id) => Figures.dibuix(nom, ...CATALEG.find(c => c.id === id).tons);
    {
        const G = [...Figures.gran('hexagonIrregular', 'h-vermell').matchAll(/>(\d+)°</g)].map(m => Number(m[1])), Q = pols(Figures.gran('hexagonIrregular', 'h-vermell'), 'f0')[0];
        ok('l’hexàgon irregular: sis angles diferents que sumen 720°, i cap parella de costats iguals', G.reduce((a, b) => a + b) === 720 && new Set(G).size === 6 && angles(Q).every((a, i) => quasi(a, G[i], 0.05)) && new Set(costats(Q).map(x => x.toFixed(1))).size === 6, G.join(' '));
        const E = pols(D('equiangular', 'hexagon-regular-irregular'), 'f1'), e = E[0].length === 6 && costats(E[0]).sort((a, b) => a - b);
        ok('equiangular: els sis angles fan 120° i els costats, 1, 2, 3, 4, 5 i 6 cm', E.length === 1 && angles(E[0]).every(a => quasi(a, 120, 0.05)) && e.every((x, i) => quasi(x / e[0], i + 1, 0.01)) && [...D('equiangular', 'hexagon-regular-irregular').matchAll(/>(\d)( cm)?</g)].map(m => m[1]).sort().join('') === '123456' && textos('hexagon-regular-irregular', p => p.mira.solapes[1].r.includes('1, 2, 3, 4, 5 i 6 cm')));
        // cada hexagon partit en quatre triangles: no se'n perd cap tros, i l'irregular és el de la targeta
        const area = Q => Math.abs(Q.reduce((s, p, i) => s + p[0] * Q[(i + 1) % Q.length][1] - Q[(i + 1) % Q.length][0] * p[1], 0)) / 2;
        const q4 = pols(D('quatreTriangles', 'hexagon-regular-irregular'), 'f\\d junt'), vora4 = t => [t[0][0], t[0][1], ...t.slice(1).map(x => x[1]), t[3][2]].filter((p, i, l) => l.findIndex(z => z.join() === p.join()) === i);
        const H4 = [q4.slice(0, 4), q4.slice(4)].map(t => [t, vora4(t)]);
        ok('quatreTriangles: els quatre triangles omplen cada hexàgon, i els costats o els angles diuen quin és regular', q4.length === 8 && H4.every(([t, h]) => h.length === 6 && quasi(t.map(area).reduce((a, b) => a + b), area(h), 0.5) && t.every(x => quasi(angles(x).reduce((a, b) => a + b), 180, 0.01))) && costats(H4[0][1]).every((x, i, l) => quasi(x, l[0], 0.05)) && angles(H4[1][1]).map(Math.round).sort().join() === G.slice().sort().join() && [...D('quatreTriangles', 'hexagon-regular-irregular').matchAll(/>180°</g)].length === 8);
        const H = pols(D('tresHexagons', 'hexagon-regular-irregular'), 'f0');
        ok('tresHexagons: tots tenen els costats iguals, i només el del mig els angles', H.length === 3 && H.every(q => Math.max(...costats(q)) - Math.min(...costats(q)) < 0.05) && H.map(q => Math.max(...angles(q)) - Math.min(...angles(q)) < 0.1).join() === 'false,true,false');
        const [R, I] = pols(D('compas', 'hexagon-regular-irregular'), 'f1').map(costats), r = cers(D('compas', 'hexagon-regular-irregular'), 'traç-fi')[0][2];
        ok('compas: amb l’obertura igual que el radi, sis costats iguals; si és més petita, cinc de curts i l’últim, més llarg', R.length === 6 && R.every(x => quasi(x, r, 0.1)) && I.length === 6 && I.slice(0, 5).every(x => quasi(x, I[0], 0.1) && x < r) && I[5] > r);
    }
    {
        // els 11 desenvolupaments: diferents (també girats i capgirats) i tots es dobleguen en un cub
        let X;
        Figures.afegeix(E => { X = E; });
        const cel = x => x.split('/').flatMap((l, j) => [...l].map((c, i) => (c === '#' ? [i, j] : null))).filter(Boolean);
        const norm = c => { const m = Math.min(...c.map(p => p[0])), n = Math.min(...c.map(p => p[1])); return c.map(([x, y]) => [x - m, y - n].join()).sort().join(' '); };
        const canon = c => { const r = []; for (let f = 0; f < 2; f++) { for (let k = 0; k < 4; k++) { c = c.map(([x, y]) => [-y, x]); r.push(norm(c)); } c = c.map(([x, y]) => [-x, y]); } return r.sort()[0]; };
        const plega = c => {
            const S = new Set(c.map(String)), neg = v => v.map(a => -a), vist = { [c[0]]: [[0, 0, 1], [1, 0, 0], [0, 1, 0]] }, cua = [c[0]];
            while (cua.length) {
                const p = cua.pop(), [n, a, b] = vist[p];
                for (const [q, t] of [[[p[0] + 1, p[1]], [a, neg(n), b]], [[p[0] - 1, p[1]], [neg(a), n, b]], [[p[0], p[1] + 1], [b, a, neg(n)]], [[p[0], p[1] - 1], [neg(b), a, n]]]) if (S.has(String(q)) && !vist[q]) { vist[q] = t; cua.push(q); }
            }
            return new Set(Object.values(vist).map(t => t[0].map(a => a + 0).join())).size === 6;
        };
        const poques = [0, 1].map(t => X.cares3(3, 1, 1, t, 0).length); // piràmide i prisma de base triangular
        ok('prisma-piramide: la piràmide amb menys cares en té 4, i el prisma amb menys cares, 5', poques.join() === '4,5' && [...D('poquesCares', 'prisma-piramide').matchAll(/>(\d) cares</g)].map(m => m[1]).join() === '4,5' && textos('prisma-piramide', p => /triangular té quatre cares\. .*prisma sempre té cinc cares o més/.test(p.endevina.final.r)));
        const L = X.XARXES.map(cel);
        ok('cub-ortoedre: onze desenvolupaments diferents, i tots tanquen un cub', L.length === 11 && L.every(c => c.length === 6 && plega(c)) && new Set(L.map(canon)).size === 11);
        const ar = X.PILOTA, k = p => p.map(a => Math.round(a * 1000)).join(), aristes = new Set(ar.flatMap(c => c.map((p, i) => [k(p), k(c[(i + 1) % c.length])].sort().join('|'))));
        ok('aresta-costat: la pilota té 12 pentàgons, 20 hexàgons i 90 costures', ar.filter(c => c.length === 5).length === 12 && ar.filter(c => c.length === 6).length === 20 && aristes.size === 90 && textos('aresta-costat', p => p.mira.solapes[1].r.includes('90')));
    }
    {
        const caixa = (a, b, c) => [a * b * c, 2 * (a * b + b * c + a * c)];
        const txts = s => [...s.matchAll(/>([^<>]+)<\/text>/g)].map(m => m[1]);
        const [c, b] = [caixa(2, 2, 2), caixa(7, 1, 1)];
        eq('area-volum: el cub i la barra', txts(D('cubIbarra', 'area-volum')).join(' '), [c, b].map(([v, a]) => `${v} cm³ ${a} cm²`).join(' '));
        ok('area-volum: més volum però menys àrea, i tallar un cub en vuit multiplica l’àrea per 2', c[0] > b[0] && c[1] < b[1] && 8 * caixa(1, 1, 1)[1] === 2 * c[1] && textos('area-volum', p => p.endevina.final.r.includes(`${c[1]} cm²`) && p.endevina.final.r.includes(`${8 * caixa(1, 1, 1)[1]} cm²`)));
        // les dues figures grans: un rectangle i un ortoedre, amb la mateixa base de 4 × 3 (no un quadrat i un cub, que es confondrien amb la unitat)
        const qs = [...Figures.gran('areaQuadrats', 'h-verd', true).matchAll(/<rect class="f[01]" x="(\d+)" y="(\d+)" width="(\d+)"/g)].map(m => m.slice(1).map(Number)), cols = new Set(qs.map(r => r[0])).size, files = new Set(qs.map(r => r[1])).size;
        const sv = Figures.gran('volumCubs', 'h-mar', true), fv = costats(pols(sv, 'f0')[0]);
        ok('area-volum: un rectangle de 4 × 3 quadrats petits i un ortoedre de 4 × 3 × 2 cubs petits', qs.length === 12 && cols === 4 && files === 3 && quasi(fv[0] / fv[1], 2, 0.001) && lins(sv, 'junta').length === 2 * 3 + 2 * 1 + 2 * 2);
        const [t, q] = [caixa(5, 10, 20), caixa(10, 10, 10)];
        ok('cub-ortoedre: dues capses d’1 litre, i el cub necessita menys cartró', t[0] === 1000 && q[0] === 1000 && txts(D('litre', 'cub-ortoedre')).join(' ') === `1 L ${t[1]} cm² 1 L ${q[1]} cm²` && textos('cub-ortoedre', p => p.endevina.final.r.includes(q[1] + ' cm²')));
        ok('cub-ortoedre: tres ortoedres amb vuit cubs', [[8, 1, 1], [4, 2, 1], [2, 2, 2]].every(x => x[0] * x[1] * x[2] === 8 && textos('cub-ortoedre', p => p.mira.solapes[0].r.includes(x.join(' × ')))));
        eq('prisma-piramide: arestes d’una piràmide de base 3, 4 i 5', txts(D('tresBases', 'prisma-piramide')).join(' '), [3, 4, 5].map(m => 2 * m + ' arestes').join(' '));
        ok('longitud-circumferencia-area-cercle: 1 m de corda separa uns 16 cm; una plaça de 10 m de radi, entre 62 m i 63 m', Math.round(100 / (2 * Math.PI)) === 16 && Math.round(20 * Math.PI) === 63 && textos('longitud-circumferencia-area-cercle', p => p.endevina.final.r.includes('16 cm') && p.endevina.endevinalles[2].per.includes(`entre ${Math.floor(20 * Math.PI)} m i ${Math.ceil(20 * Math.PI)} m`)));
        // la franja entre la corda i la Terra, amb el radi de l'equador: 2πR·h + πh², amb h = 1/(2π) m
        const hT = 1 / (2 * Math.PI), franja = (Math.PI * ((6378137 + hT) ** 2 - 6378137 ** 2)) / 1e6;
        ok(`longitud-circumferencia-area-cercle: 1 m de corda afegeix ${franja.toFixed(2)} km², més de 6 i menys de 7`, franja > 6 && franja < 7 && textos('longitud-circumferencia-area-cercle', p => p.endevina.final.r.includes('més de 6 km²')) && D('cordaTerra', 'longitud-circumferencia-area-cercle').includes('de 6 km²'));
        const pi = D('mateixPi', 'longitud-circumferencia-area-cercle'), am = [...pi.matchAll(/<rect class="[^"]+" x="[^"]+" y="[^"]+" width="([^"]+)"/g)].map(m => Number(m[1])), Rs = cers(pi, 'traç').map(c => c[2]);
        ok('mateixPi: la longitud desplegada fa π diàmetres a totes dues circumferències, i l’una és el doble que l’altra', am.length === 8 && Rs[1] === 2 * Rs[0] && [0, 1].every(k => quasi(am.slice(4 * k, 4 * k + 4).reduce((a, b) => a + b) / (2 * Rs[k]), Math.PI, 0.001)));
        ok('altura-costat: el rectangle inclinat, 6 · 2 = 12 cm²', txts(D('barres', 'altura-costat')).join(' ') === 'altura: 4 cm 24 cm² altura: 2 cm 12 cm²');
        // el triangle de la conclusió: 5, 5 i 6 cm, i altura de 4 cm. El de la solapa: base, 10 cm; costats, 13 cm; altura, 12 cm
        const alt = (a, b) => Math.sqrt(a * a - (b / 2) ** 2), n5 = [5 + 5 + 6, (6 * alt(5, 6)) / 2], q5 = D('perimetreArea', 'altura-costat'), cs = costats(pols(q5, 'traç')[0]);
        ok('altura-costat: 5 + 5 + 6 = 16 cm de perímetre i (6 · 4) : 2 = 12 cm² d’àrea', n5.join() === '16,12' && quasi(cs[0] / cs[1], 6 / 5, 0.001) && quasi(cs[1], cs[2], 0.001) && q5.includes('perímetre: 16 cm') && q5.includes('àrea: 12 cm²') && textos('altura-costat', p => p.mira.relacio.punts[0].detall.includes('5 + 5 + 6 = 16 cm') && p.mira.relacio.punts[1].detall.includes('(6 · 4) : 2 = 12 cm²')));
        const g5 = pols(D('alturaLlarga', 'altura-costat'), 'fons-figura')[0], h5 = lins(D('alturaLlarga', 'altura-costat'), 'fort').map(llarg)[0];
        ok('altura-costat: una altura més llarga que la base, però no que els costats', alt(13, 10) === 12 && quasi(h5 / costats(g5)[0], 12 / 10, 0.001) && quasi(h5 / costats(g5)[1], 12 / 13, 0.001) && textos('altura-costat', p => /base fa 10 cm, l’altura fa 12 cm i els altres dos costats fan 13 cm/.test(p.mira.solapes[0].r)));
    }
}

suite('3 ter. La geometria del lot 3, mesurada als dibuixos');
{
    const P = id => PARELLES.find(p => p.id === id);
    const textos = (id, f) => !P(id) || f(P(id));
    const valors = r => Array.from({ length: (r.max - r.min) / r.pas + 1 }, (_, i) => r.min + i * r.pas);
    const mou = (id, v) => { const p = P(id), r = p.mira.repte; return Figures.repte(r.dibuix, v, p.A.to, p.B.to, r.bo.includes(v)); };
    const diu = (id, v) => { const r = P(id).mira.repte, t = (r.trams || []).find(x => v <= x.fins); return T.omple(r.bo.includes(v) ? r.fet : t ? t.diu : r.diu, Figures.dades(r.dibuix, v)); };
    const punts = t => t.split(' ').map(q => q.split(',').map(Number));
    const pols = (s, cl) => [...s.matchAll(new RegExp(`<polygon class="${cl}" points="([^"]+)"`, 'g'))].map(m => punts(m[1]));
    const lins = (s, cl) => [...s.matchAll(new RegExp(`<line class="${cl}" x1="([^"]+)" y1="([^"]+)" x2="([^"]+)" y2="([^"]+)"`, 'g'))].map(m => m.slice(1).map(Number)).map(l => [[l[0], l[1]], [l[2], l[3]]]);
    const cers = (s, cl) => [...s.matchAll(new RegExp(`<circle class="${cl}" cx="([^"]+)" cy="([^"]+)" r="([^"]+)"`, 'g'))].map(m => m.slice(1).map(Number));
    const txts = s => [...s.matchAll(/>([^<>]+)<\/text>/g)].map(m => m[1]);
    const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const costats = Q => Q.map((p, i) => d(p, Q[(i + 1) % Q.length]));
    const angle = (q, p, w) => (Math.acos(Math.max(-1, Math.min(1, ((q[0] - p[0]) * (w[0] - p[0]) + (q[1] - p[1]) * (w[1] - p[1])) / (d(p, q) * d(p, w))))) * 180) / Math.PI;
    const angles = Q => Q.map((p, i) => angle(Q[(i + 1) % Q.length], p, Q[(i + Q.length - 1) % Q.length]));
    const area = Q => Math.abs(Q.reduce((s, p, i) => s + p[0] * Q[(i + 1) % Q.length][1] - Q[(i + 1) % Q.length][0] * p[1], 0)) / 2;
    const quasi = (a, b, e = 0.05) => Math.abs(a - b) <= e;
    const iguals = (l, e = 0.05) => Math.max(...l) - Math.min(...l) <= e;
    const recta = (p, a, b) => Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / d(a, b); // distància d'un punt a una recta
    const u = x => String(Math.round(x * 10) / 10).replace('.', ',');
    const nums = s => (s.match(/\d+(?:,\d+)?/g) || []).map(x => Number(x.replace(',', '.')));
    const cada = (id, nom, f) => { if (!P(id)) return; const mal = valors(P(id).mira.repte).filter(v => !f(v, mou(id, v), diu(id, v))); ok(`${id}: ${nom}`, !mal.length, 'falla amb ' + mal.join(', ')); };
    const tons = id => CATALEG.find(c => c.id === id).tons;
    const D = (nom, id) => Figures.dibuix(nom, ...tons(id));
    const G = (nom, h) => Figures.gran(nom, h);
    // quina mena de paral·lelogram és
    const mena = Q => { const c = costats(Q), a = angles(Q), r = a.every(x => quasi(x, 90, 0.3)); if (!quasi(c[0], c[2], 0.1) || !quasi(c[1], c[3], 0.1)) return 'cap'; return r ? (quasi(c[0], c[1], 0.1) ? 'quadrat' : 'rectangle') : quasi(c[0], c[1], 0.1) ? 'rombe' : 'inclinat'; };

    // ── Els reptes
    cada('quadrat-rectangle', 'el rectangle fa v × 4 cm, i els angles de les diagonals són els que diu', (v, s, t) => {
        const Q = pols(s, 'f0')[0], c = costats(Q), k = c[1] / 4, l = lins(s, 'diagonal forta'), a = angle(l[0][0], [(l[0][0][0] + l[0][1][0]) / 2, (l[0][0][1] + l[0][1][1]) / 2], l[1][0]), dos = [a, 180 - a].map(Math.round).sort((x, y) => x - y);
        return mena(Q) === (v === 4 ? 'quadrat' : 'rectangle') && quasi(c[0] / k, v, 0.01) && (v === 4 ? /és un quadrat\.$/.test(t) && quasi(a, 90, 0.01) : nums(t).join() === [...dos, 4, v].join() && txts(s).includes(dos[0] + '°'));
    });
    cada('equilater-isosceles', 'dues barres de 5 cm, i el tercer costat i els angles són els que diu', (v, s, t) => {
        const Q = pols(s, 'f2')[0], c = costats(Q), k = c[1] / 5, a = angles(Q), b = (180 - v) / 2;
        return quasi(c[1], c[2], 0.05) && quasi(a[2], v, 0.05) && quasi(a[0], b, 0.05) && quasi(a[1], b, 0.05) && (v === 60 ? quasi(c[0], c[1], 0.05) && /és un triangle equilàter\.$/.test(t) : t.includes('uns ' + u(c[0] / k) + ' cm') && t.includes(`un fa ${v}°`) && t.includes(`fan ${b}°`) && !quasi(c[0], c[1], 1));
    });
    cada('radi-diametre', 'dos radis de 5 cm, i la distància entre les puntes és la que diu', (v, s, t) => {
        const l = lins(s, 'seg'), k = d(...l[0]) / 5, c = d(l[0][1], l[1][1]) / k, a = angle(l[0][1], l[0][0], l[1][1]);
        return quasi(d(...l[1]) / k, 5, 0.01) && quasi(a, v > 180 ? 360 - v : v, 0.1) && (v === 180 ? quasi(c, 10, 0.01) && t.includes('5 + 5 = 10 cm') : t.includes(`${v}°`) && t.includes((quasi(c * 10, Math.round(c * 10), 1e-2) ? 'mesura ' : 'mesura uns ') + u(c) + ' cm'));
    });
    cada('diametre-corda', 'la corda és a la distància que diu i fa el que diu', (v, s, t) => {
        const [x, y, r] = cers(s, 'blanc')[0], l = lins(s, 'seg')[0], k = r / 5;
        return l.every(p => quasi(d(p, [x, y]), r, 0.05)) && quasi(recta([x, y], ...l) / k, Math.abs(v), 0.01) && (v === 0 ? t.includes('10 cm') && quasi(d(...l) / k, 10, 0.01) : t.includes(`${Math.abs(v)} cm del centre`) && t.includes(u(d(...l) / k) + ' cm') && t.includes('uns ') === ![3, 4].includes(Math.abs(v)));
    });

    // ── Les figures grans
    ok('quadrat i rectangle, a la mateixa escala: 4 × 4 i 6 × 4', (([q, r]) => mena(q) === 'quadrat' && mena(r) === 'rectangle' && quasi(costats(r)[0] / costats(q)[0], 6 / 4, 0.001) && quasi(costats(r)[1], costats(q)[1], 0.01))(['quadratMides', 'rectangle'].map(n => pols(G(n, 'h-blau'), 'f0')[0])));
    ok('equilàter de 4 cm i isòsceles de 3, 5 i 5 cm, a la mateixa escala', (([e, i]) => iguals(costats(e)) && angles(e).every(a => quasi(a, 60, 0.05)) && [3, 5, 5].every((x, k) => quasi(costats(i)[k] / (costats(e)[0] / 4), x, 0.01)))(['equilater', 'isosceles'].map(n => pols(G(n, 'h-indi'), 'f0')[0])));
    ok('l’escalè té els tres costats diferents; el trapezi rectangle, dos angles rectes', (() => {
        const e = costats(pols(G('escale', 'h-mar'), 'f0')[0]).map(Math.round), r = angles(pols(G('trapeziRectangle', 'h-taronja'), 'f0')[0]);
        return new Set(e).size === 3 && r.filter(a => quasi(a, 90, 0.01)).length === 2;
    })());
    ok('radi, diàmetre i corda: 3 i 6 cm; i, amb 5 cm de radi, 10 i 8 cm', (() => {
        const seg = n => d(...lins(G(n, 'h-verd'), 'seg')[0]), c = lins(G('corda', 'h-ambre'), 'seg')[0], x = cers(G('corda', 'h-ambre'), 'guia-punt')[0];
        return quasi(seg('diametreMida') / seg('radiMida'), 2, 0.001) && quasi(seg('corda') / seg('diametre'), 8 / 10, 0.001) && quasi(recta(x, ...c) / (seg('diametre') / 2), 3 / 5, 0.001);
    })());

    // ── Solapes, endevinalles i curiositats
    {
        // tots els rectangles d'una quadrícula de 2 × 2
        const q = pols(D('quadricula', 'quadrat-rectangle'), 'f2 vora-forta'), xs = [...new Set(q.flat().map(p => p[0]))].sort((a, b) => a - b), ys = [...new Set(q.flat().map(p => p[1]))].sort((a, b) => a - b);
        let r = 0, k = 0;
        for (let a = 0; a < xs.length; a++) for (let b = a + 1; b < xs.length; b++) for (let c = 0; c < ys.length; c++) for (let e = c + 1; e < ys.length; e++) { r++; if (xs[b] - xs[a] === ys[e] - ys[c]) k++; }
        ok(`quadrícula: ${k} quadrats i ${r} rectangles`, q.length === 4 && textos('quadrat-rectangle', p => p.mira.solapes[0].r.startsWith(`Hi ha ${k} quadrats: quatre de petits i un de gran. De rectangles, n’hi ha ${r}: aquests ${k} quadrats`) && p.mira.solapes[0].r.includes(`i ${r - k} rectangles més`)));
        const m = D('marc', 'quadrat-rectangle'), M = pols(m, 'traç'), dia = M.map(Q => [d(Q[0], Q[2]), d(Q[1], Q[3])]), e = costats(M[0])[0] / 68, diuen = txts(m).map(nums);
        ok('marc: els mateixos costats, i les diagonals són les que diu', mena(M[0]) === 'rectangle' && mena(M[1]) === 'inclinat' && [0, 1].every(i => quasi(costats(M[0])[i], costats(M[1])[i], 0.05)) && dia.every((l, i) => l.every((x, j) => quasi(x / e, diuen[i][j], 0.1))) && 97 ** 2 + 71 ** 2 === 2 * (68 ** 2 + 51 ** 2) && 2 * 85 ** 2 === 97 ** 2 + 71 ** 2);
        const tr = pols(D('tresRectangles', 'quadrat-rectangle'), 'f0').map(mena);
        eq('tresRectangles: només el del mig és un quadrat', tr.join(), 'rectangle,quadrat,rectangle');
        const pf = D('plegFull', 'quadrat-rectangle'), [full, resta, quad] = pols(pf, 'f1'), doblec = pols(pf, 'f0')[0];
        ok('plegFull: el costat curt cau a sobre del llarg, i el que queda és un quadrat', mena(full) === 'rectangle' && mena(quad) === 'quadrat' && quasi(costats(quad)[0], costats(full)[0], 0.01) && quasi(d(doblec[0], doblec[1]), costats(full)[0], 0.01) && quasi(angles(doblec)[1], 90, 0.01) && quasi(costats(full)[1] / costats(full)[0], 297 / 210, 0.01) && resta.length === 4);
        const pd = pols(D('plegDiagonals', 'quadrat-rectangle'), 'f1');
        ok('plegDiagonals: la meitat del rectangle', quasi(costats(pd[1])[0] * 2, costats(pd[0])[0], 0.01) && quasi(costats(pd[1])[1], costats(pd[0])[1], 0.01));
    }
    {
        // triangles isòsceles amb nou bastonets: a, a i b, amb b < 2a
        const T9 = [];
        for (let a = 1; a < 5; a++) if (9 - 2 * a > 0 && 9 - 2 * a < 2 * a) T9.push([a, a, 9 - 2 * a].join());
        const b = D('bastonets', 'equilater-isosceles'), l = lins(b, 'basto').map(x => d(...x));
        ok(`bastonets: ${T9.length} triangles (${T9.join(' i ')}), i 27 bastonets iguals`, T9.join(' ') === '3,3,3 4,4,1' && l.length === 27 && iguals(l, 0.1) && textos('equilater-isosceles', p => /dos triangles: un de 4, 4 i 1 bastonets, i un altre de 3, 3 i 3/.test(p.mira.solapes[0].r)));
        const mq = pols(D('migQuadrat', 'equilater-isosceles'), 'f0')[0], q = pols(D('migQuadrat', 'equilater-isosceles'), 'f1')[0];
        ok('migQuadrat: la meitat del quadrat té angles de 45°, 90° i 45°', quasi(area(q), 2 * area(mq), 0.1) && mena(q) === 'quadrat' && angles(mq).map(Math.round).join() === '45,90,45');
        const s60 = pols(D('seixanta', 'equilater-isosceles'), 'f1');
        ok('seixanta: tots dos són equilàters', s60.length === 2 && s60.every(t => iguals(costats(t)) && angles(t).every(a => quasi(a, 60, 0.05))) && txts(D('seixanta', 'equilater-isosceles')).filter(x => x === '60°').length === 6);
        const da = pols(D('dosArcs', 'equilater-isosceles'), 'f1').map(costats);
        ok('dosArcs: un d’equilàter i un d’isòsceles que no ho és', iguals(da[0]) && quasi(da[1][1], da[1][2], 0.05) && !quasi(da[1][0], da[1][1], 5));
        const pi = pols(D('plegIsosceles', 'equilater-isosceles'), 'f1');
        ok('plegIsosceles: la meitat del triangle', quasi(costats(pi[0])[1], costats(pi[0])[2], 0.05) && quasi(area(pi[0]), 2 * area(pi[1]), 0.1));
    }
    {
        const mo = cers(D('monedes', 'radi-diametre'), 'guia-punt'), r = cers(D('monedes', 'radi-diametre'), 'f1')[0][2] + 0.6;
        ok('monedes: sis al voltant d’una, i les que es toquen tenen els centres a dos radis', mo.length === 7 && mo.slice(1).every((p, i, l) => quasi(d(p, mo[0]), 2 * r, 0.05) && quasi(d(p, l[(i + 1) % 6]), 2 * r, 0.05)));
        const dm = cers(D('dosMides', 'radi-diametre'), 'traç-fi').map(c => c[2]);
        ok('dosMides: un radi de 5 cm i un diàmetre de 4 cm, a la mateixa escala', quasi(dm[0] / dm[1], 5 / 2, 0.001) && txts(D('dosMides', 'radi-diametre')).join() === '5 cm,4 cm' && textos('radi-diametre', p => /gran fa 5 cm, i el diàmetre de la petita fa 4 cm/.test(p.endevina.endevinalles[4].per)));
        const ll = D('llibres', 'radi-diametre'), plat = cers(ll, 'f2')[0], ds = lins(ll, 'marca-text prima')[0];
        ok('llibres: la distància entre els llibres és el diàmetre del plat', quasi(d(...ds), 2 * plat[2], 0.01));
        const pc = D('plegCercle', 'radi-diametre'), cs = cers(pc, 'f2'), pl = lins(pc, 'seg prim');
        ok('plegCercle: cada plec passa pel centre', pl.length === 3 && pl.every((l, i) => recta(cs[i ? 1 : 0], ...l) < 0.05));
    }
    {
        const talla = (a, b) => { // on es tallen dos segments
            const [p, q] = a, [r, t] = b, n = (q[0] - p[0]) * (t[1] - r[1]) - (q[1] - p[1]) * (t[0] - r[0]), k = ((r[0] - p[0]) * (t[1] - r[1]) - (r[1] - p[1]) * (t[0] - r[0])) / n;
            return [p[0] + k * (q[0] - p[0]), p[1] + k * (q[1] - p[1])];
        };
        const pz = D('pizza', 'diametre-corda'), cr = cers(pz, 'f0'), tl = lins(pz, 'tall-pizza');
        const trossos = [0, 1].map(i => { const l = tl.slice(3 * i, 3 * i + 3), x = [talla(l[0], l[1]), talla(l[1], l[2]), talla(l[0], l[2])], dif = x.filter((p, k) => x.findIndex(q => d(p, q) < 0.1) === k); return x.every(p => d(p, cr[i]) < cr[i][2]) ? 1 + 3 + (dif.length === 1 ? 2 : dif.length) : 0; });
        ok(`pizza: ${trossos.join(' i ')} trossos`, trossos.join() === '6,7' && tl.slice(0, 3).every(l => recta(cr[0], ...l) < 0.05) && tl.slice(3).every(l => recta(cr[1], ...l) > 5) && txts(pz).filter(x => /^\d$/.test(x)).join('') === '1234561234567');
        const ca = D('cantonada', 'diametre-corda'), [x, y, r] = cers(ca, 'fp')[0], [p, a, b] = cers(ca, 'guia-punt'), full = pols(ca, 'paper')[0];
        ok('cantonada: la cantonada del full és un angle recte, a la circumferència, i els altres dos punts són els extrems d’un diàmetre', [p, a, b].every(q => quasi(d(q, [x, y]), r, 0.05)) && quasi(angle(a, p, b), 90, 0.05) && quasi(d(a, b), 2 * r, 0.05) && quasi(d(full[0], p), 0, 0.02) && recta(a, full[0], full[1]) < 0.05 && recta(b, full[0], full[3]) < 0.05 && d(p, a) < d(full[0], full[1]) && d(p, b) < d(full[0], full[3]));
        const sc = D('semicercle', 'diametre-corda'), pt = cers(sc, 'guia-punt');
        ok('semicercle: les dues cordes formen un angle recte', quasi(angle(pt[0], pt[2], pt[1]), 90, 0.05) && quasi(d(pt[0], pt[1]), 2 * d(pt[2], pt[3]), 0.05));
        const ci = D('cordaIradis', 'diametre-corda'), ss = lins(ci, 'seg prim'), R = cers(ci, 'fp')[0][2];
        ok('cordaIradis: les barres fan el mateix que la corda i que els dos radis', quasi(d(...ss[0]), d(...ss[3]), 0.05) && quasi(ss[5][1][0] - ss[4][0][0], 2 * R, 0.05) && d(...ss[0]) < 2 * R);
        const pk = D('plegCorda', 'diametre-corda'), pc = cers(pk, 'guia-punt'), eix = lins(pk, 'eix')[0];
        ok('plegCorda: el plec passa pel centre i és a la mateixa distància dels dos extrems', recta(pc[0], ...eix) < 0.05 && eix.every(q => quasi(d(q, pc[1]), d(q, pc[2]), 0.05)));
        const dc = D('dinsCordes', 'diametre-corda'), fora = cers(dc, 'f2'), cd = lins(dc, 'seg prim');
        eq('dinsCordes: només passen pel centre les cordes que són diàmetres', cd.map((l, i) => (recta(fora[i], ...l) < 0.05 ? 'd' : 'c')).join(''), 'ccccddd');
    }
    // ══ Segon grup del lot 3 ══
    // angles per dins, també els de més de 180°
    const interiors = Q => { const s = Math.sign(Q.reduce((x, p, i) => x + p[0] * Q[(i + 1) % Q.length][1] - Q[(i + 1) % Q.length][0] * p[1], 0)); return angles(Q).map((a, i) => { const p = Q[i], q = Q[(i + 1) % Q.length], w = Q[(i + Q.length - 1) % Q.length]; return s * ((q[0] - p[0]) * (w[1] - p[1]) - (q[1] - p[1]) * (w[0] - p[0])) < 0 ? 360 - a : a; }); };
    const graus = s => txts(s).filter(x => /^\d+°$/.test(x)).map(x => parseInt(x, 10));
    const suma = l => l.reduce((a, b) => a + b, 0);
    const entre = (a, b) => { const t = angle(a[1], a[0], [a[0][0] + b[1][0] - b[0][0], a[0][1] + b[1][1] - b[0][1]]); return Math.min(t, 180 - t); }; // l'angle entre dues rectes

    // ── Polígon convex i còncau
    cada('convex-concau', 'l’angle de baix és el que diu, i la diagonal surt quan passa de 180°', (v, s, t) => {
        const Q = pols(s, 'f0')[0], a = interiors(Q)[3], dins = lins(s, 'diagonal forta').length === 2, fora = lins(s, 'prolonga').length === 1;
        return quasi(a, v, 0.05) && quasi(suma(interiors(Q)), 360, 0.05) && t.includes(v + '°') && (v < 180 ? dins && !fora && Math.max(...interiors(Q)) < 180 && /és un polígon convex/i.test(t) : v === 180 ? !fora && /la figura és un triangle\.$/.test(t) : fora && !dins && /és un polígon còncau/i.test(t));
    });
    {
        const [X, C] = ['convex', 'concau'].map(n => G(n, 'h-mar')), [x, c] = [X, C].map(s => pols(s, 'f0')[0]);
        ok('els dos pentàgons: els angles són els que diuen, sumen 540° i només el còncau en té un de més de 180°', [[X, x], [C, c]].every(([s, Q]) => interiors(Q).every((a, i) => quasi(a, graus(s)[i], 0.05)) && suma(graus(s)) === 540) && Math.max(...graus(X)) < 180 && graus(C).filter(a => a > 180).length === 1 && textos('convex-concau', p => p.mira.cartes[0].text.includes(`fa ${Math.max(...graus(X))}°`) && p.mira.cartes[1].text.includes(`un de ${Math.max(...graus(C))}°`)));
        const tt = pols(D('tresTriangles', 'convex-concau'), 'f\\d junt');
        ok('tresTriangles: tres triangles omplen cada pentàgon', tt.length === 6 && [x, c].every((Q, k) => quasi(suma(tt.slice(3 * k, 3 * k + 3).map(area)), area(Q) * 0.92 ** 2, 3)));
        const m = pols(D('tallM', 'convex-concau'), 'f0'), num = txts(D('tallM', 'convex-concau')).filter(z => /^\d$/.test(z)).join('');
        ok('tallM: dos trossos i cinc trossos, i cada polígon continua sent el mateix', m.length === 7 && num === '1212345' && quasi(area(m[0]) + area(m[1]), area([[62, 12], [112, 30], [120, 84], [74, 112], [24, 78], [22, 36]]), 0.5) && quasi(suma(m.slice(2).map(area)), area([[0, 0], [26, 0], [66, 80], [106, 0], [132, 0], [132, 112], [106, 112], [106, 34], [66, 112], [26, 34], [26, 112], [0, 112]]), 0.5) && textos('convex-concau', p => /\bcinc\b/.test(p.mira.solapes[0].r)));
        const st = pols(D('estrella', 'convex-concau'), 'f0')[0], si = interiors(st).map(Math.round);
        ok('estrella: deu costats iguals, cinc angles de 36° i cinc de 252°', st.length === 10 && iguals(costats(st)) && si.filter(a => a === 36).length === 5 && si.filter(a => a === 252).length === 5 && textos('convex-concau', p => /deu costats/.test(p.mira.solapes[1].r) && nums(p.mira.solapes[1].r).join() === '36,252'));
        const ag = pols(D('angleGran', 'convex-concau'), 'f0');
        ok('angleGran: l’angle marcat és el més gran, i no arriba mai a 180°', ag.length === 3 && ag.every((Q, i) => quasi(Math.max(...angles(Q)), graus(D('angleGran', 'convex-concau'))[i], 0.6)));
        const gr = pols(D('grupsConvexos', 'convex-concau'), 'f0');
        ok('grupsConvexos: quatre de convexos i quatre de còncaus', gr.length === 8 && gr.map(Q => (Math.max(...interiors(Q)) < 180 ? 'x' : 'c')).join('') === 'xxxxcccc');
        // el museu: qui ho veu tot és al costat de dins de cada paret
        const mu = D('museu', 'convex-concau'), S = pols(mu, 'f2 vora-forta'), vig = cers(mu, 'guia-punt');
        const costat = (Q, p) => { const o = Math.sign(Q.reduce((z, a, i) => z + a[0] * Q[(i + 1) % Q.length][1] - Q[(i + 1) % Q.length][0] * a[1], 0)); return Q.every((a, i) => { const b = Q[(i + 1) % Q.length]; return o * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) >= 0; }); };
        const graella = Q => { const xs = Q.map(p => p[0]), ys = Q.map(p => p[1]), l = []; for (let a = Math.min(...xs) + 1; a < Math.max(...xs); a += 3) for (let b = Math.min(...ys) + 1; b < Math.max(...ys); b += 3) l.push([a, b]); return l; };
        const aDins = (Q, p) => Q.reduce((z, a, i) => { const b = Q[(i + 1) % Q.length]; return (a[1] > p[1]) !== (b[1] > p[1]) && p[0] < ((b[0] - a[0]) * (p[1] - a[1])) / (b[1] - a[1]) + a[0] ? !z : z; }, false);
        const veu = (Q, p, q) => Array.from({ length: 41 }, (_, k) => [p[0] + ((q[0] - p[0]) * k) / 40, p[1] + ((q[1] - p[1]) * k) / 40]).every((z, k) => k === 0 || k === 40 || aDins(Q, z));
        ok('museu: a la sala convexa qualsevol punt ho veu tot; a la L, el racó; a la U no n’hi ha cap, i amb dos vigilants n’hi ha prou', vig.length === 4 && graella(S[0]).filter(p => aDins(S[0], p)).every(p => costat(S[0], p)) && costat(S[1], vig[1]) && !costat(S[1], [190, 84]) && !graella(S[2]).some(p => aDins(S[2], p) && costat(S[2], p)) && graella(S[2]).filter(p => aDins(S[2], p)).every(p => veu(S[2], vig[2], p) || veu(S[2], vig[3], p)));
    }

    // ── Rectes perpendiculars i secants
    cada('secants-perpendiculars', 'l’angle entre les dues rectes és el que diu', (v, s, t) => {
        const a = lins(s, 'seg prim')[0], b = lins(s, 'seg')[0], m = Math.min(v, 180 - v);
        return quasi(entre(a, b), m, 0.05) && graus(s).sort((x, y) => x - y).join() === [m, m, 180 - m, 180 - m].join() && (v === 90 ? /també són perpendiculars\.$/.test(t) && t.includes('90°') : nums(t).join() === [m, 180 - m].join() && /no són perpendiculars/.test(t));
    });
    {
        const [P1, S1] = ['perpendicular', 'secant'].map(n => G(n, 'h-blau')), l = s => entre(lins(s, 'seg prim').pop(), lins(s, 'seg').pop());
        ok('les figures grans: quatre angles de 90°; dos de 50° i dos de 130°', quasi(l(P1), 90, 0.05) && quasi(l(S1), 50, 0.05) && graus(P1).join() === '90,90,90,90' && graus(S1).sort((a, b) => a - b).join() === '50,50,130,130' && textos('secants-perpendiculars', p => nums(p.mira.cartes[1].text).join() === '90,50,130'));
        const qa = D('quatreAngles', 'secants-perpendiculars');
        ok('quatreAngles: 50°, 130°, 50° i 130°, i un angle pla', quasi(entre(...lins(qa, 'seg prim')), 50, 0.05) && graus(qa).join() === '50,130,50,130,180');
        const ca = lins(D('carrer', 'secants-perpendiculars'), 'seg prim'), v = lins(D('carrer', 'secants-perpendiculars'), 'barra gran')[0];
        ok('carrer: el camí perpendicular fa 6 m, i el de 30°, el doble', quasi(entre(ca[0], v), 90, 0.05) && quasi(entre(ca[1], v), 30, 0.05) && quasi(d(...ca[1]) / d(...ca[0]), 2, 0.001) && ['6 m', '12 m', '30°'].every(x => txts(D('carrer', 'secants-perpendiculars')).includes(x)) && textos('secants-perpendiculars', p => /30°.*exactament el doble/.test(p.mira.solapes[1].r)));
        const dp = lins(D('dosPlecs', 'secants-perpendiculars'), 'eix');
        ok('dosPlecs: els dos plecs són perpendiculars', dp.length === 3 && quasi(entre(dp[1], dp[2]), 90, 0.05) && quasi(entre(dp[0], dp[1]), 0, 0.05));
        const es = D('escala', 'secants-perpendiculars'), tr = lins(es, 'seg prim').slice(0, 2), mu = lins(es, 'barra gran')[0];
        ok('escala: els dos travessers són perpendiculars al muntant i paral·lels entre ells', tr.every(x => quasi(entre(x, mu), 90, 0.01)) && quasi(entre(...tr), 0, 0.01));
        // les agulles: quantes vegades formen un angle recte en 12 hores, i quantes es troben
        let recte = 0, troben = 0;
        for (let k = 1; k <= 12 * 3600 * 4; k++) { const f = z => (((5.5 * z) / 240) % 360 + 360) % 360, a = f(k - 0.5), b = f(k + 0.5); if ((a < 90 && b >= 90) || (a < 270 && b >= 270)) recte++; if (b < a) troben++; }
        const ro = D('rellotge', 'secants-perpendiculars'), ag = lins(ro, 'seg prim');
        ok(`rellotge: ${recte} angles rectes i ${troben} trobades en 12 hores, i tots dos dibuixos formen un angle recte`, recte === 22 && troben === 11 && quasi(entre(ag[0], ag[1]), 90, 0.05) && quasi(entre(ag[2], ag[3]), 90, 0.05) && textos('secants-perpendiculars', p => p.endevina.final.r.includes(`sinó ${recte}`) && p.endevina.final.r.includes(`${troben} vegades`)));
        const ds = D('dinsSecants', 'secants-perpendiculars'), ln = [...lins(ds, 'traç mig'), ...lins(ds, 'traç mig ')], g1 = ln.slice(0, 7), g2 = ln.slice(7);
        eq('dinsSecants: a dins, només perpendiculars', g1.map((x, i) => (quasi(entre(x, g2[i]), 90, 0.1) ? 'p' : 's')).join(''), 'ssssppp');
    }

    // ── Figures iguals i semblants
    const prop = (a, b) => { const x = costats(a).sort((m, k) => m - k), y = costats(b).sort((m, k) => m - k); return iguals(y.map((z, i) => z / x[i]), 0.005) ? y[0] / x[0] : 0; }; // la raó, si són semblants
    cada('iguals-semblants', 'la còpia és semblant a l’original, amb la raó i les mides que diu', (v, s, t) => {
        const [o, c] = pols(s, 'f0'), l = [3, 4, 5].map(x => String((x * v) / 100).replace('.', ','));
        return quasi(prop(o, c), v / 100, 0.005) && l.every(x => t.includes(`${x} cm`)) && quasi(costats(o)[0] / costats(o)[2], 3 / 4, 0.005) && (v === 100 ? /és igual que l’original/.test(t) : /no és igual/.test(t));
    });
    {
        const [I1, S1] = ['igual', 'semblant'].map(n => pols(G(n, 'h-rosa'), 'f0'));
        ok('les figures grans: una d’igual i una altra amb els costats el doble de llargs', quasi(prop(...I1), 1, 0.005) && quasi(prop(...S1), 2, 0.005) && txts(G('igual', 'h-rosa')).join() === '3 cm,5 cm,4 cm,3 cm,5 cm,4 cm' && txts(G('semblant', 'h-indi')).join() === '3 cm,5 cm,4 cm,6 cm,10 cm,8 cm');
        const eq12 = pols(G('equivalent', 'h-verd'), 'f0 junt');
        ok('equivalent: 4 × 3 i 6 × 2 quadrets iguals', eq12.length === 24 && iguals(eq12.map(area)) && [0, 12].map(k => new Set(eq12.slice(k, k + 12).map(Q => Q[0][0])).size).join() === '4,6');
        const fo = [...D('foto', 'iguals-semblants').matchAll(/scale\(([\d.]+) ([\d.]+)\)/g)].map(m => m.slice(1).map(Number)), mf = txts(D('foto', 'iguals-semblants')).filter(x => /×/.test(x)).map(nums);
        ok('foto: les mides són les que diu', fo.length === 3 && fo.every(([a, b], i) => quasi((a * 30) / 18, mf[i][0], 0.001) && quasi((b * 20) / 18, mf[i][1], 0.001)) && mf.map(x => x.join('×')).join() === '3×2,6×2,6×4');
        const sol = [...D('foto', 'iguals-semblants').matchAll(/<ellipse class="traç-fi" cx="[\d.]+" cy="[\d.]+" rx="([\d.]+)" ry="([\d.]+)"/g)].map(m => m[1] / m[2]);
        ok('foto: el sol és una circumferència a l’original i a l’ampliada, i una el·lipse a l’estirada', sol.length === 3 && quasi(sol[0], 1, 0.01) && quasi(sol[1], 2, 0.01) && quasi(sol[2], 1, 0.01) && textos('iguals-semblants', p => /una el·lipse/.test(p.mira.solapes[0].r)));
        const pm = D('puntsMigs', 'iguals-semblants'), t4 = [...pols(pm, 'f1'), ...pols(pm, 'f0')], gr = pols(pm, 'traç mig')[0];
        ok('puntsMigs: quatre triangles iguals, i semblants al gran amb la meitat de costat', t4.length === 4 && t4.every(q => quasi(prop(gr, q), 0.5, 0.005) && quasi(area(q), area(gr) / 4, 0.5)));
        const rs = D('rectanglesSemblants', 'iguals-semblants'), big = pols(rs, 'f2'), pet = pols(rs, 'f1'), dg = lins(rs, 'radi-fort prim');
        ok('rectanglesSemblants: les diagonals coincideixen només si són semblants', big.map((q, i) => quasi(entre(dg[2 * i], dg[2 * i + 1]), 0, 0.05)).join() === 'true,false' && big.map((q, i) => { const a = costats(q), b = costats(pet[i]); return quasi(a[0] / b[0], a[1] / b[1], 0.005); }).join() === 'true,false');
        const [f4, m4] = pols(D('fullA4', 'iguals-semblants'), 'f1').map(costats), r4 = [29.7 / 21, 21 / 14.85];
        ok('fullA4: 29,7 : 21 i 21 : 14,85 són entre 1,41 i 1,42, i els dibuixos també', r4.every(x => x > 1.41 && x < 1.42) && quasi(f4[1] / f4[0], r4[0], 0.005) && quasi(m4[1] / m4[0], r4[1], 0.005) && textos('iguals-semblants', p => p.endevina.final.r.includes('entre 1,41 i 1,42 vegades')));
        const dn = pols(D('dinsSemblants', 'iguals-semblants'), 'f0');
        ok('dinsSemblants: totes tenen la mateixa forma; a dins, també la mateixa mida', dn.length === 7 && dn.every(q => prop(dn[0], q) > 0) && dn.slice(4).every(q => quasi(prop(dn[4], q), 1, 0.01)) && dn.slice(0, 4).every(q => !quasi(prop(dn[4], q), 1, 0.1)));
    }
}

suite('3 quater. La geometria de les quatre últimes parelles, mesurada als dibuixos');
{
    // una parella que encara diu «Aviat» no té dades: se'n salten totes les proves (.filter(P))
    const P = id => PARELLES.find(p => p.id === id);
    const tons = id => CATALEG.find(c => c.id === id).tons;
    const D = (nom, id) => Figures.dibuix(nom, ...tons(id));
    const valors = r => Array.from({ length: (r.max - r.min) / r.pas + 1 }, (_, i) => r.min + i * r.pas);
    const mou = (id, v) => { const p = P(id), r = p.mira.repte; return Figures.repte(r.dibuix, v, p.A.to, p.B.to, r.bo.includes(v)); };
    const diu = (id, v) => { const r = P(id).mira.repte, t = (r.trams || []).find(x => v <= x.fins); return T.omple(r.bo.includes(v) ? r.fet : t ? t.diu : r.diu, Figures.dades(r.dibuix, v)); };
    const cada = (id, nom, f) => { const mal = valors(P(id).mira.repte).filter(v => !f(v, mou(id, v), diu(id, v))); ok(`${id}: ${nom}`, !mal.length, 'falla amb ' + mal.join(', ')); };
    const lins = (s, cl) => [...s.matchAll(new RegExp(`<line class="${cl}" x1="([^"]+)" y1="([^"]+)" x2="([^"]+)" y2="([^"]+)"`, 'g'))].map(m => m.slice(1).map(Number));
    const cers = (s, cl) => [...s.matchAll(new RegExp(`<circle class="${cl}" cx="([^"]+)" cy="([^"]+)" r="([^"]+)"`, 'g'))].map(m => m.slice(1).map(Number));
    const pols = (s, cl) => [...s.matchAll(new RegExp(`<polygon class="${cl}" points="([^"]+)"`, 'g'))].map(m => m[1].split(' ').map(q => q.split(',').map(Number)));
    const rects = (s, cl) => [...s.matchAll(new RegExp(`<rect class="${cl}" x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)"`, 'g'))].map(m => m.slice(1).map(Number));
    const text = s => [...s.matchAll(/>([^<>]+)<\/text>/g)].map(m => m[1]);
    const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const quasi = (a, b, e = 0.05) => Math.abs(a - b) <= e;
    /** L'angle, en graus, de vèrtex v entre els punts p i q. */
    const angle = (v, p, q) => (Math.acos(((p[0] - v[0]) * (q[0] - v[0]) + (p[1] - v[1]) * (q[1] - v[1])) / (d(v, p) * d(v, q))) * 180) / Math.PI;
    /** L'angle que fan dues línies que surten del mateix vèrtex. */
    const entre = ([l, m]) => (d(l, m) < 0.02 ? angle(l, l.slice(2), m.slice(2)) : NaN);
    /** La distància del punt o a la recta que passa per l. */
    const aRecta = (o, l) => Math.abs((l[2] - l[0]) * (l[1] - o[1]) - (l[0] - o[0]) * (l[3] - l[1])) / d(l, l.slice(2));
    const area = Q => Math.abs(Q.reduce((s, p, i) => s + p[0] * Q[(i + 1) % Q.length][1] - Q[(i + 1) % Q.length][0] * p[1], 0)) / 2;
    const milers = x => String(x).replace(/\B(?=(\d{3})+$)/g, '.');
    let X;
    Figures.afegeix(E => { X = E; });

    // ── Angle central i angle inscrit ──
    for (const id of ['central-inscrit'].filter(P)) {
        const [c, i] = ['central', 'inscrit'].map(f => { const s = Figures.gran(f, 'h-mar'); return { s, l: lins(s, 'seg prim'), o: cers(s, 'disc')[0] }; });
        const alaVora = (p, o) => quasi(d(p, o), o[2]);
        ok('les targetes: el mateix arc; l’angle central fa 100° i l’inscrit, 50°', quasi(entre(c.l), 100) && quasi(entre(i.l), 50) && c.l.every((l, k) => quasi(d(l.slice(2), i.l[k].slice(2)), 0) && alaVora(l.slice(2), c.o)) && quasi(d(c.l[0], c.o), 0) && alaVora(i.l[0], i.o) && text(c.s).includes('100°') && text(i.s).includes('50°'));
        cada(id, 'l’angle inscrit sempre fa 50° i el central, 100°, i només amb els valors bons un costat passa pel centre', (v, s, t) => {
            const o = cers(s, 'disc')[0], l = lins(s, 'seg prim'), cen = l.filter(x => d(x, o) < 0.02), ins = l.filter(x => d(x, o) > 1);
            const passa = ins.some(x => aRecta(o, x) < 0.05);
            return quasi(entre(cen.slice(0, 2)), 100) && quasi(entre(ins), 50) && alaVora(ins[0], o) && passa === [40, 140].includes(v) && t.includes('50°') && t.includes('100°');
        });
        {
            const s = D('diametreVertex', id), o = cers(s, 'disc')[0], eix = lins(s, 'eix')[0], l = lins(s, 'seg prim'), ins = l.filter(x => d(x, o) > 1), cen = l.filter(x => d(x, o) < 0.02), q = eix.slice(2);
            const m = [angle(eix, q, ins[0].slice(2)), angle(eix, q, ins[1].slice(2)), angle(o, q, cen[0].slice(2)), angle(o, q, cen[1].slice(2))];
            ok('diametreVertex: 20° + 30° a la vora i 40° + 60° al centre, com diu el text', m.map(Math.round).join() === '20,30,40,60' && m.every(x => quasi(x, Math.round(x))) && aRecta(o, eix) < 0.02 && text(s).join() === '20°,30°,40°,60°' && [20, 40, 30, 60, 50, 100].every(x => P(id).mira.solapes[0].r.includes(x + '°')), m.join(' '));
        }
        {
            // la porteria, a escala: 7,32 m entre els pals i 5,5 m fins a cada costat de l'àrea petita
            const s = D('porteria', id), l = lins(s, 'barra prima'), g = lins(s, 'fil gros')[0], prop = /<polyline class="marca-clara" points="([^ ]+)/.exec(s)[1].split(',').map(Number);
            const v = [0, 2, 4].map(k => [l[k], l[k + 1]]);
            ok('porteria: des dels tres punts es veu amb un angle de 30°, i les mides són a escala', v.every(x => quasi(entre(x), 30) && quasi(d(x[0].slice(2), g), 0) && quasi(d(x[1].slice(2), g.slice(2)), 0)) && quasi(d(g, g.slice(2)) / (g[0] - prop[0]), 7.32 / 5.5, 0.001) && text(s).filter(x => x === '30°').length === 3);
        }
        {
            const l = lins(D('arcsDiferents', id), 'seg prim');
            ok('arcsDiferents: 80° i 60°, i aquí l’inscrit és més gran', quasi(entre(l.slice(0, 2)), 80) && quasi(entre(l.slice(2)), 60) && P(id).endevina.endevinalles[4].per.includes('80° i 60°'));
            const e = Figures.gran('exterior', 'h-verd'), x = lins(e, 'seg prim'), o = cers(e, 'disc')[0];
            // els dos arcs, del més gran al més petit: l'angle exterior fa la meitat de la diferència
            const arcs = [...e.matchAll(/<path class="aro" d="M([\d.]+) ([\d.]+) A[\d.]+ [\d.]+ 0 0 0 ([\d.]+) ([\d.]+)"/g)].map(m => angle(o, [+m[1], +m[2]], [+m[3], +m[4]]));
            ok('l’angle exterior: el vèrtex és a fora, i entre els costats queden dos arcs, un de gran i un de petit', d(x[0], o) > o[2] && x.every(z => alaVora(z.slice(2), o)) && arcs.length === 2 && arcs[0] > arcs[1] && quasi(entre(x), (arcs[0] - arcs[1]) / 2, 0.1), [entre(x), ...arcs].join(' '));
        }
        {
            const s = D('triangleRellotge', id), Q = pols(s, 'f2')[0], o = cers(s, 'marca-text buida prima')[0], a = [0, 1, 2].map(k => angle(Q[k], Q[(k + 1) % 3], Q[(k + 2) % 3])), h = [5, 4, 3];
            const hora = p => (Math.round((Math.atan2(p[0] - o[0], o[1] - p[1]) * 6) / Math.PI) + 12) % 12 || 12;
            ok('triangleRellotge: el 12, el 3 i el 8; 15° per cada hora, i entre tots, 12 hores i 180°', Q.map(hora).join() === '12,3,8' && a.every((x, k) => quasi(x, 15 * h[k]) && text(s).includes(`${h[k]} hores: ${15 * h[k]}°`)) && h.reduce((x, y) => x + y) === 12 && P(id).endevina.final.r.includes('5 · 15° = 75°'), a.join(' '));
            const m = lins(D('mateixArc', id), 'barra prima'), c1 = lins(D('mateixArc', id), 'seg prim');
            ok('mateixArc: tres angles inscrits de 50° i el central, de 100°', m.length === 6 && [0, 2, 4].every(k => quasi(entre([m[k], m[k + 1]]), 50) && quasi(d(m[k].slice(2), c1[0].slice(2)), 0)) && quasi(entre(c1), 100));
        }
    }
    // ── Piràmide i con ──
    for (const id of ['piramide-con'].filter(P)) {
        eq('costatsBase: de 3 a 24 costats, i el text diu tantes cares laterals com costats', valors(P(id).mira.repte).map(v => (diu(id, v).match(/\d+/g) || []).join('-')).join(' '), X.COSTATS.map((c, k) => (k === 6 ? '24' : `${c}-${c}`)).join(' '));
        const s = D('tallsIguals', id), k = 7.6, tall = [...s.matchAll(/<ellipse class="f2" cx="[^"]+" cy="[^"]+" rx="([^"]+)"/g)].map(m => Number(m[1]) / k);
        // la piràmide: la cara de dalt del tros de sota és un quadrat de costat la meitat, o sigui, d'àrea la quarta part
        const planes = X.cares3(4, 10 / Math.SQRT2, 6, 0.5, 64).filter(q => q.length === 4 && q.every(p => p[2] === q[0][2])).map(q => q.map(p => p.slice(0, 2))).map(area);
        ok('tallsIguals: bases de 100 cm² i talls de 25 cm² a mitja altura, a la piràmide i al con', tall.length === 1 && quasi(Math.PI * tall[0] ** 2, 25, 0.1) && planes.map(x => Math.round(x * 1e6) / 1e6).sort((a, b) => b - a).join() === '100,25' && text(s).join().includes('25 cm²'), tall.join(' ') + ' | ' + planes.join(' '));
        ok('mitjaAltura: la punta és una vuitena part, perquè (1/2)³ = 1/8', 0.5 ** 3 === 1 / 8 && P(id).endevina.final.r.includes('2 · 2 · 2 = 8'));
        const F = D('siluetes', id), T3 = pols(F, 'f0'), q = pols(F, 'f1')[0], c = cers(F, 'f1')[0], fig = t => t.map(p => [p[0] - t[0][0], p[1] - t[0][1]].join()).join(' ');
        ok('siluetes: de costat, el mateix triangle; des de sota, un quadrat i un cercle tan amples com la base', T3.length === 2 && fig(T3[0]) === fig(T3[1]) && q[1][0] - q[0][0] === 2 * c[2] && T3[0][1][0] - T3[0][2][0] === 2 * c[2]);
        // el con: radi 3, altura 4 i generatriu 5; el sector té l'arc tan llarg com la circumferència de la base
        const A = D('aplanats', id), arc = /<path class="f0" d="M([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+) A([\d.]+) [\d.]+ 0 1 0 ([\d.]+) ([\d.]+)/.exec(A).slice(1).map(Number);
        const obert = 360 - angle(arc, [arc[2], arc[3]], [arc[5], arc[6]]), t4 = pols(A, 'f[01] junt');
        ok('aplanats: un sector de 216° (= 360° · 3 : 5) i quatre triangles amb la base i les arestes en proporció 6 : √34', quasi(obert, 216, 0.1) && t4.length === 4 && t4.every(t => quasi(d(t[1], t[2]) / d(t[0], t[1]), 6 / Math.sqrt(34), 0.005) && quasi(d(t[0], t[1]), d(t[0], t[2]), 0.05)), String(obert));
        eq('caresVertexs: una piràmide amb n costats a la base té n + 1 cares i n + 1 vèrtexs', text(D('caresVertexs', id)).join(), [3, 4, 5].flatMap(m => { const f = X.cares3(m, 40, 68, 0, 0), vs = new Set(f.flat().map(p => p.map(x => x.toFixed(3)).join())); return [f.length + ' cares', vs.size + ' vèrtexs']; }).join());
    }
    // ── Poliedre i cos de revolució ──
    for (const id of ['poliedre-revolucio'].filter(P)) {
        const d3 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
        const I = X.ICOSAEDRE, nus = new Set(I.flat().map(p => p.map(x => x.toFixed(4)).join()));
        ok('el dau: 20 triangles equilàters iguals i 12 vèrtexs', I.length === 20 && nus.size === 12 && I.every(t => [0, 1, 2].every(k => quasi(d3(t[k], t[(k + 1) % 3]), 2, 1e-9))));
        const pent = X.PILOTA.filter(p => p.length === 5).length, hex = X.PILOTA.filter(p => p.length === 6).length;
        ok('la pilota: 12 pentàgons i 20 hexàgons, 32 cares', pent === 12 && hex === 20 && P(id).mira.solapes[0].p.includes('12 pentàgons i 20 hexàgons') && P(id).mira.solapes[0].r.includes('32 cares'));
        ok('mil cares: 998 laterals i dues bases', 998 + 2 === 1000 && /998 costats.*998 cares laterals i dues bases.*1\.000 cares/.test(P(id).endevina.endevinalles[0].per));
        // la rampa: l'esfera baixa cada vegada més, i el cub i la piràmide sempre són al mateix lloc de la rampa
        const bola = valors(P(id).mira.repte).map(v => cers(mou(id, v), 'f0')[0]);
        ok('rampa: l’esfera baixa més com més s’inclina', bola.every((b, k) => !k || b[1] > bola[k - 1][1]) && bola.length === 7, bola.map(b => b[1]).join(' '));
        const R = pols(D('rectangleGira', id), 'f1').slice(0, 2), cos = r => r.map((p, k) => d(p, r[(k + 1) % 4]));
        ok('rectangleGira: és el mateix rectangle; primer té un costat a l’eix i després, una diagonal', R.length === 2 && [0, 1].every(k => cos(R[k]).sort((a, b) => a - b).every((x, z) => quasi(x, z < 2 ? 32 : 56)) && quasi(angle(R[k][0], R[k][1], R[k][3]), 90)) && R[0][0][0] === R[0][3][0] && R[1][0][0] === R[1][2][0]);
        // el cub dret: sis quadrats iguals, i dos vèrtexs oposats a l'eix
        D('baldufa', id);
        const Q = X.CUB_DRET, a = d3(Q[0][0], Q[0][1]), eix = Q.flat().filter(p => Math.hypot(p[0], p[1]) < 1e-9), radi = z => { let m = 0; for (const q of Q) q.forEach((p, k) => { const w = q[(k + 1) % 4], t = (z - p[2]) / (w[2] - p[2]); if (t >= 0 && t <= 1) m = Math.max(m, Math.hypot(p[0] + t * (w[0] - p[0]), p[1] + t * (w[1] - p[1]))); }); return m; };
        const H = a * Math.sqrt(3), sil = pols(D('baldufa', id), 'f0').pop(), ample = Math.max(...sil.map(p => p[0])) - 242;
        ok('baldufa: és un cub dret, i en girar fa dos cons i una superfície que s’estreny al mig', Q.length === 6 && Q.every(q => q.every((p, k) => quasi(d3(p, q[(k + 1) % 4]), a, 1e-9)) && quasi(d3(q[0], q[2]), a * Math.SQRT2, 1e-9)) && eix.length === 6 && quasi(Math.max(...eix.map(p => p[2])), H, 1e-9) && quasi(radi(H / 3), ample) && quasi(radi(H / 6), ample / 2) && quasi(radi(H / 2), (ample * Math.sqrt(3)) / 2), [radi(H / 3), ample, radi(H / 2)].join(' '));
        const O = D('donut', id), e = lins(O, 'eix'), cc = cers(O, 'f1')[0];
        ok('donut: el cercle no toca l’eix', cc[0] - cc[2] > e[0][0]);
    }
    // ── Volum i capacitat ──
    for (const id of ['volum-capacitat'].filter(P)) {
        cada(id, 'per dins fa 12 − 2 · gruix, hi cap aquest nombre al cub, i el volum sempre és de 1.728 cm³', (v, s, t) => {
            const f = rects(s, 'f0')[0], b = rects(s, 'f2')[0], V = (12 - 2 * v) ** 3;
            return quasi((b[2] / f[2]) * 12, 12 - 2 * v, 0.01) && quasi((b[0] - f[0]) / f[2], v / 12, 0.001) && b[2] === b[3] && f[2] === f[3] && text(s).includes(milers(V) + ' cm³') && t.includes(milers(V) + ' cm³') && text(s).includes('1.728 cm³') && t.includes('1.728 cm³') && (V === 1000) === (v === 1);
        });
        eq('12 cm d’aresta fan 1.728 cm³ i 10 cm, 1.000 cm³', [12 ** 3, 10 ** 3].map(milers).join(), '1.728,1.000');
        ok('les targetes: per dins, 10 cm de 12', (([f], [b]) => quasi((b[2] / f[2]) * 12, 10, 0.01))(rects(Figures.gran('capacitatCapsa', 'h-ambre'), 'f0'), rects(Figures.gran('capacitatCapsa', 'h-ambre'), 'f2')));
        ok('la maleta: 55 · 40 · 20 = 44.000 cm³, 44 litres', 55 * 40 * 20 === 44000 && P(id).mira.solapes[0].r.includes('55 · 40 · 20 = 44.000 cm³') && text(D('maleta', id)).includes('44 litres'));
        eq('paretsPrimes: 216, 1.000 i 1.331 cm³', text(D('paretsPrimes', id)).slice(0, 3).join(), [3, 1, 0.5].map(t => milers((12 - 2 * t) ** 3) + ' cm³').join());
        // l'ampolla: 650 cm³ tancada i 150 cm³ de vidre; en surt mig litre de capacitat
        const w = rects(D('galledes', id), 'f1').map(r => r[3]);
        ok('galledes: l’aigua que surt és proporcional a 650 i 150, i la diferència és mig litre', w.length === 2 && quasi(w[0] / w[1], 650 / 150, 0.01) && 650 - 150 === 500);
        // les nines: el volum de la petita és més petit que la capacitat de la gran (cossos de revolució: suma de discos)
        const [gran, buit, petita] = [pols(D('nines', id), 'f0')[0], pols(D('nines', id), 'f2')[0], pols(D('nines', id), 'f0')[1]];
        const vol = Q => { const m = Q.slice(0, Q.length / 2), x = (Math.min(...Q.map(p => p[0])) + Math.max(...Q.map(p => p[0]))) / 2; return m.reduce((s, p, k) => (k ? s + Math.PI * ((p[0] + m[k - 1][0]) / 2 - x) ** 2 * Math.abs(p[1] - m[k - 1][1]) : 0), 0); };
        ok('nines: la petita cap al buit de la gran', vol(petita) < vol(buit) && vol(buit) < vol(gran), [petita, buit, gran].map(q => Math.round(vol(q))).join(' < '));
    }
}

suite('4. Els dibuixos');
{
    // un nom repetit en dos fitxers canviaria, sense avisar, el dibuix d'una altra parella
    const vist = {};
    for (const f of fs.readdirSync(path.join(ARREL, 'js', 'motor')).filter(x => /^figures-/.test(x))) for (const m of fs.readFileSync(path.join(ARREL, 'js', 'motor', f), 'utf8').matchAll(/E\.((?:GRAN|MINI|REPTE|DADES|DIBUIX)\.\w+) = /g)) (vist[m[1]] = vist[m[1]] || []).push(f);
    const base = fs.readFileSync(path.join(ARREL, 'js', 'motor', 'figures.js'), 'utf8');
    for (const b of ['GRAN', 'MINI', 'REPTE', 'DADES', 'DIBUIX']) for (const m of (base.split(`var ${b} = {`)[1] || '').split(/\n    \};\n/)[0].matchAll(/^        (\w+):/gm)) (vist[`${b}.${m[1]}`] = vist[`${b}.${m[1]}`] || []).push('figures.js');
    const dosCops = Object.keys(vist).filter(k => vist[k].length > 1);
    ok(`${Object.keys(vist).length} dibuixos, i cap nom repetit`, !dosCops.length, dosCops.map(k => `${k}: ${vist[k].join(' i ')}`).join('; '));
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
        for (const d of p.mira.solapes.concat(p.mira.relacio, p.mira.comuns.map(c => c.perque || {}), p.endevina.endevinalles).concat(p.endevina.final || []).map(x => x.dibuix).filter(Boolean)) if (!Figures.noms.dibuix.includes(d)) mal.push(p.id + ': no hi ha el dibuix ' + d);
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
    const SEUS = new Set(['equilater-isosceles.mira.solapes.0.r', 'iguals-semblants.mira.repte.fet']); // l'autor els ha allargat en revisar-los: manen les seves paraules
    const recorre = (o, cami) => {
        for (const [k, v] of Object.entries(o)) {
            if (k === 'lector' || k === 'formes') continue;
            if (typeof v === 'string') {
                const n = v.split(/\s+/).filter(x => /[\wà-úÀ-Úπ]/.test(x)).length; // els signes sols (=, ·, ≈) no són paraules
                if (n > 40 && !SEUS.has(`${cami}.${k}`)) llargs.push(`${cami}.${k} (${n})`);
                if (/[^\s] {2,}|\s$|'/.test(v)) llargs.push(`${cami}.${k}: espais de més o apòstrof recte`);
            } else if (v && typeof v === 'object') recorre(v, `${cami}.${k}`);
        }
    };
    PARELLES.forEach(p => recorre(p, p.id));
    recorre(T, 'textos');
    ok('cap text no passa de 40 paraules ni porta apòstrofs rectes', !llargs.length, llargs.join(', '));
}

suite('5 bis. La pàgina de revisió');
{
    const quan = fs.readFileSync(path.join(ARREL, 'tools', 'textos.js'), 'utf8').match(/const QUAN = (\{[\s\S]*?\n\});/)[1];
    const Q = new Function('return ' + quan)();
    const falten = PARELLES.filter(p => (Q[p.id] || []).length !== p.lector.confusions.length).map(p => `${p.id}: ${(Q[p.id] || []).length} etiquetes i ${p.lector.confusions.length} errors típics`);
    ok('cada error típic diu quan surt', !falten.length, falten.join(' · '));
}

suite('6. No recorda un examen');
{
    // El professor ho ha demanat: rigorós, però divulgatiu. Ni nota, ni comptador, ni encerts i errors.
    const PROHIBIT = /\b(correct[ea]s?|incorrect\w*|encert\w*|puntuaci\w*|\d+ punts?|comprova\w*|exam\w*|test|qüestionari|puntua\w*|corregei\w*)\b|\b(pregunta|exercici) \d|\{\w+\} de \{\w+\}|resposta (bona|correcta)|la teva nota/i;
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

suite('6 bis. La longitud és de la circumferència');
{
    // «"Longitud" sempre s'ha de dir amb "circumferència"» (l'autor): el cercle és una superfície, i té àrea i perímetre
    const mal = [];
    const recorre = (o, cami, sola) => {
        for (const [k, v] of Object.entries(o)) {
            if (['lector', 'formes', 'id', 'gran', 'mini', 'dibuix', 'revers', 'dins'].includes(k) && cami !== '' && k !== 'lector') continue;
            if (k === 'lector') { recorre({ confusions: v.confusions.map(c => c.diu), millor: (v.millor || []).map(c => c.diu) }, cami + '.lector', sola); continue; }
            if (typeof v === 'string') {
                if (/longitud (d’un |del |de )?cercle|longitud i (l’)?àrea del cercle/i.test(v)) mal.push(`${cami}.${k}: ${v}`);
                if (sola) for (const f of v.split(/(?<=[.?!])\s/)) if (/longitud/i.test(f.replace(/unitats de longitud/g, '')) && !/circumferència|no té longitud/.test(f)) mal.push(`${cami}.${k}: «longitud» tota sola: ${f}`);
            } else if (v && typeof v === 'object') recorre(v, `${cami}.${k}`, sola);
        }
    };
    PARELLES.forEach(p => recorre(p, p.id, /cercle/.test(p.id)));
    CATALEG.forEach(c => recorre({ titol: c.a + ' ' + c.b }, 'cataleg.' + c.id, true));
    recorre(T, 'textos', false);
    ok('cap text no parla de la longitud d’un cercle, i a les parelles del cercle la longitud sempre diu de què és', !mal.length, mal.join(' | '));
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
    // un cop obert l'últim teló: els botons per acabar, si la parella no té últim acte
    const acaba = PARELLES.filter(p => {
        const h = Endevina.html(p, { i: p.endevina.endevinalles.length - 1, tria: 0 });
        return h.includes('data-seguent') !== !!p.endevina.final || (h.includes('data-mode="explica"') && h.includes('data-tornahi')) !== !p.endevina.final;
    });
    ok('després de l’última endevinalla, l’últim acte o els botons per acabar', !acaba.length, acaba.map(p => p.id).join(', '));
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
