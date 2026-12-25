/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/motor/figures-mesura.js
 * ROL: Els dibuixos de les parelles de mesura del lot 2: altura i costat inclinat,
 *      longitud i àrea del cercle, àrea i volum.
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
    var n = E.n, pol = E.pol, lin = E.lin, cam = E.cam, cer = E.cer, ell = E.ell, txt = E.txt, g = E.g, svg = E.svg, mou = E.mou, etiqueta = E.etiqueta, RAD = E.RAD;

    function coma(x) {
        return String(x).replace('.', ',');
    }
    /** Marca d'angle recte a p, entre les direccions u i v (unitàries). */
    function recte(p, u, v, m, cl) {
        return '<polyline class="' + (cl || 'recte') + '" points="' + E.punts([[p[0] + u[0] * m, p[1] + u[1] * m], [p[0] + (u[0] + v[0]) * m, p[1] + (u[1] + v[1]) * m], [p[0] + v[0] * m, p[1] + v[1] * m]]) + '"/>';
    }

    // ══ Altura i costat inclinat ═════════════════════════════════════════════
    // El mateix triangle a totes dues figures: base, 7 cm; altura, 4 cm; costat inclinat, 5 cm (3-4-5)
    var K = 24,
        TRI = [[28, 152], [28 + 7 * K, 152], [28 + 3 * K, 152 - 4 * K]],
        PEU = [28 + 3 * K, 152];
    function triangle(h, s, nom) {
        return svg('gran', 220, 190, nom, pol(mou(TRI, 9, 9), 'ombra') + g(h, g('feble', pol(TRI, 'f0'))) + s);
    }
    E.GRAN.altura = function (h, nu) {
        return triangle(
            h,
            (nu ? '' : g(h, recte(PEU, [1, 0], [0, -1], 13))) + g(h, lin(TRI[2], PEU, 'fort')) + (nu ? '' : txt(PEU[0] + 11, 128, '4 cm', 17, 'txt', 'start') + txt(112, 178, 'base', 15)),
            'Un triangle amb l’altura marcada: fa 4 centímetres i és perpendicular a la base'
        );
    };
    E.GRAN.costatInclinat = function (h, nu) {
        return triangle(h, g(h, lin(TRI[2], TRI[0], 'fort')) + (nu ? '' : txt(50, 94, '5 cm', 17, 'txt', 'end') + txt(112, 178, 'base', 15)), 'El mateix triangle amb un costat inclinat marcat: fa 5 centímetres');
    };
    E.GRAN.mitjana = function (h) {
        var m = [28 + 3.5 * K, 152];
        return triangle(
            h,
            g(h, lin(TRI[2], m, 'fort')) + lin([28 + 1.75 * K, 146], [28 + 1.75 * K, 158], 'marca-text') + lin([28 + 5.25 * K, 146], [28 + 5.25 * K, 158], 'marca-text'),
            'Un triangle amb una mitjana: el segment que va del vèrtex de dalt al punt mitjà de la base'
        );
    };

    /** El vèrtex de dalt es mou en paral·lel a la base (6 cm), a 4 cm d'altura. v: cm des de l'extrem esquerre de la base. */
    E.REPTE.vertex = function (v, hA, hB) {
        var k = 30,
            x = 118,
            y = 176,
            V = [x + v * k, y - 4 * k],
            peu = [V[0], y],
            r = '';
        r += lin([8, V[1]], [352, V[1]], 'guia') + pol([[x, y], [x + 6 * k, y], V], 'fons-figura');
        if (v < 0) r += lin([peu[0] - 14, y], [x, y], 'prolonga');
        r += lin([x, y], [x + 6 * k, y], 'base-tri') + lin([x + 6 * k, y], V, 'altre-costat');
        if (v) r += g(hA, recte(peu, [v < 0 ? -1 : 1, 0], [0, -1], 11) + lin(V, peu, 'fort')) + g(hB, lin([x, y], V, 'fort'));
        else r += g(hA, recte(peu, [1, 0], [0, -1], 14) + lin(V, peu, 'fort gros')) + g(hB, lin([x, y], V, 'fort'));
        r += g(hB, cer(V[0], V[1], 6, 'cargol'));
        // les mides: l'altura a la dreta de la línia; el costat, a l'altra banda
        if (v) r += v < 0 && v > -3 ? txt(peu[0] - 10, y - 66, '4 cm', 15, 'txt', 'end') : txt(peu[0] + 10, y - 26, '4 cm', 15, 'txt', 'start');
        r += txt(x + 3 * k, y + 20, 'base: 6 cm', 15) + txt(x + 3 * k, y + 41, 'àrea del triangle: 12 cm²', 15);
        return svg('escena', 360, 228, 'Un triangle de 6 centímetres de base i 4 d’altura; el costat fa ' + E.DADES.vertex(v).c, r);
    };
    E.DADES.vertex = function (v) {
        var q = 16 + v * v,
            c = Math.round(Math.sqrt(q) * 10) / 10,
            t = (Math.abs(c * c - q) < 1e-9 ? '' : 'uns ') + coma(c) + ' cm';
        return { a: v, c: t, valor: coma(c) + ' cm' };
    };

    /** L'altura pot quedar fora del triangle: cal allargar la base. */
    E.DIBUIX.alturaFora = function (hA, hB) {
        var P = [[128, 106], [272, 106], [64, 20]];
        return svg(
            'dib', 320, 128, 'Un triangle amb un angle obtús: l’altura queda fora i arriba a la prolongació de la base',
            g(hB, pol(P, 'f1')) + lin([42, 106], [128, 106], 'prolonga') + g(hA, recte([64, 106], [1, 0], [0, -1], 12) + lin([64, 20], [64, 106], 'fort')) + txt(54, 68, 'altura', 15, 'txt', 'end') + txt(200, 124, 'base', 15)
        );
    };
    /** Les tres altures d'un triangle es tallen en un punt. */
    E.DIBUIX.tresAltures = function (hA, hB) {
        var P = [[70, 116], [250, 116], [132, 12]],
            peus = P.map(function (p, i) {
                var a = P[(i + 1) % 3],
                    b = P[(i + 2) % 3],
                    d = [b[0] - a[0], b[1] - a[1]],
                    t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]);
                return [a[0] + t * d[0], a[1] + t * d[1]];
            }),
            // on es tallen la primera i la segona
            u = [peus[0][0] - P[0][0], peus[0][1] - P[0][1]],
            w = [peus[1][0] - P[1][0], peus[1][1] - P[1][1]],
            s = ((P[1][0] - P[0][0]) * w[1] - (P[1][1] - P[0][1]) * w[0]) / (u[0] * w[1] - u[1] * w[0]),
            O = [P[0][0] + s * u[0], P[0][1] + s * u[1]];
        return svg(
            'dib', 320, 128, 'Un triangle amb les seves tres altures, que es tallen en un punt',
            g(hB, pol(P, 'f1')) + g(hA, P.map(function (p, i) { return lin(p, peus[i], 'fort prim'); }).join('')) + g(hA, cer(O[0], O[1], 6, 'cargol'))
        );
    };
    /** En un triangle rectangle, l'altura pot ser un catet. En els altres, no. */
    E.DIBUIX.alturaCatet = function (hA, hB) {
        return svg(
            'dib', 320, 128, 'Un triangle rectangle, on l’altura és un dels costats, i un altre triangle, on no ho és',
            g(hB, pol([[36, 106], [136, 106], [36, 18]], 'f1')) + g(hA, recte([36, 106], [1, 0], [0, -1], 14) + lin([36, 18], [36, 106], 'fort')) +
                g(hB, pol([[176, 106], [296, 106], [216, 18]], 'f1')) + g(hA, recte([216, 106], [1, 0], [0, -1], 12) + lin([216, 18], [216, 106], 'fort'))
        );
    };
    /** Un rectangle de quatre barres que s'inclina: els costats no canvien, l'altura sí. */
    E.DIBUIX.barres = function (hA, hB) {
        var k = 17;
        function un(x, f, h, a) {
            var u = 4 * k * Math.cos(f * RAD),
                w = 4 * k * Math.sin(f * RAD),
                P = [[x, 96], [x + 6 * k, 96], [x + 6 * k + u, 96 - w], [x + u, 96 - w]];
            return (
                g(hB, pol(P, 'f1') + pol(P, 'barra')) + (f < 90 ? g(hA, recte([x + u, 96], [1, 0], [0, -1], 10) + lin([x + u, 96 - w], [x + u, 96], 'fort prim')) : g(hA, lin([x, 96 - w], [x, 96], 'fort prim'))) +
                g(hB, P.map(function (p) { return cer(p[0], p[1], 4, 'cargol'); }).join('')) + txt(x + 3 * k, 118, 'altura: ' + h + ' cm', 14) + txt(x + 3 * k, 136, a + ' cm²', 15)
            );
        }
        return svg('dib', 320, 142, 'Un rectangle de 6 per 4 centímetres i el mateix rectangle inclinat: ara l’altura fa 2 centímetres i l’àrea, 12', un(16, 90, 4, 24) + un(150, 30, 2, 12));
    };
    /** La base, l'altura i el costat inclinat, junts. */
    E.DIBUIX.baseAltura = function (hA, hB) {
        var P = [[44, 134], [284, 134], [134, 24]];
        return svg(
            'rel', 320, 176, 'Un triangle amb la base, l’altura i un costat inclinat',
            pol(P, 'fons-figura') + lin(P[0], P[1], 'base-tri') + lin(P[1], P[2], 'altre-costat') + g(hB, lin(P[0], P[2], 'fort')) + g(hA, recte([134, 134], [1, 0], [0, -1], 15) + lin(P[2], [134, 134], 'fort')) +
                txt(146, 104, 'altura', 17, 'txt', 'start') + txt(76, 62, 'costat', 17, 'txt', 'end') + txt(66, 81, 'inclinat', 17, 'txt', 'end') + txt(164, 160, 'base', 17)
        );
    };

    // ══ Longitud i àrea del cercle ═══════════════════════════════════════════
    E.GRAN.longitud = function (h, nu) {
        var c = cer(106, 94, 68, 'traç gruixut');
        return svg(
            'gran', 220, 190, 'La vora d’un cercle: la seva longitud és 2πr',
            '<g class="taca" transform="translate(7 7)">' + c + '</g>' + g(h, c) + (nu ? '' : lin([106, 94], [168, 94], 'guia') + cer(106, 94, 4, 'guia-punt') + txt(138, 86, 'r', 17) + lin([152, 44], [172, 28], 'guia') + cer(152, 44, 2.6, 'guia-punt') + txt(176, 30, '2πr', 20, 'txt', 'start'))
        );
    };
    E.GRAN.areaCercle = function (h, nu) {
        return svg(
            'gran', 220, 190, 'La superfície d’un cercle: la seva àrea és πr²',
            cer(114, 102, 74, 'ombra') + g(h, cer(106, 94, 74, 'f0')) + (nu ? '' : lin([106, 94], [178, 94], 'guia clara') + cer(106, 94, 4, 'punt-clar') + txt(142, 86, 'r', 17, 'txt-clar') + txt(96, 134, 'πr²', 26, 'txt-clar'))
        );
    };
    E.GRAN.diametre = function (h) {
        return svg('gran', 220, 190, 'Un diàmetre: passa pel centre i fa el doble que el radi', cer(114, 102, 74, 'ombra') + g(h, g('feble', cer(106, 94, 74, 'f0')) + lin([36, 94], [176, 94], 'fort')) + cer(106, 94, 5, 'guia-punt'));
    };

    /** Un cercle de 2 cm de radi que creix. v: radi en cm. A sota, la longitud i l'àrea comparades amb les del principi. */
    E.REPTE.radi = function (v, hA, hB) {
        var k = 14.5,
            x = 104,
            y = 100,
            r = '',
            j;
        r += g(hB, cer(x, y, v * k, 'f1')) + g(hA, cer(x, y, v * k, 'traç')) + cer(x, y, 2 * k, 'primer');
        r += lin([x, y], [x + v * k, y], 'radi-fort') + cer(x, y, 4, 'guia-punt') + txt(x, 214, 'radi: ' + v + ' cm', 16);
        // quantes vegades: les barres de la longitud (×r/2) i de l'àrea (×r²/4)
        function barra(yy, m, h, nom, a, b, fila) {
            var s = '';
            for (j = 0; j < m; j++) s += '<rect class="' + (j % 2 ? 'f0' : 'f1') + '" x="' + n(222 + (j % fila) * (a + 3)) + '" y="' + (yy + 12 + Math.floor(j / fila) * (b + 3)) + '" width="' + n(Math.min(1, m - j) * a) + '" height="' + b + '" rx="2"/>';
            return txt(222, yy + 4, nom, 15, 'txt', 'start') + g(h, s);
        }
        r += barra(52, v / 2, hA, 'longitud: × ' + coma(v / 2), 36, 8, 3) + barra(110, (v * v) / 4, hB, 'àrea: × ' + coma((v * v) / 4), 20, 20, 5);
        return svg('escena', 360, 224, 'Un cercle de ' + v + ' centímetres de radi i, a dins, el del principi, de 2 centímetres', r);
    };
    E.DADES.radi = function (v) {
        function u(q) {
            return coma(Math.round(q * 10) / 10);
        }
        return { a: v, L: u(2 * Math.PI * v), A: u(Math.PI * v * v), valor: v + ' cm' };
    };

    /** Una pizza de 40 cm de diàmetre té la mateixa àrea que quatre de 20 cm. */
    E.DIBUIX.pizzes = function (hA, hB) {
        function pizza(x, y, R) {
            var t = [[-0.35, -0.3], [0.32, -0.38], [0.05, 0.12], [-0.42, 0.34], [0.42, 0.3]];
            return g('h-ambre', cer(x, y, R, 'f0') + cer(x, y, R * 0.86, 'f1')) + g('h-vermell', t.map(function (q) { return cer(x + q[0] * R, y + q[1] * R, R * 0.13, 'f0'); }).join(''));
        }
        return svg('dib', 320, 142, 'Una pizza de 40 centímetres de diàmetre i quatre de 20', pizza(82, 60, 56) + txt(82, 136, '40 cm', 16) + txt(163, 68, '=', 24) + pizza(214, 31, 28) + pizza(272, 31, 28) + pizza(214, 89, 28) + pizza(272, 89, 28) + txt(243, 136, '4 de 20 cm', 16));
    };
    /** Els sectors d'un cercle, encaixats: s'assemblen a un rectangle de base πr i altura r. */
    E.DIBUIX.sectors = function (hA, hB) {
        var m = 16,
            R = 42,
            a = (2 * Math.PI) / m,
            c = 2 * R * Math.sin(a / 2),
            f = R * Math.cos(a / 2),
            r = '',
            i;
        for (i = 0; i < m; i++) r += cam('M54 54 L' + n(54 + R * Math.cos(i * a)) + ' ' + n(54 + R * Math.sin(i * a)) + ' A' + R + ' ' + R + ' 0 0 1 ' + n(54 + R * Math.cos((i + 1) * a)) + ' ' + n(54 + R * Math.sin((i + 1) * a)) + 'Z', (i % 2 ? 'f1' : 'f0') + ' junt');
        for (i = 0; i < m; i++) {
            var x = 146 + (i * c) / 2,
                dalt = 54 - f / 2,
                baix = 54 + f / 2;
            r += i % 2 ? cam('M' + n(x + c / 2) + ' ' + n(baix) + ' L' + n(x) + ' ' + n(dalt) + ' A' + R + ' ' + R + ' 0 0 1 ' + n(x + c) + ' ' + n(dalt) + 'Z', 'f1 junt') : cam('M' + n(x + c / 2) + ' ' + n(dalt) + ' L' + n(x) + ' ' + n(baix) + ' A' + R + ' ' + R + ' 0 0 0 ' + n(x + c) + ' ' + n(baix) + 'Z', 'f0 junt');
        }
        return svg('dib', 320, 118, 'Un cercle tallat en setze sectors i els mateixos sectors encaixats: s’assemblen a un rectangle de base πr i altura r', g(hB, r) + cam('M106 54 h22 m-7 -6 l7 6 l-7 6', 'marca-text buida') + txt(146 + (m * c) / 4 + c / 4, 104, 'πr', 18) + txt(146 + (m * c) / 2 + c / 2 + 8, 60, 'r', 18, 'txt', 'start'));
    };
    /** El diàmetre cap tres vegades a la circumferència, i encara en sobra una mica. */
    E.DIBUIX.tresDiametres = function (hA, hB) {
        var R = 44,
            y = 68,
            r = lin([160 - R, y], [160 + R, y], 'marca-text'),
            i;
        function arc(a, b, cl) {
            return cam('M' + n(160 + R * Math.cos(a)) + ' ' + n(y + R * Math.sin(a)) + ' A' + R + ' ' + R + ' 0 0 1 ' + n(160 + R * Math.cos(b)) + ' ' + n(y + R * Math.sin(b)), cl);
        }
        // un arc de la mateixa longitud que el diàmetre mesura 2 radiants
        for (i = 0; i < 3; i++) r += g(i % 2 ? hB : hA, arc(i * 2, i * 2 + 2, 'traç')) + txt(160 + 60 * Math.cos(i * 2 + 1), y + 6 + 60 * Math.sin(i * 2 + 1), String(i + 1), 17);
        r += arc(6, 2 * Math.PI, 'sobra');
        return svg('dib', 320, 136, 'Una circumferència amb tres arcs tan llargs com el diàmetre i un trosset que sobra', r);
    };
    /** Una corda 1 m més llarga que la volta a la Terra. */
    E.DIBUIX.cordaTerra = function (hA, hB) {
        return svg('dib', 320, 126, 'La Terra amb una corda al voltant, separada igual a tot arreu', g('h-mar', cer(112, 62, 44, 'f1')) + g('h-verd', cam('M82 38 q14 -14 28 -6 q8 8 -4 14 q-2 14 -14 12 q-14 -4 -10 -20Z M118 58 q14 -8 24 2 q4 14 -8 20 q-2 14 -10 8 q-2 -10 -8 -14 q-4 -10 2 -16Z', 'f0')) + g(hA, cer(112, 62, 54, 'corda')) + lin([156, 62], [166, 62], 'marca-text') + cam('M172 62 h20', 'guia') + txt(198, 58, 'uns 16 cm', 17, 'txt', 'start') + txt(198, 79, 'a tot arreu', 15, 'txt', 'start'));
    };
    E.DIBUIX.cercleMesures = function (hA, hB) {
        return svg('rel', 320, 176, 'Un cercle: a la vora, la longitud; a dins, l’àrea', g(hB, cer(104, 90, 72, 'f1')) + g(hA, cer(104, 90, 72, 'traç gruixut')) + txt(104, 97, 'àrea', 20, 'txt-fosc') + etiqueta(158, 42, 196, 30, 'longitud', 'start'));
    };

    // ══ Àrea i volum ═════════════════════════════════════════════════════════
    E.GRAN.areaQuadrats = function (h, nu) {
        var k = 38,
            x = 48,
            y = 40,
            s = '',
            i,
            j;
        for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) s += '<rect class="' + ((i + j) % 2 ? 'f1' : 'f0') + '" x="' + (x + i * k) + '" y="' + (y + j * k) + '" width="' + k + '" height="' + k + '"/>';
        return svg('gran', 220, 190, 'Un quadrat fet de nou quadrats d’un centímetre de costat', '<rect class="ombra" x="' + (x + 9) + '" y="' + (y + 9) + '" width="' + 3 * k + '" height="' + 3 * k + '"/>' + g(h, s + (nu ? '' : '<rect class="f2" x="' + (x + 2 * k) + '" y="' + y + '" width="' + k + '" height="' + k + '"/>')) + (nu ? '' : etiqueta(x + 2.5 * k, y + 0.5 * k, 188, 24, '1 cm²', 'middle')));
    };
    E.GRAN.volumCubs = function (h, nu) {
        var k = 32,
            x = 40,
            y = 66;
        return svg('gran', 220, 190, 'Un cub fet de vint-i-set cubs d’un centímetre d’aresta', pol([[50, 164], [144, 164], [186, 128], [186, 138], [150, 174], [56, 174]], 'ombra') + g(h, E.blocs(x, y, 3, 3, 3, k) + (nu ? '' : '<rect class="f2" x="' + (x + 2 * k) + '" y="' + y + '" width="' + k + '" height="' + k + '"/>')) + (nu ? '' : etiqueta(x + 2.5 * k, y + 0.5 * k, 190, 20, '1 cm³', 'middle')));
    };
    E.GRAN.balanca = function (h) {
        return svg(
            'gran', 220, 190, 'Una balança amb una peça de dos quilos',
            ell(116, 168, 78, 14, 'ombra') + g(h, pol([[66, 118], [146, 118], [168, 166], [44, 166]], 'f0') + pol([[146, 118], [168, 166], [132, 166], [124, 118]], 'f3') + '<rect class="f3" x="58" y="104" width="96" height="14" rx="6"/>' + cam('M84 104 L90 56 L122 56 L128 104Z', 'f1') + '<rect class="f1" x="98" y="42" width="16" height="16" rx="5"/>') + cer(106, 142, 17, 'plat-clar') + lin([106, 142], [114, 131], 'radi-fort') + txt(106, 90, '2 kg', 18, 'txt-fosc')
        );
    };

    /** Capes de 4 × 3 cubs d'1 cm d'aresta. v: nombre de capes. */
    E.REPTE.capes = function (v, hA, hB) {
        var k = 28,
            x = 92,
            y = 190,
            dx = 3 * k * 0.42,
            dy = 3 * k * 0.36,
            r = pol([[x + 8, y], [x + 4 * k + 8, y], [x + 4 * k + dx + 10, y - dy], [x + 4 * k + dx + 10, y - dy + 9], [x + 4 * k + 14, y + 9], [x + 14, y + 9]], 'ombra') + g(hB, E.blocs(x, y - v * k, 4, 3, v, k)),
            i,
            j,
            s = '';
        // la base, a part: els 12 quadrats que ocupa
        for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) s += '<rect class="' + ((i + j) % 2 ? 'f1' : 'f0') + '" x="' + (272 + i * 17) + '" y="' + (128 + j * 17) + '" width="17" height="17"/>';
        return svg('escena', 360, 224, v + (v > 1 ? ' capes' : ' capa') + ' de 12 cubs d’un centímetre d’aresta', r + g(hA, s) + txt(306, 118, 'la base', 15) + txt(306, 200, '12 cm²', 15) + txt(x + 2 * k, y + 28, 'volum: ' + 12 * v + ' cm³', 16));
    };
    E.DADES.capes = function (v) {
        return { a: v, capes: v + (v > 1 ? ' capes' : ' capa'), V: 12 * v, valor: v + (v > 1 ? ' capes' : ' capa') };
    };

    /** Un metre cúbic i, en una punta, un cub d'1 dm d'aresta: 1 litre. */
    E.DIBUIX.metreCubic = function (hA, hB) {
        return svg('dib', 320, 132, 'Un cub d’un metre d’aresta dividit en mil cubs d’un decímetre d’aresta', g(hB, E.blocs(18, 32, 10, 10, 10, 7.6)) + txt(60, 128, '1 m³', 17) + txt(228, 48, '10 × 10 × 10', 17) + txt(228, 74, '= 1.000 cubs', 17) + txt(228, 100, 'd’1 litre', 17));
    };
    /** Un cub i un altre amb l'aresta el doble de llarga. */
    E.DIBUIX.dobleAresta = function (hA, hB) {
        return svg('dib', 320, 126, 'Un cub i un altre amb l’aresta el doble de llarga: l’àrea es multiplica per 4 i el volum, per 8', g(hB, E.blocs(18, 74, 1, 1, 1, 34)) + g(hB, E.blocs(92, 40, 2, 2, 2, 34)) + g(hA, txt(204, 58, 'àrea: × 4', 18, 'txt', 'start')) + txt(204, 90, 'volum: × 8', 18, 'txt', 'start'));
    };
    /** Un cub de 2 × 2 × 2 i una barra de 7 × 1 × 1. */
    E.DIBUIX.cubIbarra = function (hA, hB) {
        return svg('dib', 320, 128, 'Un cub de 8 centímetres cúbics de volum i 24 centímetres quadrats d’àrea, i una barra de 7 centímetres cúbics de volum i 30 centímetres quadrats d’àrea', g(hB, E.blocs(26, 30, 2, 2, 2, 25)) + txt(62, 102, '8 cm³', 16) + txt(62, 122, '24 cm²', 16) + g(hB, E.blocs(126, 55, 7, 1, 1, 25)) + txt(220, 102, '7 cm³', 16) + txt(220, 122, '30 cm²', 16));
    };
    /** Un cub tallat en vuit. */
    E.DIBUIX.partir = function (hA, hB) {
        var r = g(hB, E.blocs(22, 40, 2, 2, 2, 30)) + cam('M124 66 h26 m-8 -7 l8 7 l-8 7', 'marca-text buida'),
            i,
            j,
            c;
        for (j = 0; j < 2; j++) for (c = 1; c >= 0; c--) for (i = 0; i < 2; i++) r += g(hB, E.blocs(172 + i * 44 + (1 - j) * 19, 30 + c * 44 - (1 - j) * 16, 1, 1, 1, 28));
        return svg('dib', 320, 122, 'Un cub i els vuit cubs petits que surten de tallar-lo', r);
    };
    /** La unitat d'àrea i la unitat de volum. */
    E.DIBUIX.quadratIcub = function (hA, hB) {
        return svg(
            'rel', 320, 176, 'Un quadrat d’un centímetre de costat, que té un centímetre quadrat d’àrea, i un cub d’un centímetre d’aresta, que té un centímetre cúbic de volum',
            g(hA, '<rect class="f0" x="48" y="40" width="74" height="74"/>') + txt(85, 134, '1 cm', 15) + txt(41, 82, '1 cm', 15, 'txt', 'end') + txt(85, 166, 'àrea: 1 cm²', 17) + g(hB, E.blocs(194, 40, 1, 1, 1, 74)) + txt(231, 134, '1 cm', 15) + txt(286, 116, '1 cm', 15, 'txt', 'start') + txt(187, 82, '1 cm', 15, 'txt', 'end') + txt(242, 166, 'volum: 1 cm³', 17)
        );
    };
});
