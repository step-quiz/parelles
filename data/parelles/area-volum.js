/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/area-volum.js
 * ROL: La parella «Àrea i volum»: una taula de trets i els textos dels tres modes.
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
    id: 'area-volum',
    bloc: 'mesura',
    cursos: ['2ESO'],
    A: { nom: 'àrea', el: 'l’àrea', del: 'de l’àrea', El: 'L’àrea', to: 'h-verd', gran: 'areaQuadrats', mini: 'quadrets', formes: 'area arees areas' },
    B: { nom: 'volum', el: 'el volum', del: 'del volum', El: 'El volum', to: 'h-mar', gran: 'volumCubs', mini: 'cubets', formes: 'volum volums volumen volumens' },
    llibre: { text: 'Llibre de 2n, activitat 5.10', url: 'https://llibre.step-quiz.net/2eso.html#ud5-10' },
    trets: [
        { id: 'magnitud', val: ['S', 'S'], nomesSi: true, dins: ['superficie', 'espai', 'cm2', 'cm3', 'quadrats', 'cubs'], diu: 'soc una magnitud', nosaltres: 'som magnituds', pista: 'Pensa en una capsa: el cartró i la sorra que hi cap.' },
        { id: 'cossos', val: ['S', 'S'], diu: 'em tenen tots els cossos geomètrics', pista: 'Pensa en una capsa: el cartró i la sorra que hi cap.' },
        { id: 'superficie', val: ['S', 'N'], revers: 'espai', diu: 'mesuro una superfície', nega: 'no mesuro una superfície', pregunta: 'Què mesuro?', pista: 'Pensa en una capsa: el cartró i la sorra que hi cap.' },
        { id: 'espai', val: ['N', 'S'], revers: 'superficie', diu: 'mesuro l’espai que ocupa un cos', nega: 'no mesuro l’espai que ocupa un cos', pregunta: 'Què mesuro?', pista: 'Pensa en una capsa: el cartró i la sorra que hi cap.' },
        { id: 'cm2', val: ['S', 'N'], revers: 'cm3', diu: 'tinc unitats quadrades, com ara cm²', nega: 'no tinc unitats quadrades', pregunta: 'Quines unitats tinc?', pista: 'Pensa si compto quadrats o cubs.' },
        { id: 'cm3', val: ['N', 'S'], revers: 'cm2', diu: 'tinc unitats cúbiques, com ara cm³', nega: 'no tinc unitats cúbiques', pregunta: 'Quines unitats tinc?', pista: 'Pensa si compto quadrats o cubs.' },
        { id: 'cm', val: ['N', 'N'], revers: ['cm2', 'cm3'], diu: 'tinc unitats de longitud', nega: 'no tinc unitats de longitud', pista: 'Pensa si compto quadrats o cubs.' },
        { id: 'quadrats', val: ['S', 'N'], revers: 'cubs', diu: 'compto quadrats iguals', nega: 'no compto quadrats iguals', pregunta: 'Què has de comptar per trobar-me?', contra: 'I a mi?', pista: 'Pensa en les unitats que tinc.' },
        { id: 'cubs', val: ['N', 'S'], revers: 'quadrats', diu: 'compto cubs iguals', nega: 'no compto cubs iguals', pregunta: 'Què has de comptar per trobar-me?', contra: 'I a mi?', pista: 'Pensa en les unitats que tinc.' },
        { id: 'planes', val: ['S', 'N'], diu: 'em tenen les figures planes', nega: 'no em tenen les figures planes', pregunta: 'Em tenen les figures planes?', contra: 'I a mi?', pista: 'Pensa en un quadrat dibuixat en un paper.' },
        { id: 'dues', val: ['S', 'N'], revers: 'tres', diu: 'necessito dues dimensions', nega: 'no en tinc prou amb dues dimensions', pregunta: 'Quantes dimensions necessito?', pista: 'Pensa si compto quadrats o cubs.' },
        { id: 'tres', val: ['N', 'S'], revers: 'dues', diu: 'necessito tres dimensions', nega: 'no necessito tres dimensions', pregunta: 'Quantes dimensions necessito?', pista: 'Pensa si compto quadrats o cubs.' },
    ],
    mira: {
        lema: 'Tenim una capsa. Quant cartró fa falta per construir-la? Quanta sorra hi cap a dins?',
        cartes: [
            { text: 'Mesura una superfície. Estem en 2D, o sigui, només hi ha longitud i amplada. Per exemple, podem comptar quants quadrats petits d’1 cm² hi caben.', trets: ['superficie', 'cm2'] },
            { text: 'Mesura l’espai que ocupa un cos. Estem en 3D, o sigui, hi ha longitud, amplada i altura. Per exemple, podem comptar quants cubs petits d’1 cm³ hi caben.', trets: ['espai', 'cm3'] },
        ],
        comuns: [
            { text: 'Són magnituds que usem quan mesurem cossos geomètrics.', tret: 'cossos' },
            { text: 'Sempre s’han d’escriure amb la unitat corresponent. Per exemple, 12 cm² correspon a una àrea. En canvi, 12 cm³ correspon a un volum. Fixa’t en l’exponent: en dues dimensions, és un 2, i en tres dimensions, un 3.', tret: 'magnitud' },
        ],
        repte: {
            dibuix: 'capes',
            titol: 'Posa capes de cubs i observa què ocorre amb el volum i amb l’àrea de la base.',
            text: 'Cada cub petit fa 1 cm d’aresta. Mou el control fins que el volum sigui de 36 cm³.',
            control: 'Altura',
            min: 1,
            max: 5,
            pas: 1,
            inici: 1,
            bo: [3],
            diu: 'Hi ha {capes} de 12 cubs. Per tant, el volum és de {V} cm³.',
            fet: 'Hi ha 3 capes de 12 cubs. Per tant, el volum és de 36 cm³. En canvi, l’àrea de la base continua sent de 12 cm².',
        },
        solapes: [
            {
                p: 'Quants litres d’aigua caben en un cub d’1 m d’aresta? 10, 100 o 1.000?',
                r: 'Hi caben 1.000 litres. En un cub d’1 dm d’aresta hi cap exactament 1 litre, i un metre cúbic és el volum de 10 · 10 · 10 = 1.000 cubs com aquest.',
                dibuix: 'metreCubic',
            },
            {
                p: 'Tenim una capsa amb forma de cub i en fem una altra amb l’aresta el doble de llarga. Per quin nombre es multiplica l’àrea? I el volum?',
                r: 'L’àrea es multiplica per 4, perquè 2 · 2 = 4. En canvi, el volum es multiplica per 8, perquè 2 · 2 · 2 = 8.',
                dibuix: 'dobleAresta',
            },
        ],
        relacio: {
            dibuix: 'quadratIcub',
            punts: [
                {
                    frase: 'L’àrea mesura una superfície.',
                    detall: '1 cm² és l’àrea d’un quadrat d’1 cm de costat. Per exemple, una paret de 12 m² té la mateixa àrea que 12 quadrats d’1 m de costat junts.',
                },
                {
                    frase: 'En canvi, el volum mesura l’espai que ocupa un cos.',
                    detall: '1 cm³ és el volum d’un cub d’1 cm d’aresta. Per exemple, una habitació de 30 m³ té el mateix volum que 30 cubs d’1 m d’aresta junts.',
                },
            ],
        },
    },
    endevina: {
        endevinalles: [
            { diu: 'Si enfonses una pedra en un got ple d’aigua, dic quanta aigua surt.', tret: 'espai', per: 'La pedra ocupa l’espai on abans hi havia aigua. Per tant, el volum de l’aigua que surt és exactament el volum de la pedra.' },
            { diu: 'Les figures planes també em tenen.', tret: 'planes', per: 'Una figura plana té una superfície i, per tant, podem mesurar la seva àrea. En canvi, una figura plana no té volum.' },
            { diu: 'Tots els cossos geomètrics em tenen.', tret: 'cossos', per: 'Un cos geomètric sempre ocupa un espai, i una superfície l’envolta. Per exemple, podem mesurar la pell d’una taronja i també tota la taronja.' },
            {
                diu: 'Per mesurar-me necessites una balança.',
                altre: { nom: 'la massa', gran: 'balanca', to: 'h-lila' },
                per: 'Dos cossos amb el mateix volum poden tenir masses molt diferents. Per exemple, pensa en una pilota de platja i en una bola de ferro de la mateixa mida.',
            },
            { diu: 'Si un cos té més volum que un altre, també té més àrea.', smm: true, ok: 1, per: 'No té per què. Fixa’t en aquests dos ortoedres: l’ortoedre de 2 × 2 × 2 té més volum que l’ortoedre de 7 × 1 × 1, però té menys àrea.', dibuix: 'cubIbarra' },
        ],
        final: {
            p: 'Tallem un cub en vuit cubs iguals més petits. El volum total no canvia. I l’àrea total?',
            r: 'L’àrea total es multiplica per 2. Per exemple, un cub de 2 cm d’aresta té 24 cm² d’àrea. En canvi, cada cub petit té 6 cm² d’àrea i, entre tots vuit, sumen 48 cm².',
            dibuix: 'partir',
        },
    },
    explica: {
        model: 'L’àrea mesura una superfície, en 2D i amb unitats quadrades com ara cm² o m². El volum mesura l’espai que ocupa un cos, en 3D i amb unitats cúbiques com ara cm³ o m³.',
        vague: 'Amb això encara no ens distingeixes. Pensa què mesurem cada un, o quines unitats tenim.',
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            superficie: 'superficie superficies pintar pintes pintura cobreix cobrir embolicar emboliques paper cartro gespa pell embolcall rajola rajoles',
            espai: 'espai espacio ocupa ocupen dins dintre dentro interior omple omplir omples ompla sorra aigua capacitat',
            hicap: 'cap caben cabre',
            quadret: 'quadret quadrets quadradet quadradets quadrat quadrats cuadrados',
            cubet: 'cub cubs cubet cubets cubo cubos daus',
            dimensio: 'dimensio dimensions',
            pla: 'pla plana planes plans rectangle rectangles',
            cos: 'cos cossos poliedre poliedres ortoedre ortoedres ortoedro prisma prismes',
            altura: 'altura alcada profunditat fondaria',
            u1: 'cm m metre metres centimetre centimetres',
            u2: 'cm2 m2 km2 mm2 dm2',
            u3: 'cm3 m3 dm3 litre litres',
            costat: 'longitud perimetre vora',
            mesura: 'mesura mesures mesurar magnitud magnituds',
        },
        expressions: [
            ['centimetres quadrats', 'u2'], ['metres quadrats', 'u2'], ['cm quadrats', 'u2'], ['m quadrats', 'u2'], ['al quadrat', 'u2'], ['unitats quadrades', 'u2'], ['elevat a 2', 'u2'], ['elevat a dos', 'u2'],
            ['centimetres cubics', 'u3'], ['metres cubics', 'u3'], ['cm cubics', 'u3'], ['m cubics', 'u3'], ['al cub', 'u3'], ['unitats cubiques', 'u3'], ['elevat a 3', 'u3'], ['elevat a tres', 'u3'],
            ['en te tres', 'tresdim'], ['en te 3', 'tresdim'], ['en tenen tres', 'tresdim'], ['en necessita tres', 'tresdim'], ['tres $', 'tresdim'], ['en te dues', 'duesdim'], ['en te 2', 'duesdim'], ['en tenen dues', 'duesdim'], ['en necessita dues', 'duesdim'], ['dues $', 'duesdim'],
            ['longitud i amplada', 'duesdim'], ['amplada i longitud', 'duesdim'], ['longitud per amplada', 'duesdim'], ['base per altura', 'baseperaltura'], ['costat per costat', 'duesdim'], ['longitud per amplada per altura', 'tresdim'], ['costat per costat per costat', 'tresdim'], ['area de la base per altura', '@B tresdim'], ['area de la base per l altura', '@B tresdim'], ['a mes altura', 'tresdim'], ['a mes , altura', 'tresdim'], ['a mes te altura', 'tresdim'], ['tambe altura', 'tresdim'], ['tambe te altura', 'tresdim'], ['unitats de longitud', 'u1'], ['en longitud', 'u1'],
            ['llargada i amplada', 'duesdim'], ['amplada i llargada', 'duesdim'], ['llarg i ample', 'duesdim'], ['ample i llarg', 'duesdim'], ['amplada i altura', 'tresdim'], ['ample i alt', 'tresdim'], ['llargada amplada i altura', 'tresdim'],
            // l'exponent de la unitat: cm², cm³
            ['un 2', 'duesdim'], ['un dos', 'duesdim'], ['un 3', 'tresdim'], ['un tres', 'tresdim'],
            ['3 d', 'tresdim'], ['tres dimensions', 'tresdim'], ['3 dimensions', 'tresdim'], ['2 d', 'duesdim'], ['dues dimensions', 'duesdim'], ['2 dimensions', 'duesdim'], ['dos dimensions', 'duesdim'], ['tres mides', 'tresdim'], ['3 mides', 'tresdim'], ['dues mides', 'duesdim'], ['2 mides', 'duesdim'], ['alt per ample per llarg', 'tresdim'], ['ample per llarg per alt', 'tresdim'], ['llarg per ample per alt', 'tresdim'], ['base per altura per profunditat', 'tresdim'], ['llargada per amplada per altura', 'tresdim'],
            ['del cub', ''], ['d un cub', ''], ['dels cubs', ''],
            ['un quadrat te', 'pla'], ['un cub te', 'cos'],
            ['figures planes', 'pla'], ['figura plana', 'pla'], ['cossos geometrics', 'cos'], ['cos geometric', 'cos'], ['figures amb volum', 'cos'], ['part de fora', 'superficie'], ['ocupa la superficie', 'superficie'], ['ocupa una superficie', 'superficie'], ['ocupa una figura plana', 'pla'],
            ['no hi cap', 'nohicap'], ['hi cap', 'hicap'], ['cap dins', 'espai'], ['cap a dins', 'espai'],
        ],
        negaTot: true,
        noms: {},
        adjs: { igual: true, diferent: true },
        sols: { superficie: 1, espai: 1, hicap: 1, altura: 1, baseperaltura: 1, quadret: 1, cubet: 1, tresdim: 1, duesdim: 1, pla: 1, cos: 1, u1: 1, u2: 1, u3: 1, mesura: 1 },
        temes: {},
        tapa: { superficie: ['quadret', 'cos', 'cubet', 'pla'], espai: ['cos', 'cubet', 'quadret'], hicap: ['cos'], quadret: ['u1'], cubet: ['u1'] },
        // «quants quadrats petits hi caben»: el que hi cap són quadrats, i això és l'àrea
        anula: { quadret: ['hicap'], cubet: ['hicap'], tresdim: ['altura'], duesdim: ['altura'] },
        ortografia: { '@A': 'àrea', '@B': 'volum', superficie: 'superfície' },
        escriptura: { volumen: 'volum', volumens: 'volums', espacio: 'espai', dentro: 'dins', cubo: 'cub', cubos: 'cubs', cuadrados: 'quadrats' },
        conceptes: {
            superficie: ['superficie', 1], espai: ['espai', 1], hicap: ['espai', 1], altura: ['tres', 1, { A: null }], baseperaltura: ['dues', 1, { B: null }], // amb l'àrea de la base, també dona el volum
            quadret: ['quadrats', 1], cubet: ['cubs', 1], tresdim: ['tres', 1], duesdim: ['dues', 1], pla: ['planes', 1], cos: ['cossos', 1, { B: ['tres', 1] }],
            u1: ['cm', 1], u2: ['cm2', 1], u3: ['cm3', 1], mesura: ['magnitud', 1],
        },
        confusions: [
            { si: function (r, t) { return /m[eé]s (gran|petit)/i.test(t) && r.mots.some(function (m) { return m.l === '@A'; }) && r.mots.some(function (m) { return m.l === '@B'; }) && !r.af.length; }, qui: 'AB', diu: 'No ens pots comparar, perquè som magnituds diferents i tenim unitats diferents. Què mesurem cada un?' },
            { si: function (r, t) { return /(s[oó]n|[eé]s) (el mateix|iguals|igual|la mateixa cosa)/i.test(t) && !/\bno\b/i.test(t); }, qui: 'AB', diu: 'No som el mateix. Pensa en una capsa. Quin dels dos mesura el cartró i quin mesura la sorra que hi cap?' },
            { si: function (r, t) { return /\bpes(a|en|ar)?\b|\bmassa\b|\bquilos?\b/i.test(t); }, qui: 'B', diu: 'Jo no dic quant pesa un cos. Una bola de ferro i una pilota de la mateixa mida tenen el mateix volum, però pesen diferent. Què mesuro, doncs?' },
            { si: function (r, t) { return /\bdobl/i.test(t) && r.mots.some(function (m) { return m.l === '@B'; }) && !/\b(8|vuit)\b/i.test(t); }, qui: 'B', diu: 'Si l’aresta d’un cub fa el doble de llargada, jo em multiplico per 8. I què mesuro?' },
        ],
    },
});
