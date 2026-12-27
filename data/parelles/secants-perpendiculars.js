/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/secants-perpendiculars.js
 * ROL: La parella «Rectes perpendiculars i secants»: una taula de trets i els textos dels tres modes.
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
    id: 'secants-perpendiculars',
    titol: ['rectes perpendiculars', 'secants'],
    bloc: 'plana',
    cursos: ['1ESO'],
    inclusio: true, // A és un cas particular de B
    femeni: true,
    A: { nom: 'perpendicular', el: 'la perpendicular', del: 'de la perpendicular', El: 'La perpendicular', to: 'h-blau', gran: 'perpendicular', mini: 'perpendicular', formes: 'perpendicular perpendiculars perpendiculares perpendicula perpendiculas perpendicolar perpendicolars perpendicularment' },
    B: { nom: 'secant', el: 'la secant', del: 'de la secant', El: 'La secant', to: 'h-rosa', gran: 'secant', mini: 'secant', formes: 'secant secants secante secantes sencant sencants' },
    llibre: { text: 'Llibre de 1r, activitat 6.2', url: 'https://llibre.step-quiz.net/1eso.html#ud6-2' },
    trets: [
        { id: 'talla', val: ['S', 'S'], diu: 'tallo l’altra recta en un sol punt', nosaltres: 'tallem l’altra recta en un sol punt', pista: 'Mira quants punts tinc en comú amb l’altra recta.' },
        { id: 'quatre', val: ['S', 'S'], dins: ['iguals'], diu: 'formo quatre angles amb l’altra recta', nosaltres: 'formem quatre angles amb l’altra recta', pista: 'Compta els angles que formo.' },
        { id: 'oposats', val: ['S', 'S'], dins: ['iguals'], diu: 'formo angles que són iguals dos a dos', nosaltres: 'formem angles que són iguals dos a dos', pista: 'Compara els angles que tenen el vèrtex en comú.' },
        { id: 'suma', val: ['S', 'S'], diu: 'formo quatre angles que sumen 360°', nosaltres: 'formem quatre angles que sumen 360°', pista: 'Pensa que els quatre angles, junts, fan una volta sencera.' },
        { id: 'parallela', val: ['N', 'N'], diu: 'soc paral·lela a l’altra recta', nosaltres: 'som paral·leles a l’altra recta', nega: ['no soc paral·lela a l’altra recta', 'no soc paral·lela a l’altra recta'], pista: 'Mira quants punts tinc en comú amb l’altra recta.' },
        {
            id: 'recte',
            val: ['S', 'V'],
            diu: 'formo angles de 90° amb l’altra recta',
            nosaltres: 'formem angles de 90° amb l’altra recta',
            nega: 'puc formar angles que no siguin de 90°',
            nom: 'els angles',
            pregunta: 'Quins angles formo amb l’altra recta?',
            contra: 'I jo?',
            pista: 'Mesura els angles que formo.',
            matis: 'Però si són de 90°, també soc perpendicular.',
        },
        {
            id: 'iguals',
            val: ['S', 'V'],
            diu: 'formo quatre angles iguals',
            nosaltres: 'formem quatre angles iguals',
            nega: 'puc formar angles diferents',
            nom: 'els angles',
            pregunta: 'Com són els quatre angles que formo?',
            contra: 'I els meus?',
            pista: 'Compara els quatre angles que formo.',
            matis: 'Però si són tots quatre iguals, també soc perpendicular.',
        },
        {
            id: 'plec',
            val: ['S', 'V'],
            diu: 'poso l’altra recta a sobre d’ella mateixa quan doblegues el paper per on soc jo',
            nega: 'puc deixar l’altra recta en un altre lloc quan doblegues el paper per on soc jo',
            pregunta: 'Si doblegues el paper just per on soc jo, on queda l’altra recta?',
            contra: 'I si el doblegues per on soc jo?',
            pista: 'Imagina’t que doblegues el paper just per on soc jo.',
            matis: 'Però si queda a sobre d’ella mateixa, també soc perpendicular.',
        },
        {
            id: 'curt',
            val: ['S', 'V'],
            diu: 'soc el camí més curt per anar d’un punt a l’altra recta',
            nega: 'puc no ser el camí més curt per anar d’un punt a l’altra recta',
            pregunta: 'Soc el camí més curt per anar d’un punt a l’altra recta?',
            contra: 'I jo?',
            pista: 'Compara’m amb altres camins que surtin del mateix punt.',
            matis: 'Però si soc el més curt, també soc perpendicular.',
        },
    ],
    mira: {
        lema: 'Totes dues tallen una altra recta. Com podem distingir una recta perpendicular d’una recta secant?',
        cartes: [
            { text: 'Talla la recta grisa i hi forma quatre angles iguals. Cadascun d’ells fa 90°.', trets: ['recte', 'iguals'] },
            { text: 'Talla la recta grisa, però els angles no tenen per què ser de 90°. En aquest dibuix, dos angles fan 50° i els altres dos fan 130°.', trets: ['recte'] },
        ],
        comuns: [
            { text: 'Tallen l’altra recta en un sol punt i hi formen quatre angles.', tret: 'quatre' },
            {
                text: 'Una curiositat: si saps quant fa un dels quatre angles, ja saps quant fan els altres tres.',
                tret: 'oposats',
                perque: {
                    r: 'Si un angle fa 50°, els dos angles del costat fan 130°, perquè cadascun d’ells completa un angle pla, és a dir, de 180°. I l’angle del davant torna a fer 50°.',
                    dibuix: 'quatreAngles',
                },
            },
        ],
        repte: {
            dibuix: 'gira',
            titol: 'Fes girar la recta, com si fos l’agulla d’un rellotge, i observa què ocorre amb els quatre angles.',
            text: 'Mou el control fins que els quatre angles siguin iguals.',
            control: 'Angle',
            min: 15,
            max: 165,
            pas: 15,
            inici: 30,
            bo: [90],
            diu: 'Dos angles fan {a}° i els altres dos fan {b}°. Les dues rectes són secants, però no són perpendiculars, i ho pots veure perquè els angles són diferents.',
            fet: 'Ara els quatre angles són iguals, i cadascun d’ells fa 90°. En aquest cas, les dues rectes secants també són perpendiculars.',
        },
        solapes: [
            {
                p: 'Tenim un full de paper, però no tenim cap regle. Com podem fer dues rectes perpendiculars?',
                r: 'Doblega el full per on vulguis. Després, torna’l a doblegar de manera que el primer plec quedi a sobre d’ell mateix. Els dos plecs són perpendiculars, perquè els quatre angles que formen coincideixen i, per tant, són iguals.',
                dibuix: 'dosPlecs',
            },
            {
                p: 'Volem travessar un carrer pel camí més curt. En quina direcció hem de caminar?',
                r: 'En la direcció perpendicular a la vorera. Qualsevol altre camí recte és més llarg. Per exemple, si el camí forma un angle de 30° amb la vorera, és exactament el doble de llarg que quan forma 90°.',
                dibuix: 'carrer',
            },
        ],
        relacio: { dibuix: 'dinsSecants', punts: [{ frase: 'Dues rectes perpendiculars també són secants. Dues rectes secants només seran perpendiculars si formen un angle de 90°.' }] },
    },
    endevina: {
        endevinalles: [
            { diu: 'Tallo l’altra recta en un sol punt.', tret: 'talla', per: 'Dues rectes diferents no es poden tallar en dos punts, perquè per dos punts només passa una recta. Per tant, dues rectes secants, perpendiculars o no, es tallen en un sol punt.' },
            { diu: 'Formo quatre angles iguals amb l’altra recta.', tret: 'iguals', per: 'Els quatre angles, junts, fan una volta sencera, és a dir, 360°. Si són iguals, cadascun d’ells fa 90° i, per tant, les dues rectes són perpendiculars.' },
            {
                diu: 'Soc una recta que m’allargo en els dos sentits, però no tallo mai l’altra recta.',
                altre: { nom: 'una paral·lela', gran: 'parallela', to: 'h-verd' },
                per: 'Dues rectes paral·leles sempre són a la mateixa distància. En canvi, una recta secant s’acosta a l’altra recta fins que la talla.',
            },
            { diu: 'Si doblegues el paper just per on soc jo, l’altra recta queda a sobre d’ella mateixa.', tret: 'plec', per: 'Els angles de l’esquerra i els de la dreta són iguals i, per tant, les dues parts de l’altra recta coincideixen. En canvi, si els angles no són de 90°, les dues parts no coincideixen.' },
            { diu: 'En un full, dues rectes que són perpendiculars a una mateixa recta són perpendiculars entre elles.', smm: true, ok: 2, per: 'En un full, són paral·leles, com els travessers d’una escala. En canvi, a l’espai sí que poden ser perpendiculars. Fixa’t en les tres arestes que surten d’un vèrtex d’un cub.', dibuix: 'escala' },
        ],
        final: {
            p: 'A les 3 en punt, les dues agulles d’un rellotge són perpendiculars. Quantes vegades ho són en 12 hores?',
            r: 'No són 24 vegades, sinó 22. En 12 hores, l’agulla dels minuts atrapa l’agulla de les hores 11 vegades. Entre una vegada i la següent, les dues agulles formen un angle recte dues vegades.',
            dibuix: 'rellotge',
        },
    },
    explica: {
        model: 'Dues rectes són secants si es tallen en un punt. Són perpendiculars si, a més, formen un angle de 90°.',
        vague: 'Amb això encara no ens distingeixes. Fixa’t en els quatre angles que formem amb l’altra recta.',
        relacio: { qui: 'B', diu: 'És veritat, tota recta perpendicular a una altra també és secant. I a mi, què em falta per ser perpendicular?' },
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            angle: 'angle angles angul anguls angulo angulos cantonada cantonades',
            talla: 'talla tallen tallar tallin tallem creua creuen creuar creuin encreuen encreua cruzan cruza cortan corta interseca intersequen intersecten interseccio toquen toca troben ajunten',
            parallela: 'parallela paralleles parallel parallels paralelas paralela paralel paralels',
            angrecte: '90',
            agut: 'agut aguts aguda agudes agudo agudos',
            obtus: 'obtus obtusos obtusa obtusos',
            inclinat: 'inclinat inclinada inclinades inclinats torta tortes tort torts biaix esbiaixada esbiaixades oblicua obliques obliqua',
            orienta: 'horitzontal horitzontals vertical verticals horizontal',
            creu: 'creu creus',
            altresgraus: '10 15 20 25 30 35 40 45 50 55 60 65 70 75 80 85 95 100 105 110 115 120 125 130 135 140 145 150 160 170 180',
        },
        expressions: [
            ['a mes', '@COM'], ['angle recte', 'angrecte'], ['angles rectes', 'angrecte'], ['90 graus', 'angrecte'], ['angulo recto', 'angrecte'], ['angulos rectos', 'angrecte'], ['graus', ''],
            ['quatre angles rectes', 'angrecte'], ['4 angles rectes', 'angrecte'], ['quatre angles de 90', 'angrecte'], ['4 angles de 90', 'angrecte'], ['un angle recte', 'angrecte'], ['angle de 90', 'angrecte'], ['angles de 90', 'angrecte'], ['angle de 90 graus', 'angrecte'], ['angles de 90 graus', 'angrecte'],
            ['iguals dos a dos', 'dosados'], ['iguals de dos en dos', 'dosados'], ['dos a dos', 'dosados'], ['de dos en dos', 'dosados'], ['quatre angles iguals', 'quatreiguals'], ['4 angles iguals', 'quatreiguals'], ['tots els angles iguals', 'quatreiguals'], ['els angles iguals', 'quatreiguals'], ['angles son iguals', 'quatreiguals'], ['quatre angles son iguals', 'quatreiguals'], ['4 angles son iguals', 'quatreiguals'],
            ['si no son perpendiculars', ''], ['si no es perpendicular', ''], ['quan no son perpendiculars', ''], ['que no son perpendiculars', ''], ['que no siguin perpendiculars', ''],
            ['qualsevol angle', 'qualsevol'], ['qualssevol angle', 'qualsevol'], ['un angle qualsevol', 'qualsevol'], ['l angle que vulguin', 'qualsevol'], ['l angle que vulguis', 'qualsevol'], ['de qualsevol manera', 'qualsevol'], ['com vulguin', 'qualsevol'], ['com sigui', 'qualsevol'], ['angle diferent de 90', 'qualsevol'], ['angles diferents de 90', 'qualsevol'], ['angle diferent de 90 graus', 'qualsevol'], ['un altre angle', 'qualsevol'], ['altres angles', 'qualsevol'], ['qualsevol inclinacio', 'qualsevol'],
            ['no coincideixen en cap punt', 'nopunt'], ['estan separades', 'nopunt'], ['no tenen cap punt en comu', 'nopunt'], ['no te cap punt en comu', 'nopunt'], ['cap punt en comu', 'nopunt'], ['sense cap punt en comu', 'nopunt'],
            ['menys de 90', 'altresgraus'], ['menys de 90 graus', 'altresgraus'], ['mes de 90', 'altresgraus'], ['mes de 90 graus', 'altresgraus'], ['noranta graus', 'angrecte'], ['noranta', 'angrecte'], ['un sol punt', 'unpunt'], ['en un punt', 'unpunt'], ['un punt en comu', 'unpunt'], ['un unic punt', 'unpunt'], ['1 punt', 'unpunt'], ['un punt', 'unpunt'], ['dos punts', 'mespunts'], ['2 punts', 'mespunts'], ['mes d un punt', 'mespunts'], ['diversos punts', 'mespunts'], ['dues vegades', 'mespunts'], ['2 vegades', 'mespunts'], ['dos cops', 'mespunts'], ['mes d una vegada', 'mespunts'], ['no formen angles', 'capangle'], ['no formen cap angle', 'capangle'], ['no forma cap angle', 'capangle'], ['no fan angles', 'capangle'], ['no fan cap angle', 'capangle'],
            ['la mateixa direccio', 'parallela'], ['mateixa direccio', 'parallela'], ['no es tallen', 'no talla'], ['forma de creu', 'creu'], ['en creu', 'creu'], ['forma de x', 'equis'], ['com una x', 'equis'], ['una x', 'equis'], ['forma de t', 'creu'], ['forma de l', 'creu'],
            ['a sobre d ella mateixa', 'plec'], ['a sobre de si mateixa', 'plec'], ['cami mes curt', 'curt'], ['distancia mes curta', 'curt'], ['el mes curt', 'curt'], ['altra recta', ''], ['l altra recta', ''], ['una altra recta', ''], ['una altra', ''], ['altre recta', ''],
        ],
        noms: { angle: 'compta' },
        verbs: { talla: 1 },
        adjs: { igual: true, diferent: true, agut: 'angle', obtus: 'angle' },
        sols: { talla: 1, parallela: 1, angrecte: 1, quatreiguals: 1, qualsevol: 1, unpunt: 1, mespunts: 1, inclinat: 1, orienta: 1, creu: 1, equis: 1, curt: 1, altresgraus: 1, capangle: 1, nopunt: 1, dosados: 1, plec: 1 },
        temes: { angle: 'recte' },
        compara: { angle: 'recte' },
        ortografia: { '@A': 'perpendicular', '@B': 'secant', angle: 'angle', parallela: 'paral·lela' },
        escriptura: { angul: 'angle', anguls: 'angles', angulo: 'angle', angulos: 'angles', secante: 'secant', secantes: 'secants', perpendiculares: 'perpendiculars', paralela: 'paral·lela', paralelas: 'paral·leles' },
        conceptes: {
            nopunt: ['talla', -1], talla: ['talla', 1], unpunt: ['talla', 1], mespunts: ['talla', -1], parallela: ['parallela', 1], angrecte: ['recte', 1], quatreiguals: ['iguals', 1], qualsevol: ['recte', -1, { A: ['recte', -1] }], altresgraus: ['recte', -1, { AB: null, null: null }], inclinat: ['recte', -1, { AB: null }], creu: ['recte', 1, { B: null, AB: null }], curt: ['curt', 1],
            plec: ['plec', 1], dosados: ['oposats', 1], capangle: ['quatre', -1], 'angle:4': ['quatre', 1], 'angle:diferent': ['iguals', -1], 'angle:igual': ['iguals', 1], 'angle:agut': ['recte', -1], 'angle:obtus': ['recte', -1],
        },
        anula: { unpunt: ['talla'], mespunts: ['talla'], quatreiguals: ['angle:igual', 'angle:4'], angrecte: ['angle:4', 'angle:igual'], qualsevol: ['angle:diferent', 'angrecte'] },
        confusions: [
            { si: function (r) { return r.mots.some(function (m) { return m.l === 'orienta'; }); }, qui: 'A', diu: 'No té per què haver-hi una recta vertical i una d’horitzontal. Què passa si gires el full?' },
            { si: function (r, t) { return /rectes que es (tallen|creuen|troben|toquen) (sempre )?s[oó]n (sempre )?perpendiculars/i.test(t) && !/\bno\b/i.test(t); }, qui: 'B', diu: 'Jo també tallo l’altra recta, i no sempre soc perpendicular. Què em pot faltar?' },
            { si: function (r) { return r.relacio === 'B-es-A' && !r.af.length; }, qui: 'B', diu: 'No sempre soc perpendicular. De vegades em falta una cosa. Quina?' },
        ],
    },
});
