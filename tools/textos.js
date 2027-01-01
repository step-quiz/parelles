/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: tools/textos.js
 * ROL: Els textos, per revisar-los frase per frase fora del codi:
 *        node tools/textos.js                    → un JSON amb cada text i el seu camí
 *        node tools/textos.js pagina <carpeta> [abans]   → fa la pàgina de revisió (un camp per
 *            frase); es publica com a artifact amb la capacitat db. [abans] és un JSON com el de
 *            la primera ordre: les frases que no hi eren surten marcades, amb la versió antiga
 *        node tools/textos.js aplica <canvis>    → posa els canvis al codi. <canvis> és un
 *            JSON: [{ "id": "<clau>", "original": "…", "nou": "…" }, …], els documents de
 *            la col·lecció «canvis» de l'artifact. Un «nou» buit esborra la frase.
 * ARQUITECTURA: Node, sense dependències. La plantilla és a tools/revisio/.
 *      Clau d'una frase: camí amb guions baixos + número, p. ex. quadrat-rombe_mira_lema_0.
 *      Dues frases iguals dins de la mateixa parella tenen una sola clau i es canvien alhora: la
 *      segona vegada surt en gris, només per donar context.
 * ============================================================================
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ARREL = path.resolve(__dirname, '..');
const T = require('../js/ui/textos.js');
const Taula = require('../js/motor/taula.js');
const Figures = require('../js/motor/figures.js');
const CATALEG = require('../data/cataleg.js');
const FETES = CATALEG.filter(c => fs.existsSync(path.join(ARREL, 'data', 'parelles', c.id + '.js'))).map(c => require('../data/parelles/' + c.id + '.js'));

/** El que l'autor ja ha revisat o ha donat per bo («web»: botons i missatges): va al final (mira docs/REVISIO.md). */
const REVISADES = { 'quadrat-rombe': '25 de desembre', 'con-cilindre': '25 de desembre', 'area-perimetre': '25 de desembre', 'circumferencia-ellipse': '26 de desembre', 'aresta-costat': '26 de desembre', 'altura-costat': '26 de desembre', 'hexagon-regular-irregular': '26 de desembre', 'prisma-piramide': '26 de desembre', 'longitud-circumferencia-area-cercle': '26 de desembre', 'circumferencia-cercle': '26 de desembre', 'cub-ortoedre': '26 de desembre', 'area-volum': '26 de desembre', 'quadrat-rectangle': '26 de desembre', 'equilater-isosceles': '26 de desembre', 'radi-diametre': '26 de desembre', 'diametre-corda': '26 de desembre', 'convex-concau': '27 de desembre', 'secants-perpendiculars': '27 de desembre', 'iguals-semblants': '27 de desembre', 'poliedre-revolucio': '1 de gener', 'volum-capacitat': '1 de gener', 'central-inscrit': '1 de gener', 'piramide-con': '1 de gener', web: '26 de desembre' };

