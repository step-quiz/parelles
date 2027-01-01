/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/poliedre-revolucio.js
 * ROL: La parella «Poliedre i cos de revolució»: una taula de trets i els textos dels tres modes.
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
    // qui parla de «l’esfera» parla d’un cos de revolució, i qui parla d’«un cub», d’un poliedre
    var POLIEDRES = 'cub cubs prisma prismes piramide piramides dau daus ortoedre ortoedres tetraedre octaedre icosaedre caixa caixes capsa capses'.split(' '),
        RODONS = 'cilindre cilindres con cons esfera esferes pilota pilotes bola boles llauna llaunes lata latas tub tubs'.split(' ');
    /** «Un cub és un poliedre», «és com una pilota», «pot ser un con»: els exemples de cada un. */
    function exemples() {
        var l = [];
        [[POLIEDRES, '@A', 'exA', ['es un poliedre', 'son poliedres', 'tambe es un poliedre', 'tambe son poliedres', 'es poliedre']], [RODONS, '@B', 'exB', ['es un cos de revolucio', 'son cossos de revolucio', 'tambe es un cos de revolucio', 'tambe son cossos de revolucio', 'es de revolucio', 'son de revolucio']]].forEach(function (g) {
            g[0].forEach(function (n) {
                g[3].forEach(function (x) { l.push([n + ' ' + x, g[1] + ' ' + g[2]]); });
                ['com', 'com un', 'com una', 'com el', 'com la', 'com l', 'com els', 'com les', 'com ara', 'com ara un', 'com ara una', 'com ara el', 'com ara la', 'com ara l', 'exemple', 'exemple un', 'exemple una', 'exemple el', 'exemple la', 'exemple l', 'exemple els', 'exemple les', 'pot ser un', 'pot ser una', 'pot ser el', 'pot ser la'].forEach(function (x) { l.push([x + ' ' + n, g[2]]); });
            });
        });
        // «un cub, un prisma o una piràmide», en qualsevol ordre: és un sol exemple, encara que hi hagi comes
        [
            [['un cub', 'un prisma', 'una piramide'], '@A', 'exA'],
            [['el cub', 'el prisma', 'la piramide'], '@A', 'exA'],
            [['un cilindre', 'un con', 'una esfera'], '@B', 'exB'],
            [['el cilindre', 'el con', 'l esfera'], '@B', 'exB'],
        ].forEach(function (g) {
            g[0].forEach(function (a) {
                g[0].forEach(function (b) {
                    g[0].forEach(function (c) {
                        if (a === b || b === c || a === c) return;
                        ['i', 'o', 'ni'].forEach(function (n) {
                            var t = a + ' , ' + b + ' ' + n + ' ' + c;
                            l.push(['pot ser ' + t, g[2]], ['com ' + t, g[2]], [t, g[1] + ' ' + g[2]]);
                        });
                    });
                });
            });
        });
        return l;
    }
    var A = '(poliedres?|cubs?|prism[ae]s?|pir[aà]mides?|daus?|ortoedres?|capsa|capses|caix[ae]s?)(?![a-zà-ú])',
        B = '(cos(?:sos)? de revoluci[oó]|cilindres?|cons?|esfer[ae]s?|pilot[ae]s?|bol[ae]s?|llaun[ae]s?|lat[ae]s?|tubs?)(?![a-zà-ú])';
    /** «Una caixa de sabates és un poliedre», «l’esfera no és un poliedre»: és veritat, però encara no diu per què. */
    function exempleBo(t) {
        var P = 'poliedres?', R = 'cos(?:sos)? de revoluci[oó]', art = ' (?:un |uns |el |els |cap )?';
        function diu(qui, no, que) { return new RegExp('(^|[^a-zà-ú])' + qui + '(?: de [a-zà-ú]+)?' + (no ? ' no' : '') + ' ([eé]s|s[oó]n)(?: mai)?' + art + que + '\\s*[.!]*\\s*$', 'i').test(t); }
        return diu(A, false, P) || diu(B, false, R) || diu(A, true, R) || diu(B, true, P);
    }
    /** «Un cos de revolució és un poliedre», «la piràmide és un cos de revolució»: és fals. */
    function barreja(t) {
        var es = ' (tamb[eé] |sempre )?([eé]s|s[oó]n|pot ser|poden ser) (tamb[eé] |sempre )?(un |una |uns |unes |el |la |l’|l\'|els |les )?';
        return !/\bno\b|\bmai\b|\bcap\b|\bni\b/i.test(t) && (new RegExp('(^|[^a-zà-ú])' + A + es + B, 'i').test(t) || new RegExp('(^|[^a-zà-ú])' + B + es + A, 'i').test(t));
    }
    return {
        id: 'poliedre-revolucio',
        bloc: 'espai',
        cursos: ['2ESO'],
        A: { nom: 'poliedre', el: 'el poliedre', del: 'del poliedre', El: 'El poliedre', to: 'h-lila', gran: 'poliedre', mini: 'poliedre', formes: 'poliedre poliedres poliedro poliedros poliedra poliadre ' + POLIEDRES.join(' ') },
        B: { nom: 'cos de revolució', el: 'el cos de revolució', del: 'del cos de revolució', El: 'El cos de revolució', to: 'h-taronja', gran: 'revolucio', mini: 'revolucio', formes: 'revolucio revolucions revolucion ' + RODONS.join(' ') },
        llibre: { text: 'Llibre de 2n, activitat 5.9', url: 'https://llibre.step-quiz.net/2eso.html#ud5-9' },
        trets: [
            { id: 'cos', val: ['S', 'S'], diu: 'soc un cos geomètric', nosaltres: 'som cossos geomètrics', pista: 'Pensa si ocupo un espai.' },
            { id: 'volum', val: ['S', 'S'], diu: 'tinc volum', pista: 'Pensa si ocupo un espai.' },
            { id: 'planes', val: ['S', 'N'], revers: 'corba', diu: 'tinc totes les cares planes', nega: 'no tinc totes les superfícies planes', pregunta: 'Com són les meves superfícies?', contra: 'I les meves?', pista: 'Imagina’t que em passes la mà per tot arreu.' },
            { id: 'corba', val: ['N', 'S'], revers: 'planes', diu: 'tinc alguna superfície corba', nega: 'no tinc cap superfície corba', pregunta: 'Com són les meves superfícies?', contra: 'I les meves?', pista: 'Imagina’t que em passes la mà per tot arreu.' },
            { id: 'poligons', val: ['S', 'N'], diu: 'tinc cares que són polígons', nega: 'no tinc cap cara que sigui un polígon', nom: 'les cares', pregunta: 'Quines figures són les meves cares?', contra: 'I les meves?', pista: 'Fixa’t bé en les meves cares.' },
            { id: 'gira', val: ['N', 'S'], revers: 'planes', diu: 'surto de fer girar una figura plana', nega: 'no surto de fer girar cap figura plana', pregunta: 'Puc sortir de fer girar una figura plana?', contra: 'I jo?', pista: 'Pensa si em veus igual des de tots els costats.' },
            { id: 'eix', val: ['N', 'S'], possible: true, diu: 'puc girar al voltant del meu eix sense que es noti', nega: 'no puc girar sense que es noti', pregunta: 'Què veus si em fas girar?', contra: 'I a mi?', pista: 'Imagina’t que em fas girar com si fos una baldufa.' },
            { id: 'roda', val: ['N', 'S'], possible: true, diu: 'puc rodolar', nega: 'no puc rodolar', pregunta: 'Puc rodolar?', contra: 'I jo?', pista: 'Recorda què ocorre a la rampa.' },
            { id: 'arestes', val: ['S', 'N'], diu: 'tinc arestes', nega: 'no tinc cap aresta', no: 'no tinc cap aresta', nom: 'les arestes', pregunta: 'Tinc arestes?', pista: 'Busca’m un segment on es trobin dues cares.' },
            { id: 'vertexs', val: ['S', 'V'], diu: 'tinc vèrtexs', nega: 'puc no tenir cap vèrtex', nom: 'els vèrtexs', pregunta: 'Tinc vèrtexs?', pista: 'Pensa en un cub i en una esfera.', matis: 'Però un con sí que en té un.' },
            { id: 'exemplesA', val: ['S', 'N'], possible: true, revers: 'exemplesB', diu: 'puc ser un cub, un prisma o una piràmide', nega: 'no puc ser un cub, un prisma ni una piràmide', pregunta: 'Quins cossos puc ser?', contra: 'I jo?', pista: 'Mira si tenen totes les cares planes.' },
            { id: 'exemplesB', val: ['N', 'S'], possible: true, revers: 'exemplesA', diu: 'puc ser un cilindre, un con o una esfera', nega: 'no puc ser un cilindre, un con ni una esfera', pregunta: 'Quins cossos puc ser?', contra: 'I jo?', pista: 'Mira si tenen alguna superfície corba.' },
        ],
        mira: {
            lema: 'Tots dos són cossos geomètrics. Com podem distingir un poliedre d’un cos de revolució?',
            cartes: [
                { text: 'Totes les seves cares són planes, i cadascuna d’elles és un polígon. Per exemple, un cub, un prisma i una piràmide són poliedres.', trets: ['planes', 'poligons'] },
                { text: 'Surt quan fem girar una figura plana una volta sencera al voltant d’un eix. Per exemple, un cilindre, un con i una esfera són cossos de revolució.', trets: ['gira'] },
            ],
            comuns: [
                { text: 'Tenen volum. Estem en 3D, o sigui, a l’espai.', tret: 'volum' },
                { text: 'Una curiositat: per exemple, una pila de fulls iguals forma un prisma i una pila de monedes iguals forma un cilindre. En tots dos casos, el volum és l’àrea de la base per l’altura, perquè totes les capes són iguals.', tret: 'volum' },
            ],
            repte: {
                dibuix: 'rampa',
                titol: 'Inclina la rampa i observa quins cossos roden.',
                text: 'Mou el control fins que l’esfera arribi a baix de tot.',
                control: 'Inclinació',
                min: 0,
                max: 12,
                pas: 2,
                inici: 0,
                bo: [12],
                trams: [{ fins: 0, diu: 'La rampa encara no està inclinada, i cap dels cinc cossos no es mou.' }],
                diu: 'El cub i la piràmide no es mouen, perquè descansen a sobre d’una cara plana. En canvi, el cilindre, el con i l’esfera han començat a rodolar.',
                fet: 'El cub i la piràmide són poliedres i no han rodolat. En canvi, els tres cossos de revolució sí, perquè descansen a sobre d’una superfície corba. Fixa’t en el con: ha girat al voltant del seu vèrtex.',
            },
            solapes: [
                {
                    p: 'Una pilota de futbol clàssica està feta amb 12 pentàgons i 20 hexàgons. És un poliedre?',
                    r: 'No, perquè quan la inflem les peces es corben. Per això, s’assembla molt a una esfera. En canvi, si totes les peces fossin planes, sí que seria un poliedre, amb 32 cares.',
                    dibuix: 'pilotaInflada',
                },
                {
                    p: 'Quina figura plana hem de fer girar perquè surti un dònut? I perquè surti una esfera?',
                    r: 'Un dònut surt quan gira un cercle, i l’eix ha de quedar fora del cercle. En canvi, una esfera surt quan gira un semicercle al voltant del seu diàmetre.',
                    dibuix: 'donut',
                },
            ],
            relacio: { dibuix: 'grupsCossos', punts: [{ frase: 'Un poliedre no és mai un cos de revolució. El poliedre té totes les cares planes i en canvi el cos de revolució sempre té alguna superfície corba.' }] },
        },
        endevina: {
            endevinalles: [
                { diu: 'Puc tenir mil cares, però totes són planes.', tret: 'planes', per: 'Per exemple, un prisma amb una base de 998 costats té 998 cares laterals i dues bases, és a dir, 1.000 cares. De lluny sembla un cilindre, però és un poliedre.' },
                { diu: 'Si em fas girar al voltant del meu eix, sembla que no em mogui.', tret: 'eix', per: 'Surto de fer girar una figura plana, i per això em veus igual des de tots els costats. En canvi, si fas girar un cub, veus passar les arestes.' },
                { diu: 'Ocupo un espai i, per tant, tinc volum.', tret: 'volum', per: 'Tots dos som cossos geomètrics. En canvi, un polígon i un cercle són figures planes i no tenen volum.' },
                {
                    diu: 'Tinc cares planes i també una superfície corba, però no em veus igual des de tots els costats.',
                    altre: { nom: 'mig cilindre', gran: 'migCilindre', to: 'h-verd' },
                    per: 'Surto de fer girar un rectangle només mitja volta. Per tant, no soc un poliedre, però tampoc no soc un cos de revolució.',
                },
                { diu: 'Si fem girar un rectangle una volta sencera, surt un cilindre.', smm: true, ok: 1, per: 'Depèn de l’eix. Si el rectangle gira al voltant d’un dels seus costats, surt un cilindre. En canvi, si gira al voltant d’una diagonal, surt un cos de revolució que acaba en un vèrtex a cada extrem.', dibuix: 'rectangleGira' },
            ],
            final: {
                p: 'Agafa un cub per dos vèrtexs oposats i fes-lo girar molt de pressa, com si fos una baldufa. Quin cos veus?',
                r: 'Un cos de revolució. A cada extrem veus un con i, al mig, una superfície corba que s’estreny, encara que totes les arestes del cub són rectes.',
                dibuix: 'baldufa',
            },
        },
        explica: {
            model: 'Un poliedre té totes les cares planes. Un cos de revolució surt quan fem girar una figura plana una volta sencera al voltant d’un eix, i sempre té alguna superfície corba.',
            vague: 'Amb això encara no ens distingeixes. Fixa’t en les nostres superfícies. Són planes o corbes?',
        },
        // Vocabulari del lector de frases (js/motor/lector.js)
        lector: {
            mots: {
                cara: 'cara cares caras superficie superficies',
                pla: 'pla plana planes plans plano planos planas llisa llises',
                corba: 'corba corbes corbat corbada corbades curva curvas arrodonit arrodonida arrodonides arrodonits rodo rodons rodona rodones redondo redonda redondos suau suaus',
                gira: 'girar gires gira giren girant gir giratori volta voltes eix eixos rotar rotant rotacio',
                roda: 'roda roden rodola rodolen rodolar rodar baixa baixen baixar', // «baixa per la rampa»
                aresta: 'aresta arestes arista aristas canto cantos',
                vertex: 'vertex vertexs vertice vertices punta puntes cantonada cantonades',
                poligon: 'poligon poligons poligono poligonos',
                volum: 'volum volumen',
                cosgeo: 'solid solids',
            },
            expressions: exemples().concat([
                ['pot ser un cos de revolucio', '@B'], ['pot ser un poliedre', '@A'],
                ['els altres', '@ALTRE'], ['els altres vertexs', 'vertex'], ['els altres poligons', 'poligon'], ['els altres costats', ''],
                ['cos de revolucio', '@B'], ['cossos de revolucio', '@B'], ['els de revolucio', '@B'], ['el de revolucio', '@B'], ['de revolucio', '@B'],
                ['fer girar', 'gira'], ['figura plana', 'gira'], ['figures planes', 'gira'], ['girar una figura plana', 'gira'], ['girar una figura', 'gira'], ['gira una figura', 'gira'], ['gira una figura plana', 'gira'], ['gires una figura', 'gira'], ['gires una figura plana', 'gira'], ['girem una figura', 'gira'], ['girem una figura plana', 'gira'], ['girant una figura', 'gira'], ['girant una figura plana', 'gira'], ['gir d una figura', 'gira'], ['gir d una figura plana', 'gira'], ['rotar una figura plana', 'gira'], ['al voltant d un eix', 'gira'], ['al voltant de l eix', 'gira'], ['eix de revolucio', 'gira'], ['una volta', 'gira'],
                ['cares planes', 'pla'], ['cares son planes', 'pla'], ['superficies planes', 'pla'], ['superficies son planes', 'pla'], ['totes les cares planes', 'pla'], ['totes les cares son planes', 'pla'], ['nomes cares planes', 'pla'], ['nomes te cares planes', 'pla'], ['alguna cara plana', ''], ['una cara plana', ''], ['dues cares planes', ''], ['bases planes', ''], ['base plana', ''], ['algunes cares planes', ''],
                ['fet de triangles', 'poligon'], ['feta de triangles', 'poligon'], ['fets de triangles', 'poligon'], ['format per triangles', 'poligon'], ['formats per triangles', 'poligon'], ['fet de quadrats', 'poligon'], ['fets de quadrats', 'poligon'], ['format per quadrats', 'poligon'], ['formats per quadrats', 'poligon'],
                ['cares quadrades', 'poligon'], ['cares son quadrades', 'poligon'], ['cares quadrats', 'poligon'], ['cares son quadrats', 'poligon'], ['cares triangulars', 'poligon'], ['cares son triangulars', 'poligon'], ['cares triangles', 'poligon'], ['cares son triangles', 'poligon'], ['cares rectangulars', 'poligon'], ['cares son rectangulars', 'poligon'], ['cares rectangles', 'poligon'], ['cares son rectangles', 'poligon'], ['cares pentagonals', 'poligon'], ['cares son pentagonals', 'poligon'], ['cares pentagons', 'poligon'], ['cares son pentagons', 'poligon'], ['cares hexagonals', 'poligon'], ['cares son hexagonals', 'poligon'], ['cares hexagons', 'poligon'], ['cares son hexagons', 'poligon'],
                ['cares corbes', 'corba'], ['cara corba', 'corba'], ['superficie corba', 'corba'], ['superficies corbes', 'corba'], ['superficies son corbes', 'corba'], ['cares son corbes', 'corba'], ['no te cares $', 'nocares'], ['no tenen cares $', 'nocares'], ['no te cap cara $', 'nocares'],
                ['ocupen espai', 'volum'], ['ocupa espai', 'volum'], ['ocupen un espai', 'volum'], ['ocupa un espai', 'volum'], ['ocupen lloc', 'volum'], ['ocupa lloc', 'volum'], ['ocupen un lloc', 'volum'], ['ocupa un lloc', 'volum'],
                ['cossos geometrics', 'cosgeo'], ['cos geometric', 'cosgeo'], ['figures de 3 d', 'cosgeo'], ['figures 3 d', 'cosgeo'], ['en 3 d', 'cosgeo'], ['3 dimensions', 'cosgeo'], ['tres dimensions', 'cosgeo'], ['en 3 dimensions', 'cosgeo'], ['en tres dimensions', 'cosgeo'], ['son figures planes', 'plana2d'], ['es una figura plana', 'plana2d'], ['son planes $', 'pla'],
                ['es veu igual', 'veusigual'], ['el veus igual', 'veusigual'], ['es veuen igual', 'veusigual'], ['es veu sempre igual', 'veusigual'], ['sembla que no es mogui', 'veusigual'], ['sembla que no es mou', 'veusigual'],
                // un con té un vèrtex, però un cos de revolució no sempre en té
                ['con te un vertex', '@B convertex'], ['con te vertex', '@B convertex'], ['con te una punta', '@B convertex'], ['con te punta', '@B convertex'], ['con acaba en punta', '@B convertex'], ['con acaba en un vertex', '@B convertex'], ['cons tenen vertex', '@B convertex'], ['cons tenen un vertex', '@B convertex'],
            ]),
            noms: { cara: 'compta', vertex: true },
            verbs: { roda: 1, gira: 1, veusigual: 1, exA: 1, exB: 1 },
            adjs: { igual: true, diferent: true },
            sols: { pla: 1, corba: 1, gira: 1, roda: 1, aresta: 1, vertex: 1, poligon: 1, volum: 1, exA: 1, exB: 1, cosgeo: 1, nocares: 1, plana2d: 1, veusigual: 1, convertex: 1 },
            temes: { cara: 'planes', vertex: 'vertexs' },
            compara: { cara: 'poligons', vertex: 'vertexs' },
            ortografia: { '@A': 'poliedre', '@B': 'cos de revolució', aresta: 'aresta', vertex: 'vèrtex' },
            escriptura: { poliedro: 'poliedre', poliedros: 'poliedres', poliedra: 'poliedre', poliadre: 'poliedre', revolucion: 'revolució', vertice: 'vèrtex', vertices: 'vèrtexs', arista: 'aresta', aristas: 'arestes', poligono: 'polígon', poligonos: 'polígons', caras: 'cares', planas: 'planes', curva: 'corba', curvas: 'corbes', redondo: 'rodó', redondos: 'rodons', volumen: 'volum' },
            conceptes: {
                pla: ['planes', 1], corba: ['corba', 1], gira: ['gira', 1], roda: ['roda', 1], aresta: ['arestes', 1], vertex: ['vertexs', 1], poligon: ['poligons', 1], volum: ['volum', 1], cosgeo: ['cos', 1], exA: ['exemplesA', 1], exB: ['exemplesB', 1], nocares: ['planes', -1], plana2d: ['cos', -1], veusigual: ['eix', 1], convertex: null,
            },
            anula: {},
            confusions: [
                { si: function (r, t) { return barreja(t); }, qui: 'AB', diu: 'No som el mateix. Fixa’t en totes les superfícies d’aquest cos. Són planes o corbes?' },
                { ver: 'mig', si: function (r, t) { return /\bsi\b.{0,40}(corb|rodon)[^.]{0,40}\bno\b[^.]{0,20}poliedre/i.test(t); }, qui: 'A', diu: 'És veritat, jo no tinc cap superfície corba. I un cos de revolució?' },
                { ver: 'mig', si: function (r, t) { return !r.af.length && exempleBo(t); }, qui: 'AB', diu: 'És veritat. Com són les superfícies d’aquest cos, planes o corbes?' },
                { ver: 'mig', si: function (r, t) { return /(cilindre|con|revoluci[oó]).{0,30}(alguna|una|dues|dos|2|algunes) (car(a|es)|bases?) plan/i.test(t) && !r.af.length || /(cilindre|con|revoluci[oó])s? (tamb[eé] )?(pot|poden) tenir (alguna |algunes |una |dues )?(car(a|es)|bases?) plan/i.test(t); }, qui: 'B', diu: 'És veritat, de vegades tinc alguna cara plana. Però són planes totes les meves superfícies?' },
            ],
        },
    };
})());
