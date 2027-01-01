/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/central-inscrit.js
 * ROL: La parella «Angle central i inscrit»: una taula de trets i els textos dels tres modes.
 * ARQUITECTURA: Dades. Al navegador s'afegeix a window.PARELLES; amb Node, s'exporta.
 *      trets[].val = [A, B]: S (sempre), V (de vegades), N (mai). D'aquí surten la
 *      qui parla a «Endevina» i què contesten les figures a «Explica»; «Mira» en cita els trets.
 *      El format de cada camp és a docs/SPEC.md. Revisió dels textos: docs/REVISIO.md.
 * DEPENDÈNCIES: cap
 * ============================================================================
 */
(function (arrel, p) {
    'use strict';
    if (typeof module === 'object' && module.exports) module.exports = p;
    else (arrel.PARELLES = arrel.PARELLES || []).push(p);
})(typeof self !== 'undefined' ? self : this, (function () {
    'use strict';
    /** Les dues mides que diu la frase, en graus: true si l’angle central fa el doble que l’inscrit, false si no; null si no n’hi ha dues. */
    function dobles(t) {
        var c = /central[^\d.;]{0,40}?(\d+)/i.exec(t),
            i = /inscri[pt]+[a-z]*[^\d.;]{0,40}?(\d+)/i.exec(t);
        return c && i && +c[1] >= 10 && +i[1] >= 10 ? +c[1] === 2 * +i[1] : null;
    }
    /** «Pot fer 200 graus»: 180° o més, que un angle inscrit no pot fer. */
    function grans() {
        var l = [], n;
        for (n = 180; n < 360; n += 10) l.push([n + ' graus', 'pla']);
        return l;
    }
    /** «Si divideixes el central entre dos, surt l’inscrit»: true si ho diu bé, false si ho diu al revés; null si no fa cap operació. */
    function opera(t) {
        var A = '(central|inscri)[a-z]*', per = '[a-z]* (?:per|entre) (?:dos|2)\\b',
            m = new RegExp('(multipli|divid)[a-zà-ú]*[^.;,]{0,20}?' + A + '[^.;]{0,12}?(?:per|entre) (?:dos|2)\\b', 'i').exec(t), // «multipliques l’inscrit per dos»
            n = new RegExp(A + '(?:(?!central|inscri)[^.;]){0,15}(multiplicat|dividit|partit)' + per, 'i').exec(t), // «el central, dividit entre dos»
            p = new RegExp('(?:passar|anar|canviar) (?:de|d)[^.;]{0,15}?' + A + '[^.;]{0,25}?(?:central|inscri)[^.;]{0,25}?(multipli|divid)' + per, 'i').exec(t), // «per passar de l’inscrit al central»
            q = new RegExp('(?:trobar|calcular|calcules|saber|obtenir|treure|tenir)[^.;]{0,15}?' + A + '[^.;]{0,45}?(multipli|divid)' + per, 'i').exec(t); // «per calcular el central»
        if (m) return /multi/i.test(m[1]) === /inscri/i.test(m[2]);
        if (n) return /multi/i.test(n[2]) === /inscri/i.test(n[1]);
        if (p) return /multi/i.test(p[2]) === /inscri/i.test(p[1]);
        return q ? /multi/i.test(q[2]) === /central/i.test(q[1]) : null;
    }
    /** «L’inscrit és recte»: true si diu quan (o que ho pot ser), false si sembla que ho sigui sempre; null si no en parla, o si diu més coses. */
    function recte(r, t) {
        if (!/\brecte\b|\b90\b/i.test(t) || /central[^.;]{0,40}\d|\b45\b|\b180\b/i.test(t)) return null;
        if (r.af.some(function (e) { return /^(centre|vora|radi|corda|doble|meitat)$/.test(e.c); })) return null;
        return /\bpot\b|\bpoden\b|\bno\b|mitja|semic|di[aà]metre|\bsi\b|quan/i.test(t);
    }
    /** «El central és més gran que l’inscrit»: true si ho diu bé, false si ho diu al revés; null si no els compara. */
    function mesGran(r, t) {
        var m = /m[eé]s (gran|petit|obert|tancat|ample|estret)s?/i.exec(t),
            a = t.search(/central/i),
            b = t.search(/inscri/i),
            resta = t.replace(/(el )?mateix arc|l[’']arc [eé]s (el mateix|igual)/gi, ''), // parla de l’arc només per dir que és el mateix
            primer;
        if (!m || (a < 0 && b < 0) || /\bno\b|v[eè]rtex|arcs? [^.;,]{0,12}(gran|petit)|(gran|petit)s? [^.;,]{0,8}\barcs?\b|radi|cord|centre|circumfer/i.test(resta)) return null;
        primer = b < 0 || (a >= 0 && a < b) ? 'A' : 'B'; // «A és més gran que B», «A és més gran i B, més petit»
        return (primer === 'A') === /gran|obert|ample/i.test(m[1]);
    }
    return {
        id: 'central-inscrit',
        titol: ['angle central', 'inscrit'],
        bloc: 'plana',
        cursos: ['2ESO'],
        A: { nom: 'angle central', el: 'l’angle central', del: 'de l’angle central', El: 'L’angle central', to: 'h-mar', gran: 'central', mini: 'central', formes: 'central centrals centrales sentral' },
        B: { nom: 'angle inscrit', el: 'l’angle inscrit', del: 'de l’angle inscrit', El: 'L’angle inscrit', to: 'h-rosa', gran: 'inscrit', mini: 'inscrit', formes: 'inscrit inscrits inscrita inscrito inscritos inscrip inscript inscripte inscriptes' },
        llibre: { text: 'Llibre de 2n, activitat 5.6', url: 'https://llibre.step-quiz.net/2eso.html#ud5-6' },
        trets: [
            { id: 'arc', val: ['S', 'S'], diu: 'abraço un arc de la circumferència', pista: 'Fixa’t bé en el tros de circumferència que queda entre els meus dos costats.' },
            { id: 'creix', val: ['S', 'S'], diu: 'em faig més gran quan l’arc que abraço es fa més gran', nosaltres: 'ens fem més grans quan l’arc que abracem es fa més gran', pista: 'Imagina’t que obro els dos costats.' },
            { id: 'fora', val: ['N', 'N'], revers: ['centre', 'vora'], diu: 'tinc el vèrtex fora del cercle', nega: ['no tinc el vèrtex fora del cercle', 'no tinc el vèrtex fora del cercle'], pista: 'Busca’m el vèrtex.' },
            { id: 'centre', val: ['S', 'N'], revers: 'vora', diu: 'tinc el vèrtex al centre', nega: 'no tinc el vèrtex al centre', nom: 'el vèrtex', pregunta: 'On tinc el vèrtex?', pista: 'Busca’m el vèrtex.' },
            { id: 'vora', val: ['N', 'S'], revers: 'centre', diu: 'tinc el vèrtex a la circumferència', nega: 'no tinc el vèrtex a la circumferència', nom: 'el vèrtex', pregunta: 'On tinc el vèrtex?', pista: 'Busca’m el vèrtex.' },
            { id: 'radis', val: ['S', 'N'], revers: 'cordes', diu: 'tinc dos costats que són radis', nega: 'no tinc cap costat que sigui un radi', nom: 'els costats', pregunta: 'Què són els meus dos costats?', contra: 'I els meus?', pista: 'Fixa’t bé en els meus costats.' },
            { id: 'cordes', val: ['N', 'S'], revers: 'radis', diu: 'tinc dos costats que són cordes', nega: 'no tinc cap costat que sigui una corda', nom: 'els costats', pregunta: 'Què són els meus dos costats?', contra: 'I els meus?', pista: 'Fixa’t bé en els meus costats.' },
            { id: 'doble', val: ['S', 'N'], revers: 'meitat', diu: 'mesuro el doble que l’altre angle si tots dos abracem el mateix arc', nega: 'no mesuro el doble que l’altre angle', pregunta: 'Quant mesuro, si em compares amb l’altre angle quan tots dos abracem el mateix arc?', contra: 'I jo?', pista: 'Compara’ns quan tots dos abracem el mateix arc.' },
            { id: 'meitat', val: ['N', 'S'], revers: 'doble', diu: 'mesuro la meitat de l’altre angle si tots dos abracem el mateix arc', nega: 'no mesuro la meitat de l’altre angle', pregunta: 'Quant mesuro, si em compares amb l’altre angle quan tots dos abracem el mateix arc?', contra: 'I jo?', pista: 'Compara’ns quan tots dos abracem el mateix arc.' },
            { id: 'mateix', val: ['S', 'N'], revers: 'meitat', diu: 'mesuro el mateix que l’arc que abraço', nega: 'no mesuro el mateix que l’arc que abraço', pregunta: 'Quant mesuro, si em compares amb l’arc que abraço?', contra: 'I jo?', pista: 'Pensa quant fa l’arc que abraço.' },
            { id: 'fix', val: ['N', 'S'], possible: true, diu: 'puc moure el vèrtex per la circumferència sense canviar de mida', nega: 'no puc moure el vèrtex per la circumferència', pregunta: 'Puc moure el vèrtex per la circumferència?', contra: 'I jo?', pista: 'Pensa on he de tenir el vèrtex.' },
            { id: 'pla', val: ['S', 'N'], possible: true, diu: 'puc fer 180° o més', nega: 'no puc fer 180° o més', pregunta: 'Puc fer 180° o més?', contra: 'I jo?', pista: 'Imagina’t que l’arc que abraço es va fent més gran.' },
        ],
        mira: {
            lema: 'Tots dos abracen un arc d’una circumferència. Com podem distingir un angle central d’un angle inscrit?',
            cartes: [
                { text: 'Té el vèrtex al centre de la circumferència, i els seus dos costats són radis. En aquest dibuix, l’angle central fa 100°.', trets: ['centre', 'radis'] },
                { text: 'Té el vèrtex en un punt de la circumferència, i els seus dos costats són cordes. En aquest dibuix, l’angle inscrit abraça el mateix arc que l’angle central i fa 50°.', trets: ['vora', 'cordes'] },
            ],
            comuns: [
                { text: 'Abracen un arc, és a dir, el tros de circumferència que queda entre els seus dos costats.', tret: 'arc' },
                { text: 'Una curiositat: per exemple, si l’arc és mitja circumferència, l’angle central fa 180° i tots els angles inscrits fan 90°.', tret: 'creix' },
            ],
            repte: {
                dibuix: 'vertexInscrit',
                titol: 'Mou el vèrtex de l’angle inscrit per la circumferència i observa què ocorre amb l’angle.',
                text: 'Mou el control fins que un dels seus costats passi pel centre.',
                control: 'Angle inscrit',
                min: -20,
                max: 200,
                pas: 20,
                inici: 100,
                bo: [40, 140],
                diu: 'L’angle inscrit sempre fa 50°, encara que el seu vèrtex canviï de lloc. L’angle central que abraça el mateix arc fa 100°, és a dir, el doble.',
                fet: 'Ara un costat passa pel centre. El triangle de color té dos radis per costats i, per tant, dos angles de 50°. El tercer angle fa 80°. Per això, l’angle central fa 180° − 80° = 100°, el doble de 50°.',
            },
            solapes: [
                {
                    p: 'En aquest dibuix, el centre queda entre els dos costats de l’angle inscrit. Per què l’angle inscrit també mesura la meitat de l’angle central?',
                    r: 'El diàmetre divideix l’angle inscrit en dues parts, i cada part té un costat que passa pel centre. Així, 20° és la meitat de 40° i 30° és la meitat de 60°. En total, 50° és la meitat de 100°.',
                    dibuix: 'diametreVertex',
                    abans: true,
                },
                {
                    p: 'Un futbolista veu la porteria amb un angle de 30°. On es pot posar per continuar veient la porteria amb un angle de 30°?',
                    r: 'En qualsevol punt de l’arc de circumferència que uneix els dos pals i passa pel lloc on és ara, que s’anomena arc capaç. Des de tots aquests punts, l’angle inscrit abraça el mateix arc i, per això, fa 30°.',
                    dibuix: 'porteria',
                },
            ],
            relacio: {
                dibuix: 'mateixArc',
                punts: [
                    { frase: 'Un angle central no és mai un angle inscrit. L’angle central té el vèrtex al centre i en canvi l’angle inscrit té el vèrtex a la circumferència.' },
                    { frase: 'Si abracen el mateix arc, l’angle central sempre fa exactament el doble que l’angle inscrit.' },
                ],
            },
        },
        endevina: {
            endevinalles: [
                { diu: 'Els meus dos costats són radis.', tret: 'radis', per: 'Tots els radis surten del centre, i per això tinc el vèrtex al centre. En canvi, els dos costats d’un angle inscrit són cordes.' },
                { diu: 'Si moc el vèrtex per la circumferència sense canviar l’arc que abraço, sempre faig el mateix.', tret: 'fix', per: 'Sempre mesuro la meitat de l’angle central que abraça el mateix arc. L’angle central no canvia i, per tant, jo tampoc.' },
                { diu: 'Com més gran és l’arc que abraço, més gran soc jo.', tret: 'creix', per: 'Tots dos creixem amb l’arc. Per exemple, si l’angle central passa de 100° a 120°, l’angle inscrit passa de 50° a 60°, perquè sempre fa la meitat.' },
                {
                    diu: 'Els meus costats tallen la circumferència, però el meu vèrtex és fora del cercle.',
                    altre: { nom: 'un angle exterior', gran: 'exterior', to: 'h-verd' },
                    per: 'Un angle inscrit té el vèrtex a la circumferència i abraça un sol arc. En canvi, el meu vèrtex és a fora i entre els meus dos costats queden dos arcs: un de petit i un altre de més gran.',
                },
                { diu: 'Un angle inscrit és més petit que un angle central.', smm: true, ok: 1, per: 'Depèn dels arcs. Si tots dos abracen el mateix arc, l’angle inscrit sempre és més petit, perquè fa la meitat. En canvi, si abracen arcs diferents, l’angle inscrit pot ser més gran. Per exemple, 80° i 60°.', dibuix: 'arcsDiferents' },
            ],
            final: {
                p: 'Unim tres números d’un rellotge i surt un triangle. Com podem saber quant fa cada angle sense mesurar-lo?',
                r: 'Cada hora són 30° d’angle central i, per tant, 15° d’angle inscrit. Si un angle abraça 5 hores, fa 5 · 15° = 75°. Entre tots tres abracen 12 hores i, per tant, sempre sumen 180°.',
                dibuix: 'triangleRellotge',
            },
        },
        explica: {
            model: 'L’angle central té el vèrtex al centre de la circumferència. L’angle inscrit té el vèrtex a la circumferència, i mesura la meitat de l’angle central que abraça el mateix arc.',
            vague: 'Amb això encara no ens distingeixes. Fixa’t en el lloc on tenim el vèrtex.',
        },
        // Vocabulari del lector de frases (js/motor/lector.js)
        lector: {
            mots: {
                vertex: 'vertex vertexs vertice vertices punta puntes',
                centre: 'centre centro mig',
                vora: 'circumferencia circumferencies circunferencia vora contorn',
                radi: 'radi radis radio radios',
                corda: 'corda cordes cuerda cuerdas',
                costat: 'costat costats lado lados segment segments linia linies',
                arc: 'arc arcs arco arcos',
                abraca: 'abraca abracen abasta abasten abraza abarca',
                doble: 'doble dobla',
                meitat: 'meitat mitat mitad',
                dins: 'dins dintre dentro interior',
                fora: 'fora fuera exterior',
                creix: 'creix creixen creixer',
                angle: 'angle angles angul anguls angulo angulos',
                cercle: 'cercle cercles rodona circulo circol',
                porcio: 'porcio porcions pizza pastis sector sectors',
            },
            expressions: grans().concat([
                ['el de dins', '@A'], ['el de fora', '@B'], ['el de la vora', '@B'], ['el del mig', '@A'],
                ['del centre a la circumferencia', 'radi'], ['del centre a la vora', 'radi'], ['del centre fins a la circumferencia', 'radi'], ['del centre fins a la vora', 'radi'], ['del centre a un punt de la circumferencia', 'radi'], ['del centre a dos punts de la circumferencia', 'radi'],
                ['de la circumferencia a la circumferencia', 'corda'], ['d un punt a un altre de la circumferencia', 'corda'], ['d un punt a l altre de la circumferencia', 'corda'],
                ['es dibuixen en una circumferencia', 'arc'], ['es dibuixa en una circumferencia', 'arc'], ['es fan en una circumferencia', 'arc'], ['es fa en una circumferencia', 'arc'], ['estan en una circumferencia', 'arc'], ['son en una circumferencia', 'arc'],
                ['centre de la circumferencia', 'centre'], ['centre del cercle', 'centre'], ['centre d una circumferencia', 'centre'], ['centre de la rodona', 'centre'], ['mig de la circumferencia', 'centre'], ['mig del cercle', 'centre'], ['al mig', 'centre'], ['en el mig', 'centre'], ['es el centre', 'centre'], ['al punt central', 'centre'],
                ['no al centre', 'no centre'], ['a fora del centre', 'no centre'], ['fora del centre', 'no centre'], ['no esta al centre', 'no centre'], ['no es al centre', 'no centre'], ['la vora del cercle', 'vora'], ['linia de fora', 'vora'], ['ratlla de fora', 'vora'], ['tallen la circumferencia', 'arc'], ['talla la circumferencia', 'arc'], ['tallen el cercle', 'arc'], ['a la vora del cercle', 'vora'], ['en un punt qualsevol', 'vora'], ['en un punt de la circumferencia', 'vora'], ['a sobre de la circumferencia', 'vora'], ['sobre la circumferencia', 'vora'], ['dins de la circumferencia', 'dins'], ['dins del cercle', 'dins'], ['a dins de la circumferencia', 'dins'], ['fora de la circumferencia', 'fora'], ['fora del cercle', 'fora'],
                ['la meitat del central', 'meitat @COM'], ['la meitat que el central', 'meitat @COM'], ['la meitat que l angle central', 'meitat @COM'], ['la meitat de l angle central', 'meitat @COM'], ['la meitat de l inscrit', 'meitat @COM'], ['la meitat que l inscrit', 'meitat @COM'], ['la meitat que l angle inscrit', 'meitat @COM'], ['la meitat de l angle inscrit', 'meitat @COM'], ['la meitat de gran', 'meitat'],
                ['el doble de l inscrit', 'doble @COM'], ['el doble que l inscrit', 'doble @COM'], ['el doble que l angle inscrit', 'doble @COM'], ['el doble de l angle inscrit', 'doble @COM'], ['el doble del central', 'doble @COM'], ['el doble que el central', 'doble @COM'], ['el doble que l angle central', 'doble @COM'], ['el doble de l angle central', 'doble @COM'], ['dues vegades', 'doble'], ['dos cops', 'doble'],
                ['el mateix que l arc', 'mateixarc'], ['igual que l arc', 'mateixarc'], ['el mateix que fa l arc', 'mateixarc'],
                ['tros de la circumferencia', 'arc'], ['tros de circumferencia', 'arc'], ['part de la circumferencia', 'arc'], ['part de circumferencia', 'arc'], ['tros del cercle', 'arc'], ['dos punts de la circumferencia', 'arc'], ['2 punts de la circumferencia', 'arc'], ['punts de la circumferencia', 'arc'], ['mitja circumferencia', ''], ['semicircumferencia', ''], ['el mateix arc', 'arc'], ['mateix arc', 'arc'], ['un arc', 'arc'], ['l arc', 'arc'],
                ['el doble', 'doble @COM'], ['la meitat', 'meitat @COM'], ['2 x inscrit', 'doble @COM'], ['2 per inscrit', 'doble @COM'], ['2 inscrit', 'doble @COM'],
                ['mes de 180', 'pla'], ['mes de 180 graus', 'pla'], ['passa de 180', 'pla'], ['passar de 180', 'pla'], ['passa mai de 180', 'pla'], ['arriba a 180', 'pla'], ['arribar a 180', 'pla'], ['arriba mai a 180', 'pla'], ['ser pla', 'pla'], ['menys de 180', 'menyspla'], ['menys de 180 graus', 'menyspla'], ['com a maxim 180', 'menyspla'], ['com a molt 180', 'menyspla'], ['180 com a maxim', 'menyspla'], ['180 graus com a maxim', 'menyspla'], ['180 graus com a molt', 'menyspla'],
                ['no canvia si mous el vertex', 'fix'], ['no canvia si mou el vertex', 'fix'], ['no canvia encara que moguis el vertex', 'fix'], ['no canvia encara que es mogui el vertex', 'fix'], ['no canvia si es mou el vertex', 'fix'], ['no canvia quan mous el vertex', 'fix'], ['sempre fa el mateix', 'fix'], ['sempre mesura el mateix', 'fix'], ['sempre fa igual', 'fix'], ['sempre mesura igual', 'fix'], ['sempre es igual', 'fix'], ['es queda igual', 'fix'], ['es queda igual si el vertex es mou', 'fix'], ['es queda igual si mous el vertex', 'fix'], ['pot estar a molts llocs', 'fix'], ['pot estar en molts llocs', 'fix'], ['pot ser a molts llocs', 'fix'], ['pot estar a molts llocs de la circumferencia', 'fix'], ['pot estar en molts llocs de la circumferencia', 'fix'], ['pot estar a qualsevol lloc', 'fix'], ['pot estar a qualsevol lloc de la circumferencia', 'fix'], ['inscrits que fan el mateix', '@B fix'], ['inscrits fan el mateix', '@B fix'],
                ['graus', ''],
            ]),
            tapa: { centre: ['vora', 'cercle'] },
            noms: { vertex: true, costat: true },
            verbs: { abraca: 1 },
            adjs: { igual: true, diferent: true },
            sols: { centre: 1, vora: 1, radi: 1, corda: 1, arc: 1, doble: 1, meitat: 1, dins: 1, fora: 1, creix: 1, mateixarc: 1, pla: 1, menyspla: 1, fix: 1, porcio: 1 },
            temes: { vertex: 'centre', costat: 'radis' },
            compara: { vertex: 'centre', costat: 'radis' },
            ortografia: { '@A': 'central', '@B': 'inscrit', vertex: 'vèrtex', vora: 'circumferència', centre: 'centre' },
            escriptura: { vertice: 'vèrtex', vertices: 'vèrtexs', centro: 'centre', circunferencia: 'circumferència', angul: 'angle', anguls: 'angles', angulo: 'angle', angulos: 'angles', inscrito: 'inscrit', inscritos: 'inscrits', arco: 'arc', arcos: 'arcs', radio: 'radi', radios: 'radis', mitad: 'meitat', mitat: 'meitat', cuerda: 'corda', cuerdas: 'cordes', circulo: 'cercle', circol: 'cercle' },
            conceptes: {
                centre: ['centre', 1], vora: ['vora', 1], dins: ['centre', 1], fora: ['fora', 1], creix: ['creix', 1, { A: null, B: null, null: null }], radi: ['radis', 1], corda: ['cordes', 1], arc: ['arc', 1], doble: ['doble', 1], meitat: ['meitat', 1], mateixarc: ['mateix', 1], pla: ['pla', 1], menyspla: ['pla', -1, { A: null, AB: null, null: null }], fix: ['fix', 1, { A: null, AB: null, null: null }], porcio: ['radis', 1],
            },
            anula: { creix: ['arc'], centre: ['dins'], mateixarc: ['arc'] },
            confusions: [
                { ver: 'mig', si: function (r, t) { return recte(r, t) === true; }, qui: 'AB', diu: 'És veritat, tots dos podem ser angles rectes. I on tenim el vèrtex cada un?' },
                { si: function (r, t) { return recte(r, t) === false; }, qui: 'AB', diu: 'No sempre som angles rectes, perquè depèn de l’arc que abracem. On tenim el vèrtex cada un?' },
                { ver: 'mig', si: function (r, t) { return dobles(t) === true || opera(t) === true || mesGran(r, t) === true; }, qui: 'AB', diu: 'És veritat, si tots dos abracem el mateix arc. I on tenim el vèrtex cada un?' },
                { si: function (r, t) { return dobles(t) === false || opera(t) === false || mesGran(r, t) === false; }, qui: 'AB', diu: 'Compara’ns quan tots dos abracem el mateix arc. Quin dels dos fa el doble?' },
                { si: function (r, t) { return /v[eè]rtex[^.;,]{0,25} mateix (lloc|punt)|mateix v[eè]rtex/i.test(t) && !/\bno\b/i.test(t); }, qui: 'AB', diu: 'No tenim el vèrtex al mateix lloc. On és el vèrtex de cada un?' },
                { si: function (r, t) { return /(s[oó]n|[eé]s) (el mateix|iguals|igual|la mateixa cosa)|(mesuren|fan) (el mateix|igual)|no hi ha (cap )?difer[eè]ncia/i.test(t.replace(/arc [eé]s (el mateix|igual)/gi, '')) && !/\bno (?!hi ha)/i.test(t) && !r.af.some(function (e) { return e.qui === 'A' || e.qui === 'B'; }); }, qui: 'AB', diu: 'No som iguals. Quant fem cada un, si tots dos abracem el mateix arc?' },
            ],
        },
    };
})());
