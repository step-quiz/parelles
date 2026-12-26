/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/longitud-circumferencia-area-cercle.js
 * ROL: La parella «Longitud de la circumferència i àrea del cercle»: una taula de trets i els textos dels tres modes.
 * ARQUITECTURA: Dades. Al navegador s'afegeix a window.PARELLES; amb Node, s'exporta.
 *      trets[].val = [A, B]: S (sempre), V (de vegades), N (mai). D'aquí surten la
 *      qui parla a «Endevina» i què contesten les figures a «Explica»; «Mira» en cita els trets.
 *      El format de cada camp és a docs/SPEC.md. Revisió dels textos: docs/REVISIO.md.
 *      El cercle és una superfície: té àrea i perímetre. La longitud és de la circumferència, que és una
 *      línia. Cap text no diu «longitud» tota sola ni «longitud del cercle» (tests/parelles.test.js).
 *      El lector entén les dues coses: «la longitud és de la circumferència i l'àrea és del cercle» és una
 *      bona explicació, i a qui escriu «longitud del cercle» la figura li diu de qui és (lector.millor).
 * DEPENDÈNCIES: cap
 * ============================================================================
 */
(function (arrel, p) {
    'use strict';
    if (typeof module === 'object' && module.exports) module.exports = p;
    else (arrel.PARELLES = arrel.PARELLES || []).push(p);
})(typeof self !== 'undefined' ? self : this, {
    id: 'longitud-circumferencia-area-cercle',
    bloc: 'mesura',
    cursos: ['1ESO'],
    femeni: true, // «Totes dues»
    A: { nom: 'longitud de la circumferència', el: 'la longitud de la circumferència', del: 'de la longitud de la circumferència', El: 'La longitud de la circumferència', to: 'h-verd', gran: 'longitud', mini: 'longitud', formes: 'longitud longituds longitut longitu llargada circumferencia circumferencies circunferencia' },
    B: { nom: 'àrea del cercle', el: 'l’àrea del cercle', del: 'de l’àrea del cercle', El: 'L’àrea del cercle', to: 'h-rosa', gran: 'areaCercle', mini: 'areaCercle', formes: 'area arees areas cercle cercles circulo circulos' },
    llibre: { text: 'Llibre de 1r, activitat 7.8', url: 'https://llibre.step-quiz.net/1eso.html#ud7-8' },
    trets: [
        { id: 'radi', val: ['S', 'S'], diu: 'depenc només del radi', pista: 'Mira quina lletra surt a la meva fórmula.' },
        { id: 'pi', val: ['S', 'S'], dins: ['f2pr', 'fpr2'], diu: 'em calculen amb el nombre π', pista: 'Mira la meva fórmula.' },
        { id: 'vora', val: ['S', 'N'], revers: 'dins', diu: 'mesuro la vora del cercle', nega: 'no mesuro la vora del cercle', pregunta: 'Què mesuro?', pista: 'Pensa en la vora i en la superfície d’una pizza.' },
        { id: 'dins', val: ['N', 'S'], revers: 'vora', diu: 'mesuro la superfície del cercle', nega: 'no mesuro la superfície del cercle', pregunta: 'Què mesuro?', pista: 'Pensa en la vora i en la superfície d’una pizza.' },
        { id: 'cm', val: ['S', 'N'], revers: 'cm2', diu: 'tinc unitats de longitud, com ara cm', nega: 'no tinc unitats de longitud', pregunta: 'Quines unitats tinc?', pista: 'Mira quantes vegades es multiplica el radi a la meva fórmula.' },
        { id: 'cm2', val: ['N', 'S'], revers: 'cm', diu: 'tinc unitats quadrades, com ara cm²', nega: 'no tinc unitats quadrades', pregunta: 'Quines unitats tinc?', pista: 'Mira quantes vegades es multiplica el radi a la meva fórmula.' },
        { id: 'f2pr', val: ['S', 'N'], revers: 'fpr2', diu: 'em calculen amb 2πr', nega: 'no em calculen amb 2πr', pregunta: 'Quina és la meva fórmula?', contra: 'I la meva?', pista: 'Pensa quina fórmula dona cm i quina dona cm².' },
        { id: 'fpr2', val: ['N', 'S'], revers: 'f2pr', diu: 'em calculen amb πr²', nega: 'no em calculen amb πr²', pregunta: 'Quina és la meva fórmula?', contra: 'I la meva?', pista: 'Pensa quina fórmula dona cm i quina dona cm².' },
        { id: 'doble', val: ['S', 'N'], revers: 'quadruple', diu: 'em multiplico per 2 si el radi es fa el doble', nosaltres: 'ens multipliquem per 2 si el radi es fa el doble', nega: 'no em multiplico per 2 si el radi es fa el doble', pregunta: 'Què em passa si el radi es fa el doble?', contra: 'I a mi?', pista: 'Prova-ho amb un radi de 2 cm i un de 4 cm.' },
        { id: 'quadruple', val: ['N', 'S'], revers: 'doble', diu: 'em multiplico per 4 si el radi es fa el doble', nosaltres: 'ens multipliquem per 4 si el radi es fa el doble', nega: 'no em multiplico per 4 si el radi es fa el doble', pregunta: 'Què em passa si el radi es fa el doble?', contra: 'I a mi?', pista: 'Prova-ho amb un radi de 2 cm i un de 4 cm.' },
    ],
    mira: {
        lema: 'Tenim un cercle de radi r. Quan hem de fer servir la fórmula 2πr i quan hem de fer servir la fórmula πr²?',
        cartes: [
            { text: 'Mesura el perímetre de la circumferència. Es calcula amb la fórmula 2πr.', trets: ['vora', 'f2pr'] },
            { text: 'Mesura tota la superfície del cercle. Es calcula amb la fórmula πr².', trets: ['dins', 'fpr2'] },
        ],
        comuns: [
            { text: 'Només depenen del radi. Per tant, si sabem quant fa el radi, podem calcular la longitud de la circumferència i també l’àrea del cercle.', tret: 'radi' },
            {
                text: 'Per calcular-les necessitem el nombre π, que val aproximadament 3,14.',
                tret: 'pi',
                perque: {
                    r: 'Si divideixes la longitud de qualsevol circumferència entre el seu diàmetre, sempre surt el mateix nombre, que és π. L’àrea del cercle també depèn d’aquest nombre, perquè la podem calcular a partir de la longitud de la circumferència.',
                    dibuix: 'mateixPi',
                },
            },
        ],
        repte: {
            dibuix: 'radi',
            titol: 'Fes el radi el doble de llarg i observa què ocorre amb la circumferència i amb el cercle.',
            text: 'Al principi, el radi fa 2 cm. Mou el control fins que el radi faci 4 cm.',
            control: 'Radi',
            min: 1,
            max: 6,
            pas: 1,
            inici: 2,
            bo: [4],
            diu: 'Ara la longitud de la circumferència fa uns {L} cm i l’àrea del cercle fa uns {A} cm².',
            fet: 'Al principi el radi feia 2 cm i ara fa 4 cm, o sigui, s’ha multiplicat per 2. La longitud de la circumferència també s’ha multiplicat per 2. En canvi, l’àrea del cercle s’ha multiplicat per 4.',
        },
        solapes: [
            {
                p: 'On hi ha més pizza? En una de 40 cm de diàmetre, en dues de 20 cm juntes, o bé és el mateix?',
                r: 'En la pizza de 40 cm. El radi fa el doble que el radi d’una pizza de 20 cm i, per tant, l’àrea es multiplica per 4. Necessitaríem quatre pizzes de 20 cm per tenir la mateixa àrea!',
                dibuix: 'pizzes',
            },
            {
                p: 'Tallem un cercle en molts sectors iguals i els encaixem, un cap amunt i l’altre cap avall. Quina figura sortirà?',
                r: 'S’assemblarà a un rectangle, i com més sectors tallem, més s’hi assemblarà. La base fa mitja circumferència, que és πr, i l’altura fa r. Per això, l’àrea del cercle és πr · r = πr².',
                dibuix: 'sectors',
            },
        ],
        relacio: {
            dibuix: 'cercleMesures',
            punts: [
                {
                    frase: 'Amb la fórmula 2πr calculem la longitud de la circumferència.',
                    detall: 'A la fórmula 2πr només hi ha una mida, que és el radi. Per tant, si el radi està en cm, el resultat també està en cm.',
                },
                {
                    frase: 'En canvi, amb la fórmula πr² calculem l’àrea del cercle.',
                    detall: 'A la fórmula πr² multipliquem el radi per ell mateix. Per tant, si el radi està en cm, el resultat està en cm².',
                },
            ],
        },
    },
    endevina: {
        endevinalles: [
            { diu: 'Si el radi es fa el doble, jo em multiplico per quatre.', tret: 'quadruple', per: 'A la fórmula πr², el radi es multiplica per ell mateix, i 2 · 2 = 4. En canvi, la longitud de la circumferència només es multiplica per 2.' },
            { diu: 'Per calcular-me necessites el radi i el nombre π.', tret: 'pi', per: 'Les fórmules són 2πr i πr². Fixa’t que totes dues tenen les mateixes lletres, però no signifiquen el mateix.' },
            { diu: 'Si fas una volta sencera per la vora d’una plaça circular, dic quants metres has caminat.', tret: 'vora', per: 'La vora de la plaça és una circumferència, i els metres que has caminat són la seva longitud. Per exemple, si el radi fa 10 m, has caminat entre 62 m i 63 m.' },
            {
                diu: 'Passo pel centre i faig exactament el doble que el radi.',
                altre: { nom: 'el diàmetre', gran: 'diametre', to: 'h-ambre' },
                per: 'Soc un segment que uneix dos punts de la circumferència passant pel centre. La longitud de la circumferència és π vegades la meva.',
            },
            { diu: 'La longitud d’una circumferència és més de tres vegades el seu diàmetre.', smm: true, ok: 0, per: 'Sempre és π vegades el diàmetre, i π és una mica més gran que 3. Per tant, el diàmetre hi cap tres vegades i encara sobra un tros de circumferència.', dibuix: 'tresDiametres' },
        ],
        final: {
            p: 'Envoltem la Terra amb una corda ben tibant, per l’equador. Si hi afegim 1 m de corda i la separem igual a tot arreu, a quina altura queda?',
            r: 'Queda a uns 16 cm del terra, perquè si la longitud de la circumferència creix 1 m, el radi creix 1 : (2 · 3,14) ≈ 0,16 m = 16 cm. En canvi, l’àrea del cercle creix més de 6 km².',
            dibuix: 'cordaTerra',
        },
    },
    explica: {
        model: 'La longitud de la circumferència mesura la vora del cercle i es calcula amb 2πr, en unitats com ara cm. L’àrea del cercle mesura la superfície de dins i es calcula amb πr², en unitats com ara cm².',
        vague: 'Amb això encara no ens distingeixes. Pensa què mesurem cada una, o quina fórmula i quines unitats tenim.',
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            dins: 'dins dintre dentro interior',
            superficie: 'superficie superficies',
            espai: 'espai espacio ocupa ocupen',
            quadret: 'quadret quadrets quadradet quadradets',
            omple: 'omple omplir ompla pinta pintes pintar pintura pintat pintada',
            pizza: 'pizza pizzes',
            vora: 'vora vores contorn contorno voltant voltan borde fora exterior envolta envoltar rodeja volta perimetre perfil ressegueixes',
            linia: 'linia linies ratlla estires estirar estirada',
            u1: 'cm m km mm dm metre metres centimetre centimetres',
            u2: 'cm2 m2 km2 mm2 dm2',
            radi: 'radi radis radio',
            pi: 'pi',
            f2pr: 'f2pr',
            fpr2: 'pir2',
            fpir: 'pir',
            doble: 'doble dobla doblen',
            quadruple: 'quadruple quatriple quadruplica',
            // «no té», quan parla de qui és la mesura (surten de les expressions)
            nodins: 'nodins',
            novora: 'novora',
        },
        expressions: [
            ['2 pir', 'f2pr'], ['2 pi r', 'f2pr'], ['dos pi r', 'f2pr'], ['dos pir', 'f2pr'], ['2 per pi per r', 'f2pr'], ['dos per pi per r', 'f2pr'], ['2 per pi per radi', 'f2pr'], ['2 per pi per el radi', 'f2pr'], ['dos per pi per radi', 'f2pr'], ['dos per pi pel radi', 'f2pr'], ['2 per pi pel radi', 'f2pr'], ['dos pi per radi', 'f2pr'], ['2 pi per radi', 'f2pr'], ['dos pi radi', 'f2pr'], ['2 pi radi', 'f2pr'], ['dos per pi per el radi', 'f2pr'], ['2 x pi x r', 'f2pr'], ['pi per diametre', 'f2pr'], ['pi per el diametre', 'f2pr'], ['diametre per pi', 'f2pr'], ['pi d', 'f2pr'], ['pid', 'f2pr'], ['pi pel diametre', 'f2pr'], ['diametre pel nombre pi', 'f2pr'],
            ['doble de pi per radi', 'f2pr'], ['doble de pi per el radi', 'f2pr'], ['doble del radi per pi', 'f2pr'], ['pi per el doble del radi', 'f2pr'], ['pi pel doble del radi', 'f2pr'],
            ['pi per radi per 2', 'f2pr'], ['pi per radi per dos', 'f2pr'], ['radi per 2 per pi', 'f2pr'], ['radi per dos per pi', 'f2pr'], ['radi per pi per 2', 'f2pr'], ['radi per pi per dos', 'f2pr'],
            ['pir 2', 'fpr2'], ['pi r2', 'fpr2'], ['pi r 2', 'fpr2'], ['pi per r2', 'fpr2'], ['pi x r2', 'fpr2'], ['pi per r al quadrat', 'fpr2'], ['pi r al quadrat', 'fpr2'], ['pir al quadrat', 'fpr2'], ['pi per radi al quadrat', 'fpr2'], ['pi per el radi al quadrat', 'fpr2'], ['radi al quadrat per pi', 'fpr2'], ['radi al quadrat', 'fpr2'], ['pi per radi per radi', 'fpr2'], ['pi per el radi per el radi', 'fpr2'], ['pi pel radi pel radi', 'fpr2'], ['pi per r per r', 'fpr2'], ['radi per radi per pi', 'fpr2'],
            // la meitat de la longitud: no és cap de les dues fórmules
            ['pi per radi', 'fpir'], ['pi per el radi', 'fpir'], ['pi pel radi', 'fpir'], ['pi per r', 'fpir'], ['pi x r', 'fpir'], ['pi r', 'fpir'], ['radi per pi', 'fpir'],
            ['es el radi $', ''],
            // «la longitud del cercle», «l'àrea de la circumferència»: s'entenen, i si la frase és bona la figura diu de qui és (millor)
            ['longitud del cercle', '@A'], ['longitud d un cercle', '@A'], ['longitud de cercle', '@A'], ['longitut del cercle', '@A'], ['longitut d un cercle', '@A'], ['llargada del cercle', '@A'],
            ['area de la circumferencia', '@B'], ['area d una circumferencia', '@B'], ['area de circumferencia', '@B'],
            // de qui és cada mesura: la longitud, de la circumferència; l'àrea, del cercle
            ['circumferencia te longitud', '@A vora'], ['circumferencia te una longitud', '@A vora'], ['circumferencia te la longitud', '@A vora'], ['longitud es de la circumferencia', '@A vora'], ['longitud es d una circumferencia', '@A vora'], ['longitud es la de la circumferencia', '@A vora'], ['longitud la de la circumferencia', '@A vora'], ['longitud es la mida de la circumferencia', '@A vora'], ['longitud es la mesura de la circumferencia', '@A vora'], ['longitud es per la circumferencia', '@A vora'], ['una te longitud', '@A vora'], ['un te longitud', '@A vora'], ['l altra te longitud', '@A vora'], ['l altre te longitud', '@A vora'], ['longitud de la circumferencia i area del cercle', '@A vora @B dins'],
            ['cercle te area', '@B dins'], ['cercle te una area', '@B dins'], ['cercle te l area', '@B dins'], ['area es del cercle', '@B dins'], ['area es d un cercle', '@B dins'], ['area es la del cercle', '@B dins'], ['area la del cercle', '@B dins'], ['area es la mida del cercle', '@B dins'], ['area es la mesura del cercle', '@B dins'], ['area es pel cercle', '@B dins'], ['area es per el cercle', '@B dins'], ['un te area', '@B dins'], ['una te area', '@B dins'], ['l altre te area', '@B dins'], ['l altra te area', '@B dins'], ['l altre area', '@B dins'], ['l altra area', '@B dins'],
            ['cercle te longitud', '@A dins'], ['cercle te una longitud', '@A dins'], ['longitud es del cercle', '@A dins'], ['longitud es d un cercle', '@A dins'], ['circumferencia te area', '@B vora'], ['circumferencia te una area', '@B vora'], ['area es de la circumferencia', '@B vora'], ['area es d una circumferencia', '@B vora'],
            ['cercle no te longitud', '@A nodins'], ['cercle no te cap longitud', '@A nodins'], ['longitud no es del cercle', '@A nodins'], ['circumferencia no te area', '@B novora'], ['circumferencia no te cap area', '@B novora'], ['circumferencia no te superficie', '@B novora'], ['area no es de la circumferencia', '@B novora'],
            // «el perímetre del cercle» és la longitud de la circumferència
            ['perimetre es la longitud', 'vora @A'], ['perimetre del cercle es la longitud', 'vora @A'], ['perimetre es', '@A'], ['perimetre del cercle es', '@A'], ['perimetre d un cercle es', '@A'], ['perimetre de la circumferencia es', '@A'],
            // el cercle o la circumferència hi surten, però no en parla
            ['envolta el cercle', 'vora'], ['envolta un cercle', 'vora'], ['envoltes el cercle', 'vora'], ['envoltar el cercle', 'vora'], ['envoltar un cercle', 'vora'], ['rodeja el cercle', 'vora'], ['volta al cercle', 'vora'], ['volta el cercle', 'vora'], ['ressegueix el cercle', 'vora'], ['ressegueixes el cercle', 'vora'], ['resseguir el cercle', 'vora'], ['dins el cercle', 'dins'], ['dintre el cercle', 'dins'], ['al cercle', 'dela'], ['al mig del cercle', 'dela'], ['a la circumferencia', 'dela'],
            ['centimetres quadrats', 'u2'], ['metres quadrats', 'u2'], ['cm quadrats', 'u2'], ['m quadrats', 'u2'], ['unitats quadrades', 'u2'], ['unitats de longitud', 'u1'], ['unitat de longitud', 'u1'], ['unitats de superficie', 'u2'], ['unitats d area', 'u2'], ['al quadrat', 'u2'],
            ['part de fora', 'vora'], ['mesura la circumferencia', 'vora'], ['mesura el cercle', 'dins'], ['mesuren el cercle', 'dins'],
            ['tres vegades el diametre', 'f2pr'], ['3 vegades el diametre', 'f2pr'], ['tres diametres', 'f2pr'], ['3 diametres', 'f2pr'],
            ['quatre vegades', 'quadruple'], ['4 vegades', 'quadruple'], ['per quatre', 'quadruple'], ['per 4', 'quadruple'], ['per dos', 'doble'], ['per 2', 'doble'],
            ['radi es fa el doble', 'condicio'], ['radi es dobla', 'condicio'], ['radi fa el doble', 'condicio'], ['radi val el doble', 'condicio'], ['doblem el radi', 'condicio'], ['dobles el radi', 'condicio'], ['doble de radi', 'condicio'], ['es dobla el radi', 'condicio'],
            ['dins de la circumferencia', 'dins'], ['de la circumferencia', 'dela'], ['d una circumferencia', 'dela'], ['del cercle', 'dela'], ['d un cercle', 'dela'],
        ],
        noms: {},
        adjs: { igual: true, diferent: true },
        sols: { dins: 1, superficie: 1, espai: 1, quadret: 1, omple: 1, pizza: 1, vora: 1, linia: 1, u1: 1, u2: 1, radi: 1, pi: 1, f2pr: 1, fpr2: 1, fpir: 1, doble: 1, quadruple: 1, nodins: 1, novora: 1 },
        temes: {},
        compara: {},
        tapa: { dins: ['vora', 'linia'], superficie: ['quadret', 'pizza'], vora: ['pizza'], linia: ['pizza'] },
        ortografia: { '@A': 'longitud', '@B': 'àrea', vora: 'vora', superficie: 'superfície' },
        escriptura: { longitut: 'longitud', longitu: 'longitud', borde: 'vora', contorno: 'contorn', voltan: 'voltant', dentro: 'dins', espacio: 'espai', radio: 'radi' },
        conceptes: {
            dins: ['dins', 1], superficie: ['dins', 1], espai: ['dins', 1], quadret: ['cm2', 1], omple: ['dins', 1], pizza: ['dins', 1], vora: ['vora', 1], linia: ['vora', 1], u1: ['cm', 1], u2: ['cm2', 1],
            radi: ['radi', 1], pi: ['pi', 1], f2pr: ['f2pr', 1], fpr2: ['fpr2', 1], fpir: ['f2pr', -1, { B: ['fpr2', -1] }], doble: ['doble', 1], quadruple: ['quadruple', 1], nodins: ['dins', -1], novora: ['vora', -1],
        },
        millor: [
            { si: ['longitud del cercle', 'longitud d un cercle', 'longitud de cercle', 'longitut del cercle', 'longitut d un cercle', 'llargada del cercle'], qui: 'A', diu: 'Soc la longitud de la circumferència. Un cercle és una superfície i, per tant, no té longitud.' },
            { si: ['area de la circumferencia', 'area d una circumferencia', 'area de circumferencia'], qui: 'B', diu: 'Soc l’àrea del cercle. Una circumferència és una línia i, per tant, no té àrea.' },
        ],
        confusions: [
            { si: function (r, t) { return /(s[oó]n|[eé]s) (el mateix|iguals|igual|la mateixa cosa)/i.test(t) && !/\bno\b/i.test(t); }, qui: 'AB', diu: 'No som el mateix. Agafa un plat i ressegueix la vora amb el dit. Quina de les dues mesura el que has resseguit?' },
        ],
    },
});
