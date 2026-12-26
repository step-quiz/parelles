/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/aresta-costat.js
 * ROL: La parella «Aresta i costat»: una taula de trets i els textos dels tres modes.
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
    id: 'aresta-costat',
    bloc: 'espai',
    cursos: ['2ESO'],
    A: { nom: 'aresta', el: 'l’aresta', del: 'de l’aresta', El: 'L’aresta', to: 'h-mar', gran: 'aresta', mini: 'aresta', formes: 'aresta arestes arista aristas arestas' },
    B: { nom: 'costat', el: 'el costat', del: 'del costat', El: 'El costat', to: 'h-taronja', gran: 'costat', mini: 'costat', formes: 'costat costats lado lados costats' },
    llibre: { text: 'Llibre de 2n, activitat 5.7', url: 'https://llibre.step-quiz.net/2eso.html#ud5-7' },
    trets: [
        { id: 'segment', val: ['S', 'S'], dins: ['cares'], diu: 'soc un segment', nosaltres: 'som segments', pista: 'Mira’m bé: començo en un punt i acabo en un altre.' },
        { id: 'extrems', val: ['S', 'S'], diu: 'vaig d’un vèrtex a un altre', pista: 'Mira’m els dos extrems.' },
        { id: 'longitud', val: ['S', 'S'], diu: 'em mesuren amb unitats de longitud, com ara cm', pista: 'Pensa què faries amb un regle.' },
        { id: 'poliedre', val: ['S', 'N'], revers: 'poligon', diu: 'em dic així als poliedres', nosaltres: 'ens diem així als poliedres', nega: 'als poliedres no em dic així', pregunta: 'On em trobes, en un polígon o en un poliedre?', contra: 'I a mi?', pista: 'Pensa en un quadrat i en un cub.' },
        { id: 'poligon', val: ['N', 'S'], revers: 'poliedre', diu: 'em dic així als polígons', nosaltres: 'ens diem així als polígons', nega: 'als polígons no em dic així', pregunta: 'On em trobes, en un polígon o en un poliedre?', contra: 'I a mi?', pista: 'Pensa en un quadrat i en un cub.' },
        { id: 'cares', val: ['S', 'N'], diu: 'soc on es troben dues cares', nega: 'no soc on es troben dues cares', pregunta: 'Quantes cares es troben en mi?', contra: 'I en mi?', pista: 'Passa el dit per la vora d’un dau.' },
        { id: 'perimetre', val: ['N', 'S'], diu: 'soc una part del perímetre', nega: 'no soc una part del perímetre', pregunta: 'Soc una part del perímetre?', contra: 'I jo?', pista: 'Pensa què sumes quan calcules un perímetre.' },
    ],
    mira: {
        lema: 'Tots dos són segments. Quan hem de dir «aresta» i quan hem de dir «costat»?',
        cartes: [
            { text: 'És el segment on es troben dues cares d’un poliedre. Estem en 3D, o sigui, a l’espai. Per exemple, un cub té 12 arestes.', trets: ['poliedre', 'cares'] },
            { text: 'És cada un dels segments que formen la vora d’un polígon. Estem en 2D, o sigui, al pla. Per exemple, un quadrat té 4 costats.', trets: ['poligon'] },
        ],
        comuns: [
            { text: 'Són segments que uneixen dos vèrtexs.', tret: 'extrems' },
            { text: 'Els mesurem amb unitats de longitud. Per exemple, podem dir que una aresta fa 3 cm, i també afirmar que un costat fa 4 cm.', tret: 'longitud' },
        ],
        repte: {
            dibuix: 'desplega',
            titol: 'Doblega els sis quadrats fins a tancar el cub, i observa què ocorre amb els costats.',
            text: 'Els sis quadrats tenen 24 costats en total. Mou el control fins que el cub quedi tancat.',
            control: 'Plec',
            min: 0,
            max: 90,
            pas: 5,
            inici: 25,
            bo: [90],
            diu: 'Encara hi ha 14 costats que no s’han ajuntat amb cap altre costat.',
            fet: 'Els 24 costats que hi havia al principi s’han unit, de dos en dos. Per tant, el cub té exactament 12 arestes.',
        },
        solapes: [
            {
                p: 'Un cilindre té arestes?',
                r: 'No. Una aresta és un segment, i un cilindre no té cap segment on es trobin dues cares. En la base d’un cilindre tenim una circumferència.',
                dibuix: 'voraCilindre',
            },
            {
                p: 'La pilota clàssica de futbol està feta de 12 pentàgons i 20 hexàgons cosits. Quantes costures té? 90, 120 o 180?',
                r: 'Té 90 costures. Els pentàgons tenen 12 · 5 = 60 costats i els hexàgons tenen 20 · 6 = 120 costats. Com que cada costura uneix dos costats, hi ha (60 + 120) : 2 = 90 costures.',
                dibuix: 'pilota',
            },
        ],
        relacio: {
            dibuix: 'arestaIcostat',
            punts: [
                {
                    frase: 'Cada aresta d’un poliedre és, alhora, un costat de dues cares.',
                    detall: 'Quan mirem tot el cub, diem que aquest segment és una aresta. En canvi, quan mirem només un dels quadrats, diem que és un costat.',
                },
            ],
        },
    },
    endevina: {
        endevinalles: [
            { diu: 'En un cub n’hi ha exactament dotze com jo.', tret: 'poliedre', per: 'Hi ha quatre arestes a la base de dalt, quatre a la base de baix i quatre més que uneixen les dues bases. Per tant, un cub té 4 + 4 + 4 = 12 arestes.' },
            { diu: 'Soc un segment que uneix dos vèrtexs consecutius.', tret: 'extrems', per: 'Les arestes i els costats sempre van d’un vèrtex al següent. En canvi, les diagonals uneixen dos vèrtexs que no són consecutius.' },
            { diu: 'Per calcular el perímetre d’un polígon, ens has de sumar a tots.', tret: 'perimetre', per: 'El perímetre és la longitud de tota la vora, i la vora d’un polígon està feta només de costats.' },
            {
                diu: 'Vaig d’un vèrtex a un altre travessant l’interior del cub.',
                altre: { nom: 'una diagonal', gran: 'diagonalCub', to: 'h-lila' },
                per: 'Uneixo dos vèrtexs oposats passant per dins. En canvi, les arestes sempre són a la superfície del cub.',
            },
            { diu: 'Una aresta d’un cub és un costat d’un quadrat.', smm: true, ok: 0, per: 'Cada aresta d’un cub és on es troben dues cares, i les cares són quadrats. Per tant, l’aresta és un costat de tots dos quadrats.', dibuix: 'dosCares' },
        ],
    },
    explica: {
        model: 'L’aresta, en un poliedre, és el segment on es troben dues cares. El costat d’un polígon és qualsevol dels segments que uneixen dos vèrtexs, seguint la vora.',
        vague: 'Amb això encara no ens distingeixes. Pensa en un cub i en un quadrat. On hi ha arestes? I on hi ha costats?',
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            poliedre: 'poliedre poliedres poliedro cos cossos cub cubs cubo prisma prismes piramide piramides tridimensional tridimensionals dau caixa capsa espai',
            poligon: 'poligon poligons poligono plana planes plans pla bidimensional bidimensionals quadrat quadrats cuadrat triangle triangles rectangle rectangles pentagon hexagon',
            cara: 'cara cares caras',
            vertex: 'vertex vertexs vertice vertices punta puntes cantonada cantonades',
            segment: 'segment segments linia linies ratlla ratlles',
            perimetre: 'perimetre perimetro',
            vora: 'vora vores contorn borde',
            longitud: 'cm centimetres longitud regle',
            interior: 'interior interiors travessa travessen travessar travessant travesso creua creuen creuar creuant diagonal diagonals',
            rodo: 'cilindre cilindres cilindro con cons esfera esferes',
        },
        expressions: [
            ['3 d', 'poliedre'], ['tres d', 'poliedre'], ['tres dimensions', 'poliedre'], ['3 dimensions', 'poliedre'], ['cossos geometrics', 'poliedre'], ['cos geometric', 'poliedre'], ['figures amb volum', 'poliedre'], ['figura amb volum', 'poliedre'], ['que tenen volum', 'poliedre'], ['que te volum', 'poliedre'], ['amb volum', 'poliedre'], ['en volum', 'poliedre'], ['figures 3 d', 'poliedre'], ['figura 3 d', 'poliedre'],
            ['2 d', 'poligon'], ['dos d', 'poligon'], ['dues dimensions', 'poligon'], ['2 dimensions', 'poligon'], ['figures planes', 'poligon'], ['figura plana', 'poligon'],
            ['dues cares', 'duescares'], ['2 cares', 'duescares'], ['dos cares', 'duescares'], ['entre cares', 'duescares'], ['es troben les cares', 'duescares'], ['uneixen les cares', 'duescares'], ['ajunten les cares', 'duescares'], ['uneix les cares', 'duescares'],
            ['d un vertex a l altre', 'extrems'], ['d un vertex a un altre', 'extrems'], ['de vertex a vertex', 'extrems'], ['uneix dos vertexs', 'extrems'], ['uneixen dos vertexs', 'extrems'],
            ['per dins', 'interior'], ['a dins $', 'interior'], ['uneix dos vertexs qualsevol', 'interior'], ['uneixen dos vertexs qualsevol', 'interior'], ['uneix dos vertexs qualssevol', 'interior'], ['uneixen dos vertexs qualssevol', 'interior'], ['uneix qualsevol vertex', 'interior'], ['uneix qualssevol dos vertexs', 'interior'],
            ['es una cara', 'escara'], ['son cares', 'escara'], ['son les cares', 'escara'],
        ],
        noms: { cara: 'compta', vertex: 'compta' },
        adjs: { igual: true, diferent: true },
        sols: { interior: 1, rodo: 1, poliedre: 1, poligon: 1, duescares: 1, escara: 1, extrems: 1, segment: 1, perimetre: 1, vora: 1, longitud: 1 },
        temes: { cara: 'cares', vertex: 'poliedre' },
        compara: {},
        ortografia: { '@A': 'aresta', '@B': 'costat', poliedre: 'poliedre', poligon: 'polígon', vertex: 'vèrtex' },
        escriptura: { arista: 'aresta', aristas: 'arestes', arestas: 'arestes', lado: 'costat', lados: 'costats', poliedro: 'poliedre', poligono: 'polígon', cubo: 'cub', cuadrat: 'quadrat', vertice: 'vèrtex', vertices: 'vèrtexs', caras: 'cares', perimetro: 'perímetre', borde: 'vora' },
        conceptes: {
            poliedre: ['poliedre', 1], poligon: ['poligon', 1], duescares: ['cares', 1], escara: ['cares', -1, { B: ['poliedre', 1] }], segment: ['segment', 1], perimetre: ['perimetre', 1], vora: ['poligon', 1], longitud: ['longitud', 1], 'vertex:2': ['extrems', 1], extrems: ['extrems', 1],
            // ni les arestes ni els costats van per dins: les unes són on es troben dues cares i els altres, a la vora
            interior: ['cares', -1, { B: ['perimetre', -1] }], rodo: null,
        },
        anula: { interior: ['segment', 'extrems', 'poliedre', 'poligon', 'vora'], rodo: ['segment', 'extrems', 'poliedre', 'poligon', 'vora', 'duescares', 'longitud'], duescares: ['segment', 'poligon'], escara: ['poliedre', 'poligon'] },
        negaTot: true,
        confusions: [
            {
                ver: 'mig',
                si: function (r, t) {
                    return /arest\S* (s[oó]n|[eé]s) (els?|un|uns|tamb[eé] (un|els?)) costats?/i.test(t) || /costats? de les cares/i.test(t);
                },
                qui: 'A',
                diu: 'És veritat, soc un costat de dues cares alhora. I on em dic «aresta», en un polígon o en un poliedre?',
            },
            { si: function (r, t) { return /(s[oó]n|[eé]s) (el mateix|la mateixa cosa)/i.test(t) && !/\bno\b/i.test(t); }, qui: 'AB', diu: 'No som el mateix. Pensa en un cub i en un quadrat. On hi ha arestes? I on hi ha costats?' },
        ],
    },
});
