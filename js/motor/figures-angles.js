/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/motor/figures-angles.js
 * ROL: Els dibuixos dels angles d'una circumferència: angle central i angle inscrit. El color
 *      és de l'angle; la circumferència i l'arc, que és el mateix per a tots dos, són neutres.
 * ARQUITECTURA: Una funció que rep les peces de js/motor/figures.js (E) i hi afegeix les
 *      seves figures grans (GRAN), les icones (MINI), els reptes (REPTE i DADES) i els dibuixos
 *      (DIBUIX). Funcions pures, sense atributs style. Script clàssic; amb Node, s'exporta (tests).
 * DEPENDÈNCIES: js/motor/figures.js, js/motor/figures-plana.js i js/motor/figures-rectes.js (es carreguen abans).
 * ============================================================================
 */
(function (arrel, f) {
    'use strict';
    if (typeof module === 'object' && module.exports) module.exports = f;
    else arrel.Figures.afegeix(f);
})(typeof self !== 'undefined' ? self : this, function (E) {
    'use strict';
    var n = E.n, pol = E.pol, lin = E.lin, cam = E.cam, cer = E.cer, txt = E.txt, g = E.g, svg = E.svg, RAD = E.RAD, al = E.al, arc = E.arc, sector = E.sector;

    // ── Peces comunes ────────────────────────────────────────────────────────
    /** La direcció, en graus, per anar de p a q (0, a la dreta; 90, a dalt). */
    function cap(p, q) {
        return (Math.atan2(p[1] - q[1], q[0] - p[0]) / RAD + 360) % 360;
    }
    /** La figura que queda entre els dos costats de l'angle de vèrtex p i l'arc que abraça: de a a b graus. */
    function porcio(p, o, R, a, b, cl) {
        var A = al(o, R, a),
            B = al(o, R, b);
        return cam('M' + n(p[0]) + ' ' + n(p[1]) + ' L' + n(A[0]) + ' ' + n(A[1]) + ' A' + R + ' ' + R + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 0 ' + n(B[0]) + ' ' + n(B[1]) + 'Z', cl);
    }
    /**
     * L'angle de vèrtex p que abraça l'arc de a a b graus de la circumferència de centre o i radi R: el seu interior
     * (si es vol), el sector que el marca, de radi r, i els dos costats.
     */
    function angle(p, o, R, a, b, r, cl, dins) {
        var A = al(o, R, a),
            B = al(o, R, b),
            de = cap(p, A),
            fins = cap(p, B);
        if (fins < de) fins += 360;
        return (dins ? porcio(p, o, R, a, b, dins) : '') + sector(p, r, de, fins, 'f1') + lin(p, A, cl) + lin(p, B, cl);
    }
    /** Els graus d'un angle, a distància r del vèrtex, al mig dels dos costats. */
    function graus(p, o, R, a, b, r, t, mida, cl) {
        var de = cap(p, al(o, R, a)),
            fins = cap(p, al(o, R, b)),
            q;
        if (fins < de) fins += 360;
        q = al(p, r, (de + fins) / 2);
        return txt(q[0], q[1] + mida * 0.36, t, mida, cl);
    }
    /** La circumferència, neutra, i l'arc que abracen els angles, més gruixut. */
    function rotllana(o, R, a, b) {
        return cer(o[0], o[1], R, 'marca-text buida prima') + arc(o, R, a, b, 'aro');
    }

    // ══ Les figures grans ════════════════════════════════════════════════════
    // El mateix arc a totes dues: va de 220° a 320°, o sigui, fa 100°
    var O = [106, 94], R = 74, A = 220, B = 320;
    function gran(nom, p, r, t, on) {
        return function (h, nu) {
            return svg(
                'gran', 220, 190, nom,
                cer(O[0] + 7, O[1] + 7, R + 2, 'ombra') + cer(O[0], O[1], R, 'disc') + g(h, angle(p, O, R, A, B, r, 'seg prim', 'f2')) + rotllana(O, R, A, B) + cer(O[0], O[1], 4.5, 'guia-punt') +
                    (nu ? '' : graus(p, O, R, A, B, on, t, 17, 'txt-fosc') + E.etiqueta(al(O, R, 308)[0], al(O, R, 308)[1], 190, 166, 'arc', 'middle'))
            );
        };
    }
    E.GRAN.central = gran('Un angle central: té el vèrtex al centre de la circumferència, i fa 100°', O, 30, '100°', 48);
    E.GRAN.inscrit = gran('Un angle inscrit: té el vèrtex a la circumferència, abraça el mateix arc que l’angle central i fa 50°', al(O, R, 106), 34, '50°', 56);
    /** Un angle amb el vèrtex fora del cercle: entre els seus dos costats queden dos arcs. */
    E.GRAN.exterior = function (h) {
        var o = [106, 118],
            r = 58,
            p = [122, 14],
            a = al(o, r, 226),
            b = al(o, r, 318),
            de = cap(p, a),
            fins = cap(p, b);
        /** On el costat que va de p a q travessa la circumferència per primera vegada, en graus. */
        function entra(q) {
            var l = Math.hypot(q[0] - p[0], q[1] - p[1]),
                t = (Math.pow(p[0] - o[0], 2) + Math.pow(p[1] - o[1], 2) - r * r) / (l * l);
            return cap(o, [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
        }
        return svg('gran', 220, 190, 'Un angle amb el vèrtex fora del cercle: els seus costats tallen la circumferència, i entre tots dos queden dos arcs', cer(o[0] + 6, o[1] + 6, r + 2, 'ombra') + cer(o[0], o[1], r, 'disc') + g(h, porcio(p, o, r, 226, 318, 'f2') + sector(p, 34, de, fins, 'f1')) + rotllana(o, r, 226, 318) + arc(o, r, entra(b), entra(a), 'aro') + g(h, lin(p, a, 'seg prim') + lin(p, b, 'seg prim')) + cer(o[0], o[1], 4.5, 'guia-punt'));
    };

    function icona(p) {
        var o = [36, 36];
        return cer(36, 36, 31, 'disc') + porcio(p, o, 31, A, B, 'f2') + lin(p, al(o, 31, A), 'fort prim') + lin(p, al(o, 31, B), 'fort prim') + cer(36, 36, 31, 'traç-fi') + cer(36, 36, 3.6, 'guia-punt');
    }
    E.MINI.central = icona([36, 36]);
    E.MINI.inscrit = icona(al([36, 36], 31, 98));

    // ══ El repte ═════════════════════════════════════════════════════════════
    /**
     * El vèrtex de l'angle inscrit es mou per la circumferència i l'angle no canvia. v: on és el vèrtex, en graus. Amb 40° i 140°
     * un dels costats passa pel centre: es pinta el triangle que té dos radis per costats.
     */
    E.REPTE.vertexInscrit = function (v, hA, hB) {
        var o = [180, 124],
            R = 86,
            p = al(o, R, v),
            a = al(o, R, A),
            b = al(o, R, B),
            fet = v === 40 || v === 140,
            q = v === 40 ? b : a, // l'altre extrem del triangle de color
            s = cer(o[0], o[1], R, 'disc'),
            fora = al(p, 23, v);
        s += fet ? g(hB, pol([o, p, q], 'f2') + sector(p, 25, Math.min(cap(p, o), cap(p, q)), Math.max(cap(p, o), cap(p, q)), 'f1') + marca(q, p, o, 25, 'f1')) : g(hB, porcio(p, o, R, A, B, 'fp'));
        s += g(hA, sector(o, 24, A, B, 'f1') + lin(o, a, 'seg prim') + lin(o, b, 'seg prim'));
        s += g(hB, (fet ? '' : angle(p, o, R, A, B, 25, 'seg prim')) + (fet ? lin(p, a, 'seg prim') + lin(p, b, 'seg prim') : ''));
        // si un costat passa pel centre, es veu el radi que hi ha a sobre
        if (fet) s += g(hB, lin(o, v === 40 ? a : b, 'seg')) + g(hA, lin(o, v === 40 ? a : b, 'seg prim'));
        s += rotllana(o, R, A, B) + cer(o[0], o[1], 5, 'guia-punt') + g(hB, cer(p[0], p[1], 7.5, 'cargol'));
        // l'angle inscrit s'escriu a fora, al costat del vèrtex; el central, on cap sense tocar cap costat
        s += txt(fora[0], fora[1] + 6, '50°', 17) + (fet ? txt(al(q, 20, v === 40 ? B : A)[0], al(q, 20, B)[1] + 6, '50°', 17) : '');
        var c = lliure(o, [[p, a], [p, b], [o, a], [o, b]]);
        return svg('escena', 360, 232, 'Un angle central de 100° i un angle inscrit de 50° que abracen el mateix arc' + (fet ? '. Un costat de l’angle inscrit passa pel centre' : ''), s + txt(c[0], c[1] + 6, '100°', 17));
    };
    /** El sector que marca l'angle de vèrtex p entre els punts q i w. */
    function marca(p, q, w, r, cl) {
        var a = cap(p, q),
            b = cap(p, w);
        if (((b - a + 360) % 360) > 180) {
            var c = a;
            a = b;
            b = c;
        }
        if (b < a) b += 360;
        return sector(p, r, a, b, cl);
    }
    /** Un lloc per als graus de l'angle central: a dins del sector i tan lluny com es pugui de les línies. */
    function lliure(o, linies) {
        var millor = null;
        for (var f = 244; f <= 296; f += 4)
            for (var r = 38; r <= 62; r += 4) {
                var c = al(o, r, f),
                    // la capsa del text: uns 38 × 14 píxels
                    m = Math.min.apply(null, linies.map(function (l) {
                        return Math.min.apply(null, [[-19, -7], [19, -7], [-19, 7], [19, 7], [0, 0]].map(function (k) { return distancia([c[0] + k[0], c[1] + k[1]], l[0], l[1]); }));
                    }));
                m -= Math.abs(f - 270) / 60 + r / 60;
                if (!millor || m > millor.m) millor = { m: m, c: c };
            }
        return millor.c;
    }
    /** Del punt p al segment ab. */
    function distancia(p, a, b) {
        var d = [b[0] - a[0], b[1] - a[1]],
            t = Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1])));
        return Math.hypot(p[0] - a[0] - t * d[0], p[1] - a[1] - t * d[1]);
    }
    E.DADES.vertexInscrit = function (v) {
        return { a: v, valor: '50°' }; // canvia el lloc, però no l'angle
    };

    // ══ Solapes, endevinalles i relació ══════════════════════════════════════
    /** El centre queda entre els dos costats: el diàmetre que surt del vèrtex parteix l'angle inscrit en 20° i 30°, i el central, en 40° i 60°. */
    E.DIBUIX.diametreVertex = function (hA, hB) {
        var o = [160, 108],
            R = 98,
            p = al(o, R, 100),
            q = 280,
            s = cer(o[0], o[1], R, 'disc');
        s += g(hB, porcio(p, o, R, q - 40, q, 'f2') + porcio(p, o, R, q, q + 60, 'fp') + lin(p, al(o, R, q - 40), 'seg prim') + lin(p, al(o, R, q + 60), 'seg prim'));
        s += g(hA, sector(o, 26, q - 40, q, 'f1') + sector(o, 26, q, q + 60, 'f0') + lin(o, al(o, R, q - 40), 'seg prim') + lin(o, al(o, R, q + 60), 'seg prim'));
        s += lin(p, al(o, R, q), 'eix') + rotllana(o, R, q - 40, q + 60) + cer(o[0], o[1], 4.5, 'guia-punt') + cer(p[0], p[1], 4.5, 'guia-punt');
        s += graus(p, o, R, q - 40, q, 78, '20°', 13.5, 'txt-fosc') + graus(p, o, R, q, q + 60, 62, '30°', 14, 'txt') + graus(o, o, R, q - 40, q, 54, '40°', 15, 'txt-fosc') + graus(o, o, R, q, q + 60, 50, '60°', 15, 'txt');
        return svg('dib', 320, 214, 'El diàmetre que surt del vèrtex divideix un angle inscrit de 50° en dues parts, de 20° i de 30°, i l’angle central de 100° en dues parts, de 40° i de 60°', s);
    };
    /** La porteria, vista des de dalt i a escala: 7,32 m d'ample. Des de tot l'arc es veu amb un angle de 30°. */
    E.DIBUIX.porteria = function (hA, hB) {
        var k = 11,
            m = (7.32 * k) / 2,
            R = 2 * m, // el radi: la meitat de l'amplada dividida pel sinus de 30°
            y = 38,
            o = [160, y + R * Math.cos(30 * RAD)],
            a = [160 - m, y],
            b = [160 + m, y],
            s = g('h-verd', '<rect class="f2" x="4" y="' + y + '" width="312" height="184" rx="4"/>');
        // l'àrea petita: 5,5 m a cada costat dels pals i 5,5 m endins
        s += '<polyline class="marca-clara" points="' + E.punts([[a[0] - 5.5 * k, y], [a[0] - 5.5 * k, y + 5.5 * k], [b[0] + 5.5 * k, y + 5.5 * k], [b[0] + 5.5 * k, y]]) + '"/>' + lin([4, y], [316, y], 'marca-clara');
        s += g(hB, arc(o, R, 120, 420, 'traç-fi'));
        [206, 270, 334].forEach(function (f) {
            var p = al(o, R, f),
                t = al(p, 21, f);
            s += g(hB, marca(p, a, b, 24, 'f1') + lin(p, a, 'barra prima') + lin(p, b, 'barra prima') + cer(p[0], p[1], 6.5, 'cargol')) + txt(t[0] + (f === 270 ? 0 : f < 270 ? -5 : 5), t[1] + (f === 270 ? 3 : 7), '30°', 15, 'txt-fosc');
        });
        s += arc(o, R, 60, 120, 'aro') + lin(a, b, 'fil gros') + cer(a[0], a[1], 4.5, 'guia-punt') + cer(b[0], b[1], 4.5, 'guia-punt') + txt(160, 19, 'porteria', 14);
        return svg('dib', 320, 226, 'Una porteria vista des de dalt i tres punts d’un arc que passa pels dos pals. Des de tots tres, la porteria es veu amb un angle de 30°', s);
    };
    /** Un angle inscrit de 80° i un angle central de 60°: no abracen el mateix arc. */
    E.DIBUIX.arcsDiferents = function (hA, hB) {
        function un(x, p, a, b, h, t, r) {
            var o = [x, 62],
                v = p === null ? o : al(o, 54, p);
            return cer(x, 62, 54, 'disc') + g(h, angle(v, o, 54, a, b, 22, 'seg prim', 'f2')) + rotllana(o, 54, a, b) + cer(x, 62, 4, 'guia-punt') + graus(v, o, 54, a, b, r, t, 15, 'txt-fosc');
        }
        return svg('dib', 320, 144, 'Un angle inscrit de 80° i un angle central de 60°, que abracen arcs diferents', un(84, 84, 190, 350, hB, '80°', 40) + txt(84, 138, 'angle inscrit', 15) + un(236, null, 240, 300, hA, '60°', 40) + txt(236, 138, 'angle central', 15));
    };
    /** El triangle que uneix el 12, el 3 i el 8 d'un rellotge: cada angle fa 15° per cada hora que abraça. */
    E.DIBUIX.triangleRellotge = function (hA, hB) {
        var o = [98, 88],
            R = 64,
            s = cer(o[0], o[1], R + 18, 'esfera'),
            H = [12, 3, 8].map(function (h) { return al(o, R, 90 - 30 * h); });
        for (var h = 1; h <= 12; h++) s += txt(al(o, R + 9.5, 90 - 30 * h)[0], al(o, R + 9.5, 90 - 30 * h)[1] + 4.6, String(h), 12.5);
        s += cer(o[0], o[1], R, 'marca-text buida prima') + g(hB, pol(H, 'f2') + H.map(function (p, i) { return marca(p, H[(i + 1) % 3], H[(i + 2) % 3], 17, 'f1'); }).join('') + pol(H, 'barra')) + cer(o[0], o[1], 3.5, 'guia-punt');
        // al 12 hi ha 5 hores (del 3 al 8); al 3, 4 hores (del 8 al 12); al 8, 3 hores (del 12 al 3)
        [[5, 75], [4, 60], [3, 45]].forEach(function (q, i) {
            var p = H[i],
                w = [(H[(i + 1) % 3][0] + H[(i + 2) % 3][0]) / 2 - p[0], (H[(i + 1) % 3][1] + H[(i + 2) % 3][1]) / 2 - p[1]],
                l = Math.hypot(w[0], w[1]);
            s += txt(p[0] + (w[0] / l) * 32, p[1] + (w[1] / l) * 32 + 5, q[1] + '°', 13.5, 'txt-fosc') + txt(200, 58 + 32 * i, q[0] + ' hores: ' + q[1] + '°', 16, 'txt', 'start');
        });
        return svg('dib', 320, 176, 'Un rellotge amb un triangle que uneix el 12, el 3 i el 8. Els angles fan 75°, 60° i 45°', s);
    };
    /** Un angle central i tres angles inscrits que abracen el mateix arc. */
    E.DIBUIX.mateixArc = function (hA, hB) {
        var o = [92, 88],
            R = 76,
            s = cer(o[0], o[1], R, 'disc');
        s += g(hB, [48, 94, 140].map(function (f) { return angle(al(o, R, f), o, R, A, B, 22, 'barra prima'); }).join('')) + g(hA, angle(o, o, R, A, B, 24, 'seg prim')) + rotllana(o, R, A, B) + cer(o[0], o[1], 4.5, 'guia-punt');
        return svg('rel', 320, 176, 'Un angle central de 100° i tres angles inscrits de 50°. Tots quatre abracen el mateix arc', s + g(hA, cer(192, 70, 8, 'f0')) + txt(207, 75, 'central: 100°', 15, 'txt', 'start') + g(hB, cer(192, 106, 8, 'f0')) + txt(207, 111, 'inscrits: 50°', 15, 'txt', 'start'));
    };
});
