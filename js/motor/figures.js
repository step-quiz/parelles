/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/motor/figures.js
 * ROL: Tots els dibuixos del web, fets per codi (SVG):
 *      - gran(nom, h, nu)       les figures grans de «Mira» (amb etiquetes) i les que surten
 *                               a escena a «Endevina» i «Explica» (nu: sense etiquetes)
 *      - cartell(nom, hA, hB)   el dibuix de cada targeta de la llista
 *      - mini(nom, h)           icona de 72 × 72 (qui pot parlar, qui parla)
 *      - repte(nom, valor, hA, hB)  l'escena que es mou amb el control
 *      - dades(nom, valor)      els nombres del repte per a aquell valor: els que surten als
 *                               textos ({a}, {P}…) i el que es llegeix al costat del control
 *      - dibuix(nom, hA, hB)    els de les solapes, les endevinalles i «Com es relacionen»
 *      - telo(), llum()         el teló d'«Endevina», en dues meitats que s'obren, i la llum
 *                               de quan l'alumne l'endevina
 * ARQUITECTURA: Funcions pures: reben valors i tornen text SVG. Cap atribut style
 *      (la CSP no els deixaria): el color ve de classes (f0 mig, f1 clar, f3 fosc…)
 *      que fan servir les variables del to que toca (classe h-blau, h-lila…; css/tokens.css).
 *      Script clàssic; amb Node, s'exporta (tests).
 *      Aquí hi ha les peces de dibuix i els dibuixos de les tres primeres parelles. Els de les
 *      altres són a figures-plana.js, figures-espai.js, figures-mesura.js, figures-poligons.js i
 *      figures-segments.js, que s'hi afegeixen amb Figures.afegeix(funció) i reben les mateixes peces.
 * DEPENDÈNCIES: cap
 * ============================================================================
 */
