/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/piramide-con.js
 * ROL: La parella «Piràmide i con»: una taula de trets i els textos dels tres modes.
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
    /** «Pot ser quadrada», «pot tenir la base triangular»: no vol dir que de vegades no sigui un polígon. */
    function poligons() {
        var l = [];
        ['quadrada', 'triangular', 'rectangular', 'pentagonal', 'hexagonal', 'poligonal'].forEach(function (a) {
            ['pot ser', 'poden ser', 'pot tenir la base', 'pot tenir una base', 'pot tenir base', 'poden tenir la base', 'poden tenir base', 'poden tenir una base'].forEach(function (p) { l.push([p + ' ' + a, 'poligon']); });
        });
        ['quadrat', 'triangle', 'rectangle', 'pentagon', 'hexagon', 'poligon'].forEach(function (n) {
            ['pot ser un', 'pot ser qualsevol', 'poden ser un', 'pot tenir un', 'poden tenir un', 'pot tenir de base un', 'pot ser d un', 'pot ser en forma de', 'pot tenir forma de', 'pot ser de qualsevol', 'pot tenir la base de qualsevol', 'pot tenir una base de qualsevol', 'pot tenir la base en forma de qualsevol'].forEach(function (p) { l.push([p + ' ' + n, 'poligon']); });
        });
        return l.concat([['qualsevol poligon', 'poligon']]);
    }
    return {
        id: 'piramide-con',
        bloc: 'espai',
        cursos: ['2ESO'],
        A: { nom: 'piràmide', el: 'la piràmide', del: 'de la piràmide', El: 'La piràmide', to: 'h-ambre', gran: 'piramide', mini: 'piramide', formes: 'piramide piramides piramida piramid' },
        B: { nom: 'con', el: 'el con', del: 'del con', El: 'El con', to: 'h-rosa', gran: 'con', mini: 'con', formes: 'con cons cono conos' },
        llibre: { text: 'Llibre de 2n, activitat 5.9', url: 'https://llibre.step-quiz.net/2eso.html#ud5-9' },
        trets: [
            { id: 'una', val: ['S', 'S'], dins: ['poligon', 'cercle'], diu: 'tinc una sola base', pista: 'Compta’m les bases.' },
            { id: 'vertex', val: ['S', 'S'], diu: 'acabo en un vèrtex', pista: 'Fixa’t bé en la meva part de dalt.' },
            { id: 'altura', val: ['S', 'S'], diu: 'tinc altura', pista: 'Mesura’m des del vèrtex fins al pla de la base.' },
            { id: 'talls', val: ['S', 'S'], diu: 'tinc talls paral·lels a la base que tenen la mateixa forma que la base', pista: 'Imagina’t que em talles en paral·lel a la base.' },
            { id: 'terc', val: ['S', 'S'], feble: 'És veritat per a tots dos. I de forma, en què som diferents?', diu: 'tinc un volum que és una tercera part de l’àrea de la base per l’altura', pista: 'Recorda els tres cons d’aigua.' },
            { id: 'mateixa', val: ['N', 'N'], revers: ['poligon', 'cercle'], diu: 'tinc la mateixa figura a la base que l’altre cos', nega: ['no tinc la mateixa figura a la base', 'no tinc la mateixa figura a la base'], pista: 'Mira’m des de sota.' },
            { id: 'poligon', val: ['S', 'N'], revers: 'cercle', diu: 'tinc un polígon a la base', nega: 'no tinc cap polígon a la base', nom: 'la base', pregunta: 'Quina figura tinc a la base?', contra: 'I jo?', pista: 'Mira’m des de sota.' },
            { id: 'cercle', val: ['N', 'S'], revers: 'poligon', diu: 'tinc un cercle a la base', nega: 'no tinc cap cercle a la base', nom: 'la base', pregunta: 'Quina figura tinc a la base?', contra: 'I jo?', pista: 'Mira’m des de sota.' },
            { id: 'planes', val: ['S', 'N'], revers: 'corba', diu: 'tinc totes les cares planes', nega: 'no tinc totes les cares planes', pregunta: 'Com és la meva superfície lateral?', contra: 'I la meva?', pista: 'Imagina’t que em passes la mà pel costat.' },
            { id: 'corba', val: ['N', 'S'], revers: 'planes', diu: 'tinc una superfície corba', nega: 'no tinc cap superfície corba', pregunta: 'Com és la meva superfície lateral?', contra: 'I la meva?', pista: 'Imagina’t que em passes la mà pel costat.' },
            { id: 'triangles', val: ['S', 'N'], revers: 'corba', diu: 'tinc cares laterals triangulars', nega: 'no tinc cares laterals triangulars', pregunta: 'Com són les meves cares laterals?', contra: 'I jo, en tinc?', pista: 'Fixa’t bé en els meus costats.' },
            { id: 'laterals', val: ['S', 'N'], diu: 'tinc tantes cares laterals com costats té la base', nega: 'no tinc tantes cares laterals com costats té la base', pregunta: 'Quantes cares laterals tinc?', pista: 'Compta els costats de la meva base.' },
            { id: 'arestes', val: ['S', 'N'], diu: 'tinc arestes', nega: 'no tinc cap aresta', no: 'no tinc cap aresta', nom: 'les arestes', pregunta: 'Tinc arestes?', pista: 'Busca’m un segment on es trobin dues cares.' },
            { id: 'vertexs', val: ['S', 'N'], diu: 'tinc més d’un vèrtex', nega: 'no tinc més d’un vèrtex', no: 'no tinc més d’un vèrtex', nom: 'els vèrtexs', pregunta: 'Quants vèrtexs tinc?', pista: 'Compta’m els vèrtexs, també els de la base.' },
            { id: 'poliedre', val: ['S', 'N'], revers: 'revolucio', diu: 'soc un poliedre', nega: 'no soc un poliedre', pregunta: 'Soc un poliedre?', contra: 'I jo?', pista: 'Mira si totes les meves cares són planes.' },
            { id: 'revolucio', val: ['N', 'S'], revers: 'poliedre', diu: 'soc un cos de revolució', nega: 'no soc un cos de revolució', pregunta: 'Soc un cos de revolució?', contra: 'I jo?', pista: 'Pensa si puc sortir de fer girar una figura plana.' },
            { id: 'roda', val: ['N', 'S'], possible: true, diu: 'puc rodolar', nega: 'no puc rodolar', pregunta: 'Puc rodolar?', contra: 'I jo?', pista: 'Imagina’t que em deixes de costat a terra.' },
        ],
        mira: {
            lema: 'Tots dos tenen una sola base i acaben en un vèrtex. Com podem distingir una piràmide d’un con?',
            cartes: [
                { text: 'La seva base és un polígon, i les cares laterals són triangles. En aquest dibuix, la base és un pentàgon i, per tant, hi ha cinc cares laterals.', trets: ['poligon', 'triangles'] },
                { text: 'La seva base és un cercle, i la superfície lateral és corba. Per això, un con pot rodolar.', trets: ['cercle', 'corba'] },
            ],
            comuns: [
                { text: 'Si els talles en paral·lel a la base, surt una figura amb la mateixa forma que la base, però més petita.', tret: 'talls' },
                {
                    text: 'Una curiositat: per exemple, si les dues bases tenen 100 cm² d’àrea i les dues altures fan 12 cm, la piràmide i el con tenen exactament el mateix volum.',
                    tret: 'terc',
                    perque: {
                        r: 'Talla’ls tots dos a la mateixa altura, en paral·lel a la base. Els dos talls sempre tenen la mateixa àrea. Per exemple, a mitja altura, cada tall fa 25 cm². Per tant, capa a capa, ocupen el mateix espai.',
                        dibuix: 'tallsIguals',
                    },
                },
            ],
            repte: {
                dibuix: 'costatsBase',
                titol: 'Afegeix costats a la base de la piràmide i observa a quin cos s’assembla.',
                text: 'Mou el control fins que la base tingui 24 costats.',
                control: 'Base',
                min: 0,
                max: 6,
                pas: 1,
                inici: 1,
                bo: [6],
                diu: 'La base té {a} costats i, per tant, la piràmide té {a} cares laterals. Totes elles són triangles.',
                fet: 'Ara la piràmide s’assembla molt a un con, però no és un con, perquè encara té 24 cares laterals planes. Per molts costats que hi afegeixis, la base sempre serà un polígon i mai un cercle.',
            },
            solapes: [
                {
                    p: 'Mirem una piràmide de base quadrada i un con just de costat, i veiem el mateix triangle. Com podem saber quina és la piràmide?',
                    r: 'Mira’ls des de sota. A la piràmide veuràs un quadrat i, en canvi, al con veuràs un cercle.',
                    dibuix: 'siluetes',
                },
                {
                    p: 'Retallem la superfície lateral d’un con i l’aplanem a sobre d’una taula. Quina figura surt? Un triangle, un cercle o un tros de cercle?',
                    r: 'Surt un tros de cercle, que s’anomena sector circular. El motiu és que tots els punts de la vora de la base són a la mateixa distància del vèrtex. En canvi, si aplanem les cares laterals d’una piràmide, surten triangles.',
                    dibuix: 'aplanats',
                },
            ],
            relacio: { dibuix: 'grupsPunta', punts: [{ frase: 'Una piràmide no és mai un con. La piràmide té un polígon a la base i en canvi el con té un cercle.' }] },
        },
        endevina: {
            endevinalles: [
                { diu: 'Tinc tantes cares laterals com costats té la meva base.', tret: 'laterals', per: 'Cada cara lateral uneix un costat de la base amb el vèrtex. Per exemple, si la base és un hexàgon, tinc sis cares laterals. En canvi, la base d’un con és un cercle, i un cercle no té costats.' },
                { diu: 'Si em fas rodolar per terra, giro al voltant del meu vèrtex.', tret: 'roda', per: 'El vèrtex no es mou de lloc, i la base dona voltes al seu voltant. En canvi, una piràmide no pot rodolar, perquè totes les seves cares són planes.' },
                { diu: 'Tinc una sola base.', tret: 'una', per: 'Tots dos tenim una base i, a l’altre extrem, un vèrtex. En canvi, un prisma i un cilindre tenen dues bases iguals.' },
                {
                    diu: 'Tinc una sola base, però no tinc cap vèrtex.',
                    altre: { nom: 'una semiesfera', gran: 'semiesfera', to: 'h-verd' },
                    per: 'Soc la meitat d’una esfera. La meva base és un cercle, i la resta de la superfície és corba, sense cap vèrtex.',
                },
                { diu: 'Una piràmide té tantes cares com vèrtexs.', smm: true, ok: 0, per: 'Un polígon té tants costats com vèrtexs. Cada costat de la base dona una cara lateral i, a més, hi ha la base i el vèrtex de dalt. Per exemple, una piràmide pentagonal té 6 cares i 6 vèrtexs.', dibuix: 'caresVertexs' },
            ],
            final: {
                p: 'Tallem una piràmide i un con just a mitja altura, en paral·lel a la base. Quina part del volum queda a la punta? La meitat, una quarta part o una vuitena part?',
                r: 'Exactament una vuitena part, en tots dos casos. La punta té la mateixa forma que el cos sencer, però totes les seves longituds fan la meitat. Per tant, el volum es divideix per 2 · 2 · 2 = 8.',
                dibuix: 'mitjaAltura',
            },
        },
        explica: {
            model: 'Tots dos tenen una sola base i acaben en un vèrtex. La base de la piràmide és un polígon; en canvi, la base del con és un cercle.',
            vague: 'Amb això encara no ens distingeixes. Fixa’t en la figura de la base o en la superfície lateral.',
        },
        // Vocabulari del lector de frases (js/motor/lector.js)
        lector: {
            mots: {
                base: 'base bases tapa tapes',
                cara: 'cara cares caras',
                vertex: 'vertex vertexs vertice vertices',
                punta: 'punta puntes pic pico punxa punxegut punxeguda apex cuspide',
                cantonada: 'cantonada cantonades',
                poligon: 'poligon poligons poligono quadrat quadrada quadrats quadrades cuadrada triangular quadrangular pentagonal pentagon hexagonal hexagon rectangular',
                cercle: 'cercle cercles circol circulo circulos rodo rodons rodona rodones circular circulars redondo redonda circumferencia',
                triangle: 'triangle triangles triangulars triangulo triangulos',
                pla: 'pla plana planes plans plano planos planas',
                corba: 'corba corbes corbat corbada corbades curva curvas arrodonit arrodonida',
                aresta: 'aresta arestes arista aristas',
                costat: 'costat costats lado lados',
                poliedre: 'poliedre poliedres poliedro',
                revolucio: 'revolucio',
                gira: 'girar gires gira giren girant gir',
                roda: 'roda roden rodola rodolen rodolar rodar rodara',
                volum: 'volum volumen',
                terc: 'terc',
                altura: 'altura altures alcada alcades',
            },
            expressions: poligons().concat([
                ['una sola base', 'unabase'], ['una unica base', 'unabase'], ['una base', 'unabase'], ['nomes una base', 'unabase'], ['1 base', 'unabase'], ['dues bases', 'dosbases'], ['2 bases', 'dosbases'], ['a dalt i a baix', 'dosbases'], ['son les bases', 'dosbases'], ['te bases', 'dosbases'], ['cares paralleles', 'dosbases'], ['cares paraleles', 'dosbases'], ['una a dalt i una a baix', 'dosbases'], ['una a dalt i una altra a baix', 'dosbases'], ['una base a dalt i una a baix', 'dosbases'], ['una base a dalt i una altra a baix', 'dosbases'], ['per base', ''], ['de base', ''],
                ['sector circular', 'corba'], ['un sector', 'corba'], ['tros de cercle', 'corba'],
                ['base plana', 'unabase'], ['base es plana', 'unabase'], ['bases planes', 'unabase'],
                ['cares triangulars', 'triangle'], ['cares laterals triangulars', 'triangle'], ['cares son triangles', 'triangle'], ['cares laterals son triangles', 'triangle'], ['forma de triangle', 'triangle'], ['base triangular', 'poligon'], ['base es un triangle', 'poligon'], ['base es triangular', 'poligon'], ['base de triangle', 'poligon'], ['base un triangle', 'poligon'], ['base en forma de triangle', 'poligon'],
                ['triangle rectangle', 'revolucio'], ['girar un triangle', 'revolucio'], ['gira un triangle', 'revolucio'], ['girant un triangle', 'revolucio'], ['girar un triangle rectangle', 'revolucio'], ['cos de revolucio', 'revolucio'], ['cossos de revolucio', 'revolucio'], ['cos rodo', 'corba'], ['cossos rodons', 'corba'],
                ['en un punt', 'punta'], ['en punt', 'punta'], ['en un vertex', 'punta'], ['en el vertex', 'punta'], ['un vertex a dalt', 'punta'], ['vertex de dalt', 'punta'], ['el vertex a dalt', 'punta'],
                ['mes d un vertex', 'moltsvertexs'], ['molts vertexs', 'moltsvertexs'], ['mes vertexs', 'moltsvertexs'], ['diversos vertexs', 'moltsvertexs'], ['uns quants vertexs', 'moltsvertexs'], ['vertexs a la base', 'moltsvertexs'], ['punxes a la base', 'moltsvertexs'], ['puntes a la base', 'moltsvertexs'], ['puntes a baix', 'moltsvertexs'], ['vertexs a baix', 'moltsvertexs'], ['vertexs a sota', 'moltsvertexs'], ['vertexs baix', 'moltsvertexs'], ['punxes a baix', 'moltsvertexs'], ['nomes te un vertex', 'unvertex'], ['nomes te una punxa', 'unvertex'], ['nomes te una punta', 'unvertex'], ['nomes una punxa', 'unvertex'], ['nomes una punta', 'unvertex'], ['una sola punxa', 'unvertex'], ['una sola punta', 'unvertex'], ['moltes punxes', 'moltsvertexs'], ['moltes puntes', 'moltsvertexs'], ['mes d una punxa', 'moltsvertexs'], ['mes d una punta', 'moltsvertexs'], ['mes punxes', 'moltsvertexs'], ['mes puntes', 'moltsvertexs'], ['diverses punxes', 'moltsvertexs'], ['diverses puntes', 'moltsvertexs'], ['punxes per tot arreu', 'moltsvertexs'], ['puntes per tot arreu', 'moltsvertexs'], ['en te moltes', 'moltsvertexs'], ['nomes te 1 vertex', 'unvertex'], ['nomes tenen un vertex', 'unvertex'], ['un sol vertex', 'unvertex'], ['un unic vertex', 'unvertex'], ['nomes un vertex', 'unvertex'], ['1 vertex', 'unvertex'], ['un vertex', 'punta'],
                ['tercera part', 'terc'], ['tres vegades', 'terc'], ['no te cares', 'corba'], ['no te cap cara', 'corba'],
                ['cares laterals planes', 'pla'], ['superficie corba', 'corba'], ['superficie lateral corba', 'corba'], ['cara corba', 'corba'], ['cara lateral corba', 'corba'],
                ['es fan estrets', 'punta'], ['es fa estret', 'punta'], ['es fa estreta', 'punta'], ['s estrenyen', 'punta'], ['s estreny', 'punta'], ['mes estrets', 'punta'], ['mes estret', 'punta'], ['mes estreta', 'punta'],
                ['aresta corba', 'cercle'], ['aresta rodona', 'cercle'], ['aresta circular', 'cercle'], // la vora de la base del con
                ['part del costat', ''], ['part dels costats', ''], ['part de costat', ''], ['de costat', ''], ['al costat', ''], ['pel costat', ''], ['dels costats', ''], ['pels costats', ''],
            ]),
            noms: { base: 'compta', cara: 'compta', vertex: 'compta', costat: 'compta' },
            verbs: { roda: 1, gira: 1 },
            adjs: { igual: true, diferent: true },
            sols: { base: 1, vertex: 1, cantonada: 1, poligon: 1, cercle: 1, triangle: 1, pla: 1, corba: 1, aresta: 1, costat: 1, poliedre: 1, revolucio: 1, roda: 1, terc: 1, altura: 1, punta: 1, unabase: 1, dosbases: 1, moltsvertexs: 1, unvertex: 1 },
            temes: { base: 'poligon', cara: 'planes', vertex: 'vertexs' },
            compara: { base: 'poligon', vertex: 'vertexs' },
            ortografia: { '@A': 'piràmide', '@B': 'con', base: 'base', vertex: 'vèrtex', cercle: 'cercle', triangle: 'triangle', aresta: 'aresta' },
            escriptura: { cono: 'con', conos: 'cons', piramida: 'piràmide', piramid: 'piràmide', vertice: 'vèrtex', vertices: 'vèrtexs', pico: 'vèrtex', triangulo: 'triangle', triangulos: 'triangles', circulo: 'cercle', circulos: 'cercles', circol: 'cercle', poligono: 'polígon', arista: 'aresta', aristas: 'arestes', poliedro: 'poliedre', cuadrada: 'quadrada', caras: 'cares', lados: 'costats' },
            conceptes: {
                base: ['una', 1], vertex: ['vertex', 1], cantonada: ['vertexs', 1], unabase: ['una', 1], dosbases: ['una', -1], 'base:1': ['una', 1], 'base:2': ['una', -1], 'base:igual': ['mateixa', 1], 'base:diferent': ['mateixa', -1], punta: ['vertex', 1], unvertex: ['vertexs', -1], moltsvertexs: ['vertexs', 1], 'vertex:1': ['vertex', 1], 'vertex:4': ['vertexs', 1], 'vertex:5': ['vertexs', 1], 'vertex:6': ['vertexs', 1],
                poligon: ['poligon', 1], cercle: ['cercle', 1], triangle: ['triangles', 1], pla: ['planes', 1], corba: ['corba', 1], aresta: ['arestes', 1], costat: ['poligon', 1], poliedre: ['poliedre', 1], revolucio: ['revolucio', 1], roda: ['roda', 1], terc: ['terc', 1], altura: ['altura', 1],
            },
            anula: { terc: ['altura', 'base'], 'base:igual': ['base'], 'base:diferent': ['base'], revolucio: ['triangle'], corba: ['pla'], unabase: ['base'], dosbases: ['base', 'unabase'], poligon: ['base'], cercle: ['base'], costat: ['base'], moltsvertexs: ['vertex', 'base'], unvertex: ['vertex'] },
            confusions: [
                { si: function (r, t) { return /sempre.{0,25}(quadra|triang|pentag|hexag|rectang)/i.test(t) && /pir[aà]mid/i.test(t) && !/\bno\b|pol[ií]gon|cares/i.test(t); }, qui: 'A', diu: 'No sempre. La meva base pot ser un triangle, un quadrat o qualsevol altre polígon. I la base del con, quina figura és?' },
                { ver: 'mig', si: function (r, t) { return /mateix volum|volums? (s[oó]n )?iguals?/i.test(t) && !/\bno\b/i.test(t); }, qui: 'AB', diu: 'Tenim el mateix volum si les dues bases tenen la mateixa àrea i les dues altures són iguals. I de forma, en què som diferents?' },
                { ver: 'mig', si: function (r, t) { return !r.af.length && /(\bcons?\b no (és|es|són|son) (mai )?(un |una |cap )?pir[aà]mid|pir[aà]mid[a-z]* no (és|es|són|son) (mai )?(un |cap )?cons?\b)/i.test(t); }, qui: 'AB', diu: 'És veritat. Quina figura tenim cada un a la base?' },
                { ver: 'mig', si: function (r, t) { return /infinit|molt[sí]*(ssims)? costats/i.test(t) && /pir[aà]mid/i.test(t) && /\bcons?\b/i.test(t); }, qui: 'B', diu: 'És veritat que ens assemblem molt. Però, per molts costats que hi afegeixis, la base de la piràmide sempre serà un polígon. Quina figura tinc jo a la base?' },
                { si: function (r, t) { return /\bcons?\b (sempre |tamb[eé] )?(és|es|són|son) (com )?(un|una|el|la|uns|unes)? ?pir[aà]mid/i.test(t) && !/rodon|circular|cercle|corb|rod[oó]|\bno\b/i.test(t); }, qui: 'B', diu: 'Jo no soc una piràmide, perquè no tinc cap cara lateral plana. Quina figura tinc a la base?' },
            ],
            millor: [{ si: ['punta', 'puntes', 'pic', 'punxa', 'punxegut', 'punxeguda'], qui: 'AB', diu: 'De la nostra punta se’n diu vèrtex.' }],
        },
    };
})());
