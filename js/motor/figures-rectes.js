/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/motor/figures-rectes.js
 * ROL: Els dibuixos de rectes i angles: rectes perpendiculars i secants. La recta que parla
 *      té color, i la recta amb què es compara sempre és grisa.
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
    var n = E.n, pol = E.pol, lin = E.lin, cam = E.cam, cer = E.cer, txt = E.txt, g = E.g, svg = E.svg, RAD = E.RAD, taca = E.taca;

    // ── Peces comunes ────────────────────────────────────────────────────────
    /** El punt que és a distància r de p en la direcció de f graus (0, a la dreta; 90, a dalt). */
    function al(p, r, f) {
        return [p[0] + r * Math.cos(f * RAD), p[1] - r * Math.sin(f * RAD)];
    }
    function rect(x, y, a, b) {
        return [[x, y], [x + a, y], [x + a, y + b], [x, y + b]];
    }
    /** Una recta (el tros que es veu): passa per p i va en la direcció de f graus. */
    function recta(p, r, f, cl) {
        return lin(al(p, r, f + 180), al(p, r, f), cl);
    }
    function arc(p, r, de, fins, cl) {
        var a = al(p, r, de),
            b = al(p, r, fins);
        return cam('M' + n(a[0]) + ' ' + n(a[1]) + ' A' + r + ' ' + r + ' 0 ' + (fins - de > 180 ? 1 : 0) + ' 0 ' + n(b[0]) + ' ' + n(b[1]), cl);
    }
    /** El sector d'un angle: vèrtex p, radi r, de la direcció «de» a la direcció «fins» (en graus, cap a l'esquerra). */
    function sector(p, r, de, fins, cl) {
        var a = al(p, r, de),
            b = al(p, r, fins);
        return cam('M' + n(p[0]) + ' ' + n(p[1]) + ' L' + n(a[0]) + ' ' + n(a[1]) + ' A' + r + ' ' + r + ' 0 ' + (fins - de > 180 ? 1 : 0) + ' 0 ' + n(b[0]) + ' ' + n(b[1]) + 'Z', cl);
    }
    /** Els graus d'un angle, al mig del seu sector i a distància r del vèrtex. */
    function graus(p, r, de, fins, mida, cl) {
        var q = al(p, r, (de + fins) / 2);
        return txt(q[0], q[1] + mida * 0.36, fins - de + '°', mida, cl);
    }
    /** Marca d'angle recte al punt p, entre les direccions f i f + 90. */
    function recte(p, r, f, cl) {
        return '<polyline class="' + cl + '" points="' + E.punts([al(p, r, f), al(p, r * Math.SQRT2, f + 45), al(p, r, f + 90)]) + '"/>';
    }
    /** Una distància, amb una ratlleta a cada extrem. */
    function fletxa(x, y) {
        return lin([x - 11, y], [x + 7, y], 'marca-text') + cam('M' + (x + 2) + ' ' + (y - 6) + ' L' + (x + 9) + ' ' + y + ' L' + (x + 2) + ' ' + (y + 6), 'marca-text buida');
    }

    // també les fan servir figures-angles.js, figures-rodons.js i figures-capacitat.js
    E.al = al;
    E.arc = arc;
    E.sector = sector;
    E.fletxa = fletxa;

    // ══ Rectes perpendiculars i secants ══════════════════════════════════════
    var T = 11; // la recta grisa no és horitzontal: «perpendicular» no vol dir «vertical»
    /** On va el text d'un angle de a graus perquè no toqui les rectes. */
    function lluny(a) {
        return a <= 15 ? 122 : a <= 30 ? 84 : a <= 45 ? 66 : a <= 60 ? 56 : 48;
    }
    function creu(nom, a) {
        return function (h, nu) {
            var p = [108, 95],
                s = recta(p, 84, T, 'seg prim'),
                q = recta(p, 74, T + a, 'seg'),
                r = taca(s + q, 6) + g('h-gris', s) + g(h, q);
            if (!nu) [[T, T + a], [T + a, T + 180], [T + 180, T + a + 180], [T + a + 180, T + 360]].forEach(function (w) {
                r += a === 90 ? recte(p, 17, w[0], 'marca-text buida prima') + graus(p, 45, w[0], w[1], 15) : graus(p, w[1] - w[0] < 90 ? 57 : 40, w[0], w[1], 15);
            });
            return svg('gran', 220, 190, nom, r);
        };
    }
    E.GRAN.perpendicular = creu('Una recta perpendicular a la recta grisa: formen quatre angles de 90°', 90);
    E.GRAN.secant = creu('Una recta secant a la recta grisa: formen dos angles de 50° i dos de 130°', 50);
    E.GRAN.parallela = function (h) {
        var s = recta([108, 124], 84, T, 'seg prim'),
            q = recta([108, 66], 84, T, 'seg');
        return svg('gran', 220, 190, 'Una recta paral·lela a la recta grisa: no es tallen', taca(s + q, 6) + g('h-gris', s) + g(h, q));
    };
    function creueta(a) {
        return g('h-gris', recta([36, 36], 32, T, 'seg prim')) + recta([36, 36], 30, T + a, 'seg');
    }
    E.MINI.perpendicular = creueta(90);
    E.MINI.secant = creueta(50);

    /** Una recta que gira al voltant d'un punt de la recta grisa. v: l'angle que formen. */
    E.REPTE.gira = function (v, hA, hB) {
        var p = [180, 108],
            fet = v === 90,
            h = fet ? hA : hB,
            r = g('h-gris', recta(p, 150, 6, 'seg prim')),
            W = [[6, 6 + v], [6 + v, 186], [186, 186 + v], [186 + v, 366]];
        r += g(h, W.map(function (w, i) { return sector(p, 30, w[0], w[1], i % 2 ? 'fp' : 'f2'); }).join(''));
        r += g('h-gris', recta(p, 150, 6, 'seg prim')) + g(h, recta(p, 96, 6 + v, 'seg'));
        W.forEach(function (w) { r += graus(p, lluny(w[1] - w[0]), w[0], w[1], 17); });
        return svg('escena', 360, 216, 'Una recta que talla la recta grisa: formen dos angles de ' + v + '° i dos de ' + (180 - v) + '°', r + g(h, cer(p[0], p[1], 6, 'cargol')));
    };
    E.DADES.gira = function (v) {
        return { a: Math.min(v, 180 - v), b: Math.max(v, 180 - v), valor: v + '°' };
    };

    /** Dues rectes que es tallen: 50° i 130° formen un angle pla, i es repeteixen a l'altra banda. */
    E.DIBUIX.quatreAngles = function (hA, hB) {
        var p = [160, 88],
            W = [[0, 50], [50, 180], [180, 230], [230, 360]];
        return svg(
            'dib', 320, 146, 'Dues rectes que es tallen formen angles de 50°, 130°, 50° i 130°. Un angle de 50° i un de 130°, junts, formen un angle de 180°',
            g(hB, W.map(function (w, i) { return sector(p, i % 2 ? 34 : 44, w[0], w[1], i % 2 ? 'fp' : 'f2'); }).join('')) + g('h-gris', recta(p, 140, 0, 'seg prim')) + g(hB, recta(p, 66, 50, 'seg prim')) +
                graus(p, 61, 0, 50, 15) + graus(p, 40, 50, 180, 15) + graus(p, 61, 180, 230, 15) + graus(p, 40, 230, 360, 15) + arc(p, 80, 2, 178, 'marca-text buida prima') + txt(80, 32, '180°', 16)
        );
    };
    /** Talla el polígon P amb la recta que passa per a en la direcció f; en torna el tros de l'esquerra (s = 1) o el de la dreta (s = -1). */
    function mitja(P, a, f, s) {
        var u = [Math.cos(f * RAD), -Math.sin(f * RAD)],
            r = [];
        function costat(p) {
            return -s * (u[0] * (p[1] - a[1]) - u[1] * (p[0] - a[0]));
        }
        P.forEach(function (p, i) {
            var z = P[(i + 1) % P.length],
                c = costat(p),
                d = costat(z);
            if (c >= 0) r.push(p);
            if (c * d < 0) r.push([p[0] + ((z[0] - p[0]) * c) / (c - d), p[1] + ((z[1] - p[1]) * c) / (c - d)]);
        });
        return r;
    }
    /** El simètric de cada punt respecte de la recta que passa per a en la direcció f: on cau quan es doblega el paper. */
    function plega(P, a, f) {
        var u = [Math.cos(f * RAD), -Math.sin(f * RAD)];
        return P.map(function (p) {
            var t = (p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1];
            return [2 * (a[0] + t * u[0]) - p[0], 2 * (a[1] + t * u[1]) - p[1]];
        });
    }
    /** Un full doblegat dues vegades: el segon plec porta el primer a sobre d'ell mateix. */
    E.DIBUIX.dosPlecs = function (hA, hB) {
        var f = 12,
            w = 78,
            h = 104,
            y = 10;
        function full(x) {
            return rect(x, y, w, h);
        }
        function centre(x) {
            return [x + w / 2 - 5, y + h / 2 + 4];
        }
        function plec(x, d) {
            var P = full(x),
                c = centre(x),
                Q = mitja(P, c, d, 1).filter(function (p) { return !P.some(function (z) { return z[0] === p[0] && z[1] === p[1]; }); });
            return lin(Q[0], Q[1], 'eix');
        }
        // el full doblegat: la meitat de dalt cau a sobre de la de baix i, després, la de l'esquerra a sobre de la de la dreta
        var a = 98,
            c = centre(a),
            baix = mitja(full(a), c, f, -1),
            dalt = plega(mitja(full(a), c, f, 1), c, f),
            capes = [mitja(baix, c, f + 90, -1), mitja(dalt, c, f + 90, -1), plega(mitja(baix, c, f + 90, 1), c, f + 90), plega(mitja(dalt, c, f + 90, 1), c, f + 90)];
        return svg(
            'dib', 320, 126, 'Un full amb un plec, el mateix full doblegat dues vegades i el full obert, amb dos plecs que formen quatre angles rectes',
            g(hA, pol(full(12), 'f2')) + plec(12, f) + fletxa(106, 62) + '<g transform="translate(0 -27)">' + g(hA, capes.map(function (P, i) { return pol(P, ['f1', 'f2', 'f1', 'f2'][i] + ' junt'); }).join('')) + recte(c, 11, f - 90, 'marca-text buida prima') + '</g>' + fletxa(214, 62) +
                g(hA, pol(full(232), 'f2')) + plec(232, f) + plec(232, f + 90) + recte(centre(232), 11, f, 'marca-text buida prima')
        );
    };
    /** Un carrer de 6 m d'ample: el camí perpendicular fa 6 m, i el que forma 30° amb la vorera en fa 12. */
    E.DIBUIX.carrer = function (hA, hB) {
        var k = 14.5,
            y = 112,
            a = [56, y],
            b = [122, y],
            q = al(b, 12 * k, 30);
        return svg(
            'dib', 320, 138, 'Un carrer de 6 metres d’ample. Un camí perpendicular a la vorera fa 6 metres; un camí que forma un angle de 30° amb la vorera en fa 12',
            g('h-gris', '<rect class="fp" x="0" y="' + (y - 6 * k) + '" width="320" height="' + 6 * k + '"/>' + lin([0, y], [320, y], 'barra gran') + lin([0, y - 6 * k], [320, y - 6 * k], 'barra gran')) +
                g(hA, lin(a, [a[0], y - 6 * k], 'seg prim')) + recte([a[0], y - 4], 12, 0, 'marca-text buida prima') + txt(a[0] - 9, y - 38, '6 m', 16, 'txt', 'end') +
                g(hB, lin(b, q, 'seg prim')) + arc([b[0], y - 3], 36, 0, 28, 'marca-text buida prima') + txt(b[0] + 58, y - 10, '30°', 15) + txt(b[0] + 58, y - 62, '12 m', 16)
        );
    };
    E.DIBUIX.dinsSecants = function (hA, hB) {
        function c(x, y, a, t, r, cl) {
            return g('h-gris', recta([x, y], r, t, 'traç mig')) + recta([x, y], r, t + a, 'traç mig ' + cl);
        }
        return E.dins(hA, hB, 'Dins del grup de les rectes secants hi ha el grup de les rectes perpendiculars', 'secants', 'perpendiculars', c(48, 78, 40, 10, 32, '') + c(120, 66, 125, -20, 26, '') + c(54, 140, 150, 30, 26, '') + c(124, 130, 60, 60, 30, ''), c(204, 112, 90, 11, 26, '') + c(258, 98, 90, 45, 18, '') + c(270, 134, 90, 75, 15, ''));
    };
    /** Una escala de mà: els travessers són perpendiculars al mateix muntant i paral·lels entre ells. Al vèrtex d'un cub, tres arestes perpendiculars dues a dues. */
    E.DIBUIX.escala = function (hA, hB) {
        var r = '';
        [24, 46, 68, 90].forEach(function (y, i) { r += g(i === 1 || i === 2 ? hA : 'h-gris', lin([62, y], [118, y], i === 1 || i === 2 ? 'seg prim' : 'traç mig')); });
        return svg(
            'dib', 320, 136, 'Una escala de mà: dos travessers perpendiculars al mateix muntant són paral·lels. Un cub amb tres arestes que surten d’un vèrtex, perpendiculars entre elles',
            g('h-gris', lin([58, 6], [58, 108], 'barra gran') + lin([122, 6], [122, 108], 'barra gran')) + r + txt(90, 130, 'en un full', 15) +
                g('h-gris', g('feble', E.caixa(196, 38, 66, 66, 30, 28))) + g(hA, lin([262, 38], [262, 104], 'seg prim') + lin([262, 38], [196, 38], 'seg prim') + lin([262, 38], [292, 10], 'seg prim')) + cer(262, 38, 5, 'guia-punt') + txt(240, 130, 'a l’espai', 15)
        );
    };
    /** Les agulles, a les 3 en punt i a les 3 i 33 minuts (3 h i 360/11 min): totes dues vegades formen un angle recte. */
    E.DIBUIX.rellotge = function (hA, hB) {
        function un(x, min, peu) {
            var p = [x, 62],
                m = 90 - 6 * min,
                h = 90 - 30 * (3 + min / 60),
                s = '';
            for (var i = 0; i < 12; i++) s += lin(al(p, i % 3 ? 47 : 43, 30 * i), al(p, 51, 30 * i), 'marca-text' + (i % 3 ? ' prima' : ''));
            return cer(p[0], p[1], 56, 'esfera') + s + recte(p, 12, min ? m : h, 'marca-text buida prima') + g('h-gris', lin(p, al(p, 29, h), 'seg prim')) + g(hA, lin(p, al(p, 43, m), 'seg prim')) + cer(p[0], p[1], 5, 'guia-punt') + txt(x, 138, peu, 16);
        }
        return svg('dib', 320, 146, 'Un rellotge a les 3 en punt i un altre a les 3 i 33 minuts, aproximadament. En tots dos, les agulles formen un angle recte', un(86, 0, 'les 3 en punt') + un(234, 360 / 11, 'quasi les 3 i 33'));
    };
});
