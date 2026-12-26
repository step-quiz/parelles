/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/circumferencia-cercle.js
 * ROL: La parella «Circumferència i cercle»: una taula de trets i els textos dels tres modes.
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
    id: 'circumferencia-cercle',
    bloc: 'plana',
    cursos: ['1ESO'],
    A: { nom: 'circumferència', el: 'la circumferència', del: 'de la circumferència', El: 'La circumferència', to: 'h-verd', gran: 'circumferencia', mini: 'circumferencia', formes: 'circumferencia circumferencies circunferencia circunferencies' },
    B: { nom: 'cercle', el: 'el cercle', del: 'del cercle', El: 'El cercle', to: 'h-rosa', gran: 'cercle', mini: 'cercle', formes: 'cercle cercles circol circols circulo circulos' },
    llibre: { text: 'Llibre de 1r, activitat 7.6', url: 'https://llibre.step-quiz.net/1eso.html#ud7-6' },
    trets: [
        { id: 'centre', val: ['S', 'S'], diu: 'tinc un centre i un radi', pista: 'Pensa on poses la punta del compàs.' },
        { id: 'diametres', val: ['S', 'S'], diu: 'tinc tots els diàmetres iguals', pista: 'Mesura’m uns quants diàmetres.' },
        { id: 'linia', val: ['S', 'N'], revers: 'superficie', diu: 'soc només una línia', nosaltres: 'som només una línia', nega: 'no soc només una línia', pregunta: 'Soc una línia o una superfície?', contra: 'I jo?', pista: 'Pensa en un anell i en una moneda.' },
        { id: 'superficie', val: ['N', 'S'], revers: 'linia', diu: 'soc una superfície', nosaltres: 'som superfícies', nega: 'no soc una superfície', pregunta: 'Soc una línia o una superfície?', contra: 'I jo?', pista: 'Pensa en un anell i en una moneda.' },
        { id: 'dins', val: ['N', 'S'], revers: 'linia', diu: 'tinc tots els punts de dins', nega: 'no tinc els punts de dins', pregunta: 'Els punts de dins són meus?', contra: 'I meus?', pista: 'Pensa en un anell i en una moneda.' },
        { id: 'distancia', val: ['S', 'N'], diu: 'tinc tots els punts a la mateixa distància del centre', nega: 'no tinc tots els punts a la mateixa distància del centre', pregunta: 'A quina distància del centre són els meus punts?', contra: 'I els meus?', pista: 'Pensa si el centre és un punt meu.' },
        { id: 'centremeu', val: ['N', 'S'], diu: 'tinc el centre entre els meus punts', nega: 'no tinc el centre entre els meus punts', pregunta: 'El centre és un punt meu?', contra: 'I meu?', pista: 'Pensa en un anell i en una moneda.' },
        { id: 'longitud', val: ['S', 'N'], revers: 'area', diu: 'em mesuren amb unitats de longitud, com ara cm', nega: 'no em mesuren amb unitats de longitud', pregunta: 'Amb quines unitats em mesuren?', contra: 'I a mi?', pista: 'Pensa si soc una línia o una superfície.' },
        { id: 'area', val: ['N', 'S'], revers: 'longitud', diu: 'em mesuren amb unitats quadrades, com ara cm²', nega: 'no em mesuren amb unitats quadrades', pregunta: 'Amb quines unitats em mesuren?', contra: 'I a mi?', pista: 'Pensa si soc una línia o una superfície.' },
    ],
    mira: {
        lema: 'Tots dos tenen un centre i un radi. Com podem distingir una circumferència d’un cercle?',
        cartes: [
            { text: 'És una línia formada per tots els punts que són a la mateixa distància del centre.', trets: ['linia', 'distancia'] },
            { text: 'És una superfície formada per la circumferència i per TOTS els punts que hi ha a dins.', trets: ['superficie', 'dins'] },
        ],
        comuns: [
            { text: 'Si sabem on és el centre i quant fa el radi, ja els podem dibuixar.', tret: 'centre' },
            { text: 'Si dibuixes un diàmetre, sempre mesura el mateix: el doble que el radi.', tret: 'diametres' },
        ],
        repte: {
            dibuix: 'punt',
            titol: 'Allunya el punt del centre i observa quan toca la circumferència.',
            text: 'El radi fa 5 cm. Mou el control fins que el punt sigui de la circumferència.',
            control: 'Distància',
            min: 0,
            max: 8,
            pas: 1,
            inici: 2,
            bo: [5],
            trams: [
                { fins: 0, diu: 'Ara el punt és el centre. El centre és un punt del cercle, però no és un punt de la circumferència.' },
                { fins: 4, diu: 'El punt és a {a} cm del centre. És un punt del cercle, però no és un punt de la circumferència.' },
            ],
            diu: 'El punt és a {a} cm del centre. No és un punt de la circumferència, i tampoc no és un punt del cercle.',
            fet: 'El punt és a 5 cm del centre, i el radi també fa 5 cm. Per tant, és un punt de la circumferència i també és un punt del cercle.',
        },
        solapes: [
            {
                p: 'Una cabra està lligada a un pal amb una corda de 3 m. Quina figura forma tota l’herba que pot menjar? És un cercle o una circumferència?',
                r: 'És un cercle, perquè la cabra arriba a tots els punts que són a 3 m o menys del pal. En canvi, si camina amb la corda ben tibant, la cabra dibuixa una circumferència.',
                dibuix: 'cabra',
            },
            {
                p: 'Quin d’aquests objectes escolliries per descriure una circumferència? Un anell, una moneda o una pizza?',
                r: 'Un anell, perquè a dins no hi ha res. En canvi, una moneda i una pizza són plenes, i per això s’assemblen més a un cercle.',
                dibuix: 'objectes',
            },
        ],
        relacio: {
            dibuix: 'voraIdins',
            punts: [
                {
                    frase: 'La circumferència és la vora del cercle.',
                    detall: 'La circumferència és una línia i, per tant, podem mesurar la seva longitud. En canvi, el cercle és una superfície i podem mesurar la seva àrea.',
                },
            ],
        },
    },
    endevina: {
        endevinalles: [
            { diu: 'Em pots mesurar en centímetres quadrats.', tret: 'area', per: 'Soc una superfície i, per tant, tinc àrea. En canvi, la circumferència és una línia i la mesurem amb unitats de longitud, com ara centímetres.' },
            { diu: 'El meu centre no és cap dels meus punts.', tret: 'distancia', per: 'Tots els meus punts són a la mateixa distància del centre, i el centre és a 0 cm d’ell mateix. En canvi, el centre d’un cercle sí que és un punt del cercle.' },
            { diu: 'Per dibuixar-me, claves la punta del compàs al meu centre.', tret: 'centre', per: 'El compàs dibuixa la circumferència. Si, a més, pintes tot el que hi ha a dins, tens el cercle.' },
            {
                diu: 'Soc un segment que va des del centre fins a la vora.',
                altre: { nom: 'un radi', gran: 'radi', to: 'h-lila' },
                per: 'Podem dibuixar tants radis com vulguem, i tots mesuren el mateix. El motiu és que tots els punts de la circumferència són a la mateixa distància del centre.',
            },
            { diu: 'Dues circumferències diferents es tallen en dos punts.', smm: true, ok: 1, per: 'O bé es tallen en dos punts, o bé es toquen en un sol punt, o bé no tenen cap punt en comú.', dibuix: 'dosCercles' },
        ],
        final: {
            p: 'Volem retallar una circumferència de paper, només la línia. És possible?',
            r: 'No, perquè una línia no té gruix. Per molt prim que sigui el que retallem, sempre surt un anell, i un anell té superfície. En matemàtiques en diem corona circular.',
            dibuix: 'anells',
        },
    },
    explica: {
        model: 'La circumferència és la línia que fa de vora del cercle. El cercle és la superfície formada per la circumferència i per tots els punts de dins.',
        vague: 'Amb això encara no ens distingeixes. Pensa en un anell i en una moneda. Quin dels dos s’assembla a cada un?',
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            linia: 'linia linies linea ratlla ratlles corba',
            vora: 'vora vores contorn contorno voltant voltan borde fora exterior perimetre envolta envoltar volta rodeja limit frontera',
            dins: 'dins dintre dentro interior',
            superficie: 'superficie superficies',
            ple: 'ple plena plens plenes massis massissa pintat pintada pintar pintes omple omplert',
            buit: 'buit buida buits buides',
            centre: 'centre centro',
            radi: 'radi radis radio',
            diametre: 'diametre diametres diametro',
            u1: 'cm m metre metres centimetre centimetres longitud',
            u2: 'cm2 m2 area arees',
            anell: 'anell anells roda aro cercol',
            compas: 'compas',
            moneda: 'moneda monedes pizza plat disc disco',
            esfera: 'esfera esferes pilota bola',
        },
        expressions: [
            ['vora del cercle', 'vora'], ['contorn del cercle', 'vora'], ['linia del cercle', 'vora'], ['voltant del cercle', 'vora'], ['perimetre del cercle', 'vora'], ['fora del cercle', 'vora'], ['limit del cercle', 'vora'], ['frontera del cercle', 'vora'],
            ['dins de la circumferencia', 'dins'], ['dins la circumferencia', 'dins'], ['dintre de la circumferencia', 'dins'], ['dintre la circumferencia', 'dins'], ['interior de la circumferencia', 'dins'],
            ['inclou la circumferencia', 'incloent'], ['conte la circumferencia', 'incloent'], ['te la circumferencia', 'incloent'], ['la circumferencia per dins', 'incloent'], ['una circumferencia per dins', 'incloent'], ['pintes la circumferencia', 'ple'], ['pintes una circumferencia', 'ple'], ['omples la circumferencia', 'ple'], ['omples una circumferencia', 'ple'],
            ['formada per la circumferencia', 'incloent'], ['format per la circumferencia', 'incloent'], ['formada per una circumferencia', 'incloent'], ['format per una circumferencia', 'incloent'], ['es la circumferencia i', 'incloent'], ['es la circumferencia mes', 'incloent'], ['es la circumferencia amb', 'incloent'], ['la circumferencia i tot', 'incloent'], ['la circumferencia i el de dins', 'dins'],
            // la línia no té gruix; que el cercle tampoc no en tingui no els distingeix
            ['no te gruix', 'sensegruix'], ['no tenen gruix', 'sensegruix'], ['sense gruix', 'sensegruix'], ['no te amplada', 'sensegruix'], ['sense amplada', 'sensegruix'],
            // la cabra: es menja el cercle i, amb la corda tibant, dibuixa la circumferència
            ['menja un cercle', '@B superficie'], ['menja el cercle', '@B superficie'], ['dibuixa una circumferencia', '@A linia'], ['dibuixa la circumferencia', '@A linia'], ['dibuixes una circumferencia', '@A linia'],
            // el cercle també té vora: només es queixa si algú diu que n'és la vora
            ['te la vora', 'tevora'], ['te vora', 'tevora'], ['te una vora', 'tevora'], ['te perimetre', 'tevora'], ['te un perimetre', 'tevora'], ['te el perimetre', 'tevora'], ['amb la vora', 'tevora'], ['la vora inclosa', 'tevora'], ['la vora i tot', 'tevora'], ['la vora i tambe', 'tevora'], ['la vora i el que', 'tevora'], ['la vora i el de', 'tevora'], ['la vora mes', 'tevora'], ['la vora i l interior', 'dins'], ['la vora i dins', 'dins'], ['la linia i el que', 'tevora'], ['la linia i el de', 'tevora'], ['la linia i tot', 'tevora'], ['la linia mes', 'tevora'],
            ['centre es un punt', 'centrepunt'], ['centre es un dels punts', 'centrepunt'], ['centre forma part', 'centrepunt'], ['centre tambe es un punt', 'centrepunt'],
            ['centre no es un punt', 'centrefora'], ['centre no es cap punt', 'centrefora'], ['centre no es un dels punts', 'centrefora'], ['centre no forma part', 'centrefora'], ['no es un punt de', 'centrefora'], ['no es un punt del', 'centrefora'],
            ['a la mateixa distancia', 'equidista'], ['la mateixa distancia', 'equidista'], ['igual de lluny', 'equidista'],
            ['centimetres quadrats', 'u2'], ['metres quadrats', 'u2'], ['cm quadrats', 'u2'], ['unitats quadrades', 'u2'],
            ['no te res a dins', 'buit'], ['no te res dins', 'buit'], ['no hi ha res a dins', 'buit'], ['no hi ha res dins', 'buit'], ['sense res a dins', 'buit'],
        ],
        noms: {},
        adjs: { igual: true, diferent: true },
        sols: { linia: 1, vora: 1, dins: 1, superficie: 1, ple: 1, buit: 1, centre: 1, radi: 1, diametre: 1, u1: 1, u2: 1, anell: 1, compas: 1, moneda: 1, equidista: 1, sensegruix: 1, centrepunt: 1, centrefora: 1 },
        temes: {},
        compara: {},
        tapa: { dins: ['vora', 'linia'], vora: ['moneda', 'anell'] },
        ortografia: { '@A': 'circumferència', '@B': 'cercle', vora: 'vora', superficie: 'superfície' },
        escriptura: { circunferencia: 'circumferència', circunferencies: 'circumferències', circol: 'cercle', circulo: 'cercle', circulos: 'cercles', borde: 'vora', contorno: 'contorn', linea: 'línia', dentro: 'dins', centro: 'centre', radio: 'radi', diametro: 'diàmetre' },
        conceptes: {
            linia: ['linia', 1], sensegruix: ['linia', 1, { B: null }], vora: ['linia', 1], dins: ['dins', 1], superficie: ['superficie', 1], ple: ['dins', 1], buit: ['dins', -1], centre: ['centre', 1], radi: ['centre', 1], diametre: ['centre', 1],
            u1: ['longitud', 1], u2: ['area', 1], anell: ['linia', 1], compas: ['linia', 1, { B: ['centre', 1] }], moneda: ['superficie', 1], equidista: ['distancia', 1], centrepunt: ['centremeu', 1], centrefora: ['centremeu', -1],
        },
        anula: { equidista: ['centre'], dins: ['linia'], superficie: ['linia'] },
        confusions: [
            { si: function (r) { return r.mots.some(function (m) { return m.l === 'esfera'; }); }, qui: 'AB', diu: 'Una pilota és un cos geomètric que té volum. En canvi, nosaltres som figures planes. Quin dels dos és només una línia?' },
            { si: function (r, t) { return /(s[oó]n|[eé]s) (el mateix|iguals|igual|la mateixa cosa)/i.test(t) && !/\bno\b/i.test(t); }, qui: 'AB', diu: 'No som el mateix. Pensa en un anell i en una moneda. Quin dels dos s’assembla a cada un?' },
        ],
    },
});
