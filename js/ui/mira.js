/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/ui/mira.js
 * ROL: El mode «Mira»: una làmina que es llegeix d'una ullada. Dues figures grans amb
 *      la seva targeta, el que tenen en comú (amb una explicació per a qui la vulgui), un
 *      repte que es mou, dues solapes amb preguntes curioses i com es relacionen les dues coses.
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

    /** El que diu el repte per al valor v: «fet», el del seu tram (trams: [{ fins, diu }]) o «diu». */
    function text(r, v) {
        var tram = (r.trams || []).filter(function (t) {
            return v <= t.fins;
        })[0];
        return r.bo.indexOf(v) >= 0 ? r.fet : tram ? tram.diu : r.diu;
    }
    /** El repte per al valor v: dibuix, el que diu i si ja està fet. */
    function mou(p, v) {
        var r = p.mira.repte,
            fet = r.bo.indexOf(v) >= 0,
            d = F.dades(r.dibuix, v);
        return { svg: F.repte(r.dibuix, v, p.A.to, p.B.to, fet), fet: fet, diu: C.net(T.omple(text(r, v), d)), valor: C.net(d.valor) };
    }
    /** Cada text del repte, amb els nombres que el fan més llarg: reserven l'alçada perquè res no es mogui. */
    function reserves(r) {
        var llargs = {},
            v,
            t,
            s;
        for (v = r.min; v <= r.max; v += r.pas) {
            t = text(r, v);
            s = T.omple(t, F.dades(r.dibuix, v));
            if (!llargs[t] || s.length > llargs[t].length) llargs[t] = s;
        }
        return Object.keys(llargs).map(function (k) {
            return llargs[k];
        });
    }
    /** «Saps per què?», en negreta; la resta de la invitació, a sota. */
    function invita(t) {
        return t.replace(/\? (.+)$/, '? <small>$1</small>');
    }
    /** El valor més llarg que es llegirà al costat del control. */
    function ample(r) {
        for (var v = r.min, m = 0; v <= r.max; v += r.pas) m = Math.max(m, F.dades(r.dibuix, v).valor.length);
        return m > 6;
    }

    function duo(p) {
        function fig(X, cl) {
            return '<div class="fig ' + cl + '">' + F.gran(X.gran, X.to) + '</div>';
        }
        function carta(X, i, cl) {
            return '<div class="carta ' + cl + ' ' + X.to + (C.llarg(X.nom) ? ' llarg' : '') + '"><h2>' + C.maj(X.nom) + '</h2><p>' + C.net(p.mira.cartes[i].text) + '</p></div>';
        }
        return '<div class="duo">' + fig(p.A, 'fA') + carta(p.A, 0, 'cA') + carta(p.B, 1, 'cB') + fig(p.B, 'fB') + '</div>';
    }

    /** Una pregunta curiosa: la resposta surt a sota en obrir-la. i: la clau de st.obertes («0», «1»… o «c1», sota el punt en comú 1). */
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
            '<section class="comuns"><h2>' + T.tots(p, T.mira.comuns) + '</h2><ul>' +
            m.comuns
                .map(function (c, i) {
                    return '<li' + (c.perque ? ' class="sencer"' : '') + '>' + C.net(c.text) + (c.perque ? solapa(p, { p: invita(T.mira.perque), r: c.perque.r, dibuix: c.perque.dibuix }, 'c' + i, !!(st.obertes || {})['c' + i]) : '') + '</li>';
                })
                .join('') +
            '</ul></section>' +
            '<section class="panell repte' + (q.fet ? ' fet' : '') + '" id="repte"><h2>' + C.net(r.titol) + '</h2><p>' + C.net(r.text) + '</p><div class="escena-marc" id="escena">' + q.svg + '</div>' +
            '<div class="control' + (ample(r) ? ' ample' : '') + '"><label for="repte-control">' + r.control + '</label><input type="range" id="repte-control" min="' + r.min + '" max="' + r.max + '" step="' + r.pas + '" value="' + v + '" aria-valuetext="' + q.valor + '"><output id="repte-valor" for="repte-control">' + q.valor + '</output></div>' +
            '<div class="repte-diu"><p id="repte-diu" aria-live="polite">' + q.diu + '</p>' +
            // tots els textos del repte, amagats, reserven l'alçada del més llarg
            reserves(r)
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
