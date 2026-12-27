/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/convex-concau.js
 * ROL: La parella «Polígon convex i còncau»: una taula de trets i els textos dels tres modes.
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
    /** «Si uneixes dos punts, el segment queda a dins» (o «surt a fora»): true si és cert de qui ho diu, false si no; null si la frase no en parla. */
    function dosPunts(r) {
        function hiEs(l) {
            return r.mots.some(function (m) { return m.l === l; });
        }
        var a = hiEs('@A'),
            b = hiEs('@B'),
            no = hiEs('no') || hiEs('cap');
        if (!hiEs('dospunts') || a === b || hiEs('dins') === hiEs('fora') || no) return null;
        return hiEs('dins') === a;
    }
    return {
    id: 'convex-concau',
    titol: ['polígon convex', 'còncau'],
    bloc: 'plana',
    cursos: ['1ESO'],
    A: { nom: 'polígon convex', el: 'el polígon convex', del: 'del polígon convex', El: 'El polígon convex', to: 'h-mar', gran: 'convex', mini: 'convex', formes: 'convex convexos convexa convexes convexe convexs convexo comvex combex conbex' },
    B: { nom: 'polígon còncau', el: 'el polígon còncau', del: 'del polígon còncau', El: 'El polígon còncau', to: 'h-vermell', gran: 'concau', mini: 'concau', formes: 'concau concaus concava concaves concavo concavos concav comcau concab' },
    llibre: { text: 'Llibre de 1r, activitat 6.4', url: 'https://llibre.step-quiz.net/1eso.html#ud6-4' },
    trets: [
        { id: 'costats', val: ['S', 'S'], diu: 'tinc tants angles com costats', pista: 'Compta’m els angles i els costats.' },
        { id: 'rectes', val: ['S', 'S'], diu: 'tinc tots els costats rectes', pista: 'Fixa’t bé en els meus costats.' },
        { id: 'suma', val: ['S', 'S'], diu: 'tinc angles que sempre sumen el mateix, si no em canvies el nombre de costats', nosaltres: 'tenim angles que sumen el mateix, si tenim el mateix nombre de costats', pista: 'Compta’m els costats i suma’m els angles.' },
        { id: 'entrant', val: ['N', 'S'], diu: 'tinc algun angle de més de 180°', no: 'no tinc cap angle de més de 180°', nega: 'no tinc cap angle de més de 180°', nom: 'els angles', pregunta: 'Com són els meus angles?', contra: 'I els meus?', pista: 'Busca’m l’angle més gran.' },
        { id: 'menys', val: ['S', 'N'], diu: 'tinc tots els angles de menys de 180°', nega: 'no tinc tots els angles de menys de 180°', nom: 'els angles', pregunta: 'Com són els meus angles?', contra: 'I els meus?', pista: 'Busca’m l’angle més gran.' },
        { id: 'diagonals', val: ['S', 'N'], possible: true, diu: 'tinc totes les diagonals a dins', nega: 'no tinc totes les diagonals a dins', nom: 'les diagonals', pregunta: 'On són les meves diagonals?', contra: 'I les meves?', pista: 'Traça’m totes les diagonals.' },
        { id: 'segment', val: ['S', 'N'], diu: 'tinc a dins tots els segments que uneixen dos punts meus', nega: 'no tinc a dins tots els segments que uneixen dos punts meus', pregunta: 'Si uneixes dos punts de dins meu, per on passa el segment?', contra: 'I si són dins meu?', pista: 'Marca dos punts a dins meu i uneix-los amb un segment.' },
        { id: 'tall', val: ['S', 'N'], possible: true, diu: 'sempre em divideixo en dos trossos amb un tall recte', nega: 'em puc dividir en més de dos trossos amb un sol tall recte', pregunta: 'Quants trossos surten si em talles amb un sol tall recte?', contra: 'I si em talles a mi?', pista: 'Imagina’t que em talles en línia recta.' },
        { id: 'goma', val: ['N', 'S'], diu: 'deixo un forat quan m’envoltes amb una goma elàstica', nega: 'no deixo cap forat quan m’envoltes amb una goma elàstica', pregunta: 'Què passa si m’envoltes amb una goma elàstica?', contra: 'I si m’envoltes a mi?', pista: 'Imagina’t una goma elàstica ben tibant al meu voltant.' },
        { id: 'regular', val: ['S', 'N'], possible: true, diu: 'puc ser un polígon regular', nega: 'no puc ser un polígon regular', pregunta: 'Puc ser un polígon regular?', contra: 'I jo?', pista: 'Pensa com són els angles d’un polígon regular.' },
        { id: 'quadrat', val: ['S', 'N'], possible: true, diu: 'puc ser un quadrat, un rectangle o un rombe', nega: 'no puc ser ni un quadrat, ni un rectangle, ni un rombe', pregunta: 'Puc ser un quadrat?', contra: 'I jo?', pista: 'Pensa com són els angles d’un quadrat, d’un rectangle o d’un rombe.' },
        { id: 'estrella', val: ['N', 'S'], possible: true, diu: 'puc tenir forma d’estrella o de fletxa', nega: 'no puc tenir forma d’estrella ni de fletxa', pregunta: 'Puc tenir forma d’estrella?', contra: 'I jo?', pista: 'Dibuixa una estrella i busca’n l’angle més gran.' },
        { id: 'triangle', val: ['S', 'N'], possible: true, diu: 'puc ser un triangle', nega: 'no puc ser un triangle', pregunta: 'Puc ser un triangle?', contra: 'I jo?', pista: 'Pensa quant sumen els angles d’un triangle.' },
    ],
    mira: {
        lema: 'Tots dos són polígons. Com podem distingir un polígon convex d’un polígon còncau?',
        cartes: [
            { text: 'Tots els seus angles fan menys de 180°. En aquest pentàgon, l’angle més gran fa 125°, és a dir, menys de 180°.', trets: ['menys'] },
            { text: 'Té algun angle que, mesurat per dins, fa més de 180°. En aquest pentàgon n’hi ha un de 240°.', trets: ['entrant'] },
        ],
        comuns: [
            { text: 'Tenen tants vèrtexs i tants angles com costats.', tret: 'costats' },
            {
                text: 'Una curiositat: per exemple, dos pentàgons diferents sempre compleixen que els seus angles sumen la mateixa quantitat. Suma els angles d’aquests dos pentàgons.',
                tret: 'suma',
                perque: {
                    r: 'Amb dues diagonals, tots dos pentàgons queden dividits en tres triangles, i els angles de cada triangle sumen 180°. Per tant, en tots dos pentàgons els angles sumen 540°.',
                    dibuix: 'tresTriangles',
                },
            },
        ],
        repte: {
            dibuix: 'quartVertex',
            titol: 'Mou el vèrtex de baix cap amunt i observa què ocorre amb les dues diagonals.',
            text: 'Mou el control fins que una de les diagonals quedi a fora.',
            control: 'Angle',
            min: 100,
            max: 240,
            pas: 20,
            inici: 100,
            bo: [200, 220, 240],
            trams: [{ fins: 160, diu: 'Les dues diagonals queden a dins. És un polígon convex, i ho pots veure perquè tots els angles fan menys de 180°. L’angle inferior mesura {a}°.' }],
            diu: 'Ara l’angle inferior mesura 180°. Els dos costats de baix estan alineats i, per tant, la figura és un triangle.',
            fet: 'Ara l’angle inferior mesura {a}°, és a dir, més de 180°. Per tant, és un polígon còncau, i una de les dues diagonals queda a fora.',
        },
        solapes: [
            {
                p: 'Retallem un polígon de paper i el partim amb un sol tall recte. Quants trossos en poden sortir?',
                r: 'Si el polígon és convex, sempre surten dos trossos. En canvi, si és còncau, poden sortir més trossos. Fixa’t: amb aquest polígon en forma de M surten cinc trossos.',
                dibuix: 'tallM',
            },
            {
                p: 'Una estrella de cinc puntes també és un polígon. Quants costats té? És convex o còncau?',
                r: 'Té deu costats i és un polígon còncau. En aquesta estrella, els angles de les cinc puntes fan 36°. En canvi, els altres cinc angles, mesurats per dins, fan 252°.',
                dibuix: 'estrella',
            },
        ],
        relacio: {
            dibuix: 'grupsConvexos',
            punts: [
                {
                    frase: 'Un polígon, o bé és convex, o bé és còncau, però no és mai les dues coses alhora.',
                    detall: 'Per saber-ho, busca l’angle més gran. Si fa menys de 180°, el polígon és convex. Si fa més de 180°, el polígon és còncau.',
                },
            ],
        },
    },
    endevina: {
        endevinalles: [
            { diu: 'Si tinc quatre costats, els meus angles sempre sumen 360°.', tret: 'suma', per: 'Tots els quadrilàters, convexos o còncaus, es poden dividir en dos triangles amb una diagonal. Els angles de cada triangle sumen 180° i, per tant, en total sumen 360°.' },
            { diu: 'Si uneixes dos punts de dins meu amb un segment, el segment no surt mai a fora.', tret: 'segment', per: 'En un polígon convex passa sempre, siguin quins siguin els dos punts. En canvi, en un polígon còncau, alguns segments surten a fora i tornen a entrar.' },
            { diu: 'Si m’envoltes amb una goma elàstica ben tibant, sempre queda un forat entre la goma i jo.', tret: 'goma', per: 'La goma va en línia recta d’un vèrtex a un altre i no pot entrar cap endins. En canvi, un polígon convex toca la goma en tota la seva vora.' },
            {
                diu: 'No tinc cap vèrtex que apunti cap endins, però tampoc no tinc costats.',
                altre: { nom: 'un cercle', gran: 'cercleLlis', to: 'h-verd' },
                per: 'Soc una figura convexa, però no soc un polígon. La vora d’un polígon està formada per segments. En canvi, la meva vora és una circumferència.',
            },
            { diu: 'Un triangle és un polígon còncau.', smm: true, ok: 2, per: 'Els tres angles d’un triangle sumen 180°. Per tant, cap dels tres no pot fer més de 180°, i tots els triangles són convexos.', dibuix: 'angleGran' },
        ],
        final: {
            p: 'La sala d’un museu té forma de polígon. Un vigilant ha de veure tota la sala sense moure’s del seu lloc. On el podem posar?',
            r: 'Si la sala és un polígon convex, el pots posar on vulguis, perquè cap paret no li tapa res. Si és un polígon còncau, has de triar bé el lloc, i de vegades fa falta més d’un vigilant.',
            dibuix: 'museu',
        },
    },
    explica: {
        model: 'Un polígon convex té tots els angles de menys de 180°. En canvi, un polígon còncau té algun angle de més de 180°.',
        vague: 'Amb això encara no ens distingeixes. Busca l’angle més gran de cada un, o traça’ns les diagonals.',
    },
    // Vocabulari del lector de frases (js/motor/lector.js)
    lector: {
        mots: {
            angle: 'angle angles angul anguls angulo angulos cantonada cantonades esquina esquines',
            costat: 'costat costats lado lados aresta arestes',
            vertex: 'vertex vertexs vertice vertices punta puntes pic pics',
            diagonal: 'diagonal diagonals diagonales',
            dins: 'dins dintre dentro interior',
            fora: 'fora fuera exterior',
            entrant: 'entrant entrants endins endintre entrada entrades enfonsat enfonsada enfonsats mossegat mossegada mossegades esquerda cova buit',
            enfora: 'enfora',
            forat: 'forat forats agujero',
            corba: 'tort torts corba corbes corbat corbats corbada corbades rodo rodons rodona rodones arrodonit arrodonits curva curvas curvo curvos',
            regular: 'regular regulars',
            irregular: 'irregular irregulars',
            triangle: 'triangle triangles triangulo',
            goma: 'goma',
            mes180: '185 190 195 200 210 220 225 230 240 245 250 260 270 280 290 300 310 315 320 330 340 345 350',
            quadrat: 'quadrat quadrats rectangle rectangles rombe rombes',
            estrella: 'estrella estrelles fletxa fletxes',
            tros: 'tros trossos',
        },
        expressions: [
            ['mes de 180 graus', 'mes180'], ['mes de 180', 'mes180'], ['mes que 180', 'mes180'], ['mes gran de 180', 'mes180'], ['mes grans de 180', 'mes180'], ['mes gran que 180', 'mes180'], ['mes grans que 180', 'mes180'], ['major de 180', 'mes180'], ['majors de 180', 'mes180'], ['major que 180', 'mes180'], ['majors que 180', 'mes180'], ['major a 180', 'mes180'], ['superior a 180', 'mes180'], ['superiors a 180', 'mes180'], ['supera els 180', 'mes180'], ['superen els 180', 'mes180'], ['supera 180', 'mes180'], ['superen 180', 'mes180'], ['superi els 180', 'mes180'], ['passa de 180', 'mes180'], ['passen de 180', 'mes180'], ['passi de 180', 'mes180'], ['passa dels 180', 'mes180'], ['passen dels 180', 'mes180'], ['mes gran que un angle pla', 'mes180'], ['mes gran que un pla', 'mes180'], ['mes de mitja volta', 'mes180'],
            ['mas de 180', 'mes180'], ['mayor de 180', 'mes180'], ['mayor que 180', 'mes180'], ['menos de 180', 'menys180'], ['menor de 180 graus', 'menys180'], ['falta un tros', 'entrant'],
            ['menys de 180 graus', 'menys180'], ['menys de 180', 'menys180'], ['menys que 180', 'menys180'], ['mes petit de 180', 'menys180'], ['mes petits de 180', 'menys180'], ['mes petit que 180', 'menys180'], ['mes petits que 180', 'menys180'], ['menor de 180', 'menys180'], ['menors de 180', 'menys180'], ['menor que 180', 'menys180'], ['menors que 180', 'menys180'], ['menors a 180', 'menys180'], ['menor a 180', 'menys180'], ['inferior a 180', 'menys180'], ['inferiors a 180', 'menys180'], ['per sota de 180', 'menys180'], ['per sobre de 180', 'mes180'],
            ['angle concau', 'entrant'], ['angles concaus', 'entrant'], ['angle convex', 'convexs'], ['angles convexos', 'convexs'],
            ['cap endins', 'entrant'], ['cap a dins', 'entrant'], ['cap dins', 'entrant'], ['cap endintre', 'entrant'], ['cap a dintre', 'entrant'], ['cap al mig', 'entrant'], ['cap a l interior', 'entrant'], ['hacia dentro', 'entrant'], ['tots cap enfora', 'totenfora'], ['tots cap a fora', 'totenfora'], ['totes cap enfora', 'totenfora'], ['totes cap a fora', 'totenfora'], ['tot cap enfora', 'totenfora'], ['tot cap a fora', 'totenfora'], ['tots els vertexs cap enfora', 'totenfora'], ['tots els vertexs cap a fora', 'totenfora'], ['totes les cantonades cap enfora', 'totenfora'], ['totes les cantonades cap a fora', 'totenfora'], ['totes les puntes cap enfora', 'totenfora'], ['totes les puntes cap a fora', 'totenfora'], ['forma de l', 'estrella'], ['forma de u', 'estrella'], ['forma de m', 'estrella'], ['lletra l', 'estrella'],
            ['cap enfora', 'enfora'], ['cap a fora', 'enfora'], ['cap fora', 'enfora'], ['cap a l exterior', 'enfora'], ['hacia fuera', 'enfora'], ['es fica', 'entrant'], ['es doblega cap a dins', 'entrant'], ['entra cap a dins', 'entrant'], ['entra cap endins', 'entrant'], ['part que entra', 'entrant'],
            ['a dins', 'dins'], ['per dins', 'dins'], ['a dintre', 'dins'], ['per dintre', 'dins'], ['dins del poligon', 'dins'], ['dins de la figura', 'dins'], ['a l interior', 'dins'], ['a fora', 'fora'], ['per fora', 'fora'], ['a l exterior', 'fora'], ['fora del poligon', 'fora'], ['fora de la figura', 'fora'], ['surt a fora', 'fora'], ['surten a fora', 'fora'], ['surt fora', 'fora'], ['surten fora', 'fora'], ['surt del poligon', 'fora'], ['surten del poligon', 'fora'], ['surt de la figura', 'fora'], ['surten de la figura', 'fora'], ['se surten', 'fora'], ['se surt', 'fora'],
            ['dos trossos', 'dostrossos'], ['2 trossos', 'dostrossos'], ['dues parts', 'dostrossos'], ['2 parts', 'dostrossos'], ['mes de dos trossos', 'mestrossos'], ['mes de 2 trossos', 'mestrossos'], ['mes de dues parts', 'mestrossos'], ['mes de 2 parts', 'mestrossos'], ['tres trossos', 'mestrossos'], ['3 trossos', 'mestrossos'], ['mes trossos', 'mestrossos'], ['molts trossos', 'mestrossos'],
            ['goma elastica', 'goma'], ['queda un forat', 'forat'], ['un forat al mig', ''], ['forat al mig', ''], ['forat a dins', ''],
            ['d un punt a un altre', 'dospunts'], ['d un punt a l altre', 'dospunts'], ['sense sortir', 'dins'], ['sense sortir ne', 'dins'], ['entra un vertex', 'entrant'], ['forma de lluna', 'corba'],
            ['dos punts', 'dospunts'], ['2 punts', 'dospunts'],
            ['costats rectes', 'crectes'], ['costat recte', 'crectes'], ['costats son rectes', 'crectes'], ['costats son segments', 'crectes'], ['formats per segments', 'crectes'], ['linies rectes', 'crectes'],
            ['mateix nombre de', 'igual'], ['tants angles com costats', 'igualnombre'], ['mateix nombre d angles que de costats', 'igualnombre'], ['mateix nombre de costats que d angles', 'igualnombre'], ['mateix nombre de costats que de vertexs', 'igualnombre'], ['mateix nombre de vertexs que de costats', 'igualnombre'], ['tants costats com angles', 'igualnombre'], ['tants vertexs com costats', 'igualnombre'],
        ],
        noms: { angle: 'compta', costat: 'compta', vertex: 'compta', diagonal: 'compta' },
        adjs: { dins: 'diagonal', fora: 'diagonal', igual: true, diferent: true, gran: true, petit: true },
        sols: { mes180: 1, menys180: 1, entrant: 1, enfora: 1, totenfora: 1, quadrat: 1, estrella: 1, convexs: 1, corba: 1, triangle: 1, forat: 1, goma: 1, dostrossos: 1, mestrossos: 1, igualnombre: 1, regular: 1, irregular: 1, dospunts: 1, crectes: 1 },
        temes: { angle: 'menys', diagonal: 'diagonals' },
        compara: { angle: 'menys', diagonal: 'diagonals' },
        ortografia: { '@A': 'convex', '@B': 'còncau', angle: 'angle', diagonal: 'diagonal' },
        escriptura: { angul: 'angle', anguls: 'angles', angulo: 'angle', angulos: 'angles', lado: 'costat', lados: 'costats', vertice: 'vèrtex', vertices: 'vèrtexs', concavo: 'còncau', convexo: 'convex', diagonales: 'diagonals' },
        conceptes: {
            mes180: ['entrant', 1], menys180: ['menys', 1], entrant: ['entrant', 1], convexs: ['menys', 1], forat: ['entrant', 1],
            enfora: ['entrant', -1, { B: null, AB: null }],
            'diagonal:dins': ['diagonals', 1], 'diagonal:fora': ['diagonals', -1],
            corba: ['rectes', -1], crectes: ['rectes', 1], regular: ['regular', 1], dostrossos: ['tall', 1], mestrossos: ['tall', -1], igualnombre: ['costats', 1],
            totenfora: ['entrant', -1], quadrat: ['quadrat', 1, { null: null }], estrella: ['estrella', 1, { null: null }], irregular: ['regular', -1, { A: null, AB: null, null: null }],
            triangle: ['triangle', 1, { null: null }],
        },
        anula: { mestrossos: ['dostrossos'], entrant: ['angle:dins', 'vertex:dins'], dospunts: ['diagonal:dins', 'diagonal:fora'], totenfora: ['enfora'] },
        confusions: [
            { si: function (r, t) { return /tots els (seus )?angles[^.,]*(m[eé]s (grans? )?(de|que) 180|passen de 180)/i.test(t) && !/convex[^.,]*tots els|no tots/i.test(t); }, qui: 'B', diu: 'Tots els meus angles, no. Quants en trobes que facin més de 180°?' },
            { si: function (r, t) { return /convex[^.,]*\bregulars?\b/i.test(t) && !/\b(pot|poden|no)\b/i.test(t.split(/regular/i)[0]); }, qui: 'A', diu: 'No sempre soc regular. Per exemple, un rectangle de 6 cm × 2 cm és convex, però no és regular.' },
            { si: function (r, t) { return /(convex i c[oòó]ncau|c[oòó]ncau i convex)[^.]*(alhora|a la vegada)/i.test(t) && !/\bno\b|\bmai\b/i.test(t); }, qui: 'AB', diu: 'Totes dues coses alhora, no. Pensa en l’angle més gran. Pot fer més de 180° i menys de 180° a la vegada?' },
            // «si uneixes dos punts, el segment queda a dins / surt a fora»
            { ver: 'mig', si: function (r) { return dosPunts(r) === true; }, qui: 'AB', diu: 'És veritat, i sempre es compleix. Què ha de passar amb els angles perquè un segment pugui sortir a fora?' },
            { si: function (r) { return dosPunts(r) === false; }, qui: 'AB', diu: 'Fes la prova. Marca dos punts a dins de cada un de nosaltres i uneix-los. Per on passa el segment?' },
        ],
    },
};
})());
