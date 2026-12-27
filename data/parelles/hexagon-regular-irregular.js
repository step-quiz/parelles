/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/hexagon-regular-irregular.js
 * ROL: La parella «Hexàgon regular i irregular»: una taula de trets i els textos dels tres modes.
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
})(typeof self !== 'undefined' ? self : this, {
    id: 'hexagon-regular-irregular',
    bloc: 'plana',
    cursos: ['1ESO'],
    A: { nom: 'hexàgon regular', el: 'l’hexàgon regular', del: 'de l’hexàgon regular', El: 'L’hexàgon regular', to: 'h-verd', gran: 'hexagon', mini: 'hexagon', formes: 'regular regulars' },
    B: { nom: 'irregular', el: 'l’hexàgon irregular', del: 'de l’hexàgon irregular', El: 'L’hexàgon irregular', to: 'h-vermell', gran: 'hexagonIrregular', mini: 'hexagonIrregular', formes: 'irregular irregulars' },
    llibre: { text: 'Llibre de 1r, activitat 6.4', url: 'https://llibre.step-quiz.net/1eso.html#ud6-4' },
    trets: [
        { id: 'sis', val: ['S', 'S'], dins: ['costats', 'angles', 'tot'], diu: 'tinc sis costats i sis angles', pista: 'Compta’m els costats.' },
        { id: 'suma', val: ['S', 'S'], diu: 'tinc sis angles que sumen 720°', pista: 'Suma’m els sis angles.' },
        {
            id: 'costats',
            val: ['S', 'V'],
            diu: 'tinc tots els costats iguals',
            nega: 'puc no tenir tots els costats iguals',
            nom: 'els costats',
            pregunta: 'Com són els meus costats?',
            contra: 'I els meus?',
            pista: 'Fixa’t bé en els meus costats.',
            matis: 'I si tinc tots els costats iguals, llavors els angles no ho són.',
        },
        {
            id: 'angles',
            val: ['S', 'V'],
            diu: 'tinc tots els angles iguals',
            nega: 'puc no tenir tots els angles iguals',
            nom: 'els angles',
            pregunta: 'Com són els meus angles?',
            contra: 'I els meus?',
            pista: 'Fixa’t bé en els meus angles.',
            matis: 'I si tinc tots els angles iguals, llavors els costats no ho són.',
        },
        { id: 'tot', val: ['S', 'N'], diu: 'tinc tots els costats iguals i tots els angles iguals', nega: 'no tinc tots els costats i tots els angles iguals alhora', pregunta: 'Com són els meus costats i els meus angles?', contra: 'I els meus?', pista: 'Fixa’t bé en els meus costats i en els meus angles.' },
        { id: 'concau', val: ['N', 'S'], possible: true, diu: 'puc tenir un angle de més de 180°', nega: 'no puc tenir cap angle de més de 180°', pregunta: 'Puc tenir un angle de més de 180°?', contra: 'I jo?', pista: 'Pensa en un hexàgon amb un vèrtex que apunta cap endins.' },
        { id: 'eixos', val: ['S', 'N'], diu: 'tinc sis eixos de simetria', nega: 'no tinc sis eixos de simetria', pregunta: 'Quants eixos de simetria tinc?', contra: 'I jo?', pista: 'Pensa de quantes maneres diferents em pots doblegar per la meitat, de manera que els costats encaixin bé.' },
        { id: 'triangles', val: ['S', 'N'], diu: 'tinc diagonals que em divideixen en sis triangles equilàters', nega: 'no tinc diagonals que em divideixin en sis triangles equilàters', pregunta: 'Què surt si em traces les tres diagonals més llargues?', contra: 'I a mi?', pista: 'Traça’m les tres diagonals més llargues.' },
    ],
    mira: {
        lema: 'Tots dos tenen sis costats i sis angles. Com podem distingir un hexàgon regular d’un hexàgon irregular?',
        cartes: [
            { text: 'Té tots els costats iguals i també té tots els angles iguals. Cada angle fa 120°.', trets: ['costats', 'angles'] },
            { text: 'Els costats o els angles d’un hexàgon irregular no són tots iguals. Fixa’t: aquí no hi ha dos angles iguals.', trets: ['tot'] },
        ],
        comuns: [
            { text: 'Tenen sis costats, sis vèrtexs i sis angles.', tret: 'sis' },
            {
                text: 'Una curiositat: els seus sis angles sempre sumen 720°.',
                tret: 'suma',
                perque: {
                    r: 'Traçant diagonals, qualsevol hexàgon es pot dividir en quatre triangles, i els angles de cada triangle sumen 180°. Per tant, en total sumen 4 · 180° = 720°.',
                    dibuix: 'quatreTriangles',
                },
            },
        ],
        repte: {
            dibuix: 'hexagons',
            titol: 'Mou els vèrtexs i observa què ocorre amb els angles.',
            text: 'Els sis costats sempre són iguals. Mou el control fins que els sis angles també ho siguin.',
            control: 'Angle',
            min: 60,
            max: 160,
            pas: 10,
            inici: 80,
            bo: [120],
            diu: 'És un hexàgon irregular, i ho pots veure perquè té angles diferents: dos angles fan {a}° i els altres quatre fan {b}°.',
            fet: 'Els sis costats són iguals, i ara els sis angles també són iguals: tots fan 120°. Per tant, és un hexàgon regular.',
        },
        solapes: [
            {
                p: 'Volem cobrir el terra amb rajoles regulars, totes iguals, sense deixar cap forat. Quina forma no serveix? Triangle, quadrat, pentàgon o hexàgon?',
                r: 'El pentàgon. Si ajuntem tres pentàgons regulars en un punt, els angles sumen 3 · 108° = 324° i queda un forat. En canvi, amb tres hexàgons regulars sumen 3 · 120° = 360° i no queda cap forat.',
                dibuix: 'rajoles',
            },
            {
                p: 'Un hexàgon amb tots els angles de 120° sempre és regular?',
                r: 'No. Fixa’t en aquest hexàgon: tots els angles fan 120°, però els costats fan 1, 2, 3, 4, 5 i 6 cm. Surt quan tallem les puntes d’un triangle equilàter, amb talls paral·lels als costats.',
                dibuix: 'equiangular',
            },
        ],
        relacio: {
            dibuix: 'grupsHexagons',
            punts: [
                {
                    frase: 'Per ser regular, un hexàgon ha de complir DUES condicions: tenir tots els costats iguals i tenir tots els angles iguals.',
                    detall: 'Si falla UNA de les dues condicions, l’hexàgon ja és irregular. Per això, un hexàgon irregular pot tenir tots els costats iguals o tots els angles iguals, però mai les dues coses alhora.',
                },
                {
                    frase: 'Amb quatre costats passa el mateix.',
                    detall: 'Un rombe té tots els costats iguals i un rectangle té tots els angles iguals. Només el quadrat compleix les dues condicions, i per això és l’únic quadrilàter regular.',
                },
            ],
        },
    },
    endevina: {
        endevinalles: [
            { diu: 'Els meus sis angles sempre sumen 720°.', tret: 'suma', per: 'Traçant diagonals, qualsevol hexàgon es pot dividir en quatre triangles, i els angles de cada triangle sumen 180°. Per tant, en total sumen 4 · 180° = 720°.' },
            { diu: 'Les meves tres diagonals més llargues em divideixen en sis triangles equilàters.', tret: 'triangles', per: 'Les tres diagonals es tallen al centre. Com que els triangles són equilàters, la distància del centre a cada vèrtex fa el mateix que el costat.' },
            { diu: 'Puc tenir un vèrtex que apunti cap endins.', tret: 'concau', gran: 'hexagonConcau', per: 'Llavors un dels meus angles fa més de 180°, i diem que soc un hexàgon còncau. En canvi, en un hexàgon regular tots els angles fan 120°.' },
            {
                diu: 'Tinc vuit costats iguals i em pots veure en un senyal de STOP.',
                altre: { nom: 'un octàgon regular', gran: 'octagon', to: 'h-lila' },
                per: 'Tinc vuit costats iguals i vuit angles iguals. Un hexàgon sempre té sis costats.',
            },
            { diu: 'Un hexàgon amb tots els costats iguals és regular.', smm: true, ok: 1, per: 'Només ho serà si també té tots els angles iguals. Fixa’t: aquests tres hexàgons tenen tots els costats iguals, però només l’hexàgon del mig és regular.', dibuix: 'tresHexagons' },
        ],
        final: {
            p: 'Dibuixa una circumferència i, sense canviar l’obertura del compàs, marca-hi arcs un rere l’altre. Quants arcs hi caben fins a fer una volta sencera?',
            r: 'Hi caben exactament sis arcs, i marquen els vèrtexs d’un hexàgon regular. El motiu és que el seu costat fa el mateix que el radi. Si tanques una mica el compàs, l’últim costat surt més llarg i l’hexàgon és irregular.',
            dibuix: 'compas',
        },
    },
    explica: {
        model: 'L’hexàgon regular té tots els costats iguals i tots els angles iguals. En canvi, l’hexàgon irregular, o bé té costats diferents, o bé té angles diferents.',
        vague: 'Amb això encara no ens distingeixes. Fixa’t en els costats i en els angles.',
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            angle: 'angle angles angul anguls angulo angulos cantonada cantonades esquina esquines',
            costat: 'costat costats lado lados aresta arestes',
            vertex: 'vertex vertexs vertice vertices punta puntes',
            eix: 'eix eixos ejes',
            s120: '120',
            s720: '720',
            snoes: '180 360 540',
            varia: 'variar varien canviar canvien varia',
            llarg: 'llarg llarga llargs llargues curt curta curts curtes',
            concau: 'concau concaus entrant entrants endins',
            tort: 'tort torta torts tortes deforme deformes deformat deformada estrany estranys raro raros lleig',
        },
        expressions: [
            // les dues condicions alhora: només el regular
            ['costats iguals i tots els angles iguals', 'totigual'], ['costats iguals i els angles iguals', 'totigual'], ['costats i tots els angles iguals', 'totigual'], ['costats i els angles iguals', 'totigual'], ['costats i angles iguals', 'totigual'], ['angles iguals i tots els costats iguals', 'totigual'], ['angles iguals i els costats iguals', 'totigual'], ['angles i tots els costats iguals', 'totigual'], ['angles i els costats iguals', 'totigual'], ['angles i costats iguals', 'totigual'], ['les dues condicions', 'totigual'], ['les 2 condicions', 'totigual'], ['totes dues condicions', 'totigual'], ['les dues coses', 'totigual'], ['totes dues coses', 'totigual'],
            // «o les dues coses alhora», després de «diferents», no nega res: l'irregular també pot fallar en totes dues
            ['diferents o les dues coses', 'diferent'], ['diferents , o les dues coses', 'diferent'], ['diferents o totes dues coses', 'diferent'], ['diferents , o totes dues coses', 'diferent'], ['diferents o be les dues coses', 'diferent'], ['diferents , o be les dues coses', 'diferent'], ['diferents o be totes dues coses', 'diferent'], ['diferents , o be totes dues coses', 'diferent'],
            ['fallen les dues coses', 'fallauna'], ['fallen les dues condicions', 'fallauna'], ['fallen totes dues coses', 'fallauna'], ['fallen totes dues condicions', 'fallauna'], ['falla les dues coses', 'fallauna'], ['falla les dues condicions', 'fallauna'], ['incompleix les dues condicions', 'fallauna'],
            ['falla una de les dues coses', 'fallauna'], ['falla una de les dues condicions', 'fallauna'], ['una de les dues coses', 'fallauna'], ['una de les dues condicions', 'fallauna'], ['una de les dues', 'fallauna'], ['en falla una', 'fallauna'], ['falla una', 'fallauna'], ['en falla alguna', 'fallauna'],
            ['tot igual', 'totigual'], ['tot iguals', 'totigual'], ['tot es igual', 'totigual'], ['igual per tot arreu', 'totigual'], ['igual per totes bandes', 'totigual'], ['tot es el mateix', 'totigual'], ['son hexagons', 'hexagons'],
            ['sis triangles equilaters', 'striangles'], ['6 triangles equilaters', 'striangles'], ['sis triangles iguals', 'striangles'], ['6 triangles iguals', 'striangles'], ['triangles equilaters', 'striangles'],
            ['120 graus', 's120'], ['720 graus', 's720'], ['cap endins', 'concau'], ['cap a dins', 'concau'], ['mal fet', 'tort'], ['mateixa mida', 'igual'], ['mateixa mesura', 'igual'], ['mateix nombre de', 'igual'], ['fan el mateix', 'igual'], ['mesuren el mateix', 'igual'], ['mesuren igual', 'igual'],
        ],
        noms: { angle: 'compta', costat: 'compta', vertex: 'compta', eix: 'compta' },
        adjs: { igual: true, diferent: true, s120: 'angle', s720: 'angle', saltre: 'angle', snoes: 'angle', varia: true, gran: true, petit: true, llarg: 'costat' },
        sols: { totigual: 1, fallauna: 1, concau: 1, hexagons: 1, striangles: 1 },
        temes: { angle: 'angles', costat: 'costats', eix: 'eixos' },
        compara: { angle: 'angles', costat: 'costats', eix: 'eixos' },
        ortografia: { '@A': 'regular', '@B': 'irregular', angle: 'angle', costat: 'costat' },
        escriptura: { angul: 'angle', anguls: 'angles', angulo: 'angle', angulos: 'angles', lado: 'costat', lados: 'costats', vertice: 'vèrtex', vertices: 'vèrtexs', arestes: 'costats', aresta: 'costat' },
        conceptes: {
            'costat:igual': ['costats', 1], 'costat:diferent': ['costats', -1], 'costat:varia': ['costats', -1], 'costat:gran': ['costats', -1], 'costat:petit': ['costats', -1], 'costat:llarg': ['costats', -1], 'costat:6': ['sis', 1], 'costat:5': ['sis', -1], 'costat:7': ['sis', -1], 'costat:8': ['sis', -1],
            'angle:igual': ['angles', 1], 'angle:diferent': ['angles', -1], 'angle:varia': ['angles', -1], 'angle:gran': ['angles', -1], 'angle:petit': ['angles', -1], 'angle:s120': ['angles', 1], 'angle:s720': ['suma', 1], 'angle:saltre': ['suma', -1], 'angle:snoes': ['suma', -1], 'angle:6': ['sis', 1], 'vertex:6': ['sis', 1],
            totigual: ['tot', 1], fallauna: ['tot', -1], hexagons: ['sis', 1], striangles: ['triangles', 1], concau: ['concau', 1], 'eix:6': ['eixos', 1],
        },
        confusions: [
            {
                ver: 'mig',
                si: function (r) { return r.mots.some(function (m) { return m.l === 'tort'; }) && !r.af.some(function (e) { return /^(costat|angle|totigual)/.test(e.c); }); },
                qui: 'B',
                diu: 'Estrany, jo? Mira’m bé. Com són els meus costats i els meus angles?',
            },
            {
                ver: 'mig',
                si: function (r, t) {
                    return /(costats|angles)[^.]*(iguals|120)[^.]*(pot ser|podria ser|no sempre|no t[eé] per qu[eè]|de vegades)[^.]*\sregular/i.test(t) && !(/costat/i.test(t) && /angle/i.test(t)) && !/irregular/i.test(t);
                },
                qui: 'B',
                diu: 'És veritat, amb això no n’hi ha prou. Què més ha de complir un hexàgon per ser regular?',
            },
            {
                // «Si té tots els angles iguals, és regular»: amb una sola condició no n'hi ha prou
                si: function (r, t) {
                    return (/(costats|angles)[^.]*(iguals|120)[^.]*\s([eé]s|ser[aà]) (un hex\S+ )?regular/i.test(t) || /\s([eé]s|ser[aà]) (un hex\S+ )?regular (si|quan) [^.]*(costats|angles)/i.test(t)) && !(/costat/i.test(t) && /angle/i.test(t)) && !/\bno\b|irregular|nom[eé]s (si|quan)/i.test(t);
                },
                qui: 'B',
                diu: 'Això també em pot passar a mi. Què més ha de complir un hexàgon per ser regular?',
            },
        ],
    },
});
