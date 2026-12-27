/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/cub-ortoedre.js
 * ROL: La parella «Cub i ortoedre»: una taula de trets i els textos dels tres modes.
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
    id: 'cub-ortoedre',
    bloc: 'espai',
    cursos: ['2ESO'],
    inclusio: true, // A és un cas particular de B
    A: { nom: 'cub', el: 'el cub', del: 'del cub', El: 'El cub', to: 'h-mar', gran: 'cub', mini: 'cub', formes: 'cub cubs cubo cubos' },
    B: { nom: 'ortoedre', el: 'l’ortoedre', del: 'de l’ortoedre', El: 'L’ortoedre', to: 'h-verd', gran: 'ortoedre', mini: 'ortoedre', formes: 'ortoedre ortoedres ortoedro ortoedros ortoedra' },
    llibre: { text: 'Llibre de 2n, activitat 5.10', url: 'https://llibre.step-quiz.net/2eso.html#ud5-10' },
    trets: [
        { id: 'sis', val: ['S', 'S'], dins: ['arestes', 'quadrats'], diu: 'tinc sis cares, vuit vèrtexs i dotze arestes', pista: 'Compta’m les cares.' },
        { id: 'rectangles', val: ['S', 'S'], dins: ['quadrats'], diu: 'tinc totes les cares rectangulars', pista: 'Fixa’t bé en les meves cares. Recorda que un quadrat també és un rectangle.' },
        { id: 'oposades', val: ['S', 'S'], diu: 'tinc les cares oposades iguals', pista: 'Compara’m les cares oposades.' },
        { id: 'prisma', val: ['S', 'S'], diu: 'soc un prisma', nosaltres: 'som prismes', pista: 'Busca’m dues bases iguals i paral·leles.' },
        {
            id: 'arestes',
            val: ['S', 'V'],
            diu: 'tinc totes les arestes iguals',
            nega: 'puc tenir arestes de mides diferents',
            nom: 'les arestes',
            pregunta: 'Com són les meves arestes?',
            contra: 'I les meves?',
            pista: 'Fixa’t bé en les meves arestes.',
            matis: 'Però si les tinc totes iguals, també soc un cub.',
        },
        {
            id: 'quadrats',
            val: ['S', 'V'],
            diu: 'tinc totes les cares quadrades',
            nega: 'puc tenir cares que no són quadrades',
            nom: 'les cares',
            pregunta: 'Quina forma tenen les meves cares?',
            contra: 'I les meves?',
            pista: 'Fixa’t bé en les meves cares.',
            matis: 'Però si les tinc totes quadrades, també soc un cub.',
        },
        {
            id: 'unamida',
            val: ['S', 'V'],
            diu: 'necessito una sola mida per calcular el volum',
            nega: 'puc necessitar tres mides per calcular el volum',
            pregunta: 'Quantes mides necessites per calcular el meu volum?',
            contra: 'I el meu?',
            pista: 'Pensa si totes les meves arestes són iguals.',
            matis: 'Però si en tinc prou amb una, també soc un cub.',
        },
    ],
    mira: {
        lema: 'Tots dos tenen sis cares, i totes elles són rectangles. Com podem distingir un cub d’un ortoedre?',
        cartes: [
            { text: 'Té totes les arestes iguals. Per tant, les sis cares són quadrats.', trets: ['arestes', 'quadrats'] },
            { text: 'Les arestes d’un ortoedre no tenen per què ser totes de la mateixa longitud. En aquest ortoedre n’hi ha de 6 cm, de 4 cm i de 3 cm.', trets: ['arestes'] },
        ],
        comuns: [
            { text: 'Tenen 6 cares, 8 vèrtexs i 12 arestes.', tret: 'sis' },
            { text: 'Les cares oposades sempre són iguals i paral·leles.', tret: 'oposades' },
        ],
        repte: {
            dibuix: 'capsa',
            titol: 'Canvia l’altura i observa què ocorre amb les arestes.',
            text: 'La base és un quadrat de 4 cm de costat. Mou el control fins que surti un cub.',
            control: 'Altura',
            min: 1,
            max: 8,
            pas: 1,
            inici: 7,
            bo: [4],
            diu: 'És un ortoedre, però no és un cub, i ho pots veure perquè té arestes diferents: les arestes de la base fan 4 cm i les arestes laterals fan {a} cm.',
            fet: 'Ara totes les arestes fan 4 cm i les sis cares són quadrats. Per tant, és un cub.',
        },
        solapes: [
            {
                p: 'Tenim vuit cubs petits iguals. Quants ortoedres diferents podem formar si els fem servir tots? Dos, tres o quatre?',
                r: 'Podem formar tres ortoedres: 8 × 1 × 1, 4 × 2 × 1 i 2 × 2 × 2. L’últim és un cub i, per tant, també és un ortoedre.',
                dibuix: 'vuitCubs',
            },
            {
                p: 'Podem desplegar un cub de manera que quedi pla i d’una sola peça. Quantes formes diferents poden sortir?',
                r: 'Poden sortir exactament onze formes. Les formes que podem girar o capgirar fins que coincideixin no compten com a diferents.',
                dibuix: 'onze',
            },
        ],
        relacio: { dibuix: 'dinsCaixes', punts: [{ frase: 'Tot cub també és un ortoedre. Un ortoedre només serà un cub si té totes les arestes iguals.' }] },
    },
    endevina: {
        endevinalles: [
            { diu: 'Totes les meves cares són rectangles.', tret: 'rectangles', per: 'Les cares d’un ortoedre sempre són rectangles. En un cub també es compleix, perquè les cares són quadrats i tot quadrat és un rectangle.' },
            { diu: 'Per calcular el meu volum, sempre en tens prou amb una sola mida.', tret: 'unamida', per: 'Totes les meves arestes són iguals, i per això només has de saber quant fa una aresta. En canvi, en un ortoedre pots necessitar tres mides: la longitud, l’amplada i l’altura.' },
            {
                diu: 'Tinc sis cares, però cinc són triangles.',
                altre: { nom: 'una piràmide pentagonal', gran: 'piramide', to: 'h-vermell' },
                per: 'Tinc un pentàgon a la base i cinc triangles que es troben en un vèrtex. En canvi, un ortoedre no té cap cara triangular.',
            },
            { diu: 'Em pots posar sobre qualsevol cara, i sempre faig la mateixa altura.', tret: 'arestes', per: 'Les meves tres dimensions són iguals. Per això els daus tenen forma de cub: cap cara no és diferent de les altres.' },
            { diu: 'Un ortoedre té les cares oposades iguals.', smm: true, ok: 0, per: 'Dues cares oposades sempre tenen la mateixa longitud i la mateixa amplada. Com que hi ha tres parelles de cares oposades, en un ortoedre podem trobar, com a màxim, tres rectangles diferents.', dibuix: 'caresOposades' },
        ],
        final: {
            p: 'Volem fer un ortoedre de cartró on càpiga exactament 1 litre. Quina forma necessita menys cartró?',
            r: 'El cub de 10 cm d’aresta, que necessita 600 cm² de cartró. De tots els ortoedres que tenen el mateix volum, el cub sempre és el que té menys àrea.',
            dibuix: 'litre',
        },
    },
    explica: {
        model: 'Tots dos tenen sis cares rectangulars. El cub, a més, té totes les arestes iguals; en canvi, l’ortoedre pot tenir arestes diferents.',
        vague: 'Amb això encara no ens distingeixes. Fixa’t en les arestes o en la forma de les cares.',
        relacio: { qui: 'B', diu: 'És veritat, tot cub també és un ortoedre. I a mi, què em falta per ser un cub?' },
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            aresta: 'aresta arestes arista aristas costat costats lado lados',
            cara: 'cara cares caras',
            vertex: 'vertex vertexs vertice vertices punta puntes',
            quadrat: 'quadrat quadrats quadrada quadrades cuadrat cuadrada cuadradas',
            rectangle: 'rectangle rectangles rectangular rectangulars rectangulo rectangulos',
            llarg: 'llarg llarga llargs llargues allargat allargada curt curta curts curtes estirat estirada',
            mida: 'mida mides mesura mesures dimensio dimensions',
            prisma: 'prisma prismes',
            altraforma: 'triangle triangles triangular triangulars rodona rodones circular circulars corba corbes',
            oposat: 'oposat oposats oposada oposades',
        },
        expressions: [
            ['saber la longitud , l amplada i l altura', 'tresmides'], ['saber la llargada , l amplada i l altura', 'tresmides'], ['saber longitud amplada i altura', 'tresmides'], ['longitud per amplada per altura', 'tresmides'], ['llargada per amplada per altura', 'tresmides'], ['el mateix per totes bandes', 'igualmida'], ['igual per totes bandes', 'igualmida'], ['igual per tot arreu', 'igualmida'], ['el mateix per tot arreu', 'igualmida'],
            ['cares iguals de dues en dues', 'caresdosendos'], ['iguals de dos en dos', 'dosendos'], ['iguals de dues en dues', 'dosendos'], ['mateixa mida', 'igual'], ['mateixa mesura', 'igual'], ['mateix nombre de', 'igual'], ['fan el mateix', 'igual'], ['mesuren el mateix', 'igual'], ['mesuren igual', 'igual'], ['cares oposades', 'oposades'],
        ],
        noms: { aresta: 'compta', cara: 'compta', vertex: 'compta', mida: 'compta' },
        adjs: { igual: true, diferent: true, quadrat: 'cara', rectangle: 'cara', altraforma: 'cara', llarg: 'aresta', gran: true, petit: true, dosendos: true },
        sols: { tresmides: 1, prisma: 1, oposades: 1, caresdosendos: 1 },
        temes: { aresta: 'arestes', cara: 'quadrats' },
        compara: { aresta: 'arestes', cara: 'quadrats' },
        ortografia: { '@A': 'cub', '@B': 'ortoedre', aresta: 'aresta', cara: 'cara', quadrat: 'quadrat' },
        escriptura: { cubo: 'cub', cubos: 'cubs', ortoedro: 'ortoedre', ortoedros: 'ortoedres', ortoedra: 'ortoedre', costat: 'aresta', costats: 'arestes', arista: 'aresta', aristas: 'arestes', lado: 'aresta', lados: 'arestes', caras: 'cares', cuadrat: 'quadrat', cuadrada: 'quadrada', rectangulo: 'rectangle', rectangulos: 'rectangles' },
        conceptes: {
            'aresta:igual': ['arestes', 1], 'aresta:diferent': ['arestes', -1], 'aresta:llarg': ['arestes', -1], 'aresta:gran': ['arestes', -1], 'aresta:petit': ['arestes', -1], 'aresta:dosendos': ['arestes', -1], 'aresta:12': ['sis', 1],
            'cara:quadrat': ['quadrats', 1], 'cara:igual': ['quadrats', 1], 'cara:diferent': ['quadrats', -1], 'cara:llarg': ['quadrats', -1], 'cara:gran': ['quadrats', -1], 'cara:petit': ['quadrats', -1], 'cara:dosendos': ['oposades', 1], 'cara:6': ['sis', 1], 'vertex:8': ['sis', 1],
            'cara:rectangle': ['rectangles', 1, { B: ['quadrats', -1] }], // «les cares del cub són quadrades i les de l'ortoedre, rectangulars»
            'cara:altraforma': ['rectangles', -1], igualmida: ['arestes', 1], mesdunamida: ['arestes', -1],
            'mida:1': ['unamida', 1], 'mida:3': ['unamida', -1], tresmides: ['unamida', -1, { A: null }], 'mida:igual': ['arestes', 1], 'mida:diferent': ['arestes', -1], prisma: ['prisma', 1], oposades: ['oposades', 1], caresdosendos: ['oposades', 1],
        },
        confusions: [
            { si: function (r) { return r.relacio === 'B-es-A' && !r.af.length; }, qui: 'B', diu: 'No sempre soc un cub. De vegades em falta una cosa. Quina?' },
            {
                si: function (r, t) { return /cub\S* ([eé]s (un quadrat|una figura plana|pla)|s[oó]n (uns )?quadrats|s[oó]n figures planes)(?![a-zà-ú])/i.test(t) && !/\bcar(a|es)\b/i.test(t); },
                qui: 'A',
                diu: 'Un quadrat és una figura plana. En canvi, jo soc un cos geomètric que té volum. Com són les meves arestes?',
            },
        ],
    },
});
