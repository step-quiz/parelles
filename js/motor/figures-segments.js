/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/motor/figures-segments.js
 * ROL: Els dibuixos dels segments de la circumferència del lot 3: radi i diàmetre,
 *      diàmetre i corda.
 * ARQUITECTURA: Una funció que rep les peces de js/motor/figures.js (E) i hi afegeix les
 *      seves figures grans (GRAN), les icones (MINI), els reptes (REPTE i DADES) i els dibuixos
 *      (DIBUIX). Funcions pures, sense atributs style. Script clàssic; amb Node, s'exporta (tests).
 * DEPENDÈNCIES: js/motor/figures.js i js/motor/figures-plana.js (es carreguen abans).
 * ============================================================================
 */
(function (arrel, f) {
    'use strict';
    if (typeof module === 'object' && module.exports) module.exports = f;
    else arrel.Figures.afegeix(f);
})(typeof self !== 'undefined' ? self : this, function (E) {
    'use strict';
    var n = E.n, pol = E.pol, lin = E.lin, cam = E.cam, cer = E.cer, txt = E.txt, g = E.g, svg = E.svg, RAD = E.RAD, coma = E.coma, unitari = E.unitari;

    /** El punt de la circumferència de centre (x, y) i radi R que és en la direcció de f graus (0, a la dreta; 90, a dalt). */
    function punt(x, y, R, f) {
        return [x + R * Math.cos(f * RAD), y - R * Math.sin(f * RAD)];
    }
    /** Els extrems de la corda que és a distància d del centre, girada f graus. */
    function corda(x, y, R, d, f) {
        var a = Math.acos(d / R) / RAD;
        return [punt(x, y, R, f + a), punt(x, y, R, f - a)];
    }
    /** Un arc de circumferència entre dues direccions (en graus, de més a menys). */
    function arc(x, y, R, de, fins, cl) {
        var p = punt(x, y, R, de),
            q = punt(x, y, R, fins);
        return cam('M' + n(p[0]) + ' ' + n(p[1]) + ' A' + n(R) + ' ' + n(R) + ' 0 ' + (de - fins > 180 ? 1 : 0) + ' 1 ' + n(q[0]) + ' ' + n(q[1]), cl);
    }
    function fletxa(x, y) {
        return lin([x - 11, y], [x + 7, y], 'marca-text') + cam('M' + (x + 2) + ' ' + (y - 6) + ' L' + (x + 9) + ' ' + y + ' L' + (x + 2) + ' ' + (y + 6), 'marca-text buida');
    }
    /** Una distància, amb una ratlleta a cada extrem i la mida a sota. */
    function cota(a, b, y, t) {
        return lin([a, y], [b, y], 'marca-text prima') + lin([a, y - 5], [a, y + 5], 'marca-text prima') + lin([b, y - 5], [b, y + 5], 'marca-text prima') + txt((a + b) / 2, y + 18, t, 15);
    }

    // ══ Les figures grans ════════════════════════════════════════════════════
    var X = 106, Y = 94, R = 72;
    /** Un segment marcat (de p a q) en una circumferència, amb la seva mida. El color és del segment, que és la figura. t: { p: [x, y], d: text } */
    function gran(nom, p, q, t) {
        return function (h, nu) {
            return svg('gran', 220, 190, nu ? nom.replace(/, i fa .*$/, '') : nom, cer(X + 8, Y + 8, R + 5, 'ombra') + g(h, cer(X, Y, R + 4, 'blanc') + lin(p, q, 'seg')) + cer(X, Y, 5, 'guia-punt') + (nu ? '' : txt(t.p[0], t.p[1], t.d, 17)));
        };
    }
    E.GRAN.radiMida = gran('Un radi: va del centre a la circumferència, i fa 3 centímetres', [X, Y], punt(X, Y, R, 0), { p: [X + 38, Y - 13], d: '3 cm' });
    E.GRAN.diametreMida = gran('Un diàmetre: va d’un punt de la circumferència a un altre passant pel centre, i fa 6 centímetres', punt(X, Y, R, 180), punt(X, Y, R, 0), { p: [X, Y - 14], d: '6 cm' });
    E.GRAN.diametre = gran('Un diàmetre: passa pel centre, i fa 10 centímetres', punt(X, Y, R, 180), punt(X, Y, R, 0), { p: [X, Y - 14], d: '10 cm' });
    // a 3/5 del radi: si el radi fa 5 cm, la corda fa 8 cm
    var K = corda(X, Y, R, 0.6 * R, 90);
    E.GRAN.corda = gran('Una corda que no passa pel centre, i fa 8 centímetres', K[0], K[1], { p: [X, Y - 0.6 * R + 24], d: '8 cm' });
    E.GRAN.arc = function (h) {
        return svg('gran', 220, 190, 'Un arc: un tros de circumferència', cer(X + 8, Y + 8, R + 5, 'ombra') + g(h, cer(X, Y, R + 4, 'blanc') + arc(X, Y, R + 4, 150, 10, 'seg')) + [150, 10].map(function (f) { var p = punt(X, Y, R + 4, f); return cer(p[0], p[1], 6, 'guia-punt'); }).join(''));
    };

    function icona(p, q) {
        return cer(36, 36, 31, 'blanc') + lin(p, q, 'seg') + cer(36, 36, 4, 'guia-punt');
    }
    E.MINI.radi = icona([36, 36], [62, 36]);
    E.MINI.diametre = icona([10, 36], [62, 36]);
    E.MINI.corda = icona([14.5, 21], [57.5, 21]);

    // ══ Radi i diàmetre ══════════════════════════════════════════════════════
    /** Dos radis de 5 cm que s'obren com les agulles d'un rellotge; v: l'angle que formen. */
    E.REPTE.agulles = function (v, hA, hB) {
        var x = 180,
            y = 114,
            r = 5 * 17,
            p = punt(x, y, r, 180),
            q = punt(x, y, r, 180 - v),
            fet = v === 180,
            f = 180 - v / 2, // la direcció del mig de l'angle
            s = g(fet ? hB : hA, cer(x, y, r + 3, 'blanc'));
        if (!fet) s += lin(p, q, 'prolonga') + arc(x, y, v === 30 ? 36 : 22, 180, 180 - v, 'marca-text buida prima');
        s += g(fet ? hB : hA, lin([x, y], p, 'seg') + lin([x, y], q, 'seg')) + cer(x, y, 6, 'guia-punt');
        if (fet) s += txt(x, y - 15, '10 cm', 19) + txt(x - 43, y + 27, '5 cm', 15) + txt(x + 43, y + 27, '5 cm', 15);
        else {
            // l'angle, al costat de l'arc; la distància entre els extrems, per fora de la circumferència
            // (amb 120° i 240°, l'angle s'escriu a l'altra banda de la ratlla que uneix els extrems)
            var b = punt(x, y, v === 30 ? 57 : v % 120 === 0 ? 61 : 38 + 10 * Math.abs(Math.cos(f * RAD)), f),
                u = punt(0, 0, 1, v < 180 ? f : f + 180);
            s += txt(b[0], b[1] + 6, v + '°', 16) + [p, q].map(function (z) { return cer(z[0], z[1], 5, 'guia-punt'); }).join('') + txt(x + (r + 36) * u[0], y + (r + 18) * u[1] + 6, E.DADES.agulles(v).c.replace('uns ', ''), 17);
        }
        return svg('escena', 360, 226, 'Dos radis de 5 centímetres que formen un angle de ' + v + '°' + (fet ? ': estan alineats i formen un diàmetre de 10 centímetres' : ''), s);
    };
    E.DADES.agulles = function (v) {
        var c = Math.round(100 * Math.sin((v / 2) * RAD)) / 10;
        return { a: v, c: (v === 60 || v === 180 || v === 300 ? '' : 'uns ') + coma(c) + ' cm', valor: v + '°' };
    };

    /** Sis monedes al voltant d'una: els centres formen sis triangles equilàters de costat un diàmetre. */
    E.DIBUIX.monedes = function (hA, hB) {
        var r = 23.5,
            c = [160, 74],
            P = [0, 60, 120, 180, 240, 300].map(function (f) { return punt(c[0], c[1], 2 * r, f); });
        return svg(
            'dib', 320, 148, 'Sis monedes al voltant d’una altra. Els centres formen sis triangles equilàters',
            g('h-ambre', [c].concat(P).map(function (p) { return cer(p[0], p[1], r - 0.6, 'f1') + cer(p[0], p[1], r - 5, 'f2'); }).join('')) + pol(P, 'primer') + P.map(function (p) { return lin(c, p, 'radi-fort prim'); }).join('') + lin(c, P[0], 'radi-fort') + [c].concat(P).map(function (p) { return cer(p[0], p[1], 3.2, 'guia-punt'); }).join('')
        );
    };
    /** Un plat entre dos llibres paral·lels: la distància entre els llibres és el diàmetre. */
    E.DIBUIX.llibres = function (hA, hB) {
        function llibre(x) {
            return g('h-blau', '<rect class="f0" x="' + x + '" y="6" width="34" height="100" rx="3"/><rect class="f3" x="' + (x + 6) + '" y="6" width="5" height="100"/>');
        }
        return svg('dib', 320, 146, 'Un plat rodó entre dos llibres paral·lels: la distància entre els llibres és el diàmetre', g('h-gris', cer(160, 56, 44, 'f2') + cer(160, 56, 28, 'fp')) + g(hB, lin([118, 56], [202, 56], 'seg')) + llibre(82) + llibre(204) + cota(116, 204, 122, 'diàmetre'));
    };
    /** El compàs i la moneda: el radi és l'obertura, i el diàmetre es mesura per fora. */
    E.DIBUIX.compasMoneda = function (hA, hB) {
        var x = 84,
            y = 92,
            r = 54,
            q = punt(x, y, r, 24);
        return svg(
            'rel', 320, 176, 'Un compàs que dibuixa una circumferència: la seva obertura és el radi. Una moneda: en mesurem el diàmetre',
            g(hA, cer(x, y, r, 'fp') + cer(x, y, r, 'traç mig') + lin([x, y], q, 'seg')) +
                // el compàs: dues potes que s'ajunten a dalt
                lin([x, y], [x + 34, 14], 'fil gros') + lin(q, [x + 34, 14], 'fil gros') + cer(x + 34, 14, 7, 'punt-text') + cer(x, y, 4, 'guia-punt') + txt(x, 168, 'radi', 17) +
                g('h-ambre', cer(238, y, 48, 'f0') + cer(238, y, 39, 'f1')) + g(hB, lin([194, y], [282, y], 'seg')) + txt(238, 168, 'diàmetre', 17) + lin([190, y - 42], [190, y + 42], 'marca-text') + lin([286, y - 42], [286, y + 42], 'marca-text')
        );
    };
    /** Un radi de 5 cm i un diàmetre de 4 cm, a la mateixa escala. */
    E.DIBUIX.dosMides = function (hA, hB) {
        var k = 10.4;
        function cercle(x, r, h) {
            return g(h, cer(x, 60, r * k, 'fp') + cer(x, 60, r * k, 'traç-fi'));
        }
        return svg('dib', 320, 122, 'El radi d’una circumferència gran, de 5 centímetres, i el diàmetre d’una circumferència petita, de 4 centímetres', cercle(92, 5, hA) + g(hA, lin([92, 60], [92 + 5 * k - 4, 60], 'seg prim')) + cer(92, 60, 4, 'guia-punt') + txt(118, 50, '5 cm', 15) + cercle(236, 2, hB) + g(hB, lin([236 - 2 * k + 4, 60], [236 + 2 * k - 4, 60], 'seg prim')) + cer(236, 60, 4, 'guia-punt') + txt(236, 104, '4 cm', 15));
    };
    /** Per trobar el centre: es doblega el cercle per la meitat, dues vegades. */
    E.DIBUIX.plegCercle = function (hA, hB) {
        var r = 41,
            y = 50,
            a = punt(46, y, r, 58),
            b = punt(46, y, r, 238);
        return svg(
            'dib', 320, 100, 'Un cercle de paper doblegat per la meitat, el mateix cercle obert amb el plec marcat, i el cercle amb dos plecs que es tallen al centre',
            g('h-rosa', cam('M' + n(a[0]) + ' ' + n(a[1]) + ' A' + r + ' ' + r + ' 0 0 1 ' + n(b[0]) + ' ' + n(b[1]) + 'Z', 'f2')) + cer(46, y, r, 'contorn') + fletxa(104, y) +
                g('h-rosa', cer(160, y, r, 'f2')) + g(hB, lin(punt(160, y, r - 2, 58), punt(160, y, r - 2, 238), 'seg prim')) + fletxa(217, y) +
                g('h-rosa', cer(274, y, r, 'f2')) + g(hB, lin(punt(274, y, r - 2, 58), punt(274, y, r - 2, 238), 'seg prim') + lin(punt(274, y, r - 2, 150), punt(274, y, r - 2, 330), 'seg prim')) + cer(274, y, 5.5, 'punt-fosc')
        );
    };

    // ══ Diàmetre i corda ═════════════════════════════════════════════════════
    /** Una corda horitzontal d'una circumferència de 5 cm de radi. v: distància al centre (positiva, per sobre). */
    E.REPTE.cordes = function (v, hA, hB) {
        var k = 17.4,
            x = 180,
            y = 106,
            r = 5 * k,
            L = 2 * Math.sqrt(25 - v * v) * k,
            z = y - v * k,
            fet = v === 0,
            s = g(fet ? hA : hB, cer(x, y, r, 'blanc') + lin([x - L / 2, z], [x + L / 2, z], 'seg'));
        if (!fet) s += lin([x, y], [x, z], 'prolonga') + (Math.abs(v) > 1 ? txt(x + 9, (y + z) / 2 + 6, Math.abs(v) + ' cm', 15, 'txt', 'start') : '');
        s += cer(x, y, 5, 'guia-punt') + txt(x + L / 2 + 10, z + 6, E.DADES.cordes(v).c.replace('uns ', ''), 17, 'txt', 'start');
        return svg('escena', 360, 212, 'Una circumferència de 5 centímetres de radi amb una corda a ' + Math.abs(v) + ' centímetres del centre' + (fet ? ': passa pel centre i és un diàmetre' : ''), s);
    };
    E.DADES.cordes = function (v) {
        var c = Math.round(20 * Math.sqrt(25 - v * v)) / 10,
            exacta = Math.abs(c * c - 4 * (25 - v * v)) < 1e-9;
        return { a: Math.abs(v), c: (exacta ? '' : 'uns ') + coma(c) + ' cm', valor: Math.abs(v) + ' cm' };
    };

    /** Es doblega el cercle fins que els dos extrems d'una corda coincideixen: el plec passa pel centre, que és a un radi de tots dos. */
    E.DIBUIX.plegCorda = function (hA, hB) {
        var x = 160,
            y = 66,
            r = 56,
            f = 62,
            C = corda(x, y, r, 30, f),
            a = punt(x, y, r + 9, f),
            b = punt(x, y, r + 9, f + 180);
        return svg(
            'dib', 320, 134, 'Un cercle amb una corda i el plec que en fa coincidir els dos extrems: passa pel centre, que és a la mateixa distància dels dos extrems',
            g(hB, cer(x, y, r, 'fp') + cer(x, y, r, 'traç-fi') + lin(C[0], C[1], 'seg prim')) + lin(a, b, 'eix') + lin([x, y], C[0], 'guia') + lin([x, y], C[1], 'guia') + [[x, y], C[0], C[1]].map(function (p) { return cer(p[0], p[1], 4.5, 'guia-punt'); }).join('') +
                C.map(function (p, i) { var m = [(p[0] + x) / 2, (p[1] + y) / 2]; return txt(m[0] + (i ? 4 : -9), m[1] + (i ? 17 : 1), 'r', 15); }).join('') + txt(b[0] - 9, b[1] + 1, 'plec', 15, 'txt', 'end')
        );
    };
    /** Tres talls: si són tres diàmetres, sis trossos; si es tallen en tres punts diferents, set. */
    E.DIBUIX.pizza = function (hA, hB) {
        function pizza(x, talls, on, peu) {
            return (
                g('h-ambre', cer(x, 58, 52, 'f0') + cer(x, 58, 45, 'f2')) + talls.map(function (t) { return lin(t[0], t[1], 'tall-pizza'); }).join('') +
                on.map(function (p, i) { return txt(x + p[0], 58 + p[1] + 5, String(i + 1), 15, 'txt-fosc'); }).join('') + txt(x, 130, peu, 15)
            );
        }
        var a = 82,
            b = 238,
            D = [90, 30, 330].map(function (f) { return [punt(a, 58, 52, f), punt(a, 58, 52, f + 180)]; }),
            C = [90, 210, 330].map(function (f) { return corda(b, 58, 52, 13, f); });
        return svg(
            'dib', 320, 138, 'Dues pizzes amb tres talls rectes. Si els tres talls són diàmetres, surten sis trossos; si es tallen en tres punts diferents, en surten set',
            pizza(a, D, [60, 0, 300, 240, 180, 120].map(function (f) { return [32 * Math.cos(f * RAD), -32 * Math.sin(f * RAD)]; }), 'sis trossos') +
                pizza(b, C, [90, 30, 330, 270, 210, 150].map(function (f, i) { var d = i % 2 ? 42 : 33; return [d * Math.cos(f * RAD), -d * Math.sin(f * RAD)]; }).concat([[0, 0]]), 'set trossos')
        );
    };
    /** La cantonada d'un full, a la circumferència: els costats del full tallen la circumferència en els extrems d'un diàmetre. */
    E.DIBUIX.cantonada = function (hA, hB) {
        var x = 150,
            y = 68,
            r = 56,
            P = punt(x, y, r, 196),
            f = 37, // cap on va un dels costats del full, des de la cantonada
            u = [Math.cos(f * RAD), -Math.sin(f * RAD)],
            v = [Math.cos((f - 90) * RAD), -Math.sin((f - 90) * RAD)],
            // on tallen la circumferència les dues rectes que surten de P
            t = function (d) { return -2 * ((P[0] - x) * d[0] + (P[1] - y) * d[1]); },
            A = [P[0] + t(u) * u[0], P[1] + t(u) * u[1]],
            B = [P[0] + t(v) * v[0], P[1] + t(v) * v[1]],
            a = 122,
            b = 60;
        return svg(
            'dib', 320, 142, 'Un full de paper amb una cantonada a la circumferència. Els dos costats del full tallen la circumferència en els extrems d’un diàmetre',
            g(hB, cer(x, y, r, 'fp') + cer(x, y, r, 'traç-fi')) + pol([P, [P[0] + a * u[0], P[1] + a * u[1]], [P[0] + a * u[0] + b * v[0], P[1] + a * u[1] + b * v[1]], [P[0] + b * v[0], P[1] + b * v[1]]], 'paper') +
                '<polyline class="marca-text buida prima" points="' + E.punts([[P[0] + 13 * u[0], P[1] + 13 * u[1]], [P[0] + 13 * (u[0] + v[0]), P[1] + 13 * (u[1] + v[1])], [P[0] + 13 * v[0], P[1] + 13 * v[1]]]) + '"/>' + g(hA, lin(A, B, 'seg prim')) + [P, A, B].map(function (p) { return cer(p[0], p[1], 4.5, 'guia-punt'); }).join('')
        );
    };
    E.DIBUIX.dinsCordes = function (hA, hB) {
        function un(x, y, r, d, f) {
            var c = corda(x, y, r, d * r, f);
            return cer(x, y, r, 'f2') + lin(c[0], c[1], 'seg prim') + '<circle class="guia-punt" cx="' + x + '" cy="' + y + '" r="2.6"/>';
        }
        return E.dins(hA, hB, 'Dins del grup de les cordes hi ha el grup dels diàmetres', 'cordes', 'diàmetres', un(48, 76, 26, 0.55, 90) + un(48, 136, 24, 0.45, 40) + un(116, 118, 28, 0.75, 0) + un(122, 54, 22, 0.5, 130), un(204, 108, 26, 0, 90) + un(258, 92, 20, 0, 30) + un(270, 134, 17, 0, 150));
    };
    /** Una corda i els dos radis que van als seus extrems: els dos radis, posats en línia, fan un diàmetre. */
    E.DIBUIX.cordaIradis = function (hA, hB) {
        var x = 70,
            y = 62,
            r = 52,
            C = corda(x, y, r, 0.5 * r, 90),
            L = Math.hypot(C[0][0] - C[1][0], C[0][1] - C[1][1]);
        return svg(
            'dib', 320, 126, 'Una corda i els dos radis que van als seus extrems. Els dos radis junts fan un diàmetre, i són més llargs que la corda',
            g(hB, cer(x, y, r, 'fp') + cer(x, y, r, 'traç-fi') + lin(C[0], C[1], 'seg prim')) + g(hA, lin([x, y], C[0], 'seg prim') + lin([x, y], C[1], 'seg prim')) + cer(x, y, 4.5, 'guia-punt') +
                g(hB, lin([160, 34], [160 + L, 34], 'seg prim')) + txt(160, 24, 'corda', 15, 'txt', 'start') + g(hA, lin([160, 86], [160 + r - 2, 86], 'seg prim') + lin([160 + r + 2, 86], [160 + 2 * r, 86], 'seg prim')) + txt(160, 76, 'radi + radi', 15, 'txt', 'start')
        );
    };
    /** Dues cordes des dels extrems d'un diàmetre fins a un mateix punt: el radi que hi arriba fa dos triangles isòsceles. */
    E.DIBUIX.semicercle = function (hA, hB) {
        var x = 160,
            y = 72,
            r = 62,
            P = punt(x, y, r, 112),
            A = punt(x, y, r, 180),
            B = punt(x, y, r, 0);
        function marca(T, d, cl) {
            return E.angle(T, 0, d, 0).replace('marca-clara', 'marca-tinta' + cl);
        }
        return svg(
            'dib', 320, 142, 'Un diàmetre i dues cordes que uneixen els seus extrems amb un altre punt de la circumferència. Les dues cordes formen un angle recte',
            g(hB, cer(x, y, r, 'fp') + cer(x, y, r, 'traç-fi') + pol([A, P, [x, y]], 'f2') + pol([B, P, [x, y]], 'f1') + lin(A, P, 'seg prim') + lin(B, P, 'seg prim')) + g(hA, lin(A, B, 'seg prim')) + lin([x, y], P, 'eix') +
                marca([A, B, P], 20, '') + marca([P, A, [x, y]], 20, '') + marca([B, P, A], 26, '') + marca([B, P, A], 21, '') + marca([P, [x, y], B], 26, '') + marca([P, [x, y], B], 21, '') + [A, B, P, [x, y]].map(function (p) { return cer(p[0], p[1], 4.5, 'guia-punt'); }).join('')
        );
    };
});
