/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/iguals-semblants.js
 * ROL: La parella «Figures iguals i semblants»: una taula de trets i els textos dels tres modes.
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
    id: 'iguals-semblants',
    titol: ['figures iguals', 'semblants'],
    bloc: 'plana',
    cursos: ['2ESO'],
    inclusio: true, // A és un cas particular de B
    femeni: true,
    A: { nom: 'figura igual', el: 'la figura igual', del: 'de la figura igual', El: 'La figura igual', to: 'h-rosa', gran: 'igual', mini: 'igual', formes: 'igual iguals iguales' },
    B: { nom: 'figura semblant', el: 'la figura semblant', del: 'de la figura semblant', El: 'La figura semblant', to: 'h-indi', gran: 'semblant', mini: 'semblant', formes: 'semblant semblants semejante semejantes semblan semblans' },
    llibre: { text: 'Llibre de 2n, activitat 5.3', url: 'https://llibre.step-quiz.net/2eso.html#ud5-3' },
    trets: [
        { id: 'forma', val: ['S', 'S'], diu: 'tinc la mateixa forma que l’original', nom: 'la forma', pista: 'Compara la meva forma amb la de l’original.' },
        { id: 'angles', val: ['S', 'S'], diu: 'tinc els mateixos angles que l’original', nom: 'els angles', pista: 'Compara els meus angles amb els de l’original.' },
        { id: 'proporcio', val: ['S', 'S'], dins: ['costats'], diu: 'tinc els costats proporcionals als de l’original', pista: 'Divideix cada un dels meus costats entre el costat corresponent de l’original.' },
        { id: 'girada', val: ['S', 'S'], possible: true, diu: 'puc estar girada', nosaltres: 'podem estar girades', pista: 'Gira el full i torna’m a mirar.' },
        {
            id: 'mida',
            val: ['S', 'V'],
            diu: 'tinc la mateixa mida que l’original',
            nega: 'puc ser més gran o més petita que l’original',
            nom: 'la mida',
            pregunta: 'Quina mida tinc, si em compares amb l’original?',
            contra: 'I jo?',
            pista: 'Compara la meva mida amb la de l’original.',
            matis: 'Però si tinc la mateixa mida, també soc igual que l’original.',
        },
        {
            id: 'costats',
            val: ['S', 'V'],
            diu: 'tinc els costats de la mateixa longitud que els de l’original',
            nega: 'puc tenir els costats més llargs o més curts que els de l’original',
            nom: 'els costats',
            pregunta: 'Quant fan els meus costats, si els compares amb els de l’original?',
            contra: 'I els meus?',
            pista: 'Compara els meus costats amb els de l’original.',
            matis: 'Però si fan el mateix, també soc igual que l’original.',
        },
        {
            id: 'area',
            val: ['S', 'V'],
            diu: 'tinc la mateixa àrea que l’original',
            nega: 'puc tenir una àrea diferent de la de l’original',
            nom: 'l’àrea',
            pregunta: 'Quina àrea tinc, si em compares amb l’original?',
            contra: 'I jo?',
            pista: 'Compara la meva àrea amb la de l’original.',
            matis: 'Però si tinc la mateixa àrea, també soc igual que l’original.',
        },
        {
            id: 'encaixa',
            val: ['S', 'V'],
            diu: 'encaixo exactament a sobre de l’original',
            nega: 'puc no encaixar a sobre de l’original',
            pregunta: 'Què passa si em retalles i em poses a sobre de l’original?',
            contra: 'I jo?',
            pista: 'Imagina’t que em retalles i em poses a sobre de l’original.',
            matis: 'Però si hi encaixo, també soc igual que l’original.',
        },
    ],
    mira: {
        lema: 'Totes dues tenen la mateixa forma que la figura original. Com podem distingir una figura igual d’una figura semblant?',
        cartes: [
            { text: 'Té la mateixa forma i la mateixa mida que l’original, que és el triangle gris. Per això, si la gires, hi encaixa exactament a sobre.', trets: ['mida', 'encaixa'] },
            { text: 'Té la mateixa forma que l’original, però no té per què tenir la mateixa mida. En aquest dibuix, cada costat fa el doble que el de l’original.', trets: ['mida'] },
        ],
        comuns: [
            { text: 'Tenen els mateixos angles que la figura original.', tret: 'angles' },
            { text: 'Una curiositat: tots els quadrats tenen quatre angles de 90° i quatre costats iguals. Per tant, tots ells són semblants entre si. És impossible dibuixar dos quadrats que NO siguin semblants.', tret: 'proporcio' },
        ],
        repte: {
            dibuix: 'zoom',
            titol: 'Canvia la mida de la còpia, com si fessis una fotocòpia, i observa què ocorre amb els costats i amb els angles.',
            text: 'Mou el control fins que la còpia sigui igual que l’original.',
            control: 'Mida',
            min: 50,
            max: 200,
            pas: 25,
            inici: 150,
            bo: [100],
            diu: 'Els costats de la còpia fan {a} cm, {b} cm i {c}. Els angles no han canviat. És una figura semblant a l’original, però no és igual, i ho pots veure perquè té una altra mida.',
            fet: 'Ara els costats de la còpia també fan 3 cm, 4 cm i 5 cm. En aquest cas, la còpia és igual que l’original, i també continua sent semblant. Seria com fer una fotocòpia exactament al 100 %: la mida no canvia.',
        },
        solapes: [
            {
                p: 'Tenim una foto de 3 cm × 2 cm i l’estirem només cap als costats. La foto nova és semblant a l’original?',
                r: 'No. L’amplada ara fa el doble i, en canvi, l’altura no ha canviat. Per això, el sol ja no és una circumferència: s’ha transformat en una el·lipse. Perquè la foto nova sigui semblant, l’altura també ha de fer el doble.',
                dibuix: 'foto',
            },
            {
                p: 'Unim els punts migs dels tres costats d’un triangle. Com són els quatre triangles que surten?',
                r: 'Els quatre triangles són iguals entre si. En canvi, si comparem un triangle petit amb el triangle original, veiem que són figures semblants, però no iguals.',
                dibuix: 'puntsMigs',
            },
        ],
        relacio: { dibuix: 'dinsSemblants', punts: [{ frase: 'Dues figures iguals també són semblants. Dues figures semblants només seran iguals si tenen la mateixa mida.' }] },
    },
    endevina: {
        endevinalles: [
            { diu: 'Tinc els mateixos angles que l’original.', tret: 'angles', per: 'Quan ampliem o reduïm una figura, canvia la longitud dels costats, però no canvien els angles. Per això la forma continua sent la mateixa.' },
            { diu: 'Si em retalles i em poses a sobre de l’original, no falta ni sobra cap tros.', tret: 'encaixa', per: 'Dues figures iguals coincideixen exactament, encara que de vegades cal girar-ne una o posar-la del revés. En canvi, una figura semblant pot ser més gran o més petita.' },
            {
                diu: 'Tinc la mateixa àrea que l’original, però no tinc la mateixa forma.',
                altre: { nom: 'una figura equivalent', gran: 'equivalent', to: 'h-verd' },
                per: 'Dues figures són equivalents si tenen la mateixa àrea. Fixa’t: el rectangle de 4 × 3 i el rectangle de 6 × 2 estan formats per 12 quadrats iguals.',
            },
            { diu: 'Tinc la mateixa àrea que l’original, i també la mateixa forma.', tret: 'area', per: 'Dues figures iguals tenen la mateixa àrea. En canvi, si els costats d’una figura semblant fan el doble que els de l’original, la seva àrea no fa el doble, sinó quatre vegades la de l’original.' },
            { diu: 'Dos rectangles són semblants.', smm: true, ok: 1, per: 'Un rectangle de 3 × 2 i un de 6 × 4 són semblants, perquè tots els costats fan el doble. En canvi, un rectangle de 3 × 2 i un de 6 × 3 no són semblants.', dibuix: 'rectanglesSemblants' },
        ],
        final: {
            p: 'Doblega un full DIN A4 per la meitat. La meitat del full és semblant al full sencer?',
            r: 'Sí. Les dues meitats són iguals, i totes dues són semblants al full sencer. El costat llarg sempre fa entre 1,41 i 1,42 vegades el costat curt. En canvi, la meitat d’un full quadrat no és un quadrat.',
            dibuix: 'fullA4',
        },
    },
    explica: {
        model: 'Dues figures són semblants si tenen la mateixa forma. Són iguals si, a més, tenen la mateixa mida.',
        vague: 'Amb això encara no ens distingeixes. Compara’ns la mida amb la de l’original.',
        relacio: { qui: 'B', diu: 'És veritat, una figura igual que l’original també és semblant. I a mi, què em falta per ser igual?' },
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            angle: 'angle angles angul anguls angulo angulos',
            costat: 'costat costats lado lados',
            mida: 'mida mides tamany tamanys tamano grandaria dimensio dimensions mesura mesures longitud longituds',
            forma: 'forma formes aspecte',
            area: 'area arees superficie superficies',
            perimetre: 'perimetre perimetres',
            encaixa: 'encaixa encaixen encaixar encaixin coincideix coincideixen coincidir superposen superposar superposa',
            identic: 'identica identiques identic identics exactes clavades clavada',
            proporcio: 'proporcional proporcionals proporcionalment proporcio proporcions escala',
            girada: 'girada girades girar girat girats gires',
            deformada: 'deformada deformades estirada estirades aixafada aixafades',
        },
        expressions: [
            ['a mes', '@COM'],
            // «iguals» també pot ser un adjectiu: «els angles iguals»
            ['angles iguals', 'angle igual'], ['angle igual', 'angle igual'], ['angles son iguals', 'angle igual'], ['costats iguals', 'costat igual'], ['costats son iguals', 'costat igual'], ['costats i angles iguals', 'costat igual angle igual'], ['costats i els angles iguals', 'costat igual angle igual'], ['angles i costats iguals', 'angle igual costat igual'], ['angles i els costats iguals', 'angle igual costat igual'],
            ['angles mes grans', 'angle diferent'], ['angles mes petits', 'angle diferent'], ['angles son mes grans', 'angle diferent'], ['angles son mes petits', 'angle diferent'], ['angles canvien', 'angle diferent'], ['angles proporcionals', 'angle diferent'], ['angles el doble', 'angle diferent'], ['conserven els angles', 'angle igual'], ['conserva els angles', 'angle igual'], ['mantenen els angles', 'angle igual'], ['mante els angles', 'angle igual'], ['canvien els angles', 'angle diferent'], ['canvia els angles', 'angle diferent'], ['angles no canvien', 'angle igual'], ['no canvien els angles', 'angle igual'], ['angles es mantenen', 'angle igual'], ['qualsevol forma', 'forma diferent'], ['mesuren el mateix', 'mida igual'], ['fan el mateix', 'mida igual'], ['mesuren igual', 'mida igual'],
            ['pel mateix numero', 'proporcio'], ['pel mateix nombre', 'proporcio'], ['per el mateix numero', 'proporcio'], ['mateixa proporcio', 'proporcio'], ['mateixes proporcions', 'proporcio'], ['mateixa escala', 'proporcio'], ['mateix factor', 'proporcio'], ['mateixa rao', 'proporcio'],
            ['canvien la forma', 'forma diferent'], ['canvien de forma', 'forma diferent'], ['canvia la forma', 'forma diferent'], ['no canvien la forma', 'forma igual'], ['no canvia la forma', 'forma igual'], ['mantenen la forma', 'forma igual'], ['conserven la forma', 'forma igual'],
            ['mes grans , mes petites o iguals', 'altramida'], ['mes gran , mes petita o igual', 'altramida'], ['mes grans mes petites o iguals', 'altramida'], ['mes gran o mes petita o igual', 'altramida'], ['mes grans o mes petites o iguals', 'altramida'], ['qualsevol mida', 'altramida'], ['la seva ampliacio', 'altramida'], ['zoom', 'altramida'],
            ['mides iguals', 'mida igual'], ['mida igual', 'mida igual'], ['mesures iguals', 'mida igual'], ['arees iguals', 'area igual'], ['area igual', 'area igual'], ['formes iguals', 'forma igual'], ['forma igual', 'forma igual'], ['forma es igual', 'forma igual'], ['mida es igual', 'mida igual'], ['perimetre igual', 'perimetre igual'], ['perimetres iguals', 'perimetre igual'],
            ['igual de gran', 'mida igual'], ['igual de grans', 'mida igual'], ['iguals de grans', 'mida igual'], ['igual de forma', 'forma igual'], ['iguals de forma', 'forma igual'], ['iguals de mida', 'mida igual'], ['iguals en tot', 'identic'], ['tot igual', 'identic'], ['tot es igual', 'identic'], ['exactament iguals', 'identic'], ['totalment iguals', 'identic'], ['completament iguals', 'identic'],
            ['mateixa forma i mida', 'forma igual mida igual'], ['mateixa forma i el mateix tamany', 'forma igual mida igual'], ['mateixa mida i forma', 'forma igual mida igual'], ['mateixa figura', 'forma igual'], ['mateix dibuix', 'forma igual'],
            ['mateixos angles i costats', 'angle igual costat igual'], ['mateixos costats i angles', 'angle igual costat igual'],
            ['mes gran o mes petita', 'altramida'], ['mes petita o mes gran', 'altramida'], ['mes grans o mes petites', 'altramida'], ['mes petites o mes grans', 'altramida'], ['mes gran o petita', 'altramida'], ['mes grans o petites', 'altramida'], ['mes gran o mes petit', 'altramida'], ['mes gran', 'altramida'], ['mes grans', 'altramida'], ['mes petita', 'altramida'], ['mes petites', 'altramida'], ['mes petit', 'altramida'], ['mes petits', 'altramida'], ['una altra mida', 'altramida'], ['altra mida', 'altramida'], ['altres mides', 'altramida'], ['un altre tamany', 'altramida'],
            ['ampliada o reduida', 'altramida'], ['ampliades o reduides', 'altramida'], ['ampliacions o reduccions', 'altramida'], ['ampliacio o reduccio', 'altramida'], ['ampliacio o una reduccio', 'altramida'], ['una ampliacio', 'altramida'], ['ampliacions', 'altramida'], ['ampliada', 'altramida'], ['ampliades', 'altramida'], ['reduida', 'altramida'], ['reduides', 'altramida'], ['el doble', 'altramida'], ['la meitat', 'altramida'],
            ['a sobre', ''], ['al damunt', ''], ['mateixa posicio', 'quieta'], ['la mateixa direccio', 'quieta'], ['altra posicio', 'girada'], ['altres posicions', 'girada'],
        ],
        noms: { angle: 'compta', costat: 'compta', mida: true, forma: true, area: true, perimetre: true },
        adjs: { igual: true, diferent: true },
        sols: { encaixa: 1, identic: 1, proporcio: 1, girada: 1, quieta: 1, altramida: 1, deformada: 1 },
        temes: { mida: 'mida', costat: 'costats', area: 'area' },
        compara: { mida: 'mida', costat: 'costats', area: 'area', forma: 'forma', angle: 'angles' },
        ortografia: { '@A': 'igual', '@B': 'semblant', angle: 'angle' },
        escriptura: { angul: 'angle', anguls: 'angles', angulo: 'angle', angulos: 'angles', tamany: 'mida', tamanys: 'mides', tamano: 'mida', lado: 'costat', lados: 'costats', semejante: 'semblant', semejantes: 'semblants', iguales: 'iguals' },
        conceptes: {
            'forma:igual': ['forma', 1], 'forma:diferent': ['forma', -1], 'angle:igual': ['angles', 1], 'angle:diferent': ['angles', -1], 'mida:igual': ['mida', 1], 'mida:diferent': ['mida', -1], 'costat:igual': ['costats', 1], 'costat:diferent': ['costats', -1], 'area:igual': ['area', 1], 'area:diferent': ['area', -1], 'perimetre:igual': ['costats', 1], 'perimetre:diferent': ['costats', -1],
            altramida: ['mida', -1], encaixa: ['encaixa', 1], identic: ['encaixa', 1], proporcio: ['proporcio', 1], girada: ['girada', 1], quieta: ['girada', -1], deformada: ['forma', -1],
        },
        anula: {},
        confusions: [
            { ver: 'mig', si: function (r, t) { return /(tots els quadrats|dos quadrats|totes les circumfer[eè]ncies|dues circumfer[eè]ncies|tots els cercles|dos cercles|tots els triangles equil[aà]ters)[^.]*semblants/i.test(t) && !/\bno\b/i.test(t); }, qui: 'B', diu: 'És veritat, encara que tinguin mides diferents. I què em falta per ser igual?' },
            // «dues figures amb la mateixa àrea són iguals»: no n'hi ha prou
            { si: function (r, t) { var i = t.search(/(mateixa [aà]rea|mateix per[ií]metre|mateixos angles|mateixa forma)/i); return i >= 0 && /(^|[^a-zà-ú])s[oó]n (sempre )?iguals/i.test(t.slice(i)) && !/iguals|semblant|mida|tamany|costats/i.test(t.slice(0, i)) && !/\bno\b|mida|tamany|costats|angles s[oó]n/i.test(t.slice(i)); }, qui: 'A', diu: 'No n’hi ha prou amb això. Què més he de tenir com l’original?' },
            { si: function (r, t) { return /tots els (rectangles|triangles|rombes|pol[ií]gons|quadril[aà]ters)(?! equil| regulars)[^.]*semblants/i.test(t) && !/\bno\b/i.test(t); }, qui: 'B', diu: 'Tots, no. Pensa en un rectangle de 3 × 2 i en un de 6 × 3. Tenen la mateixa forma?' },
            { ver: 'mig', si: function (r, t) { return /\bs.assemblen|\bsemblen|\bs.assembla|\bpareix|\bse parecen/i.test(t) && !/\bno\b/i.test(t) && !r.af.length && !r.relacio; }, qui: 'B', diu: 'No n’hi ha prou de semblar-nos una mica. Què he de tenir exactament com l’original?' },
        ],
    },
});
