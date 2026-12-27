/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/quadrat-rectangle.js
 * ROL: La parella «Quadrat i rectangle»: una taula de trets i els textos dels tres modes.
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
    id: 'quadrat-rectangle',
    bloc: 'plana',
    cursos: ['2ESO'],
    inclusio: true, // A és un cas particular de B
    A: { nom: 'quadrat', el: 'el quadrat', del: 'del quadrat', El: 'El quadrat', to: 'h-blau', gran: 'quadratMides', mini: 'quadrat', formes: 'quadrat quadrats cuadrat cuadrats quadrado cuadrado cuadrados' },
    B: { nom: 'rectangle', el: 'el rectangle', del: 'del rectangle', El: 'El rectangle', to: 'h-vermell', gran: 'rectangle', mini: 'rectangle', formes: 'rectangle rectangles rectangulo rectangulos rectangel rectangels ractangle' },
    llibre: { text: 'Llibre de 2n, activitat 5.1', url: 'https://llibre.step-quiz.net/2eso.html#ud5-1' },
    trets: [
        { id: 'quatre', val: ['S', 'S'], dins: ['costats', 'oposats'], diu: 'tinc quatre costats', pista: 'Compta’m els costats.' },
        { id: 'suma', val: ['S', 'S'], dins: ['rectes'], diu: 'tinc quatre angles que sumen 360°', pista: 'Suma els angles d’un quadrilàter qualsevol.' },
        { id: 'rectes', val: ['S', 'S'], diu: 'tinc els quatre angles rectes', nom: 'els angles', pista: 'Fixa’t bé en els meus angles.' },
        { id: 'oposats', val: ['S', 'S'], dins: ['costats'], diu: 'tinc els costats oposats iguals', pista: 'Compara’m els costats oposats.' },
        { id: 'paralels', val: ['S', 'S'], diu: 'tinc els costats oposats paral·lels', pista: 'Fixa’t bé en els meus costats oposats.' },
        { id: 'diagonals', val: ['S', 'S'], diu: 'tinc les dues diagonals iguals', pista: 'Mesura’m les dues diagonals.' },
        {
            id: 'costats',
            val: ['S', 'V'],
            diu: 'tinc els quatre costats iguals',
            nega: 'puc tenir dos costats més llargs que els altres dos',
            nom: 'els costats',
            pregunta: 'Com són els meus costats?',
            contra: 'I els meus?',
            pista: 'Fixa’t bé en els meus costats.',
            matis: 'Però si els tinc tots iguals, també soc un quadrat.',
        },
        {
            id: 'perpendiculars',
            val: ['S', 'V'],
            diu: 'tinc les diagonals perpendiculars',
            nega: 'puc no tenir les diagonals perpendiculars',
            pregunta: 'Quin angle formen les meves diagonals?',
            contra: 'I les meves?',
            pista: 'Mira l’angle que formen les meves diagonals.',
            matis: 'Però si les tinc perpendiculars, també soc un quadrat.',
        },
        {
            id: 'eixos',
            val: ['S', 'V'],
            diu: 'tinc quatre eixos de simetria',
            nega: 'puc tenir només dos eixos de simetria',
            nom: 'els eixos de simetria',
            pregunta: 'Quants eixos de simetria tinc?',
            pista: 'Pensa de quantes maneres diferents em pots doblegar per la meitat, de manera que els costats encaixin bé.',
            matis: 'Però si en tinc quatre, també soc un quadrat.',
        },
        {
            id: 'unamida',
            val: ['S', 'V'],
            diu: 'necessito una sola mida per calcular l’àrea',
            nega: 'puc necessitar dues mides per calcular l’àrea',
            pregunta: 'Quantes mides necessites per calcular la meva àrea?',
            contra: 'I la meva?',
            pista: 'Pensa si tots els meus costats són iguals.',
            matis: 'Però si en tinc prou amb una, també soc un quadrat.',
        },
    ],
    mira: {
        lema: 'Tots dos tenen els quatre angles rectes. Com podem distingir un quadrat d’un rectangle?',
        cartes: [
            { text: 'Té els quatre costats iguals. Per tant, en tens prou amb la mida d’un costat per dibuixar-lo.', trets: ['costats', 'unamida'] },
            { text: 'Els costats d’un rectangle no tenen per què ser tots de la mateixa longitud. En aquest rectangle n’hi ha dos de 6 cm i dos de 4 cm.', trets: ['costats'] },
        ],
        comuns: [
            { text: 'Els costats oposats sempre són iguals i paral·lels.', tret: 'oposats' },
            {
                text: 'Una curiositat: les seves dues diagonals sempre mesuren el mateix.',
                tret: 'diagonals',
                perque: {
                    r: 'Si doblegues un rectangle de paper per la meitat, les dues diagonals coincideixen. Per tant, mesuren el mateix. Un quadrat també és un rectangle i, per això, també ho compleix.',
                    dibuix: 'plegDiagonals',
                },
            },
        ],
        repte: {
            dibuix: 'estira',
            titol: 'Estira el rectangle i observa l’angle que formen les diagonals.',
            text: 'L’altura sempre fa 4 cm. Mou el control fins que les dues diagonals siguin perpendiculars.',
            control: 'Base',
            min: 2,
            max: 8,
            pas: 1,
            inici: 7,
            bo: [4],
            diu: 'Les diagonals formen angles d’uns {a}° i {b}°. És un rectangle, però no és un quadrat, i ho pots veure perquè té costats diferents: dos fan 4 cm i els altres dos fan {c} cm.',
            fet: 'Ara les diagonals són perpendiculars i els quatre costats fan 4 cm. Per tant, és un quadrat.',
        },
        solapes: [
            {
                p: 'Quants quadrats hi ha en aquesta quadrícula? I quants rectangles?',
                r: 'Hi ha 5 quadrats: quatre de petits i un de gran. De rectangles, n’hi ha 9: aquests 5 quadrats, que també són rectangles, i 4 rectangles més, cada un format per dos quadrats petits.',
                dibuix: 'quadricula',
                abans: true, // el dibuix es veu amb la solapa tancada
            },
            {
                p: 'Tens un marc amb els costats oposats iguals. Com pots saber, només amb una cinta mètrica, si els angles són rectes?',
                r: 'Mesura les dues diagonals. Si mesuren el mateix, els quatre angles són rectes i el marc és un rectangle. Si una diagonal és més llarga que l’altra, cap angle no és recte.',
                dibuix: 'marc',
            },
        ],
        relacio: { dibuix: 'dinsRectangles', punts: [{ frase: 'Tot quadrat també és un rectangle. Un rectangle només serà un quadrat si té els quatre costats iguals.' }] },
    },
    endevina: {
        endevinalles: [
            { diu: 'Tinc sempre els quatre angles rectes.', tret: 'rectes', per: 'Un rectangle té els quatre angles rectes, i en el quadrat també es compleix.' },
            { diu: 'Les meves dues diagonals sempre són perpendiculars.', tret: 'perpendiculars', per: 'Les diagonals d’un rectangle sempre mesuren el mateix, però només són perpendiculars si els quatre costats són iguals. En aquest cas, el rectangle és també un quadrat.' },
            {
                diu: 'Tinc dos angles rectes, però els altres dos no ho són.',
                altre: { nom: 'un trapezi rectangle', gran: 'trapeziRectangle', to: 'h-taronja' },
                per: 'Al meu nom hi ha la paraula «rectangle» perquè tinc angles rectes, però només en tinc dos. Un rectangle té els quatre angles rectes.',
            },
            { diu: 'Si em doblegues per una diagonal, les dues meitats coincideixen.', tret: 'eixos', per: 'Les meves dues diagonals són eixos de simetria. En canvi, si doblegues un full DIN A4 per una diagonal, les dues meitats no coincideixen. Prova-ho!' },
            { diu: 'Un quadrat és un rectangle.', smm: true, ok: 0, per: 'Un rectangle és un quadrilàter que té els quatre angles rectes, i un quadrat sempre els té. Per tant, tot quadrat també és un rectangle.', dibuix: 'tresRectangles' },
        ],
        final: {
            p: 'Tens un full rectangular i en vols treure un quadrat, però no tens regle. Com ho pots fer?',
            r: 'Doblega una cantonada fins que el costat curt quedi a sobre del costat llarg, i retalla el tros que sobra. Surt un quadrat, perquè els quatre costats fan el mateix que el costat curt del full.',
            dibuix: 'plegFull',
        },
    },
    explica: {
        model: 'Tots dos tenen els quatre angles rectes. El quadrat, a més, té els quatre costats iguals; en canvi, el rectangle pot tenir dos costats més llargs que els altres dos.',
        vague: 'Amb això encara no ens distingeixes. Fixa’t en els costats o en l’angle que formen les diagonals.',
        relacio: { qui: 'B', diu: 'És veritat, tot quadrat també és un rectangle. I a mi, què em falta per ser un quadrat?' },
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            angle: 'angle angles angul anguls angulo angulos cantonada cantonades cantons esquina esquines vertex vertexs',
            costat: 'costat costats lado lados aresta arestes',
            diagonal: 'diagonal diagonals diagonales',
            eix: 'eix eixos ejes eje',
            mida: 'mida mides mesura mesures dimensio dimensions',
            recte: 'recte rectes recto rectos 90',
            s360: '360',
            s180: '180',
            agut: 'agut aguts agudo agudos',
            obtus: 'obtus obtusos obert oberts',
            llarg: 'llarg llarga llargs llargues curt curta curts curtes largos cortos',
            allargat: 'allargat allargada allargats estirat estirada estirats alargado estret estreta aixafat aixafada',
            paralel: 'paralel paralels parallel parallels paralelos',
            perpendicular: 'perpendicular perpendiculars perpendicularment',
            paralelogram: 'paralelogram paralelograms parallelogram parallelograms paralelogramo',
            quadrilater: 'quadrilater quadrilaters cuadrilatero',
            girat: 'girat girada girats rotat',
            regular: 'regular regulars',
        },
        expressions: [
            ['90 graus', 'recte'], ['90 grados', 'recte'], ['360 graus', 's360'], ['180 graus', 's180'],
            ['formen quatre angles rectes', 'perpendicular'], ['formen quatre angles de 90 graus', 'perpendicular'], ['formen quatre angles iguals', 'perpendicular'], ['formen 4 angles rectes', 'perpendicular'], ['formen 4 angles de 90 graus', 'perpendicular'], ['formen 4 angles iguals', 'perpendicular'], ['fan quatre angles rectes', 'perpendicular'], ['fan quatre angles de 90 graus', 'perpendicular'], ['fan quatre angles iguals', 'perpendicular'], ['fan 4 angles rectes', 'perpendicular'], ['fan 4 angles de 90 graus', 'perpendicular'], ['fan 4 angles iguals', 'perpendicular'],
            ['es tallen en angle recte', 'perpendicular'], ['es creuen en angle recte', 'perpendicular'], ['formen un angle recte', 'perpendicular'], ['formen angles rectes', 'perpendicular'], ['formen angles de 90 graus', 'perpendicular'], ['formen un angle de 90 graus', 'perpendicular'], ['formen 90 graus', 'perpendicular'], ['es tallen formant un angle recte', 'perpendicular'], ['es tallen formant angles rectes', 'perpendicular'],
            ['nomes te iguals els costats oposats', 'mesdunamida'], ['nomes te iguals els oposats', 'mesdunamida'], ['nomes son iguals els costats oposats', 'mesdunamida'], ['nomes son iguals els oposats', 'mesdunamida'], ['nomes els costats oposats', 'mesdunamida'], ['nomes els oposats', 'mesdunamida'],
            ['dos costats llargs i dos curts', 'mesdunamida'], ['dos costats llargs i dos de curts', 'mesdunamida'], ['2 costats llargs i 2 curts', 'mesdunamida'], ['2 costats llargs i 2 de curts', 'mesdunamida'], ['dos llargs i dos curts', 'mesdunamida'], ['dos de llargs i dos de curts', 'mesdunamida'], ['dos costats grans i dos petits', 'mesdunamida'], ['dos costats grans i dos de petits', 'mesdunamida'], ['dos costats mes llargs', 'mesdunamida'], ['2 costats mes llargs', 'mesdunamida'], ['dos costats mes grans', 'mesdunamida'], ['2 costats mes grans', 'mesdunamida'], ['dos costats mes curts', 'mesdunamida'], ['dos costats mes petits', 'mesdunamida'],
            ['la base i l altura iguals', 'igualmida'], ['la base i l altura son iguals', 'igualmida'], ['la base igual que l altura', 'igualmida'], ['la base es igual que l altura', 'igualmida'], ['la base i l altura diferents', 'mesdunamida'], ['la base i l altura son diferents', 'mesdunamida'], ['la base mes llarga que l altura', 'mesdunamida'], ['la base es mes llarga que l altura', 'mesdunamida'],
            ['diferent de l altura', 'mesdunamida'], ['diferent que l altura', 'mesdunamida'], ['diferent a l altura', 'mesdunamida'], ['mes llarga que l altura', 'mesdunamida'], ['mes gran que l altura', 'mesdunamida'], ['mes curta que l altura', 'mesdunamida'], ['mes petita que l altura', 'mesdunamida'], ['igual que l altura', 'igualmida'], ['igual a l altura', 'igualmida'], ['la mateixa que l altura', 'igualmida'],
            ['iguals de dos en dos', 'dosendos'], ['iguals dos a dos', 'dosendos'], ['de dos en dos', 'dosendos'], ['dos a dos', 'dosendos'],
            ['allargues un quadrat', '@B allargat'], ['allargues el quadrat', '@B allargat'], ['estires un quadrat', '@B allargat'], ['estires el quadrat', '@B allargat'], ['allargant un quadrat', '@B allargat'], ['estirant un quadrat', '@B allargat'],
            ['la base i l altura del quadrat son iguals', '@A igualmida'], ['la base i l altura del rectangle son diferents', '@B mesdunamida'], ['la base i l altura del rectangle no son iguals', '@B mesdunamida'],
            ['mateix nombre de costats', 'quatrecostats'], ['mateix nombre d angles', 'quatrecostats'],
            ['costats oposats', 'oposats'], ['costats contraris', 'oposats'], ['costats de davant', 'oposats'],
            ['fan el mateix', 'igual'], ['mesuren el mateix', 'igual'], ['mesuren igual', 'igual'], ['mateixa mida', 'igual'], ['mateixa mesura', 'igual'], ['mateixa longitud', 'igual'], ['mateixa llargada', 'igual'], ['igual de llargs', 'igual'], ['igual de llargues', 'igual'], ['igual de grans', 'igual'],
            // doblegar per la meitat: cada manera és un eix de simetria
            ['de quatre maneres', 'quatre eix'], ['de 4 maneres', 'quatre eix'], ['de tres maneres', 'tres eix'], ['de 3 maneres', 'tres eix'], ['de dues maneres', 'dos eix'], ['de 2 maneres', 'dos eix'], ['d una manera', 'un eix'], ['d una sola manera', 'un eix'], ['nomes d una', 'nomes un eix'], ['nomes de dues', 'nomes dos eix'], ['nomes de 2', 'nomes dos eix'], ['de cap manera', 'cap eix'],
            ['canviar nomes un costat', ''], ['canviar un costat', ''], ['canviar un sol costat', ''], ['nomes te dos costats paralels', 'unparell'], ['nomes te dos costats parallels', 'unparell'], ['nomes te 2 costats paralels', 'unparell'], ['nomes dos costats paralels', 'unparell'], ['nomes dos costats parallels', 'unparell'],
            ['costat per costat', 'unamida'], ['costat al quadrat', 'unamida'], ['nomes cal saber un costat', 'unamida'], ['nomes necessites un costat', 'unamida'], ['nomes necessites saber un costat', 'unamida'], ['nomes has de saber un costat', 'unamida'], ['base per altura', 'duesmides'], ['base per l altura', 'duesmides'], ['llargada per amplada', 'duesmides'], ['llarg per ample', 'duesmides'], ['cal saber la base i l altura', 'duesmides'], ['necessites la base i l altura', 'duesmides'],
            ['doblegar per la diagonal', 'eixdiagonal'], ['doblegar per una diagonal', 'eixdiagonal'], ['doblegues per la diagonal', 'eixdiagonal'], ['doblegues per una diagonal', 'eixdiagonal'], ['doblega per la diagonal', 'eixdiagonal'], ['doblegat per la diagonal', 'eixdiagonal'], ['diagonals son eixos de simetria', 'eixdiagonal'], ['diagonals com a eixos de simetria', 'eixdiagonal'],
        ],
        costats: 4,
        duesMides: 'mesdunamida',
        noms: { angle: true, costat: 'compta', diagonal: true, eix: 'compta', mida: 'compta', oposats: true },
        adjs: { igual: true, diferent: true, recte: 'angle', agut: 'angle', obtus: 'angle', paralel: 'costat', perpendicular: 'diagonal', dosendos: 'costat', gran: true, petit: true, llarg: 'costat', s360: 'angle', s180: 'angle', saltre: 'angle' },
        sols: { paralelogram: 1, quadrilater: 1, quatrecostats: 1, allargat: 1, unamida: 1, duesmides: 1, eixdiagonal: 1, unparell: 1, regular: 1 },
        temes: { costat: 'costats', diagonal: 'perpendiculars', eix: 'eixos', mida: 'costats' },
        compara: { angle: 'rectes', costat: 'costats', eix: 'eixos' },
        ortografia: { '@A': 'quadrat', '@B': 'rectangle', angle: 'angle', costat: 'costat', recte: 'recte', diagonal: 'diagonal' },
        escriptura: { cuadrat: 'quadrat', cuadrats: 'quadrats', quadrado: 'quadrat', cuadrado: 'quadrat', cuadrados: 'quadrats', rectangulo: 'rectangle', rectangulos: 'rectangles', rectangel: 'rectangle', rectangels: 'rectangles', ractangle: 'rectangle', angul: 'angle', anguls: 'angles', angulo: 'angle', angulos: 'angles', lado: 'costat', lados: 'costats', recto: 'recte', rectos: 'rectes' },
        conceptes: {
            'angle:recte': ['rectes', 1], 'angle:igual': ['rectes', 1], 'angle:diferent': ['rectes', -1], 'angle:agut': ['rectes', -1], 'angle:obtus': ['rectes', -1], 'angle:gran': ['rectes', -1], 'angle:petit': ['rectes', -1], 'angle:dosendos': ['rectes', -1], 'angle:4': ['suma', 1], 'angle:s360': ['suma', 1], 'angle:s180': ['suma', -1], 'angle:saltre': ['suma', -1],
            'costat:igual': ['costats', 1], 'costat:diferent': ['costats', -1], 'costat:llarg': ['costats', -1], 'costat:gran': ['costats', -1], 'costat:petit': ['costats', -1], 'costat:dosendos': ['costats', -1, { A: ['oposats', 1], AB: ['oposats', 1] }], 'costat:4': ['quatre', 1], 'costat:paralel': ['paralels', 1], 'costat:perpendicular': ['rectes', 1],
            'oposats:igual': ['oposats', 1], 'oposats:diferent': ['oposats', -1], 'oposats:paralel': ['paralels', 1], quatrecostats: ['quatre', 1], unparell: ['paralels', -1], paralelogram: ['paralels', 1], quadrilater: ['quatre', 1], allargat: ['costats', -1], regular: ['costats', 1], igualmida: ['costats', 1], mesdunamida: ['costats', -1],
            'diagonal:igual': ['diagonals', 1], 'diagonal:diferent': ['diagonals', -1], 'diagonal:llarg': ['diagonals', -1], 'diagonal:gran': ['diagonals', -1], 'diagonal:petit': ['diagonals', -1], 'diagonal:perpendicular': ['perpendiculars', 1], 'diagonal:recte': ['perpendiculars', 1],
            'eix:4': ['eixos', 1], 'eix:2': ['eixos', -1], eixdiagonal: ['eixos', 1],
            unamida: ['unamida', 1], duesmides: ['unamida', -1, { A: null }], 'mida:1': ['unamida', 1], 'mida:2': ['unamida', -1, { A: null }], 'mida:igual': ['costats', 1], 'mida:diferent': ['costats', -1],
        },
        // «quatre angles rectes» ja diu que n'hi ha quatre
        anula: { 'angle:recte': ['angle:4'], 'angle:igual': ['angle:4'], 'angle:diferent': ['angle:4'], 'costat:igual': ['costat:4'], mesdunamida: ['costat:llarg', 'costat:gran', 'costat:petit', 'oposats:igual'], duesmides: ['mida:2'], unamida: ['mida:1'] },
        confusions: [
            { si: function (r) { return r.mots.some(function (m) { return m.l === 'girat'; }); }, qui: 'B', diu: 'Si em gires, continuo sent el mateix rectangle, perquè els meus costats i els meus angles no canvien. Com ens distingeixes, doncs?' },
            { si: function (r) { return r.relacio === 'B-es-A' && !r.af.length; }, qui: 'B', diu: 'No sempre soc un quadrat. De vegades em falta una cosa. Quina?' },
            {
                ver: 'mig',
                si: function (r, t) { return /\bm[eé]s (gran|petit)s?\b/i.test(t) && !/costat|diagonal|base|altura|lado|\bangles?\b/i.test(t); },
                qui: 'AB',
                diu: 'Això no ens distingeix: un quadrat pot ser enorme, i un rectangle pot ser molt petit. Com són els nostres costats?',
            },
        ],
    },
});
