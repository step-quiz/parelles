/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/motor/lector.js
 * ROL: Llegeix, sense IA, la frase amb què un alumne explica la diferència entre dues
 *      coses. No busca paraules soltes: en treu AFIRMACIONS (de qui parla, què en diu,
 *      sí o no) i les contrasta amb la taula de trets de la parella. Per això distingeix
 *      «el quadrat té angles rectes i el rombe no» de la mateixa frase dita al revés.
 * PASSOS: 1. mots()        text → mots nets, amb la posició al text original
 *         2. lemes()       mot → lema (sinònims, formes, faltes amb Damerau–Levenshtein)
 *         3. oracions()    talla la frase i troba de qui parla cada tros
 *         4. afirmacions() nom + adjectiu, nom + nombre, negació, «el rombe no», «també»…
 *         5. llegeix()     cada afirmació, certa o falsa segons la taula; i el veredicte
 * ARQUITECTURA: pur, sense DOM. Script clàssic; amb Node, s'exporta (tests).
 *      Lector.llegeix(text, parella) → { ver: 'be' | 'mig' | 'fals' | 'vague', dites, errors… }
 *      Dades de cada parella: A, B, trets i lector (paraules i conceptes). Vegeu docs/SPEC.md.
 * DEPENDÈNCIES: cap
 * ============================================================================
 */
