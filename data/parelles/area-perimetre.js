/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/area-perimetre.js
 * ROL: La parella «Àrea i perímetre»: una taula de trets i els textos dels tres modes.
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
    id: 'area-perimetre',
    bloc: 'mesura',
    cursos: ['1ESO'],
    A: { nom: 'àrea', el: 'l’àrea', del: 'de l’àrea', El: 'L’àrea', to: 'h-verd', gran: 'area', mini: 'area', formes: 'area arees areas' },
    B: { nom: 'perímetre', el: 'el perímetre', del: 'del perímetre', El: 'El perímetre', to: 'h-taronja', gran: 'perimetre', mini: 'perimetre', formes: 'perimetre perimetres perimetro perimetros perimetra' },
    llibre: { text: 'Llibre de 1r, activitat 7.5', url: 'https://llibre.step-quiz.net/1eso.html#ud7-5' },
    trets: [
        { id: 'mesures', val: ['S', 'S'], nomesSi: true, dins: ['dins', 'vora', 'cm2', 'cm', 'comptar'], diu: 'soc una magnitud de les figures planes', nosaltres: 'som magnituds de les figures planes', pista: 'Pensa en la gespa i en la tanca del camp.' },
        { id: 'dins', val: ['S', 'N'], revers: 'vora', diu: 'mesuro la superfície de la figura', nega: 'no mesuro la superfície de la figura', pregunta: 'Què mesuro?', pista: 'Pensa en la gespa i en la tanca del camp.' },
        { id: 'vora', val: ['N', 'S'], revers: 'dins', diu: 'mesuro la longitud de la vora', nega: 'no mesuro la longitud de la vora', pregunta: 'Què mesuro?', pista: 'Pensa en la gespa i en la tanca del camp.' },
        { id: 'cm2', val: ['S', 'N'], revers: 'cm', diu: 'tinc unitats quadrades, com ara cm²', nega: 'no tinc unitats quadrades', pregunta: 'Quines unitats tinc?', pista: 'Pensa si compto quadrats o segueixo una línia.' },
        { id: 'cm', val: ['N', 'S'], revers: 'cm2', diu: 'tinc unitats de longitud, com ara cm', nega: 'no tinc unitats de longitud', pregunta: 'Quines unitats tinc?', pista: 'Pensa si compto quadrats o segueixo una línia.' },
        { id: 'creix', val: ['S', 'S'], diu: 'creixo quan s’amplia la figura', pista: 'Imagina’t que amplies la figura.' },
        { id: 'cm3', val: ['N', 'N'], revers: ['cm2', 'cm'], diu: 'tinc unitats de volum', nega: 'no tinc unitats de volum', pista: 'Pensa si compto quadrats o segueixo una línia.' },
        { id: 'comptar', val: ['S', 'N'], revers: 'vora', diu: 'compto quadrats iguals', nega: 'no compto quadrats iguals', pregunta: 'Què has de comptar per trobar-me?', contra: 'I a mi?', pista: 'Pensa en la gespa i en la tanca del camp.' },
        { id: 'multiplicar', val: ['S', 'S'], feble: 'Així ens calculen en algunes figures. Però què mesurem cada un?', diu: 'em calculen multiplicant', pista: 'Pensa en un rectangle.' },
        { id: 'sumar', val: ['S', 'S'], feble: 'Així ens calculen en algunes figures. Però què mesurem cada un?', diu: 'em calculen sumant', pista: 'Pensa en un rectangle.' },
    ],
    mira: {
        lema: 'Tenim un camp de 4 m × 3 m. Quants metres quadrats de gespa hi ha? Quants metres de tanca fan falta per donar una volta sencera?',
        cartes: [
            { text: 'Mesura tota la superfície de la figura. Aquest camp té 12 m² de gespa.', trets: ['dins', 'cm2'] },
            { text: 'Mesura la longitud de tota la vora. Aquest camp necessita 14 m de tanca.', trets: ['vora', 'cm'] },
        ],
        comuns: [
            { text: 'Són magnituds que usem quan mesurem figures planes.', tret: 'mesures' },
            { text: 'Sempre s’han d’escriure amb la unitat corresponent. Per exemple, 12 m² correspon a una àrea. En canvi, 12 m és una longitud.', tret: 'mesures' },
        ],
        repte: {
            dibuix: 'camp',
            titol: 'Canvia la forma del camp i observa què ocorre amb la tanca.',
            text: 'Tots aquests camps tenen 12 m² de gespa. Mou el control fins a trobar la forma que necessita menys metres de tanca.',
            control: 'Forma',
            min: 0,
            max: 4,
            pas: 1,
            inici: 0,
            bo: [2, 3],
            diu: 'Aquest camp necessita {P} m de tanca. Hi ha un altre camp, amb la mateixa àrea, que necessita menys tanca.',
            fet: 'Aquest camp només necessita 14 m de tanca. En canvi, aquest altre camp necessita 26 m de tanca, tot i que té la mateixa àrea.',
        },
        solapes: [
            {
                p: 'Què és més gran, l’àrea o el perímetre?',
                r: 'No es poden comparar, perquè són magnituds diferents. L’àrea es mesura, per exemple, en metres quadrats. En canvi, el perímetre es mesura en metres. És com preguntar si 3 litres són més que 5 minuts.',
            },
            {
                p: 'Tenim una corda de 12 m. Quina forma envolta més superfície? Un triangle, un quadrat o un cercle?',
                r: 'El cercle. De totes les figures planes que tenen el mateix perímetre, el cercle sempre és la que té més àrea.',
                dibuix: 'corda',
            },
        ],
        relacio: {
            dibuix: 'mateixa',
            punts: [
                {
                    frase: 'L’àrea mesura una superfície.',
                    detall: 'Podem dir que una superfície és «gran, enorme, petita, llisa, rugosa…», però si volem posar-hi nombres i unitats, llavors hem de parlar de l’àrea: «Aquesta taula té una àrea d’1,25 m²».',
                },
                {
                    frase: 'En canvi, el perímetre mesura una longitud.',
                    detall: 'Fixa’t en això: dues figures amb la mateixa àrea poden tenir perímetres diferents. Per exemple, pensa en dos rectangles que facin 3 cm × 4 cm, o bé 6 cm × 2 cm.',
                },
            ],
        },
    },
    endevina: {
        endevinalles: [
            { diu: 'Si fas una volta sencera per la vora d’un camp, dic quants metres has caminat.', tret: 'vora', per: 'Els metres que has caminat són exactament la longitud de tota la vora, i això és el que mesuro jo.' },
            { diu: 'Si amplies una figura sense canviar la seva forma, jo també em faig més gran.', tret: 'creix', per: 'Una curiositat: no creixem igual. Si la figura fa el doble de llargada i el doble d’amplada, el perímetre es multiplica per 2, però l’àrea es multiplica per 4.' },
            { diu: 'Dic quanta paret has de pintar.', tret: 'dins', per: 'La pintura cobreix tota la superfície de la paret, i això és el que mesuro jo.' },
            {
                diu: 'Les meves unitats són els litres.',
                altre: { nom: 'la capacitat', gran: 'ampolla', to: 'h-mar' },
                per: 'Dic quants litres caben en un recipient. Una figura plana no té capacitat.',
            },
            { diu: 'Si una figura té més àrea que una altra, també té més perímetre.', smm: true, ok: 1, per: 'Una figura amb més àrea no té per què tenir més perímetre. Per exemple, un camp de 4 m × 4 m té més àrea que un camp de 12 m × 1 m, però té menys perímetre.', dibuix: 'dosCamps' },
        ],
        final: {
            p: 'Un quadrat de 4 m de costat té 16 m² d’àrea i 16 m de perímetre. L’àrea i el perímetre són iguals?',
            r: 'No, només coincideix el nombre. 16 m² correspon a l’àrea de 16 quadrats d’1 m de costat. En canvi, 16 m és una longitud. Una curiositat: si mesures en metres, és l’únic quadrat on coincideixen els dos nombres.',
            dibuix: 'setze',
        },
    },
    explica: {
        model: 'L’àrea mesura la superfície de la figura, en unitats quadrades com ara cm² o m². El perímetre mesura la longitud de la vora, en unitats de longitud com ara cm o m.',
        vague: 'Amb això encara no ens distingeixes. Pensa què mesurem cada un, o quines unitats tenim.',
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            dins: 'dins dintre dentro interior',
            superficie: 'superficie superficies',
            espai: 'espai espacio ocupa ocupen',
            quadret: 'quadret quadrets quadrat quadrats quadradet quadradets cuadrados cuadrats cuadrat',
            omple: 'omple omplir ompla pinta pintes pintar pintura gespa cobreix cobrir rajola rajoles',
            vora: 'vora vores contorn contorno voltant voltan borde bordes fora exterior envolta envolten envoltar rodeja volta valla perfil marc resseguir ressegueixes resseguixes',
            linia: 'linia linies linea ratlla',
            dimensio: 'dimensio dimensions',
            longitud: 'longitud longitut llargada',
            suma: 'suma sumar sumes sumant sumem sumo sumas',
            costat: 'costat costats lado lados',
            producte: 'multiplicar multipliques multiplicant multiplica multiplicacio multiplicar',
            u1: 'cm m km mm dm metre metres centimetre centimetres metros centimetros',
            u2: 'cm2 m2 km2 mm2 dm2',
            u3: 'cm3 m3 dm3 litre litres',
            volum: 'volum volumen',
            mesura: 'mesura mesures mesurar medida medidas',
        },
        expressions: [
            ['multiplicant els costats', 'producte'], ['multipliques els costats', 'producte'], ['multiplicar els costats', 'producte'], ['multiplicant costats', 'producte'], ['es multipliquen els costats', 'producte'],
            ['base per altura', 'producte'], ['base x altura', 'producte'], ['costat per costat', 'producte'], ['costat x costat', 'producte'], ['llarg per ample', 'producte'], ['base per alcada', 'producte'],
            ['centimetres quadrats', 'u2'], ['metres quadrats', 'u2'], ['cm quadrats', 'u2'], ['m quadrats', 'u2'], ['al quadrat', 'u2'], ['unitats quadrades', 'u2'], ['metros cuadrados', 'u2'], ['centimetros cuadrados', 'u2'],
            ['cm cubics', 'u3'], ['m cubics', 'u3'], ['centimetres cubics', 'u3'], ['metres cubics', 'u3'], ['una tanca', 'vora'], ['la tanca', 'vora'], ['part de fora', 'vora'], ['linia de fora', 'vora'],
            ['costats de quadradet', 'vora'], ['costats de quadret', 'vora'], ['costats dels quadrets', 'vora'], ['costats dels quadradets', 'vora'],
            ['costat al quadrat', 'producte'], ['d un quadrat', 'figura'], ['del quadrat', 'figura'], ['un quadrat', 'figura'], ['4 per costat', 'suma'], ['quatre per costat', 'suma'],
        ],
        noms: { costat: true, dimensio: 'compta' },
        adjs: { igual: true, diferent: true },
        sols: { dins: 1, superficie: 1, espai: 1, quadret: 1, omple: 1, vora: 1, linia: 1, longitud: 1, suma: 1, costat: 1, producte: 1, u1: 1, u2: 1, u3: 1, mesura: 1 },
        temes: { costat: 'vora' },
        tapa: { dins: ['vora', 'linia', 'costat', 'longitud', 'quadret'], superficie: ['quadret'], quadret: ['u1'] },
        ortografia: { '@A': 'àrea', '@B': 'perímetre', vora: 'vora', superficie: 'superfície' },
        escriptura: { perimetro: 'perímetre', perimetros: 'perímetres', perimetra: 'perímetre', borde: 'vora', bordes: 'vores', contorno: 'contorn', voltan: 'voltant', dentro: 'dins', espacio: 'espai', lado: 'costat', lados: 'costats', linea: 'línia', longitut: 'longitud' },
        conceptes: {
            dins: ['dins', 1], superficie: ['dins', 1], espai: ['dins', 1], quadret: ['comptar', 1], omple: ['dins', 1], vora: ['vora', 1], linia: ['vora', 1], longitud: ['vora', 1], costat: ['vora', 1],
            suma: ['sumar', 1], producte: ['multiplicar', 1], u1: ['cm', 1], u2: ['cm2', 1], u3: ['cm3', 1], mesura: ['mesures', 1],
            'dimensio:1': ['vora', 1], 'dimensio:2': ['dins', 1], 'dimensio:3': ['cm3', 1],
        },
        confusions: [
            { si: function (r, t) { return /m[eé]s (gran|petit)/i.test(t) && r.mots.some(function (m) { return m.l === '@A'; }) && r.mots.some(function (m) { return m.l === '@B'; }); }, qui: 'AB', diu: 'No ens pots comparar, perquè som magnituds diferents i tenim unitats diferents. Què mesurem cada un?' },
            { si: function (r) { return r.mots.some(function (m) { return m.l === 'volum'; }); }, qui: 'AB', diu: 'El volum és una magnitud dels cossos geomètrics. Nosaltres som magnituds de les figures planes. Què mesurem cada un?' },
            { si: function (r, t) { return /(s[oó]n|[eé]s) (el mateix|iguals|igual|la mateixa cosa)/i.test(t) && !/\bno\b/i.test(t); }, qui: 'AB', diu: 'No som el mateix. Agafa un full i ressegueix la vora amb el dit. Quin dels dos mesura el que has resseguit?' },
            { si: function (r, t) { return /\bdobl/i.test(t) && r.mots.some(function (m) { return m.l === '@A'; }); }, qui: 'A', diu: 'Si els costats d’un quadrat fan el doble de llargada, jo em multiplico per 4. I què mesuro?' },
            { ver: 'mig', si: function (r, t) { return /mateixa? [aà]rea.*(per[ií]metres?.{0,14}diferents?|diferents? per[ií]metres?)|mateix per[ií]metre.*([aà]re(a|es).{0,14}diferents?|diferents? [aà]re(a|es))/i.test(t); }, qui: 'AB', diu: 'És veritat, i és important. Però què mesurem cada un?' },
        ],
    },
});
