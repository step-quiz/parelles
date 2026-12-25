/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/ui/llista.js
 * ROL: La pantalla d'inici: els cartells de les parelles, el filtre per bloc i el
 *      botó que copia les frases de l'alumne (per entregar-les on calgui).
 * ARQUITECTURA: Script clàssic (window.Llista). html(e) torna l'HTML; app.js el posa
 *      i n'atén els clics.
 * DEPENDÈNCIES: CATALEG, Figures, Textos, Comu
 * ============================================================================
 */
(function () {
    'use strict';
    var T = window.Textos,
        C = window.Comu,
        F = window.Figures;

    function cartell(c, adreca) {
        var viva = !!C.parella(c.id),
            fets = C.fets(c.id),
            d = F.cartell({ dibuix: c.dibuix, a: c.minis && c.minis[0], b: c.minis && c.minis[1], hA: c.tons[0], hB: c.tons[1] }),
            nom = '<span class="cartell-nom"><b>' + c.a + '</b> <span>' + c.b + '</span></span>',
            marques = Object.keys(T.modes)
                .filter(function (m) {
                    return fets[m];
                })
                .map(function (m) {
                    return T.modes[m] + ' ✓';
                })
                .join('  ');
        if (!viva) return '<li><div class="cartell ' + c.bloc + '">' + d + '<span class="aviat">' + T.aviat + '</span>' + nom + '</div></li>';
        return (
            '<li><a class="cartell ' + c.bloc + '" href="' + adreca({ parella: c.id }) + '" data-parella="' + c.id + '">' + d + nom +
            (marques ? '<span class="marques">' + marques + '</span>' : '') + '</a></li>'
        );
    }

    /** Text amb les frases de totes les parelles, per copiar. */
    function meves() {
        var l = [];
        window.CATALEG.forEach(function (c) {
            var f = C.frase(c.id);
            if (f) l.push(c.a + ' ' + c.b + '\n' + f);
        });
        return l.length ? T.frases.titol + '\n\n' + l.join('\n\n') : '';
    }

    function html(e, adreca) {
        var l = window.CATALEG.filter(function (c) {
            return (!e.bloc || c.bloc === e.bloc) && (!e.curs || c.cursos.indexOf(e.curs) >= 0);
        });
        return (
            '<div class="inici"><h1 class="titol" tabindex="-1"><b>' + T.nom + '</b></h1><p class="lema">' + T.lema + '</p>' +
            (e.curs ? '<p class="curs">' + T.cursos[e.curs] + '</p>' : '') +
            '<div class="pastilles" role="group" aria-label="Tema">' +
            ['', 'plana', 'espai', 'mesura']
                .map(function (b) {
                    return '<button type="button" class="pastilla ' + b + '" data-bloc="' + b + '" aria-pressed="' + ((e.bloc || '') === b) + '">' + (b ? T.blocs[b] : T.totes) + '</button>';
                })
                .join('') +
            '</div><ul class="cartells">' +
            l
                .map(function (c) {
                    return cartell(c, adreca);
                })
                .join('') +
            '</ul>' +
            (meves()
                ? '<div class="meves"><button type="button" class="btn" data-copia>' + T.frases.copia + '</button><p class="nota" id="copia-nota" role="status">' + T.frases.nota + '</p>' +
                  '<textarea id="copia-text" class="escriu-camp" aria-label="' + T.frases.titol + '" hidden></textarea></div>'
                : '') +
            '</div>'
        );
    }

    window.Llista = { html: html, meves: meves };
})();