(function (arrel, fabrica) {
    'use strict';
    if (typeof module === 'object' && module.exports) module.exports = fabrica();
    else arrel.Lector = fabrica();
})(typeof self !== 'undefined' ? self : this, function () {
    'use strict';

    // ── 1. Mots ───────────────────────────────────────────────────────────────
    function net(c) {
        if (c === '²') return '2';
        if (c === '³') return '3';
        return c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }
    function mots(text) {
        var out = [], w = '', de = -1, i, c, n;
        function tanca(a) {
            if (w) out.push({ m: w, de: de, a: a });
            w = '';
            de = -1;
        }
        for (i = 0; i < text.length; i++) {
            c = text[i];
            if (c === '·' || c === '\u00ad') continue; // l·l → ll
            if (c === 'º' || c === '°') {
                tanca(i);
                out.push({ m: 'graus', de: i, a: i + 1 });
                continue;
            }
            n = net(c);
            if (/^[a-z0-9]+$/.test(n)) {
                if (w && /[0-9]$/.test(w) && /[a-z]/.test(n)) tanca(i); // «90graus»
                if (!w) de = i;
                w += n;
                continue;
            }
            tanca(i);
            if (/[.,;:!?()\n]/.test(c)) out.push({ m: c === ',' ? ',' : '.', de: i, a: i + 1, talla: true });
        }
        tanca(text.length);
        return out;
    }

    // ── 2. Lemes ──────────────────────────────────────────────────────────────
    function distancia(a, b, max) {
        var m = a.length, n = b.length, i, j, d = [], best;
        if (Math.abs(m - n) > max) return max + 1;
        for (i = 0; i <= m; i++) {
            d[i] = [i];
            for (j = 1; j <= n; j++) d[i][j] = i ? 0 : j;
        }
        for (i = 1; i <= m; i++) {
            best = max + 1;
            for (j = 1; j <= n; j++) {
                d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
                if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
                best = Math.min(best, d[i][j]);
            }
            if (best > max) return max + 1;
        }
        return d[m][n];
    }

    // Paraules corrents que no s'han de «corregir» mai cap a un terme de geometria.
    var CORRENTS = (
        'a al als el els la les lo los l d de del dels en n hi ho es s se si sis no ni o u i y que qui quan com quin quina ' +
        'per pel pels amb sense sobre entre fins cap a an un una uns unes ser es son era eren esta estan estat fa fan fer ' +
        'te tenen tenir tingui tinguin tinc te ha han hi haver havia molt molta molts moltes mes menys poc poca pocs tan tant ' +
        'tot tota tots totes cada algun alguna alguns algunes altre altra altres aquest aquesta aquests aquestes aixo aquell ' +
        'aquella ja encara sempre mai tambe tampoc nomes sols pero sino doncs perque llavors aleshores aixi dir vol veu veuen ' +
        'diu semblen sembla assemblen assembla cosa coses manera forma formes figura figures cos cossos nom noms exemple ' +
        'part parts mig mitja gran grans petit petita petits petites llarg llarga llargs curt curta alt alta ample ampla ' +
        'maco bonic facil dificil normal normals millor pitjor primer segon saber se penso crec jo tu ell ella ells elles ' +
        'he has hem heu dos dues tres quatre cinc sis set vuit nou deu casa taula paper dia any vegada vegades cop cops ' +
        'canvi mentre mentres poden pot puc podem podria surt surten posa posar poses hauria cal calen fora sota damunt ' +
        'davant darrere calcula calcular calcules troba trobar mida mides linia recta rectes gelat llauna pilota mesuren ' +
        'nombre numero numeros carrer porta cosa cara clara costa costen esta este esto son tiene tienen pero mas muy ' +
        'cuando porque como mismo misma ser hay del las otro otra'
    ).split(' ');

    // Per saber si ha escrit una frase i no una llista de paraules clau.
    var VERBS = {};
    ('te tenen tiene tienen tingui tinguin tenir tens tinc es son era eren ser siguin sigui esta estan fa fan fas fer ha hi mesura mesuren mesures mesurar acaba acaben ' +
        'surt surten gira giren gires girar girant ocupa ocupen envolta envolten omple omplen cobreix diferencien diferencia sembla semblen assemblen pot poden pots ' +
        'veu veuen veus vol diu diuen comptes compta compten sumes suma sumen sumar multipliques multiplica multiplicar pintes pinta pintar poses posa posar necessites necessita ' +
        'cal calen agafes agafa canvies canvia canvien va van vas saps serveix serveixen comenca pintaries caminaries recorres talla tallen toca toquen porta porten dona donen mous resseguixes ressegueixes hay')
        .split(' ').forEach(function (v) { VERBS[v] = 1; });

    // Lemes comuns a totes les parelles. Cada parella hi afegeix els seus.
    var COMUNS = {
        igual: 'igual iguals iguales mateix mateixa mateixos mateixes mateis mismo misma mismos mismas identic identics',
        diferent: 'diferent diferents diferente diferentes distint distints distinta desigual desiguals',
        un: 'un una 1 sol sola unic unica uno',
        dos: 'dos dues 2 duess',
        tres: 'tres 3',
        quatre: 'quatre 4 cuatre cuatro',
        zero: 'zero 0',
        no: 'no sense sin ningun ninguna tampoc tampoco mai nunca ni',
        cap: 'cap',
        tampoc: 'tampoc tampoco',
        tambe: 'tambe tanbe tamb tambien',
        si: 'si',
        nomes: 'nomes sols solament unicament solo',
        contrast: 'pero canvi mentre mentres sino diferencia diferencien mentres aunque',
        sempre: 'sempre siempre',
        pot: 'pot poden puede pueden',
        es: 'es son era son',
        gran: 'gran grans grossos gros grandes grande',
        petit: 'petit petits petita petites pequenos',
    };
    // Expressions de més d'un mot (ja netes) → lema. Les més llargues, primer.
    var EXPRESSIONS = [
        ['cap dels dos', '@CAP'], ['cap de les dues', '@CAP'], ['cap de tots dos', '@CAP'], ['ni l un ni l altre', '@CAP'], ['ningun dels dos', '@CAP'],
        ['tots dos', '@AB'], ['totes dues', '@AB'], ['els dos', '@AB?'], ['les dues', '@AB?'], ['los dos', '@AB?'], ['las dos', '@AB?'], ['ambdos', '@AB'], ['ambdues', '@AB'],
        ['a diferencia de', '@DIF'], ['a diferencia del', '@DIF'], ['a diferencia dels', '@DIF'], ['en comptes de', '@DIF'],
        ['no te per que', '@NOCAL'], ['no tenen per que', '@NOCAL'], ['no te perque', '@NOCAL'], ['no tenen perque', '@NOCAL'], ['no te pq', '@NOCAL'],
        ['no cal que', '@NOCAL'], ['no cal', '@NOCAL'], ['no necessariament', '@NOCAL'], ['no sempre', '@NOCAL'], ['no tots', '@NOCAL'], ['no totes', '@NOCAL'],
        ['no ha de', '@NOCAL'], ['no han de', '@NOCAL'], ['no siempre', '@NOCAL'],
        ['a vegades', '@POT'], ['de vegades', '@POT'], ['a veces', '@POT'], ['algunes vegades', '@POT'], ['algun cop', '@POT'], ['pot ser', '@POT'], ['poden ser', '@POT'],
        ['no nomes', '@RES'],
        ['l altre', '@ALTRE'], ['l altra', '@ALTRE'], ['el otro', '@ALTRE'],
    ];

    function prepara(P) {
        if (P._lx) return P._lx;
        var forma = {}, llista = [], corrents = {}, k;
        function posa(font) {
            for (k in font) font[k].split(' ').forEach(function (f) {
                forma[f] = k;
            });
        }
        posa(COMUNS);
        posa(P.lector.mots);
        var A = {}, B = {};
        P.A.formes.split(' ').forEach(function (f) { forma[f] = '@A'; A[f] = 1; });
        P.B.formes.split(' ').forEach(function (f) { forma[f] = '@B'; B[f] = 1; });
        CORRENTS.forEach(function (f) { if (!forma[f]) corrents[f] = 1; });
        for (k in forma) if (k.length >= 4) llista.push(k);
        var ex = (P.lector.expressions || []).concat(EXPRESSIONS).map(function (e) { return [e[0].split(' '), e[1]]; });
        ex.sort(function (a, b) { return b[0].length - a[0].length; });
        P._lx = { forma: forma, llista: llista, corrents: corrents, ex: ex };
        return P._lx;
    }

    function lemes(ms, P) {
        var lx = prepara(P), out = [], i, j, k, e, ok, t, best, d, max;
        for (i = 0; i < ms.length; ) {
            ok = false;
            if (!ms[i].talla) for (j = 0; j < lx.ex.length && !ok; j++) {
                e = lx.ex[j][0];
                for (k = 0; k < e.length && ms[i + k] && ms[i + k].m === e[k]; k++);
                if (k === e.length) {
                    out.push({ m: e.join(' '), l: lx.ex[j][1], de: ms[i].de, a: ms[i + k - 1].a });
                    i += k;
                    ok = true;
                }
            }
            if (ok) continue;
            t = ms[i++];
            if (t.talla) { out.push({ m: t.m, l: t.m, de: t.de, a: t.a, talla: true }); continue; }
            if (lx.forma[t.m]) { out.push({ m: t.m, l: lx.forma[t.m], de: t.de, a: t.a }); continue; }
            if (lx.corrents[t.m] || t.m.length < 4 || /^[0-9]/.test(t.m)) { out.push({ m: t.m, l: '', de: t.de, a: t.a }); continue; }
            max = t.m.length <= 5 ? 1 : t.m.length <= 7 ? 1 : 2;
            best = null;
            for (j = 0; j < lx.llista.length; j++) {
                k = lx.llista[j];
                if (k[0] !== t.m[0] && !(k[0] === 'q' && t.m[0] === 'c')) continue; // la primera lletra no se sol fallar
                d = distancia(t.m, k, max);
                if (d <= max && (!best || d < best.d)) best = { d: d, f: k };
            }
            out.push(best ? { m: t.m, l: lx.forma[best.f], de: t.de, a: t.a, falta: best.f } : { m: t.m, l: '', de: t.de, a: t.a });
        }
        return out;
    }

    // ── 3. Oracions ───────────────────────────────────────────────────────────
    function esQui(l) { return l === '@A' || l === '@B' || l === '@AB' || l === '@AB?' || l === '@CAP' || l === '@ALTRE'; }

    function oracions(ls, P) {
        var out = [], act = [], i, j, lim, talla;
        var NOMS = P.lector.noms;
        // «els dos» és el subjecte, si no ve un nom comptable («les dues bases»)
        ls.forEach(function (t, k) {
            if (t.l !== '@AB?') return;
            var s = ls[k + 1];
            t.l = s && NOMS[s.l] ? 'dos' : '@AB';
        });
        // «ni el con ni el cilindre…»: cap dels dos
        var ni = [];
        ls.forEach(function (t, k) { if (t.m === 'ni') ni.push(k); });
        if (ni.length >= 2) {
            var q1 = -1, q2 = -1;
            for (i = ni[0] + 1; i < Math.min(ls.length, ni[0] + 3); i++) if (ls[i].l === '@A' || ls[i].l === '@B') q1 = i;
            for (i = ni[1] + 1; i < Math.min(ls.length, ni[1] + 3); i++) if (ls[i].l === '@A' || ls[i].l === '@B') q2 = i;
            if (q1 > 0 && q2 > 0 && ls[q1].l !== ls[q2].l) ls.splice(ni[0], q2 - ni[0] + 1, { m: 'cap', l: '@CAP', de: ls[ni[0]].de, a: ls[q2].a });
        }
        function tanca() { if (act.length) out.push({ t: act }); act = []; }
        for (i = 0; i < ls.length; i++) {
            var t = ls[i];
            if (t.talla) {
                // «El rombe, no.»: una coma després del subjecte sol no talla
                if (t.m === ',' && act.length && act.some(function (x) { return esQui(x.l); }) && act.every(function (x) { return esQui(x.l) || !x.l; })) continue;
                tanca();
                continue;
            }
            if (t.l === 'contrast' && t.m !== 'diferencia' && t.m !== 'diferencien') { act.push(t); if (act.length > 1) { act.pop(); tanca(); act = [t]; } continue; }
            if (t.m === 'i' || t.m === 'y') {
                // talla si el que ve parla d'algú (o és «els del rombe», «en el rombe»)
                talla = false;
                lim = Math.min(ls.length, i + 9);
                for (j = i + 1; j < lim && !ls[j].talla; j++) {
                    if (ls[j].m === 'i' || ls[j].m === 'y') break;
                    if (esQui(ls[j].l)) { talla = j; break; }
                }
                // «el quadrat i el rombe tenen…»: no es talla, són tots dos
                var nomesArticles = talla && ls.slice(i + 1, talla).every(function (x) { return /^(el|la|l|els|les|un|una|de|del|d|en|al|a)$/.test(x.m); });
                if (nomesArticles && act.length && esQui(act[act.length - 1].l) && act.filter(function (x) { return NOMS[x.l] || P.lector.adjs[x.l]; }).length === 0) {
                    var a1 = act[act.length - 1].l, b1 = ls[talla].l;
                    if ((a1 === '@A' && b1 === '@B') || (a1 === '@B' && b1 === '@A')) {
                        act[act.length - 1] = { m: act[act.length - 1].m, l: '@AB', de: act[act.length - 1].de, a: ls[talla].a };
                        i = talla;
                        continue;
                    }
                }
                if (talla) { tanca(); continue; }
            }
            act.push(t);
        }
        tanca();
        return out;
    }

    // ── 4. Afirmacions ────────────────────────────────────────────────────────
    function afirmacions(text, P) {
        var ls = lemes(mots(text), P), os = oracions(ls, P), NOMS = P.lector.noms, ADJ = P.lector.adjs, SOLS = P.lector.sols || {};
        var af = [], nomAbans = null, quiAbans = null, grupAbans = [], contrast = false, relacio = null, temes = {};
        var NUM = { un: 1, dos: 2, tres: 3, quatre: 4, zero: 0 };

        ls.forEach(function (t) {
            if (t.l === 'contrast' || t.l === 'nomes' || t.l === '@DIF') contrast = true;
            if (NOMS[t.l]) temes[t.l] = 1;
        });

        os.forEach(function (o, io) {
            var ts = o.t, i, j, neg = [], modal = null, quis = [], ev = [], nom = null, dif = -1, condicio = false;
            ts.forEach(function (t, k) {
                if (t.l === 'no' || t.l === 'tampoc') neg.push(k);
                if (t.l === 'cap') neg.push(k);
                if (t.l === '@CAP') neg.push(-1);
                if (t.l === '@NOCAL' || t.l === '@POT') modal = 'V';
                if (t.l === 'pot') modal = 'V';
                if (t.l === '@DIF') dif = k;
                if (esQui(t.l)) quis.push({ k: k, q: t.l });
            });
            // «a diferència del rombe, …»: el rombe hi surt com a contrast, no com a subjecte
            if (dif >= 0) quis = quis.filter(function (q, n) { var pr = quis.filter(function (z) { return z.k > dif; })[0]; return !(pr && pr.k === q.k); });
            quis = quis.map(function (q) {
                var r = q.q === '@A' ? 'A' : q.q === '@B' ? 'B' : q.q === '@ALTRE' ? (quiAbans === 'A' ? 'B' : quiAbans === 'B' ? 'A' : null) : 'AB';
                return { k: q.k, q: r };
            });
            condicio = io < os.length && ts.length && ts[0].l === 'si' && ts.length > 2;
            // «el cilindre no acaba en punta com el con»: el con hi surt per contrast
            if (neg.length) quis = quis.filter(function (q) {
                var p = q.k - 1;
                while (p > 0 && /^(el|la|l|els|les|un|una|en|al)$/.test(ts[p].m)) p--;
                if (p > 0 && ts[p].m === 'com' && quis.length > 1) { contrast = true; return false; }
                return true;
            });

            function qui(k) {
                var esq = quis.filter(function (q) { return q.k <= k; }), dre = quis.filter(function (q) { return q.k > k; });
                if (esq.length) return esq[esq.length - 1].q;
                if (dre.length) return dre[0].q;
                return quiAbans;
            }
            function negat(k) { return neg.some(function (n) { return n < k; }); }
            function posa(c, de, a, extra) {
                var e = { c: c, de: ts[de].de, a: ts[a].a, qui: qui(a), neg: negat(a), modal: modal, k: a };
                for (var x in extra || {}) e[x] = extra[x];
                ev.push(e);
            }

            function tapat(k) {
                var p = k - 1;
                while (p >= 0 && !ts[p].l && /^(de|d|del|dels|la|el|l|les|els|que|hi|ha|una|un)$/.test(ts[p].m)) p--;
                return p >= 0 && P.lector.tapa && P.lector.tapa[ts[p].l] && P.lector.tapa[ts[p].l].indexOf(ts[k].l) >= 0;
            }

            for (i = 0; i < ts.length; i++) {
                var t = ts[i], l = t.l, seg = null, sj = -1;
                if (tapat(i)) continue;
                if (NOMS[l]) {
                    nom = l;
                    // el nom ja diu alguna cosa per ell mateix («vèrtex», «vora»)
                    if (SOLS[l]) posa(l, i, i);
                    continue;
                }
                if (SOLS[l]) { posa(l, i, i); continue; }
                // nom que ve tot seguit (salta articles i «sols»)
                for (j = i + 1; j < Math.min(ts.length, i + 4); j++) {
                    if (NOMS[ts[j].l]) { seg = ts[j].l; sj = j; break; }
                    if (ts[j].l && !NUM.hasOwnProperty(ts[j].l) && ts[j].l !== 'igual') break;
                    if (!ts[j].l && ['de', 'd', 'els', 'les', 'el', 'la', 'l', 'sola', 'sol'].indexOf(ts[j].m) < 0) break;
                }
                if (ADJ[l]) {
                    var davant = (l === 'igual' || l === 'diferent') && sj === i + 1;
                    if (davant) {
                        // «els mateixos costats», «diferents angles»: compara les dues figures
                        var q0 = qui(sj);
                        posa((q0 === 'AB' || q0 === null ? 'cmp:' : '') + seg + ':' + l, i, sj);
                        nom = seg;
                        i = sj;
                        continue;
                    }
                    var n = nom || (sj >= 0 && sj <= i + 2 ? seg : null) || (ADJ[l] !== true ? ADJ[l] : null) || nomAbans;
                    if (n) posa(n + ':' + l, i, i);
                    else posa(':' + l, i, i);
                    continue;
                }
                if (NUM.hasOwnProperty(l)) {
                    if (sj >= 0 && sj <= i + 3) {
                        // «dues bases», «una base circular»
                        posa(seg + ':' + NUM[l], i, sj);
                        nom = seg;
                        i = sj;
                        if (SOLS[seg] && NOMS[seg] !== 'compta') posa(seg, sj, sj);
                        continue;
                    }
                    // «el cilindre en té dues», «el con només una», «dues planes» (el nom ja s'ha dit)
                    var seguent = ts[i + 1];
                    if ((nom || nomAbans) && seguent && ADJ[seguent.l] && ADJ[seguent.l] === (nom || nomAbans) && NOMS[nom || nomAbans] === 'compta') {
                        posa((nom || nomAbans) + ':' + NUM[l], i, i + 1);
                        continue;
                    }
                    if ((nom || nomAbans) && (!seguent || !seguent.l || seguent.l === 'no') && quis.length && !(seguent && /^(figura|cos|poligon|triangle|rectangle)/.test(seguent.m))) {
                        if (NOMS[nom || nomAbans] === 'compta') posa((nom || nomAbans) + ':' + NUM[l], i, i, { heretat: !nom });
                    }
                }
            }

            // una expressió més precisa tapa la que hi ha a dins («una tapa a dalt i una a baix» són dues)
            if (P.lector.anula) for (var fort in P.lector.anula) if (ev.some(function (e) { return e.c === fort; })) {
                ev = ev.filter(function (e) { return P.lector.anula[fort].indexOf(e.c) < 0; });
            }

            // «i el rombe no», «i els del quadrat sí», «i el rombe també»
            var fortes = ev.filter(function (e) { return true; });
            if (!fortes.length && quis.length && grupAbans.length) {
                var te = {};
                ts.forEach(function (t) { te[t.l || t.m] = 1; });
                var el = te['tampoc'] || (te['no'] && !te['si']) || te['cap'] ? 'no' : te['tambe'] ? 'igual' : te['si'] && ts[0].l !== 'si' ? 'si' : te['@NOCAL'] || te['@POT'] ? 'V' : null;
                if (ts.length === 1 || el) {
                    var q1 = quis[quis.length - 1].q;
                    if (el) grupAbans.forEach(function (e) {
                        if (e.c.indexOf('cmp:') === 0) return;
                        ev.push({ c: e.c, de: ts[0].de, a: ts[ts.length - 1].a, qui: q1, neg: el === 'no' ? true : el === 'si' || el === 'V' ? false : e.neg, modal: el === 'V' ? 'V' : null, el: true });
                    });
                }
            }

            // «es diferencien en els costats», «la diferència són les bases»: compara les dues figures
            var difereixen = ts.some(function (t, k) { return /^(diferenci(a|en|es)|distingei(x|xen))$/.test(t.m) || (t.l === 'diferent' && ts[k + 1] && ts[k + 1].m === 'en'); });
            if (difereixen && nom && (P.lector.compara || {})[nom] && quis.every(function (q) { return q.q === 'AB'; }) && ev.every(function (e) { return e.c === nom; })) {
                ev = [{ c: 'cmp:' + nom + ':diferent', de: ts[0].de, a: ts[ts.length - 1].a, qui: 'AB', neg: neg.length > 0, modal: null, k: 0 }];
            }

            // «un quadrat és un rombe amb…», «si un rombe té… és un quadrat»
            var ka = -1, kb = -1, kes = -1;
            ts.forEach(function (t, k) { if (t.l === '@A' && ka < 0) ka = k; if (t.l === '@B' && kb < 0) kb = k; if (t.l === 'es' && kes < 0) kes = k; });
            // entre «és» i el nom només hi pot haver articles: «un rombe és més llarg que un quadrat» no és una relació
            var directe = kes >= 0 && ts.slice(kes + 1, Math.max(ka, kb)).every(function (t) { return /^(un|una|el|la|l|els|les|de|d|tipus|mena|classe|cas|particular|especial|sempre|tambe|a vegades|de vegades|no sempre)$/.test(t.m); });
            if (!P.inclusio || !directe) {
                // només té sentit quan una cosa és un cas particular de l'altra
            } else if (ka >= 0 && kb > ka && kes > ka && kes < kb && !negat(kb)) {
                relacio = 'A-es-B';
                ev.forEach(function (e) { if (e.k > kb) { e.qui = 'A'; e.genere = true; } });
            } else if (kb >= 0 && ka > kb && condicio) {
                relacio = 'si-B-es-A';
                ev.forEach(function (e) { e.qui = 'A'; e.genere = true; });
            } else if (kb >= 0 && ka > kb && kes > kb && kes < ka) {
                relacio = modal || neg.length ? 'B-no-es-A' : 'B-es-A';
                ev.forEach(function (e) { if (e.k > ka) e.girat = true; });
            }
            if (condicio && relacio === null) o.condicio = true;

            af = af.concat(ev);
            if (ev.length) grupAbans = ev;
            if (nom) nomAbans = nom;
            if (quis.length) quiAbans = quis[quis.length - 1].q || quiAbans;
        });
        // «si un rombe té els angles rectes, és un quadrat» (la coma havia tallat la frase)
        if (P.inclusio && !relacio && os.length > 1 && os[0].t[0].l === 'si') {
            var p0 = os[0].t.map(function (t) { return t.l; }), p1 = os[1].t.map(function (t) { return t.l; });
            if (p0.indexOf('@B') >= 0 && p1.indexOf('@A') >= 0 && p1.indexOf('es') >= 0) {
                relacio = 'si-B-es-A';
                af.forEach(function (e) { e.qui = 'A'; e.genere = true; });
            }
        }
        return { mots: ls, af: af, contrast: contrast, relacio: relacio, temes: temes, noms: nomAbans };
    }

    // ── 5. Veredicte ──────────────────────────────────────────────────────────
    // Una afirmació, contra la taula: 'cert' · 'fals' · 'matis' (cert com a diferència, però hi ha casos)
    function contrasta(v, positiu, modal) {
        if (modal === 'V') return v === 'V' ? 'cert' : v === 'S' ? 'fals' : 'fals';
        if (positiu) return v === 'S' ? 'cert' : 'fals';
        return v === 'N' ? 'cert' : v === 'V' ? 'matis' : 'fals';
    }

    function llegeix(text, P) {
        var r = afirmacions(text, P), dites = [], errors = [], cobert = { A: false, B: false }, comu = false, feble = null, tema = null, faltes = {};
        var trets = {};
        P.trets.forEach(function (t) { trets[t.id] = t; });
        r.mots.forEach(function (m) {
            if (P.lector.escriptura && P.lector.escriptura[m.m]) faltes[P.lector.escriptura[m.m]] = 1;
            else if (m.falta && P.lector.ortografia && P.lector.ortografia[m.l]) faltes[P.lector.ortografia[m.l]] = 1;
        });

        // Confusions conegudes: tenen missatge propi i manen sobre la resta
        var confusio = null;
        (P.lector.confusions || []).forEach(function (c) {
            if (!confusio && c.si(r, text)) confusio = c;
        });

        r.af.forEach(function (e) {
            var c = P.lector.conceptes[e.c], q, i, t, pos, v, res;
            if (e.c.indexOf('cmp:') === 0) {
                // «els mateixos angles», «diferents angles»: es compara la fila de la taula
                t = trets[(P.lector.compara || {})[e.c.split(':')[1]]];
                if (!t) return;
                var difereix = t.val[0] !== t.val[1], diuIgual = /:igual$/.test(e.c) !== e.neg;
                if (diuIgual === difereix) errors.push({ tret: t, e: e, cmp: true });
                else if (difereix) tema = t;
                else comu = true;
                dites.push({ qui: 'AB', tret: t, res: diuIgual === difereix ? 'fals' : 'cert', de: e.de, a: e.a, cmp: diuIgual ? 'igual' : 'diferent' });
                return;
            }
            if (!c) return;
            t = trets[c[0]];
            pos = (c[1] > 0) !== !!e.neg;
            if (t.nomesSi && !pos) return;
            if (e.modal === 'V') pos = true;
            q = e.qui === 'AB' || e.qui === null ? (e.qui === null && !P.lector.senseSubjecte ? [] : ['A', 'B']) : [e.qui];
            if (e.qui === null) {
                // sense subjecte: val per a tots dos si és un tret comú; si no, és el tema
                if (t.val[0] === t.val[1] && contrasta(t.val[0], pos, e.modal) === 'cert') { comu = true; dites.push({ qui: 'AB', tret: t, pos: pos, res: 'cert', de: e.de, a: e.a }); }
                // «els costats són diferents»: en això són iguals, i no cal saber de qui parla
                else if (t.val[0] === t.val[1] && t.nom && /:(diferent|varia)$/.test(e.c)) { errors.push({ tret: t, e: e, cmp: true }); dites.push({ qui: 'AB', tret: t, res: 'fals', de: e.de, a: e.a, cmp: 'diferent' }); }
                else tema = tema || t;
                return;
            }
            res = [];
            for (i = 0; i < q.length; i++) {
                v = t.val[q[i] === 'A' ? 0 : 1];
                res.push(contrasta(v, pos, e.modal));
            }
            // de qui és falsa: 'A', 'B' o 'AB' (per saber qui ha de contestar)
            var mal = q.filter(function (x, k) { return res[k] === 'fals'; }).join('');
            dites.push({ qui: e.qui, tret: t, pos: pos, modal: e.modal, res: mal ? 'fals' : res[0], mal: mal, de: e.de, a: e.a, el: e.el });
            if (mal) { errors.push({ tret: t, e: e, qui: mal.charAt(0) }); return; }
            if (t.feble) { feble = t; return; }
            if (t.val[0] === t.val[1]) { comu = true; return; }
            cobert[e.qui] = true;
            if (e.genere) cobert.A = cobert.B = true;
        });

        var ver, falta = null, frase = r.mots.some(function (m) { return m.m.split(' ').some(function (x) { return VERBS[x]; }) || (P.lector.verbs && P.lector.verbs[m.l]); });
        if (!frase && r.af.length && r.mots.length > 3) {
            return { ver: 'mig', senseVerb: true, dites: [], errors: [], confusio: null, falta: null, comu: false, feble: null, tema: null, relacio: r.relacio, faltes: Object.keys(faltes), lectura: r };
        }
        if (confusio) ver = confusio.ver || 'fals';
        else if (errors.length) ver = 'fals';
        else if ((cobert.A && cobert.B) || ((cobert.A || cobert.B) && r.contrast && !feble)) ver = 'be';
        else if (cobert.A || cobert.B) { ver = 'mig'; falta = cobert.A ? 'B' : 'A'; }
        else if (feble || comu || tema || r.relacio === 'A-es-B' || r.relacio === 'B-no-es-A') ver = 'mig';
        else {
            // cap afirmació, però parla d'una cosa que compta («Els angles.»)
            var n = Object.keys(r.temes).filter(function (x) { return P.lector.temes && P.lector.temes[x]; });
            if (n.length) { ver = 'mig'; tema = trets[P.lector.temes[n[0]]]; } else ver = 'vague';
        }
        return { ver: ver, dites: dites, errors: errors, confusio: confusio, falta: falta, comu: comu, feble: feble, tema: tema, relacio: r.relacio, faltes: Object.keys(faltes), lectura: r };
    }

    return { mots: mots, lemes: lemes, afirmacions: afirmacions, llegeix: llegeix, distancia: distancia };
});
