/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/circumferencia-ellipse.js
 * ROL: La parella «Circumferència i el·lipse»: una taula de trets i els textos dels tres modes.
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
    id: 'circumferencia-ellipse',
    bloc: 'plana',
    cursos: ['1ESO'],
    inclusio: true, // A és un cas particular de B
    femeni: true, // «Totes dues»
    A: { nom: 'circumferència', el: 'la circumferència', del: 'de la circumferència', El: 'La circumferència', to: 'h-verd', gran: 'circumferencia', mini: 'circumferencia', formes: 'circumferencia circumferencies circunferencia circunferencies' },
    B: { nom: 'el·lipse', el: 'l’el·lipse', del: 'de l’el·lipse', El: 'L’el·lipse', to: 'h-indi', gran: 'ellipse', mini: 'ellipse', formes: 'ellipse ellipses elipse elipses elipsis elips' },
    llibre: { text: 'Llibre de 1r, activitat 6.2', url: 'https://llibre.step-quiz.net/1eso.html#ud6-2' },
    trets: [
        { id: 'tancada', val: ['S', 'S'], diu: 'soc una línia corba tancada', nosaltres: 'som línies corbes tancades', pista: 'Ressegueix-me amb el dit fins que tornis al mateix punt.' },
        { id: 'centre', val: ['S', 'S'], dins: ['distancia'], diu: 'tinc un centre', pista: 'Busca el punt on es tallen tots els diàmetres.' },
        { id: 'doscentres', val: ['N', 'N'], revers: 'centre', diu: 'tinc dos centres', nega: 'no tinc dos centres', pista: 'Busca el punt on es tallen tots els diàmetres.' },
        { id: 'corda', val: ['S', 'S'], diu: 'em pots dibuixar amb dos claus i una corda', pista: 'Recorda la corda lligada als dos claus.' },
        {
            id: 'diametres',
            val: ['S', 'V'],
            diu: 'tinc tots els diàmetres iguals',
            nega: 'puc tenir diàmetres de mides diferents',
            nom: 'els diàmetres',
            pregunta: 'Com són els meus diàmetres?',
            contra: 'I els meus?',
            pista: 'Mesura’m uns quants diàmetres.',
            matis: 'Però si els tinc tots iguals, també soc una circumferència.',
        },
        {
            id: 'distancia',
            val: ['S', 'V'],
            diu: 'tinc tots els punts a la mateixa distància del centre',
            nega: 'puc tenir uns punts més a prop del centre que uns altres',
            nom: 'la distància al centre',
            pregunta: 'A quina distància del centre són els meus punts?',
            contra: 'I els meus?',
            pista: 'Mesura la distància des del centre fins a uns quants punts.',
            matis: 'Però si els tinc tots a la mateixa distància, també soc una circumferència.',
        },
        {
            id: 'eixos',
            val: ['S', 'V'],
            diu: 'tinc infinits eixos de simetria',
            nega: 'puc tenir només dos eixos de simetria',
            nom: 'els eixos de simetria',
            pregunta: 'Quants eixos de simetria tinc?',
            pista: 'Pensa de quantes maneres diferents em pots doblegar per la meitat, de manera que les dues meitats encaixin bé.',
            matis: 'Però si en tinc infinits, també soc una circumferència.',
        },
    ],
    mira: {
        lema: 'Totes dues són línies corbes tancades. Com podem distingir una circumferència d’una el·lipse?',
        cartes: [
            { text: 'Tots els seus punts són a la mateixa distància del centre. Per tant, si dibuixes un diàmetre, sempre mesura el mateix en aquella circumferència.', trets: ['distancia', 'diametres'] },
            { text: 'Els diàmetres d’una el·lipse no tenen per què ser de la mateixa longitud. Fixa’t: aquí n’hi ha un de llarg i un de curt.', trets: ['diametres'] },
        ],
        comuns: [
            { text: 'Un diàmetre queda dividit en dues parts iguals, i el seu punt mig és el centre de la figura.', tret: 'centre' },
            { text: 'Una curiositat: totes dues es poden dibuixar amb dos claus i una corda.', tret: 'corda' },
        ],
        repte: {
            dibuix: 'claus',
            titol: 'Acosta els dos claus i observa què ocorre amb la corba que dibuixa el llapis.',
            text: 'La corda sempre fa 10 cm. Mou el control fins que surti una circumferència.',
            control: 'Distància',
            min: 0,
            max: 8,
            pas: 1,
            inici: 6,
            bo: [0],
            diu: 'És una el·lipse, però no és una circumferència, i ho pots veure perquè té diàmetres diferents: el més llarg fa 10 cm i el més curt fa {b}.',
            fet: 'Ara els dos claus són al mateix punt. Tots els punts de la corba són a 5 cm del centre i, per tant, és una circumferència. Tots els diàmetres valen 10 cm.',
        },
        solapes: [
            {
                p: 'Fas una foto d’un plat rodó des d’un costat de la taula. A la foto, quina línia dibuixa la vora? Una circumferència o una el·lipse?',
                r: 'Una el·lipse, perquè mires el plat de biaix. Per això, quan dibuixem un cilindre, les bases són cercles però les dibuixem amb forma d’el·lipse.',
                dibuix: 'plat',
            },
            {
                p: 'El contorn d’un ou és una el·lipse?',
                r: 'No, però s’hi assembla. En una el·lipse sempre podem trobar DOS eixos de simetria. En canvi, el contorn d’un ou només té UN eix de simetria. El motiu és que un extrem de l’ou és més «punxegut» que l’altre.',
                dibuix: 'ou',
            },
        ],
        relacio: {
            dibuix: 'dinsEllipses',
            punts: [
                {
                    frase: 'Tota circumferència també és una el·lipse. Una el·lipse només serà una circumferència si té tots els diàmetres iguals.',
                    detall: 'La circumferència és l’el·lipse que dibuixem quan els dos claus són al mateix punt.',
                },
            ],
        },
    },
    endevina: {
        endevinalles: [
            { diu: 'Em pots dibuixar amb dos claus, una corda i un llapis.', tret: 'corda', per: 'Si separes els claus, surt una el·lipse més llarga que ampla. En canvi, si els poses al mateix punt, surt una circumferència.' },
            { diu: 'Tots els meus punts sempre són a la mateixa distància del centre.', tret: 'distancia', per: 'Aquesta distància és el radi. En una el·lipse, els punts no tenen per què ser tots a la mateixa distància del centre.' },
            {
                diu: 'Soc una línia corba, però no em tanco mai.',
                altre: { nom: 'una espiral', gran: 'espiral', to: 'h-ambre' },
                per: 'Dono voltes i cada cop soc més lluny del centre. En canvi, si ressegueixes una circumferència o una el·lipse amb el dit, sempre tornes al punt on has començat.',
            },
            { diu: 'Si una roda té la meva forma, el seu centre no puja ni baixa quan roda per un terra pla.', tret: 'distancia', per: 'Tots els meus radis són iguals, i per això el centre de la roda sempre és a la mateixa altura del terra. En canvi, amb una roda aixafada, el centre pujaria i baixaria.' },
            { diu: 'Una el·lipse és una circumferència.', smm: true, ok: 1, per: 'Una el·lipse no sempre és una circumferència. Ho serà només si té tots els diàmetres iguals.', dibuix: 'tresEllipses' },
        ],
        final: {
            p: 'Retallem un cercle i una el·lipse de paper, i els dobleguem de manera que les dues meitats coincideixin. De quantes maneres ho podem fer?',
            r: 'Amb el cercle, d’infinites maneres, perquè qualsevol diàmetre és un eix de simetria. En canvi, si l’el·lipse té diàmetres de mides diferents, només de dues.',
            dibuix: 'eixos',
        },
    },
    explica: {
        model: 'Totes dues són línies corbes tancades. La circumferència té tots els punts a la mateixa distància del centre; en canvi, l’el·lipse pot tenir un diàmetre més llarg que un altre.',
        vague: 'Amb això encara no ens distingeixes. Fixa’t en els diàmetres o en la distància des del centre fins a cada punt.',
        relacio: { qui: 'B', diu: 'És veritat, tota circumferència també és una el·lipse. I a mi, què em falta per ser una circumferència?' },
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            centre: 'centre centres centro',
            radi: 'radi radis radio radios',
            diametre: 'diametre diametres diametro diametros',
            eix: 'eix eixos ejes',
            infinit: 'infinit infinits infinites',
            rodo: 'rodona rodones rodo rodons redona redones redonda redondo circular',
            aixafat: 'aixafada aixafades aixafat xafada xafat aplastada aplanada estirada allargada allargat ovalada ovalat oval ovals ovalo deformada esclafada',
            llarg: 'llarg llarga llargs llargues curt curta curts curtes ample ampla amplada estret estreta',
            corba: 'corba corbes corbada curva',
            tancada: 'tancada tancades tancat cerrada',
            corda: 'corda cordes cuerda cordill clau claus',
            focus: 'focus focos',
            compas: 'compas',
            ou: 'ou ous huevo',
            cercle: 'cercle cercles circol circulo',
        },
        expressions: [
            ['a la mateixa distancia', 'equidista'], ['la mateixa distancia', 'equidista'], ['igual de lluny', 'equidista'], ['equidistants', 'equidista'],
            ['a diferent distancia', 'mesaprop'], ['a diferents distancies', 'mesaprop'], ['a distancies diferents', 'mesaprop'], ['mes a prop', 'mesaprop'], ['mes aprop', 'mesaprop'], ['mes lluny', 'mesaprop'],
            ['igual per tot arreu', 'rodo'], ['igual a tot arreu', 'rodo'], ['igual per tots els costats', 'rodo'], ['igual de tots els costats', 'rodo'], ['el mateix per tots els costats', 'rodo'], ['el mateix per tot arreu', 'rodo'], ['igual per totes bandes', 'rodo'],
            ['mes gran d un costat', 'llarg'], ['mes alta que ampla', 'llarg'], ['mes ampla que alta', 'llarg'],
            ['vista de costat', 'aixafat'], ['vist de costat', 'aixafat'], ['vista de biaix', 'aixafat'], ['vist de biaix', 'aixafat'], ['de biaix', 'aixafat'],
        ],
        noms: { diametre: 'compta', radi: 'compta', eix: 'compta', centre: 'compta' },
        adjs: { igual: true, diferent: true, infinit: 'eix', gran: true, petit: true },
        sols: { rodo: 1, aixafat: 1, llarg: 1, corba: 1, tancada: 1, corda: 1, compas: 1, focus: 1, equidista: 1, mesaprop: 1, radi: 1, centre: 1 },
        temes: { diametre: 'diametres', radi: 'distancia', eix: 'eixos', centre: 'distancia' },
        compara: { diametre: 'diametres', radi: 'distancia', eix: 'eixos' },
        ortografia: { '@A': 'circumferència', '@B': 'el·lipse', diametre: 'diàmetre', radi: 'radi', centre: 'centre' },
        escriptura: { circunferencia: 'circumferència', circunferencies: 'circumferències', elipse: 'el·lipse', elipses: 'el·lipses', elipsis: 'el·lipse', diametro: 'diàmetre', diametros: 'diàmetres', radio: 'radi', radios: 'radis', centro: 'centre', ovalo: 'oval', redonda: 'rodona', redona: 'rodona' },
        conceptes: {
            igualmida: ['diametres', 1], mesdunamida: ['diametres', -1], rodo: ['diametres', 1], aixafat: ['diametres', -1], llarg: ['diametres', -1], corba: ['tancada', 1], tancada: ['tancada', 1], corda: ['corda', 1], focus: ['distancia', -1, { A: null }], compas: ['distancia', 1],
            equidista: ['distancia', 1], mesaprop: ['distancia', -1], centre: ['centre', 1], 'centre:1': ['centre', 1], 'centre:2': ['doscentres', 1],
            'diametre:igual': ['diametres', 1], 'diametre:diferent': ['diametres', -1], 'diametre:gran': ['diametres', -1], 'diametre:petit': ['diametres', -1], 'diametre:2': ['diametres', -1],
            radi: ['distancia', 1], 'radi:igual': ['distancia', 1], 'radi:diferent': ['distancia', -1], 'radi:gran': ['distancia', -1], 'radi:petit': ['distancia', -1], 'radi:2': ['distancia', -1], 'radi:1': ['distancia', 1],
            'eix:infinit': ['eixos', 1], 'eix:2': ['eixos', -1],
        },
        anula: { 'radi:diferent': ['radi'], 'radi:gran': ['radi'], 'radi:petit': ['radi'], 'radi:2': ['radi'], 'centre:2': ['centre'], equidista: ['centre'], mesaprop: ['centre'], focus: ['centre'] },
        confusions: [
            { ver: 'mig', si: function (r) { return r.mots.some(function (m) { return m.l === 'ou'; }); }, qui: 'B', diu: 'Un ou té un extrem més punxegut que l’altre, i jo no. Com són els meus diàmetres?' },
            {
                ver: 'mig',
                si: function (r) {
                    return r.mots.some(function (m) { return m.l === 'cercle'; }) && !r.af.some(function (e) { return !/^(rodo|corba|tancada)$/.test(e.c); });
                },
                qui: 'A',
                diu: 'El cercle també té tot el que hi ha a dins, i jo només soc la línia. Com són els meus diàmetres?',
            },
            { si: function (r) { return r.relacio === 'B-es-A' && !r.af.length; }, qui: 'B', diu: 'No sempre soc una circumferència. De vegades em falta una cosa. Quina?' },
        ],
    },
});