(function (arrel, fabrica) {
    'use strict';
    var api = fabrica();
    if (typeof module === 'object' && module.exports) {
        module.exports = api;
        ['plana', 'espai', 'mesura', 'poligons', 'segments'].forEach(function (b) {
            api.afegeix(require('./figures-' + b + '.js'));
        });
    } else arrel.Figures = api;
})(typeof self !== 'undefined' ? self : this, function () {
    'use strict';
    var RAD = Math.PI / 180;

    // ── Peces de dibuix ──────────────────────────────────────────────────────
    function n(x) {
        return Math.round(x * 100) / 100;
    }
    function punts(ps) {
        return ps
            .map(function (p) {
                return n(p[0]) + ',' + n(p[1]);
            })
            .join(' ');
    }
    function pol(ps, cl) {
        return '<polygon class="' + cl + '" points="' + punts(ps) + '"/>';
    }
    function lin(a, b, cl) {
        return '<line class="' + cl + '" x1="' + n(a[0]) + '" y1="' + n(a[1]) + '" x2="' + n(b[0]) + '" y2="' + n(b[1]) + '"/>';
    }
    function cam(d, cl) {
        return '<path class="' + cl + '" d="' + d + '"/>';
    }
    function cer(x, y, r, cl) {
        return '<circle class="' + cl + '" cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '"/>';
    }
    function ell(x, y, rx, ry, cl) {
        return '<ellipse class="' + cl + '" cx="' + n(x) + '" cy="' + n(y) + '" rx="' + n(rx) + '" ry="' + n(ry) + '"/>';
    }
    function txt(x, y, t, mida, cl, anc) {
        return (
            '<text class="' + (cl || 'txt') + '" x="' + n(x) + '" y="' + n(y) + '" font-size="' + mida + '" text-anchor="' + (anc || 'middle') + '">' + t + '</text>'
        );
    }
    function g(cl, s) {
        return '<g class="' + cl + '">' + s + '</g>';
    }
    function svg(cl, w, h, etiqueta, s) {
        return (
            '<svg class="' + cl + '" viewBox="0 0 ' + w + ' ' + h + '" ' +
            (etiqueta ? 'role="img" aria-label="' + etiqueta + '"' : 'aria-hidden="true" focusable="false"') + '>' + s + '</svg>'
        );
    }
    function mou(ps, dx, dy) {
        return ps.map(function (p) {
            return [p[0] + dx, p[1] + dy];
        });
    }
    /** Etiqueta amb una línia de punts fins al punt de la figura (com al Vocabulari). */
    function etiqueta(px, py, lx, ly, t, anc) {
        return lin([px, py], [lx, ly], 'guia') + cer(px, py, 2.6, 'guia-punt') + txt(lx + (anc === 'start' ? 5 : anc === 'end' ? -5 : 0), ly + (anc === 'middle' ? (ly > py ? 15 : -6) : 5), t, 15, 'txt', anc);
    }

    // ── Rombes (el quadrat n'és un): costat s, angle a, girat f graus ─────────
    function rombe(cx, cy, s, a, f) {
        var u = [Math.cos(f * RAD), -Math.sin(f * RAD)],
            v = [Math.cos((f + a) * RAD), -Math.sin((f + a) * RAD)];
        return [[0, 0], [1, 0], [1, 1], [0, 1]].map(function (k) {
            return [
                cx + s * ((k[0] - 0.5) * u[0] + (k[1] - 0.5) * v[0]),
                cy + s * ((k[0] - 0.5) * u[1] + (k[1] - 0.5) * v[1]),
            ];
        });
    }
    /** Marques dels angles d'un rombe (a l'interior) i, si es vol, la mida. */
    function angles(P, a, cl, o) {
        var s = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]),
            cx = (P[0][0] + P[2][0]) / 2,
            cy = (P[0][1] + P[2][1]) / 2,
            r = '';
        P.forEach(function (p, i) {
            var q = P[(i + 1) % 4],
                w = P[(i + 3) % 4],
                d = [(q[0] - p[0]) / s, (q[1] - p[1]) / s],
                e = [(w[0] - p[0]) / s, (w[1] - p[1]) / s],
                m = i % 2 === 0 ? a : 180 - a,
                R = o.r * (m < 60 ? 1.35 : m > 90 ? 0.72 : 1);
            if (a === 90) {
                r += '<polyline class="' + cl + '" points="' + punts([[p[0] + d[0] * R, p[1] + d[1] * R], [p[0] + (d[0] + e[0]) * R, p[1] + (d[1] + e[1]) * R], [p[0] + e[0] * R, p[1] + e[1] * R]]) + '"/>';
            } else {
                var gir = d[0] * e[1] - d[1] * e[0] < 0 ? 0 : 1;
                r += cam('M' + n(p[0] + d[0] * R) + ' ' + n(p[1] + d[1] * R) + ' A' + n(R) + ' ' + n(R) + ' 0 0 ' + gir + ' ' + n(p[0] + e[0] * R) + ' ' + n(p[1] + e[1] * R), cl);
            }
            if (o.mida) {
                var b = [cx - p[0], cy - p[1]],
                    l = Math.hypot(b[0], b[1]) || 1,
                    L = R + o.mida * (m < 60 ? 1.25 : m === 90 ? 1.35 : m > 90 ? 0.95 : 1.05);
                r += txt(p[0] + (b[0] / l) * L, p[1] + (b[1] / l) * L + o.mida * 0.36, m + '°', o.mida, o.clt);
            }
        });
        return r;
    }

    // ── Cossos rodons, amb la llum des de dalt a l'esquerra ──────────────────
    function con(cx, y0, y1, R, ry) {
        var k = 0.34, // l'ombra pròpia comença una mica a la dreta de l'eix
            xs = cx + R * k,
            ys = y1 + ry * Math.sqrt(1 - k * k),
            xl = cx - R * 0.72,
            yl = y1 + ry * Math.sqrt(1 - 0.72 * 0.72);
        return (
            cam('M' + n(cx - R) + ' ' + n(y1) + ' L' + cx + ' ' + n(y0) + ' L' + n(cx + R) + ' ' + n(y1) + ' A' + R + ' ' + ry + ' 0 0 1 ' + n(cx - R) + ' ' + n(y1) + 'Z', 'f0') +
            cam('M' + cx + ' ' + n(y0) + ' L' + n(cx + R) + ' ' + n(y1) + ' A' + R + ' ' + ry + ' 0 0 1 ' + n(xs) + ' ' + n(ys) + 'Z', 'f3') +
            cam('M' + cx + ' ' + n(y0) + ' L' + n(xl) + ' ' + n(yl) + ' A' + R + ' ' + ry + ' 0 0 0 ' + n(cx - R * 0.44) + ' ' + n(y1 + ry * Math.sqrt(1 - 0.44 * 0.44)) + 'Z', 'f1')
        );
    }
    function cilindre(cx, y0, y1, R, ry) {
        var xs = cx + R * 0.34,
            ys = ry * Math.sqrt(1 - 0.34 * 0.34),
            a = cx - R * 0.72,
            b = cx - R * 0.44,
            ya = ry * Math.sqrt(1 - 0.72 * 0.72),
            yb = ry * Math.sqrt(1 - 0.44 * 0.44);
        return (
            cam('M' + n(cx - R) + ' ' + n(y0) + ' L' + n(cx - R) + ' ' + n(y1) + ' A' + R + ' ' + ry + ' 0 0 0 ' + n(cx + R) + ' ' + n(y1) + ' L' + n(cx + R) + ' ' + n(y0) + 'Z', 'f0') +
            cam('M' + n(xs) + ' ' + n(y0) + ' L' + n(xs) + ' ' + n(y1 + ys) + ' A' + R + ' ' + ry + ' 0 0 0 ' + n(cx + R) + ' ' + n(y1) + ' L' + n(cx + R) + ' ' + n(y0) + 'Z', 'f3') +
            cam('M' + n(a) + ' ' + n(y0) + ' L' + n(a) + ' ' + n(y1 + ya) + ' A' + R + ' ' + ry + ' 0 0 0 ' + n(b) + ' ' + n(y1 + yb) + ' L' + n(b) + ' ' + n(y0) + 'Z', 'f1') +
            ell(cx, y0, R, ry, 'f2')
        );
    }

    // ── Cossos de cares planes ───────────────────────────────────────────────
    // Punts [x, y, z]: x cap a la dreta, y cap a qui mira, z cap amunt.
    function resta(a, b) {
        return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
    }
    function escalar(a, b) {
        return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    }
    function centre(ps) {
        return [0, 1, 2].map(function (i) {
            return ps.reduce(function (s, p) { return s + p[i]; }, 0) / ps.length;
        });
    }
    function normal(c) {
        var u = resta(c[1], c[0]),
            v = resta(c[2], c[0]),
            q = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]],
            l = Math.hypot(q[0], q[1], q[2]) || 1;
        return [q[0] / l, q[1] / l, q[2] / l];
    }
    /** Càmera sense perspectiva, una mica des de dalt. o: x, y (on cau l'origen), e (elevació, en graus), gir (graus), k (escala). */
    function camera(o) {
        var s = Math.sin(o.e * RAD),
            c = Math.cos(o.e * RAD),
            a = Math.cos((o.gir || 0) * RAD),
            b = Math.sin((o.gir || 0) * RAD),
            k = o.k || 1;
        function gira(p) {
            return [p[0] * a - p[1] * b, p[0] * b + p[1] * a, p[2]];
        }
        return {
            gira: gira,
            vista: [0, c, s],
            punt: function (p) {
                var q = gira(p);
                return [o.x + k * q[0], o.y + k * (q[1] * s - q[2] * c)];
            },
            /** Com més gran, més a prop de qui mira. */
            prop: function (p) {
                return escalar(gira(p), [0, c, s]);
            },
        };
    }
    /** El to d'una cara segons cap on mira: la de dalt, f2; la de l'esquerra, f1; la del davant, f0; la de la dreta, f3. */
    function to3(q) {
        return q[2] > 0.8 ? 'f2' : q[0] < -0.3 ? 'f1' : q[0] > 0.3 ? 'f3' : 'f0';
    }
    /** Un cos convex: només les cares que es veuen. classe(i, normal), si cal, en tria el to. */
    function convex(c, cares, classe) {
        var m = centre([].concat.apply([], cares));
        return cares
            .map(function (f, i) {
                var q = normal(f);
                if (escalar(q, resta(centre(f), m)) < 0) q = [-q[0], -q[1], -q[2]];
                q = c.gira(q);
                return escalar(q, c.vista) > 1e-6 ? pol(f.map(c.punt), classe ? classe(i, q) : to3(q)) : '';
            })
            .join('');
    }
    /** Polígon regular de n costats, a l'altura z. */
    function base3(n, R, z, f) {
        for (var k = 0, r = []; k < n; k++) r.push([R * Math.cos((f + (k * 360) / n) * RAD), R * Math.sin((f + (k * 360) / n) * RAD), z]);
        return r;
    }
    /** Prisma (t = 1), piràmide (t = 0) o tronc de piràmide: les n cares laterals i, després, les bases. */
    function cares3(n, R, H, t, f) {
        var a = base3(n, R, 0, f),
            b = base3(n, R * t, H, f),
            r = a.map(function (p, i) {
                var j = (i + 1) % n;
                return t ? [p, a[j], b[j], b[i]] : [p, a[j], [0, 0, H]];
            });
        r.push(a);
        if (t) r.push(b);
        return r;
    }
    /** Caixa de a × b × c amb un vèrtex a p. */
    function caixa3(p, a, b, c) {
        function v(i, j, k) {
            return [p[0] + i * a, p[1] + j * b, p[2] + k * c];
        }
        return [
            [v(0, 1, 0), v(1, 1, 0), v(1, 1, 1), v(0, 1, 1)], [v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1)], [v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1)],
            [v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1)], [v(0, 0, 0), v(0, 1, 0), v(0, 1, 1), v(0, 0, 1)], [v(0, 0, 0), v(1, 0, 0), v(1, 1, 0), v(0, 1, 0)],
        ];
    }

    // ── Un camp vist de biaix: gespa i tanca ─────────────────────────────────
    function iso(o) {
        return function (i, j, z) {
            return [o.x + (i - j) * o.u, o.y + ((i + j) * o.u) / 2 - (z || 0)];
        };
    }
    function gespa(o, h) {
        var p = iso(o),
            s = '',
            i,
            j,
            t = o.gruix;
        // la terra de sota
        s += pol([p(0, o.b), p(o.a, o.b), p(o.a, o.b, -t), p(0, o.b, -t)], 'terra1') + pol([p(o.a, 0), p(o.a, o.b), p(o.a, o.b, -t), p(o.a, 0, -t)], 'terra2');
        for (i = 0; i < o.a; i++) for (j = 0; j < o.b; j++) s += pol([p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)], (i + j) % 2 ? 'f0' : 'f1');
        return g(h, s);
    }
    /** Les dues barres de la tanca entre dos punts. */
    function tram(q, w, H, cl) {
        return [0.42, 0.86]
            .map(function (z) {
                return lin([q[0], q[1] - H * z], [w[0], w[1] - H * z], cl || 'barra-tanca');
            })
            .join('');
    }
    function tanca(o, h, part) {
        var p = iso(o),
            H = o.pal,
            r = '',
            k;
        function pal(i, j) {
            var q = p(i, j);
            return lin([q[0], q[1] + 1], [q[0], q[1] - H], 'pal-tanca');
        }
        if (part !== 'davant') {
            r += tram(p(0, 0), p(o.a, 0), H) + tram(p(0, 0), p(0, o.b), H);
            for (k = 0; k <= o.a; k++) r += pal(k, 0);
            for (k = 1; k <= o.b; k++) r += pal(0, k);
        }
        if (part !== 'darrere') {
            r += tram(p(0, o.b), p(o.a, o.b), H) + tram(p(o.a, 0), p(o.a, o.b), H);
            for (k = 1; k <= o.a; k++) r += pal(k, o.b);
            for (k = 1; k < o.b; k++) r += pal(o.a, k);
        }
        return g(h, r);
    }

    // ══ Les figures grans de «Mira» ══════════════════════════════════════════
    var GRAN = {
        quadrat: function (h, nu) {
            var P = rombe(110, 96, 112, 90, 0);
            return svg('gran', 220, 190, 'Un quadrat: quatre costats iguals i quatre angles de 90°', pol(mou(P, 9, 9), 'ombra') + g(h, pol(P, 'f0') + (nu ? '' : angles(P, 90, 'marca-clara', { r: 17, mida: 15, clt: 'txt-clar' }))));
        },
        rombe: function (h, nu) {
            var P = rombe(110, 96, 112, 60, -30);
            return svg('gran', 220, 190, 'Un rombe: quatre costats iguals, amb angles de 60° i de 120°', pol(mou(P, 9, 9), 'ombra') + g(h, pol(P, 'f0') + (nu ? '' : angles(P, 60, 'marca-clara', { r: 22, mida: 15, clt: 'txt-clar' }))));
        },
        con: function (h, nu) {
            return svg(
                'gran', 220, 200, 'Un con: una base circular i un vèrtex',
                ell(116, 164, 76, 22, 'ombra') + g(h, con(104, 26, 158, 68, 19)) +
                    (nu ? '' : etiqueta(104, 27, 140, 22, 'vèrtex', 'start') + etiqueta(70, 171, 56, 190, 'base', 'end'))
            );
        },
        cilindre: function (h, nu) {
            return svg(
                'gran', 220, 200, 'Un cilindre: dues bases circulars iguals i cap vèrtex',
                ell(116, 164, 76, 22, 'ombra') + g(h, cilindre(104, 38, 158, 68, 19)) +
                    (nu ? '' : etiqueta(136, 36, 172, 14, 'base', 'start') + etiqueta(70, 171, 56, 190, 'base', 'end'))
            );
        },
        area: function (h, nu) {
            var o = { x: 96, y: 34, u: 24, a: 4, b: 3, gruix: 14 },
                p = iso(o),
                m = p(3.5, 0.5);
            return svg(
                'gran', 220, 170, 'Un camp de gespa de 4 per 3 metres: 12 quadrats d’un metre de costat',
                gespa(o, h) + (nu ? '' : g(h, pol([p(3, 0), p(4, 0), p(4, 1), p(3, 1)], 'f1 viu')) + etiqueta(m[0], m[1], 186, 40, '1 m²', 'middle'))
            );
        },
        perimetre: function (h, nu) {
            var o = { x: 96, y: 44, u: 24, a: 4, b: 3, pal: 21 },
                p = iso(o),
                m = p(3.5, 3, 13);
            return svg(
                'gran', 220, 170, 'La tanca del mateix camp: 14 metres de volta',
                pol([p(0, 0), p(4, 0), p(4, 3), p(0, 3)], 'sola') + tanca(o, h) + (nu ? '' : g(h, tram(p(3, 3), p(4, 3), o.pal, 'barra-tanca viva')) + etiqueta(m[0], m[1], 196, 150, '1 m', 'middle'))
            );
        },
        // Qui parla a «Endevina» quan no és cap dels dos
        triangle: function (h) {
            var P = [[110, 28], [180, 28 + 70 * Math.sqrt(3)], [40, 28 + 70 * Math.sqrt(3)]];
            return svg('gran', 220, 190, 'Un triangle equilàter', pol(mou(P, 9, 9), 'ombra') + g(h, pol(P, 'f0')));
        },
        cub: function (h) {
            var d = 34;
            return svg('gran', 220, 190, 'Un cub', pol([[58, 162], [150, 162], [196, 128], [196, 138], [156, 172], [64, 172]], 'ombra') + g(h, caixa(50, 66, 96, 96, d, d)));
        },
        ampolla: function (h) {
            function cos(y, cl) {
                return cam('M76 ' + y + ' L76 160 A34 9 0 0 0 144 160 L144 ' + y + 'Z', cl);
            }
            return svg(
                'gran', 220, 190, 'Una ampolla d’un litre mig plena',
                ell(120, 164, 42, 11, 'ombra') +
                    g(h, cam('M98 26 L98 52 C98 66 76 66 76 86 L76 160 A34 9 0 0 0 144 160 L144 86 C144 66 122 66 122 52 L122 26Z', 'fp') + cos(104, 'f0') + cam('M122 104 L122 168 A34 9 0 0 0 144 160 L144 104Z', 'f3') + ell(110, 104, 34, 9, 'f1') + '<rect class="f3" x="94" y="16" width="32" height="13" rx="4"/>') +
                    txt(110, 142, '1 L', 22, 'txt-clar')
            );
        },
    };

    // ══ Icones ═══════════════════════════════════════════════════════════════
    function caixa(x, y, w, h, dx, dy) {
        return (
            pol([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], 'f0') +
            pol([[x, y], [x + dx, y - dy], [x + w + dx, y - dy], [x + w, y]], 'f1') +
            pol([[x + w, y], [x + w + dx, y - dy], [x + w + dx, y + h - dy], [x + w, y + h]], 'f3')
        );
    }
    var TRI = [[7, 61], [65, 61], [47, 13]],
        CASA = [[11, 61], [11, 32], [36, 11], [61, 32], [61, 61]],
        IRR = [[63, 27], [53, 62], [27, 65], [8, 46], [17, 13], [45, 8]];
    function hexagon(cx, cy, r) {
        return [0, 60, 120, 180, 240, 300].map(function (k) {
            return [cx + r * Math.cos(k * RAD), cy + r * Math.sin(k * RAD)];
        });
    }
    var MINI = {
        circumferencia: cer(36, 36, 25, 'traç'),
        cercle: cer(36, 36, 29, 'f0'),
        ellipse: ell(36, 36, 30, 17, 'traç'),
        quadrat: pol([[11, 11], [61, 11], [61, 61], [11, 61]], 'f0'),
        rombe: pol(rombe(36, 36, 40, 60, -30), 'f0'),
        hexagon: pol(hexagon(36, 36, 31), 'f0'),
        hexagonIrregular: pol(IRR, 'f0'),
        con: con(36, 5, 56, 25, 8),
        cilindre: cilindre(36, 15, 57, 24, 8),
        aresta: g('feble', caixa(8, 25, 40, 40, 16, 15)) + lin([48, 25], [48, 65], 'fort'),
        costat: g('feble', pol([[11, 11], [61, 11], [61, 61], [11, 61]], 'f0')) + lin([61, 11], [61, 61], 'fort'),
        prisma: pol([[4, 61], [21, 27], [47, 12], [66, 46], [40, 61]], 'f0') + pol([[21, 27], [47, 12], [66, 46], [40, 61]], 'f3') + pol([[4, 61], [21, 27], [40, 61]], 'f1'),
        piramide: pol([[6, 50], [36, 6], [41, 65]], 'f0') + pol([[36, 6], [66, 47], [41, 65]], 'f3'),
        cub: caixa(8, 25, 40, 40, 16, 15),
        ortoedre: caixa(4, 36, 50, 25, 14, 13),
        area: pol(CASA, 'f0'),
        perimetre: pol(CASA, 'traç'),
        longitud: cer(36, 36, 26, 'traç') + txt(36, 41, '2πr', 15),
        areaCercle: cer(36, 36, 30, 'f0') + txt(36, 41, 'πr²', 15, 'txt-clar'),
        altura: g('feble', pol(TRI, 'f0')) + lin([47, 15], [47, 58], 'fort') + '<polyline class="traç-fi" points="33,61 33,50 42,50"/>',
        costatInclinat: g('feble', pol(TRI, 'f0')) + lin([46, 15], [9, 59], 'fort'),
        // un rectangle de 4 × 3 quadrats i un ortoedre de 4 × 3 × 2 cubs
        quadrets: [0, 1, 2, 3].map(function (i) {
            return [0, 1, 2]
                .map(function (j) {
                    var x = 6 + i * 14,
                        y = 14 + j * 14;
                    return pol([[x, y], [x + 14, y], [x + 14, y + 14], [x, y + 14]], (i + j) % 2 ? 'f1' : 'f0');
                })
                .join('');
        }).join(''),
        cubets:
            caixa(8, 33, 44, 22, 13.9, 11.9) +
            [[[19, 33], [19, 55]], [[19, 33], [32.9, 21.1]], [[30, 33], [30, 55]], [[30, 33], [43.9, 21.1]], [[41, 33], [41, 55]], [[41, 33], [54.9, 21.1]], [[8, 44], [52, 44]], [[52, 44], [65.9, 32.1]], [[12.6, 29], [56.6, 29]], [[56.6, 29], [56.6, 51]], [[17.2, 25.1], [61.2, 25.1]], [[61.2, 25.1], [61.2, 47.1]]]
                .map(function (q) {
                    return lin(q[0], q[1], 'junta');
                })
                .join(''),
        algu: cer(36, 36, 27, 'f0') + txt(36, 47, '?', 32, 'txt-clar'), // algú altre
    };
    function mini(nom, h) {
        return svg('mini ' + (h || ''), 72, 72, '', MINI[nom]);
    }

    // ══ Els cartells de la llista ════════════════════════════════════════════
    /** Una paret de rajoles, totes amb el mateix costat: la fila de dalt, quadrats; més avall, rombes cada cop més inclinats. */
    function paret(hA, hB) {
        var s = 34,
            y = -10,
            x = 0,
            r = '',
            f,
            i;
        [90, 90, 78, 66, 54, 42].forEach(function (a, k) {
            f = '';
            var c = s * Math.cos(a * RAD),
                h = s * Math.sin(a * RAD);
            for (i = -6; i < 9; i++) {
                if ((((i + k) % 2) + 2) % 2) continue;
                f += pol([[x + i * s, y], [x + (i + 1) * s, y], [x + (i + 1) * s - c, y + h], [x + i * s - c, y + h]], k % 2 ? 'f0' : a === 90 ? 'f0' : 'f3');
            }
            r += g(a === 90 ? hA : hB, f);
            x -= c;
            y += h;
        });
        return r;
    }
    var CARTELL = {
        paret: function (hA, hB) {
            return paret(hA, hB);
        },
        cossos: function (hA, hB) {
            return ell(146, 134, 50, 13, 'ombra') + g(hB, cilindre(138, 38, 128, 42, 12)) + ell(72, 146, 58, 14, 'ombra') + g(hA, con(62, 14, 140, 48, 13));
        },
        camp: function (hA, hB) {
            var o = { x: 92, y: 40, u: 25, a: 4, b: 3, gruix: 15, pal: 21 };
            return gespa(o, hA) + tanca(o, hB);
        },
    };
    function parell(a, b, hA, hB) {
        function un(nom, h, x, y, k) {
            return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><g class="taca" transform="translate(4 4)">' + MINI[nom] + '</g><g class="' + h + '">' + MINI[nom] + '</g></g>';
        }
        return un(b, hB, 96, 44, 1.36) + un(a, hA, 6, 4, 1.36);
    }
    function cartell(c) {
        return svg('cartell-dibuix', 200, 150, '', CARTELL[c.dibuix] ? CARTELL[c.dibuix](c.hA, c.hB) : parell(c.a, c.b, c.hA, c.hB));
    }

    // ══ Els reptes ═══════════════════════════════════════════════════════════
    var CAMPS = [[12, 1], [6, 2], [4, 3], [3, 4], [2, 6]]; // 12 m² de gespa
    var REPTE = {
        /** Paret de rajoles: v és l'angle. El costat no canvia mai. */
        paret: function (v, hA, hB) {
            var s = 86,
                W = 360,
                H = 224,
                h = v === 90 ? hA : hB,
                a = v * RAD,
                u = [s, 0],
                w = [s * Math.cos(a), -s * Math.sin(a)],
                r = '',
                i,
                j,
                P;
            for (j = -3; j <= 3; j++)
                for (i = -7; i <= 7; i++) {
                    if ((((i + j) % 2) + 2) % 2 || (!i && !j)) continue;
                    var c = [W / 2 + i * u[0] + j * w[0], H / 2 + j * w[1]];
                    if (c[0] < -s * 1.2 || c[0] > W + s * 1.2 || c[1] < -s || c[1] > H + s) continue;
                    r += pol(rombe(c[0], c[1], s, v, 0), 'f1 apagat');
                }
            P = rombe(W / 2, H / 2, s, v, 0);
            r += pol(P, 'f0 centre') + lin(P[0], P[2], 'diagonal') + lin(P[1], P[3], 'diagonal') + angles(P, v, 'marca-clara', { r: 13, mida: 0 });
            P.forEach(function (p) {
                r += cer(p[0], p[1], 5, 'cargol');
            });
            // les mides, a fora: a l'interior hi ha les diagonals
            var dalt = P[3],
                baix = P[0];
            r += txt(baix[0] - 9, baix[1] + 18, v + '°', 17, 'txt', 'end') + txt(dalt[0] - 9, dalt[1] - 9, 180 - v + '°', 17, 'txt', 'end');
            return svg('escena', W, H, v === 90 ? 'Paret de quadrats' : 'Paret de rombes amb angles de ' + v + '° i ' + (180 - v) + '°', g(h, r));
        },
        /** Dues banderes que giren: v són els graus de volta. */
        banderes: function (v, hA, hB) {
            var y0 = 34,
                y1 = 172,
                R = 70,
                ry = 19,
                r = '';
            [[96, hA, true], [264, hB, false]].forEach(function (b) {
                var cx = b[0],
                    esCon = b[2],
                    darrere = '',
                    davant = '',
                    k,
                    f,
                    p;
                function bandera(f, cl) {
                    var x = cx + R * Math.cos(f * RAD),
                        dy = ry * Math.sin(f * RAD);
                    return pol(esCon ? [[cx, y0], [cx, y1], [x, y1 + dy]] : [[cx, y0], [cx, y1], [x, y1 + dy], [x, y0 + dy]], cl);
                }
                r += ell(cx + 9, y1 + 5, R + 8, ry + 3, 'ombra');
                if (v >= 360) {
                    r += g(b[1], esCon ? con(cx, y0, y1, R, ry) : cilindre(cx, y0, y1, R, ry));
                    r += txt(cx, 216, esCon ? 'con' : 'cilindre', 18);
                    return;
                }
                // la base que ja ha escombrat la vora de sota
                if (v > 0) {
                    p = [cx + R * Math.cos(v * RAD), y1 + ry * Math.sin(v * RAD)];
                    darrere += cam('M' + cx + ' ' + y1 + ' L' + n(cx + R) + ' ' + y1 + ' A' + R + ' ' + ry + ' 0 ' + (v > 180 ? 1 : 0) + ' 1 ' + n(p[0]) + ' ' + n(p[1]) + 'Z', 'f1');
                }
                for (k = 0; k < v; k += 9) {
                    f = bandera(k, 'rastre');
                    if (Math.sin(k * RAD) < 0) darrere += f;
                    else davant += f;
                }
                var ara = bandera(v, 'f0 bandera'),
                    pal = lin([cx, y0 - 14], [cx, y1 + 6], 'pal');
                r += Math.sin(v * RAD) < 0 ? g(b[1], darrere + ara) + pal + g(b[1], davant) : g(b[1], darrere) + pal + g(b[1], davant + ara);
                r += txt(cx, 216, esCon ? 'triangle rectangle' : 'rectangle', 15);
            });
            return svg('escena', 360, 228, v >= 360 ? 'Un con i un cilindre' : 'Un triangle rectangle i un rectangle que han girat ' + v + '° al voltant d’un pal', r);
        },
        /**
         * El mateix tros de gespa (12 m²) amb formes diferents: v és l'índex de CAMPS.
         * Quan ja està fet, a sota surt «aquest altre camp», el de 12 m × 1 m, més clar.
         */
        camp: function (v, hA, hB, fet) {
            var c = 24, // píxels per metre, als camps
                k = 324 / 26, // i a les dues tires
                P = 2 * (CAMPS[v][0] + CAMPS[v][1]),
                r = '',
                i;
            /** Un camp amb les mides: q en metres, y la vora de dalt. */
            function un(q, y, cl) {
                var w = q[0] * c,
                    h = q[1] * c,
                    x = 172 - w / 2,
                    a = '',
                    t = '<rect class="tanca-pla" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/>',
                    i,
                    j;
                for (i = 0; i < q[0]; i++) for (j = 0; j < q[1]; j++) a += '<rect class="' + ((i + j) % 2 ? 'f0' : 'f1') + '" x="' + (x + i * c) + '" y="' + (y + j * c) + '" width="' + c + '" height="' + c + '"/>';
                for (i = 0; i <= q[0]; i++) t += cer(x + i * c, y, 3.4, 'f3') + cer(x + i * c, y + h, 3.4, 'f3');
                for (j = 1; j < q[1]; j++) t += cer(x, y + j * c, 3.4, 'f3') + cer(x + w, y + j * c, 3.4, 'f3');
                return '<g' + cl + '>' + g(hA, a) + g(hB, t) + '</g>' + txt(172, y - 8, q[0] + ' m', 15) + txt(x + w + 9, y + h / 2 + 5, q[1] + ' m', 15, 'txt', 'start');
            }
            /** Un tros de tanca en fila, de a fins a b metres. */
            function fila(a, b) {
                var e = lin([18 + a * k, 236], [18 + b * k, 236], 'tanca-pla');
                for (var i = a; i <= b; i++) e += lin([18 + i * k, 229], [18 + i * k, 243], 'pal-fila');
                return g(hB, e);
            }
            r += un(CAMPS[v], fet ? 20 : 92 - (CAMPS[v][1] * c) / 2, '');
            if (fet) r += un(CAMPS[0], 143, ' class="altre"') + '<g class="altre">' + fila(P, 26) + '</g>' + txt(342, 222, '26 m de tanca', 15, 'txt', 'end');
            // la gespa i la tanca, posades en fila per comparar
            var f = '';
            for (i = 0; i < 12; i++) f += '<rect class="' + (i % 2 ? 'f0' : 'f1') + '" x="' + n(18 + i * k) + '" y="184" width="' + n(k) + '" height="' + n(k) + '"/>';
            r += g(hA, f) + txt(18 + 12 * k + 10, 196, '12 m² de gespa', 15, 'txt', 'start') + fila(0, P) + txt(18, 222, P + ' m de tanca', 15, 'txt', 'start');
            return svg('escena', 360, 252, 'Camp de ' + CAMPS[v][0] + ' per ' + CAMPS[v][1] + ' metres' + (fet ? ' i, a sota, un altre camp de 12 per 1 metres' : ''), r);
        },
    };

    /** Els nombres de cada repte. valor: el que es llegeix al costat del control. */
    var DADES = {
        paret: function (v) {
            return { a: v, b: 180 - v, valor: v + '°' };
        },
        banderes: function (v) {
            return { a: v, valor: v + '°' };
        },
        camp: function (v) {
            return { P: 2 * (CAMPS[v][0] + CAMPS[v][1]), valor: CAMPS[v][0] + ' m × ' + CAMPS[v][1] + ' m' };
        },
    };

    // ══ Solapes i relacions ══════════════════════════════════════════════════
    function costats(cx, cy, r, k) {
        return [0, 1, 2].map(function (i) {
            return [cx + r * Math.sin((i * 2 * Math.PI) / 3), cy - r * Math.cos((i * 2 * Math.PI) / 3) + k];
        });
    }
    /** Un grup dins d'un altre: «Tot quadrat és un rombe». fora i dintre són els dibuixos de cada grup. */
    function dins(hA, hB, aria, nomFora, nomDins, fora, dintre) {
        return svg(
            'rel', 320, 176, aria,
            g(hB, '<rect class="fp" x="4" y="4" width="312" height="168" rx="30"/>' + fora) +
                g(hA, '<rect class="blanc" x="166" y="36" width="138" height="122" rx="24"/>' + dintre) +
                txt(24, 34, nomFora, 17, 'txt', 'start') + txt(nomDins.length > 11 ? 176 : 184, 64, nomDins, nomDins.length > 11 ? 14.5 : 17, 'txt', 'start')
        );
    }
    var DIBUIX = {
        /** El mateix quadrat, girat tres vegades: els angles, sempre rectes. */
        girat: function (hA) {
            return svg(
                'dib', 320, 104, 'El mateix quadrat en tres posicions, sempre amb els quatre angles rectes',
                g(hA, [[56, 0], [160, 22], [264, 45]].map(function (q) {
                    var P = rombe(q[0], 52, 62, 90, q[1]);
                    return pol(P, 'f0') + angles(P, 90, 'marca-clara', { r: 11, mida: 0 });
                }).join(''))
            );
        },
        /** Rombes de 60° i 120° en tres posicions: sembla una pila de cubs. */
        cubs: function (hA, hB) {
            var s = 32,
                c = s * Math.cos(30 * RAD),
                r = '',
                i,
                j,
                x,
                y;
            for (j = -1; j < 5; j++)
                for (i = -1; i < 7; i++) {
                    x = i * 2 * c + (j % 2 ? c : 0);
                    y = j * 1.5 * s + 6;
                    r += pol([[x, y], [x + c, y + s / 2], [x, y + s], [x - c, y + s / 2]], 'f1') + pol([[x - c, y + s / 2], [x, y + s], [x, y + 2 * s], [x - c, y + 1.5 * s]], 'f0') + pol([[x + c, y + s / 2], [x, y + s], [x, y + 2 * s], [x + c, y + 1.5 * s]], 'f3');
                }
            return svg('dib ple', 320, 150, 'Un dibuix fet de rombes de tres colors que sembla una pila de cubs', g(hB, r));
        },
        /** El triangle és pla; el con, no. */
        perfil: function (hA) {
            return svg(
                'dib', 320, 118, 'Un triangle pla i un con vist de costat',
                g(hA, pol([[84, 12], [40, 100], [128, 100]], 'f1')) + ell(242, 102, 50, 12, 'ombra') + g(hA, con(236, 12, 97, 44, 12))
            );
        },
        /** L'aigua d'un cilindre ple omple tres cons de la mateixa base i altura. */
        tresCons: function (hA, hB) {
            var r = g(hB, cam('M36 26 L36 100 A24 6 0 0 0 84 100 L84 26Z', 'got')),
                k;
            for (k = 2; k >= 0; k--) {
                var y = 100 - (2 - k) * 24.67,
                    d = y - 24.67;
                r += g(hA, cam('M36 ' + n(y) + ' A24 6 0 0 0 84 ' + n(y) + ' L84 ' + n(d) + ' A24 6 0 0 1 36 ' + n(d) + 'Z', k % 2 ? 'f1' : 'f0') + (k === 0 ? ell(60, d, 24, 6, 'f1') : ''));
            }
            r += g(hB, cam('M36 26 L36 100 A24 6 0 0 0 84 100 L84 26', 'traç-fi') + ell(60, 26, 24, 6, 'traç-fi'));
            r += txt(117, 72, '=', 24);
            for (k = 0; k < 3; k++) r += '<g transform="translate(' + (162 + k * 62) + ' 0)">' + g(hA, cam('M-24 26 L0 100 L24 26Z', 'f0') + cam('M8 26 L0 100 L24 26Z', 'f3') + ell(0, 26, 24, 6, 'f1')) + '</g>' + (k < 2 ? txt(193 + k * 62, 72, '+', 24) : '');
            return svg('dib', 320, 118, 'Un cilindre ple d’aigua i els tres cons que omple, amb la mateixa base i la mateixa altura', r);
        },
        /** La mateixa corda, 12 m: triangle, quadrat i cercle. */
        corda: function (hA, hB) {
            var e = 21, // píxels per metre
                T = costats(58, 58, (4 * e) / Math.sqrt(3), 8),
                q = 3 * e,
                R = (12 / (2 * Math.PI)) * e;
            return svg(
                'dib', 320, 122, 'Tres formes fetes amb la mateixa corda de 12 metres: triangle, 6,9 m²; quadrat, 9 m²; cercle, 11,5 m²',
                g(hA, pol(T, 'f1') + '<rect class="f1" x="' + (160 - q / 2) + '" y="' + (58 - q / 2) + '" width="' + q + '" height="' + q + '"/>' + cer(262, 58, R, 'f0')) +
                    g(hB, pol(T, 'corda') + '<rect class="corda" x="' + (160 - q / 2) + '" y="' + (58 - q / 2) + '" width="' + q + '" height="' + q + '"/>' + cer(262, 58, R, 'corda')) +
                    txt(58, 72, '6,9 m²', 14, 'txt-fosc') + txt(160, 63, '9 m²', 14, 'txt-fosc') + txt(262, 63, '11,5 m²', 15, 'txt-fosc')
            );
        },
        /** Un tronc de con: ni con ni cilindre. */
        tronc: function (hA, hB) {
            return svg('dib', 320, 118, 'Un con tallat: la punta i el tronc que queda', ell(118, 104, 60, 12, 'ombra') + g(hA, cam('M88 54 L64 98 A48 12 0 0 0 160 98 L136 54Z', 'f0') + cam('M120 58 L128 109 A48 12 0 0 0 160 98 L136 54Z', 'f3') + ell(112, 54, 24, 6, 'f1')) + ell(236, 58, 30, 8, 'ombra') + g(hA, con(230, 12, 54, 24, 6)));
        },
        /** Tres rombes amb el mateix costat: només el del mig és un quadrat. */
        tresRombes: function (hA, hB) {
            function q(x, a, f, h) {
                return g(h, pol(rombe(x, 58, 58, a, f), 'f0'));
            }
            return svg('dib', 320, 116, 'Tres rombes amb el mateix costat: el del mig té els angles rectes i és un quadrat', q(62, 48, -24, hB) + q(168, 90, 0, hA) + q(262, 68, 56, hB));
        },
        /** Un camp de 12 × 1 i un de 4 × 4, a la mateixa escala. */
        dosCamps: function (hA, hB) {
            var c = 15;
            function camp(x, y, a, b) {
                var r = '',
                    i,
                    j;
                for (i = 0; i < a; i++) for (j = 0; j < b; j++) r += '<rect class="' + ((i + j) % 2 ? 'f0' : 'f1') + '" x="' + (x + i * c) + '" y="' + (y + j * c) + '" width="' + c + '" height="' + c + '"/>';
                return g(hA, r) + g(hB, '<rect class="tanca-pla" x="' + x + '" y="' + y + '" width="' + a * c + '" height="' + b * c + '"/>') + txt(x + (a * c) / 2, y + b * c + 24, a * b + ' m²', 16) + txt(x + (a * c) / 2, y + b * c + 44, 2 * (a + b) + ' m de tanca', 16);
            }
            return svg('dib', 320, 132, 'Un camp de 12 per 1 metres, amb 12 metres quadrats i 26 metres de tanca, i un de 4 per 4, amb 16 metres quadrats i 16 metres de tanca', camp(10, 48, 12, 1) + camp(228, 18, 4, 4));
        },
        /** El quadrat de 4 × 4: 16 i 16. */
        setze: function (hA, hB) {
            var r = '',
                i,
                j,
                c = 23;
            for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) r += '<rect class="' + ((i + j) % 2 ? 'f0' : 'f1') + '" x="' + (24 + i * c) + '" y="' + (12 + j * c) + '" width="' + c + '" height="' + c + '"/>';
            return svg('dib', 320, 116, 'Un quadrat de 4 metres de costat', g(hA, r) + g(hB, '<rect class="tanca-pla" x="24" y="12" width="' + 4 * c + '" height="' + 4 * c + '"/>') + txt(140, 50, '16 m² de gespa', 17, 'txt', 'start') + txt(140, 80, '16 m de tanca', 17, 'txt', 'start'));
        },
        // Com es relacionen
        dins: function (hA, hB) {
            function q(x, y, s, a, f, cl) {
                return pol(rombe(x, y, s, a, f), cl);
            }
            return dins(
                hA, hB, 'Dins del grup dels rombes hi ha el grup dels quadrats', 'rombes', 'quadrats',
                q(52, 68, 38, 60, -30, 'f0') + q(46, 128, 34, 35, 10, 'f0') + q(110, 124, 36, 72, 0, 'f0') + q(118, 66, 30, 48, 66, 'f0'),
                q(200, 100, 32, 90, 0, 'f0') + q(248, 88, 24, 90, 45, 'f0') + q(270, 130, 22, 90, 20, 'f0')
            );
        },
        separats: function (hA, hB) {
            return svg(
                'rel', 320, 176, 'El grup dels cons i el grup dels cilindres, separats',
                g(hA, '<rect class="fp" x="4" y="4" width="150" height="168" rx="30"/>' + con(48, 56, 140, 28, 8) + con(110, 108, 146, 32, 9)) +
                    g(hB, '<rect class="fp" x="166" y="4" width="150" height="168" rx="30"/>' + cilindre(206, 62, 144, 18, 6) + cilindre(268, 116, 146, 32, 9)) +
                    txt(24, 34, 'cons', 17, 'txt', 'start') + txt(186, 34, 'cilindres', 17, 'txt', 'start')
            );
        },
        mateixa: function (hA, hB) {
            var P = [[28, 156], [28, 70], [96, 24], [178, 58], [210, 156]];
            return svg(
                'rel', 320, 176, 'Una mateixa figura: a dins, l’àrea; a la vora, el perímetre',
                g(hA, pol(P, 'f1')) + g(hB, pol(P, 'traç gruixut')) + txt(112, 112, 'àrea', 20, 'txt-fosc') + etiqueta(200, 124, 240, 100, 'perímetre', 'start')
            );
        },
    };

    // ══ El teló d'«Endevina» ═════════════════════════════════════════════════
    /** Dues meitats de cinc plecs (s'obren amb la classe .obert de l'escenari) i la bambolina de dalt. */
    function telo() {
        var baix = 172,
            a = 36;
        function plec(x) {
            // cada plec és mig cilindre: llum a l'esquerra, ombra a la dreta
            function tros(t0, t1, cl) {
                var ps = [[x + t0 * a, 0], [x + t1 * a, 0]],
                    k,
                    t;
                for (k = 8; k >= 0; k--) {
                    t = t0 + ((t1 - t0) * k) / 8;
                    ps.push([x + t * a, baix + 9 * Math.sqrt(1 - (2 * t - 1) * (2 * t - 1))]);
                }
                return pol(ps, cl);
            }
            return tros(0, 1, 'f0') + tros(0.16, 0.3, 'f1') + tros(0.68, 1, 'f3');
        }
        function meitat(cl, x0) {
            return g('meitat ' + cl, [0, 1, 2, 3, 4].map(function (i) { return plec(x0 + i * a); }).join(''));
        }
        var ones = 'M0 0 H360 V20';
        for (var i = 5; i >= 0; i--) ones += ' A30 13 0 0 1 ' + i * 60 + ' 20';
        return '<svg class="telo" viewBox="0 0 360 190" preserveAspectRatio="none" aria-hidden="true" focusable="false">' + meitat('esquerra', 0) + meitat('dreta', 180) + cam(ones + 'Z', 'f3') + '</svg>';
    }

    /** Raigs de llum des del mig de l'escenari. */
    function llum() {
        var d = '',
            n = 14;
        for (var i = 0; i < n; i++) {
            var a = ((i - 0.25) * 2 * Math.PI) / n,
                b = ((i + 0.25) * 2 * Math.PI) / n;
            d += 'M180 112 L' + (180 + 260 * Math.cos(a)).toFixed(1) + ' ' + (112 + 260 * Math.sin(a)).toFixed(1) + ' L' + (180 + 260 * Math.cos(b)).toFixed(1) + ' ' + (112 + 260 * Math.sin(b)).toFixed(1) + 'Z ';
        }
        return '<svg class="llum" viewBox="0 0 360 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><path d="' + d + '"/></svg>';
    }
    /** Les peces que reben els fitxers figures-*.js. */
    var EINES = {
        RAD: RAD, n: n, punts: punts, pol: pol, lin: lin, cam: cam, cer: cer, ell: ell, txt: txt, g: g, svg: svg, mou: mou, etiqueta: etiqueta,
        rombe: rombe, angles: angles, con: con, cilindre: cilindre, caixa: caixa, hexagon: hexagon,
        camera: camera, convex: convex, cares3: cares3, base3: base3, caixa3: caixa3, normal: normal, centre: centre, to3: to3, escalar: escalar, dins: dins,
        GRAN: GRAN, MINI: MINI, REPTE: REPTE, DADES: DADES, DIBUIX: DIBUIX,
    };
    function noms() {
        return { gran: Object.keys(GRAN), mini: Object.keys(MINI), cartell: Object.keys(CARTELL), repte: Object.keys(REPTE), dibuix: Object.keys(DIBUIX) };
    }
    var api = {
        telo: telo,
        llum: llum,
        gran: function (nom, h, nu) {
            return GRAN[nom](h, !!nu);
        },
        mini: mini,
        cartell: cartell,
        repte: function (nom, v, hA, hB, fet) {
            return REPTE[nom](v, hA, hB, fet);
        },
        dades: function (nom, v) {
            return DADES[nom](v);
        },
        dibuix: function (nom, hA, hB) {
            return DIBUIX[nom](hA, hB);
        },
        /** Hi afegeix els dibuixos d'un altre fitxer (figures-plana.js…). */
        afegeix: function (f) {
            f(EINES);
            api.noms = noms();
        },
        CAMPS: CAMPS,
        noms: noms(),
    };
    return api;
});
