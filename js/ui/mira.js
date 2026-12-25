/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/ui/mira.js
 * ROL: El mode «Mira»: una làmina que es llegeix d'una ullada. Dues figures grans amb
 *      la seva targeta, el que tenen en comú, un repte que es mou, dues solapes amb
 *      preguntes curioses i com es relacionen les dues coses.
 * ARQUITECTURA: Script clàssic (window.Mira). html(p, st) torna l'HTML; mou(p, v) torna
 *      el dibuix i el text del repte per a un valor del control.
 * DEPENDÈNCIES: Figures, Textos, Comu
 * ============================================================================
 */
(function () {
    'use strict';
    var T = window.Textos,
        C = window.Comu,
        F = window.Figures;

    /** El repte per al valor v: dibuix, el que diu i si ja està fet. */
    function mou(p, v) {
        var r = p.mira.repte,
            fet = r.bo.indexOf(v) >= 0,
            q = r.dibuix === 'camp' ? F.CAMPS[v] : null;
        return {
            svg: F.repte(r.dibuix, v, p.A.to, p.B.to, fet),
            fet: fet,
            diu: C.net(T.omple(fet ? r.fet : r.diu, { a: v, b: 180 - v, P: q ? 2 * (q[0] + q[1]) : '' })),
            valor: q ? C.net(q[0] + ' m × ' + q[1] + ' m') : v + '°',
        };
    }

    function duo(p) {
        function fig(X, cl) {
            return '<div class="fig ' + cl + '">' + F.gran(X.gran, X.to) + '</div>';
        }
        function carta(X, i, cl) {
            return '<div class="carta ' + cl + ' ' + X.to + '"><h2>' + C.maj(X.nom) + '</h2><p>' + C.net(p.mira.cartes[i].text) + '</p></div>';
        }
        return '<div class="duo">' + fig(p.A, 'fA') + carta(p.A, 0, 'cA') + carta(p.B, 1, 'cB') + fig(p.B, 'fB') + '</div>';
    }

    /** Una pregunta curiosa: la resposta surt a sota en obrir-la. */
    function solapa(p, s, i, oberta) {
        var dib = s.dibuix ? '<div class="solapa-dib">' + F.dibuix(s.dibuix, p.A.to, p.B.to) + '</div>' : '';
        return (
            '<div class="solapa' + (oberta ? ' oberta' : '') + '">' + (s.abans ? dib : '') + '<h3><button type="button" data-solapa="' + i + '" aria-expanded="' + oberta + '" aria-controls="solapa-' + i + '"><span>' + C.net(s.p) + '</span><i aria-hidden="true"></i></button></h3>' +
            '<div class="solapa-r" id="solapa-' + i + '"' + (oberta ? '' : ' hidden') + '>' + (s.abans ? '' : dib) + '<p>' + C.net(s.r) + '</p></div></div>'
        );
    }

    function html(p, st) {
        var m = p.mira;
        var r = m.repte,
            v = st.valor === undefined ? r.inici : st.valor,
            q = mou(p, v);
        return (
            '<div class="lamina">' + duo(p) +
            '<section class="comuns"><h2>' + T.mira.comuns + '</h2><ul>' +
            m.comuns
                .map(function (c) {
                    return '<li>' + C.net(c.text) + '</li>';
                })
                .join('') +
            '</ul></section>' +
            '<section class="panell repte' + (q.fet ? ' fet' : '') + '" id="repte"><h2>' + C.net(r.titol) + '</h2><p>' + C.net(r.text) + '</p><div class="escena-marc" id="escena">' + q.svg + '</div>' +
            '<div class="control' + (r.dibuix === 'camp' ? ' ample' : '') + '"><label for="repte-control">' + r.control + '</label><input type="range" id="repte-control" min="' + r.min + '" max="' + r.max + '" step="' + r.pas + '" value="' + v + '" aria-valuetext="' + q.valor + '"><output id="repte-valor" for="repte-control">' + q.valor + '</output></div>' +
            '<div class="repte-diu"><p id="repte-diu" aria-live="polite">' + q.diu + '</p>' +
            // els dos textos, amagats, reserven l'alçada del més llarg
            [r.fet, T.omple(r.diu, { a: r.max, b: 180 - r.min, P: 26 })]
                .map(function (t) {
                    return '<p class="reserva" aria-hidden="true">' + C.net(t) + '</p>';
                })
                .join('') +
            '</div></section>' +
            '<div class="solapes">' +
            m.solapes
                .map(function (s, i) {
                    return solapa(p, s, i, !!(st.obertes || {})[i]);
                })
                .join('') +
            '</div>' +
            '<section class="relacio"><div class="relacio-dib">' + F.dibuix(m.relacio.dibuix, p.A.to, p.B.to) + '</div><div>' +
            m.relacio.punts
                .map(function (x) {
                    return '<p class="relacio-frase">' + C.net(x.frase) + '</p>' + (x.detall ? '<p class="relacio-detall">' + C.net(x.detall) + '</p>' : '');
                })
                .join('') +
            '<div class="accions"><button type="button" class="btn ple" data-mode="endevina" data-fet="mira">' + T.mira.continua + '</button><a class="llibre" href="' + p.llibre.url + '">' + p.llibre.text + '</a></div></div></section></div>'
        );
    }

    window.Mira = { html: html, mou: mou };
})();
