/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/motor/figures-espai.js
 * ROL: Els dibuixos de les parelles de geometria de l'espai del lot 2: aresta i costat,
 *      prisma i piràmide, cub i ortoedre.
 * ARQUITECTURA: Una funció que rep les peces de js/motor/figures.js (E) i hi afegeix les
 *      seves figures grans (GRAN), els reptes (REPTE i DADES) i els dibuixos (DIBUIX). Els
 *      cossos es calculen en tres dimensions i es projecten (E.camera, E.convex).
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
    var pol = E.pol, lin = E.lin, ell = E.ell, txt = E.txt, g = E.g, svg = E.svg, etiqueta = E.etiqueta, caixa = E.caixa, RAD = E.RAD;

    // ══ Aresta i costat ══════════════════════════════════════════════════════
    var OMBRA_CUB = [[58, 162], [150, 162], [196, 128], [196, 138], [156, 172], [64, 172]];
    E.GRAN.aresta = function (h, nu) {
        return svg(
            'gran', 220, 190, 'Un cub amb una aresta marcada: el segment on es troben dues cares',
            pol(OMBRA_CUB, 'ombra') + g(h, g('feble', caixa(42, 66, 96, 96, 36, 34)) + lin([138, 66], [138, 162], 'fort')) + (nu ? '' : etiqueta(138, 88, 178, 30, 'aresta', 'middle'))
        );
    };
    E.GRAN.costat = function (h, nu) {
        var P = [[48, 38], [160, 38], [160, 150], [48, 150]];
        return svg(
            'gran', 220, 190, 'Un quadrat amb un costat marcat',
            pol(E.mou(P, 9, 9), 'ombra') + g(h, g('feble', pol(P, 'f0')) + lin([160, 38], [160, 150], 'fort')) + (nu ? '' : etiqueta(160, 74, 188, 30, 'costat', 'middle'))
        );
    };
    E.GRAN.diagonalCub = function (h) {
        var a = [[42, 66], [138, 66], [138, 162], [42, 162]],
            b = E.mou(a, 36, -34),
            r = pol(b, 'traç-fi');
        a.forEach(function (p, i) {
            r += lin(p, b[i], 'traç-fi');
        });
        return svg('gran', 220, 190, 'Una diagonal que travessa l’interior d’un cub', pol(OMBRA_CUB, 'ombra') + g(h, r + pol(a, 'traç-fi') + lin([42, 162], [174, 32], 'fort')));
    };

    /** Sis quadrats que es dobleguen fins a tancar un cub. v: angle de cada plec, de 0 a 90 graus. */
    E.REPTE.desplega = function (v, hA, hB) {
        var a = v * RAD,
            co = Math.cos(a),
            si = Math.sin(a),
            c2 = Math.cos(2 * a),
            s2 = Math.sin(2 * a),
            cl = v === 90 ? hA : hB,
            o = { x: 0, y: 0, e: 38, gir: -24, k: 70 + v * 0.22 },
            cam3 = E.camera(o),
            F = [
                [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], // la base
                [[0, 0, 0], [0, 1, 0], [-co, 1, si], [-co, 0, si]],
                [[1, 0, 0], [1, 1, 0], [1 + co, 1, si], [1 + co, 0, si]],
                [[1 + co, 0, si], [1 + co, 1, si], [1 + co + c2, 1, si + s2], [1 + co + c2, 0, si + s2]], // la tapa
                [[0, 0, 0], [1, 0, 0], [1, -co, si], [0, -co, si]],
                [[0, 1, 0], [1, 1, 0], [1, 1 + co, si], [0, 1 + co, si]],
            ],
            tots = [].concat.apply([], F).map(cam3.punt),
            r = '';
        // sempre al mig de l'escena, obert o tancat
        [0, 1].forEach(function (i) {
            var q = tots.map(function (p) { return p[i]; });
            o[i ? 'y' : 'x'] = (i ? 112 : 180) - (Math.min.apply(null, q) + Math.max.apply(null, q)) / 2;
        });
        cam3 = E.camera(o);
        F.map(function (c) {
            return { c: c, z: cam3.prop(E.centre(c)) };
        })
            .sort(function (p, q) { return p.z - q.z; })
            .forEach(function (x) {
                var q = cam3.gira(E.normal(x.c));
                if (E.escalar(q, cam3.vista) < 0) q = [-q[0], -q[1], -q[2]];
                r += pol(x.c.map(cam3.punt), (q[2] > 0.8 ? 'f2' : q[0] < -0.2 ? 'f1' : q[0] > 0.2 ? 'f0' : 'f1') + ' cartro');
            });
        // els cinc plecs ja uneixen dos quadrats: són arestes des del principi
        var plecs = [[[0, 0, 0], [0, 1, 0]], [[1, 0, 0], [1, 1, 0]], [[0, 0, 0], [1, 0, 0]], [[0, 1, 0], [1, 1, 0]], [[1 + co, 0, si], [1 + co, 1, si]]];
        if (v < 90) r += g(hA, plecs.map(function (p) { return lin(cam3.punt(p[0]), cam3.punt(p[1]), 'plec'); }).join(''));
        return svg('escena', 360, 224, v === 90 ? 'Un cub tancat' : 'Sis quadrats units, doblegats ' + v + '°', g(cl, r));
    };
    E.DADES.desplega = function (v) {
        return { a: v, valor: v + '°' };
    };

    /** Un cilindre no té arestes: la vora de la base és corba. */
    E.DIBUIX.voraCilindre = function (hA, hB) {
        return svg(
            'dib', 320, 130, 'Un cub amb les arestes marcades i un cilindre amb la vora de la base marcada',
            g(hA, g('feble', caixa(34, 38, 62, 62, 24, 22)) + [[[34, 38], [96, 38]], [[96, 38], [96, 100]], [[34, 38], [34, 100]], [[34, 100], [96, 100]], [[34, 38], [58, 16]], [[96, 38], [120, 16]], [[58, 16], [120, 16]], [[120, 16], [120, 78]], [[96, 100], [120, 78]]].map(function (s) { return lin(s[0], s[1], 'fort prim'); }).join('')) +
                txt(74, 124, 'arestes', 15) +
                g(hB, g('feble', E.cilindre(232, 30, 92, 42, 12)) + ell(232, 30, 42, 12, 'traç mig')) + txt(232, 124, 'cap aresta', 15)
        );
    };

    /** La pilota clàssica: 12 pentàgons i 20 hexàgons (un icosaedre amb les puntes tallades). */
    E.PILOTA = (function () {
        var f = (1 + Math.sqrt(5)) / 2,
            V = [],
            cares = [],
            i,
            j,
            k;
        [-1, 1].forEach(function (s) {
            [-1, 1].forEach(function (t) {
                V.push([0, s, t * f], [s, t * f, 0], [t * f, 0, s]);
            });
        });
        function d(p, q) {
            return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
        }
        function terc(p, q) {
            return [0, 1, 2].map(function (x) { return (2 * p[x] + q[x]) / 3; });
        }
        function veins(a) {
            return V.filter(function (q) { return q !== V[a] && d(V[a], q) < 2.1; });
        }
        // cada vèrtex de l'icosaedre, tallat a un terç de l'aresta, deixa un pentàgon
        V.forEach(function (p, a) {
            var u = veins(a),
                ordre = [u[0]];
            while (ordre.length < 5) ordre.push(u.filter(function (q) { return ordre.indexOf(q) < 0 && d(q, ordre[ordre.length - 1]) < 2.1; })[0]);
            cares.push(ordre.map(function (q) { return terc(p, q); }));
        });
        for (i = 0; i < 12; i++)
            for (j = i + 1; j < 12; j++)
                for (k = j + 1; k < 12; k++)
                    if (d(V[i], V[j]) < 2.1 && d(V[j], V[k]) < 2.1 && d(V[i], V[k]) < 2.1) cares.push([terc(V[i], V[j]), terc(V[j], V[i]), terc(V[j], V[k]), terc(V[k], V[j]), terc(V[k], V[i]), terc(V[i], V[k])]);
        return cares;
    })();
    E.DIBUIX.pilota = function (hA, hB) {
        var c = E.camera({ x: 92, y: 66, e: 24, gir: 14, k: 25 });
        function peca(x, y, r, m, cl) {
            for (var i = 0, p = []; i < m; i++) p.push([x + r * Math.sin((i * 2 * Math.PI) / m), y - r * Math.cos((i * 2 * Math.PI) / m)]);
            return pol(p, cl);
        }
        return svg(
            'dib', 320, 134, 'Una pilota feta de 12 pentàgons i 20 hexàgons',
            ell(100, 124, 46, 8, 'ombra') + E.convex(c, E.PILOTA, function (i) { return i < 12 ? 'peca pentagon' : 'peca'; }) +
                peca(196, 40, 21, 5, 'peca pentagon') + txt(228, 46, '× 12', 18, 'txt', 'start') + peca(196, 96, 22, 6, 'peca') + txt(228, 102, '× 20', 18, 'txt', 'start')
        );
    };

    /** Un cub i dues de les seves cares, separades: l'aresta és un costat de totes dues. */
    function arestaIcostat(cl, dy, hA, hB) {
        function quadrat(x, d) {
            return g('feble', pol([[x, 46 - dy], [x + 58, 46 - dy], [x + 58, 104 - dy], [x, 104 - dy]], 'f0')) + lin([d, 46 - dy], [d, 104 - dy], 'fort');
        }
        return svg(
            cl, 320, 176 - 1.3 * dy, 'Un cub amb una aresta marcada i, separades, les dues cares que s’hi troben: a cada una, l’aresta és un costat',
            g(hA, g('feble', caixa(18, 62 - dy, 72, 72, 26, 24)) + lin([90, 62 - dy], [90, 134 - dy], 'fort')) + txt(66, 164 - dy, 'una aresta', 16) + g(hB, quadrat(162, 220) + quadrat(240, 240)) + txt(230, 164 - dy, 'dos costats', 16)
        );
    }
    E.DIBUIX.arestaIcostat = function (hA, hB) {
        return arestaIcostat('rel', 0, hA, hB);
    };
    E.DIBUIX.dosCares = function (hA, hB) {
        return arestaIcostat('dib', 14, hA, hB);
    };
    /** Un cub i una piràmide, amb el que hi ha de cada cosa. */
    E.DIBUIX.euler = function (hA, hB) {
        var c = E.camera({ x: 238, y: 86, e: 20, gir: 20, k: 1 });
        return svg(
            'dib', 320, 142, 'Un cub: 6 cares més 8 vèrtexs menys 12 arestes fan 2. Una piràmide: 5 cares més 5 vèrtexs menys 8 arestes fan 2',
            g(hA, caixa(46, 34, 56, 56, 22, 20)) + txt(82, 122, '6 + 8 − 12 = 2', 17) + g(hB, E.convex(c, E.cares3(4, 46, 74, 0, 45))) + txt(238, 122, '5 + 5 − 8 = 2', 17)
        );
    };

    // ══ Prisma i piràmide ════════════════════════════════════════════════════
    /** Prisma (t = 1), piràmide (t = 0) o tronc, de base pentagonal, i on cauen els punts de les bases. */
    function pentagonal(t, x, y, R, H) {
        var c = E.camera({ x: x, y: y, e: 20, gir: 0, k: 1 });
        return { dib: E.convex(c, E.cares3(5, R, H, t, 54)), dalt: c.punt([0, 0, H]), baix: E.base3(5, R, 0, 54).map(c.punt) };
    }
    E.GRAN.prisma = function (h, nu) {
        var p = pentagonal(1, 104, 152, 66, 122);
        return svg('gran', 220, 200, 'Un prisma pentagonal: dues bases iguals i cares laterals de quatre costats', ell(116, 158, 76, 25, 'ombra') + g(h, p.dib) + (nu ? '' : etiqueta(130, p.dalt[1] + 2, 172, 14, 'base', 'start') + etiqueta(72, 170, 52, 186, 'base', 'end')));
    };
    E.GRAN.piramide = function (h, nu) {
        var p = pentagonal(0, 104, 152, 70, 134);
        return svg('gran', 220, 200, 'Una piràmide pentagonal: una sola base i un vèrtex on es troben les cares laterals', ell(116, 158, 78, 25, 'ombra') + g(h, p.dib) + (nu ? '' : etiqueta(p.dalt[0], p.dalt[1] + 1, 142, 22, 'vèrtex', 'start') + etiqueta(72, 170, 52, 186, 'base', 'end')));
    };

    /** La base de dalt es va fent petita: de prisma a piràmide. v: mida del costat de dalt respecte del de baix, en %. */
    E.REPTE.sostre = function (v, hA, hB) {
        var p = pentagonal(v / 100, 180, 170, 84, 138);
        return svg(
            'escena', 360, 224, v === 100 ? 'Un prisma pentagonal' : v ? 'Un cos amb la base de dalt més petita que la de baix' : 'Una piràmide pentagonal',
            ell(192, 176, 96, 32, 'ombra') + g(v === 100 ? hA : v ? 'h-gris' : hB, p.dib)
        );
    };
    E.DADES.sostre = function (v) {
        return { a: v, valor: v + ' %' };
    };

    /** Un cub és un prisma: dues cares oposades fan de bases. */
    E.DIBUIX.cubPrisma = function (hA, hB) {
        var a = 26,
            r = '';
        [[34, 0], [178, 1]].forEach(function (q) {
            var x = q[0],
                F = [[x, 40], [x + 66, 40], [x + 66, 106], [x, 106]],
                D = [[x, 40], [x + a, 16], [x + 66 + a, 16], [x + 66, 40]],
                L = [[x + 66, 40], [x + 66 + a, 16], [x + 66 + a, 82], [x + 66, 106]];
            r += g('feble', pol(F, 'f0') + pol(D, 'f1') + pol(L, 'f3')) + (q[1] ? pol(L, 'f3') + pol([[x, 40], [x + a, 16], [x + a, 82], [x, 106]], 'traç-fi') : pol(D, 'f0') + pol([[x, 106], [x + a, 82], [x + 66 + a, 82], [x + 66, 106]], 'traç-fi'));
        });
        return svg('dib', 320, 118, 'Un cub amb dues parelles diferents de cares oposades que poden fer de bases', g(hA, r));
    };
    /** Un cub partit en tres piràmides iguals: cada una té una cara del cub com a base, i totes comparteixen un vèrtex. */
    E.DIBUIX.tresPiramides = function (hA, hB) {
        // la base és una cara del cub i el vèrtex és a sobre d'un dels vèrtexs de la base
        var k = 42,
            b = [[0, 0, 0], [k, 0, 0], [k, k, 0], [0, k, 0]],
            A = [0, 0, k],
            pir = [b].concat(b.map(function (p, i) { return [p, b[(i + 1) % 4], A]; })),
            r = g(hA, E.convex(E.camera({ x: 8, y: 80, e: 24, gir: -28, k: 1 }), E.caixa3([0, 0, 0], k, k, k))) + txt(79, 72, '=', 22);
        [0, 1, 2].forEach(function (i) {
            r += g(hB, E.convex(E.camera({ x: 93 + i * 80, y: 80, e: 24, gir: -28, k: 1 }), pir)) + (i < 2 ? txt(162 + i * 80, 72, '+', 20) : '');
        });
        return svg('dib', 320, 118, 'Un cub partit en tres piràmides iguals', r);
    };
    /** Piràmides de base triangular, quadrada i pentagonal, amb el nombre d'arestes. */
    E.DIBUIX.tresBases = function (hA, hB) {
        var r = '';
        [[3, 56, 78], [4, 160, 45], [5, 264, 54]].forEach(function (q) {
            var c = E.camera({ x: q[1], y: 84, e: 22, gir: 0, k: 1 });
            r += g(hB, E.convex(c, E.cares3(q[0], 40, 68, 0, q[2] + (q[0] === 4 ? 18 : 0)))) + txt(q[1], 122, 2 * q[0] + ' arestes', 16);
        });
        return svg('dib', 320, 130, 'Tres piràmides: la de base triangular té 6 arestes; la de base quadrada, 8; la de base pentagonal, 10', r);
    };
    /** El tetraedre: quatre cares, el mínim per tancar un cos. */
    E.DIBUIX.tetraedre = function (hA, hB) {
        var R = 58,
            c = E.camera({ x: 92, y: 84, e: 22, gir: 0, k: 1 }),
            s = 46,
            al = (s * Math.sqrt(3)) / 2,
            r = '';
        function t(x, y, amunt) {
            return pol(amunt ? [[x, y + al], [x + s, y + al], [x + s / 2, y]] : [[x, y], [x + s, y], [x + s / 2, y + al]], 'f1 junt');
        }
        r = t(196, 14 + al, true) + t(196 + s / 2, 14 + al, false) + t(196 + s, 14 + al, true) + t(196 + s / 2, 14, true);
        return svg('dib', 320, 118, 'Una piràmide triangular i les seves quatre cares desplegades', g(hB, E.convex(c, E.cares3(3, R, R * Math.SQRT2, 0, 78)) + r));
    };
    E.DIBUIX.grupsPoliedres = function (hA, hB) {
        function cos(m, x, y, R, H, t, f) {
            return E.convex(E.camera({ x: x, y: y, e: 20, gir: 0, k: 1 }), E.cares3(m, R, H, t, f));
        }
        return svg(
            'rel', 320, 176, 'El grup dels prismes i el grup de les piràmides, separats',
            g(hA, '<rect class="fp" x="4" y="4" width="150" height="168" rx="30"/>' + cos(3, 44, 138, 28, 74, 1, 78) + cos(6, 108, 144, 32, 46, 1, 12)) +
                g(hB, '<rect class="fp" x="166" y="4" width="150" height="168" rx="30"/>' + cos(4, 208, 142, 32, 92, 0, 62) + cos(6, 272, 148, 32, 62, 0, 12)) +
                txt(24, 34, 'prismes', 17, 'txt', 'start') + txt(186, 34, 'piràmides', 17, 'txt', 'start')
        );
    };

    // ══ Cub i ortoedre ═══════════════════════════════════════════════════════
    /** Caixa vista de biaix: w d'ample, h d'alt i f de fons (en píxels; el fons es veu escurçat). (x, y): cantonada de dalt a l'esquerra de la cara del davant. */
    function capsa(x, y, w, h, f) {
        return caixa(x, y, w, h, f * 0.42, f * 0.36);
    }
    E.GRAN.cub = function (h, nu) {
        return svg(
            'gran', 220, 190, 'Un cub: totes les arestes són iguals',
            pol([[58, 162], [150, 162], [190, 128], [190, 138], [156, 172], [64, 172]], 'ombra') + g(h, capsa(46, 64, 96, 96, 96)) + (nu ? '' : txt(94, 182, '4 cm', 15) + txt(38, 117, '4 cm', 15, 'txt', 'end') + txt(170, 160, '4 cm', 15, 'txt', 'start'))
        );
    };
    E.GRAN.ortoedre = function (h, nu) {
        return svg(
            'gran', 220, 190, 'Un ortoedre: sis cares rectangulars, amb arestes de mides diferents',
            pol([[54, 144], [168, 144], [204, 114], [204, 124], [174, 154], [60, 154]], 'ombra') + g(h, capsa(44, 80, 120, 60, 80)) + (nu ? '' : txt(104, 160, '6 cm', 15) + txt(38, 115, '3 cm', 15, 'txt', 'end') + txt(184, 140, '4 cm', 15, 'txt', 'start'))
        );
    };

    /** Una caixa de base quadrada (4 × 4 cm) i altura v, en cm. */
    E.REPTE.capsa = function (v, hA, hB) {
        var k = 19,
            w = 4 * k,
            x = 128,
            y = 186 - v * k;
        return svg(
            'escena', 360, 224, v === 4 ? 'Un cub de 4 centímetres d’aresta' : 'Un ortoedre de 4 per 4 per ' + v + ' centímetres',
            pol([[x + 8, 186], [x + w + 6, 186], [x + w + 44, 159], [x + w + 44, 168], [x + w + 12, 195], [x + 14, 195]], 'ombra') + g(v === 4 ? hA : hB, capsa(x, y, w, v * k, w)) +
                txt(x + w / 2, 206, '4 cm', 15) + txt(x - 9, 186 - (v * k) / 2 + 5, v + ' cm', 15, 'txt', 'end') + txt(x + w + 24, 188, '4 cm', 15, 'txt', 'start')
        );
    };
    E.DADES.capsa = function (v) {
        return { a: v, valor: v + ' cm' };
    };

    /** Un bloc de cubs petits: a d'ample, b de fons i c d'alt; k, l'aresta en píxels. */
    E.blocs = function (x, y, a, b, c, k) {
        var dx = k * 0.42,
            dy = k * 0.36,
            r = caixa(x, y, a * k, c * k, b * dx, b * dy),
            i;
        for (i = 1; i < a; i++) r += lin([x + i * k, y], [x + i * k, y + c * k], 'junta') + lin([x + i * k, y], [x + i * k + b * dx, y - b * dy], 'junta');
        for (i = 1; i < c; i++) r += lin([x, y + i * k], [x + a * k, y + i * k], 'junta') + lin([x + a * k, y + i * k], [x + a * k + b * dx, y + i * k - b * dy], 'junta');
        for (i = 1; i < b; i++) r += lin([x + i * dx, y - i * dy], [x + a * k + i * dx, y - i * dy], 'junta') + lin([x + a * k + i * dx, y - i * dy], [x + a * k + i * dx, y + c * k - i * dy], 'junta');
        return r;
    };
    /** Els tres ortoedres que es poden fer amb vuit cubs iguals. */
    E.DIBUIX.vuitCubs = function (hA, hB) {
        return svg('dib', 320, 128, 'Els tres ortoedres que es poden fer amb vuit cubs: 8 per 1 per 1, 4 per 2 per 1 i 2 per 2 per 2', g(hB, E.blocs(12, 14, 8, 1, 1, 22)) + txt(100, 54, '8 × 1 × 1', 14) + g(hB, E.blocs(48, 82, 4, 2, 1, 22)) + txt(96, 122, '4 × 2 × 1', 14) + g(hA, E.blocs(232, 46, 2, 2, 2, 26)) + txt(264, 122, '2 × 2 × 2', 14));
    };
    // Els 11 desenvolupaments plans del cub (calculats: són els únics dels 35 hexòminos que es dobleguen en un cub)
    E.XARXES = ['.#../####/.#..', '.#../####/..#.', '#.../####/#...', '#.../####/.#..', '#.../####/..#.', '#.../####/...#', '##../.###/.#..', '##../.###/..#.', '##../.###/...#', '##../.##./..##', '###../..###'];
    E.DIBUIX.onze = function (hA, hB) {
        var k = 11,
            r = '';
        E.XARXES.forEach(function (x, i) {
            var f = x.split('/'),
                x0 = (i < 6 ? 6 : 26) + (i < 6 ? i : i - 6) * 53,
                y0 = i < 6 ? 8 : 60;
            f.forEach(function (l, j) {
                for (var c = 0; c < l.length; c++) if (l[c] === '#') r += '<rect class="' + ((j + c) % 2 ? 'f0' : 'f1') + ' junt" x="' + (x0 + c * k) + '" y="' + (y0 + j * k) + '" width="' + k + '" height="' + k + '"/>';
            });
        });
        return svg('dib', 320, 100, 'Els onze desenvolupaments plans del cub', g(hA, r));
    };
    /** Un ortoedre i les seves sis cares, iguals de dues en dues. */
    E.DIBUIX.caresOposades = function (hA, hB) {
        function parella(y, w, h, cl) {
            return '<rect class="' + cl + '" x="' + (232 - w / 2) + '" y="' + (y - h / 2) + '" width="' + w + '" height="' + h + '"/>' + txt(278, y + 6, '× 2', 16, 'txt', 'start');
        }
        return svg('dib', 320, 122, 'Un ortoedre i les seves sis cares, iguals de dues en dues', g(hB, capsa(18, 46, 96, 48, 64) + parella(28, 72, 36, 'f0') + parella(74, 72, 24, 'f1') + parella(107, 24, 18, 'f3')));
    };
    /** Dues capses d'un litre: 5 × 10 × 20 i 10 × 10 × 10 cm. */
    E.DIBUIX.litre = function (hA, hB) {
        var k = 4.1;
        return svg('dib', 320, 138, 'Dues capses d’un litre: una de 5 per 10 per 20 centímetres, amb 700 centímetres quadrats de cartró, i un cub de 10 centímetres d’aresta, amb 600', g(hB, capsa(60, 24, 5 * k, 20 * k, 10 * k)) + txt(60 + 2.5 * k, 74, '1 L', 13, 'txt-fosc') + txt(80, 130, '700 cm²', 16) + g(hA, capsa(206, 24 + 10 * k, 10 * k, 10 * k, 10 * k)) + txt(206 + 5 * k, 92, '1 L', 17, 'txt-clar') + txt(234, 130, '600 cm²', 16));
    };
    E.DIBUIX.dinsCaixes = function (hA, hB) {
        return E.dins(hA, hB, 'Dins del grup dels ortoedres hi ha el grup dels cubs', 'ortoedres', 'cubs', capsa(22, 64, 62, 24, 34) + capsa(30, 116, 28, 44, 30) + capsa(92, 118, 44, 34, 48), capsa(182, 100, 40, 40, 40) + capsa(252, 84, 22, 22, 22) + capsa(256, 122, 26, 26, 26));
    };
});
