/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/radi-diametre.js
 * ROL: La parella «Radi i diàmetre»: una taula de trets i els textos dels tres modes.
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
})(typeof self !== 'undefined' ? self : this, (function () {
    'use strict';
    /** Si la frase dona les dues mides («el radi fa 5 cm i el diàmetre en fa 10»), diu si l'una és el doble de l'altra; si no, null. */
    function doble(t) {
        function mida(nom) {
            var m = new RegExp(nom + '(?: en)?(?: (?:fa|fes|mesura|val|[eé]s)(?: de| uns)?)? (\\d+(?:[,.]\\d+)?)(?! ?(?:radi|di[aà]metre|x|per|r(?![a-z])))', 'i').exec(t);
            return m ? parseFloat(m[1].replace(',', '.')) : null;
        }
        var r = mida('radi'),
            d = mida('di[aà]metre');
        return r && d ? Math.abs(d - 2 * r) < 1e-9 : null;
    }
    return {
    id: 'radi-diametre',
    bloc: 'plana',
    cursos: ['1ESO'],
    A: { nom: 'radi', el: 'el radi', del: 'del radi', El: 'El radi', to: 'h-lila', gran: 'radiMida', mini: 'radi', formes: 'radi radis radio radios' },
    B: { nom: 'diàmetre', el: 'el diàmetre', del: 'del diàmetre', El: 'El diàmetre', to: 'h-verd', gran: 'diametreMida', mini: 'diametre', formes: 'diametre diametres diametro diametros diametra diamentre' },
    llibre: { text: 'Llibre de 1r, activitat 6.2', url: 'https://llibre.step-quiz.net/1eso.html#ud6-2' },
    trets: [
        { id: 'segment', val: ['S', 'S'], diu: 'soc un segment', nosaltres: 'som segments', pista: 'Mira’m els dos extrems.' },
        { id: 'vora', val: ['S', 'S'], diu: 'arribo a la circumferència', pista: 'Mira’m els dos extrems.' },
        { id: 'toca', val: ['S', 'S'], diu: 'toco el centre', pista: 'Busca el centre de la circumferència.' },
        { id: 'mida', val: ['S', 'S'], diu: 'et dic com és de gran la circumferència', pista: 'Pensa què has de saber per dibuixar-la.' },
        { id: 'infinits', val: ['S', 'S'], diu: 'puc anar en infinites direccions', pista: 'Pensa quants punts té la circumferència.' },
        { id: 'iguals', val: ['S', 'S'], diu: 'mesuro el mateix que tots els altres de la mateixa circumferència', pista: 'Dibuixa’n uns quants a la mateixa circumferència.' },
        {
            id: 'surt',
            val: ['S', 'N'],
            revers: 'dues',
            diu: 'vaig del centre a la circumferència',
            nega: 'no vaig del centre a la circumferència',
            pregunta: 'D’on a on vaig?',
            contra: 'I jo?',
            pista: 'Mira’m els dos extrems.',
        },
        {
            id: 'dues',
            val: ['N', 'S'],
            revers: 'surt',
            diu: 'vaig d’un punt de la circumferència a un altre passant pel centre',
            nega: 'no vaig d’un punt de la circumferència a un altre',
            pregunta: 'D’on a on vaig?',
            contra: 'I jo?',
            pista: 'Mira’m els dos extrems.',
        },
        { id: 'meitat', val: ['S', 'N'], revers: 'doble', diu: 'mesuro la meitat que l’altre', nega: 'no mesuro la meitat que l’altre', pregunta: 'Quin dels dos és més llarg?', contra: 'Tu o jo?', pista: 'Compara’ns en la mateixa circumferència.' },
        { id: 'doble', val: ['N', 'S'], revers: 'meitat', diu: 'mesuro el doble que l’altre', nega: 'no mesuro el doble que l’altre', pregunta: 'Quin dels dos és més llarg?', contra: 'Tu o jo?', pista: 'Compara’ns en la mateixa circumferència.' },
        { id: 'menys', val: ['S', 'N'], revers: 'mes', dins: ['meitat'], diu: 'mesuro menys que l’altre', nega: 'no mesuro menys que l’altre', pregunta: 'Quin dels dos és més llarg?', contra: 'Tu o jo?', pista: 'Compara’ns en la mateixa circumferència.' },
        { id: 'mes', val: ['N', 'S'], revers: 'menys', dins: ['doble'], diu: 'mesuro més que l’altre', nega: 'no mesuro més que l’altre', pregunta: 'Quin dels dos és més llarg?', contra: 'Tu o jo?', pista: 'Compara’ns en la mateixa circumferència.' },
        { id: 'compas', val: ['S', 'N'], diu: 'soc l’obertura del compàs', nega: 'no soc l’obertura del compàs', pregunta: 'Soc l’obertura del compàs?', contra: 'I jo?', pista: 'Pensa on poses la punta del compàs i on poses el llapis.' },
        { id: 'parteix', val: ['N', 'S'], diu: 'divideixo el cercle en dues parts iguals', nega: 'no divideixo el cercle en dues parts iguals', pregunta: 'Divideixo el cercle en dues parts iguals?', contra: 'I jo?', pista: 'Imagina’t que doblegues el cercle just per on soc jo.' },
    ],
    mira: {
        lema: 'Tots dos ens indiquen com és de gran una circumferència. Com podem distingir un radi d’un diàmetre?',
        cartes: [
            { text: 'Va del centre fins a un punt de la circumferència. En aquesta circumferència, el radi fa 3 cm.', trets: ['surt', 'meitat'] },
            { text: 'Va d’un punt de la circumferència a un altre passant pel centre. En aquesta circumferència, el diàmetre fa 6 cm.', trets: ['dues', 'doble'] },
        ],
        comuns: [
            { text: 'En una mateixa circumferència, tots els radis mesuren el mateix, i tots els diàmetres també.', tret: 'iguals' },
            { text: 'En una circumferència podem dibuixar tants radis com vulguem, i el mateix passa amb els diàmetres.', tret: 'infinits' },
        ],
        repte: {
            dibuix: 'agulles',
            titol: 'Obre els dos radis, com si fossin les agulles d’un rellotge, i observa la distància entre les puntes.',
            text: 'Cada radi fa 5 cm. Mou el control fins que els dos radis formin un diàmetre.',
            control: 'Angle',
            min: 30,
            max: 330,
            pas: 30,
            inici: 60,
            bo: [180],
            diu: 'Els dos radis formen un angle de {a}°, i la distància entre les puntes mesura {c}. No formen un diàmetre, i ho pots veure perquè no estan alineats.',
            fet: 'Ara els dos radis estan alineats i formen un diàmetre. Per tant, el diàmetre fa el doble que el radi: 5 + 5 = 10 cm.',
        },
        solapes: [
            {
                p: 'Posem una moneda al mig i, al voltant, monedes iguals que la toquin. Quantes n’hi caben?',
                r: 'N’hi caben exactament sis. Quan dues monedes es toquen, els seus centres són a dos radis de distància, o sigui, a un diàmetre. Per això surten sis triangles equilàters, i 6 · 60° = 360°, és a dir, una volta sencera.',
                dibuix: 'monedes',
            },
            {
                p: 'Vols saber quant fa el diàmetre d’un plat, però no saps on és el centre. Com el pots mesurar?',
                r: 'Posa el plat entre dos llibres paral·lels que el toquin. La distància entre els dos llibres és el diàmetre. Si la divideixes entre 2, ja tens el radi.',
                dibuix: 'llibres',
            },
        ],
        relacio: {
            dibuix: 'compasMoneda',
            punts: [
                {
                    frase: 'El diàmetre fa el doble que el radi de la mateixa circumferència.',
                    detall: 'Un diàmetre està format per dos radis alineats. Per exemple, si el radi fa 7 cm, el diàmetre fa 14 cm.',
                },
                {
                    frase: 'Per dibuixar una circumferència fem servir el radi. En canvi, per mesurar un objecte rodó fem servir el diàmetre.',
                    detall: 'L’obertura del compàs és el radi. En una moneda no està marcat el seu centre, i per això és més fàcil mesurar el diàmetre.',
                },
            ],
        },
    },
    endevina: {
        endevinalles: [
            { diu: 'Soc l’obertura del compàs quan dibuixes una circumferència.', tret: 'compas', per: 'La punta del compàs és al centre i el llapis és en un punt de la circumferència. La distància entre tots dos és el radi.' },
            { diu: 'Divideixo el cercle en dues parts iguals.', tret: 'parteix', per: 'Si doblegues un cercle de paper per un diàmetre, les dues meitats coincideixen. En canvi, un radi s’atura al centre i no divideix el cercle en dues parts.' },
            { diu: 'Si saps quant mesuro, ja pots dibuixar la circumferència.', tret: 'mida', per: 'Si saps el radi, ja saps com has d’obrir el compàs. Si saps el diàmetre, el divideixes entre 2 i tens el radi.' },
            {
                diu: 'Vaig d’un punt de la circumferència a un altre, però no passo pel centre.',
                altre: { nom: 'una corda', gran: 'corda', to: 'h-ambre' },
                per: 'Un diàmetre també és una corda, però passa pel centre. Com que jo no hi passo, mesuro menys que un diàmetre.',
            },
            { diu: 'Un diàmetre mesura més que un radi.', smm: true, ok: 1, per: 'En una mateixa circumferència, sempre. Però si les circumferències són diferents, pot passar al revés. Fixa’t: el radi de la circumferència gran fa 5 cm, i el diàmetre de la petita fa 4 cm.', dibuix: 'dosMides' },
        ],
        final: {
            p: 'Tenim un cercle de paper i no sabem on és el centre. Com el podem trobar sense regle ni compàs?',
            r: 'Doblega’l per la meitat, obre’l i torna’l a doblegar per un altre lloc. Cada plec és un diàmetre, i els dos diàmetres es tallen al centre. Del centre a la vora, cada tros de plec és un radi.',
            dibuix: 'plegCercle',
        },
    },
    explica: {
        model: 'El radi va del centre a un punt de la circumferència. El diàmetre va d’un punt de la circumferència a un altre passant pel centre.',
        vague: 'Amb això encara no ens distingeixes. Fixa’t en els dos extrems de cada segment, o compara quant mesurem.',
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            centre: 'centre centro',
            doble: 'doble dobla',
            meitat: 'meitat mitat mitad',
            llarg: 'llarg llarga llargs llargues gran grans major majors largo',
            curt: 'curt curta curts curtes petit petits petita menor menors corto',
            compas: 'compas',
            segment: 'segment segments linia linies ratlla recta',
            corba: 'corba corbada envolta contorn',
            infinit: 'infinit infinits infinites',
            travessa: 'travessa travessen travessar creua creuar atravessa',
            pi: 'pi',
        },
        expressions: [
            // del centre a la circumferència
            ['del centre a la circumferencia', 'surt'], ['del centre a la vora', 'surt'], ['del centre fins a la circumferencia', 'surt'], ['del centre fins a la vora', 'surt'], ['del centre fins', 'surt'], ['del centre al', 'surt'], ['del centre a un punt', 'surt'], ['del centre a qualsevol punt', 'surt'], ['del centre a l exterior', 'surt'], ['del centre cap a fora', 'surt'], ['del centre a un extrem', 'surt'], ['del centre a', 'surt'], ['des del centre', 'surt'], ['desde el centre', 'surt'], ['desde el centro', 'surt'], ['del centro', 'surt'], ['del mig a la vora', 'surt'], ['del mig a la circumferencia', 'surt'], ['del mig fins', 'surt'], ['del mig al', 'surt'], ['des del mig', 'surt'],
            ['del mig a', 'surt'], ['comenca al centre', 'surt'], ['comenca en el centre', 'surt'], ['comenca al mig', 'surt'], ['surt del centre', 'surt'], ['surt del mig', 'surt'], ['neix al centre', 'surt'], ['un extrem al centre', 'surt'], ['dibuixar una circumferencia', 'dibuixar'], ['dibuixar la circumferencia', 'dibuixar'], ['dibuixar un cercle', 'dibuixar'], ['fer una circumferencia', 'dibuixar'], ['un extrem es el centre', 'surt'], ['s atura al centre', 'surt'], ['acaba al centre', 'surt'], ['arriba al centre', 'surt'], ['nomes arriba al centre', 'surt'], ['nomes arriba fins al centre', 'surt'], ['fins al centre', 'surt'], ['fins al mig', 'surt'], ['uneix el centre', 'surt'], ['va del centre', 'surt'], ['de la vora al centre', 'surt'], ['de la circumferencia al centre', 'surt'], ['de la vora fins al centre', 'surt'],
            // d'una banda a l'altra
            ['de banda a banda', 'dues'], ['d una banda a l altra', 'dues'], ['de vora a vora', 'dues'], ['d una vora a l altra', 'dues'], ['d una punta a l altra', 'dues'], ['de punta a punta', 'dues'], ['de costat a costat', 'dues'], ['d un costat a l altre', 'dues'], ['d un punt a un altre', 'dues'], ['d un punt a l altre', 'dues'], ['d un punt de la circumferencia a un altre', 'dues'], ['d un extrem a l altre', 'dues'], ['d un punt de la vora a un altre', 'dues'], ['dos punts de la circumferencia', 'dues'], ['dos punts de la vora', 'dues'], ['uneix dos punts', 'dues'], ['tot el cercle', 'dues'], ['tota la circumferencia', 'dues'],
            ['els dos extrems a la circumferencia', 'dues'], ['els dos extrems a la vora', 'dues'], ['dos extrems a la circumferencia', 'dues'], ['2 extrems a la circumferencia', 'dues'], ['nomes un extrem', 'surt'], ['nomes un $', 'surt'],
            ['passa pel centre', 'passa'], ['passant pel centre', 'passa'], ['passen pel centre', 'passa'], ['passa pel mig', 'passa'], ['passant pel mig', 'passa'], ['passa per el centre', 'passa'], ['pasa por el centro', 'passa'],
            ['dos radis fan un diametre', '@B doble @COM'], ['2 radis fan un diametre', '@B doble @COM'], ['dos radis formen un diametre', '@B doble @COM'], ['2 radis formen un diametre', '@B doble @COM'], ['dos radis son un diametre', '@B doble @COM'], ['multipliques el radi per dos', '@B doble @COM'], ['multipliques el radi per 2', '@B doble @COM'], ['divideixes el diametre entre dos', '@A meitat @COM'], ['divideixes el diametre entre 2', '@A meitat @COM'], ['divideixes el diametre per dos', '@A meitat @COM'], ['divideixes el diametre per 2', '@A meitat @COM'], ['divideix el diametre entre dos', '@A meitat @COM'], ['divideix el diametre entre 2', '@A meitat @COM'], ['divideix el diametre per dos', '@A meitat @COM'], ['divideix el diametre per 2', '@A meitat @COM'], ['divideixo el diametre entre dos', '@A meitat @COM'], ['divideixo el diametre entre 2', '@A meitat @COM'], ['divideixo el diametre per dos', '@A meitat @COM'], ['divideixo el diametre per 2', '@A meitat @COM'], ['dividir el diametre entre dos', '@A meitat @COM'], ['dividir el diametre entre 2', '@A meitat @COM'], ['dividir el diametre per dos', '@A meitat @COM'], ['dividir el diametre per 2', '@A meitat @COM'], ['dividint el diametre entre dos', '@A meitat @COM'], ['dividint el diametre entre 2', '@A meitat @COM'], ['dividint el diametre per dos', '@A meitat @COM'], ['dividint el diametre per 2', '@A meitat @COM'],
            // al revés: és fals
            ['multipliques el diametre per dos', '@A doble @COM'], ['multipliques el diametre per 2', '@A doble @COM'], ['multiplica el diametre per dos', '@A doble @COM'], ['multiplica el diametre per 2', '@A doble @COM'], ['multiplicar el diametre per dos', '@A doble @COM'], ['multiplicar el diametre per 2', '@A doble @COM'], ['multiplicant el diametre per dos', '@A doble @COM'], ['multiplicant el diametre per 2', '@A doble @COM'],
            ['2 x radi', 'doble @COM'], ['2 per radi', 'doble @COM'], ['2 pel radi', 'doble @COM'], ['dos pel radi', 'doble @COM'], ['2 x r', 'doble @COM'], ['dos radis alineats', 'doble @COM'], ['dos diametres fan un radi', '@B meitat @COM'], ['2 diametres fan un radi', '@B meitat @COM'], ['dos diametres formen un radi', '@B meitat @COM'], ['dos diametres son un radi', '@B meitat @COM'],
            ['dos radis', 'doble @COM'], ['2 radis', 'doble @COM'], ['dues vegades el radi', 'doble @COM'], ['dos cops el radi', 'doble @COM'], ['2 cops el radi', 'doble @COM'], ['2 vegades el radi', 'doble @COM'], ['el doble del radi', 'doble @COM'], ['el doble que el radi', 'doble @COM'], ['doble del radi', 'doble @COM'], ['doble que el radi', 'doble @COM'], ['radi per 2', 'doble @COM'], ['radi per dos', 'doble @COM'], ['radi multiplicat per 2', 'doble @COM'], ['radi multiplicat per dos', 'doble @COM'], ['radi mes radi', 'doble @COM'], ['radi x 2', 'doble @COM'], ['2r', 'doble @COM'], ['2 r', 'doble @COM'],
            ['la meitat del diametre', 'meitat @COM'], ['la meitat que el diametre', 'meitat @COM'], ['meitat del diametre', 'meitat @COM'], ['meitat que el diametre', 'meitat @COM'], ['mig diametre', 'meitat @COM'], ['mig radi', 'meitat @COM'], ['diametre entre 2', 'meitat @COM'], ['diametre entre dos', 'meitat @COM'], ['diametre dividit entre 2', 'meitat @COM'], ['diametre dividit entre dos', 'meitat @COM'], ['diametre dividit per 2', 'meitat @COM'], ['diametre dividit per dos', 'meitat @COM'],
            ['divideix el cercle', 'parteix'], ['divideix la circumferencia', 'parteix'], ['parteix el cercle', 'parteix'], ['parteix la circumferencia', 'parteix'], ['talla el cercle', 'parteix'], ['talla la circumferencia', 'parteix'], ['dues parts iguals', 'parteix'], ['dues meitats', 'parteix'], ['2 parts iguals', 'parteix'], ['cercle per la meitat', 'parteix'], ['cercle en dos', 'parteix'], ['circumferencia en dos', 'parteix'], ['circumferencia per la meitat', 'parteix'], ['eix de simetria', 'parteix'],
            ['obertura del compas', 'compas'], ['obres el compas', 'compas'], ['obrir el compas', 'compas'],
            ['es un punt', 'punt'], ['arriba a la circumferencia', 'vora'], ['arriba a la vora', 'vora'], ['arriben a la circumferencia', 'vora'], ['arriben a la vora', 'vora'], ['arriba fins a la vora', 'vora'], ['arriba fins a la circumferencia', 'vora'], ['toca la circumferencia', 'vora'], ['toquen la circumferencia', 'vora'], ['toca la vora', 'vora'], ['nomes te un radi', '@A unsol'], ['nomes hi ha un radi', '@A unsol'], ['nomes te un diametre', '@B unsol'], ['nomes hi ha un diametre', '@B unsol'],
            ['mesura mes', 'llarg'], ['fa mes', 'llarg'], ['mesura menys', 'curt'], ['fa menys', 'curt'], ['menys llarg', 'curt'], ['mes gran o mes petit', ''], ['mes petit o mes gran', ''], ['mes llarg o mes curt', ''], ['mes curt o mes llarg', ''],
            ['son tots diferents', 'diversos'], ['tots son diferents', 'diversos'], ['mesuren diferent', 'diversos'],
            ['graus', ''], ['angle recte', ''], ['angles rectes', ''], // no són «grans» ni una «recta»
            ['fan el mateix', 'igual'], ['mesuren el mateix', 'igual'], ['mesuren igual', 'igual'], ['la mateixa mida', 'igual'], ['la mateixa longitud', 'igual'], ['la mateixa llargada', 'igual'],
        ],
        alies: { rodona: 'cercle', rodones: 'cercles', redona: 'cercle' },
        noms: {},
        verbs: { passa: 1, surt: 1 },
        adjs: { igual: true, diferent: true },
        sols: { centre: 1, doble: 1, meitat: 1, llarg: 1, curt: 1, compas: 1, segment: 1, corba: 1, infinit: 1, travessa: 1, surt: 1, dues: 1, passa: 1, parteix: 1, dibuixar: 1, punt: 1, vora: 1, unsol: 1, diversos: 1 },
        temes: {},
        compara: {},
        ortografia: { '@A': 'radi', '@B': 'diàmetre', centre: 'centre', compas: 'compàs' },
        escriptura: { radio: 'radi', radios: 'radis', diametro: 'diàmetre', diametros: 'diàmetres', diametra: 'diàmetre', diamentre: 'diàmetre', centro: 'centre', mitad: 'meitat', mitat: 'meitat' },
        conceptes: {
            surt: ['surt', 1], dues: ['dues', 1], travessa: ['dues', 1],
            // que el radi toqui el centre és cert; el que no fa és continuar fins a l'altra banda
            passa: ['dues', 1, { 'A+': ['toca', 1], 'AB+': ['toca', 1] }], centre: ['toca', 1],
            doble: ['doble', 1], meitat: ['meitat', 1], llarg: ['mes', 1], curt: ['menys', 1], compas: ['compas', 1, { AB: null }], dibuixar: ['compas', 1, { B: null, AB: null, null: null }], parteix: ['parteix', 1], segment: ['segment', 1], corba: ['segment', -1], punt: ['segment', -1], vora: ['vora', 1], infinit: ['infinits', 1], unsol: ['infinits', -1], diversos: ['iguals', -1, { AB: null, null: null }],
            ':igual': ['iguals', 1, { AB: null, null: null }],
        },
        anula: { corba: ['segment', 'vora'], surt: ['centre', 'vora'], dues: ['centre', 'passa'], passa: ['centre'], travessa: ['centre'], parteix: ['meitat'], compas: ['llarg'], doble: ['llarg'], meitat: ['curt'] },
        confusions: [
            // «si el radi fa 5 cm, el diàmetre en fa 10»: el doble, o no
            { ver: 'mig', si: function (r, t) { return doble(t) === true; }, qui: 'B', diu: 'És veritat, sempre mesuro el doble. I d’on a on va cada un de nosaltres?' },
            { si: function (r, t) { return doble(t) === false; }, qui: 'B', diu: 'Compara’ns en la mateixa circumferència. Quants radis has de posar en línia per fer un diàmetre?' },
            { si: function (r, t) { return r.af.some(function (e) { return e.c === ':igual' && !e.neg && (e.qui === 'AB' || (e.qui === null && /^\s*(tenen|mesuren|fan)(?![a-zà-ú])/i.test(t))); }) || (/(s[oó]n|[eé]s) (el mateix|iguals|igual|la mateixa cosa)/i.test(t) && !/\bno\b|\btots els\b/i.test(t) && !r.af.some(function (e) { return e.c !== ':igual'; })); }, qui: 'AB', diu: 'No mesurem el mateix. Compara’ns en la mateixa circumferència. Quin dels dos és més llarg?' },
        ],
    },
};
})());
