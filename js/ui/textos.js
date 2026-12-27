/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/ui/textos.js
 * ROL: Tots els textos de la interfície (no els de cada parella, que són a
 *      data/parelles/). Curts: com a molt unes 40 paraules a la vegada.
 *      Res no ha de recordar un examen: cap nota, cap comptador, cap «Correcte».
 * ARQUITECTURA: Dades (window.Textos); també es carrega amb Node (tests).
 *      Les parts entre claus ({x}, {nom}…) les omple Textos.omple.
 * DEPENDÈNCIES: cap
 * ============================================================================
 */
(function (arrel, fabrica) {
    'use strict';
    var api = fabrica();
    if (typeof module === 'object' && module.exports) module.exports = api;
    else arrel.Textos = api;
})(typeof self !== 'undefined' ? self : this, function () {
    'use strict';
    return {
        nom: 'Parelles',
        lema: 'S’assemblen, però no són el mateix.',
        blocs: { plana: 'Geometria plana', espai: 'Geometria de l’espai', mesura: 'Mesura' },
        cursos: { '1ESO': '1r d’ESO', '2ESO': '2n d’ESO', '3ESO': '3r d’ESO' },
        totes: 'Totes',
        aviat: 'Aviat',
        enrere: 'Totes les parelles',
        noTrobada: 'Aquesta parella no existeix.',
        modes: { mira: 'Mira', endevina: 'Endevina', explica: 'Explica' },
        projector: 'Projector',
        surtProjector: 'Surt del projector',

        mira: {
            comuns: 'Tots dos',
            perque: 'Saps per què? Si vols, t’ho explico…',
            continua: 'Endevina qui parla',
        },
        // Una veu darrere del teló diu què és; l'alumne toca qui creu que parla
        endevina: {
            qui: 'Qui soc?',
            smm: 'Sempre, de vegades o mai?',
            respostesSmm: ['Sempre', 'De vegades', 'Mai'],
            tots: 'Tots dos',
            altre: 'Algú altre',
            soc: 'Soc {x}!',
            som: 'Som tots dos!',
            nomes: 'Soc només {x}!',
            // Sempre ha de quedar clar com ha anat: ho diuen la paraula, el teló i la llum
            si: 'Sí, {x}',
            mig: 'Gairebé: {x}',
            no: 'No, {x}',
            joNo: 'Jo no!',
            joNoSempre: 'Jo només de vegades!',
            nosaltresNo: 'Nosaltres no!',
            joTambe: 'I jo també!',
            unaAltra: 'Una altra',
            ultima: 'I l’última',
            acaba: 'I una curiositat',
            obre: 'Obre el teló',
            continua: 'Ara, explica-ho tu',
            torna: 'Torna a jugar',
        },
        // L'alumne explica la diferència a les dues figures
        explica: {
            titol: 'Sempre ens confonen. Com ens distingeixes?',
            camp: 'La teva explicació',
            buit: 'Escriu-ho amb les teves paraules',
            digues: 'Digues-ho',
            escriptura: 'S’escriu: {l}.',
            // només després de tres frases que no ho expliquen (Explica.COPS)
            solucio: 'Veure la solució dels llibres de text',
            model: 'Els llibres de text ho diuen així:',
            si: 'Volia dir això',
            reescric: 'La canvio',
            comparat: 'D’acord. Ja no ens confondràs.',
            altraParella: 'Una altra parella',
        },
        // El que contesten les figures, en primera persona (js/motor/resposta.js)
        conversa: {
            si: 'Sí, {x}.',
            esVeritat: 'És veritat, {x}.',
            siTots: 'Sí, tots dos {x}.',
            siATots: 'Sí, a tots dos {x}.',
            jo: 'Jo {x}.',
            iJo: 'I jo {x}.',
            iTots: 'I tots dos {x}.',
            iATots: 'I a tots dos {x}.',
            i: 'I {x}.',
            iguals: 'en {nom} som iguals',
            diferents: 'en {nom} som diferents',
            potserDiferents: 'en {nom} podem ser diferents',
            que: 'Que {x}?',
            iQueJo: 'I que jo {x}?',
            iQueAMi: 'I que a mi {x}?',
            sou: { igual: 'som iguals en', diferent: 'som diferents en' },
            iAMi: 'I a mi.',
            iAMiEm: 'I a mi {x}.',
            pero: 'Però {x}',
            noIguals: 'En {nom} no som iguals.',
            noSempreIguals: 'En {nom} no sempre som iguals.',
            siIguals: 'En {nom} som iguals.',
            iJoCurt: 'I jo',
            iAMiCurt: 'I a mi',
            siQue: 'sí que',
            sempre: 'sempre',
            vegades: 'només de vegades',
            no: 'no',
            iJoTambe: 'I jo també.',
            iJoTampoc: 'I jo tampoc.',
            iJoQue: 'I jo?',
            joTambe: 'Jo també!',
            joTampoc: 'Jo tampoc!',
            vasBe: 'Vas bé.',
            comu: 'I què té un que l’altre no tingui?',
            mig: 'Vas bé. Digues una cosa que tingui un i que l’altre no tingui.',
            senseVerb: 'Tens les paraules. Ara fes-ne una frase sencera.',
            be: 'Ara ja no ens confondràs.',
        },
        frases: {
            copia: 'Copia les meves frases',
            nota: 'Les frases que escrius només es desen en aquest navegador.',
            copiades: 'Copiades. Ja les pots enganxar.',
            ama: 'Selecciona el text i copia’l.',
            titol: 'Parelles: les meves frases',
        },

        /** «Tots dos» → «Totes dues», «un… l'altre» → «una… l'altra» si les dues paraules de la parella són femenines (p.femeni). */
        tots: function (p, s) {
            return p.femeni ? s.replace('Tots dos', 'Totes dues').replace('tots dos', 'totes dues').replace(/ un (i )?que l’altre /, ' una $1que l’altra ') : s;
        },
        /** omple('{a} de {b}', { a: 1, b: 2 }) → '1 de 2' */
        omple: function (s, v) {
            return s.replace(/\{(\w+)\}/g, function (tot, k) {
                return v[k] === undefined ? tot : v[k];
            });
        },
    };
});
