/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/motor/figures-formes.js
 * ROL: Els dibuixos de dues parelles del lot 3 que parlen de la forma: polígon convex i
 *      còncau, figures iguals i semblants.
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
    var n = E.n, pol = E.pol, lin = E.lin, cam = E.cam, cer = E.cer, ell = E.ell, txt = E.txt, g = E.g, svg = E.svg, mou = E.mou, RAD = E.RAD, angle = E.angle, unitari = E.unitari, sobre = E.sobre, coma = E.coma, etiqueta = E.etiqueta;

    // ── Peces comunes ────────────────────────────────────────────────────────
    function rect(x, y, a, b) {
        return [[x, y], [x + a, y], [x + a, y + b], [x, y + b]];
    }
    /** El polígon P, k vegades més gran, girat f graus i portat a (x, y). */
    function posa(P, x, y, k, f) {
        var c = Math.cos((f || 0) * RAD),
            s = Math.sin((f || 0) * RAD);
        return P.map(function (p) {
            return [x + k * (p[0] * c - p[1] * s), y + k * (p[0] * s + p[1] * c)];
        });
    }
    /** Marca, per dins, l'angle còncau (de més de 180°) del vèrtex i, i hi escriu els graus. */
    function reflex(P, i, r, graus, mida, clt) {
        var p = P[i],
            m = P.length,
            u = unitari(p, P[(i + 1) % m]),
            v = unitari(p, P[(i + m - 1) % m]),
            b = [-u[0] - v[0], -u[1] - v[1]],
            l = Math.hypot(b[0], b[1]) || 1,
            L = r + 5 + mida * 0.62;
        return (
            cam('M' + n(p[0] + u[0] * r) + ' ' + n(p[1] + u[1] * r) + ' A' + r + ' ' + r + ' 0 1 ' + (u[0] * v[1] - u[1] * v[0] > 0 ? 0 : 1) + ' ' + n(p[0] + v[0] * r) + ' ' + n(p[1] + v[1] * r), 'marca-clara') +
            (mida ? txt(p[0] + (b[0] / l) * L, p[1] + (b[1] / l) * L + mida * 0.36, graus + '°', mida, clt) : '')
        );
    }

    // ══ Polígon convex i còncau ══════════════════════════════════════════════
    // Dos pentàgons amb tots els angles enters (en tots dos sumen 540°). L'un és com l'altre, però amb el vèrtex de dalt cap endins
    var AX = [110, 125, 110, 100, 95],
        AC = [50, 240, 60, 100, 90],
        CONVEX = E.ambAngles(AX, [87, 87, 92], 31, 63, -25),
        CONCAU = E.ambAngles(AC, [92, 82, 104], 34, 26, 40);
    function pentagon(P, graus, nom) {
        return function (h, nu) {
            return svg(
                'gran', 220, 190, nom,
                pol(mou(P, 8, 8), 'ombra') + g(h, pol(P, 'f0') + (nu ? '' : P.map(function (p, i) {
                    return graus[i] > 180 ? reflex(P, i, 14, graus[i], 14, sobre(h)) : angle(P, i, graus[i] < 70 ? 19 : 14, 14, sobre(h));
                }).join('')))
            );
        };
    }
    E.GRAN.convex = pentagon(CONVEX, AX, 'Un pentàgon convex: tots els seus angles fan menys de 180°');
    E.GRAN.concau = pentagon(CONCAU, AC, 'Un pentàgon còncau: un dels seus angles fa 240°');
    E.MINI.convex = pol(posa(CONVEX, -7, -4, 0.42, 0), 'f0');
    E.MINI.concau = pol(posa(CONCAU, -6, 1.5, 0.42, 0), 'f0');
    /** Un cercle sense res a dins, per a qui no té costats. */
    E.GRAN.cercleLlis = function (h) {
        return svg('gran', 220, 190, 'Un cercle: no té cap costat', cer(114, 102, 72, 'ombra') + g(h, cer(106, 94, 72, 'f0')));
    };

    /** Un quadrilàter amb les dues diagonals. v: l'angle del vèrtex de baix, que puja fins que entra cap a dins. */
    E.REPTE.quartVertex = function (v, hA, hB) {
        var k = 18,
            x = 180,
            y = 132,
            fons = 5 / Math.tan((v / 2) * RAD), // a quina distància queda el vèrtex de baix de la diagonal horitzontal (cm)
            P = [[x - 5 * k, y], [x, y - 6 * k], [x + 5 * k, y], [x, y + fons * k]],
            h = v > 180 ? hB : hA,
            r = pol(P, 'f0'),
            D = P[3],
            R = 17;
        r += lin(P[1], D, 'diagonal forta') + (v < 180 ? lin(P[0], P[2], 'diagonal forta') : '');
        // l'arc de l'angle de baix, per dins del polígon
        r += v === 180 ? cam('M' + n(D[0] + R) + ' ' + n(D[1]) + ' A' + R + ' ' + R + ' 0 0 0 ' + n(D[0] - R) + ' ' + n(D[1]), 'marca-clara') : v > 180 ? reflex(P, 3, R, v, 0) : angle(P, 3, R, 0);
        r = g(h, r) + (v > 180 ? lin(P[0], P[2], 'prolonga') : '');
        return svg(
            'escena', 360, 240, v > 180 ? 'Un quadrilàter còncau: l’angle de baix fa ' + v + '° i una diagonal queda a fora' : v === 180 ? 'L’angle de baix fa 180° i la figura és un triangle' : 'Un quadrilàter convex amb les dues diagonals a dins. L’angle de baix fa ' + v + '°',
            r + [P[0], P[1], P[2]].map(function (p) { return cer(p[0], p[1], 4, 'guia-punt'); }).join('') + g(h, cer(D[0], D[1], 7.5, 'cargol')) +
                // de 180° en amunt, l'angle s'obre cap a dalt: els graus van al costat, amb una línia de punts fins a l'arc
                (v < 180 ? txt(x + 14, D[1] + 27, v + '°', 18, 'txt', 'start') : lin([x + R * 0.75, D[1] - R * 0.75], [x + 96, D[1] - 40], 'guia') + txt(x + 101, D[1] - 35, v + '°', 18, 'txt', 'start'))
        );
    };
    E.DADES.quartVertex = function (v) {
        return { a: v, valor: v + '°' };
    };

    /** Els dos pentàgons de les targetes, dividits en tres triangles amb dues diagonals de dins. */
    E.DIBUIX.tresTriangles = function (hA, hB) {
        function un(P, i, h) {
            var T = [1, 2, 3].map(function (k) { return [P[i], P[(i + k) % 5], P[(i + k + 1) % 5]]; });
            return g(h, T.map(function (t, k) {
                var c = [0, 1].map(function (j) { return (t[0][j] + t[1][j] + t[2][j]) / 3; });
                return pol(t, (k % 2 ? 'f2' : 'f1') + ' junt') + txt(c[0], c[1] + 5, '180°', 14, 'txt-fosc');
            }).join(''));
        }
        return svg('dib', 320, 142, 'Un pentàgon convex i un pentàgon còncau, dividits cadascun en tres triangles', un(posa(CONVEX, -14, -14, 0.92, 0), 1, hA) + un(posa(CONCAU, 142, -13, 0.92, 0), 1, hB));
    };
    /** Un tall recte: un polígon convex queda en dos trossos; aquesta M, en cinc. */
    E.DIBUIX.tallM = function (hA, hB) {
        var a = 6, // el que se separen els trossos
            d = 66, // altura del tall, en la M
            w = 132,
            h = 112,
            t = 26, // amplada de les potes
            m = 80, // fins on baixa el vèrtex de dalt
            q = 34, // on comença, per sota, el traç inclinat
            f = 112, // fins on baixa el vèrtex de sota
            x = 172,
            y = 6,
            H = w / 2 - t,
            dalt = t + (d / m) * H, // on talla el tall la vora de dalt del traç inclinat
            baix = t + ((d - q) / (f - q)) * H; // i la de sota
        function M(ps, dy, n0) {
            var P = mou(ps, x, y + dy),
                Q = ps.map(function (p) { return [x + w - p[0], y + p[1] + dy]; });
            return pol(P, 'f0') + (n0 ? pol(Q, 'f0') : '');
        }
        var C = [[62, 12], [112, 30], [120, 84], [74, 112], [24, 78], [22, 36]],
            tall = 62;
        /** El tros del polígon convex que queda per sobre (o per sota) de la recta horitzontal y = c. */
        function tros(P, c, s) {
            var r = [];
            P.forEach(function (p, i) {
                var z = P[(i + 1) % P.length];
                if (s * (p[1] - c) >= 0) r.push(p);
                if ((p[1] - c) * (z[1] - c) < 0) r.push([p[0] + ((z[0] - p[0]) * (c - p[1])) / (z[1] - p[1]), c]);
            });
            return r;
        }
        function nums(l, cl) {
            return l.map(function (p, i) { return txt(p[0], p[1], String(i + 1), 15, cl); }).join('');
        }
        return svg(
            'dib', 320, 150, 'Un polígon convex i un polígon còncau en forma de M, partits amb un tall recte: del primer surten dos trossos, i del segon, cinc',
            g(hA, pol(mou(tros(C, tall, -1), 0, -a / 2), 'f0') + pol(mou(tros(C, tall, 1), 0, a / 2), 'f0') + nums([[70, 46], [72, 90]], 'txt-clar')) + lin([8, tall], [138, tall], 'tall-recte') +
                g(hB,
                    M([[0, 0], [t, 0], [dalt, d], [baix, d], [t, q], [t, d], [0, d]], -a / 2, true) + M([[0, d], [t, d], [t, h], [0, h]], a / 2, true) +
                        pol(mou([[dalt, d], [w / 2, m], [w - dalt, d], [w - baix, d], [w / 2, f], [baix, d]], x, y + a / 2), 'f0') +
                        nums([[x + 13, y + 36], [x + w - 13, y + 36], [x + 13, y + d + 24], [x + w / 2, y + a / 2 + 100], [x + w - 13, y + d + 24]], 'txt-clar')) +
                lin([x - 12, y + d], [x + w + 12, y + d], 'tall-recte') + txt(71, 142, 'dos trossos', 15) + txt(x + w / 2, 142, 'cinc trossos', 15)
        );
    };
    /** Una estrella de cinc puntes: a les puntes, 36°; als altres cinc vèrtexs, 252°. */
    E.DIBUIX.estrella = function (hA, hB) {
        var R = 68,
            r = (R * Math.sin(18 * RAD)) / Math.sin(54 * RAD),
            P = [];
        for (var i = 0; i < 10; i++) P.push([160 + (i % 2 ? r : R) * Math.sin(i * 36 * RAD), 74 - (i % 2 ? r : R) * Math.cos(i * 36 * RAD)]);
        return svg(
            'dib', 320, 142, 'Una estrella de cinc puntes: un polígon còncau de deu costats, amb cinc angles de 36° i cinc de 252°',
            g(hB, pol(P, 'f0') + angle(P, 2, 24, 0) + reflex(P, 7, 13, 252, 0)) + etiqueta(P[2][0] - 14, P[2][1] + 4, 256, 92, '36°', 'start') + etiqueta(P[7][0] + 9, P[7][1] - 5, 62, 100, '252°', 'end')
        );
    };
    E.DIBUIX.grupsConvexos = function (hA, hB) {
        return svg(
            'rel', 320, 176, 'El grup dels polígons convexos i el grup dels polígons còncaus, separats',
            g(hA, '<rect class="fp" x="4" y="4" width="150" height="168" rx="30"/>' + pol(E.hexagon(50, 74, 24), 'f0') + pol([[92, 56], [140, 70], [104, 96]], 'f0') + pol([[22, 120], [66, 112], [74, 150], [30, 158]], 'f0') + pol(posa(CONVEX, 72, 104, 0.34, 0), 'f0')) +
                g(hB, '<rect class="fp" x="166" y="4" width="150" height="168" rx="30"/>' + pol(posa(CONCAU, 172, 42, 0.38, 0), 'f0') + pol([[258, 50], [300, 74], [258, 98], [272, 74]], 'f0') + pol([[186, 116], [204, 116], [204, 138], [226, 138], [226, 156], [186, 156]], 'f0') + pol([[244, 112], [262, 126], [280, 112], [298, 126], [298, 158], [280, 142], [262, 156], [244, 142]], 'f0')) +
                txt(24, 34, 'convexos', 17, 'txt', 'start') + txt(186, 34, 'còncaus', 17, 'txt', 'start')
        );
    };
    /** Tres triangles amb l'angle més gran marcat: mai no arriba a 180°. */
    E.DIBUIX.angleGran = function (hA, hB) {
        function un(P, i, peu, x) {
            return g(hA, pol(P, 'f0') + (peu === '90°' ? '<polyline class="marca-clara" points="' + E.punts([[P[i][0], P[i][1] - 13], [P[i][0] + 13, P[i][1] - 13], [P[i][0] + 13, P[i][1]]]) + '"/>' : angle(P, i, 17, 0))) + txt(x, 122, peu, 16);
        }
        return svg(
            'dib', 320, 130, 'Tres triangles, amb l’angle més gran marcat: 60°, 90° i 130°',
            un([[16, 98], [96, 98], [56, 98 - 40 * Math.sqrt(3)]], 2, '60°', 56) + un([[126, 98], [198, 98], [126, 30]], 0, '90°', 162) + un([[260, 70], [260 - 46 * Math.cos(25 * RAD), 70 + 46 * Math.sin(25 * RAD)], [260 + 58 * Math.cos(25 * RAD), 70 + 58 * Math.sin(25 * RAD)]], 0, '130°', 264)
        );
    };
    /** Tres sales vistes des de dalt. A la convexa, el vigilant ho veu tot des de qualsevol punt; a la L, des de la cantonada comuna; a la U en calen dos. */
    E.DIBUIX.museu = function (hA, hB) {
        function sala(P, h, qui, peu, x) {
            return (
                g(h, pol(P, 'f2 vora-forta')) + qui.map(function (q) {
                    return q.veu.map(function (i) { return lin(q.p, P[i], 'guia'); }).join('') + cer(q.p[0], q.p[1], 6, 'guia-punt');
                }).join('') + txt(x, 130, peu, 15)
            );
        }
        var L = [[118, 14], [150, 14], [150, 68], [204, 68], [204, 100], [118, 100]],
            U = [[222, 14], [248, 14], [248, 70], [284, 70], [284, 14], [310, 14], [310, 100], [222, 100]];
        return svg(
            'dib', 320, 138, 'Tres sales vistes des de dalt. A la sala convexa, el vigilant ho veu tot des de qualsevol punt; a la sala en forma de L, des del racó; a la sala en forma de U en fan falta dos',
            sala([[12, 40], [52, 12], [96, 34], [90, 96], [24, 100]], hA, [{ p: [70, 76], veu: [0, 1, 2, 3, 4] }], 'on vulguis', 54) +
                sala(L, hB, [{ p: [134, 84], veu: [0, 1, 2, 3, 4, 5] }], 'al racó', 161) + sala(U, hB, [{ p: [235, 85], veu: [0, 1, 2, 7] }, { p: [297, 85], veu: [3, 4, 5, 6] }], 'dos vigilants', 266)
        );
    };

    // ══ Figures iguals i semblants ═══════════════════════════════════════════
    // l'original, sempre gris: un triangle de 3, 4 i 5 cm, amb l'angle recte a baix a l'esquerra
    var TRI = [[0, 0], [3, 0], [0, -4]];
    /** Un triangle amb la marca de l'angle recte (vèrtex 0). */
    function triangle(P, cl, r) {
        var u = unitari(P[0], P[1]),
            v = unitari(P[0], P[2]);
        return pol(P, cl || 'f0') + (r ? '<polyline class="marca-clara" points="' + E.punts([[P[0][0] + u[0] * r, P[0][1] + u[1] * r], [P[0][0] + (u[0] + v[0]) * r, P[0][1] + (u[1] + v[1]) * r], [P[0][0] + v[0] * r, P[0][1] + v[1] * r]]) + '"/>' : '');
    }
    /** La mida de cada costat, per fora. ts: les dels costats 01, 12 i 20. */
    function mides(P, ts, m) {
        var c = [0, 1].map(function (j) { return (P[0][j] + P[1][j] + P[2][j]) / 3; });
        return ts.map(function (t, i) {
            if (!t) return '';
            var p = P[i],
                q = P[(i + 1) % 3],
                a = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2],
                u = unitari(p, q),
                v = [u[1], -u[0]];
            if (v[0] * (a[0] - c[0]) + v[1] * (a[1] - c[1]) < 0) v = [-v[0], -v[1]];
            var d = 6 + Math.abs(v[0]) * t.length * m * 0.29 + Math.abs(v[1]) * m * 0.42;
            return txt(a[0] + v[0] * d, a[1] + v[1] * d + m * 0.36, t, m);
        }).join('');
    }
    /** L'original (sempre el mateix i al mateix lloc) i, al costat, una còpia P. */
    function copia(nom, P, ts) {
        var O = posa(TRI, 154, 92, 17, 0);
        return function (h, nu) {
            return svg(
                'gran', 220, 190, nom,
                pol(mou(O, 5, 5), 'ombra') + pol(mou(P, 6, 6), 'ombra') + g('h-gris', triangle(O, 'f0', 10)) + g(h, triangle(P, 'f0', 11)) + (nu ? '' : mides(O, ['3 cm', '5 cm', '4 cm'], 14.5) + mides(P, ts, 14.5))
            );
        };
    }
    E.GRAN.igual = copia('Un triangle gris de 3, 4 i 5 centímetres i, al costat, un altre triangle igual, però girat', posa(TRI, 62, 116, 17, 115), ['3 cm', '5 cm', '4 cm']);
    E.GRAN.semblant = copia('Un triangle gris de 3, 4 i 5 centímetres i, al costat, un triangle semblant de 6, 8 i 10 centímetres', posa(TRI, 46, 165, 34, 0), ['6 cm', '10 cm', '8 cm']);
    /** Dos rectangles amb la mateixa àrea i formes diferents: 4 × 3 i 6 × 2 quadrets. */
    E.GRAN.equivalent = function (h) {
        function quadrets(x, y, a, b, c) {
            for (var r = '', i = 0; i < a * b; i++) r += pol(rect(x + (i % a) * c, y + Math.floor(i / a) * c, c, c), 'f0 junt');
            return r;
        }
        return svg('gran', 220, 190, 'Un rectangle gris de 4 per 3 quadrets i un altre rectangle de 6 per 2 quadrets: tenen la mateixa àrea', pol(rect(28, 24, 88, 66), 'ombra') + g('h-gris', quadrets(22, 18, 4, 3, 22)) + pol(rect(68, 124, 132, 44), 'ombra') + g(h, quadrets(62, 116, 6, 2, 22)));
    };
    E.MINI.igual = g('h-gris', pol(posa(TRI, 6, 44, 8.6, 0), 'f0')) + pol(posa(TRI, 38, 66, 8.6, 0), 'f0');
    E.MINI.semblant = g('h-gris', pol(posa(TRI, 4, 34, 7, 0), 'f0')) + pol(posa(TRI, 27, 66, 14, 0), 'f0');

    /** Una fotocopiadora: l'original, de 3, 4 i 5 cm, i la còpia al v per cent. */
    E.REPTE.zoom = function (v, hA, hB) {
        var k = 18,
            O = posa(TRI, 52, 160, k, 0),
            P = posa(TRI, 196, 160, (k * v) / 100, 0),
            d = E.DADES.zoom(v);
        return svg(
            'escena', 360, 212, 'Un triangle gris de 3, 4 i 5 centímetres i la seva còpia al ' + v + ' per cent, de ' + d.a + ', ' + d.b + ' i ' + d.c,
            g('h-gris', triangle(O, 'f0', 10)) + mides(O, ['3 cm', '5 cm', '4 cm'], 15) + g(v === 100 ? hA : hB, triangle(P, 'f0', v < 75 ? 8 : 10)) + mides(P, [d.a + ' cm', d.c, d.b + ' cm'], 15) + txt(79, 203, 'original', 16) + txt(196 + (1.5 * k * v) / 100, 203, 'còpia', 16)
        );
    };
    E.DADES.zoom = function (v) {
        return { a: coma((3 * v) / 100), b: coma((4 * v) / 100), c: coma((5 * v) / 100) + ' cm', valor: v + ' %' };
    };

    /** Una foto de 3 × 2 cm, la mateixa estirada cap als costats i la mateixa ampliada. */
    E.DIBUIX.foto = function (hA, hB) {
        function foto(x, y, a, b, k, peu, h) {
            return (
                '<g transform="translate(' + x + ' ' + y + ') scale(' + a + ' ' + b + ')">' + g('h-mar', pol(rect(0, 0, 30, 20), 'f2')) + g('h-verd', pol([[0, 20], [10, 6], [17, 15], [21, 10], [30, 20]], 'f0')) + '</g>' +
                // el sol, amb la vora ben marcada: el text parla d'una circumferència i d'una el·lipse, i totes dues són línies
                g('h-ambre', ell(x + 22 * a, y + 6 * b, 3.6 * a, 3.6 * b, 'f2') + ell(x + 22 * a, y + 6 * b, 3.6 * a, 3.6 * b, 'traç-fi')) +
                g(h, pol(rect(x, y, 30 * a, 20 * b), 'traç mig')) + txt(x + 15 * a, 100, peu, 15) + txt(x + 15 * a, 118, k, 15)
            );
        }
        return svg('dib', 320, 126, 'Una foto de 3 per 2 centímetres, la mateixa foto estirada fins a 6 per 2 centímetres i la mateixa foto ampliada fins a 6 per 4 centímetres', foto(12, 46, 1.8, 1.8, '3 × 2 cm', 'original', 'h-gris') + foto(86, 46, 3.6, 1.8, '6 × 2 cm', 'estirada', 'h-gris') + foto(206, 10, 3.6, 3.6, '6 × 4 cm', 'ampliada', hB));
    };
    /** Un triangle amb els punts migs dels costats units: quatre triangles iguals. */
    E.DIBUIX.puntsMigs = function (hA, hB) {
        var P = [[52, 118], [248, 118], [196, 12]],
            M = [0, 1, 2].map(function (i) { var q = P[(i + 1) % 3]; return [(P[i][0] + q[0]) / 2, (P[i][1] + q[1]) / 2]; });
        return svg(
            'dib', 320, 130, 'Un triangle amb els punts migs dels tres costats units: queda dividit en quatre triangles iguals',
            g(hA, pol([P[0], M[0], M[2]], 'f1') + pol([M[0], P[1], M[1]], 'f1') + pol([M[2], M[1], P[2]], 'f1') + pol([M[0], M[1], M[2]], 'f0')) + g(hB, pol(P, 'traç mig')) + M.map(function (p) { return cer(p[0], p[1], 4.5, 'guia-punt'); }).join('')
        );
    };
    E.DIBUIX.dinsSemblants = function (hA, hB) {
        function t(x, y, k, f) {
            return pol(posa([[-1, 4 / 3], [2, 4 / 3], [-1, -8 / 3]], x, y, k, f), 'f0');
        }
        return E.dins(hA, hB, 'Dins del grup de les figures semblants a una altra hi ha el grup de les figures iguals', 'semblants', 'iguals', t(44, 82, 14, 0) + t(116, 66, 7, 150) + t(120, 124, 16, 200) + t(48, 142, 5, 40), t(204, 104, 9, 0) + t(250, 88, 9, 110) + t(268, 128, 9, 230));
    };
    /** Dos rectangles que comparteixen una cantonada: si són semblants, les diagonals coincideixen. */
    E.DIBUIX.rectanglesSemblants = function (hA, hB) {
        function un(x, a, b, peu) {
            var k = 21,
                y = 96;
            return g(hB, pol(rect(x, y - b * k, a * k, b * k), 'f2')) + g('h-gris', pol(rect(x, y - 2 * k, 3 * k, 2 * k), 'f1')) + lin([x, y], [x + a * k, y - b * k], 'radi-fort prim') + lin([x, y], [x + 3 * k, y - 2 * k], 'radi-fort prim') + txt(x + (a * k) / 2, 116, '3 × 2 i ' + a + ' × ' + b, 15) + txt(x + (a * k) / 2, 134, peu, 15);
        }
        return svg('dib', 320, 142, 'Un rectangle de 3 per 2 a dins d’un de 6 per 4: les diagonals coincideixen i són semblants. El mateix rectangle a dins d’un de 6 per 3: les diagonals no coincideixen i no són semblants', un(18, 6, 4, 'semblants') + un(176, 6, 3, 'no semblants'));
    };
    /** Un full DIN A4 doblegat per la meitat: la meitat té la mateixa forma que el full sencer. */
    E.DIBUIX.fullA4 = function (hA, hB) {
        var k = 3.6,
            a = 21 * k,
            b = 29.7 * k,
            y = 8;
        return svg(
            'dib', 320, 140, 'Un full DIN A4, de 21 per 29,7 centímetres, amb un plec per la meitat, i una de les meitats, de 14,85 per 21 centímetres, posada dreta',
            g(hB, pol(rect(74, y, a, b), 'f1')) + lin([74, y + b / 2], [74 + a, y + b / 2], 'eix') + txt(68, y + b / 2 + 5, '29,7 cm', 15, 'txt', 'end') + txt(74 + a / 2, y + b + 18, '21 cm', 15) +
                g(hA, pol(rect(228, y + b - a, b / 2, a), 'f1')) + txt(222, y + b - a / 2 + 5, '21 cm', 15, 'txt', 'end') + txt(228 + b / 4, y + b + 18, '14,85 cm', 15)
        );
    };
});
