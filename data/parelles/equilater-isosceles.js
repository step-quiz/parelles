/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/equilater-isosceles.js
 * ROL: La parella «Triangle equilàter i isòsceles»: una taula de trets i els textos dels tres modes.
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
    id: 'equilater-isosceles',
    bloc: 'plana',
    cursos: ['1ESO'],
    inclusio: true, // A és un cas particular de B
    A: { nom: 'triangle equilàter', el: 'el triangle equilàter', del: 'del triangle equilàter', El: 'El triangle equilàter', to: 'h-ambre', gran: 'equilater', mini: 'equilater', formes: 'equilater equilaters equilateral equilateros equilatero equilatera equilatre equilaterus' },
    B: { nom: 'isòsceles', el: 'el triangle isòsceles', del: 'del triangle isòsceles', El: 'El triangle isòsceles', to: 'h-indi', gran: 'isosceles', mini: 'isosceles', formes: 'isosceles isoceles isocele isoscele isosels isocels isosles' },
    llibre: { text: 'Llibre de 1r, activitat 6.5', url: 'https://llibre.step-quiz.net/1eso.html#ud6-5' },
    trets: [
        { id: 'tres', val: ['S', 'S'], dins: ['costats', 'angles', 'dos', 'dosangles'], diu: 'tinc tres costats i tres angles', pista: 'Compta’m els costats.' },
        { id: 'suma', val: ['S', 'S'], diu: 'tinc tres angles que sumen 180°', pista: 'Suma’m els tres angles.' },
        { id: 'dos', val: ['S', 'S'], dins: ['costats'], diu: 'tinc dos costats iguals', pista: 'Compara’m els costats de dos en dos.' },
        { id: 'dosangles', val: ['S', 'S'], dins: ['angles'], diu: 'tinc dos angles iguals', pista: 'Compara’m els angles de dos en dos.' },
        { id: 'eix', val: ['S', 'S'], dins: ['eixos'], diu: 'tinc un eix de simetria', pista: 'Pensa si em pots doblegar de manera que les dues meitats coincideixin.' },
        { id: 'diferents', val: ['N', 'N'], revers: 'dos', diu: 'tinc els tres costats diferents', nega: 'no tinc els tres costats diferents', pista: 'Compara’m els costats de dos en dos.' },
        {
            id: 'costats',
            val: ['S', 'V'],
            diu: 'tinc els tres costats iguals',
            nega: 'puc tenir un costat diferent dels altres dos',
            nom: 'els costats',
            pregunta: 'Com són els meus tres costats?',
            contra: 'I els meus?',
            pista: 'Fixa’t bé en els meus tres costats.',
            matis: 'Però si els tinc tots tres iguals, també soc un triangle equilàter.',
        },
        {
            id: 'angles',
            val: ['S', 'V'],
            diu: 'tinc els tres angles iguals',
            nega: 'puc tenir un angle diferent dels altres dos',
            nom: 'els angles',
            pregunta: 'Com són els meus tres angles?',
            contra: 'I els meus?',
            pista: 'Fixa’t bé en els meus tres angles.',
            matis: 'Però si els tinc tots tres iguals, també soc un triangle equilàter.',
        },
        {
            id: 'eixos',
            val: ['S', 'V'],
            diu: 'tinc tres eixos de simetria',
            nega: 'puc tenir només un eix de simetria',
            nom: 'els eixos de simetria',
            pregunta: 'Quants eixos de simetria tinc?',
            pista: 'Pensa de quantes maneres diferents em pots doblegar per la meitat, de manera que els costats encaixin bé.',
            matis: 'Però si en tinc tres, també soc un triangle equilàter.',
        },
        {
            id: 'altures',
            val: ['S', 'V'],
            diu: 'tinc les tres altures iguals',
            nega: 'puc tenir una altura diferent de les altres dues',
            pregunta: 'Com són les meves tres altures?',
            contra: 'I les meves?',
            pista: 'Mesura’m les tres altures.',
            matis: 'Però si les tinc totes tres iguals, també soc un triangle equilàter.',
        },
        {
            id: 'recte',
            val: ['N', 'V'],
            diu: 'tinc un angle recte',
            nega: ['no puc tenir cap angle recte', 'puc no tenir cap angle recte'],
            pregunta: 'Puc tenir un angle recte?',
            contra: 'I jo?',
            pista: 'Pensa quant fan els meus tres angles.',
        },
    ],
    mira: {
        lema: 'Tots dos tenen alguns costats iguals. Com podem distingir un triangle equilàter d’un triangle isòsceles?',
        cartes: [
            { text: 'Té els tres costats iguals. Per tant, els tres angles també són iguals: cada angle fa 60°.', trets: ['costats', 'angles'] },
            { text: 'Sempre hi podem trobar DOS costats iguals. En canvi, el tercer costat no té per què ser de la mateixa longitud. En aquest triangle fa 3 cm, i els altres dos fan 5 cm.', trets: ['dos', 'costats'] },
        ],
        comuns: [
            { text: 'Els podem doblegar de manera que les dues meitats coincideixin.', tret: 'eix' },
            {
                text: 'Una curiositat: sempre tenen dos angles iguals.',
                tret: 'dosangles',
                perque: {
                    r: 'Si doblegues el triangle de manera que els dos costats iguals coincideixin, els dos angles de la base també coincideixen. Per tant, són iguals.',
                    dibuix: 'plegIsosceles',
                },
            },
        ],
        repte: {
            dibuix: 'obertura',
            titol: 'Obre i tanca les dues barres, i observa què ocorre amb el tercer costat.',
            text: 'Les dues barres fan 5 cm. Mou el control fins que el tercer costat també faci 5 cm.',
            control: 'Angle',
            min: 20,
            max: 160,
            pas: 10,
            inici: 100,
            bo: [60],
            diu: 'El tercer costat fa {c}. És un triangle isòsceles, però no és un triangle equilàter, i ho pots veure perquè té angles diferents: un fa {a}° i els altres dos fan {b}°.',
            fet: 'Ara els tres costats fan 5 cm i els tres angles fan 60°. Per tant, és un triangle equilàter.',
        },
        solapes: [
            {
                p: 'Tenim nou bastonets iguals. Quants triangles isòsceles diferents podem formar si els fem servir tots?',
                r: 'Podem formar dos triangles: un de 4, 4 i 1 bastonets, i un altre de 3, 3 i 3. L’últim és equilàter i, per tant, també és isòsceles. En canvi, amb 2, 2 i 5 no es pot formar cap triangle.',
                dibuix: 'bastonets',
            },
            {
                p: 'Un triangle isòsceles pot tenir un angle recte? I un triangle equilàter?',
                r: 'L’isòsceles, sí. Si doblegues un quadrat per una diagonal, surt un triangle isòsceles amb angles de 90°, 45° i 45°. En canvi, l’equilàter no en pot tenir cap, perquè els seus tres angles sempre fan 60°.',
                dibuix: 'migQuadrat',
            },
        ],
        relacio: { dibuix: 'dinsTriangles', punts: [{ frase: 'Tot triangle equilàter també és isòsceles. Un triangle isòsceles només serà equilàter si té els tres costats iguals.' }] },
    },
    endevina: {
        endevinalles: [
            { diu: 'Dos dels meus costats sempre mesuren el mateix.', tret: 'dos', per: 'Un triangle isòsceles té dos costats iguals. En el triangle equilàter també es compleix, perquè de fet té els tres costats iguals.' },
            { diu: 'Tots els meus angles fan 60°.', tret: 'angles', per: 'Els tres angles d’un triangle sempre sumen 180°. Com que els meus tres angles són iguals, cadascun d’ells fa 60°.' },
            {
                diu: 'Els meus tres costats tenen longituds diferents.',
                altre: { nom: 'un triangle escalè', gran: 'escale', to: 'h-mar' },
                per: 'Com que no tinc dos costats iguals, tampoc no tinc dos angles iguals. Per això no em pots doblegar de manera que les dues meitats coincideixin.',
            },
            { diu: 'Em pots posar sobre qualsevol costat, i sempre faig la mateixa altura.', tret: 'altures', per: 'Les meves tres altures són iguals, perquè els tres costats també ho són. En canvi, un triangle isòsceles pot tenir una altura diferent de les altres dues.' },
            { diu: 'Un triangle isòsceles que té un angle de 60° és equilàter.', smm: true, ok: 0, per: 'Si l’angle de 60° és un dels dos iguals, l’altre també fa 60°, i el tercer fa 180° − 120° = 60°. Si no ho és, els dos angles iguals sumen 120° i cada un fa 60°.', dibuix: 'seixanta' },
        ],
        final: {
            p: 'Dibuixa un segment i traça un arc des de cada extrem, sense canviar l’obertura del compàs. Quin triangle formen els dos extrems i el punt on es tallen els arcs?',
            r: 'Sempre surt un triangle isòsceles, perquè els dos costats nous fan el mateix que l’obertura del compàs. Si el segment també fa el mateix que l’obertura, el triangle és equilàter.',
            dibuix: 'dosArcs',
        },
    },
    explica: {
        model: 'Tots dos tenen alguns costats iguals. El triangle equilàter, a més, té els tres costats iguals; en canvi, el triangle isòsceles pot tenir un costat diferent dels altres dos.',
        vague: 'Amb això encara no ens distingeixes. Fixa’t en els costats o en els angles.',
        relacio: { qui: 'B', diu: 'És veritat, tot triangle equilàter també és isòsceles. I a mi, què em falta per ser equilàter?' },
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            angle: 'angle angles angul anguls angulo angulos cantonada cantonades esquina esquines vertex vertexs punta puntes',
            costat: 'costat costats lado lados aresta arestes',
            eix: 'eix eixos ejes eje',
            altura: 'altura altures alcada alcades',
            recte: 'recte rectes recto rectos 90',
            s60: '60',
            s180: '180',
            s360: '360',
            llarg: 'llarg llarga llargs llargues curt curta curts curtes allargat allargada estirat estirada punxegut punxeguda',
            obtus: 'obtus obtusos obtusangle',
            regular: 'regular regulars',
            triangle: 'triangle triangles triangulo triangulos',
            anglerecte: 'rectangle',
        },
        expressions: [
            ['triangle equilater', '@A'], ['triangles equilaters', '@A'], ['triangle isosceles', '@B'], ['triangles isosceles', '@B'], ['triangle isoceles', '@B'], ['triangulo equilatero', '@A'], ['triangulo isosceles', '@B'],
            ['un angle recte', 'anglerecte'], ['1 angle recte', 'anglerecte'], ['un angle de 90', 'anglerecte'], ['un angle de 90 graus', 'anglerecte'], ['1 angle de 90 graus', 'anglerecte'], ['dos angles rectes', 'dosrectes'], ['2 angles rectes', 'dosrectes'], ['dos angles de 90 graus', 'dosrectes'],
            ['90 graus', 'recte'], ['90 grados', 'recte'], ['60 graus', 's60'], ['60 grados', 's60'], ['180 graus', 's180'], ['360 graus', 's360'],
            ['no te costats iguals', 'capcostat'], ['no te cap costat igual', 'capcostat'], ['no hi ha cap costat igual', 'capcostat'], ['cap costat no es igual', 'capcostat'], ['no te angles iguals', 'capangle'], ['no te cap angle igual', 'capangle'],
            ['te costats iguals', 'ambcostats'], ['tenen costats iguals', 'ambcostats'], ['amb costats iguals', 'ambcostats'], ['te angles iguals', 'ambangles'], ['tenen angles iguals', 'ambangles'], ['amb angles iguals', 'ambangles'],
            ['tres costats diferents', 'totsdiferents'], ['3 costats diferents', 'totsdiferents'], ['tots els costats diferents', 'totsdiferents'], ['els costats tots diferents', 'totsdiferents'], ['tots tres diferents', 'totsdiferents'], ['els tres diferents', 'totsdiferents'], ['tots diferents', 'totsdiferents'], ['cap costat igual', 'totsdiferents'], ['cap costat es igual', 'totsdiferents'],
            ['dos costats iguals i un de diferent', 'dosiun'], ['dos costats iguals i un diferent', 'dosiun'], ['2 costats iguals i un de diferent', 'dosiun'], ['2 costats iguals i un diferent', 'dosiun'], ['2 costats iguals i 1 diferent', 'dosiun'], ['2 costats iguals i 1 de diferent', 'dosiun'], ['dos iguals i un de diferent', 'dosiun'], ['dos d iguals i un de diferent', 'dosiun'], ['dos d iguals i un diferent', 'dosiun'], ['2 d iguals i un de diferent', 'dosiun'], ['2 d iguals i 1 de diferent', 'dosiun'], ['2 d iguals i 1 diferent', 'dosiun'], ['dos iguals i un diferent', 'dosiun'], ['2 iguals i 1 diferent', 'dosiun'], ['2 iguals i 1 de diferent', 'dosiun'], ['un costat diferent', 'dosiun'], ['un costat mes llarg', 'dosiun'], ['un costat mes curt', 'dosiun'], ['un costat mes petit', 'dosiun'], ['un costat mes gran', 'dosiun'],
            ['dos costats iguals', 'doscostats'], ['2 costats iguals', 'doscostats'], ['dos costats que mesuren el mateix', 'doscostats'], ['dos costats que fan el mateix', 'doscostats'], ['dos costats son iguals', 'doscostats'], ['dos dels costats iguals', 'doscostats'], ['dos lados iguales', 'doscostats'], ['2 lados iguales', 'doscostats'], ['dos d iguals', 'doscostats'], ['2 d iguals', 'doscostats'], ['dos de iguals', 'doscostats'], ['2 de iguals', 'doscostats'], ['dos iguals', 'doscostats'], ['2 iguals', 'doscostats'], ['com a minim dos costats iguals', 'doscostats'], ['dos costats de la mateixa mida', 'doscostats'], ['dos costats amb la mateixa mida', 'doscostats'], ['dos costats de la mateixa longitud', 'doscostats'],
            ['dos angles iguals i un de diferent', 'dosiunangle'], ['dos angles iguals i un diferent', 'dosiunangle'], ['un angle diferent', 'dosiunangle'],
            ['dos angles iguals', 'dosangles'], ['2 angles iguals', 'dosangles'], ['dos angles son iguals', 'dosangles'], ['dos angles que mesuren el mateix', 'dosangles'],
            ['les dues meitats coincideixen', 'eix'], ['les dues parts coincideixen', 'eix'], ['les dues meitats coincideixin', 'eix'], ['les dues parts coincideixin', 'eix'], ['coincideixen les dues meitats', 'eix'], ['coincideixen les dues parts', 'eix'], ['les meitats coincideixen', 'eix'],
            // doblegar per la meitat: cada manera és un eix de simetria
            ['de quatre maneres', 'quatre eix'], ['de 4 maneres', 'quatre eix'], ['de tres maneres', 'tres eix'], ['de 3 maneres', 'tres eix'], ['de dues maneres', 'dos eix'], ['de 2 maneres', 'dos eix'], ['d una manera', 'un eix'], ['d una sola manera', 'un eix'], ['nomes d una', 'nomes un eix'], ['nomes de dues', 'nomes dos eix'], ['nomes de 2', 'nomes dos eix'], ['de cap manera', 'cap eix'],
            ['alguns costats iguals', 'doscostats'], ['alguns dels costats iguals', 'doscostats'], ['algun costat igual', 'doscostats'], ['alguns angles iguals', 'dosangles'], ['alguns dels angles iguals', 'dosangles'],
            ['fan el mateix', 'igual'], ['mesuren el mateix', 'igual'], ['mesuren igual', 'igual'], ['mateix nombre de costats', 'triangle'], ['mateix nombre d angles', 'triangle'], ['mateixa mida', 'igual'], ['mateixa mesura', 'igual'], ['mateixa longitud', 'igual'], ['mateixa llargada', 'igual'], ['igual de llargs', 'igual'], ['igual de grans', 'igual'],
            ['igual per tots els costats', 'totigual'], ['igual per tot arreu', 'totigual'], ['igual de tots els costats', 'totigual'], ['el mateix per tots els costats', 'totigual'], ['tot igual', 'totigual'],
        ],
        costats: 3,
        duesMides: 'dosiun',
        noms: { angle: 'compta', costat: 'compta', eix: 'compta', altura: 'compta' },
        adjs: { igual: true, diferent: true, recte: 'angle', gran: true, petit: true, llarg: 'costat', obtus: 'angle', s60: 'angle', s180: 'angle', s360: 'angle', saltre: 'angle' },
        sols: { totsdiferents: 1, dosiun: 1, doscostats: 1, dosiunangle: 1, dosangles: 1, totigual: 1, regular: 1, eix: 1, triangle: 1, anglerecte: 1, dosrectes: 1, capcostat: 1, capangle: 1, ambcostats: 1, ambangles: 1 },
        iguals: { doscostats: 'costat', dosangles: 'angle', ambcostats: 'costat', ambangles: 'angle' },
        temes: { costat: 'costats', angle: 'angles', eix: 'eixos' },
        compara: { angle: 'angles', costat: 'costats', eix: 'eixos' },
        ortografia: { '@A': 'equilàter', '@B': 'isòsceles', angle: 'angle', costat: 'costat', recte: 'recte' },
        escriptura: { equilateral: 'equilàter', equilatero: 'equilàter', equilateros: 'equilàters', equilatera: 'equilàter', equilatre: 'equilàter', equilaterus: 'equilàter', isoceles: 'isòsceles', isocele: 'isòsceles', isoscele: 'isòsceles', isosels: 'isòsceles', isocels: 'isòsceles', isosles: 'isòsceles', angul: 'angle', anguls: 'angles', angulo: 'angle', angulos: 'angles', lado: 'costat', lados: 'costats', recto: 'recte', rectos: 'rectes' },
        conceptes: {
            'costat:igual': ['costats', 1], 'costat:diferent': ['costats', -1], 'costat:llarg': ['costats', -1], 'costat:gran': ['costats', -1], 'costat:petit': ['costats', -1], 'costat:3': ['tres', 1], totigual: ['costats', 1], regular: ['costats', 1], triangle: ['tres', 1],
            ':igual': ['costats', 1, { AB: null, null: null }], // «i l'equilàter, tots iguals»
            // «té dos costats iguals» és cert de tots dos; dit de l'isòsceles, vol dir que el tercer pot ser diferent
            doscostats: ['dos', 1, { 'B+': ['costats', -1] }], dosiun: ['costats', -1], totsdiferents: ['diferents', 1], capcostat: ['diferents', 1], capangle: ['dosangles', -1], ambcostats: ['dos', 1, { A: ['costats', 1] }], ambangles: ['dosangles', 1, { A: ['angles', 1] }],
            'angle:igual': ['angles', 1], 'angle:diferent': ['angles', -1], 'angle:gran': ['angles', -1], 'angle:petit': ['angles', -1], 'angle:3': ['tres', 1], 'angle:s60': ['angles', 1], 'angle:s180': ['suma', 1], 'angle:s360': ['suma', -1], 'angle:saltre': ['suma', -1], 'angle:obtus': ['angles', -1], 'angle:recte': ['recte', 1], anglerecte: ['recte', 1], dosrectes: ['suma', -1],
            dosangles: ['dosangles', 1, { 'B+': ['angles', -1] }], dosiunangle: ['angles', -1],
            eix: ['eix', 1], 'eix:1': ['eix', 1, { 'B+': ['eixos', -1] }], 'eix:3': ['eixos', 1],
            'altura:3': ['tres', 1], 'altura:igual': ['altures', 1], 'altura:diferent': ['altures', -1],
        },
        anula: { 'costat:igual': ['costat:3'], 'angle:igual': ['angle:3'], 'costat:diferent': ['costat:3'], 'angle:diferent': ['angle:3'], 'angle:s60': ['angle:3', 'angle:igual'], 'eix:1': ['eix'], 'eix:3': ['eix'], 'altura:igual': ['altura:3'], 'altura:diferent': ['altura:3'] },
        confusions: [
            { si: function (r) { return r.relacio === 'B-es-A' && !r.af.length; }, qui: 'B', diu: 'No sempre soc un triangle equilàter. De vegades em falta una cosa. Quina?' },
        ],
    },
});
