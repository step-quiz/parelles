/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/motor/figures-rodons.js
 * ROL: Els dibuixos de dues parelles que comparen cares planes i superfícies corbes: piràmide
 *      i con, poliedre i cos de revolució.
 * ARQUITECTURA: Una funció que rep les peces de js/motor/figures.js (E) i hi afegeix les
 *      seves figures grans (GRAN), les icones (MINI), els reptes (REPTE i DADES) i els dibuixos
 *      (DIBUIX). Els cossos es calculen en tres dimensions i es projecten: les mides són de debò.
 *      Funcions pures, sense atributs style. Script clàssic; amb Node, s'exporta (tests).
 * DEPENDÈNCIES: js/motor/figures.js, js/motor/figures-espai.js i js/motor/figures-rectes.js (es carreguen abans).
 * ============================================================================
 */
(function (arrel, f) {
    'use strict';
    if (typeof module === 'object' && module.exports) module.exports = f;
    else arrel.Figures.afegeix(f);
})(typeof self !== 'undefined' ? self : this, function (E) {
    'use strict';
    var n = E.n, pol = E.pol, lin = E.lin, cam = E.cam, cer = E.cer, ell = E.ell, txt = E.txt, g = E.g, svg = E.svg, etiqueta = E.etiqueta, RAD = E.RAD, al = E.al, fletxa = E.fletxa;

    // ── Peces comunes ────────────────────────────────────────────────────────
    /** Mostres [radi, altura] d'un perfil, de z0 a z1, amb la funció r(z). */
    function mostres(z0, z1, r, m) {
        for (var i = 0, s = []; i <= (m || 40); i++) {
            var z = z0 + ((z1 - z0) * i) / (m || 40);
            s.push([Math.max(0, r(z)), z]);
        }
        return s;
    }
    /**
     * Un cos de revolució dret, vist e graus des de dalt. perfil: mostres [radi, altura], en píxels. (x, y): el centre de la base.
     * La silueta és la unió de tots els cercles que fa el perfil en girar, vistos com a el·lipses: a cada fila, el més ample.
     */
    E.rodo = function (x, y, perfil, e) {
        var s = Math.sin(e * RAD),
            c = Math.cos(e * RAD),
            dalt = Infinity,
            baix = -Infinity,
            files = [],
            Y,
            m;
        perfil.forEach(function (p) {
            dalt = Math.min(dalt, -p[1] * c - p[0] * s);
            baix = Math.max(baix, -p[1] * c + p[0] * s);
        });
        m = Math.ceil((baix - dalt) / 1.2);
        for (var i = 0; i <= m; i++) {
            Y = dalt + ((baix - dalt) * i) / m;
            files.push([
                perfil.reduce(function (w, p) {
                    var u = p[0] ? (Y + p[1] * c) / (p[0] * s) : 2;
                    return Math.abs(u) <= 1 ? Math.max(w, p[0] * Math.sqrt(1 - u * u)) : w;
                }, 0),
                Y,
            ]);
        }
        function franja(a, b, cl) {
            return pol(
                files.map(function (q) { return [x + a * q[0], y + q[1]]; }).concat(files.slice().reverse().map(function (q) { return [x + b * q[0], y + q[1]]; })),
                cl
            );
        }
        return franja(-1, 1, 'f0') + franja(0.34, 1, 'f3') + franja(-0.72, -0.44, 'f1');
    };
    /** Una esfera, amb la mateixa llum que els altres cossos rodons. */
    function bola(x, y, R) {
        return (
            cer(x, y, R, 'f0') + cam('M' + n(x) + ' ' + n(y - R) + ' A' + n(0.34 * R) + ' ' + n(R) + ' 0 0 1 ' + n(x) + ' ' + n(y + R) + ' A' + n(R) + ' ' + n(R) + ' 0 0 0 ' + n(x) + ' ' + n(y - R) + 'Z', 'f3') +
            cam('M' + n(x) + ' ' + n(y - R) + ' A' + n(0.72 * R) + ' ' + n(R) + ' 0 0 0 ' + n(x) + ' ' + n(y + R) + ' A' + n(0.44 * R) + ' ' + n(R) + ' 0 0 1 ' + n(x) + ' ' + n(y - R) + 'Z', 'f1')
        );
    }
    E.bola = bola;
    /** Con dret de radi R i altura H, vist e graus des de dalt, amb la base centrada a (x, y). */
    function con(x, y, R, H, e) {
        return E.con(x, y - H * Math.cos(e * RAD), y, R, n(R * Math.sin(e * RAD)));
    }
    /** El to d'una cara, segons com li toca la llum (de dalt a l'esquerra). */
    function llum(i, q) {
        var d = -0.48 * q[0] + 0.42 * q[1] + 0.77 * q[2];
        return (d > 0.86 ? 'f2' : d > 0.5 ? 'f1' : d > 0 ? 'f0' : 'f3') + ' junt';
    }

    // ══ Piràmide i con ═══════════════════════════════════════════════════════
    // Les figures grans i les icones són les de «Prisma i piràmide» i «Con i cilindre».
    E.GRAN.semiesfera = function (h) {
        var R = 74;
        return svg('gran', 220, 190, 'Una semiesfera: la meitat d’una esfera, amb la base a sota', ell(116, 146, 84, 24, 'ombra') + g(h, E.rodo(104, 140, mostres(0, R, function (z) { return Math.sqrt(R * R - z * z); }, 90), 16)));
    };

    var COSTATS = [3, 4, 5, 6, 8, 12, 24];
    E.COSTATS = COSTATS;
    /** Una piràmide amb cada vegada més costats a la base, a dins del con que té els mateixos vèrtexs. v: índex de COSTATS. */
    E.REPTE.costatsBase = function (v, hA, hB) {
        var m = COSTATS[v],
            R = 86,
            H = 142,
            e = 20,
            c = E.camera({ x: 180, y: 172, e: e, gir: 0, k: 1 }),
            // on toquen la base les dues generatrius que es veuen de costat
            t = (R / H) * Math.tan(e * RAD),
            X = R * Math.sqrt(1 - t * t),
            Y = 172 - R * Math.sin(e * RAD) * t,
            V = c.punt([0, 0, H]);
        return svg(
            'escena', 360, 224, 'Una piràmide amb una base de ' + m + ' costats, a dins d’un con',
            ell(192, 178, 98, 32, 'ombra') + g(hA, E.convex(c, E.cares3(m, R, H, 0, m === 3 ? 76 : m === 4 ? 62 : 90 - 180 / m), function (i, q) { return E.to3(q) + ' junt'; })) +
                g(hB, cam('M' + n(V[0]) + ' ' + n(V[1]) + ' L' + n(180 - X) + ' ' + n(Y) + ' A' + R + ' ' + n(R * Math.sin(e * RAD)) + ' 0 1 0 ' + n(180 + X) + ' ' + n(Y) + 'Z', 'limit discontinu'))
        );
    };
    E.DADES.costatsBase = function (v) {
        return { a: COSTATS[v], valor: COSTATS[v] + ' costats' };
    };

    // Una piràmide de base quadrada i un con amb la mateixa àrea de la base (100 cm²) i la mateixa altura (12 cm)
    var ALT = 12, COSTAT = 10, RADI = 10 / Math.sqrt(Math.PI);
    /** Tots dos, tallats a mitja altura en paral·lel a la base, amb la punta una mica separada. k: píxels per centímetre. */
    function tallats(xA, xB, y, k, hA, hB, puja) {
        var e = 22,
            c = Math.cos(e * RAD),
            s = Math.sin(e * RAD),
            D = COSTAT / Math.SQRT2,
            z = (ALT / 2) * c * k,
            f = 64;
        function part(yy, d, t) {
            return E.convex(E.camera({ x: xA, y: yy, e: e, gir: 0, k: k }), E.cares3(4, d, ALT / 2, t, f));
        }
        return (
            ell(xA + 5, y + 4, D * k * 1.05, D * k * 0.42, 'ombra') + g(hA, part(y, D, 0.5) + part(y - z - puja, D / 2, 0)) +
            ell(xB + 6, y + 4, RADI * k * 1.08, RADI * k * s * 1.2, 'ombra') +
            g(hB, E.rodo(xB, y, mostres(0, (ALT / 2) * k, function (q) { return RADI * k * (1 - q / (ALT * k)); }, 60), e) + ell(xB, y - z, (RADI / 2) * k, (RADI / 2) * k * s, 'f2') + con(xB, y - z - puja, (RADI / 2) * k, (ALT / 2) * k, e))
        );
    }
    E.DIBUIX.tallsIguals = function (hA, hB) {
        return svg(
            'dib', 320, 168, 'Una piràmide de base quadrada i un con amb la mateixa àrea de la base, 100 centímetres quadrats, i la mateixa altura, tallats a mitja altura. Tots dos talls fan 25 centímetres quadrats',
            tallats(78, 242, 122, 7.6, hA, hB, 15) + txt(160, 86, '25 cm²', 16) + lin([130, 81], [98, 81], 'guia') + lin([190, 81], [226, 81], 'guia') + txt(78, 162, 'base: 100 cm²', 15) + txt(242, 162, 'base: 100 cm²', 15)
        );
    };
    E.DIBUIX.mitjaAltura = function (hA, hB) {
        return svg(
            'dib', 320, 168, 'Una piràmide i un con tallats a mitja altura: a la punta hi ha una vuitena part del volum',
            tallats(78, 242, 134, 7.6, hA, hB, 20) + txt(160, 38, 'una vuitena', 15) + txt(160, 56, 'part del volum', 15)
        );
    };
    /** De costat, el mateix triangle; des de sota, un quadrat i un cercle. */
    E.DIBUIX.siluetes = function (hA, hB) {
        function col(x, h, sota) {
            return g(h, pol([[x, 10], [x + 34, 76], [x - 34, 76]], 'f0') + sota);
        }
        return svg(
            'dib', 320, 176, 'Una piràmide de base quadrada i un con. De costat, es veu el mateix triangle; des de sota, un quadrat i un cercle',
            txt(6, 48, 'de costat', 15, 'txt', 'start') + txt(6, 138, 'des de sota', 15, 'txt', 'start') + col(146, hA, pol([[112, 98], [180, 98], [180, 166], [112, 166]], 'f1')) + col(258, hB, cer(258, 132, 34, 'f1'))
        );
    };
    /** La superfície lateral d'un con (radi, 3 cm; altura, 4 cm) i la d'una piràmide de base quadrada (costat, 6 cm; altura, 4 cm), aplanades. */
    E.DIBUIX.aplanats = function (hA, hB) {
        var k = 13.4,
            G = 5 * k, // la generatriu del con: 5 cm
            ang = 216, // 360° · 3 : 5
            a = [84, 74],
            L = Math.sqrt(34) * k, // l'aresta lateral de la piràmide
            b = [236, 76],
            f = (2 * Math.atan(3 / 5)) / RAD, // l'angle de cada cara, al vèrtex
            r = '',
            i;
        r += g(hB, E.sector(a, n(G), 90 - ang / 2, 90 + ang / 2, 'f0')) + cer(a[0], a[1], 4.5, 'guia-punt') + txt(84, 152, 'con', 15);
        for (i = 0; i < 4; i++) r += g(hA, pol([b, al(b, L * 0.86, 90 + (i - 2) * f), al(b, L * 0.86, 90 + (i - 1) * f)], (i % 2 ? 'f1' : 'f0') + ' junt'));
        return svg('dib', 320, 160, 'La superfície lateral d’un con, aplanada: un sector circular. Les quatre cares laterals d’una piràmide, aplanades: quatre triangles', r + cer(b[0], b[1], 4.5, 'guia-punt') + txt(236, 152, 'piràmide', 15));
    };
    /** Piràmides de base triangular, quadrada i pentagonal: tantes cares com vèrtexs. */
    E.DIBUIX.caresVertexs = function (hA, hB) {
        var r = '';
        [[3, 56, 78], [4, 160, 63], [5, 264, 54]].forEach(function (q) {
            r += g(hA, E.convex(E.camera({ x: q[1], y: 82, e: 22, gir: 0, k: 1 }), E.cares3(q[0], 40, 68, 0, q[2]), function (i, w) { return E.to3(w) + ' junt'; })) + txt(q[1], 120, q[0] + 1 + ' cares', 16) + txt(q[1], 140, q[0] + 1 + ' vèrtexs', 16);
        });
        return svg('dib', 320, 148, 'Tres piràmides: la de base triangular té 4 cares i 4 vèrtexs; la de base quadrada, 5 i 5; la de base pentagonal, 6 i 6', r);
    };
    E.DIBUIX.grupsPunta = function (hA, hB) {
        function pir(m, x, y, R, H, f) {
            return E.convex(E.camera({ x: x, y: y, e: 20, gir: 0, k: 1 }), E.cares3(m, R, H, 0, f));
        }
        return svg(
            'rel', 320, 176, 'El grup de les piràmides i el grup dels cons, separats',
            g(hA, '<rect class="fp" x="4" y="4" width="150" height="168" rx="30"/>' + pir(4, 48, 142, 32, 92, 62) + pir(6, 112, 148, 32, 62, 12)) +
                g(hB, '<rect class="fp" x="166" y="4" width="150" height="168" rx="30"/>' + E.con(210, 56, 140, 28, 8) + E.con(272, 108, 146, 32, 9)) +
                txt(24, 34, 'piràmides', 17, 'txt', 'start') + txt(186, 34, 'cons', 17, 'txt', 'start')
        );
    };

    // ══ Poliedre i cos de revolució ══════════════════════════════════════════
    /** Les vint cares d'un icosaedre, un dau de vint cares. El vèrtex és a 1,9 del centre, i l'aresta fa 2. */
    var ICOSAEDRE = (function () {
        var f = (1 + Math.sqrt(5)) / 2,
            V = [],
            C = [],
            i,
            j,
            k;
        function d(p, q) {
            return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 2.1;
        }
        [-1, 1].forEach(function (s) {
            [-1, 1].forEach(function (t) {
                V.push([0, s, t * f], [s, t * f, 0], [t * f, 0, s]);
            });
        });
        for (i = 0; i < 12; i++) for (j = i + 1; j < 12; j++) for (k = j + 1; k < 12; k++) if (d(V[i], V[j]) && d(V[j], V[k]) && d(V[i], V[k])) C.push([V[i], V[j], V[k]]);
        return C;
    })();
    E.ICOSAEDRE = ICOSAEDRE;
    function dau(x, y, k) {
        return E.convex(E.camera({ x: x, y: y, e: 22, gir: 16, k: k }), ICOSAEDRE, llum);
    }
    /** El perfil d'un peó d'escacs, de 124 d'altura: la figura plana que gira. */
    var PEO = [[0, 0]]
        .concat(mostres(0, 9, function () { return 42; }, 4), mostres(9, 16, function (z) { return 42 - 9 * Math.pow((z - 9) / 7, 2); }, 8), mostres(16, 72, function (z) { return 12 + 19 * Math.pow(1 - (z - 16) / 56, 2.1); }, 50), mostres(72, 79, function () { return 24; }, 6))
        .concat(mostres(79, 84, function () { return 13; }, 4), mostres(84, 124, function (z) { return Math.sqrt(Math.max(0, 22 * 22 - Math.pow(z - 102, 2))); }, 60));
    function peo(x, y, k) {
        return E.rodo(x, y, PEO.map(function (p) { return [p[0] * k, p[1] * k]; }), 14);
    }
    E.GRAN.poliedre = function (h, nu) {
        return svg('gran', 220, 190, 'Un poliedre: un dau de vint cares, totes planes', ell(114, 166, 62, 14, 'ombra') + g(h, dau(104, 92, 39)) + (nu ? '' : etiqueta(128, 70, 186, 34, 'cara', 'middle')));
    };
    E.GRAN.revolucio = function (h, nu) {
        var x = 82,
            y = 162,
            k = 1.12,
            c = Math.cos(14 * RAD);
        return svg(
            'gran', 220, 190, 'Un cos de revolució: un peó d’escacs, que surt de fer girar una figura plana al voltant d’un eix',
            ell(x + 10, 168, 58, 15, 'ombra') + g(h, peo(x, y, k) + (nu ? '' : pol(PEO.map(function (p) { return [x + p[0] * k, y - p[1] * k * c]; }).concat([[x, y - 124 * k * c]]), 'f2 vel'))) +
                (nu ? '' : lin([x, 8], [x, 182], 'eix') + txt(x - 8, 16, 'eix', 15, 'txt', 'end') + etiqueta(x + 15, 116, 170, 78, 'figura plana', 'middle'))
        );
    };
    E.GRAN.migCilindre = function (h) {
        var c = E.camera({ x: 112, y: 128, e: 24, gir: -32, k: 1 }),
            R = 52,
            L = 116;
        return svg('gran', 220, 190, 'Mig cilindre, com un túnel: té cares planes i una superfície corba', ell(118, 142, 96, 26, 'ombra') + g(h, volta(c, R, L)));
    };
    /** Mig cilindre de radi R i longitud L, ajagut a sobre de la cara plana, amb l'eix en la direcció y. */
    function volta(c, R, L) {
        function p(f, y) {
            return c.punt([R * Math.cos(f * RAD), y, R * Math.sin(f * RAD)]);
        }
        var f,
            trams = [],
            davant = [];
        for (f = 0; f <= 180; f += 5) davant.push(p(f, L / 2));
        // la superfície corba, a trams amb el mateix to
        for (f = 0; f < 180; f += 5) {
            var q = c.gira([Math.cos((f + 2.5) * RAD), 0, Math.sin((f + 2.5) * RAD)]);
            if (E.escalar(q, c.vista) <= 0) continue;
            var to = llum(0, q).split(' ')[0],
                u = trams[trams.length - 1];
            if (u && u.to === to) u.a = f + 5;
            else trams.push({ to: to, de: f, a: f + 5 });
        }
        return (
            trams
                .map(function (t) {
                    var a = [],
                        b = [];
                    for (f = t.de; f <= t.a; f += 5) {
                        a.push(p(f, L / 2));
                        b.unshift(p(f, -L / 2));
                    }
                    return pol(a.concat(b), t.to);
                })
                .join('') + pol(davant, 'f0')
        );
    }
    E.MINI.poliedre = dau(36, 36, 16.5);
    E.MINI.revolucio = peo(36, 62, 0.47);

    /**
     * Una rampa amb cinc cossos. v: la inclinació, en graus. El cub i la piràmide no es mouen; el cilindre i l'esfera baixen rectes (l'esfera, una
     * mica més de pressa: 5/7 contra 2/3 de g·sin v); el con gira al voltant del seu vèrtex fins que la base queda avall.
     */
    var MAXIM = 12;
    E.REPTE.rampa = function (v, hA, hB) {
        var a = v * RAD,
            W = 8.1,
            L = 5.4,
            c = E.camera({ x: 12, y: 96, e: 30, gir: -25, k: 35 }),
            D = [0, Math.cos(a), -Math.sin(a)],
            N = [0, Math.sin(a), Math.cos(a)],
            q = Math.sin(a) / Math.sin(MAXIM * RAD), // quant ha avançat, de 0 a 1
            cossos = [];
        /** El punt de la rampa que és a x de l'esquerra i a s de dalt, i a h d'altura per sobre. */
        function P(x, s, h) {
            return [x, D[1] * s + N[1] * (h || 0), L * Math.sin(a) + D[2] * s + N[2] * (h || 0)];
        }
        function taca(x, s, rx, rs) {
            for (var i = 0, l = []; i < 28; i++) l.push(c.punt(P(x + rx * Math.cos((i * Math.PI) / 14), s + rs * Math.sin((i * Math.PI) / 14))));
            return pol(l, 'ombra');
        }
        /** Tronc de con entre dos cercles (cilindre, si són iguals; con, si un té radi 0). u, w: dues direccions perpendiculars a l'eix. gir: fins on ha rodat. */
        function tub(p0, r0, p1, r1, u, w, gir) {
            var m = 60,
                A = [],
                B = [],
                eix = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]],
                l = Math.hypot(eix[0], eix[1], eix[2]),
                trams = [],
                i,
                s = '';
            function suma(p, r, f) {
                return [0, 1, 2].map(function (k) { return p[k] + r * (Math.cos(f) * u[k] + Math.sin(f) * w[k]); });
            }
            for (i = 0; i <= m; i++) {
                A.push(suma(p0, r0, (i * 2 * Math.PI) / m));
                B.push(suma(p1, r1, (i * 2 * Math.PI) / m));
            }
            for (i = 0; i < m; i++) {
                var f = ((i + 0.5) * 2 * Math.PI) / m,
                    pend = (r0 - r1) / l, // la inclinació de la superfície
                    nn = [0, 1, 2].map(function (k) { return Math.cos(f) * u[k] + Math.sin(f) * w[k] + (pend * eix[k]) / l; }),
                    h = Math.hypot(nn[0], nn[1], nn[2]),
                    z = c.gira(nn.map(function (k) { return k / h; }));
                if (E.escalar(z, c.vista) <= 0) continue;
                var to = llum(0, z).split(' ')[0],
                    t = trams[trams.length - 1];
                if (t && t.to === to && t.a === i) t.a = i + 1;
                else trams.push({ to: to, de: i, a: i + 1 });
            }
            trams.forEach(function (t) { s += pol(A.slice(t.de, t.a + 1).concat(B.slice(t.de, t.a + 1).reverse()).map(c.punt), t.to); });
            // la base que es veu, amb un radi marcat que gira
            [[A, p0, r0, -1], [B, p1, r1, 1]].forEach(function (b) {
                if (!b[2] || E.escalar(c.gira(eix.map(function (k) { return (b[3] * k) / l; })), c.vista) <= 0) return;
                s += pol(b[0].slice(0, m).map(c.punt), 'f2') + lin(c.punt(suma(b[1], b[2] * 0.8, gir)), c.punt(suma(b[1], b[2] * 0.8, gir + Math.PI)), 'radi-fort prim');
            });
            return s;
        }
        // la rampa
        var terra = [[0, 0, 0], [0, L * D[1], 0], P(0, 0)].map(c.punt),
            r = g('h-gris', pol([P(0, 0), P(W, 0), P(W, L), P(0, L)].map(c.punt), 'f2') + (v ? pol(terra, 'f0') : ''));
        for (var i = 1; i < 5; i++) r += g('h-gris', lin(c.punt(P(i * 1.62, 0)), c.punt(P(i * 1.62, L)), 'carril'));
        // els cossos: cada un al seu carril
        function cara(l) {
            return l.map(function (p) { return P(p[0], p[1], p[2]); });
        }
        var s0 = 0.95,
            lloc = [0.81, 2.43, 4.05, 5.67, 7.29],
            b = 0.52,
            K = [[-b, -b], [b, -b], [b, b], [-b, b]];
        cossos.push([lloc[0], s0, taca(lloc[0] + 0.12, s0 + 0.12, 0.72, 0.72) + g(hA, E.convex(c, [0, 1, 2, 3].map(function (i) { var p = K[i], w = K[(i + 1) % 4]; return cara([[lloc[0] + p[0], s0 + p[1], 0], [lloc[0] + w[0], s0 + w[1], 0], [lloc[0] + w[0], s0 + w[1], 2 * b], [lloc[0] + p[0], s0 + p[1], 2 * b]]); }).concat([cara(K.map(function (p) { return [lloc[0] + p[0], s0 + p[1], 0]; })), cara(K.map(function (p) { return [lloc[0] + p[0], s0 + p[1], 2 * b]; }))]), llum))]);
        cossos.push([lloc[1], s0, taca(lloc[1] + 0.12, s0 + 0.12, 0.72, 0.72) + g(hA, E.convex(c, [0, 1, 2, 3].map(function (i) { var p = K[i], w = K[(i + 1) % 4]; return cara([[lloc[1] + p[0], s0 + p[1], 0], [lloc[1] + w[0], s0 + w[1], 0], [lloc[1], s0, 1.35]]); }).concat([cara(K.map(function (p) { return [lloc[1] + p[0], s0 + p[1], 0]; }))]), llum))]);
        var rc = 0.44,
            sc = s0 + (3.95 * 14 * q) / 15,
            re = 0.52,
            se = s0 + 3.95 * q,
            ce = c.punt(P(lloc[4], se, re));
        cossos.push([lloc[2], sc, taca(lloc[2] + 0.08, sc + 0.06, 0.66, 0.42) + g(hB, tub(P(lloc[2] - 0.58, sc, rc), rc, P(lloc[2] + 0.58, sc, rc), rc, D, N, -(sc - s0) / rc))]);
        cossos.push([lloc[4], se, taca(lloc[4] + 0.08, se + 0.06, 0.5, 0.46) + g(hB, bola(ce[0], ce[1], re * 35))]);
        // el con, ajagut: el vèrtex no es mou, i la generatriu que toca la rampa gira de 0° (de través) a 90° (avall)
        var f = 90 * q * RAD,
            G = 1.32,
            rk = 0.44,
            si = rk / G,
            co = Math.sqrt(1 - si * si),
            vx = lloc[3] - 0.42,
            vs = s0 - 0.1,
            T = [0, 1, 2].map(function (k) { return Math.cos(f) * [1, 0, 0][k] + Math.sin(f) * D[k]; }), // on toca la rampa
            U = [0, 1, 2].map(function (k) { return -Math.sin(f) * [1, 0, 0][k] + Math.cos(f) * D[k]; }),
            X = [0, 1, 2].map(function (k) { return co * T[k] + si * N[k]; }), // l'eix del con
            Z = [0, 1, 2].map(function (k) { return -si * T[k] + co * N[k]; }),
            v0 = P(vx, vs),
            ctr = [0, 1, 2].map(function (k) { return v0[k] + G * co * X[k]; });
        cossos.push([vx, vs + 0.7 * Math.sin(f), taca(vx + 0.72 * Math.cos(f) + 0.06, vs + 0.72 * Math.sin(f) + 0.06, 0.32 + 0.36 * Math.cos(f), 0.32 + 0.36 * Math.sin(f)) + g(hB, tub(v0, 0, ctr, rk, U, Z, (-f * G) / rk))]);
        cossos.sort(function (p, w) { return c.prop(P(p[0], p[1])) - c.prop(P(w[0], w[1])); }).forEach(function (x) { r += x[2]; });
        return svg('escena', 360, 190, v ? 'Una rampa inclinada ' + v + '°. El cub i la piràmide no es mouen; el cilindre, el con i l’esfera roden' : 'Una rampa sense inclinar, amb un cub, una piràmide, un cilindre, un con i una esfera', r);
    };
    E.DADES.rampa = function (v) {
        return { a: v, valor: v + '°' };
    };

    /** Una pilota clàssica: amb les cares planes seria un poliedre; inflada, les peces es corben. */
    E.DIBUIX.pilotaInflada = function (hA, hB) {
        var R = 52,
            r1 = Math.hypot(E.PILOTA[0][0][0], E.PILOTA[0][0][1], E.PILOTA[0][0][2]),
            c = E.camera({ x: 82, y: 62, e: 24, gir: 14, k: R / r1 }),
            d = E.camera({ x: 238, y: 62, e: 24, gir: 14, k: R }),
            r = '';
        // cada peça inflada: els costats es porten a sobre de l'esfera
        E.PILOTA.forEach(function (p, i) {
            var l = [];
            if (d.prop(E.centre(p)) <= -0.35 * r1) return;
            p.forEach(function (a, j) {
                var b = p[(j + 1) % p.length];
                for (var k = 0; k < 6; k++) {
                    var q = [0, 1, 2].map(function (x) { return a[x] + ((b[x] - a[x]) * k) / 6; }),
                        h = Math.hypot(q[0], q[1], q[2]);
                    l.push(q.map(function (x) { return x / h; }));
                }
            });
            // només la part que es veu: la de darrere es porta a la vora
            l = l.map(function (q) {
                var z = d.prop(q),
                    s = d.punt(q),
                    h;
                if (z >= 0) return s;
                h = Math.hypot(s[0] - 238, s[1] - 62) || 1;
                return [238 + ((s[0] - 238) * R) / h, 62 + ((s[1] - 62) * R) / h];
            });
            if (l.length) r += pol(l, i < 12 ? 'peca pentagon' : 'peca');
        });
        return svg(
            'dib', 320, 144, 'La mateixa pilota amb les cares planes, com un poliedre, i inflada, gairebé com una esfera',
            ell(88, 116, 44, 7, 'ombra') + E.convex(c, E.PILOTA, function (i) { return i < 12 ? 'peca pentagon' : 'peca'; }) + txt(82, 138, 'cares planes', 15) + ell(244, 116, 44, 7, 'ombra') + cer(238, 62, R, 'peca') + r + cer(238, 62, R, 'marca-tinta') + txt(238, 138, 'inflada', 15)
        );
    };
    /** Un cercle que gira al voltant d'un eix que queda a fora fa un dònut; un semicercle que gira al voltant del diàmetre, una esfera. */
    E.DIBUIX.donut = function (hA, hB) {
        var e = 32,
            R = 32,
            t = 13;
        return svg(
            'dib', 320, 196, 'Un cercle que gira al voltant d’un eix que no toca fa un dònut. Un semicercle que gira al voltant del seu diàmetre fa una esfera',
            lin([62, 8], [62, 84], 'eix') + g(hB, cer(62 + R, 46, t, 'f1') + cer(62 + R, 46, t, 'traç-fi')) + fletxa(140, 46) + ell(232, 58, R + t + 10, 24, 'ombra') +
                g(hB, '<ellipse class="tub" cx="226" cy="46" rx="' + R * 1.35 + '" ry="' + n(R * 1.35 * Math.sin(e * RAD)) + '" stroke-width="' + 2 * t * 1.35 + '"/><ellipse class="tub clar" cx="222" cy="40" rx="' + R * 1.35 + '" ry="' + n(R * 1.35 * Math.sin(e * RAD)) + '" stroke-width="9"/>') +
                lin([62, 106], [62, 190], 'eix') + g(hB, cam('M62 116 A32 32 0 0 1 62 180Z', 'f1') + cam('M62 116 A32 32 0 0 1 62 180Z', 'traç-fi')) + fletxa(140, 148) + ell(232, 184, 36, 7, 'ombra') + g(hB, bola(226, 148, 38))
        );
    };
    /** El mateix rectangle gira al voltant d'un costat i al voltant d'una diagonal. */
    E.DIBUIX.rectangleGira = function (hA, hB) {
        var a = 32,
            b = 56,
            d = Math.hypot(a, b),
            h = (a * b) / d, // de la diagonal a cada un dels altres dos vèrtexs
            p1 = (a * a) / d,
            p2 = d - p1;
        // el més ample dels dos triangles, a cada altura
        function r(z) {
            return Math.max(z < p1 ? (z * h) / p1 : ((d - z) * h) / p2, z < p2 ? (z * h) / p2 : ((d - z) * h) / p1);
        }
        return svg(
            'dib', 320, 104, 'Un rectangle que gira al voltant d’un costat fa un cilindre. Si gira al voltant d’una diagonal, fa un cos amb un vèrtex a cada extrem',
            g(hB, pol([[16, 20], [16 + a, 20], [16 + a, 20 + b], [16, 20 + b]], 'f1')) + lin([16, 6], [16, 92], 'eix') + fletxa(69, 48) + ell(125, 85, a + 4, 8, 'ombra') + g(hB, E.cilindre(120, 20, 76, a, 8)) +
                g(hB, pol([[196, 82], [196 + h, 82 - p1], [196, 82 - d], [196 - h, 82 - p2]], 'f1')) + lin([196, 4], [196, 96], 'eix') + fletxa(242, 50) + ell(290, 89, 24, 5, 'ombra') + g(hB, E.rodo(286, 82, mostres(0, d, r, 160), 12))
        );
    };
    /** Un cub que gira al voltant d'una diagonal: dos cons i, al mig, un hiperboloide. */
    E.DIBUIX.baldufa = function (hA, hB) {
        var a = 66,
            z1 = a / Math.sqrt(3),
            R = a * Math.sqrt(2 / 3),
            H = a * Math.sqrt(3),
            e = 12,
            c = E.camera({ x: 78, y: 132, e: e, gir: 10, k: 1 });
        function v(f, z) {
            return [R * Math.cos(f * RAD), R * Math.sin(f * RAD), z];
        }
        var B = [0, 0, 0],
            T = [0, 0, H],
            b = [90, 210, 330].map(function (f) { return v(f, z1); }),
            t = [150, 270, 30].map(function (f) { return v(f, 2 * z1); }),
            cares = [0, 1, 2].map(function (i) { return [B, b[i], t[i], b[(i + 1) % 3]]; }).concat([0, 1, 2].map(function (i) { return [T, t[i], b[(i + 1) % 3], t[(i + 1) % 3]]; }));
        E.CUB_DRET = cares;
        function r(z) {
            if (z <= z1) return Math.SQRT2 * z;
            if (z >= 2 * z1) return Math.SQRT2 * (H - z);
            var u = (z - z1) / z1;
            return R * Math.sqrt(1 - u + u * u);
        }
        return svg(
            'dib', 320, 158, 'Un cub dret a sobre d’un vèrtex i el cos que es veu quan gira de pressa: un con a cada extrem i, al mig, una superfície corba que s’estreny',
            ell(82, 146, 34, 7, 'ombra') + g(hA, E.convex(c, cares, llum)) + lin([78, 4], [78, 17], 'eix') + lin([78, 134], [78, 152], 'eix') + fletxa(160, 76) + ell(246, 146, 34, 7, 'ombra') + g(hB, E.rodo(242, 132, mostres(0, H, r, 240), e)) + lin([242, 4], [242, 17], 'eix') + lin([242, 134], [242, 152], 'eix')
        );
    };
    E.DIBUIX.grupsCossos = function (hA, hB) {
        function cos(m, x, y, R, H, t, f) {
            return E.convex(E.camera({ x: x, y: y, e: 20, gir: 0, k: 1 }), E.cares3(m, R, H, t, f));
        }
        return svg(
            'rel', 320, 176, 'El grup dels poliedres i el grup dels cossos de revolució, separats',
            g(hA, '<rect class="fp" x="4" y="4" width="150" height="168" rx="30"/>' + E.caixa(24, 70, 32, 32, 13, 12) + cos(6, 112, 98, 26, 46, 1, 12) + cos(4, 78, 156, 27, 50, 0, 62)) +
                g(hB, '<rect class="fp" x="166" y="4" width="150" height="168" rx="30"/>' + bola(208, 80, 21) + E.cilindre(274, 62, 96, 21, 6) + E.con(240, 106, 156, 25, 7)) +
                txt(20, 34, 'poliedres', 16, 'txt', 'start') + txt(180, 34, 'cossos de revolució', 13.5, 'txt', 'start')
        );
    };
});