/** Talla un text en frases. Una sola paraula («Fet!») va amb la frase que ve, i un forat ({pista}) amb la d'abans. */
function frases(t) {
    const out = [];
    for (const f of t.split(/(?<=[.?!…])\s+(?=[A-ZÀ-Ú«\d{¿])/u)) {
        const abans = out[out.length - 1];
        if (abans !== undefined && (!/\s/.test(abans) || /^\{\w+\}$/.test(f))) out[out.length - 1] = abans + ' ' + f;
        else out.push(f);
    }
    return out;
}
const valor = (o, cami) => cami.split('.').reduce((x, k) => (Array.isArray(x) && x.some(y => y && y.id === k) ? x.find(y => y.id === k) : x[k]), o);

// ── La pàgina ────────────────────────────────────────────────────────────────
/** Quan salta cada resposta a un error típic (l'ordre és el de lector.confusions). */
const QUAN = {
    'quadrat-rombe': ['Si diu que un rombe és un quadrat girat', 'Si només diu que el rombe és un quadrat'],
    'con-cilindre': ['Si diu que el con és un triangle o el cilindre, un rectangle', 'Si diu que el volum del con és la meitat'],
    'area-perimetre': ['Si diu que l’un és més gran que l’altre', 'Si parla de volum', 'Si diu que són el mateix', 'Si diu que, en doblar els costats, l’àrea també es dobla', 'Si diu que, amb la mateixa àrea, el perímetre pot canviar'],
    'circumferencia-ellipse': ['Si diu que l’el·lipse és com un ou', 'Si diu que la circumferència és un cercle', 'Si només diu que l’el·lipse és una circumferència'],
    'aresta-costat': ['Si diu que les arestes són els costats de les cares', 'Si diu que són el mateix'],
    'altura-costat': ['Si diu que l’altura és vertical', 'Si compara l’altura o el costat amb la base', 'Si diu que de vegades són iguals', 'Si diu que són iguals'],
    'hexagon-regular-irregular': ['Si diu que l’irregular està tort, deforme o mal fet', 'Si diu que un hexàgon amb tots els costats iguals, o amb tots els angles iguals, pot ser regular', 'Si diu que un hexàgon amb tots els costats iguals, o amb tots els angles iguals, és regular'],
    'prisma-piramide': ['Si diu que la base és rodona'],
    'longitud-circumferencia-area-cercle': ['Si diu que són el mateix'],
    'circumferencia-cercle': ['Si parla d’una pilota o una esfera', 'Si diu que són el mateix'],
    'cub-ortoedre': ['Si només diu que l’ortoedre és un cub', 'Si diu que el cub és un quadrat'],
    'area-volum': ['Si diu que l’un és més gran que l’altre', 'Si diu que són el mateix', 'Si diu que el volum és el que pesa', 'Si diu que, en doblar l’aresta, el volum també es dobla'],
    'quadrat-rectangle': ['Si parla d’un rectangle girat', 'Si només diu que el rectangle és un quadrat', 'Si diu que l’un és més gran que l’altre'],
    'equilater-isosceles': ['Si només diu que l’isòsceles és equilàter'],
    'radi-diametre': ['Si dona dues mides, i l’una és el doble que l’altra', 'Si dona dues mides, i l’una no és el doble que l’altra', 'Si diu que mesuren el mateix'],
    'convex-concau': ['Si diu que tots els angles del còncau fan més de 180°', 'Si diu que el convex és regular', 'Si diu que un polígon pot ser convex i còncau alhora', 'Si diu, bé, per on passa el segment que uneix dos punts', 'Si ho diu al revés'],
    'secants-perpendiculars': ['Si parla de vertical i horitzontal', 'Si diu que les rectes que es tallen són perpendiculars', 'Si només diu que les secants són perpendiculars'],
    'iguals-semblants': ['Si diu que tots els quadrats són semblants', 'Si diu que amb la mateixa àrea o la mateixa forma ja són iguals', 'Si diu que tots els rectangles són semblants', 'Si només diu que s’assemblen'],
    'central-inscrit': ['Si diu que pot ser un angle recte', 'Si diu que és un angle recte', 'Si diu que el central és el doble, o que és més gran', 'Si ho diu al revés', 'Si diu que tenen el vèrtex al mateix lloc', 'Si diu que són iguals'],
    'piramide-con': ['Si diu que la base d’una piràmide sempre és un quadrat', 'Si diu que tenen el mateix volum', 'Si només diu que un con no és una piràmide', 'Si diu que una piràmide amb molts costats és com un con', 'Si diu que un con és una piràmide'],
    'poliedre-revolucio': ['Si diu que un cos de revolució és un poliedre, o al revés', 'Si diu que un cos amb alguna superfície corba no és un poliedre', 'Si només dona un exemple, com ara «Una caixa de sabates és un poliedre»', 'Si diu que un cos de revolució té alguna cara plana'],
    'volum-capacitat': ['Si diu que són el mateix', 'Si diu, bé, què ocorre quan les parets són més gruixudes', 'Si ho diu al revés', 'Si diu que són gairebé iguals, o que hi ha molt volum i poca capacitat', 'Si diu que hi ha poc volum i molta capacitat', 'Si parla del pes o de la massa'],
    'diametre-corda': ['Si diu «Com més a prop del centre, més llarga és la corda»', 'Si ho diu al revés', 'Si només diu que la corda és un diàmetre', 'Si diu que mesuren el mateix, o que totes les cordes mesuren igual', 'Si diu que són el mateix'],
};
/** A quins valors del control surt cada tram d'un repte. */
function quanTram(r, i) {
    const de = i ? r.trams[i - 1].fins + r.pas : r.min,
        a = r.trams[i].fins,
        v = x => Figures.dades(r.dibuix, x).valor;
    return de >= a ? `Quan és a ${v(a)}` : `De ${v(r.bo.includes(de) ? de + r.pas : de)} a ${v(a)}`;
}
function grupsParella(p) {
    const m = p.mira;
    const L = (titol, linies, dib) => ({ titol, dib, linies });
    const l = (cami, etq, abans, despres) => ({ cami, etq, abans, despres });
    const tons = [p.A.to, p.B.to];
    const X = T.endevina;
    const QUI = { A: p.A.El, B: p.B.El, AB: T.tots(p, T.mira.comuns) };
    const contesta = qui => (qui === 'AB' ? T.tots(p, 'Contesten tots dos.') : `Contesta ${qui === 'A' ? p.A.el : p.B.el}.`);
    const mira = [
        L('Sota el títol', [l('mira.lema')]),
        L('Targeta: ' + p.A.nom, [l('mira.cartes.0.text')], ['gran', p.A.gran, p.A.to]),
        L('Targeta: ' + p.B.nom, [l('mira.cartes.1.text')], ['gran', p.B.gran, p.B.to]),
        L(T.tots(p, T.mira.comuns), m.comuns.flatMap((c, i) => [l(`mira.comuns.${i}.text`), ...(c.perque ? [l(`mira.comuns.${i}.perque.r`, `Si toca «${T.mira.perque}»`)] : [])]), m.comuns.filter(c => c.perque).map(c => ['dibuix', c.perque.dibuix, ...tons])[0]),
        L('El repte', [l('mira.repte.titol', 'Títol'), l('mira.repte.text', 'Què ha de fer'), l('mira.repte.control', 'Nom del control'), ...(m.repte.trams || []).map((t, i) => l(`mira.repte.trams.${i}.diu`, quanTram(m.repte, i))), l('mira.repte.diu', m.repte.trams ? 'A la resta de valors' : 'Mentre no ho té')], ['repte', m.repte.dibuix, m.repte.inici, ...tons]),
        L('El repte, quan ja ho té', [l('mira.repte.fet')], ['repte', m.repte.dibuix, m.repte.bo[0], ...tons, true]),
        ...m.solapes.map((s, i) => L('Solapa ' + (i + 1), [l(`mira.solapes.${i}.p`, 'Pregunta'), l(`mira.solapes.${i}.r`, 'Resposta')], s.dibuix && ['dibuix', s.dibuix, ...tons])),
        L('Com es relacionen', m.relacio.punts.flatMap((x, i) => [l(`mira.relacio.punts.${i}.frase`)].concat(x.detall ? [l(`mira.relacio.punts.${i}.detall`, 'A sota, en lletra petita')] : [])), ['dibuix', m.relacio.dibuix, ...tons]),
    ];
    // qui parla darrere del teló i com es presenta
    const endevina = p.endevina.endevinalles.map((q, i) => {
        const k = Taula.solucio(p, q);
        const surt = q.smm ? X.respostesSmm[k] + '!' : k === 2 ? T.tots(p, X.som) : T.omple(X.soc, { x: k === 3 ? q.altre.nom : (k ? p.B : p.A).el });
        const dib = q.smm ? ['dibuix', q.dibuix, ...tons] : k === 3 ? ['gran', q.altre.gran, q.altre.to] : k === 2 ? ['dues', p.A.gran, p.A.to, p.B.gran, p.B.to] : k ? ['gran', q.gran || p.B.gran, p.B.to] : ['gran', q.gran || p.A.gran, p.A.to];
        return L('Endevinalla ' + (i + 1), [l(`endevina.endevinalles.${i}.diu`, `La veu darrere del teló. Després pregunta: «${q.smm ? X.smm : X.qui}»`), l(`endevina.endevinalles.${i}.per`, `Quan s’obre el teló: «${surt}»`)], dib);
    });
    if (p.endevina.final) endevina.push(L('L’últim acte, una curiositat', [l('endevina.final.p', 'La veu'), l('endevina.final.r', 'Quan s’obre el teló')], ['dibuix', p.endevina.final.dibuix, ...tons]));
    const de = t => (t.val[0] === 'S' ? (t.val[1] === 'S' ? 'AB' : 'A') : 'B');
    const explica = [
        L('La solució dels llibres de text', [l('explica.model', 'Només després de tres frases que no ho expliquen')]),
        L('Quan la frase no diu res o es queda a mitges', [l('explica.vague', 'Si no hi troben cap idea. Contesten tots dos.'), ...(p.explica.relacio ? [l('explica.relacio.diu', `Si només diu que ${p.femeni ? 'tota' : 'tot'} ${p.A.nom} és ${p.femeni ? 'una' : 'un'} ${p.B.nom}. ${contesta(p.explica.relacio.qui)}`)] : []), ...p.trets.filter(t => t.feble).map(t => l(`trets.${t.id}.feble`, `Si només diu «${t.diu.replace(/^em /, 'es ')}». ${contesta('AB')}`))]),
        L('Errors típics', p.lector.confusions.map((c, i) => l(`lector.confusions.${i}.diu`, `${QUAN[p.id] ? QUAN[p.id][i] : ''}. ${contesta(c.qui)}`))),
        L('Com parlen d’elles mateixes: «Sí, …», «Que …?»', p.trets.filter(t => !t.feble).flatMap(t => [l(`trets.${t.id}.diu`, t.val.includes('S') ? QUI[de(t)] : 'Només quan s’estranyen: «Que …?»'), ...(t.nosaltres ? [l(`trets.${t.id}.nosaltres`, T.tots(p, 'Tots dos alhora'))] : [])])),
        L('Un afegit quan ho ha explicat bé', [...p.trets.filter(t => t.matis).map(t => l(`trets.${t.id}.matis`, `Després de «I jo ${Array.isArray(t.nega) ? t.nega[t.val.indexOf('V')] : t.nega}.»`)), ...(p.lector.millor || []).map((c, i) => l(`lector.millor.${i}.diu`, `Si ha escrit «${c.si[0]}». ${contesta(c.qui)}`))]),
        L('Quan diu una cosa falsa: primer, una pista', p.trets.filter(t => t.pista && !t.feble).map(t => l(`trets.${t.id}.pista`, `Després de «Que ${t.val.includes('N') || t.val.includes('V') ? '' : 'no '}${t.diu}?»`))),
        L('El segon cop, què passa de debò', p.trets.filter(t => t.nega).flatMap(t => (Array.isArray(t.nega) ? [0, 1].map(i => l(`trets.${t.id}.nega.${i}`, (i ? p.B : p.A).El)) : [l(`trets.${t.id}.nega`, (t.val[0] === 'S' ? p.B : p.A).El)]))),
        L('Quan només ha parlat d’un, l’altre pregunta', p.trets.filter(t => t.pregunta).flatMap(t => [l(`trets.${t.id}.pregunta`, '', T.conversa.iJoQue), ...(t.contra ? [l(`trets.${t.id}.contra`, 'I l’altre afegeix')] : [])])),
    ];
    return [['mira', T.modes.mira, mira], ['endevina', T.modes.endevina, endevina], ['explica', T.modes.explica, explica]].map(([k, nom, blocs]) => ({ id: p.id + '_' + k, nom, blocs: blocs.filter(b => b.linies.length) }));
}
/** On surt cada missatge del web. */
const ON = {
    lema: 'Sota el nom del web',
    enrere: 'La fletxa per tornar (la llegeixen els lectors de pantalla)',
    noTrobada: 'Si l’adreça és incorrecta',
    'frases.copia': 'Botó de la llista, quan ja ha escrit alguna frase',
    'frases.nota': 'Sota el botó',
    'frases.copiades': 'Després de tocar-lo',
    'frases.ama': 'Si el navegador no deixa copiar',
    'frases.titol': 'Primera línia del text copiat',
    'mira.perque': 'Botó, sota una curiositat de «Tots dos» o «Totes dues»',
    'mira.continua': 'Botó, al final de «Mira»',
    'endevina.smm': 'En algunes endevinalles, en lloc de «Qui soc?»',
    'endevina.som': 'Quan parlaven tots dos',
    'endevina.nomes': '«Gairebé: soc només el con!», si havia dit «Tots dos»',
    'endevina.joNoSempre': 'La figura que havia triat, si no ho compleix sempre',
    'endevina.joTambe': 'La que faltava, si només n’havia dit una i eren totes dues',
    'endevina.acaba': 'Botó, després de l’última endevinalla',
    'endevina.obre': 'Botó, a l’últim acte',
    'endevina.continua': 'Botó, quan s’acaba',
    'endevina.torna': 'Botó, quan s’acaba',
    'explica.titol': 'Les dues figures, en començar',
    'explica.camp': 'Nom del camp (per als lectors de pantalla)',
    'explica.buit': 'Dins del camp, quan és buit',
    'explica.solucio': 'Botó, només després de tres frases que no ho expliquen',
    'explica.model': 'Abans de la solució',
    'explica.si': 'Botó, sota la solució',
    'explica.comparat': 'Si toca aquest botó',
    'explica.altraParella': 'Botó, quan ja ho ha explicat',
    'conversa.esVeritat': '«És veritat, no tinc cap vèrtex.»',
    'conversa.iJo': '«I jo tinc dues bases iguals.»',
    'conversa.vegades': '«I jo només de vegades tinc els quatre angles rectes.»',
    'conversa.siTots': '«Sí, tots dos tenim la base circular.»',
    'conversa.iTots': '«I tots dos tenim la base circular.»',
    'conversa.siATots': '«Sí, a tots dos ens mesuren amb unitats de longitud.»',
    'conversa.iATots': '«I a tots dos ens mesuren amb unitats de longitud.»',
    'conversa.iguals': '«Sí, en els costats som iguals.»',
    'conversa.diferents': '«Sí, en les bases som diferents.»',
    'conversa.potserDiferents': '«Sí, en els angles podem ser diferents.»',
    'conversa.iQueJo': '«I que jo tinc una sola base?» (el segon que s’estranya)',
    'conversa.sou.igual': '«Que som iguals en els angles?»',
    'conversa.sou.diferent': '«Que som diferents en els costats?»',
    'conversa.iQueAMi': '«I que a mi em calculen amb 2πr?» (el segon que s’estranya)',
    'conversa.iAMiCurt': '«I a mi no em calculen amb 2πr. Em calculen amb πr².»',
    'conversa.iAMi': 'L’altre, després de «Mira’m bé els angles.»',
    'conversa.iAMiEm': '«I a mi em calculen sumant.»',
    'conversa.noIguals': '«En les bases no som iguals.»',
    'conversa.noSempreIguals': '«En els angles no sempre som iguals.»',
    'conversa.siIguals': '«En els costats som iguals.»',
    'conversa.iJoTambe': 'Si tots dos compleixen el mateix',
    'conversa.iJoTampoc': 'Si cap dels dos no ho compleix: «No tinc cap costat corbat.» «I jo tampoc.»',
    'conversa.comu': 'Si diu una cosa que compleixen tots dos',
    'conversa.mig': 'Si es queda a mitges per un altre motiu',
    'conversa.senseVerb': 'Si només posa paraules soltes',
    'conversa.be': 'Quan ho ha explicat bé',
};
function grupsWeb() {
    const tots = [];
    (function rec(o, c) {
        for (const [k, v] of Object.entries(o)) {
            if (typeof v === 'string') tots.push([c + k, v]);
            else if (v && typeof v === 'object') rec(v, c + k + '.');
        }
    })(T, '');
    const llargs = tots.filter(([, v]) => v.split(/\s+/).length > 2);
    const B = [
        ['La llista', /^(nom|lema|noTrobada|enrere|frases\.)/],
        ['Mira i Endevina', /^(mira|endevina)\./],
        ['Explica', /^explica\./],
        ['Com comencen o acaben les rèpliques de les figures', /^conversa\./],
    ];
    const blocs = B.map(([titol, re]) => ({ titol, linies: llargs.filter(([k]) => re.test(k)).map(([cami]) => ({ cami, etq: ON[cami] || '' })) }));
    const fora = llargs.filter(([k]) => !B.some(([, re]) => re.test(k)) && !/^(blocs|cursos|surtProjector)/.test(k));
    if (fora.length) throw new Error('Textos sense grup: ' + fora.map(([k]) => k).join(', '));
    const curts = [...new Set(tots.filter(([k, v]) => v.split(/\s+/).length < 3 && !/^(blocs|cursos)/.test(k)).map(([, v]) => v))];
    return [{ id: 'textos', nom: '', blocs, nota: 'També hi ha aquestes paraules soltes: ' + curts.join(' · ') }];
}
function dades() {
    const claus = {}, // clau → { s, n, llocs: [[camí, índex]] }
        parts = [];
    const posa = (font, grups, pre) => {
        const vistes = new Map(); // frase + context → clau (només dins de la mateixa parella)
        for (const g of grups)
            for (const b of g.blocs) {
                b.linies = b.linies.flatMap(x =>
                    frases(valor(font, x.cami)).map((s, i, totes) => {
                        const marca = s + '|' + (x.abans || '') + '|' + (x.despres || '');
                        if (vistes.has(marca)) {
                            claus[vistes.get(marca)].llocs.push([x.cami, i]);
                            // en una llista de frases soltes, repetir-la a sota no ajuda
                            if (totes.length === 1 && claus[vistes.get(marca)].bloc === b) return null;
                            return { k: vistes.get(marca), fixa: 1, etq: i ? '' : x.etq || '', abans: x.abans || '', despres: x.despres || '' };
                        }
                        const k = (pre + x.cami).replace(/\./g, '_') + '_' + i;
                        vistes.set(marca, k);
                        claus[k] = { s, llocs: [[x.cami, i]], bloc: b };
                        return { k, etq: i ? '' : x.etq || '', abans: x.abans || '', despres: x.despres || '' };
                    })
                ).filter(Boolean);
            }
        return grups;
    };
    for (const p of FETES) {
        const c = CATALEG.find(x => x.id === p.id);
        parts.push({ id: p.id, a: c.a, b: c.b, bloc: p.bloc, revisada: REVISADES[p.id], grups: posa(p, grupsParella(p), p.id + '.') });
    }
    parts.push({ id: 'web', a: 'Botons', b: 'i missatges', bloc: '', revisada: REVISADES.web, grups: posa(T, grupsWeb(), 'textos.') });
    parts.sort((x, y) => !!x.revisada - !!y.revisada); // primer, el que queda per revisar
    return { claus, parts };
}
/**
 * Marca les frases que no hi eren abans. A la primera de cada text hi afegeix com era: només la
 * frase que ha canviat, o tot el text si n'han canviat unes quantes. «» vol dir que és nova.
 * Es compara dins de cada parella: una altra pot fer servir la mateixa frase i no haver canviat.
 */
function marca(claus, vell) {
    const text = k => k.replace(/_\d+$/, '');
    const font = k => k.split('_')[0],
        perFont = (o, s) => Object.entries(o).reduce((m, [k, x]) => ((m[font(k)] = m[font(k)] || new Set()).add(s(x)), m), {});
    const eren = perFont(vell, x => x),
        son = perFont(claus, c => c.s),
        noves = {}; // text → claus noves
    for (const [k, c] of Object.entries(claus)) if (!eren[font(k)] || !eren[font(k)].has(c.s)) (noves[text(k)] = noves[text(k)] || []).push(c);
    for (const [t, l] of Object.entries(noves)) {
        const abans = Object.keys(vell).filter(v => text(v) === t).map(v => vell[v]);
        const era = (l.length > 1 ? abans : abans.filter(s => !son[font(t)].has(s))).join(' ');
        l.forEach((c, i) => (c.abans = i && era ? null : era)); // si el text és nou, ho són totes les seves frases
    }
}
/** El visor dels artifacts posa data-theme a l'arrel: els colors del mode fosc també li fan cas. */
function temaDelVisor(css) {
    const i = css.indexOf('@media (prefers-color-scheme: dark) {');
    const dins = css.slice(css.indexOf('{', i) + 1, css.lastIndexOf('}'));
    const amb = sel => dins.replace(/^    :root \{/gm, `    ${sel} {`).replace(/^    (\.h-\w+) \{/gm, `    ${sel} $1 {`);
    return css.slice(0, i) + '@media (prefers-color-scheme: dark) {' + amb(':root:not([data-theme=light])') + '}\n' + amb(':root[data-theme=dark]');
}
function pagina(desti, abans) {
    const D = dades();
    if (abans) marca(D.claus, JSON.parse(fs.readFileSync(abans, 'utf8')));
    // primer, el que no ha revisat; després, les revisades amb alguna frase refeta; al final, la resta
    const refeta = p => Object.keys(D.claus).some(k => k.startsWith((p.id === 'web' ? 'textos' : p.id) + '_') && D.claus[k].abans !== undefined);
    const lloc = p => (!p.revisada ? 0 : refeta(p) ? 1 : 2);
    D.parts.sort((p, q) => lloc(p) - lloc(q));
    fs.mkdirSync(path.join(desti, 'vendor'), { recursive: true });
    const copia = (de, a) => fs.copyFileSync(path.join(ARREL, de), path.join(desti, a));
    copia('tools/revisio/index.html', 'index.html');
    copia('tools/revisio/pagina.css', 'pagina.css');
    copia('tools/revisio/pagina.js', 'pagina.js');
    copia('css/figures.css', 'figures.css');
    for (const f of ['figures', 'figures-plana', 'figures-espai', 'figures-mesura', 'figures-poligons', 'figures-segments', 'figures-formes', 'figures-rectes', 'figures-angles', 'figures-rodons', 'figures-capacitat']) copia(`js/motor/${f}.js`, f + '.js');
    copia('vendor/lletres/figtree-latin-wght-normal.woff2', 'vendor/figtree.woff2');
    fs.writeFileSync(path.join(desti, 'tokens.css'), temaDelVisor(fs.readFileSync(path.join(ARREL, 'css/tokens.css'), 'utf8')));
    for (const k of Object.keys(D.claus)) D.claus[k] = { s: D.claus[k].s, n: D.claus[k].llocs.length, abans: D.claus[k].abans };
    fs.writeFileSync(path.join(desti, 'dades.js'), '/* Ho escriu tools/textos.js: no ho editis. */\nwindow.REVISIO = ' + JSON.stringify(D).replace(/</g, '\\u003c') + ';\n');
    const l = Object.values(D.claus);
    console.log(`${l.length} frases a ${desti}, ${l.filter(c => c.abans !== undefined).length} de refetes`);
}

// ── Aplica ───────────────────────────────────────────────────────────────────
const literal = s => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
function aplica(canvis) {
    const { claus } = dades();
    const nous = {}; // fitxer|camí → frases
    let fets = 0;
    for (const c of canvis) {
        const x = claus[c.id];
        if (!x || x.s !== c.original) {
            console.log(`✗ ${c.id}: la frase ja no és la mateixa`);
            continue;
        }
        const font = c.id.split('_')[0];
        for (const [cami, i] of x.llocs) {
            const lloc = font + '|' + cami;
            const obj = font === 'textos' ? T : FETES.find(p => p.id === font);
            nous[lloc] = nous[lloc] || { text: valor(obj, cami), fr: frases(valor(obj, cami)) };
            nous[lloc].fr[i] = c.nou.trim().replace(/'/g, '’').replace(/\.\.\./g, '…'); // el que surt del teclat del mòbil
        }
        fets++;
    }
    const fitxers = {};
    for (const [lloc, x] of Object.entries(nous)) {
        const [font, cami] = lloc.split('|');
        const f = font === 'textos' ? 'js/ui/textos.js' : `data/parelles/${font}.js`;
        fitxers[f] = fitxers[f] || fs.readFileSync(path.join(ARREL, f), 'utf8');
        const de = literal(x.text),
            a = literal(x.fr.filter(Boolean).join(' '));
        if (!fitxers[f].includes(de)) console.log(`✗ ${lloc}: no trobo el text al fitxer`);
        else fitxers[f] = fitxers[f].split(de).join(a);
    }
    for (const [f, s] of Object.entries(fitxers)) fs.writeFileSync(path.join(ARREL, f), s);
    console.log(`${fets} de ${canvis.length} frases canviades. Ara: python3 tools/versio.py i node tests/run-all.js`);
}

if (require.main === module) {
    const [que, arg, abans] = process.argv.slice(2);
    if (que === 'pagina') pagina(path.resolve(arg), abans);
    else if (que === 'aplica') aplica(JSON.parse(fs.readFileSync(arg, 'utf8')));
    else console.log(JSON.stringify(Object.fromEntries(Object.entries(dades().claus).map(([k, x]) => [k, x.s])), null, 1));
}
module.exports = { frases, dades };
