/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/diametre-corda.js
 * ROL: La parella «Diàmetre i corda»: una taula de trets i els textos dels tres modes.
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
    id: 'diametre-corda',
    bloc: 'plana',
    cursos: ['1ESO'],
    inclusio: true, // A és un cas particular de B
    A: { nom: 'diàmetre', el: 'el diàmetre', del: 'del diàmetre', El: 'El diàmetre', to: 'h-verd', gran: 'diametre', mini: 'diametre', formes: 'diametre diametres diametro diametros diametra diamentre' },
    B: { nom: 'corda', el: 'la corda', del: 'de la corda', El: 'La corda', to: 'h-ambre', gran: 'corda', mini: 'corda', formes: 'corda cordes cuerda cuerdas' },
    llibre: { text: 'Llibre de 1r, activitat 6.2', url: 'https://llibre.step-quiz.net/1eso.html#ud6-2' },
    trets: [
        { id: 'segment', val: ['S', 'S'], diu: 'soc un segment', nosaltres: 'som segments', pista: 'Mira’m els dos extrems.' },
        { id: 'extrems', val: ['S', 'S'], diu: 'uneixo dos punts de la circumferència', pista: 'Mira’m els dos extrems.' },
        { id: 'parts', val: ['S', 'S'], dins: ['meitats'], diu: 'divideixo el cercle en dues parts', pista: 'Mira en quantes parts queda dividit el cercle.' },
        { id: 'plec', val: ['S', 'S'], diu: 'tinc els dos extrems a la mateixa distància del centre', pista: 'Pensa a quina distància del centre són els punts de la circumferència.' },
        {
            id: 'centre',
            val: ['S', 'V'],
            diu: 'passo pel centre',
            nega: 'puc no passar pel centre',
            pregunta: 'Passo pel centre?',
            contra: 'I jo?',
            pista: 'Busca el centre de la circumferència.',
            matis: 'Però si hi passo, també soc un diàmetre.',
        },
        {
            id: 'doble',
            val: ['S', 'V'],
            diu: 'mesuro el doble que el radi',
            nega: 'puc mesurar menys que el doble del radi',
            pregunta: 'Quant mesuro, si em compares amb el radi?',
            contra: 'I jo?',
            pista: 'Compara’m amb el radi.',
            matis: 'Però si mesuro el doble que el radi, també soc un diàmetre.',
        },
        {
            id: 'llarga',
            val: ['S', 'V'],
            diu: 'soc la corda més llarga possible',
            nosaltres: 'som les cordes més llargues possibles',
            nega: 'puc no ser la corda més llarga possible',
            pregunta: 'Soc la corda més llarga possible?',
            contra: 'I jo?',
            pista: 'Compara’m amb altres cordes de la mateixa circumferència.',
            matis: 'Però si soc la més llarga, també soc un diàmetre.',
        },
        {
            id: 'meitats',
            val: ['S', 'V'],
            diu: 'divideixo el cercle en dues parts iguals',
            nega: 'puc dividir el cercle en dues parts diferents',
            pregunta: 'Com són les dues parts en què divideixo el cercle?',
            contra: 'I les meves?',
            pista: 'Imagina’t que doblegues el cercle just per on soc jo.',
            matis: 'Però si són iguals, també soc un diàmetre.',
        },
        { id: 'mes', val: ['N', 'N'], possible: true, diu: 'puc mesurar més que un diàmetre', nega: 'no puc mesurar més que un diàmetre', pista: 'Dibuixa unes quantes cordes i mesura-les.' },
    ],
    mira: {
        lema: 'Tots dos uneixen dos punts de la circumferència. Com podem distingir un diàmetre d’una corda?',
        cartes: [
            { text: 'Sempre passa pel centre. En aquesta circumferència, el diàmetre fa 10 cm.', trets: ['centre'] },
            { text: 'No té per què passar pel centre. En aquesta circumferència, la corda fa 8 cm.', trets: ['centre'] },
        ],
        comuns: [
            { text: 'Són segments, i els seus dos extrems són punts de la circumferència.', tret: 'extrems' },
            {
                text: 'Una curiositat: si dobleguem el cercle de manera que els dos extrems coincideixin, el plec sempre passa pel centre.',
                tret: 'plec',
                perque: {
                    r: 'El plec està format per tots els punts que són a la mateixa distància dels dos extrems. El centre n’és un, perquè la distància del centre a cada extrem és el radi.',
                    dibuix: 'plegCorda',
                },
            },
        ],
        repte: {
            dibuix: 'cordes',
            titol: 'Mou la corda i observa què ocorre amb la seva longitud.',
            text: 'El radi fa 5 cm. Mou el control fins a trobar la corda més llarga.',
            control: 'Distància',
            min: -4,
            max: 4,
            pas: 1,
            inici: -3,
            bo: [0],
            diu: 'La corda és a {a} cm del centre i fa {c}. És una corda, però no és un diàmetre, i ho pots veure perquè no passa pel centre.',
            fet: 'Ara la corda passa pel centre i fa 10 cm, el doble que el radi. Per tant, la corda més llarga és un diàmetre.',
        },
        solapes: [
            {
                p: 'Volem tallar una pizza amb tres talls rectes. Quants trossos podem fer, com a màxim?',
                r: 'Set trossos. Si els tres talls són diàmetres, surten sis trossos, perquè tots es tallen al centre. En canvi, si les cordes es tallen en tres punts diferents, al mig queda un tros més.',
                dibuix: 'pizza',
            },
            {
                p: 'Vols dibuixar un diàmetre en un cercle de paper i només tens un full i un llapis. Com ho pots fer?',
                r: 'Posa una cantonada del full a la circumferència. Els dos costats del full la tallen en dos punts més, i aquests dos punts són els extrems d’un diàmetre. Funciona perquè la cantonada és un angle recte.',
                dibuix: 'cantonada',
            },
        ],
        relacio: { dibuix: 'dinsCordes', punts: [{ frase: 'Tot diàmetre també és una corda. Una corda només serà un diàmetre si passa pel centre.' }] },
    },
    endevina: {
        endevinalles: [
            { diu: 'Divideixo el cercle en dues parts.', tret: 'parts', per: 'Una corda sempre divideix el cercle en dues parts, i un diàmetre també. Les dues parts només són iguals si la corda passa pel centre.' },
            { diu: 'Soc el segment més llarg que cap dins del cercle.', tret: 'llarga', per: 'Passo pel centre i, per tant, mesuro dos radis. Una corda que no passa pel centre sempre mesura menys.' },
            {
                diu: 'Vaig d’un punt de la circumferència a un altre, però no vaig en línia recta.',
                altre: { nom: 'un arc', gran: 'arc', to: 'h-indi' },
                per: 'Soc un tros de la circumferència. En canvi, una corda és un segment. Per això sempre mesuro més que la corda que té els mateixos extrems que jo.',
            },
            { diu: 'Si doblegues el cercle just per on soc jo, les dues parts coincideixen.', tret: 'meitats', per: 'Tot diàmetre és un eix de simetria del cercle. En canvi, si doblegues el cercle per una corda que no passa pel centre, una part és més gran que l’altra.' },
            { diu: 'Una corda mesura més que un diàmetre de la mateixa circumferència.', smm: true, ok: 2, per: 'Els dos radis que van als extrems de la corda sumen un diàmetre. La corda va d’un extrem a l’altre en línia recta, i per això no pot ser més llarga que el camí que passa pel centre.', dibuix: 'cordaIradis' },
        ],
        final: {
            p: 'Dibuixa un diàmetre i, des dels seus dos extrems, dues cordes que acabin en un mateix punt. Quin angle formen les dues cordes?',
            r: 'Sempre formen un angle recte, sigui quin sigui el punt. El radi que hi arriba divideix el triangle en dos triangles isòsceles. Per això aquest angle fa el mateix que els altres dos junts: 90°.',
            dibuix: 'semicercle',
        },
    },
    explica: {
        model: 'Tots dos uneixen dos punts de la circumferència. El diàmetre, a més, sempre passa pel centre; en canvi, la corda no té per què passar-hi.',
        vague: 'Amb això encara no ens distingeixes. Fixa’t en el centre, o en quin dels dos pot ser més llarg.',
        relacio: { qui: 'B', diu: 'És veritat, tot diàmetre també és una corda. I a mi, què em falta per ser un diàmetre?' },
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            centre: 'centre centro',
            doble: 'doble dobla',
            llarg: 'llarg llarga llargs llargues gran grans major majors largo larga',
            curt: 'curt curta curts curtes petit petita petits petites menor menors corto corta',
            segment: 'segment segments linia linies ratlla recta',
            corba: 'corba corbes corbada curva arc arcs envolta contorn',
            part: 'part parts tros trossos',
        },
        expressions: [
            ['passa pel centre', 'passa'], ['passen pel centre', 'passa'], ['passar pel centre', 'passa'], ['passi pel centre', 'passa'], ['passin pel centre', 'passa'], ['passant pel centre', 'passa'], ['passa pel mig', 'passa'], ['passar pel mig', 'passa'], ['passa per el centre', 'passa'], ['passa per el mig', 'passa'], ['pasa por el centro', 'passa'], ['travessa el centre', 'passa'], ['talla el centre', 'passa'], ['toca el centre', 'passa'], ['tocar el centre', 'passa'], ['conte el centre', 'passa'], ['passar hi', 'passa'], ['passar per el centre', 'passa'], ['passa just pel centre', 'passa'], ['passa just pel mig', 'passa'], ['per qualsevol lloc', 'qualsevol'], ['per qualsevol part', 'qualsevol'], ['per on vulguis', 'qualsevol'], ['per on vulgui', 'qualsevol'], ['a qualsevol lloc', 'qualsevol'],
            ['uneix el centre amb', 'surt'], ['uneix el centre i', 'surt'], ['centre amb la circumferencia', 'surt'], ['centre amb la vora', 'surt'], ['centre amb un punt', 'surt'], ['un extrem al centre', 'surt'], ['del mig a', 'surt'],
            ['del centre a la vora', 'surt'], ['del centre a la circumferencia', 'surt'], ['del centre fins', 'surt'], ['del centre a', 'surt'], ['surt del centre', 'surt'], ['comenca al centre', 'surt'], ['tros de circumferencia', 'corba'], ['tros de la circumferencia', 'corba'], ['part de la circumferencia', 'corba'],
            // la distància al centre, sola, no diu si hi passa
            ['mes a prop del centre', ''], ['a prop del centre', ''], ['mes lluny del centre', ''], ['lluny del centre', ''],
            ['nomes toca un punt', 'surt'], ['toca la circumferencia', 'extrems'], ['toquen la circumferencia', 'extrems'], ['tocar la circumferencia', 'extrems'], ['toca la vora', 'extrems'], ['arriba a la circumferencia', 'extrems'], ['arriben a la circumferencia', 'extrems'], ['arriba a la vora', 'extrems'], ['arriben a la vora', 'extrems'],
            ['dos punts qualsevol', 'qualsevol'], ['dos punts qualssevol', 'qualsevol'], ['2 punts qualsevol', 'qualsevol'], ['dos punts qualsevols', 'qualsevol'],
            ['dos punts de la circumferencia', 'extrems'], ['2 punts de la circumferencia', 'extrems'], ['dos punts de la vora', 'extrems'], ['dos punts del cercle', 'extrems'], ['dos punts', 'extrems'], ['2 punts', 'extrems'], ['de vora a vora', 'extrems'], ['de banda a banda', 'extrems'], ['de punta a punta', 'extrems'], ['de costat a costat', 'extrems'], ['d una banda a l altra', 'extrems'], ['d un costat a l altre', 'extrems'], ['d una punta a l altra', 'extrems'], ['d un punt a un altre', 'extrems'], ['d un punt a l altre', 'extrems'], ['d un extrem a l altre', 'extrems'],
            ['el doble del radi', 'doble'], ['el doble que el radi', 'doble'], ['dos radis', 'doble'], ['2 radis', 'doble'], ['dos cops el radi', 'doble'], ['dues vegades el radi', 'doble'],
            ['dues parts iguals', 'meitats'], ['2 parts iguals', 'meitats'], ['dues meitats', 'meitats'], ['2 meitats', 'meitats'], ['per la meitat', 'meitats'], ['eix de simetria', 'meitats'], ['dues parts diferents', 'partsdiferents'], ['dues parts desiguals', 'partsdiferents'], ['parts diferents', 'partsdiferents'], ['parts desiguals', 'partsdiferents'], ['una part mes gran que l altra', 'partsdiferents'], ['un tros mes gran que l altre', 'partsdiferents'], ['dues parts que poden ser diferents', '@POT partsdiferents'], ['dues parts que poden ser desiguals', '@POT partsdiferents'], ['dues parts que no sempre son iguals', '@NOCAL meitats'], ['dues parts que no tenen per que ser iguals', '@NOCAL meitats'], ['dues parts no sempre iguals', '@NOCAL meitats'], ['dues parts que no son iguals', 'partsdiferents'], ['dues parts', 'parts'], ['2 parts', 'parts'], ['dos trossos', 'parts'],
            // «pot ser més gran o més petita»: no sempre és la més llarga
            ['mes gran o mes petita', 'curt'], ['mes petita o mes gran', 'curt'], ['mes llarga o mes curta', 'curt'], ['mes curta o mes llarga', 'curt'], ['mes gran o mes petit', 'curt'], ['mes llarg o mes curt', 'curt'],
            ['menys llarga', 'curt'], ['menys llarg', 'curt'], ['mesura mes', 'llarg'], ['fa mes', 'llarg'], ['mesura menys', 'curt'], ['fa menys', 'curt'], ['pot fer menys', 'curt'], ['pot mesurar menys', 'curt'], ['mes llarga que el diametre', 'mesque'], ['mes llarga que un diametre', 'mesque'], ['mes llargues que el diametre', 'mesque'], ['mes llargues que un diametre', 'mesque'], ['mes gran que el diametre', 'mesque'], ['mes gran que un diametre', 'mesque'], ['mesura mes que el diametre', 'mesque'], ['mesura mes que un diametre', 'mesque'], ['mesurar mes que el diametre', 'mesque'], ['mesurar mes que un diametre', 'mesque'], ['fa mes que el diametre', 'mesque'], ['fer mes que el diametre', 'mesque'], ['corda mes llarga que el diametre', '@B mesque'], ['corda mes llarga que un diametre', '@B mesque'], ['corda mes gran que el diametre', '@B mesque'], ['corda mes gran que un diametre', '@B mesque'], ['la meitat de la corda', 'curt'], ['mes llarga possible', 'llarg'], ['es la corda mes llarga possible', 'es llarguissima @COM'], ['es la corda mes llarga', 'es llarguissima @COM'], ['es la corda mes gran', 'es llarguissima @COM'], ['es la corda mes gran possible', 'es llarguissima @COM'], ['mes gran possible', 'llarg'], ['corda mes llarga', '@B llarg'], ['corda mes gran', '@B llarg'],
            ['graus', ''], ['angle recte', ''], ['angles rectes', ''], // no són «grans» ni una «recta»
            ['fan el mateix', 'igual'], ['mesuren el mateix', 'igual'], ['mesuren igual', 'igual'], ['la mateixa mida', 'igual'], ['la mateixa longitud', 'igual'],
        ],
        alies: { rodona: 'cercle', rodones: 'cercles', redona: 'cercle' },
        noms: { part: true },
        verbs: { passa: 1 },
        adjs: { igual: true, diferent: true },
        sols: { centre: 1, doble: 1, llarg: 1, curt: 1, segment: 1, corba: 1, passa: 1, extrems: 1, qualsevol: 1, meitats: 1, partsdiferents: 1, parts: 1, mesque: 1, surt: 1, llarguissima: 1 },
        temes: { part: 'meitats' },
        compara: {},
        ortografia: { '@A': 'diàmetre', '@B': 'corda', centre: 'centre' },
        escriptura: { diametro: 'diàmetre', diametros: 'diàmetres', diametra: 'diàmetre', diamentre: 'diàmetre', cuerda: 'corda', cuerdas: 'cordes', centro: 'centre' },
        conceptes: {
            passa: ['centre', 1], centre: ['centre', 1], qualsevol: ['centre', -1, { A: null }], extrems: ['extrems', 1], segment: ['segment', 1], corba: ['segment', -1], surt: ['extrems', -1],
            'part:2': ['parts', 1], 'part:igual': ['meitats', 1], 'part:diferent': ['meitats', -1],
            doble: ['doble', 1], meitats: ['meitats', 1], partsdiferents: ['meitats', -1], parts: ['parts', 1],
            // «la corda és més llarga que el diàmetre» no pot ser mai
            mesque: ['mes', 1], llarguissima: ['llarga', 1], llarg: ['llarga', 1, { 'B+': ['mes', 1], AB: null }], curt: ['llarga', -1, { AB: null }],
        },
        anula: { surt: ['centre'], passa: ['centre'], meitats: ['parts', 'part:2'], partsdiferents: ['parts', 'part:2'], 'part:igual': ['parts', 'part:2'], 'part:diferent': ['parts', 'part:2'], qualsevol: ['extrems'] },
        confusions: [
            // el que es veu al repte: com més a prop del centre, més llarga
            { ver: 'mig', si: function (r, t) { return /com m[eé]s (a )?prop.*m[eé]s (llarg|gran)|com m[eé]s (lluny|allunyad|separad).*m[eé]s (curt|petit)/i.test(t) && !/\bno\b/i.test(t); }, qui: 'B', diu: 'És veritat. En una mateixa circumferència, com més a prop del centre passo, més llarga soc. Quina és la corda més llarga de totes?' },
            { si: function (r, t) { return /com m[eé]s (a )?(prop|lluny)/i.test(t); }, qui: 'AB', diu: 'No sempre mesurem el mateix. Dibuixa unes quantes cordes i mesura-les.' },
            { si: function (r) { return r.relacio === 'B-es-A' && !r.af.length; }, qui: 'B', diu: 'No sempre soc un diàmetre. De vegades em falta una cosa. Quina?' },
            { si: function (r, t) { return r.af.some(function (e) { return e.c === ':igual' && !e.neg && (e.qui === 'AB' || (e.qui === null && /^\s*(tenen|mesuren|fan)(?![a-zà-ú])/i.test(t))); }) || (/cordes(?![^.]*di[aà]metre)[^.]*(mesuren|fan|tenen) (totes )?(igual|el mateix|la mateixa)/i.test(t) && !/\bno\b/i.test(t)); }, qui: 'AB', diu: 'No sempre mesurem el mateix. Dibuixa unes quantes cordes i mesura-les.' },
            { si: function (r, t) { return /(s[oó]n|[eé]s) (el mateix|iguals|igual|la mateixa cosa)/i.test(t) && !/\bno\b/i.test(t) && !r.af.some(function (e) { return e.c !== ':igual'; }); }, qui: 'AB', diu: 'No sempre som el mateix. Busca el centre de la circumferència i mira qui hi passa.' },
        ],
    },
});
