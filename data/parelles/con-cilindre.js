/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/con-cilindre.js
 * ROL: La parella «Con i cilindre»: una taula de trets i els textos dels tres modes.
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
    id: 'con-cilindre',
    bloc: 'espai',
    cursos: ['2ESO'],
    A: { nom: 'con', el: 'el con', del: 'del con', El: 'El con', to: 'h-rosa', gran: 'con', mini: 'con', formes: 'con cons cono conos' },
    B: { nom: 'cilindre', el: 'el cilindre', del: 'del cilindre', El: 'El cilindre', to: 'h-mar', gran: 'cilindre', mini: 'cilindre', formes: 'cilindre cilindres cilindro cilindros cilindra' },
    llibre: { text: 'Llibre de 2n, activitat 5.9', url: 'https://llibre.step-quiz.net/2eso.html#ud5-9' },
    trets: [
        { id: 'revolucio', val: ['S', 'S'], diu: 'soc un cos de revolució', nosaltres: 'som cossos de revolució', pista: 'Recorda què ocorre amb les figures quan fas girar el pal.' },
        { id: 'rodona', val: ['S', 'S'], dins: ['una', 'dues'], diu: 'tinc la base circular', pista: 'Mira’m des de sota.' },
        { id: 'corba', val: ['S', 'S'], diu: 'tinc una superfície corba', pista: 'Imagina’t que em passes la mà pel costat.' },
        { id: 'base', val: ['S', 'S'], dins: ['una', 'dues', 'rodona'], diu: 'tinc base', pista: 'Mira’m des de sota.' },
        { id: 'cos', val: ['S', 'S'], diu: 'soc un cos amb volum', nosaltres: 'som cossos amb volum', pista: 'Pensa si a dins meu hi cap aigua.' },
        { id: 'una', val: ['S', 'N'], revers: 'dues', diu: 'tinc una sola base', nega: 'no tinc una sola base', nom: 'les bases', pregunta: 'Quantes bases tinc?', pista: 'Compta’m les bases.' },
        { id: 'dues', val: ['N', 'S'], revers: 'una', diu: 'tinc dues bases iguals', nega: 'no tinc dues bases', pregunta: 'Quantes bases tinc?', pista: 'Compta’m les bases.' },
        { id: 'vertex', val: ['S', 'N'], diu: 'tinc un vèrtex', nega: 'no tinc cap vèrtex', no: 'no tinc cap vèrtex', nom: 'el vèrtex', pregunta: 'Quants vèrtexs tinc?', pista: 'Busca’m alguna punta.' },
        { id: 'vertexs', val: ['N', 'N'], revers: 'vertex', diu: 'tinc més d’un vèrtex', nega: 'no tinc més d’un vèrtex', pista: 'Compta’m les puntes.' },
        { id: 'triangle', val: ['S', 'N'], revers: 'rectangle', diu: 'surto de fer girar un triangle rectangle', nega: 'no surto de cap triangle', pregunta: 'De quina figura plana surto?', contra: 'I jo?', pista: 'Recorda de quina figura plana surto.' },
        { id: 'rectangle', val: ['N', 'S'], revers: 'triangle', diu: 'surto de fer girar un rectangle', nega: 'no surto de cap rectangle', pregunta: 'De quina figura plana surto?', contra: 'I jo?', pista: 'Recorda de quina figura plana surto.' },
        { id: 'terc', val: ['S', 'S'], feble: 'És veritat, si tenim la mateixa base i la mateixa altura. I de forma, en què som diferents?', diu: 'tinc una tercera part del volum del cilindre', pista: 'Recorda els tres cons d’aigua.' },
    ],
    mira: {
        lema: '',
        cartes: [
            { text: 'Té una sola base i acaba en un vèrtex.', trets: ['una', 'vertex'] },
            { text: 'Té dues bases iguals i cap vèrtex.', trets: ['dues', 'vertex'] },
        ],
        comuns: [
            { text: 'Totes les bases són cercles.', tret: 'rodona' },
            { text: 'Tenen una superfície corba, i per això poden rodolar.', tret: 'corba' },
        ],
        repte: {
            dibuix: 'banderes',
            titol: 'Fes girar el pal, com si fos un tornavís, i observa què ocorre amb les figures.',
            text: 'Mou el control fins a fer una volta sencera.',
            control: 'Volta',
            min: 0,
            max: 360,
            pas: 10,
            inici: 90,
            bo: [360],
            diu: 'Les has fet girar {a}°. Una volta sencera són 360°.',
            fet: 'Girant el triangle ha sortit un con. En canvi, girant el rectangle ha sortit un cilindre.',
        },
        solapes: [
            {
                p: 'Un con és un triangle?',
                r: 'No, però ho sembla si el mires just de costat. Un triangle és una figura plana. En canvi, el con és un cos geomètric que té volum.',
                dibuix: 'perfil',
            },
            {
                p: 'Tenim un cilindre ple d’aigua. Quants cons podrem omplir? Un, dos, tres, quatre o cinc?',
                r: 'Exactament tres cons, sempre que tinguin la mateixa base i la mateixa altura que el cilindre. Per tant, el volum del con és exactament una tercera part del volum del cilindre.',
                dibuix: 'tresCons',
            },
        ],
        relacio: { dibuix: 'separats', punts: [{ frase: 'Un con no és mai un cilindre. El con acaba en un vèrtex i en canvi el cilindre té dues bases.' }] },
    },
    endevina: {
        endevinalles: [
            { diu: 'Tinc dues bases iguals.', tret: 'dues', per: 'Tinc una base a cada extrem. El con només en té una, perquè a l’altre extrem hi té el vèrtex.' },
            { diu: 'La meva base és un cercle.', tret: 'rodona', per: 'Quan la figura fa una volta sencera, la vora de sota dibuixa un cercle.' },
            {
                diu: 'Totes les meves cares són planes.',
                altre: { nom: 'un cub', gran: 'cub', to: 'h-indi' },
                per: 'Tinc sis cares planes. El con i el cilindre, en canvi, tenen una superfície corba.',
            },
            { diu: 'Surto de fer girar un triangle rectangle.', tret: 'triangle', per: 'El triangle gira al voltant d’un catet i surto jo. Una curiositat: si gira al voltant de la hipotenusa en lloc d’un catet, surten dos cons units per la base!' },
            { diu: 'Si em fas rodolar per terra, vaig en línia recta.', tret: 'dues', per: 'Soc igual d’ample a tot arreu. El con, en canvi, gira al voltant del seu vèrtex. Prova-ho!' },
        ],
        final: {
            p: 'I si talles la punta d’un con amb un tall paral·lel a la base?',
            r: 'En queda un tronc de con. Té dues bases, però de mides diferents. Per tant, no és ni un con ni un cilindre.',
            dibuix: 'tronc',
        },
    },
    explica: {
        model: 'Tots dos tenen la base circular. El con té una sola base i acaba en un vèrtex; el cilindre té dues bases iguals i cap vèrtex.',
        vague: 'Amb això encara no ens distingeixes. Fixa’t en les bases, en el vèrtex o en la figura plana d’on sortim.',
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            base: 'base bases tapa tapes tapas',
            cercle: 'cercle cercles circol circols circulo circulos',
            rodo: 'rodo rodons rodona rodones circular circulars redondo redonda redondos',
            cara: 'cara cares caras',
            pla: 'pla plana planes plans plano planos',
            vertex: 'vertex vertexs vertice vertices punta puntes pic pico punxa punxegut punxeguda apex punxut',
            revolucio: 'revolucio',
            corba: 'corba corbes corbat corbada curva curvas',
            gira: 'girar gires gira giren girant gir rotar rotant',
            triangle: 'triangle triangles triangulo',
            rectangle: 'rectangle rectangles rectangulo',
            quadrat: 'quadrat quadrada quadrats cuadrada',
            volum: 'volum volumen',
            terc: 'terc',
            triple: 'triple',
            meitat: 'meitat mitad',
            estret: 'estret estreta estrecho',
        },
        expressions: [
            ['triangle rectangle', 'triangle'], ['mateix nombre de', 'igual'], ['en un punt', 'vertex'], ['en punt', 'vertex'],
            ['tercera part', 'terc'], ['tres vegades', 'terc'], ['3 vegades', 'terc'], ['tres cons', 'terc'], ['3 cons', 'terc'],
            ['es un cercle', 'rodo'], ['son cercles', 'rodo'], ['es una rodona', 'rodo'], ['una rodona', 'unabase'], ['dues rodones', 'dosbases'],
            ['figura plana', 'esplana'], ['figures planes', 'esplana'], ['son plans', 'esplana'],
            ['igual de dalt a baix', 'uniforme'], ['de dalt a baix', 'uniforme'], ['igual d ample a dalt que a baix', 'uniforme'], ['igual a dalt que a baix', 'uniforme'], ['mateix gruix', 'uniforme'],
            ['es va fent petit', 'estret'], ['es va fent mes petit', 'estret'], ['es fa petit', 'estret'], ['es fa mes petit', 'estret'], ['es va tancant', 'estret'], ['s estreny', 'estret'], ['s aprima', 'estret'],
            ['a dalt i a baix', 'dosbases'], ['a dalt i una a baix', 'dosbases'], ['a dalt i una altra a baix', 'dosbases'], ['una base a l altra', 'dosbases'], ['a dalt i un a baix', 'dosbases'], ['per dalt i per baix', 'dosbases'], ['dalt i baix', 'dosbases'],
            ['doble de bases', 'dosbases'], ['doble de cercles', 'dosbases'], ['nomes a baix', 'unabase'], ['una altra base', 'dosbases'], ['una base a cada punta', 'dosbases'], ['una base a cada costat', 'dosbases'], ['una base a cada banda', 'dosbases'], ['una base a cada extrem', 'dosbases'], ['una tapa a cada costat', 'dosbases'], ['una tapa a cada banda', 'dosbases'],
            ['en un cercle', 'encercle'], ['en una base', 'encercle'], // «acaba en un cercle» no diu quantes bases té
            ['una altra tapa', 'dosbases'], ['altra cara plana', 'dosbases'],
        ],
        noms: { base: 'compta', cercle: 'compta', cara: 'compta', vertex: true },
        adjs: { igual: true, rodo: 'base', quadrat: 'base', pla: 'cara' },
        sols: { base: 1, vertex: 1, revolucio: 1, corba: 1, triangle: 1, rectangle: 1, terc: 1, triple: 1, meitat: 1, estret: 1, uniforme: 1, esplana: 1, dosbases: 1, unabase: 1 },
        temes: { base: 'una', vertex: 'vertex', cercle: 'una' },
        compara: { base: 'una', cercle: 'una', cara: 'una', vertex: 'vertex' },
        ortografia: { '@A': 'con', '@B': 'cilindre', vertex: 'vèrtex', base: 'base', cercle: 'cercle' },
        escriptura: { cono: 'con', conos: 'cons', cilindro: 'cilindre', cilindros: 'cilindres', cilindra: 'cilindre', vertice: 'vèrtex', vertices: 'vèrtexs', pico: 'vèrtex', circulo: 'cercle', circulos: 'cercles', circol: 'cercle', circols: 'cercles', tapas: 'bases' },
        conceptes: {
            base: ['base', 1], 'base:1': ['una', 1], 'base:2': ['dues', 1], 'cercle:1': ['una', 1], 'cercle:2': ['dues', 1], 'cara:1': ['una', 1], 'cara:2': ['dues', 1], 'cara:3': null, // hi ha qui també compta la superfície corba
           
            'base:rodo': ['rodona', 1], ':rodo': ['rodona', 1], 'base:quadrat': ['rodona', -1], vertex: ['vertex', 1], 'vertex:2': ['vertexs', 1], 'vertex:3': ['vertexs', 1], 'vertex:4': ['vertexs', 1], revolucio: ['revolucio', 1], corba: ['corba', 1], esplana: ['cos', -1],
            triangle: ['triangle', 1], rectangle: ['rectangle', 1], terc: ['terc', 1], triple: ['terc', -1, { B: ['terc', 1] }], meitat: ['terc', -1], estret: ['vertex', 1], uniforme: ['dues', 1], dosbases: ['dues', 1], unabase: ['una', 1],
        },
        anula: { dosbases: ['base:1', 'base', 'cara'], unabase: ['base'] },
        confusions: [
            {
                si: function (r) {
                    var gira = r.mots.some(function (m) { return m.l === 'gira' || m.l === 'revolucio'; });
                    return !gira && r.af.some(function (e) { return e.c === 'triangle' || e.c === 'rectangle'; });
                },
                qui: 'AB',
                diu: 'El triangle i el rectangle són figures planes. En canvi, nosaltres som cossos geomètrics que tenen volum. Sortim de fer-los girar. Quantes bases tenim cada un?',
            },
            { si: function (r) { return r.mots.some(function (m) { return m.l === 'meitat'; }) && r.mots.some(function (m) { return m.l === 'volum'; }); }, qui: 'A', diu: 'No soc la meitat. Amb la mateixa base i la mateixa altura que el cilindre, tinc exactament una tercera part del seu volum. I de forma, en què som diferents?' },
        ],
        millor: [{ si: ['punta', 'puntes', 'pic', 'punxa', 'punxegut', 'punxeguda'], qui: 'A', diu: 'De la meva punta se’n diu vèrtex.' }],
    },
});
