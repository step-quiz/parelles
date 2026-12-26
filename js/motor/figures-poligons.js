/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/motor/figures-poligons.js
 * ROL: Els dibuixos de quadrilàters i triangles del lot 3: quadrat i rectangle, triangle
 *      equilàter i isòsceles.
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
    var n = E.n, pol = E.pol, lin = E.lin, cam = E.cam, cer = E.cer, txt = E.txt, g = E.g, svg = E.svg, mou = E.mou, RAD = E.RAD, angle = E.angle, unitari = E.unitari, sobre = E.sobre, coma = E.coma;

    // ── Peces comunes ────────────────────────────────────────────────────────
    function mig(p, q) {
        return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    }
    function centre(P) {
        return [0, 1].map(function (k) { return P.reduce(function (s, p) { return s + p[k]; }, 0) / P.length; });
    }
    function rect(x, y, a, b) {
        return [[x, y], [x + a, y], [x + a, y + b], [x, y + b]];
    }
    /** Paral·lelogram amb la base a i el costat b, que fan un angle de f graus; x, y: el vèrtex de baix a l'esquerra. */
    function paralelogram(x, y, a, b, f) {
        var u = [b * Math.cos(f * RAD), -b * Math.sin(f * RAD)];
        return [[x, y], [x + a, y], [x + a + u[0], y + u[1]], [x + u[0], y + u[1]]];
    }
    /** Marca d'angle recte al vèrtex p, entre els costats que van cap a q i cap a w. */
    function recte(p, q, w, r, cl) {
        var u = unitari(p, q),
            v = unitari(p, w);
        return '<polyline class="' + (cl || 'marca-clara') + '" points="' + E.punts([[p[0] + u[0] * r, p[1] + u[1] * r], [p[0] + (u[0] + v[0]) * r, p[1] + (u[1] + v[1]) * r], [p[0] + v[0] * r, p[1] + v[1] * r]]) + '"/>';
    }
    function rectes(P, r, cl) {
        return P.map(function (p, i) { return recte(p, P[(i + 1) % P.length], P[(i + P.length - 1) % P.length], r, cl); }).join('');
    }
    /** La mida d'un costat, per fora de la figura. c: un punt de dins; ombra: píxels que fa l'ombra, a sota i a la dreta. */
    function mida(p, q, c, t, m, ombra) {
        var a = mig(p, q),
            u = unitari(p, q),
            v = [u[1], -u[0]];
        if (v[0] * (a[0] - c[0]) + v[1] * (a[1] - c[1]) < 0) v = [-v[0], -v[1]];
        var d = 8 + Math.max(0, v[0] + v[1]) * (ombra || 0) * 0.7 + Math.abs(v[0]) * t.length * m * 0.29 + Math.abs(v[1]) * m * 0.36;
        return txt(a[0] + v[0] * d, a[1] + v[1] * d + m * 0.36, t, m);
    }
    function mides(P, ts, m, ombra) {
        var c = centre(P);
        return P.map(function (p, i) { return ts[i] ? mida(p, P[(i + 1) % P.length], c, ts[i], m, ombra) : ''; }).join('');
    }
    /** El punt simètric de p respecte de la recta ab: on cau p quan es doblega el paper per ab. */
    function plega(p, a, b) {
        var u = unitari(a, b),
            t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1];
        return [2 * (a[0] + t * u[0]) - p[0], 2 * (a[1] + t * u[1]) - p[1]];
    }
    /** Una fletxa petita cap a la dreta, entre dos passos. */
    function fletxa(x, y) {
        return lin([x - 11, y], [x + 7, y], 'marca-text') + cam('M' + (x + 2) + ' ' + (y - 6) + ' L' + (x + 9) + ' ' + y + ' L' + (x + 2) + ' ' + (y + 6), 'marca-text buida');
    }
    /** Una figura gran amb la mida de cada costat i, si cal, unes marques a dins. */
    function figura(nom, P, ts, dins) {
        return function (h, nu) {
            return svg('gran', 220, 190, nom, pol(mou(P, 8, 8), 'ombra') + g(h, pol(P, 'f0') + (nu || !dins ? '' : dins(P, h))) + (nu ? '' : mides(P, ts, 15, 8)));
        };
    }

    // ══ Quadrat i rectangle ══════════════════════════════════════════════════
    // a la mateixa escala: 21 píxels per centímetre
    E.GRAN.quadratMides = figura('Un quadrat: quatre angles rectes i quatre costats de 4 centímetres', rect(65, 52, 84, 84), ['4 cm', '4 cm', '4 cm', '4 cm'], function (P) { return rectes(P, 13); });
    E.GRAN.rectangle = figura('Un rectangle: quatre angles rectes, dos costats de 6 centímetres i dos de 4 centímetres', rect(44, 52, 126, 84), ['6 cm', '4 cm', '6 cm', '4 cm'], function (P) { return rectes(P, 13); });
    E.GRAN.trapeziRectangle = function (h) {
        var P = [[42, 40], [118, 40], [178, 146], [42, 146]];
        return svg('gran', 220, 190, 'Un trapezi rectangle: només dos dels seus quatre angles són rectes', pol(mou(P, 8, 8), 'ombra') + g(h, pol(P, 'f0') + recte(P[0], P[1], P[3], 15) + recte(P[3], P[0], P[2], 15)));
    };
    E.MINI.rectangle = pol(rect(5, 18, 62, 36), 'f0');

    /** Un rectangle de 4 cm d'altura i v cm de base, amb les dues diagonals i l'angle agut que formen. */
    E.REPTE.estira = function (v, hA, hB) {
        var k = 30,
            c = [180, 106],
            a = (v * k) / 2,
            b = 2 * k,
            P = rect(c[0] - a, c[1] - b, 2 * a, 2 * b),
            ang = Math.atan2(b, a) / RAD, // el que fa la diagonal amb la base
            r = pol(P, 'f0') + lin(P[0], P[2], 'diagonal forta') + lin(P[1], P[3], 'diagonal forta'),
            R = 20;
        if (v === 4) r += recte(c, P[1], P[2], 15);
        else {
            // l'angle agut: a la dreta si és més llarg que alt; a dalt si és més alt que llarg
            var de = v > 4 ? -ang : -(180 - ang),
                fins = v > 4 ? ang : -ang;
            r += cam('M' + n(c[0] + R * Math.cos(de * RAD)) + ' ' + n(c[1] + R * Math.sin(de * RAD)) + ' A' + R + ' ' + R + ' 0 0 1 ' + n(c[0] + R * Math.cos(fins * RAD)) + ' ' + n(c[1] + R * Math.sin(fins * RAD)), 'marca-clara');
        }
        var t = v === 4 ? '90°' : Math.round(v > 4 ? 2 * ang : 180 - 2 * ang) + '°',
            h = v === 4 ? hA : hB;
        r = g(h, r + (v >= 4 ? txt(c[0] + (v === 4 ? 40 : 44), c[1] + 5, t, 15, sobre(h)) : txt(c[0], c[1] - 29, t, 15, sobre(h))));
        return svg('escena', 360, 208, 'Un rectangle de ' + v + ' per 4 centímetres amb les dues diagonals' + (v === 4 ? ', que són perpendiculars: és un quadrat' : ''), r + mides(P, ['', '4 cm', v + ' cm', ''], 17));
    };
    E.DADES.estira = function (v) {
        var a = Math.round((2 * Math.atan2(4, v)) / RAD); // l'angle que mira cap als costats de 4 cm
        return { a: Math.min(a, 180 - a), b: Math.max(a, 180 - a), c: v, valor: v + ' cm' };
    };

    /** Un rectangle amb les dues diagonals. Si es doblega per la meitat, l'una queda a sobre de l'altra. */
    E.DIBUIX.plegDiagonals = function (hA, hB) {
        var P = rect(24, 18, 132, 88),
            m = 90,
            Q = rect(228, 18, 66, 88); // la meitat dreta, amb l'altra a sobre
        return svg(
            'dib', 320, 132, 'Un rectangle amb les dues diagonals i el mateix rectangle doblegat per la meitat: les dues diagonals coincideixen',
            g(hB, pol(P, 'f1')) + lin(P[0], P[2], 'radi-fort') + lin(P[1], P[3], 'radi-fort clar') + lin([m, 6], [m, 118], 'eix') + fletxa(191, 62) +
                g(hB, pol(mou(Q, -4, 4), 'f0') + pol(Q, 'f1')) + lin([Q[0][0], 62], Q[1], 'radi-fort') + lin([Q[0][0], 62], Q[2], 'radi-fort') + lin([Q[0][0], 62], Q[1], 'radi-fort clar tall') + lin([Q[0][0], 62], Q[2], 'radi-fort clar tall')
        );
    };
    /** Una quadrícula de 2 × 2: cinc quadrats i nou rectangles. */
    E.DIBUIX.quadricula = function (hA, hB) {
        var r = '',
            c = 54,
            i;
        for (i = 0; i < 4; i++) r += pol(rect(106 + (i % 2) * c, 10 + (i >> 1) * c, c, c), 'f2 vora-forta');
        return svg('dib', 320, 128, 'Una quadrícula de dues files i dues columnes', g(hA, r));
    };
    /** Dos marcs amb els mateixos costats (68 cm i 51 cm). Si les diagonals fan 85 cm totes dues, és un rectangle; si fan 97 cm i 71 cm, no. */
    E.DIBUIX.marc = function (hA, hB) {
        var k = 1.45,
            a = 68 * k,
            b = 51 * k,
            f = Math.acos((97 * 97 - 71 * 71) / (4 * 68 * 51)) / RAD, // l'angle del marc inclinat
            P = rect(24, 14, a, b),
            Q = paralelogram(180, 14 + b, a, b, f);
        return svg(
            'dib', 320, 128, 'Dos marcs amb els mateixos costats. En un, les dues diagonals fan 85 centímetres i els angles són rectes; en l’altre, fan 97 i 71 centímetres i cap angle no és recte',
            g(hB, pol(P, 'traç')) + lin(P[0], P[2], 'eix') + lin(P[1], P[3], 'eix') + g('h-gris', pol(Q, 'traç')) + lin(Q[0], Q[2], 'eix') + lin(Q[1], Q[3], 'eix') +
                txt(24 + a / 2, 118, '85 cm i 85 cm', 15) + txt(centre(Q)[0], 118, '97 cm i 71 cm', 15)
        );
    };
    /** Tres rectangles de la mateixa altura: només el del mig té els quatre costats iguals. */
    E.DIBUIX.tresRectangles = function (hA, hB) {
        return svg(
            'dib', 320, 116, 'Tres rectangles, tots amb els quatre angles rectes: el del mig també té els quatre costats iguals i és un quadrat',
            [[22, 22, 40, 72, hB], [98, 22, 72, 72, hA], [206, 22, 96, 72, hB]].map(function (q) {
                var P = rect(q[0], q[1], q[2], q[3]);
                return g(q[4], pol(P, 'f0') + rectes(P, 10));
            }).join('')
        );
    };
    E.DIBUIX.dinsRectangles = function (hA, hB) {
        function gira(x, y, a, b, f) {
            return '<g transform="rotate(' + f + ' ' + x + ' ' + y + ')">' + pol(rect(x - a / 2, y - b / 2, a, b), 'f0') + '</g>';
        }
        return E.dins(hA, hB, 'Dins del grup dels rectangles hi ha el grup dels quadrats', 'rectangles', 'quadrats', gira(46, 74, 54, 26, 0) + gira(48, 130, 58, 20, -14) + gira(124, 118, 28, 68, 8) + gira(122, 54, 44, 18, 0), gira(202, 106, 34, 34, 0) + gira(248, 90, 26, 26, 45) + gira(272, 130, 24, 24, 18));
    };
    /** D'un full rectangular a un quadrat: es doblega una cantonada, es retalla el que sobra i s'obre. */
    E.DIBUIX.plegFull = function (hA, hB) {
        var a = 70,
            b = 99, // com un full DIN A4: 21 × 29,7
            y = 12;
        return svg(
            'dib', 320, 126, 'Un full rectangular, el mateix full amb una cantonada doblegada i el quadrat que queda quan es retalla el que sobra',
            // el full, amb el plec marcat
            g(hB, pol(rect(16, y, a, b), 'f1')) + lin([16 + a, y], [16, y + a], 'eix') + fletxa(108, 62) +
                // la cantonada de dalt a l'esquerra, a sobre del costat llarg de la dreta
                g(hB, pol([[128 + a, y], [128 + a, y + b], [128, y + b], [128, y + a]], 'f1') + pol([[128 + a, y], [128 + a, y + a], [128, y + a]], 'f0')) + lin([124, y + a], [128 + a + 6, y + a], 'prolonga') + fletxa(218, 62) +
                g(hA, pol(rect(238, y + 8, a, a), 'f1')) + lin([238 + a, y + 8], [238, y + 8 + a], 'eix')
        );
    };

    // ══ Triangle equilàter i isòsceles ═══════════════════════════════════════
    /** Triangle isòsceles amb la base b, els costats c i el punt mig de la base a (x, y). */
    function isosceles(x, y, b, c) {
        return [[x - b / 2, y], [x + b / 2, y], [x, y - Math.sqrt(c * c - (b * b) / 4)]];
    }
    // a la mateixa escala: 30 píxels per centímetre
    E.GRAN.equilater = figura('Un triangle equilàter: tres costats de 4 centímetres i tres angles de 60°', isosceles(108, 148, 120, 120), ['4 cm', '4 cm', '4 cm'], function (P, h) { return P.map(function (p, i) { return angle(P, i, 13, 14, sobre(h)); }).join(''); });
    E.GRAN.isosceles = figura('Un triangle isòsceles: dos costats de 5 centímetres i un de 3 centímetres', isosceles(108, 157, 90, 150), ['3 cm', '5 cm', '5 cm'], function (P) { return angle(P, 0, 17, 0) + angle(P, 1, 17, 0); });
    E.GRAN.escale = function (h) {
        var P = [[24, 146], [196, 146], [78, 46]];
        return svg('gran', 220, 190, 'Un triangle escalè: tres costats diferents', pol(mou(P, 8, 8), 'ombra') + g(h, pol(P, 'f0')));
    };
    E.MINI.equilater = pol(isosceles(36, 62, 62, 62), 'f0');
    E.MINI.isosceles = pol(isosceles(36, 66, 40, 63), 'f0');

    /** Marca un angle amb tinta fosca, per a les figures de to clar. */
    function arc(P, i, r, cl) {
        return angle(P, i, r, 0).replace('marca-clara', 'marca-tinta' + (cl ? ' ' + cl : ''));
    }
    /** Dues barres de 5 cm unides per dalt; v: l'angle que formen. */
    E.REPTE.obertura = function (v, hA, hB) {
        var k = 25,
            f = (v / 2) * RAD,
            x = 180,
            y = 44,
            P = [[x - 5 * k * Math.sin(f), y + 5 * k * Math.cos(f)], [x + 5 * k * Math.sin(f), y + 5 * k * Math.cos(f)], [x, y]],
            r = pol(P, 'f2') + lin(P[0], P[1], 'barra' + (v === 60 ? ' gran' : ' discontinua')) + lin(P[0], P[2], 'barra gran') + lin(P[1], P[2], 'barra gran');
        // els arcs, només si hi caben
        if (v >= 40) r += arc(P, 2, 22);
        if (v >= 40 && v <= 120) r += arc(P, 0, 22) + arc(P, 1, 22);
        return svg('escena', 360, 200, 'Dues barres de 5 centímetres que formen un angle de ' + v + '°, i el tercer costat del triangle', g(v === 60 ? hA : hB, r + cer(x, y, 6, 'cargol')) + txt(x, y - 15, v + '°', 17) + mides(P, [E.DADES.obertura(v).c.replace('uns ', ''), '5 cm', '5 cm'], 17));
    };
    E.DADES.obertura = function (v) {
        var c = Math.round(100 * Math.sin((v / 2) * RAD)) / 10;
        return { a: v, b: (180 - v) / 2, c: (v === 60 ? '' : 'uns ') + coma(c) + ' cm', valor: v + '°' };
    };

    /** Un triangle isòsceles que es doblega per la meitat: els dos costats iguals coincideixen i els dos angles de la base, també. */
    E.DIBUIX.plegIsosceles = function (hA, hB) {
        var P = isosceles(80, 112, 92, 104),
            x = 226,
            Q = [[x, 112], [x + 46, 112], [x, P[2][1]]];
        return svg(
            'dib', 320, 126, 'Un triangle isòsceles i el mateix triangle doblegat per la meitat: els dos angles de la base coincideixen',
            g(hB, pol(P, 'f1')) + arc(P, 0, 20) + arc(P, 1, 20) + lin([80, 4], [80, 122], 'eix') + fletxa(176, 70) + g(hB, pol(mou(Q, -5, 4), 'f0') + pol(Q, 'f1')) + arc(Q, 1, 20)
        );
    };
    /** Nou bastonets: 4, 4 i 1; 3, 3 i 3; i 2, 2 i 5, que no es poden tancar. */
    E.DIBUIX.bastonets = function (hA, hB) {
        /** m bastonets seguits, de p cap a q. */
        function fila(p, q, m) {
            for (var i = 0, r = ''; i < m; i++) {
                var a = [p[0] + ((q[0] - p[0]) * (i + 0.09)) / m, p[1] + ((q[1] - p[1]) * (i + 0.09)) / m],
                    b = [p[0] + ((q[0] - p[0]) * (i + 0.91)) / m, p[1] + ((q[1] - p[1]) * (i + 0.91)) / m];
                r += lin(a, b, 'basto') + cer(b[0], b[1], 3.6, 'f3');
            }
            return r;
        }
        function triangle(P, m) {
            return P.map(function (p, i) { return fila(p, P[(i + 1) % 3], m[i]); }).join('');
        }
        var s = 23.5,
            y = 104,
            u = [2 * s * Math.cos(32 * RAD), 2 * s * Math.sin(32 * RAD)];
        return svg(
            'dib', 320, 136, 'Dos triangles fets amb nou bastonets, un amb costats de 4, 4 i 1 i un altre amb costats de 3, 3 i 3. Amb 2, 2 i 5 bastonets, el triangle no es tanca',
            g(hB, triangle(isosceles(36, y, s, 4 * s), [1, 4, 4])) + txt(36, 130, '4, 4 i 1', 15) + g(hA, triangle(isosceles(128, y, 3 * s, 3 * s), [3, 3, 3])) + txt(128, 130, '3, 3 i 3', 15) +
                g('h-gris', fila([194, y], [194 + 5 * s, y], 5) + fila([194, y], [194 + u[0], y - u[1]], 2) + fila([194 + 5 * s, y], [194 + 5 * s - u[0], y - u[1]], 2)) + txt(252, 130, '2, 2 i 5', 15)
        );
    };
    /** Un quadrat doblegat per una diagonal: surt un triangle isòsceles amb un angle recte. */
    E.DIBUIX.migQuadrat = function (hA, hB) {
        var P = rect(28, 11, 104, 104),
            Q = [[196, 115], [300, 115], [300, 11]];
        return svg(
            'dib', 320, 126, 'Un quadrat i el triangle que surt quan es doblega per una diagonal: té angles de 90°, 45° i 45°',
            g('h-blau', pol(P, 'f1')) + lin(P[1], P[3], 'eix') + fletxa(166, 63) + g(hB, pol(Q, 'f0') + angle(Q, 0, 19, 14, sobre(hB)) + recte(Q[1], Q[0], Q[2], 14) + angle(Q, 2, 19, 14, sobre(hB)) + txt(272, 92, '90°', 14, sobre(hB)))
        );
    };
    E.DIBUIX.dinsTriangles = function (hA, hB) {
        function t(x, y, b, c, f) {
            var P = isosceles(0, 0, b, c),
                m = centre(P)[1];
            return '<g transform="translate(' + x + ' ' + y + ') rotate(' + f + ')">' + pol(mou(P, 0, -m), 'f0') + '</g>';
        }
        return E.dins(hA, hB, 'Dins del grup dels triangles isòsceles hi ha el grup dels triangles equilàters', 'isòsceles', 'equilàters', t(44, 84, 26, 62, 0) + t(48, 142, 62, 37, 0) + t(116, 126, 32, 66, 28) + t(122, 60, 56, 34, 200), t(204, 112, 38, 38, 0) + t(252, 98, 28, 28, 40) + t(272, 134, 24, 24, 0));
    };
    /** Un triangle isòsceles amb un angle de 60°: tant si és el de dalt com si és un dels iguals, els altres dos també fan 60°. */
    E.DIBUIX.seixanta = function (hA, hB) {
        function un(x, i, peu) {
            var P = isosceles(x, 100, 104, 104),
                c = centre(P);
            return g(hA, pol(P, 'f1')) + P.map(function (p, k) {
                var u = unitari(p, c),
                    d = k === 2 ? 34 : 38;
                return arc(P, k, 18, k === i ? 'plena' : '') + txt(p[0] + u[0] * d, p[1] + u[1] * d + 5, '60°', 15, 'txt-fosc');
            }).join('') + txt(x, 126, peu, 15);
        }
        return svg('dib', 320, 134, 'Dos triangles isòsceles que tenen un angle de 60°, un a dalt i l’altre a la base. En tots dos, els altres dos angles també fan 60°', un(84, 2, 'a dalt') + un(236, 0, 'a la base'));
    };
    /** Un segment i dos arcs de compàs amb la mateixa obertura, un des de cada extrem. */
    E.DIBUIX.dosArcs = function (hA, hB) {
        function un(x, b, c, h, peu) {
            var y = 104,
                P = isosceles(x, y, b, c),
                a = Math.atan2(y - P[2][1], b / 2);
            /** El tros d'arc amb centre a p i radi c que passa pel vèrtex de dalt; f: en quina direcció el veu. */
            function compas(p, f) {
                return cam('M' + n(p[0] + c * Math.cos(f - 0.3)) + ' ' + n(p[1] + c * Math.sin(f - 0.3)) + ' A' + n(c) + ' ' + n(c) + ' 0 0 1 ' + n(p[0] + c * Math.cos(f + 0.3)) + ' ' + n(p[1] + c * Math.sin(f + 0.3)), 'marca-text buida prima');
            }
            return g(h, pol(P, 'f1')) + lin(P[0], P[1], 'base-tri') + compas(P[0], -a) + compas(P[1], a - Math.PI) + P.map(function (p) { return cer(p[0], p[1], 4, 'guia-punt'); }).join('') + txt(x, 130, peu, 15);
        }
        return svg('dib', 320, 138, 'Dos triangles fets amb el compàs. Si l’obertura fa el mateix que el segment, surt un triangle equilàter; si no, surt un triangle isòsceles amb un costat diferent', un(84, 84, 84, hA, 'equilàter') + un(236, 66, 92, hB, 'isòsceles'));
    };
});
