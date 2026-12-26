/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/prisma-piramide.js
 * ROL: La parella «Prisma i piràmide»: una taula de trets i els textos dels tres modes.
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
    id: 'prisma-piramide',
    bloc: 'espai',
    cursos: ['2ESO'],
    A: { nom: 'prisma', el: 'el prisma', del: 'del prisma', El: 'El prisma', to: 'h-indi', gran: 'prisma', mini: 'prisma', formes: 'prisma prismes prismas' },
    B: { nom: 'piràmide', el: 'la piràmide', del: 'de la piràmide', El: 'La piràmide', to: 'h-vermell', gran: 'piramide', mini: 'piramide', formes: 'piramide piramides piramida' },
    llibre: { text: 'Llibre de 2n, activitat 5.7', url: 'https://llibre.step-quiz.net/2eso.html#ud5-7' },
    trets: [
        { id: 'poliedre', val: ['S', 'S'], diu: 'soc un poliedre', nosaltres: 'som poliedres', pista: 'Mira si tinc alguna superfície corba.' },
        { id: 'poligon', val: ['S', 'S'], diu: 'tinc un polígon a la base', pista: 'Mira’m des de sota.' },
        { id: 'vertexs', val: ['S', 'S'], dins: ['apex'], diu: 'tinc vèrtexs', pista: 'Busca’m les puntes.' },
        { id: 'base', val: ['S', 'S'], dins: ['una', 'dues', 'poligon'], diu: 'tinc base', pista: 'Mira’m des de sota.' },
        { id: 'dues', val: ['S', 'N'], revers: 'una', diu: 'tinc dues bases iguals', nega: 'no tinc dues bases', nom: 'les bases', pregunta: 'Quantes bases tinc?', pista: 'Compta’m les bases.' },
        { id: 'una', val: ['N', 'S'], revers: 'dues', diu: 'tinc una sola base', nega: 'no tinc una sola base', nom: 'les bases', pregunta: 'Quantes bases tinc?', pista: 'Compta’m les bases.' },
        { id: 'apex', val: ['N', 'S'], diu: 'acabo en un vèrtex on es troben les cares laterals', nega: 'no acabo en cap vèrtex', pregunta: 'Com acabo per dalt?', contra: 'I jo?', pista: 'Mira’m la part de dalt.' },
        { id: 'triangles', val: ['N', 'S'], revers: 'quatre', diu: 'tinc les cares laterals triangulars', nega: 'no tinc les cares laterals triangulars', nom: 'les cares laterals', pregunta: 'Quina forma tenen les meves cares laterals?', contra: 'I les meves?', pista: 'Mira’m les cares laterals.' },
        { id: 'quatre', val: ['S', 'N'], revers: 'triangles', diu: 'tinc les cares laterals de quatre costats', nega: 'no tinc les cares laterals de quatre costats', nom: 'les cares laterals', pregunta: 'Quina forma tenen les meves cares laterals?', contra: 'I les meves?', pista: 'Mira’m les cares laterals.' },
        { id: 'uniforme', val: ['S', 'N'], diu: 'soc igual d’ample de dalt a baix', nosaltres: 'som iguals d’amples de dalt a baix', nega: 'no soc igual d’ample de dalt a baix', pregunta: 'Soc igual d’ample de dalt a baix?', contra: 'I jo?', pista: 'Imagina’t que em talles en paral·lel a la base.' },
        { id: 'terc', val: ['S', 'S'], feble: 'És veritat, si tenim la mateixa base i la mateixa altura. I de forma, en què som diferents?', diu: 'tinc una tercera part del volum del prisma', pista: 'Recorda el cub partit en tres piràmides.' },
    ],
    mira: {
        lema: 'Tots dos són poliedres. Com podem distingir un prisma d’una piràmide?',
        cartes: [
            { text: 'Té dues bases iguals i paral·leles. Les cares laterals són rectangles o altres paral·lelograms.', trets: ['dues', 'quatre'] },
            { text: 'Té una sola base. Les cares laterals són triangles que es troben en un vèrtex.', trets: ['una', 'triangles', 'apex'] },
        ],
        comuns: [
            { text: 'Totes les seves cares són planes.', tret: 'poliedre' },
            { text: 'El nom depèn del polígon de la base. Per exemple, si la base és un pentàgon, tenim un prisma pentagonal o una piràmide pentagonal.', tret: 'poligon' },
        ],
        repte: {
            dibuix: 'sostre',
            titol: 'Fes més petita la base de dalt i observa què ocorre amb les cares laterals.',
            text: 'Mou el control fins que la base de dalt es redueixi a un punt.',
            control: 'Dalt',
            min: 0,
            max: 100,
            pas: 10,
            inici: 100,
            bo: [0],
            trams: [{ fins: 90, diu: 'La base de dalt és més petita que la base de baix, i les cares laterals són trapezis. Per tant, no és ni un prisma ni una piràmide.' }],
            diu: 'Les dues bases són iguals i les cares laterals són rectangles. Per tant, és un prisma.',
            fet: 'Ara les cares laterals són triangles que es troben en un vèrtex, i només queda una base. Per tant, és una piràmide.',
        },
        solapes: [
            {
                p: 'Un cub és un prisma?',
                r: 'Sí, perquè té dues bases iguals i paral·leles, i les cares laterals són quadrats, que també són rectangles. Una curiositat: podem agafar com a bases qualsevol parella de cares oposades.',
                dibuix: 'cubPrisma',
            },
            {
                p: 'Volem partir un cub en piràmides iguals, amb la mateixa base i la mateixa altura que el cub. Quantes piràmides surten? Dues, tres o quatre?',
                r: 'Surten exactament tres piràmides. Per tant, el volum de cada piràmide és exactament una tercera part del volum del cub.',
                dibuix: 'tresPiramides',
            },
        ],
        relacio: { dibuix: 'grupsPoliedres', punts: [{ frase: 'Un prisma no és mai una piràmide. El prisma té dues bases iguals i en canvi la piràmide té una sola base i acaba en un vèrtex.' }] },
    },
    endevina: {
        endevinalles: [
            { diu: 'Totes les meves cares laterals són triangles.', tret: 'triangles', per: 'Cada cara lateral uneix un costat de la base amb el vèrtex, i per això és un triangle. En canvi, les cares laterals d’un prisma tenen quatre costats.' },
            { diu: 'Si em talles en paral·lel a la base, sempre surt un polígon igual que la base.', tret: 'uniforme', per: 'Soc igual d’ample de dalt a baix. En canvi, si talles una piràmide en paral·lel a la base, surt un polígon amb la mateixa forma que la base, però més petit.' },
            { diu: 'Totes les meves cares són polígons.', tret: 'poliedre', per: 'Tots dos som poliedres, i per això totes les nostres cares són planes i tenen els costats rectes.' },
            {
                diu: 'Acabo en un vèrtex, però la meva base és un cercle.',
                altre: { nom: 'un con', gran: 'con', to: 'h-rosa' },
                per: 'Tinc una superfície corba i, per tant, no soc un poliedre. En canvi, la base d’un prisma o d’una piràmide sempre és un polígon.',
            },
            { diu: 'El nombre d’arestes d’una piràmide és parell.', smm: true, ok: 0, per: 'Una piràmide té tantes arestes laterals com costats té la base. Per tant, el total sempre és el doble del nombre de costats de la base. Per exemple, una piràmide pentagonal té 10 arestes.', dibuix: 'tresBases' },
        ],
        final: {
            p: 'Volem construir un poliedre amb tan poques cares com puguem. Serà un prisma o una piràmide?',
            r: 'Serà una piràmide. La piràmide de base triangular té quatre cares. En canvi, un prisma sempre té cinc cares o més. Amb només tres cares planes no podem tancar cap poliedre, perquè sempre queda un forat.',
            dibuix: 'poquesCares',
        },
    },
    explica: {
        model: 'Tots dos són poliedres. El prisma té dues bases iguals i paral·leles; en canvi, la piràmide té una sola base i les cares laterals són triangles que es troben en un vèrtex.',
        vague: 'Amb això encara no ens distingeixes. Fixa’t en les bases o en la forma de les cares laterals.',
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            base: 'base bases tapa tapes tapas',
            cara: 'cara cares caras',
            vertex: 'vertex vertexs vertice vertices',
            punta: 'punta puntes pic pico punxa punxegut punxeguda apex cuspide',
            triangle: 'triangle triangles triangulo triangulos',
            rectangle: 'rectangle rectangles rectangulars rectangular rectangulo rectangulos paralelogram paralelograms parallelogram parallelograms',
            quadrat: 'quadrat quadrats quadrada quadrades cuadrat',
            poliedre: 'poliedre poliedres poliedro planes plana',
            poligon: 'poligon poligons',
            estret: 'estret estreta estrecho prim prima',
            volum: 'volum volumen',
            terc: 'terc',
            triple: 'triple',
            corba: 'corba corbes corbada corbades corbat curva curvas',
            tipus: 'triangular triangulars quadrangular pentagonal pentagon hexagonal hexagon',
        },
        expressions: [
            ['cares triangulars', 'triangle'], ['cares laterals triangulars', 'triangle'], ['les te triangulars', 'triangle'], ['les tenen triangulars', 'triangle'], ['son triangulars', 'triangle'], ['triangulars $', 'triangle'], ['cares amb forma de triangle', 'triangle'], ['forma de triangle', 'triangle'],
            ['de quatre costats', 'rectangle'], ['de 4 costats', 'rectangle'], ['quatre costats', 'rectangle'], ['4 costats', 'rectangle'],
            ['base es un poligon', 'polbase'], ['base es un triangle', 'polbase'], ['base es un quadrat', 'polbase'], ['bases son poligons', 'polbase'], ['poligon a la base', 'polbase'], ['base poligonal', 'polbase'], ['base triangular', 'polbase'], ['base quadrada', 'polbase'],
            ['en un punt', 'punta'], ['en punt', 'punta'], ['en un vertex', 'punta'], ['en el vertex', 'punta'], ['un sol vertex a dalt', 'punta'], ['un vertex a dalt', 'punta'], ['per dalt acaba en', 'punta'],
            ['igual de dalt a baix', 'uniforme'], ['de dalt a baix', 'uniforme'], ['igual d ample', 'uniforme'], ['igual a dalt que a baix', 'uniforme'], ['mateix gruix', 'uniforme'],
            ['es va fent petita', 'estret'], ['es va fent mes petita', 'estret'], ['es fa petita', 'estret'], ['es fa mes petita', 'estret'], ['es va fent petit', 'estret'], ['es fa mes petit', 'estret'], ['es va tancant', 'estret'], ['s estreny', 'estret'], ['s aprima', 'estret'], ['tercera part', 'terc'], ['tres vegades', 'terc'], ['3 vegades', 'terc'], ['tres piramides', 'terc'], ['3 piramides', 'terc'],
            ['a dalt i a baix', 'dosbases'], ['a dalt i una a baix', 'dosbases'], ['a dalt i una altra a baix', 'dosbases'], ['una base a l altra', 'dosbases'], ['per dalt i per baix', 'dosbases'], ['nomes a baix', 'unabase'], ['una altra base', 'dosbases'], ['una base a cada punta', 'dosbases'], ['una base a cada costat', 'dosbases'], ['una base a cada banda', 'dosbases'], ['una base a cada extrem', 'dosbases'], ['una tapa a cada costat', 'dosbases'], ['una tapa a cada banda', 'dosbases'],
        ],
        noms: { base: 'compta', vertex: 'compta', cara: 'compta' },
        adjs: { igual: true, diferent: true },
        sols: { base: 1, vertex: 1, punta: 1, triangle: 1, rectangle: 1, quadrat: 1, poliedre: 1, polbase: 1, estret: 1, uniforme: 1, terc: 1, triple: 1, corba: 1, dosbases: 1, unabase: 1 },
        temes: { base: 'dues', cara: 'triangles', vertex: 'apex' },
        compara: { base: 'dues', cara: 'triangles' },
        ortografia: { '@A': 'prisma', '@B': 'piràmide', base: 'base', vertex: 'vèrtex', triangle: 'triangle' },
        escriptura: { prismas: 'prismes', piramida: 'piràmide', vertice: 'vèrtex', vertices: 'vèrtexs', pico: 'vèrtex', triangulo: 'triangle', triangulos: 'triangles', rectangulo: 'rectangle', rectangulos: 'rectangles', cuadrat: 'quadrat', tapas: 'bases', caras: 'cares', poliedro: 'poliedre' },
        conceptes: {
            base: ['base', 1], 'base:1': ['una', 1], 'base:2': ['dues', 1], dosbases: ['dues', 1], unabase: ['una', 1], polbase: ['poligon', 1],
            vertex: ['vertexs', 1], 'vertex:1': ['apex', 1], punta: ['apex', 1], triangle: ['triangles', 1], rectangle: ['quatre', 1], quadrat: ['quatre', 1],
            poliedre: ['poliedre', 1], corba: ['poliedre', -1], estret: ['uniforme', -1], uniforme: ['uniforme', 1], terc: ['terc', 1], triple: ['terc', 1, { B: ['terc', -1] }],
        },
        anula: { dosbases: ['base:1', 'base'], unabase: ['base'], polbase: ['base'] },
        confusions: [
            {
                si: function (r, t) { return /pir[aà]mide.{0,12}(rodon|circular|cercle)|prisma.{0,12}(rodon|circular|cercle)|base (rodona|circular)/i.test(t); },
                qui: 'AB',
                diu: 'La nostra base no és mai un cercle, sempre és un polígon. Quantes bases tenim cada un?',
            },
        ],
        millor: [{ si: ['punta', 'puntes', 'pic', 'punxa', 'punxegut', 'punxeguda'], qui: 'B', diu: 'De la meva punta se’n diu vèrtex.' }],
    },
});
