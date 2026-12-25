/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: tests/lector.test.js
 * ROL: El lector de frases i el que contesten les figures:
 *   1. Cada frase de tests/frases.js rep el veredicte que toca.
 *   2. L'explicació de les mateixes figures és bona.
 *   3. La mateixa frase dita al revés no és mai bona.
 *   4. Milers de textos estranys: cap excepció, sempre un veredicte conegut i una rèplica.
 *   5. Les rèpliques: qui parla ho fa en primera persona i una sola vegada seguida; el
 *      primer cop dona una pista i el segon diu què passa; uns quants diàlegs sencers.
 * ÚS: node tests/lector.test.js
 * ============================================================================
 */
'use strict';
const { suite, ok, eq, finish } = require('./harness');
const Lector = require('../js/motor/lector.js');
const Resposta = require('../js/motor/resposta.js');
const T = require('../js/ui/textos.js');
const FRASES = require('./frases.js');
const PARELLES = Object.keys(FRASES).map(id => require('../data/parelles/' + id + '.js'));

suite('1. Les frases de prova');
for (const p of PARELLES) {
    const mal = FRASES[p.id].filter(([f, v]) => !v.split('|').includes(Lector.llegeix(f, p).ver));
    ok(`${p.id}: ${FRASES[p.id].length} frases ben llegides`, !mal.length, mal.map(([f, v]) => `«${f}» havia de ser ${v} i surt ${Lector.llegeix(f, p).ver}`).join('\n        '));
}

suite('2. L’explicació de les figures');
for (const p of PARELLES) eq(`${p.id}: «${T.explica.model}» és una bona explicació`, Lector.llegeix(p.explica.model, p).ver, 'be');

suite('3. Al revés no val');
{
    const REVES = {
        'quadrat-rombe': ['El rombe té els angles rectes i el quadrat no.', 'El quadrat pot no tenir els angles rectes i el rombe sempre els té rectes.'],
        'con-cilindre': ['El con té dues bases i el cilindre una.', 'El cilindre acaba en un vèrtex i el con no.'],
        'area-perimetre': ['El perímetre és el que hi ha a dins i l’àrea és la vora.', 'L’àrea va en cm i el perímetre en cm².'],
    };
    for (const p of PARELLES) for (const f of REVES[p.id]) ok(`${p.id}: «${f}»`, Lector.llegeix(f, p).ver !== 'be', 'ha sortit «be»');
}

suite('4. Textos estranys');
{
    const RARS = ['', ' ', '\n\n', '....', '😀 quadrat 😀', '<img src=x onerror=alert(1)>', 'l·l', 'º°²³', 'a'.repeat(5000), 'el quadrat '.repeat(400), 'no no ni ni', 'si', '90º90º', "l'l'l'l'", '\u0000', 'i el rombe no'];
    let llavor = 7;
    const atzar = () => (llavor = (Math.imul(llavor, 1103515245) + 12345) & 0x7fffffff) / 0x7fffffff;
    let n = 0;
    const mal = [];
    for (const p of PARELLES) {
        const mots = Object.values(p.lector.mots).join(' ').split(' ').concat(p.A.formes.split(' '), p.B.formes.split(' '), 'no i els dos cap un una dues sempre pot a vegades si és com ni l’altre , . però en canvi té'.split(' '));
        const textos = RARS.slice();
        for (let k = 0; k < 4000; k++) textos.push(Array.from({ length: 1 + Math.floor(atzar() * 22) }, () => mots[Math.floor(atzar() * mots.length)]).join(' '));
        for (const t of textos) {
            n++;
            try {
                const r = Lector.llegeix(t, p);
                if (!['be', 'mig', 'fals', 'vague'].includes(r.ver)) mal.push(t);
                for (const intent of [1, 2]) {
                    const c = Resposta.conversa(p, Lector.llegeix(t, p), intent, T);
                    if (!c.length || c.some(x => !/^(A|B|AB)$/.test(x.qui) || !x.diu || /[{}]|undefined|null|  /.test(x.diu))) mal.push(`${t} → ${JSON.stringify(c)}`);
                }
            } catch (e) {
                mal.push(`${t.slice(0, 60)}: ${e.message}`);
            }
        }
    }
    ok(`${n} textos: cap excepció, sempre un veredicte i una resposta`, !mal.length, mal.slice(0, 5).join('\n        '));
}

