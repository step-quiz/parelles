/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/altura-costat.js
 * ROL: La parella «Altura i costat inclinat»: una taula de trets i els textos dels tres modes.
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
    id: 'altura-costat',
    bloc: 'mesura',
    cursos: ['1ESO'],
    A: { nom: 'altura', el: 'l’altura', del: 'de l’altura', El: 'L’altura', to: 'h-taronja', gran: 'altura', mini: 'altura', formes: 'altura altures alcada alcades alsada' },
    B: { nom: 'costat inclinat', el: 'el costat inclinat', del: 'del costat inclinat', El: 'El costat inclinat', to: 'h-blau', gran: 'costatInclinat', mini: 'costatInclinat', formes: 'costat costats lado lados' },
    llibre: { text: 'Llibre de 1r, activitat 7.7', url: 'https://llibre.step-quiz.net/1eso.html#ud7-7' },
    trets: [
        { id: 'vertex', val: ['S', 'S'], diu: 'vaig del vèrtex de dalt a la recta de la base', pista: 'Mira’m els dos extrems.' },
        { id: 'longitud', val: ['S', 'S'], diu: 'em mesuren amb unitats de longitud, com ara cm', pista: 'Pensa què faries amb un regle.' },
        { id: 'perpendicular', val: ['S', 'N'], diu: 'soc perpendicular a la base', nega: 'no soc perpendicular a la base', pregunta: 'Quin angle formo amb la base?', contra: 'I jo?', pista: 'Mira l’angle que formo amb la base.' },
        { id: 'menys', val: ['S', 'N'], revers: 'mes', diu: 'soc el camí més curt fins a la recta de la base', nega: 'no soc el camí més curt fins a la recta de la base', pregunta: 'Quin dels dos és més curt?', contra: 'Tu o jo?', pista: 'Compara’ns amb un regle.' },
        { id: 'mes', val: ['N', 'S'], revers: 'menys', diu: 'sempre mesuro més que l’altre', nega: 'no mesuro més que l’altre', pregunta: 'Quin dels dos és més llarg?', contra: 'Tu o jo?', pista: 'Compara’ns amb un regle.' },
        { id: 'area', val: ['S', 'N'], diu: 'surto a la fórmula de l’àrea', nega: 'no surto a la fórmula de l’àrea', pregunta: 'Surto a la fórmula de l’àrea?', contra: 'I jo?', pista: 'Recorda com es calcula l’àrea d’un triangle.' },
        { id: 'perimetre', val: ['V', 'S'], diu: 'compto per al perímetre', nega: 'puc no comptar per al perímetre', pregunta: 'Compto per al perímetre?', contra: 'I jo?', pista: 'Pensa quins segments formen la vora del triangle.', matis: 'Però en un triangle rectangle, puc coincidir amb un dels costats.' },
        { id: 'fora', val: ['S', 'N'], possible: true, diu: 'puc quedar fora del triangle', nega: 'no puc quedar fora del triangle', pregunta: 'Puc quedar fora del triangle?', contra: 'I jo?', pista: 'Pensa en un triangle amb un angle obtús.' },
    ],
    mira: {
        lema: 'L’altura sempre és menor o igual que els dos costats que surten del mateix vèrtex. Per què?',
        cartes: [
            { text: 'És perpendicular a la base. Per això és el camí més curt des del vèrtex fins a la recta de la base. En aquest triangle, l’altura fa 4 cm.', trets: ['perpendicular', 'menys'] },
            { text: 'No és perpendicular a la base. Per això és més llarg que l’altura. En aquest triangle, el costat inclinat fa 5 cm.', trets: ['perpendicular', 'mes'] },
        ],
        comuns: [
            { text: 'Van des del vèrtex de dalt fins a la recta de la base.', tret: 'vertex' },
            { text: 'Els mesurem amb unitats de longitud, com ara centímetres.', tret: 'longitud' },
        ],
        repte: {
            dibuix: 'vertex',
            titol: 'Mou el vèrtex de dalt i observa què ocorre amb l’altura i amb el costat.',
            text: 'Mou el control fins que l’altura i el costat mesurin el mateix.',
            control: 'Costat',
            min: -3,
            max: 6,
            pas: 1,
            inici: 3,
            bo: [0],
            diu: 'L’altura sempre fa 4 cm. En canvi, el costat ara fa {c}. Per tant, l’altura és menor que el costat.',
            fet: 'Ara tots dos fan 4 cm, perquè el costat també és perpendicular a la base. Només en aquest cas l’altura i el costat són iguals.',
        },
        solapes: [
            {
                p: 'L’altura pot ser més llarga que la base?',
                r: 'Sí. La base no surt del mateix vèrtex que l’altura, i pot ser més curta. Fixa’t en aquest triangle: la base fa 10 cm, l’altura fa 12 cm i els altres dos costats fan 13 cm.',
                dibuix: 'alturaLlarga',
            },
            {
                p: 'L’altura d’un triangle pot quedar fora del triangle?',
                r: 'Sí, si el triangle té un angle obtús a la base. Llavors hem d’allargar la base per poder dibuixar l’altura.',
                dibuix: 'alturaFora',
            },
            {
                p: 'Quantes altures té un triangle? Una, dues o tres?',
                r: 'Un triangle sempre té tres altures, perquè podem agafar com a base qualsevol dels tres costats. Una curiositat: les tres altures sempre es tallen en un mateix punt.',
                dibuix: 'tresAltures',
            },
        ],
        relacio: {
            dibuix: 'perimetreArea',
            punts: [
                {
                    frase: 'Els costats serveixen per calcular el perímetre.',
                    detall: 'El perímetre és la suma dels tres costats. En aquest triangle, el perímetre fa 5 + 5 + 6 = 16 cm.',
                },
                {
                    frase: 'En canvi, per calcular l’àrea fem servir l’altura.',
                    detall: 'Multipliquem la base per l’altura i dividim entre 2. En aquest triangle, l’àrea fa (6 · 4) : 2 = 12 cm². Si hi posem un costat inclinat en lloc de l’altura, surt un resultat massa gran.',
                },
            ],
        },
    },
    endevina: {
        endevinalles: [
            { diu: 'Soc el camí més curt des del vèrtex de dalt fins a la recta de la base.', tret: 'menys', per: 'Soc perpendicular a la base, i per això no hi ha cap camí més curt. El costat mesura el mateix que jo només si també és perpendicular a la base.' },
            { diu: 'Per calcular el perímetre d’un triangle, sempre m’has de sumar.', tret: 'perimetre', per: 'El perímetre és la suma dels tres costats. L’altura només compta per al perímetre quan coincideix amb un dels costats, i això passa en els triangles rectangles.' },
            { diu: 'Surto del vèrtex de dalt i arribo a la recta de la base.', tret: 'vertex', per: 'Tots dos comencem al mateix vèrtex. L’altura arriba a la recta de la base formant un angle recte. En canvi, el costat inclinat arriba a un extrem de la base.' },
            {
                diu: 'Surto del vèrtex de dalt i sempre arribo al punt mig de la base.',
                altre: { nom: 'una mitjana', gran: 'mitjana', to: 'h-lila' },
                val: ['V', 'N'], // l'altura, només si els altres dos costats són iguals
                per: 'Divideixo la base en dues parts iguals. Només coincideixo amb l’altura si els altres dos costats del triangle són iguals.',
            },
            { diu: 'L’altura d’un triangle és un dels seus costats.', smm: true, ok: 1, per: 'Només ho serà si el triangle és rectangle i agafem com a base un dels catets. Llavors l’altura és l’altre catet.', dibuix: 'alturaCatet' },
        ],
        final: {
            p: 'Fem un rectangle amb quatre barres, dues de 6 cm i dues de 4 cm. Si l’inclinem, els costats no canvien i el perímetre tampoc. I l’àrea?',
            r: 'L’àrea es fa més petita, perquè l’altura disminueix. Al principi, l’àrea és de 6 · 4 = 24 cm². Quan l’altura fa 2 cm, l’àrea és de 6 · 2 = 12 cm².',
            dibuix: 'barres',
        },
    },
    explica: {
        model: 'L’altura sempre és menor o igual que el costat, perquè és perpendicular a la base. Els costats serveixen per calcular el perímetre. En canvi, per calcular l’àrea fem servir l’altura.',
        vague: 'Amb això encara no ens distingeixes. Fixa’t en quin dels dos és més curt, o pensa què podem calcular amb cada un.',
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            perpendicular: 'perpendicular perpendiculars recte 90 dret dreta',
            vertical: 'vertical verticals',
            inclinat: 'inclinat inclinada inclinats inclinades inclinado tort torta tombat tombada obliqu obliqua oblicu diagonal',
            llarg: 'llarg llarga llargs llargues major majors',
            curt: 'curt curta curts curtes menor menors',
            area: 'area arees superficie',
            perimetre: 'perimetre perimetro contorn vora',
            base: 'base bases',
            vertex: 'vertex vertexs vertice',
            fora: 'fora',
            parallel: 'parallel parallela parallels paralel paralela paralelo',
            longitud: 'cm centimetres longitud regle',
        },
        expressions: [
            ['costat inclinat', '@B'], ['costats inclinats', '@B'], ['costat torcat', '@B'], ['lado inclinado', '@B'],
            ['angle recte', 'perpendicular'], ['90 graus', 'perpendicular'], ['en angle recte', 'perpendicular'], ['linia recta', 'liniarecta'], ['cau recta', 'perpendicular'], ['cau recte', 'perpendicular'], ['va recta', 'perpendicular'], ['va recte', 'perpendicular'], ['baixa recta', 'perpendicular'], ['baixa recte', 'perpendicular'], ['cap avall', 'perpendicular'], ['recta cap avall', 'perpendicular'], ['recta cap a baix', 'perpendicular'],
            ['de biaix', 'inclinat'], ['en diagonal', 'inclinat'], ['forma part', 'perimetre'], ['part del triangle', 'perimetre'], ['un dels tres costats', 'perimetre'], ['un dels costats', 'perimetre'], ['un costat del triangle', 'perimetre'],
            ['menor o igual', 'curt'], ['menors o iguals', 'curt'], ['igual o menor', 'curt'], ['mes petita o igual', 'curt'], ['mes petit o igual', 'curt'], ['mes curta o igual', 'curt'], ['mes curt o igual', 'curt'], ['cami mes curt', 'curt'],
            ['major o igual', 'llarg'], ['majors o iguals', 'llarg'], ['igual o major', 'llarg'], ['mes gran o igual', 'llarg'], ['mes llarg o igual', 'llarg'], ['mes llarga o igual', 'llarg'],
            ['mesura mes', 'llarg'], ['mesura menys', 'curt'], ['fa mes', 'llarg'], ['fa menys', 'curt'], ['mes gran', 'llarg'], ['mes petita', 'curt'], ['mes petit', 'curt'],
        ],
        noms: { base: true },
        adjs: { igual: true, diferent: true },
        sols: { perpendicular: 1, liniarecta: 1, parallel: 1, inclinat: 1, llarg: 1, curt: 1, area: 1, perimetre: 1, fora: 1, longitud: 1, vertex: 1 },
        temes: { base: 'perpendicular' },
        compara: {},
        ortografia: { '@A': 'altura', '@B': 'costat', perpendicular: 'perpendicular' },
        escriptura: { alsada: 'altura', lado: 'costat', lados: 'costats', inclinado: 'inclinat', perimetro: 'perímetre', vertice: 'vèrtex' },
        conceptes: {
            perpendicular: ['perpendicular', 1], liniarecta: ['perpendicular', 1, { B: null }], parallel: ['perpendicular', -1, { B: null }], inclinat: ['perpendicular', -1], llarg: ['mes', 1], curt: ['menys', 1], area: ['area', 1], perimetre: ['perimetre', 1], fora: ['fora', 1], longitud: ['longitud', 1], vertex: ['vertex', 1],
        },
        confusions: [
            {
                ver: 'mig',
                si: function (r) { return r.mots.some(function (m) { return m.l === 'vertical'; }) && !r.af.some(function (e) { return e.c === 'perpendicular'; }); },
                qui: 'A',
                diu: 'Soc vertical si la base és horitzontal. Però si gires el triangle, ja no ho soc. Quin angle formo sempre amb la base?',
            },
            {
                ver: 'mig',
                si: function (r, t) { return /(m[eé]s|menys|iguals?|menors?|majors?)\b[^.]*\bque la base\b/i.test(t); },
                qui: 'AB',
                diu: 'La base pot ser més curta o més llarga que l’altura, perquè no surt del mateix vèrtex. I nosaltres? Quin dels dos és més curt?',
            },
            {
                ver: 'mig',
                si: function (r, t) { return /(^|\s)(s[oó]n|[eé]s|ser|mesur\w+|fa|fan|fer) (exactament )?(el mateix|iguals?(?! o )|la mateixa (cosa|longitud|mida))/i.test(t) && /\b(pot|poden|vegades|nom[eé]s|no sempre|quan|si|cop)\b/i.test(t); },
                qui: 'AB',
                diu: 'És veritat, mesurem el mateix quan el costat és perpendicular a la base. I si el costat està inclinat, quin dels dos és més curt?',
            },
            { si: function (r, t) { return /(^|\s)(s[oó]n|[eé]s|ser|mesur\w+|fa|fan|fer) (exactament )?(el mateix|iguals?(?! o )|la mateixa (cosa|longitud|mida))/i.test(t) && !/\bno\b/i.test(t); }, qui: 'AB', diu: 'No sempre. Només mesurem el mateix quan el costat és perpendicular a la base. I si el costat està inclinat, quin dels dos és més curt?' },
        ],
    },
});
