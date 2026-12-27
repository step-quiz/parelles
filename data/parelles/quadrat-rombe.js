/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/quadrat-rombe.js
 * ROL: La parella «Quadrat i rombe»: una taula de trets i els textos dels tres modes.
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
    id: 'quadrat-rombe',
    bloc: 'plana',
    cursos: ['2ESO'],
    inclusio: true, // A és un cas particular de B
    A: { nom: 'quadrat', el: 'el quadrat', del: 'del quadrat', El: 'El quadrat', to: 'h-blau', gran: 'quadrat', mini: 'quadrat', formes: 'quadrat quadrats cuadrat cuadrats quadrado cuadrado cuadrados' },
    B: { nom: 'rombe', el: 'el rombe', del: 'del rombe', El: 'El rombe', to: 'h-lila', gran: 'rombe', mini: 'rombe', formes: 'rombe rombes rombo rombos rumbo' },
    llibre: { text: 'Llibre de 2n, activitat 5.1', url: 'https://llibre.step-quiz.net/2eso.html#ud5-1' },
    trets: [
        { id: 'quatre', val: ['S', 'S'], dins: ['costats'], diu: 'tinc quatre costats', pista: 'Compta’m els costats.' },
        { id: 'suma', val: ['S', 'S'], diu: 'tinc quatre angles que sumen 360°', pista: 'Suma els angles d’un quadrilàter qualsevol.' },
        { id: 'costats', val: ['S', 'S'], diu: 'tinc els quatre costats iguals', nom: 'els costats', pista: 'Fixa’t bé en els meus costats.' },
        { id: 'paralels', val: ['S', 'S'], diu: 'tinc els costats oposats paral·lels', pista: 'Fixa’t bé en els meus costats oposats.' },
        { id: 'perpendiculars', val: ['S', 'S'], diu: 'tinc les diagonals perpendiculars', pista: 'Fixa’t bé en les meves diagonals.' },
        {
            id: 'rectes',
            val: ['S', 'V'],
            diu: 'tinc els quatre angles rectes',
            nega: 'puc no tenir els angles rectes',
            nom: 'els angles',
            pregunta: 'Com són els meus angles?',
            contra: 'I els meus?',
            pista: 'Fixa’t bé en els meus angles.',
            matis: 'Però si els tinc rectes, també soc un quadrat.',
        },
        {
            id: 'diagonals',
            val: ['S', 'V'],
            diu: 'tinc les diagonals iguals',
            nega: 'puc tenir una diagonal més llarga que l’altra',
            nom: 'les diagonals',
            pregunta: 'Com són les meves diagonals?',
            contra: 'I les meves?',
            pista: 'Fixa’t bé en les meves diagonals.',
            matis: 'Però si les tinc iguals, també soc un quadrat.',
        },
    ],
    mira: {
        lema: 'Tots dos tenen els quatre costats iguals. Llavors, com podem diferenciar-los?',
        cartes: [
            { text: 'Els quatre angles sempre són rectes.', trets: ['rectes'] },
            { text: 'Els angles no tenen per què ser de 90°. Fixa’t: hi ha rombes ben aixafats.', trets: ['rectes'] },
        ],
        comuns: [
            { text: 'Els costats oposats són paral·lels.', tret: 'paralels' },
            { text: 'Una curiositat: les seves dues diagonals sempre són perpendiculars.', tret: 'perpendiculars' },
        ],
        repte: {
            dibuix: 'paret',
            titol: 'Redreça la paret',
            text: 'Mou el control fins que totes les rajoles siguin quadrades.',
            control: 'Angle',
            min: 40,
            max: 140,
            pas: 5,
            inici: 55,
            bo: [90],
            diu: 'Els angles fan {a}° i {b}°. Són rombes però no quadrats, i ho pots veure perquè una diagonal és més llarga que l’altra.',
            fet: 'Ara els angles fan 90° i les rajoles són quadrades.',
        },
        solapes: [
            {
                p: 'Si gires un quadrat, es torna un rombe?',
                r: 'Quan el gires, els angles no canvien. Per tant, continua sent un quadrat.',
                dibuix: 'girat',
            },
            {
                p: 'Quants cubs hi veus?',
                r: 'És un efecte 3D, els cubs se’ls imagina la teva ment. Però són tot rombes! Només hi ha rombes de tres colors, amb angles de 60° i 120°.',
                dibuix: 'cubs',
                abans: true, // el dibuix es veu amb la solapa tancada
            },
        ],
        relacio: { dibuix: 'dins', punts: [{ frase: 'Tot quadrat és un rombe. Un rombe només serà un quadrat si té tots els angles rectes.' }] },
    },
    endevina: {
        endevinalles: [
            { diu: 'Tinc sempre els quatre costats iguals.', tret: 'costats', per: 'Un rombe té els quatre costats iguals, i el quadrat també ho compleix.' },
            { diu: 'Tinc sempre els quatre angles rectes.', tret: 'rectes', per: 'Els meus angles sempre fan 90°. Els del rombe poden fer, per exemple, 60° i 120° i 60° i 120°.' },
            { diu: 'Tinc sempre les diagonals perpendiculars.', tret: 'perpendiculars', per: 'Les diagonals d’un rombe sempre es tallen en angle recte, i en el quadrat també es compleix.' },
            {
                diu: 'Tinc sempre un angle de 60°.',
                altre: { nom: 'un triangle equilàter', gran: 'triangle', to: 'h-ambre' },
                val: ['N', 'V'], // un quadrat, mai; un rombe, de vegades
                per: 'Els meus tres angles fan 60°. Un rombe en pot tenir algun, però no sempre, i un quadrat no en té mai cap.',
            },
            { diu: 'Un rombe és un quadrat.', smm: true, ok: 1, per: 'Un rombe no sempre és quadrat. Ho serà només si té els angles de 90°.', dibuix: 'tresRombes' },
        ],
        final: {
            p: 'Cap endevinalla no era només del rombe. Per què?',
            r: 'Perquè tot quadrat és un rombe. El que compleixen sempre els rombes, també ho compleixen els quadrats.',
            dibuix: 'dins',
        },
    },
    explica: {
        model: 'Tots dos tenen els quatre costats iguals. El quadrat, a més, té els quatre angles rectes; el rombe pot no tenir-los.',
        vague: 'Amb això encara no ens distingeixes. Fixa’t en els costats, els angles o les diagonals.',
        relacio: { qui: 'B', diu: 'És veritat, tot quadrat és un rombe. I a mi, què em falta per ser un quadrat?' },
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            angle: 'angle angles angul anguls angulo angulos cantonada cantonades cantons esquina esquines',
            costat: 'costat costats lado lados',
            diagonal: 'diagonal diagonals diagonales',
            recte: 'recte rectes recto rectos 90',
            s360: '360',
            s180: '180',
            agut: 'agut aguts agudo agudos punxegut punxeguda punxeguts punxegudes tancat tancats tancades',
            obtus: 'obtus obtusos obert oberts oberta obertes',
            varia: 'variar varien canviar canvien obrir tancar moure',
            llarg: 'llarg llarga llargs llargues curt curta curts curtes',
            paralel: 'paralel paralels parallel parallels paralelos',
            perpendicular: 'perpendicular perpendiculars',
            paralelogram: 'paralelogram paralelograms parallelogram parallelograms paralelogramo',
            quadrilater: 'quadrilater quadrilaters cuadrilatero',
            oposat: 'oposat oposats opuestos',
            girat: 'girat girada inclinat inclinada tombat tombada rotat',
            visual: 'aixafat aplastat allargat estirat tort torta',
        },
        expressions: [
            ['90 graus', 'recte'], ['90 grados', 'recte'], ['de punta', 'girat'],
            ['iguals de dos en dos', 'dosendos'], ['iguals dos a dos', 'dosendos'], ['de dos en dos', 'dosendos'], ['dos a dos', 'dosendos'],
            ['fan el mateix', 'igual'], ['mesuren el mateix', 'igual'], ['mateix nombre de', 'igual'],
        ],
        noms: { angle: true, costat: 'compta', diagonal: true },
        adjs: { igual: true, diferent: true, recte: 'angle', agut: 'angle', obtus: 'angle', paralel: 'costat', perpendicular: 'diagonal', dosendos: true, oposat: true, gran: true, petit: true, llarg: true, varia: true, s360: 'angle', s180: 'angle', saltre: 'angle' },
        sols: { paralelogram: 1, quadrilater: 1 },
        temes: { angle: 'rectes', diagonal: 'diagonals' },
        compara: { angle: 'rectes', costat: 'costats', diagonal: 'diagonals' },
        ortografia: { '@A': 'quadrat', '@B': 'rombe', angle: 'angle', costat: 'costat', recte: 'recte', diagonal: 'diagonal' },
        escriptura: { cuadrat: 'quadrat', cuadrats: 'quadrats', quadrado: 'quadrat', cuadrado: 'quadrat', cuadrados: 'quadrats', rombo: 'rombe', rombos: 'rombes', rumbo: 'rombe', angul: 'angle', anguls: 'angles', angulo: 'angle', angulos: 'angles', lado: 'costat', lados: 'costats', recto: 'recte', rectos: 'rectes' },
        conceptes: {
            'angle:s360': ['suma', 1], 'angle:s180': ['suma', -1], 'angle:saltre': ['suma', -1], 'angle:4': ['suma', 1], 'angle:recte': ['rectes', 1], 'angle:igual': ['rectes', 1], 'angle:diferent': ['rectes', -1], 'angle:agut': ['rectes', -1], 'angle:obtus': ['rectes', -1],
            'angle:varia': ['rectes', -1], 'costat:perpendicular': ['rectes', 1], 'costat:llarg': ['costats', -1], 'diagonal:llarg': ['diagonals', -1],
            'angle:dosendos': ['rectes', -1], 'angle:oposat': ['rectes', -1, { A: null }], 'angle:gran': ['rectes', -1], 'angle:petit': ['rectes', -1],
            'costat:igual': ['costats', 1], 'costat:diferent': ['costats', -1], 'costat:varia': ['costats', -1], 'costat:dosendos': ['costats', -1], 'costat:4': ['quatre', 1], 'costat:paralel': ['paralels', 1], paralelogram: ['paralels', 1], quadrilater: ['quatre', 1],
            'diagonal:igual': ['diagonals', 1], 'diagonal:diferent': ['diagonals', -1], 'diagonal:gran': ['diagonals', -1], 'diagonal:perpendicular': ['perpendiculars', 1], 'diagonal:paralel': ['perpendiculars', -1],
            igualmida: ['diagonals', 1, { A: ['costats', 1] }], mesdunamida: ['diagonals', -1, { A: ['costats', -1] }],
        },
        // «quatre angles rectes» ja diu que n'hi ha quatre
        anula: { 'angle:oposat': ['angle:igual'], 'angle:recte': ['angle:4'], 'angle:igual': ['angle:4'], 'angle:diferent': ['angle:4'], 'angle:agut': ['angle:4'], 'angle:obtus': ['angle:4'] },
        confusions: [
            { si: function (r) { return r.mots.some(function (m) { return m.l === 'girat'; }); }, qui: 'A', diu: 'Si em gires, els meus angles continuen sent rectes. Per tant, continuo sent un quadrat. Com ens distingeixes, doncs?' },
            { si: function (r) { return r.relacio === 'B-es-A' && !r.af.length; }, qui: 'B', diu: 'No sempre soc un quadrat. De vegades em falta una cosa. Quina?' },
        ],
    },
});