suite('5. El que contesten les figures');
{
    const parla = (p, frase, intent) => Resposta.conversa(p, Lector.llegeix(frase, p), intent, T);
    const text = l => l.map(x => `${x.qui}: ${x.diu}`).join(' / ');
    for (const p of PARELLES) {
        const falta = p.trets.filter(t => !t.diu || (!t.feble && !t.pista) || (t.val.some(v => v !== 'S') && t.val[0] !== t.val[1] && !t.nega)).map(t => t.id);
        ok(`${p.id}: cada tret té els textos que li calen`, !falta.length, falta.join(', '));
        // «tinc una base» → «tenim una base»; «puc no tenir» → «podem no tenir»
        const singular = p.trets.filter(t => Resposta.tret(t, 'AB') === t.diu || [t.nega, t.no].some(x => x && Resposta.plural(x) === x)).map(t => t.id);
        ok(`${p.id}: tots els trets es poden dir en plural`, !singular.length, singular.join(', ') + ': afegeix el verb a PLURAL (js/motor/resposta.js) o un camp «nosaltres» al tret');
        const mal = [];
        for (const [f, v] of FRASES[p.id])
            for (const intent of [1, 2]) {
                const c = parla(p, f, intent);
                if (c.some((x, i) => i && x.qui === c[i - 1].qui)) mal.push('parla dues vegades seguides: ' + f);
                if (c.some(x => x.diu.split(/\s+/).length > 40)) mal.push('massa llarg: ' + f);
                if (c.some(x => !/[.?!]$/.test(x.diu) || /[.?!] [a-zà-ú]/.test(x.diu) || !/^[A-ZÀ-Ú]/.test(x.diu))) mal.push(`puntuació: ${f} → ${text(c)}`);
                if (Lector.llegeix(f, p).ver === 'be' && c[c.length - 1].diu.indexOf(T.conversa.be) < 0) mal.push('no s’acomiaden: ' + f);
            }
        ok(`${p.id}: les rèpliques són curtes, puntuades i no es trepitgen`, !mal.length, mal.slice(0, 5).join('\n        '));
        // una frase falsa: primer una pista (sense dir què passa), després què passa de debò
        const falses = FRASES[p.id].filter(([f, v]) => v === 'fals' && !Lector.llegeix(f, p).confusio).map(([f]) => f);
        const delata = falses.filter(f => {
            const [u, d] = [1, 2].map(i => text(parla(p, f, i)));
            return u === d || !u.includes('?') || parla(p, f, 2).some(x => x.diu.includes('?'));
        });
        ok(`${p.id}: ${falses.length} frases falses, primer una pista i després què passa`, falses.length > 3 && !delata.length, delata.map(f => `${f} → ${text(parla(p, f, 1))} // ${text(parla(p, f, 2))}`).slice(0, 4).join('\n        '));
    }
    // Uns quants diàlegs sencers. Es munten amb els textos de les dades: si se'n canvia un, la prova no falla.
    const C = T.conversa,
        o = (s, x) => T.omple(s, typeof x === 'string' ? { x } : x),
        maj = s => s.charAt(0).toUpperCase() + s.slice(1);
    for (const [id, frase, intent, esperat] of [
        ['con-cilindre', 'El con té punta.', 1, t => [['A', o(C.si, t.vertex.diu)], ['B', `${C.iJoQue} ${t.vertex.pregunta}`]]],
        ['con-cilindre', 'El con té dues bases i el cilindre una.', 1, t => [['A', `${o(C.que, t.dues.diu)} ${t.dues.pista}`], ['B', o(C.iQueJo, t.una.diu)]]],
        ['con-cilindre', 'El con té dues bases i el cilindre una.', 2, t => [['A', `${maj(t.dues.nega)}. ${maj(t.una.diu)}.`], ['B', `${C.iJoCurt} ${t.una.nega}. ${maj(t.dues.diu)}.`]]],
        ['con-cilindre', 'Es diferencien en les bases.', 1, t => [['AB', o(C.si, o(C.diferents, { nom: t.una.nom }))], ['A', t.una.pregunta], ['B', C.iJoQue]]],
        ['quadrat-rombe', 'El quadrat té els angles rectes i el rombe no.', 1, t => [['A', o(C.si, t.rectes.diu)], ['B', `${o(C.iJo, t.rectes.nega)} ${t.rectes.matis}`], ['AB', C.be]]],
        ['quadrat-rombe', 'Tenen els mateixos angles.', 1, t => [['AB', o(C.que, `${C.sou.igual} ${t.rectes.nom}`)], ['A', t.rectes.pista], ['B', C.iAMi]]],
        ['quadrat-rombe', 'Tenen els mateixos angles.', 2, t => [['AB', o(C.noSempreIguals, { nom: t.rectes.nom })]]],
        ['quadrat-rombe', 'Es diferencien en els costats.', 1, t => [['AB', o(C.que, `${C.sou.diferent} ${t.costats.nom}`)], ['A', t.costats.pista], ['B', C.iAMi]]],
        ['quadrat-rombe', 'Es diferencien en els costats.', 2, t => [['AB', o(C.siIguals, { nom: t.costats.nom })]]],
        ['area-perimetre', 'L’àrea és base per altura i el perímetre és la suma dels costats.', 1, t => [['A', o(C.si, t.multiplicar.diu)], ['B', o(C.iJo, t.vora.diu)], ['A', o(C.pero, t.vora.pregunta.charAt(0).toLowerCase() + t.vora.pregunta.slice(1))]]],
        ['area-perimetre', 'L’àrea és la vora.', 2, t => [['A', `${maj(t.vora.nega)}. ${maj(t.dins.diu)}.`]]],
    ]) {
        const p = PARELLES.find(x => x.id === id);
        const t = Object.fromEntries(p.trets.map(x => [x.id, x]));
        eq(`${id}: «${frase}»${intent > 1 ? ' (segon cop)' : ''}`, text(parla(p, frase, intent)), esperat(t).map(([qui, diu]) => `${qui}: ${diu}`).join(' / '));
    }
}

finish('LECTOR');
