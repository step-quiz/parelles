/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/motor/figures-plana.js
 * ROL: Els dibuixos de les parelles de geometria plana del lot 2: circumferència i
 *      el·lipse, hexàgon regular i irregular, circumferència i cercle.
 * ARQUITECTURA: Una funció que rep les peces de js/motor/figures.js (E) i hi afegeix les
 *      seves figures grans (GRAN), els reptes (REPTE i DADES) i els dibuixos (DIBUIX).
 *      Funcions pures, sense atributs style. Script clàssic; amb Node, s'exporta (tests).
 * DEPENDÈNCIES: js/motor/figures.js (es carrega abans).
 * ============================================================================
 */
(function (arrel, f) {
    'use strict';
    if (typeof module === 'object' && module.exports) module.exports = f;
    else arrel.Figures.afegeix(f);
})(typeof self !== 'undefined' ? self : this, function (E) {
    'use strict';
    var n = E.n, pol = E.pol, lin = E.lin, cam = E.cam, cer = E.cer, ell = E.ell, txt = E.txt, g = E.g, svg = E.svg, etiqueta = E.etiqueta, RAD = E.RAD;

    function coma(x) {
        return String(x).replace('.', ',');
    }
    /** El mateix dibuix de línies, com a ombra. */
    function ombra(s, d) {
        return '<g class="taca" transform="translate(' + d + ' ' + d + ')">' + s + '</g>';
    }
    // les fan servir els altres fitxers de figures planes (figures-poligons.js, figures-segments.js, figures-formes.js, figures-rectes.js i figures-capacitat.js)
    E.coma = coma;
    E.taca = ombra;
    E.angle = angle;
    E.ambAngles = ambAngles;
    E.unitari = unitari;
    E.sobre = sobre;

    // ══ Circumferència i el·lipse ════════════════════════════════════════════
    E.GRAN.circumferencia = function (h, nu) {
        var x = 106,
            y = 94,
            R = 70,
            c = cer(x, y, R, 'traç'),
            r = '';
        if (!nu)
            [-90, 25, 160].forEach(function (a) {
                var u = [Math.cos(a * RAD), Math.sin(a * RAD)];
                r += lin([x, y], [x + u[0] * (R - 4), y + u[1] * (R - 4)], 'guia') + txt(x + u[0] * 36 - u[1] * 12, y + u[1] * 36 + u[0] * 12 + 5, 'r', 17);
            });
        return svg('gran', 220, 190, 'Una circumferència: tots els seus punts són a la mateixa distància del centre', ombra(c, 7) + g(h, c) + r + (nu ? '' : cer(x, y, 4, 'guia-punt')));
    };
    E.GRAN.ellipse = function (h, nu) {
        var x = 106,
            y = 94,
            a = 94,
            b = 54,
            c = ell(x, y, a, b, 'traç');
        return svg(
            'gran', 220, 190, 'Una el·lipse: un diàmetre és més llarg que l’altre',
            ombra(c, 7) + g(h, c) + (nu ? '' : lin([x - a + 5, y], [x + a - 5, y], 'guia') + lin([x, y - b + 5], [x, y + b - 5], 'guia') + cer(x, y, 4, 'guia-punt') + txt(x - 44, y - 9, 'llarg', 15) + txt(x + 23, y + 30, 'curt', 15))
        );
    };
    E.GRAN.espiral = function (h) {
        var d = '',
            k,
            t,
            r;
        for (k = 0; k <= 110; k++) {
            t = (k / 110) * 3 * 2 * Math.PI;
            r = 4 + 72 * (k / 110);
            d += (k ? ' L' : 'M') + n(108 + r * Math.cos(t)) + ' ' + n(94 + r * Math.sin(t));
        }
        return svg('gran', 220, 190, 'Una espiral', ombra(cam(d, 'traç'), 6) + g(h, cam(d, 'traç')));
    };

    /** Una corda de 10 cm lligada a dos claus, i un llapis que la manté tibant. v: distància entre els claus, en cm. */
    E.REPTE.claus = function (v, hA, hB) {
        var k = 18, // píxels per centímetre
            x = 180,
            y = 112,
            c = (v / 2) * k,
            a = 5 * k,
            b = Math.sqrt(a * a - c * c),
            t = -58 * RAD,
            P = [x + a * Math.cos(t), y + b * Math.sin(t)],
            h = v ? hB : hA,
            r = g(h, ell(x, y, a, b, 'fp') + ell(x, y, a, b, 'traç'));
        // els dos diàmetres que es comparen
        r += lin([x - a, y], [x + a, y], 'guia') + lin([x, y - b], [x, y + b], 'guia');
        r += txt(x - a / 2 - (v > 5 ? 8 : 0), y + 19, '10 cm', 15) + txt(x + 7, y + b / 2 + 9, coma(E.DADES.claus(v).petit) + ' cm', 15, 'txt', 'start');
        r += lin([x - c, y], P, 'fil') + lin([x + c, y], P, 'fil');
        r += g(h, cer(x - c, y, 5.5, 'cargol') + cer(x + c, y, 5.5, 'cargol'));
        // el llapis, amb la punta a P
        r += '<g transform="translate(' + n(P[0]) + ' ' + n(P[1]) + ') rotate(32)">' + pol([[0, 0], [-6, -13], [6, -13]], 'punta') + '<rect class="llapis" x="-6" y="-46" width="12" height="33"/></g>';
        return svg('escena', 360, 224, v ? 'Una el·lipse dibuixada amb dos claus a ' + v + ' centímetres l’un de l’altre' : 'Una circumferència dibuixada amb els dos claus al mateix punt', r);
    };
    E.DADES.claus = function (v) {
        var b = Math.round(20 * Math.sqrt(25 - (v / 2) * (v / 2))) / 10; // el diàmetre curt, arrodonit
        return { a: v, petit: b, b: (Math.abs(b * b - (100 - v * v)) < 1e-9 ? '' : 'uns ') + coma(b) + ' cm', valor: v + ' cm' };
    };

    /** La vora d'un plat rodó: des de dalt, una circumferència; de biaix, una el·lipse. */
    E.DIBUIX.plat = function (hA, hB) {
        function plat(x, y, R, q) {
            return ell(x, y, R, R * q, 'plat') + ell(x, y, R * 0.62, R * 0.62 * q, 'fp');
        }
        return svg(
            'dib', 320, 134, 'Un plat rodó vist des de dalt i el mateix plat vist de biaix',
            g(hA, plat(82, 58, 50, 1) + cer(82, 58, 50, 'traç mig')) + txt(82, 128, 'des de dalt', 15) +
                g(hB, plat(232, 58, 66, 0.42) + ell(232, 58, 66, 66 * 0.42, 'traç mig')) + txt(232, 128, 'de biaix', 15)
        );
    };
    /** El contorn d'un ou, amb un eix de simetria, i una el·lipse, amb dos. */
    E.DIBUIX.ou = function (hA, hB) {
        return svg(
            'dib', 320, 142, 'El contorn d’un ou, amb un eix de simetria, i una el·lipse, amb dos',
            g('h-ambre', cam('M46 70 A36 56 0 0 1 118 70 A36 38 0 0 1 46 70Z', 'f1')) + lin([82, 4], [82, 116], 'eix') + txt(82, 136, 'un eix', 15) +
                g(hB, ell(232, 60, 60, 38, 'f1')) + lin([162, 60], [302, 60], 'eix') + lin([232, 12], [232, 108], 'eix') + txt(232, 136, 'dos eixos', 15)
        );
    };
    /** Tres el·lipses: només la del mig té tots els diàmetres iguals. */
    E.DIBUIX.tresEllipses = function (hA, hB) {
        function e(x, a, b, f, h) {
            return '<g transform="rotate(' + f + ' ' + x + ' 58)">' + g(h, ell(x, 58, a, b, 'f0')) + '</g>';
        }
        return svg('dib', 320, 116, 'Tres el·lipses: la del mig té tots els diàmetres iguals i és una circumferència', e(56, 46, 20, -28, hB) + e(164, 40, 40, 0, hA) + e(268, 44, 30, 58, hB));
    };
    /** Eixos de simetria: el cercle en té infinits; l'el·lipse, dos. */
    E.DIBUIX.eixos = function (hA, hB) {
        var r = '',
            k,
            u;
        for (k = 0; k < 9; k++) {
            u = [Math.cos(k * 20 * RAD), Math.sin(k * 20 * RAD)];
            r += lin([84 - 55 * u[0], 58 - 55 * u[1]], [84 + 55 * u[0], 58 + 55 * u[1]], 'eix ple');
        }
        return svg(
            'dib', 320, 142, 'Un cercle amb molts eixos de simetria i una el·lipse, que només en té dos',
            g(hA, cer(84, 58, 46, 'f1')) + r + txt(84, 136, 'infinits', 15) +
                g(hB, ell(234, 58, 62, 36, 'f1')) + lin([162, 58], [306, 58], 'eix') + lin([234, 12], [234, 104], 'eix') + txt(234, 136, 'només dos', 15)
        );
    };
    E.DIBUIX.dinsEllipses = function (hA, hB) {
        function e(x, y, a, b, f) {
            return '<g transform="rotate(' + f + ' ' + x + ' ' + y + ')">' + ell(x, y, a, b, 'traç mig') + '</g>';
        }
        return E.dins(hA, hB, 'Dins del grup de les el·lipses hi ha el grup de les circumferències', 'el·lipses', 'circumferències', e(56, 74, 36, 17, -20) + e(56, 132, 38, 25, 12) + e(126, 124, 28, 14, 74) + e(128, 62, 22, 12, 24), cer(204, 112, 27, 'traç mig') + cer(258, 96, 16, 'traç mig') + cer(272, 134, 11, 'traç mig'));
    };

    // ══ Hexàgon regular i irregular ══════════════════════════════════════════
    /** Polígon amb els angles interiors que es demanen: es donen tots els costats menys els dos últims, que surten de tancar-lo. */
    function ambAngles(graus, l, x, y, f) {
        var P = [[x, y]],
            d = f,
            dirs = [];
        graus.forEach(function (a, i) {
            if (i) d += 180 - a;
            dirs.push([Math.cos(d * RAD), Math.sin(d * RAD)]);
        });
        l.forEach(function (s, i) {
            P.push([P[i][0] + s * dirs[i][0], P[i][1] + s * dirs[i][1]]);
        });
        var q = P[P.length - 1],
            u = dirs[dirs.length - 2],
            v = dirs[dirs.length - 1],
            t = ((x - q[0]) * v[1] - (y - q[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0]);
        P.push([q[0] + t * u[0], q[1] + t * u[1]]);
        return P;
    }
    // Un hexàgon irregular amb angles enters que sumen exactament 720°
    var IRR = ambAngles([105, 135, 100, 125, 140, 115], [84, 74, 92, 62], 58, 24, -4);
    /** Marca un angle (a l'interior) i hi escriu els graus. */
    function angle(P, i, r, mida, clt) {
        var p = P[i],
            m = P.length,
            q = P[(i + 1) % m],
            w = P[(i + m - 1) % m],
            u = unitari(p, q),
            v = unitari(p, w),
            b = [u[0] + v[0], u[1] + v[1]],
            l = Math.hypot(b[0], b[1]) || 1,
            L = r + 5 + (Math.abs(b[0]) / l) * (mida || 0) * 1.05 + (Math.abs(b[1]) / l) * (mida || 0) * 0.5, // el text no toca l'arc
            graus = Math.round((Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))) * 180) / Math.PI);
        return (
            cam('M' + n(p[0] + u[0] * r) + ' ' + n(p[1] + u[1] * r) + ' A' + r + ' ' + r + ' 0 0 ' + (u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0) + ' ' + n(p[0] + v[0] * r) + ' ' + n(p[1] + v[1] * r), 'marca-clara') +
            (mida ? txt(p[0] + (b[0] / l) * L, p[1] + (b[1] / l) * L + mida * 0.36, graus + '°', mida, clt || 'txt-clar') : '')
        );
    }
    function unitari(p, q) {
        var d = [q[0] - p[0], q[1] - p[1]],
            l = Math.hypot(d[0], d[1]);
        return [d[0] / l, d[1] / l];
    }
    /** Text a sobre d'una figura: fosc sobre el verd, l'ambre i el taronja, que són clars; blanc sobre la resta (tests/contrast.test.js). */
    function sobre(h) {
        return h === 'h-verd' || h === 'h-ambre' || h === 'h-taronja' ? 'txt-fosc' : 'txt-clar';
    }
    function hexagonGran(P, nom) {
        return function (h, nu) {
            return svg('gran', 220, 190, nom, pol(E.mou(P, 8, 8), 'ombra') + g(h, pol(P, 'f0') + (nu ? '' : P.map(function (p, i) { return angle(P, i, 13, 14, sobre(h)); }).join(''))));
        };
    }
    E.GRAN.hexagon = hexagonGran(E.hexagon(108, 94, 82), 'Un hexàgon regular: sis costats iguals i sis angles de 120°');
    E.GRAN.hexagonIrregular = hexagonGran(IRR, 'Un hexàgon irregular: sis costats i sis angles diferents');
    E.GRAN.hexagonConcau = hexagonGran([[34, 40], [108, 78], [186, 30], [176, 150], [96, 164], [40, 136]], 'Un hexàgon còncau: té un vèrtex que apunta cap endins');
    E.GRAN.octagon = function (h) {
        for (var i = 0, P = []; i < 8; i++) P.push([108 + 80 * Math.cos((i * 45 + 22.5) * RAD), 94 + 80 * Math.sin((i * 45 + 22.5) * RAD)]);
        return svg('gran', 220, 190, 'Un octàgon regular', pol(E.mou(P, 8, 8), 'ombra') + g(h, pol(P, 'f0')));
    };

    /** Hexàgon amb els sis costats iguals: a és l'angle dels dos vèrtexs de l'esquerra i de la dreta; els altres quatre fan 180 − a/2. */
    function equilater(cx, cy, s, a) {
        var x = s * Math.cos((a / 2) * RAD),
            y = s * Math.sin((a / 2) * RAD),
            t = s / 2;
        return [[cx + t + x, cy], [cx + t, cy + y], [cx - t, cy + y], [cx - t - x, cy], [cx - t, cy - y], [cx + t, cy - y]];
    }
    E.REPTE.hexagons = function (v, hA, hB) {
        var P = equilater(180, 112, 88, v),
            r = pol(P, 'f0') + pol(P, 'barra') + P.map(function (p, i) { return angle(P, i, 17, 16, sobre(v === 120 ? hA : hB)); }).join('') + P.map(function (p) { return cer(p[0], p[1], 6, 'cargol'); }).join('');
        return svg('escena', 360, 224, 'Un hexàgon amb els sis costats iguals i angles de ' + v + '° i ' + (180 - v / 2) + '°', g(v === 120 ? hA : hB, r));
    };
    E.DADES.hexagons = function (v) {
        return { a: v, b: 180 - v / 2, valor: v + '°' };
    };

    /** Els tres únics polígons regulars que omplen el pla, i el pentàgon, que deixa forats. */
    E.DIBUIX.rajoles = function (hA, hB) {
        function finestra(x, h, s, nom) {
            return '<svg x="' + x + '" y="4" width="74" height="84" viewBox="0 0 74 84">' + g(h, s) + '</svg>' + txt(x + 37, 108, nom, 13);
        }
        function regular(cx, cy, r, m, f, cl) {
            for (var i = 0, p = []; i < m; i++) p.push([cx + r * Math.cos((f + (i * 360) / m) * RAD), cy + r * Math.sin((f + (i * 360) / m) * RAD)]);
            return pol(p, cl);
        }
        var tri = '',
            qua = '',
            hex = '',
            pen = '',
            i,
            j,
            s = 28,
            al = (s * Math.sqrt(3)) / 2,
            R = 17;
        for (j = 0; j < 5; j++)
            for (i = -2; i < 5; i++) {
                var x = i * s + (j % 2 ? s / 2 : 0),
                    y = j * al;
                tri += pol([[x, y + al], [x + s, y + al], [x + s / 2, y]], 'f0 junt') + pol([[x + s / 2, y], [x + 1.5 * s, y], [x + s, y + al]], 'f1 junt');
                qua += pol([[i * 21, j * 21], [i * 21 + 21, j * 21], [i * 21 + 21, j * 21 + 21], [i * 21, j * 21 + 21]], ((i + j) % 2 ? 'f0' : 'f1') + ' junt');
                hex += regular(i * R * Math.sqrt(3) + (j % 2 ? (R * Math.sqrt(3)) / 2 : 0), j * 1.5 * R + 4, R, 6, 30, ['f0', 'f1', 'f3'][(((i - (j % 2 ? j - 1 : j) / 2) % 3) + 3 + (j % 2 ? 2 : 0) + (j - (j % 2)) / 2 * 2) % 3] + ' junt');
            }
        // tres pentàgons al voltant d'un vèrtex deixen un forat de 36°
        var a = 25,
            d = a * 0.809;
        [0, 108, 216].forEach(function (f) {
            pen += regular(37 + a * Math.cos((f - 90) * RAD), 44 + a * Math.sin((f - 90) * RAD), a, 5, f + 90, 'f1 junt');
        });
        return svg('dib', 320, 116, 'Terres de triangles equilàters, de quadrats i d’hexàgons regulars, sense forats, i tres pentàgons regulars, que deixen un forat', finestra(2, hA, tri, 'triangles') + finestra(82, hA, qua, 'quadrats') + finestra(162, hA, hex, 'hexàgons') + finestra(244, hB, pen, 'pentàgons'));
    };
    /** Si es tallen les puntes d'un triangle equilàter de 9 cm (1, 2 i 3 cm, en paral·lel als costats), queden sis angles de 120° i sis costats diferents. */
    E.DIBUIX.equiangular = function (hA, hB) {
        var k = 18.5,
            y = 158,
            T = [[160 - 4.5 * k, y], [160 + 4.5 * k, y], [160, y - 4.5 * Math.sqrt(3) * k]],
            talls = [1, 2, 3],
            P = [],
            r = '';
        /** El punt que és a d centímetres del vèrtex a, anant cap al vèrtex b. */
        function a(p, q, d) {
            return [p[0] + ((q[0] - p[0]) * d) / 9, p[1] + ((q[1] - p[1]) * d) / 9];
        }
        T.forEach(function (v, i) {
            var abans = a(v, T[(i + 2) % 3], talls[i]),
                despres = a(v, T[(i + 1) % 3], talls[i]);
            P.push(abans, despres);
            r += lin(v, abans, 'prolonga') + lin(v, despres, 'prolonga');
        });
        return svg(
            'dib', 320, 168, 'Un hexàgon amb els sis angles de 120° i els costats d’1, 2, 3, 4, 5 i 6 centímetres, tret d’un triangle equilàter amb les puntes tallades',
            r + g(hB, pol(P, 'f1') + P.map(function (q, i) { return angle(P, i, 9, 0); }).join('')) +
                P.map(function (p, i) {
                    var q = P[(i + 1) % 6],
                        c = Math.round((Math.hypot(q[0] - p[0], q[1] - p[1]) / k) * 100) / 100,
                        // el nombre, a dins de l'hexàgon i a tocar del costat
                        d = [160 - (p[0] + q[0]) / 2, y - 50 - (p[1] + q[1]) / 2],
                        l = Math.hypot(d[0], d[1]);
                    return txt((p[0] + q[0]) / 2 + (d[0] / l) * 15, (p[1] + q[1]) / 2 + (d[1] / l) * 15 + 5, c + (c === 6 ? ' cm' : ''), 15, 'txt-fosc');
                }).join('')
        );
    };
    /** Un hexàgon regular i un d'irregular, cada un partit en quatre triangles per les tres diagonals que surten d'un vèrtex. */
    E.DIBUIX.quatreTriangles = function (hA, hB) {
        function partit(P, h) {
            var r = '',
                t = '',
                i,
                T,
                c;
            for (i = 1; i < 5; i++) {
                T = [P[0], P[i], P[i + 1]];
                r += pol(T, (i % 2 ? 'f1' : 'f2') + ' junt');
                c = incentre(T);
                t += txt(c[0], c[1] + 4.5, '180°', 13, 'txt-fosc');
            }
            return g(h, r) + t;
        }
        /** El punt que és a la mateixa distància dels tres costats: on hi ha més lloc per al text. */
        function incentre(T) {
            var l = T.map(function (p, i) { var q = T[(i + 1) % 3], w = T[(i + 2) % 3]; return Math.hypot(q[0] - w[0], q[1] - w[1]); }),
                s = l[0] + l[1] + l[2];
            return [0, 1].map(function (k) { return (l[0] * T[0][k] + l[1] * T[1][k] + l[2] * T[2][k]) / s; });
        }
        // l'irregular és el de la targeta, més petit, des del vèrtex que deixa els quatre triangles més amples
        var Q = IRR.map(function (p) { return [240 + (p[0] - 119) * 0.86, 64 + (p[1] - 84) * 0.86]; });
        return svg('dib', 320, 128, 'Un hexàgon regular i un d’irregular. Les diagonals que surten d’un vèrtex els divideixen en quatre triangles, i els angles de cada triangle sumen 180°', partit(E.hexagon(78, 64, 68), hA) + partit(Q.slice(1).concat([Q[0]]), hB));
    };
    /** Tres hexàgons amb els costats iguals: només el del mig és regular. */
    E.DIBUIX.tresHexagons = function (hA, hB) {
        return svg('dib', 320, 116, 'Tres hexàgons amb tots els costats iguals: només el del mig té també tots els angles iguals', g(hB, pol(equilater(56, 58, 34, 70), 'f0')) + g(hA, pol(equilater(166, 58, 34, 120), 'f0')) + g(hB, pol(equilater(268, 58, 34, 156), 'f0')));
    };
    /** Amb l'obertura del compàs igual que el radi, sis arcs fan la volta justa; si el tanques una mica, l'últim costat surt més llarg. */
    E.DIBUIX.compas = function (hA, hB) {
        var R = 46,
            y = 56;
        /** k: obertura del compàs respecte del radi. */
        function volta(x, k, h, peu) {
            var pas = 2 * Math.asin(k / 2),
                P = [],
                r = cer(x, y, R, 'traç-fi'),
                i,
                a;
            for (i = 0; i < 6; i++) P.push([x + R * Math.sin(i * pas), y - R * Math.cos(i * pas)]);
            // un arc de compàs a cada vèrtex, amb el centre al vèrtex anterior
            for (i = 0; i < 5; i++) {
                a = Math.atan2(P[i + 1][1] - P[i][1], P[i + 1][0] - P[i][0]);
                r += cam('M' + n(P[i][0] + k * R * Math.cos(a - 0.24)) + ' ' + n(P[i][1] + k * R * Math.sin(a - 0.24)) + ' A' + n(k * R) + ' ' + n(k * R) + ' 0 0 1 ' + n(P[i][0] + k * R * Math.cos(a + 0.24)) + ' ' + n(P[i][1] + k * R * Math.sin(a + 0.24)), 'traç-fi');
            }
            return g(h, pol(P, 'f1') + r) + P.map(function (q) { return cer(q[0], q[1], 3.2, 'guia-punt'); }).join('') + (k === 1 ? lin([x, y], P[0], 'radi-fort') + lin(P[0], P[1], 'radi-fort') + txt(x - 11, y - 17, 'r', 16, 'txt-fosc') + txt(x + 32, y - 40, 'r', 16) : lin(P[5], P[0], 'radi-fort')) + cer(x, y, 3.2, 'guia-punt') + txt(x, 126, peu, 15);
        }
        return svg('dib', 320, 134, 'Dues circumferències amb un hexàgon a dins. Amb l’obertura del compàs igual que el radi, l’hexàgon és regular; amb una obertura més petita, l’últim costat és més llarg', volta(84, 1, hA, 'regular') + volta(236, 0.92, hB, 'irregular'));
    };
    E.DIBUIX.grupsHexagons = function (hA, hB) {
        function irr(x, y, k, f) {
            return '<g transform="translate(' + x + ' ' + y + ') rotate(' + f + ') scale(' + k + ')">' + pol(IRR.map(function (p) { return [p[0] - 112, p[1] - 92]; }), 'f0') + '</g>';
        }
        return svg(
            'rel', 320, 176, 'El grup dels hexàgons regulars i el grup dels irregulars, separats',
            g(hA, '<rect class="fp" x="4" y="4" width="150" height="168" rx="30"/>' + pol(E.hexagon(52, 86, 32), 'f0') + pol(E.hexagon(112, 124, 26), 'f0') + pol(E.hexagon(118, 62, 14), 'f0')) +
                g(hB, '<rect class="fp" x="166" y="4" width="150" height="168" rx="30"/>' + irr(208, 78, 0.36, 0) + irr(276, 70, 0.22, 70) + pol([[190, 158], [214, 112], [226, 140], [252, 112], [296, 124], [262, 158]], 'f0')) +
                txt(24, 34, 'regulars', 17, 'txt', 'start') + txt(186, 34, 'irregulars', 17, 'txt', 'start')
        );
    };

    // ══ Circumferència i cercle ══════════════════════════════════════════════
    E.GRAN.cercle = function (h, nu) {
        return svg(
            'gran', 220, 190, 'Un cercle: la vora i tots els punts de dins',
            cer(113, 101, 74, 'ombra') + g(h, cer(106, 94, 70, 'f1') + cer(106, 94, 70, 'traç')) + (nu ? '' : lin([106, 94], [106 + 66 * Math.cos(-0.5), 94 + 66 * Math.sin(-0.5)], 'guia') + cer(106, 94, 4, 'guia-punt') + txt(128, 66, 'r', 17, 'txt-fosc'))
        );
    };
    E.GRAN.radi = function (h) {
        return svg('gran', 220, 190, 'Un radi: va del centre a la vora', cer(114, 102, 74, 'ombra') + g(h, g('feble', cer(106, 94, 74, 'f0')) + lin([106, 94], [176, 94], 'fort')) + cer(106, 94, 5, 'guia-punt'));
    };

    /** Un punt que s'allunya del centre d'un cercle de 5 cm de radi. v: distància, en cm. */
    E.REPTE.punt = function (v, hA, hB) {
        var k = 17,
            x = 146,
            y = 112,
            a = -24 * RAD,
            P = [x + v * k * Math.cos(a), y + v * k * Math.sin(a)],
            r = g(hB, cer(x, y, 5 * k, 'f1')) + g(hA, cer(x, y, 5 * k, 'traç'));
        r += lin([x, y], [x + 5 * k * Math.cos(2.2), y + 5 * k * Math.sin(2.2)], 'guia') + txt(x - 47, y + 32, '5 cm', 15, 'txt-fosc');
        if (v) r += lin([x, y], P, 'radi-fort');
        r += cer(x, y, 4.5, 'guia-punt') + txt(x - 6, y - 10, 'centre', 14, 'txt-fosc', 'end');
        r += cer(P[0], P[1], 9, v === 5 ? 'punt-mou fet' : 'punt-mou');
        return svg('escena', 360, 224, 'Un cercle de 5 centímetres de radi i un punt a ' + v + ' centímetres del centre', r);
    };
    E.DADES.punt = function (v) {
        return { a: v, valor: v + ' cm' };
    };

    /** Una cabra lligada a un pal: el que pot menjar és un cercle; amb la corda tibant, dibuixa una circumferència. */
    E.DIBUIX.cabra = function (hA, hB) {
        var c = pol([[0, 0], [-9, -7], [-3, -9], [-2, -17], [2, -9], [8, -6], [9, 1]], 'cabra'); // el cap, amb les banyes
        // vista des de dalt: el cercle es veu rodó
        return svg(
            'dib', 320, 136, 'Una cabra lligada a un pal amb una corda, dins d’un cercle d’herba',
            g('h-verd', cer(136, 68, 58, 'f1') + cer(136, 68, 58, 'traç mig')) + lin([136, 68], [176, 68], 'radi-fort prim') + cer(136, 68, 6, 'punt-fosc') + txt(128, 58, 'pal', 14, 'txt-fosc', 'end') + txt(214, 30, '3 m de corda', 15, 'txt', 'start') +
                '<g transform="translate(192 74)">' + '<rect class="cabra" x="-10" y="-8" width="34" height="17" rx="8"/>' + [-6, 1, 14, 20].map(function (x) { return lin([x, 6], [x, 18], 'pota'); }).join('') + '<g transform="translate(-13 -6)">' + c + '</g></g>'
        );
    };
    /** Un anell, una moneda i una pizza. */
    E.DIBUIX.objectes = function (hA, hB) {
        return svg(
            'dib', 320, 122, 'Un anell, una moneda i una pizza',
            g('h-ambre', cer(58, 52, 36, 'traç anell')) + txt(58, 114, 'anell', 15) +
                g('h-ambre', cer(160, 52, 40, 'f0') + cer(160, 52, 32, 'f1')) + txt(160, 60, '1 €', 22, 'txt-fosc') + txt(160, 114, 'moneda', 15) +
                g('h-ambre', cer(262, 52, 42, 'f0') + cer(262, 52, 35, 'f2')) + g('h-vermell', [[-14, -12], [12, -16], [2, 6], [-18, 14], [19, 12]].map(function (q) { return cer(262 + q[0], 52 + q[1], 6, 'f0'); }).join('')) + txt(262, 114, 'pizza', 15)
        );
    };
    /** Dues circumferències: cap punt en comú, un o dos. */
    E.DIBUIX.dosCercles = function (hA, hB) {
        function un(x, d, nom, ps) {
            return g(hA, cer(x - d / 2, 50, 26, 'traç mig')) + g(hB, cer(x + d / 2, 50, 18, 'traç mig')) + ps.map(function (p) { return cer(x + p[0], 50 + p[1], 5, 'guia-punt'); }).join('') + txt(x, 112, nom, 15);
        }
        var d = 28,
            u = (26 * 26 - 18 * 18 + d * d) / (2 * d), // on es tallen, des del centre de la primera
            h = Math.sqrt(26 * 26 - u * u);
        return svg('dib', 320, 120, 'Dues circumferències que no es toquen, dues que es toquen en un punt i dues que es tallen en dos punts', un(58, 52, 'cap punt', []) + un(168, 44, 'un punt', [[4, 0]]) + un(268, d, 'dos punts', [[u - d / 2, -h], [u - d / 2, h]]));
    };
    /** Tres anells de paper, cada cop més prims: tots tenen superfície. */
    E.DIBUIX.anells = function (hA, hB) {
        return svg(
            'dib', 320, 122, 'Tres anells de paper cada cop més prims: per molt prim que sigui, un anell té superfície',
            [[58, 24, '1 cm d’ample'], [160, 12, '5 mm d’ample'], [262, 4.8, '2 mm d’ample']].map(function (q) {
                var x = q[0], d = q[1], R = 42, r = R - d;
                // una sola peça amb un forat: el cercle gran menys el petit
                return g(hB, cam('M' + n(x - R) + ' 50 a' + R + ' ' + R + ' 0 1 0 ' + 2 * R + ' 0 a' + R + ' ' + R + ' 0 1 0 ' + -2 * R + ' 0 z M' + n(x - r) + ' 50 a' + n(r) + ' ' + n(r) + ' 0 1 1 ' + n(2 * r) + ' 0 a' + n(r) + ' ' + n(r) + ' 0 1 1 ' + n(-2 * r) + ' 0 z', 'f1')) + txt(x, 114, q[2], 14);
            }).join('')
        );
    };
    E.DIBUIX.voraIdins = function (hA, hB) {
        return svg('rel', 320, 176, 'La circumferència és la vora; el cercle és la vora i tot el que hi ha a dins', g(hB, cer(92, 90, 72, 'f1')) + g(hA, cer(92, 90, 72, 'traç gruixut')) + etiqueta(146, 42, 180, 28, 'circumferència', 'start') + etiqueta(124, 108, 190, 128, 'cercle', 'start'));
    };
});
