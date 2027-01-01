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
        if (c === 'π') return 'pi';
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
            if (/[.\-•]/.test(c) && /l/i.test(text[i - 1] || '') && /l/i.test(text[i + 1] || '')) continue; // «el.lipse», «el-lipse»
            if (c === 'º' || c === '°') {
                tanca(i);
                out.push({ m: 'graus', de: i, a: i + 1 });
                continue;
            }
            if (c === '=') { // «d = 2r»
                tanca(i);
                out.push({ m: 'es', de: i, a: i + 1 });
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
        'cuando porque como mismo misma ser hay del las otro otra seu seva seus seves meu meva meus meves'
    ).split(' ');

    // Per saber si ha escrit una frase i no una llista de paraules clau.
    var VERBS = {};
    ('te tenen tiene tienen tingui tinguin tenir tens tinc es son era eren ser siguin sigui esta estan fa fan fas fer ha hi mesura mesuren mesures mesurem mesuro mesurar acaba acaben ' +
        'surt surten gira giren gires girar girant ocupa ocupen envolta envolten omple omplen cobreix diferencien diferencia sembla semblen assemblen pot poden pots ' +
        'veu veuen veus vol diu diuen comptes compta compten sumes suma sumen sumar multipliques multiplica multiplicar pintes pinta pintar poses posa posar necessites necessita ' +
        'cal calen agafes agafa canvies canvia canvien va van vas saps serveix serveixen comenca pintaries caminaries recorres talla tallen toca toquen porta porten dona donen mous resseguixes ressegueixes hay ' +
        'uneix uneixen forma formen calcula calcules calculen queda queden quedar entra entren arriba arriben arribar troba troben trobes trobem trobo escolliria escolliries escullo escull triaria trio menja mengen sabem obtens obtenim obte ajunta ajunten limita limiten diem dius conte contenen correspon representa caben comparteixen creix creixen multiplica depen depenen passa passen compta quedaria forman tanquen tanca ' +
        'inclou inclouen conte dibuixa dibuixen dibuixes dibuixar divideix divideixen dividir parteix parteixen travessa travessen dobla doblen dobles augmenta augmenten disminueix disminueixen ' +
        'coincideix coincideixen encaixa encaixen separa separen segueix segueixen comencen neix neixen pesa pesen cobreixen cobrir omplir omples construeix construeixen equival equivalen ' +
        'indica indiquen expressa expressen descriu cauen cau tomba tomben redueix aprima estreny eixampla fes feu tenint tenia havia hagi hauria seria serien sigues baixa baixen puja pugen fos fossin sera seran tingues tinguessin tindria tindrien compleix compleixen complir falla fallen fallar quedi pertany pertanyen junta junten estreny duplica duplicar serveixi han estar completa completen completar completi falta falten agafen agafar supera superen val valen volen significa signifiquen parlem parlen parla miro mires mirem veig assembla assemblar afegeixes afegeix afegir apunta apunten apuntar existeix existeixen continua continuen deixa deixen atura aturen')
        .split(' ').forEach(function (v) { VERBS[v] = 1; });

    // Lemes comuns a totes les parelles. Cada parella hi afegeix els seus.
    var COMUNS = {
        igual: 'igual iguals iguales mateix mateixa mateixos mateixes mateis mismo misma mismos mismas identic identics',
        diferent: 'diferent diferents diferente diferentes distint distints distinta desigual desiguals',
        un: 'un una 1 sol sola unic unica uno',
        dos: 'dos dues 2 duess',
        tres: 'tres 3',
        quatre: 'quatre 4 cuatre cuatro',
        cinc: 'cinc 5 cinco',
        sis: 'sis 6 seis',
        set: 'set 7 siete',
        vuit: 'vuit 8 ocho',
        dotze: 'dotze 12 doce',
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
        es: 'es son era seria serien sera seran anomena anomenen',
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
        ['hi cap', ''], // del verb «cabre»: no és cap negació
        ['cap a', ''], ['cap al', ''], ['cap als', ''], ['cap amunt', ''], ['cap avall', ''], ['cap endavant', ''], ['cap enrere', ''], // una direcció, tampoc
        ['es pot', ''], ['es poden', ''], ['se puede', ''], ['se pueden', ''], ['pot fer se', ''], ['poden fer se', ''], ['pot formar se', ''], ['poden formar se', ''], // «es pot dividir» no vol dir «de vegades»
        ['l altre', '@ALTRE'], ['l altra', '@ALTRE'], ['el otro', '@ALTRE'],
        ['un al costat de l altre', ''], ['una al costat de l altra', ''], ['l un amb l altre', ''], ['l una amb l altra', ''], ['l un de l altre', ''], ['l una de l altra', ''], ['l un a l altre', ''], ['l una a l altra', ''], // no parla de cap dels dos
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
        var lx = prepara(P), out = [], alies = P.lector.alies || {}, i, j, k, e, ok, t, best, d, max;
        // «la rodona» és «el cercle»: les expressions només cal escriure-les amb una de les dues paraules
        ms = ms.map(function (x) { return alies[x.m] ? { m: alies[x.m], de: x.de, a: x.a } : x; });
        // «linscrit», «lesfera», «laltre»: sense l'apòstrof
        ms = ms.reduce(function (o, x) {
            var r = x.m.slice(1);
            if (!x.talla && /^l[aeiouh]/.test(x.m) && !lx.forma[x.m] && !lx.corrents[x.m] && (lx.forma[r] || /^(altr[ae]|una?)$/.test(r))) return o.concat({ m: 'l', de: x.de, a: x.de + 1 }, { m: r, de: x.de + 1, a: x.a });
            o.push(x);
            return o;
        }, []);
        // «quan dues secants formen…, són perpendiculars»: al principi, vol dir «si»
        if (ms.length && /^(quan|cuan)$/.test(ms[0].m)) ms[0] = { m: 'si', de: ms[0].de, a: ms[0].a };
        for (i = 0; i < ms.length; ) {
            ok = false;
            if (!ms[i].talla) for (j = 0; j < lx.ex.length && !ok; j++) {
                e = lx.ex[j][0];
                for (k = 0; k < e.length && ms[i + k] && ms[i + k].m === e[k]; k++);
                // «$»: només si l'expressió és al final de l'oració
                if (k === e.length || (k === e.length - 1 && e[k] === '$' && (!ms[i + k] || ms[i + k].talla))) {
                    // «cercle té àrea» → '@B dins': una expressió pot dir de qui parla i què en diu
                    lx.ex[j][1].split(' ').forEach(function (l, z) { out.push({ m: z ? '' : e.slice(0, k).join(' '), l: l, de: ms[i].de, a: ms[i + k - 1].a }); });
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
        return mides(costatsAmbMida(sumes(out, P), P));
    }

    /** «Els angles sumen 200 graus»: qualsevol suma que no sigui la que surt a les dades (lector.adjs.saltre). */
    function sumes(ls, P) {
        if (!P.lector.adjs.saltre) return ls;
        ls.forEach(function (t, i) {
            if (!/^sum(a|en|ar|ant|aran|in)$/.test(t.m)) return;
            for (var j = i + 1; j < i + 4 && ls[j]; j++) if (/^\d{2,}$/.test(ls[j].m) && (!ls[j].l || ls[j].l === 'recte')) {
                ls[j].l = 'saltre';
                if (ls[j + 1] && ls[j + 1].m === 'graus') ls[j + 1].l = '';
                return;
            }
        });
        return ls;
    }
    /**
     * «Dos costats de 6 cm i dos de 4 cm», «quatre costats de 4 cm»: si hi són tots (lector.costats), diu si són iguals.
     * lector.duesMides és el lema que toca quan no ho són.
     */
    function costatsAmbMida(ls, P) {
        var N = { un: 1, dos: 2, tres: 3, quatre: 4 }, out = [], i, j, tram, trams, nom, fi;
        if (!P.lector.costats) return ls;
        function llegeixTram(k) { // «dos [costats] [que fan | de] 6 [cm]»
            var n = ls[k] && N[ls[k].l], c = false, x;
            if (!n) return null;
            for (k++; ls[k] && (ls[k].l === 'costat' || /^(de|d|que|fan|fa|mesuren|mesura|altres|en)$/.test(ls[k].m)); k++) if (ls[k].l === 'costat') c = true;
            if (!ls[k] || !/^\d+$/.test(ls[k].m) || !/^(de|d|fan|fa|mesuren|mesura)$/.test(ls[k - 1].m)) return null;
            x = ls[k].m;
            if (ls[k + 1] && /^(cm|m|mm|centimetres?|metres?)$/.test(ls[k + 1].m)) k++;
            return { n: n, x: x, costat: c, fi: k };
        }
        for (i = 0; i < ls.length; i++) {
            trams = [];
            nom = false;
            fi = -1;
            for (j = i; (tram = llegeixTram(j)); j++) {
                trams.push(tram);
                nom = nom || tram.costat;
                fi = tram.fi;
                j = fi + 1;
                if (!ls[j] || !/^(i|y|,)$/.test(ls[j].m)) break;
                while (ls[j + 1] && /^(els|les|el|la|l)$/.test(ls[j + 1].m)) j++;
            }
            if (trams.length && (nom || trams.length > 1) && trams.reduce(function (s, x) { return s + x.n; }, 0) === P.lector.costats) {
                if (trams.every(function (x) { return x.x === trams[0].x; })) out.push({ m: 'costats', l: 'costat', de: ls[i].de, a: ls[i].a }, { m: 'iguals', l: 'igual', de: ls[i].de, a: ls[fi].a });
                else out.push({ m: P.lector.duesMides, l: P.lector.duesMides, de: ls[i].de, a: ls[fi].a });
                i = fi;
            } else out.push(ls[i]);
        }
        return out;
    }

    /** «igual d'alt que d'ample», «més alt que ample», «llargada, amplada i altura diferents»: una sola idea, encara que hi hagi comes. */
    function mides(ls) {
        var MIDA = /^(alts?|alta|altes|altura|amples?|ampla|amplada|llargs?|llarga|llargues|llargada|longitud)$/, LLIGA = /^(d|de|la|l|i|y|que|com|tan|,)$/, out = [], i, j, n, fi, que;
        for (i = 0; i < ls.length; i++) {
            que = ls[i].l === 'igual' || ls[i].m === 'tan' ? 'igualmida' : ls[i].m === 'mes' ? 'mesdunamida' : '';
            for (j = que ? i + 1 : i, n = 0, fi = -1; ls[j]; j++) {
                if (MIDA.test(ls[j].m) && ls[j].l.charAt(0) !== '@') { n++; fi = j; }
                else if (!LLIGA.test(ls[j].m) || (!que && !n)) break;
            }
            j = fi + 1; // «… iguals» o «… són iguals»
            if (ls[j] && ls[j].l === 'es') j++;
            if (!que && n > 1 && ls[j] && /^(igual|diferent)$/.test(ls[j].l)) que = ls[fi = j].l === 'igual' ? 'igualmida' : 'mesdunamida';
            if (que && n > 1) {
                out.push({ m: que, l: que, de: ls[i].de, a: ls[fi].a });
                i = fi;
            } else out.push(ls[i]);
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
        // «dos costats iguals i l'altre pot ser més llarg»: l'altre és el costat que falta, no l'altra figura
        ls.forEach(function (t, k) {
            var nom = t.l === '@ALTRE' && k > 1 && /^(i|y|,)$/.test(ls[k - 1].m) && (P.lector.iguals || {})[ls[k - 2].l], s;
            if (!nom) return;
            for (s = k + 1; ls[s] && (/^(no|ser|mes|menys|una|mica|sigui|es)$/.test(ls[s].m) || /^(pot|es|@POT|@NOCAL)$/.test(ls[s].l)); s++);
            if (!ls[s] || ls[s].talla ? s > k + 1 : /^(igual|diferent|llarg|gran|petit)$/.test(ls[s].l)) t.l = nom;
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
                // «i el que surt de la vora és l'inscrit»: qui és es diu al final
                lim = Math.min(ls.length, i + (ls[i + 2] && ls[i + 2].m === 'que' && /^(el|la|els|les)$/.test(ls[i + 1].m) ? 14 : 9));
                for (j = i + 1; j < lim && !ls[j].talla; j++) {
                    if (ls[j].m === 'i' || ls[j].m === 'y') break;
                    if (esQui(ls[j].l)) { talla = j; break; }
                }
                // «el quadrat i el rombe tenen…»: no es talla, són tots dos (però a «l'àrea és per pintar el cercle i la longitud…» ja hi havia un subjecte)
                var nomesArticles = talla && ls.slice(i + 1, talla).every(function (x) { return /^(el|la|l|els|les|un|una|de|del|d|en|al|a)$/.test(x.m); });
                if (nomesArticles && act.length && esQui(act[act.length - 1].l) && act.filter(function (x) { return esQui(x.l); }).length === 1 && act.filter(function (x) { return NOMS[x.l] || P.lector.adjs[x.l]; }).length === 0) {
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
    var ARTICLE = /^(el|la|l|els|les|un|una)$/;
    /**
     * «es diferencien perquè un té dues bases i l'altre…»: «un», seguit d'un verb, és un dels dos, i no diu quin. Només al
     * principi de l'oració o després d'un nexe: a «és una mesura» no és cap subjecte, i «cada un té» són tots dos.
     */
    function pronom(ts, k) {
        var v = ts[k + 1];
        if (!/^una?$/.test(ts[k].m) || !v || (k && !/^(perque|pq|porque|que|pero|mentres?|canvi|si|quan|l|i|y|doncs|nomes|sols|com|ja)$/.test(ts[k - 1].m))) return false;
        while (v && /^(no|es|s|en|n|hi|li|el|la|nomes|sempre|mai|si|que)$/.test(v.m) && ts[k + 2] && !VERBS[v.m]) v = ts[++k + 1];
        return !!v && !!VERBS[v.m.split(' ')[0]];
    }
    function afirmacions(text, P) {
        var ls = lemes(mots(text), P), os = oracions(ls, P), NOMS = P.lector.noms, ADJ = P.lector.adjs, SOLS = P.lector.sols || {}, IGUALS = P.lector.iguals || {};
        var af = [], nomAbans = null, quiAbans = null, grupAbans = [], contrast = false, relacio = null, temes = {}, genereAbans = false;
        var NUM = { un: 1, dos: 2, tres: 3, quatre: 4, cinc: 5, sis: 6, set: 7, vuit: 8, dotze: 12, zero: 0 };

        ls.forEach(function (t) {
            if (t.l === 'contrast' || t.l === 'nomes' || t.l === '@DIF' || t.l === '@COM') contrast = true; // @COM: «el doble del radi» ja compara
            if (NOMS[t.l]) temes[t.l] = 1;
        });

        os.forEach(function (o, io) {
            var ts = o.t, i, j, neg = [], modal = null, mai = false, sempre = false, quis = [], ev = [], nom = null, dif = -1, condicio = false;
            ts.forEach(function (t, k) {
                if (t.l === 'no' || t.l === 'tampoc') neg.push(k);
                if (t.l === 'cap') neg.push(k);
                if (t.l === '@CAP') neg.push(-1);
                if (t.l === '@NOCAL' || t.l === '@POT') modal = 'V';
                if (t.l === 'pot') modal = 'V';
                if (t.l === '@DIF') dif = k;
                if (esQui(t.l)) quis.push({ k: k, q: t.l });
                else if (pronom(ts, k)) quis.push({ k: k, q: '@UN' });
            });
            // «no pot tenir», «no té mai», «cap rombe té»: no passa en cap cas (en canvi, «pot no tenir» vol dir «de vegades»)
            ts.forEach(function (t, k) {
                if (/^(mai|nunca|jamas)$/.test(t.m) || (t.l === 'cap' && ts[k + 1] && esQui(ts[k + 1].l))) mai = true;
                if (t.l === 'sempre') sempre = true;
                if ((t.l === 'pot' || /^(pot|poden) ser$/.test(t.m)) && neg.some(function (n) { return n >= 0 && n < k; })) mai = true;
            });
            if (mai) modal = null;
            // «a diferència del rombe, …»: el rombe hi surt com a contrast, no com a subjecte
            if (dif >= 0) quis = quis.filter(function (q, n) { var pr = quis.filter(function (z) { return z.k > dif; })[0]; return !(pr && pr.k === q.k); });
            quis = quis.map(function (q) {
                var r = q.q === '@A' ? 'A' : q.q === '@B' ? 'B' : q.q === '@UN' ? null : q.q === '@ALTRE' ? (quiAbans === 'A' ? 'B' : quiAbans === 'B' ? 'A' : null) : 'AB';
                return { k: q.k, q: r, rol: r ? undefined : q.q === '@UN' ? 'un' : 'altre' };
            });
            condicio = io < os.length && ts.length && ts[0].l === 'si' && ts.length > 2;
            // «el cilindre no acaba en punta com el con», «el con és com un cilindre…»: el segon hi surt per comparar
            // (en canvi, «tant el con com el cilindre» són tots dos)
            quis = quis.filter(function (q) {
                var p = q.k - 1;
                while (p > 0 && /^(el|la|l|els|les|un|una|en|al)$/.test(ts[p].m)) p--;
                // «el con s'assembla a la piràmide, però…»: continua parlant del con
                if (p > 0 && quis.length > 1 && quis[0] !== q && ts.slice(Math.max(0, p - 2), p + 1).some(function (t) { return /^(assembl(a|en|ar)|sembl(a|en|ant|ants))$/.test(t.m); })) return false;
                if (p <= 0 || ts[p].m !== 'com' || quis.length < 2) return true;
                if (ts.slice(0, p).some(function (t) { return t.m === 'tant'; })) { q.q = 'AB'; return true; }
                if (neg.length) contrast = true;
                return false;
            });

            // «més llarg que l'altura», «menor o igual que el costat»: el segon hi surt per comparar, no com a subjecte
            var comparat = quis.filter(function (q) {
                var p = q.k - 1;
                while (p > 0 && /^(el|la|l|els|les|un|una|en|al)$/.test(ts[p].m)) p--;
                return p > 0 && ts[p].m === 'que' && ts.slice(0, p).some(function (t) { return /^(mes|menys)$|^(mes|menys|fa mes|fa menys|mesura mes|mesura menys) |\b(menor|major)s?\b/.test(t.m) || /^(fa|mesura) (mes|menys)$/.test(t.m); });
            });
            if (comparat.length) quis = quis.filter(function (q) { return comparat.indexOf(q) < 0; });

            function subj(k) {
                var esq = quis.filter(function (q) { return q.k <= k; }), dre = quis.filter(function (q) { return q.k > k; });
                return esq.length ? esq[esq.length - 1] : dre.length ? dre[0] : { q: quiAbans };
            }
            function qui(k) { return subj(k).q; }
            // negaTot: «un cub no té costats»; la negació val per a tota l'oració, encara que «cub» vagi davant
            // «no es pot mesurar perquè és infinita»: la negació no passa de «perquè»
            function negat(k) { return P.lector.negaTot ? neg.length > 0 : neg.some(function (n) { return n < k && !ts.slice(Math.max(n, 0), k).some(function (t) { return t.m === 'perque'; }); }); }
            // «es tallen en un punt i poden formar angles diferents»: el «poden» només val per al que ve després de la «i»
            function pot(k) {
                var m = -1;
                ts.forEach(function (t, z) { if (m < 0 && /^(@NOCAL|@POT|pot)$/.test(t.l)) m = z; });
                return m > k && ts.slice(k, m).some(function (t) { return t.m === 'i' || t.m === 'y'; }) ? null : modal;
            }
            function posa(c, de, a, extra) {
                var e = { c: c, de: ts[de].de, a: ts[a].a, qui: qui(a), rol: subj(a).rol, neg: negat(a), modal: pot(a), mai: mai, sempre: sempre, k: a, o: io };
                for (var x in extra || {}) e[x] = extra[x];
                ev.push(e);
            }

            function tapat(k) {
                var p = k - 1;
                while (p >= 0 && (!ts[p].l || ts[p].l === 'un') && /^(de|d|del|dels|la|el|l|les|els|que|hi|ha|una|un|1)$/.test(ts[p].m)) p--;
                return p >= 0 && P.lector.tapa && P.lector.tapa[ts[p].l] && P.lector.tapa[ts[p].l].indexOf(ts[k].l) >= 0;
            }

            var on = -1, amb = null, quants = null; // on és el nom d'ara, el nom que hi va lligat («els costats i els angles iguals») i quants n'hi ha
            for (i = 0; i < ts.length; i++) {
                var t = ts[i], l = t.l, seg = null, sj = -1;
                if (tapat(i)) continue;
                if (NOMS[l]) {
                    amb = nom && nom !== l && ts.slice(on + 1, i).length && ts.slice(on + 1, i).every(function (x) { return /^(i|y|els|les|el|la|l|tots|totes)$/.test(x.m); }) ? nom : null;
                    nom = l;
                    on = i;
                    quants = i && /^(algun|alguna|alguns|algunes|certs|certes)$/.test(ts[i - 1].m) ? 'alguns' : null; // «té alguns costats iguals»
                    // el nom ja diu alguna cosa per ell mateix («vèrtex», «vora»)
                    if (SOLS[l]) posa(l, i, i);
                    continue;
                }
                if (SOLS[l] || l === 'igualmida' || l === 'mesdunamida') {
                    posa(l, i, i);
                    if (IGUALS[l]) { nom = IGUALS[l]; on = i; quants = null; } // «dos costats iguals»: el que ve també parla de costats
                    continue;
                }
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
                        posa(!subj(sj).rol && (q0 === 'AB' || q0 === null) ? 'cmp:' + seg + ':' + l : seg + ':' + l, i, sj); // «un té la mateixa mida que l'original i l'altre no» no les compara entre elles
                        nom = seg;
                        i = sj;
                        continue;
                    }
                    var n = nom || (sj >= 0 && sj <= i + 2 ? seg : null) || (ADJ[l] !== true ? ADJ[l] : null) || nomAbans;
                    if (n && n === nom && amb) posa(amb + ':' + l, i, i);
                    // «dos angles iguals»: només parla de dos
                    if (n) posa(n + ':' + l, i, i, n === nom && quants !== null ? { quants: quants } : {});
                    // «les tres mides són iguals i a l'ortoedre poden ser diferents»: encara parla de les mides
                    else if (/^(igual|diferent)$/.test(l) && grupAbans.some(function (e) { return /^(igualmida|mesdunamida)$/.test(e.c); })) posa(l === 'igual' ? 'igualmida' : 'mesdunamida', i, i);
                    else posa(':' + l, i, i);
                    continue;
                }
                if (NUM.hasOwnProperty(l) && !(i && /^(de|d)$/.test(ts[i - 1].m) && sj < 0)) {
                    if (sj >= 0 && sj <= i + 3) {
                        // «dues bases», «una base circular»
                        posa(seg + ':' + NUM[l], i, sj, { sol: sj === ts.length - 1, nomes: ts.slice(Math.max(0, i - 3), sj).some(function (x) { return x.l === 'nomes' || /^(sol|sola|unic|unica)$/.test(x.m); }) });
                        nom = seg;
                        i = sj;
                        quants = NUM[l];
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
                        var comptat = nom || nomAbans;
                        if (NOMS[comptat] === 'compta') {
                            posa(comptat + ':' + NUM[l], i, i, { heretat: !nom });
                            // «té tres costats iguals i l'isòsceles, dos»: en té dos d'iguals
                            if (!nom && grupAbans.some(function (e) { return (e.c === comptat + ':igual' || IGUALS[e.c] === comptat) && !e.neg; })) posa(comptat + ':igual', i, i, { quants: NUM[l] });
                        }
                    }
                }
            }

            // una expressió més precisa tapa la que hi ha a dins («una tapa a dalt i una a baix» són dues)
            if (P.lector.anula) for (var fort in P.lector.anula) if (ev.some(function (e) { return e.c === fort; })) {
                ev = ev.filter(function (e) { return P.lector.anula[fort].indexOf(e.c) < 0; });
            }

            // comparar-ho ja diu què tenen tots dos: «el costat és més llarg que l'altura»
            if (comparat.length && ev.some(function (e) { return e.k < comparat[0].k; })) contrast = true;

            // «i el rombe no», «i els del quadrat sí», «i el rombe també»
            var fortes = ev.filter(function (e) { return true; });
            // «si no té arestes, no és una piràmide» no és cap «i la piràmide no»: el nom hi surt després del verb
            var nomena = !P.inclusio && os[0].t[0].l === 'si' && io > 0 && ts.some(function (t, k) { return /^(es|surt|surten|obtens|obtenim)$/.test(t.l || t.m) && quis.length && quis[0].k > k; });
            if (!fortes.length && quis.length && grupAbans.length && !nomena) {
                var te = {};
                ts.forEach(function (t) { te[t.l || t.m] = 1; });
                var el = te['tampoc'] || (te['no'] && !te['si']) || te['cap'] ? 'no' : te['tambe'] ? 'igual' : te['si'] && ts[0].l !== 'si' ? 'si' : te['@NOCAL'] || te['@POT'] ? 'V' : null;
                if (ts.length === 1 || el) {
                    var q1 = quis[quis.length - 1].q, rol1 = quis[quis.length - 1].rol;
                    if (el) grupAbans.forEach(function (e) {
                        if (e.c.indexOf('cmp:') === 0) return;
                        ev.push({ c: e.c, de: ts[0].de, a: ts[ts.length - 1].a, qui: q1, rol: rol1, neg: el === 'no' ? true : el === 'si' || el === 'V' ? false : e.neg, modal: el === 'V' ? 'V' : null, el: true, mai: el === 'no' && mai, o: io });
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
            ts.forEach(function (t, k) { if (t.l === '@A' && ka < 0) ka = k; if (t.l === '@B' && kb < 0) kb = k; if ((t.l === 'es' || /^(pot|poden) ser$/.test(t.m) || (t.m === 'ser' && k > 1 && ts[k - 1].m === 'no' && ts[k - 2].l === 'pot')) && kes < 0) kes = k; });
            // entre «és» i el nom només hi pot haver articles: «un rombe és més llarg que un quadrat» no és una relació
            var primer = Math.min(ka, kb), segon = Math.max(ka, kb), subjecte = null;
            var entremig = kes >= 0 && ts.slice(kes + 1, segon).every(function (t) { return /^(un|una|el|la|l|els|les|de|d|com|tipus|mena|classe|cas|particular|especial|sempre|mai|tambe|cap|a vegades|de vegades|no sempre|diu|diuen|converteix|en)$/.test(t.m); });
            var directe = entremig && !ts.slice(kes + 1, segon).some(function (t) { return t.m === 'com'; });
            if (primer >= 0 && kes > primer && kes < segon && entremig) {
                // «l'el·lipse és (com) una circumferència aixafada»: l'aixafada és l'el·lipse, i continua sent el subjecte
                // (però a «un rombe només és un quadrat si té…», la condició parla del quadrat)
                subjecte = primer === ka ? 'A' : 'B';
                ev.forEach(function (e) { if (e.k > segon && !ts.slice(segon, e.k).some(function (t) { return t.l === 'si'; })) e.qui = subjecte; });
            }
            var genere = false;
            if (!P.inclusio || !directe) {
                // només té sentit quan una cosa és un cas particular de l'altra
            } else if (ka >= 0 && kb > ka && kes > ka && kes < kb) {
                relacio = negat(kb) ? 'A-no-es-B' : 'A-es-B';
                if (relacio === 'A-es-B') {
                    ev.forEach(function (e) { if (e.k > kb) e.genere = true; });
                    genere = !ev.length;
                }
            } else if (kb >= 0 && ka > kb && (condicio || (!neg.length && ev.some(function (e) { return e.k > kb && e.k < kes; })))) {
                // «si un rombe té els angles rectes, és un quadrat», «un rombe amb un angle recte és un quadrat»
                relacio = 'si-B-es-A';
                ev.forEach(function (e) { e.qui = 'A'; e.genere = true; });
            } else if (kb >= 0 && ka > kb && kes > kb && kes < ka) {
                relacio = mai ? 'B-mai-A' : modal || neg.length ? 'B-no-es-A' : 'B-es-A';
                if (modal && !neg.length) ev.forEach(function (e) { if (e.k > ka && ts.slice(ka, e.k).some(function (t) { return t.l === 'si'; })) { e.modal = null; e.genere = true; } });
            }
            if (condicio && relacio === null) o.condicio = true;
            // «si el con tingués dues bases, seria un cilindre»: dues bases en té el cilindre
            if (condicio && !P.inclusio && primer >= 0 && kes > primer && kes < segon && ts.slice(kes + 1, segon).every(function (t) { return ARTICLE.test(t.m); }))
                ev.forEach(function (e) { e.qui = segon === ka ? 'A' : 'B'; });
            // «un quadrat és un rombe, però amb els angles rectes»: continua parlant del quadrat
            if (genereAbans && !quis.length) ev.forEach(function (e) { e.qui = 'A'; e.genere = true; });
            genereAbans = genere;

            // «ni bases ni vèrtex» nega cada cosa per separat
            if (ts.some(function (t) { return t.m === 'ni'; })) ev.forEach(function (e) { e.ni = true; });

            af = af.concat(ev);
            if (ev.length) grupAbans = ev;
            if (nom) nomAbans = nom;
            // després de «un té…» o de «l'altre té…», si no se sap quin és, el que ve tampoc no se sap de qui parla
            if (quis.length) quiAbans = subjecte || quis[quis.length - 1].q;
        });
        // «si un rombe té els angles rectes, és un quadrat» (la coma havia tallat la frase)
        if (!relacio && os.length > 1 && os[0].t[0].l === 'si') {
            var p0 = os[0].t.map(function (t) { return t.l; }), p1 = os[1].t.map(function (t) { return t.l; }), es1 = p1.indexOf('es');
            if (P.inclusio && p0.indexOf('@B') >= 0 && p1.indexOf('@A') >= 0 && es1 >= 0) {
                relacio = af.length ? 'si-B-es-A' : 'B-es-A'; // «si són secants, són perpendiculars»: sense cap condició, és fals
                af.forEach(function (e) { e.qui = 'A'; e.genere = true; });
            } else if (P.inclusio && p0.indexOf('@A') >= 0 && p0.indexOf('@B') < 0 && p1.indexOf('@B') >= 0 && es1 >= 0 && p1.indexOf('no') < 0) relacio = 'A-es-B'; // «si són iguals, també són semblants»
            else if (!P.inclusio && os[1].t[0].l !== 'si') ['A', 'B'].forEach(function (x) {
                var y = p1.indexOf('@' + x);
                if (y > es1 && es1 >= 0 && p0.indexOf('@' + (x === 'A' ? 'B' : 'A')) >= 0 && p0.indexOf('@' + x) < 0 && os[1].t.slice(es1 + 1, y).every(function (t) { return ARTICLE.test(t.m); }))
                    af.forEach(function (e) { if (e.o === 0) e.qui = x; });
            });
        }
        // «si té totes les cares planes, és un poliedre»: la condició parla del poliedre; i si «no és un poliedre», el poliedre no compleix la condició
        if (os.length > 1 && os[0].t[0].l === 'si' && !P.inclusio && !os[0].t.some(function (t) { return esQui(t.l); })) {
            var qs = os[1].t.filter(function (t) { return t.l === '@A' || t.l === '@B'; }), ies = -1;
            os[1].t.forEach(function (t, k) { if (ies < 0 && /^(es|surt|surten|obtens|obtenim)$/.test(t.l || t.m)) ies = k; });
            if (qs.length === 1 && ies >= 0 && ies < os[1].t.indexOf(qs[0])) af.forEach(function (e) {
                if (e.o !== 0 || e.qui) return;
                e.qui = qs[0].l === '@A' ? 'A' : 'B';
                if (os[1].t.some(function (t) { return t.l === 'no'; })) e.neg = !e.neg;
            });
        }
        return { mots: ls, af: af, contrast: contrast, relacio: relacio, temes: temes, noms: nomAbans };
    }

    // ── 5. Veredicte ──────────────────────────────────────────────────────────
    // Una afirmació, contra la taula: 'cert' · 'fals' · 'matis' (cert com a diferència, però hi ha casos)
    function contrasta(v, positiu, modal, mai) {
        if (modal === 'V') return v === 'V' ? 'cert' : 'fals';
        if (positiu) return v === 'S' ? 'cert' : 'fals';
        return v === 'N' ? 'cert' : v === 'V' && !mai ? 'matis' : 'fals'; // «no té mai», «sempre té diferents»: fals si de vegades no és així
    }
    /**
     * Un nombre que no surt a les dades: «vuit cares», si en té sis. Torna el tret que nega, o null si no es pot dir.
     * Si el nombre és més petit, només es jutja quan tanca l'oració: «té quatre arestes de cada mida» pot ser cert.
     */
    function altreNombre(e, P, trets) {
        var m = /^(\w+):(\d+)$/.exec(e.c), C = P.lector.conceptes, qui = e.qui === 'A' || e.qui === 'B' ? [e.qui] : ['A', 'B'], bons = [], n = 0, k, q;
        if (!m || e.c in C) return null;
        for (k in C) {
            q = /^(\w+):(\d+)$/.exec(k);
            if (!q || q[1] !== m[1] || !C[k]) continue;
            n++;
            if (C[k][1] > 0 && qui.every(function (x) { return trets[C[k][0]].val[x === 'A' ? 0 : 1] === 'S'; })) bons.push([C[k][0], +q[2]]);
        }
        if (bons.length !== 1 || (n < 2 && trets[bons[0][0]].val.join('') !== 'SS')) return null;
        return +m[2] > bons[0][1] || e.sol ? [bons[0][0], -1] : null;
    }
    /** «Dues cares quadrades», «alguns costats iguals»: si n'hi ha més, no parla de tots. */
    function nomesAlguns(e, P) {
        var C = P.lector.conceptes, n = e.c.split(':')[0], k, q;
        if (e.quants === undefined || e.quants === 'alguns') return e.quants === 'alguns';
        for (k in C) {
            q = /^(\w+):(\d+)$/.exec(k);
            if (q && q[1] === n && C[k] && C[k][1] > 0 && +q[2] > e.quants) return true;
        }
        return false;
    }

    /** «Només té un eix de simetria»: si en té sempre més, no és cert. Torna el tret que nega. */
    function nTeMes(e, P, trets) {
        var C = P.lector.conceptes, m = /^(\w+):(\d+)$/.exec(e.c), k, q;
        if (!e.nomes || e.neg || !m || (e.qui !== 'A' && e.qui !== 'B')) return null;
        for (k in C) {
            q = /^(\w+):(\d+)$/.exec(k);
            if (q && q[1] === m[1] && +q[2] > +m[2] && C[k] && C[k][1] > 0 && trets[C[k][0]].val[e.qui === 'A' ? 0 : 1] === 'S') return [C[k][0], -1];
        }
        return null;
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

        /**
         * El mateix mot pot voler dir una altra cosa segons de qui parla ({ A: … }), o només quan s'afirma ({ 'A+': … }):
         * «el radi no passa pel centre» és cert, però de «el radi passa pel centre» no se'n pot dir que no. null: no se sap.
         */
        function segonsQui(c, e) {
            var x = c && c[2];
            return !x ? c : e.qui in x ? x[e.qui] : !e.neg && e.qui + '+' in x ? x[e.qui + '+'] : c;
        }
        /** «No té mai…» i, si no hi ha cap «no», «sempre té… diferents»: val per a tots els casos. */
        function mai(e) {
            return e.mai || (!!e.sempre && !e.neg);
        }
        /** Què en diu la taula, d'una afirmació d'una sola figura. */
        function segonsTaula(e) {
            var c = segonsQui(P.lector.conceptes[e.c], e);
            return c && (e.qui === 'A' || e.qui === 'B') ? contrasta(trets[c[0]].val[e.qui === 'A' ? 0 : 1], (c[1] > 0) !== !!e.neg, e.modal, mai(e)) : '';
        }
        // Negar «té les sis cares iguals» no és negar que en tingui sis: si una part ja falla, la negació és certa
        var af = r.af.filter(function (e) {
            if (!e.neg || e.ni || segonsTaula(e) !== 'fals') return true;
            return !r.af.some(function (x) {
                var s = x !== e && x.neg && x.o === e.o && x.qui === e.qui && (e.el || x.c.split(':')[0] === e.c.split(':')[0]) ? segonsTaula(x) : '';
                return s === 'cert' || s === 'matis';
            });
        });
        af.forEach(function (e) {
            var c = P.lector.conceptes[e.c] || altreNombre(e, P, trets), q, i, t, pos, v, res;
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
            c = (segonsTaula(e) === 'cert' && nTeMes(e, P, trets)) || segonsQui(c, e);
            if (!c) return;
            t = trets[c[0]];
            pos = (c[1] > 0) !== !!e.neg;
            if (c[1] > 0 && !e.genere && nomesAlguns(e, P)) {
                // «el rombe té dos angles iguals» vol dir que no ho són tots; «el quadrat té dos angles rectes», que en falten
                if (!/:igual$/.test(e.c) && !(t.val.join('') === 'SN' && e.qui === 'A') && !(t.val.join('') === 'SV' && e.qui === 'A') && !(t.val.join('') === 'NS' && e.qui === 'B')) return;
                pos = !pos;
            }
            if (t.possible) e.modal = null; // el tret ja diu «puc…»
            if (t.nomesSi && !pos) return;
            if (e.modal === 'V') pos = true;
            q = e.qui === 'AB' || e.qui === null ? (e.qui === null && !P.lector.senseSubjecte ? [] : ['A', 'B']) : [e.qui];
            if (e.qui === null) {
                // sense subjecte: val per a tots dos si és un tret comú; si no, és el tema
                if (t.val[0] === t.val[1] && contrasta(t.val[0], pos, e.modal, mai(e)) === 'cert') { comu = true; dites.push({ qui: 'AB', tret: t, pos: pos, res: 'cert', de: e.de, a: e.a }); }
                // «els costats són diferents»: en això són iguals, i no cal saber de qui parla
                else if (t.val[0] === t.val[1] && t.nom && /:(diferent|varia)$/.test(e.c)) { errors.push({ tret: t, e: e, cmp: true }); dites.push({ qui: 'AB', tret: t, res: 'fals', de: e.de, a: e.a, cmp: 'diferent' }); }
                // «els angles sumen 200 graus»: és fals de tots dos, parli de qui parli
                else if (t.val[0] === t.val[1] && !e.rol && !e.modal) { errors.push({ tret: t, e: e, qui: 'A' }); dites.push({ qui: 'AB', tret: t, pos: pos, mai: mai(e), res: 'fals', mal: 'AB', de: e.de, a: e.a }); }
                else tema = tema || t;
                return;
            }
            res = [];
            for (i = 0; i < q.length; i++) {
                v = t.val[q[i] === 'A' ? 0 : 1];
                res.push(contrasta(v, pos, e.modal, mai(e)));
            }
            // de qui és falsa: 'A', 'B' o 'AB' (per saber qui ha de contestar)
            var mal = q.filter(function (x, k) { return res[k] === 'fals'; }).join('');
            dites.push({ qui: e.qui, tret: t, pos: pos, modal: e.modal, mai: mai(e), res: mal ? 'fals' : res[0], mal: mal, de: e.de, a: e.a, el: e.el });
            if (mal) { errors.push({ tret: t, e: e, qui: mal.charAt(0) }); return; }
            if (t.feble) { feble = t; return; }
            // «cap dels dos té angles rectes»: val per a tots dos, encara que a la taula no surtin iguals
            if (t.val[0] === t.val[1] || e.qui === 'AB') { comu = true; return; }
            cobert[e.qui] = true;
            if (e.genere) cobert.A = cobert.B = true;
        });

        var ver, falta = null, frase = r.mots.some(function (m) { return m.m.split(' ').some(function (x) { return VERBS[x]; }) || (P.lector.verbs && P.lector.verbs[m.l]); });
        if (!frase && r.af.length && r.mots.length > 3) {
            return { ver: 'mig', senseVerb: true, dites: [], errors: [], confusio: null, falta: null, comu: false, feble: null, tema: null, relacio: r.relacio, faltes: Object.keys(faltes), lectura: r };
        }
        // «el quadrat no és un rombe», «un rombe no és mai un quadrat»: amb definicions inclusives, és fals
        // «un rombe és un quadrat que té els costats iguals»: també, perquè el que hi afegeix no els distingeix
        var relacioFalsa = r.relacio === 'A-no-es-B' || r.relacio === 'B-mai-A' || (r.relacio === 'B-es-A' && !cobert.A && !cobert.B && !errors.length);
        if (confusio) ver = confusio.ver || 'fals';
        else if (relacioFalsa || errors.length) ver = 'fals';
        else if ((cobert.A && cobert.B) || ((cobert.A || cobert.B) && r.contrast && !feble)) ver = 'be';
        else if (cobert.A || cobert.B) { ver = 'mig'; falta = cobert.A ? 'B' : 'A'; }
        else if (feble || comu || tema || r.relacio === 'A-es-B' || r.relacio === 'B-no-es-A') ver = 'mig';
        else {
            // cap afirmació, però parla d'una cosa que compta («Els angles.»)
            var n = Object.keys(r.temes).filter(function (x) { return P.lector.temes && P.lector.temes[x]; });
            if (n.length) { ver = 'mig'; tema = trets[P.lector.temes[n[0]]]; } else ver = 'vague';
        }
        // «un té… i l'altre…» no diu quin és quin, però es pot repartir d'alguna manera perquè sigui cert?
        var perRols = af.filter(function (e) { return e.rol; });
        function reparteix(x, y) {
            return perRols.every(function (e) {
                var f = { c: e.c, qui: e.rol === 'un' ? x : y, neg: e.neg, modal: e.modal, mai: e.mai };
                return segonsTaula(f) !== 'fals' && (e.c in P.lector.conceptes || !/:\d+$/.test(e.c));
            });
        }
        var quadra = perRols.length > 0 && (reparteix('A', 'B') || reparteix('B', 'A'));
        // si diu alguna cosa d'una de les dues i no s'ha entès, ningú no li pot contestar «Vas bé»
        var diuAlgu = perRols.length ? !quadra : frase && r.mots.some(function (m) { return m.l === '@A' || m.l === '@B'; }) && !dites.length;
        return { ver: ver, dites: dites, errors: errors, confusio: confusio, falta: falta, comu: comu, feble: feble, tema: tema, diuAlgu: diuAlgu, relacio: r.relacio, relacioFalsa: relacioFalsa, faltes: Object.keys(faltes), lectura: r };
    }

    return { mots: mots, lemes: lemes, afirmacions: afirmacions, llegeix: llegeix, distancia: distancia };
});
