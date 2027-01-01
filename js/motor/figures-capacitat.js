/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/motor/figures-capacitat.js
 * ROL: Els dibuixos de la parella «Volum i capacitat». El color del volum és el de tot el que
 *      ocupa un cos; el de la capacitat, el del que hi ha a dins.
 * ARQUITECTURA: Una funció que rep les peces de js/motor/figures.js (E) i hi afegeix les
 *      seves figures grans (GRAN), les icones (MINI), els reptes (REPTE i DADES) i els dibuixos
 *      (DIBUIX). Funcions pures, sense atributs style. Script clàssic; amb Node, s'exporta (tests).
 * DEPENDÈNCIES: js/motor/figures.js, js/motor/figures-plana.js, js/motor/figures-rectes.js i js/motor/figures-rodons.js (es carreguen abans).
 * ============================================================================
 */
(function (arrel, f) {
    'use strict';
    if (typeof module === 'object' && module.exports) module.exports = f;
    else arrel.Figures.afegeix(f);
})(typeof self !== 'undefined' ? self : this, function (E) {
    'use strict';
    var n = E.n, pol = E.pol, lin = E.lin, cam = E.cam, cer = E.cer, ell = E.ell, txt = E.txt, g = E.g, svg = E.svg, caixa = E.caixa, coma = E.coma;

    // ── Peces comunes ────────────────────────────────────────────────────────
    var FORA = 12; // la capsa fa 12 cm d'aresta per fora
    function rect(x, y, a, b, cl, r) {
        return '<rect class="' + cl + '" x="' + n(x) + '" y="' + n(y) + '" width="' + n(a) + '" height="' + n(b) + '"' + (r ? ' rx="' + r + '"' : '') + '/>';
    }
    /** 1728 → «1.728» */
    function milers(x) {
        return String(x).replace(/\B(?=(\d{3})+$)/g, '.');
    }
    /**
     * La capsa partida per la meitat: la cara del davant és el tall, i s'hi veuen les parets (gruix t, en cm) i la sorra de dins.
     * (x, y): cantonada de dalt a l'esquerra; k: píxels per centímetre; h: el color de les parets; s: el de la sorra.
     */
    function tallada(x, y, k, t, h, s) {
        var a = FORA * k,
            d = [(FORA / 2) * k * 0.42, (FORA / 2) * k * 0.36],
            b = (FORA - 2 * t) * k;
        return (
            g(h, pol([[x, y], [x + d[0], y - d[1]], [x + a + d[0], y - d[1]], [x + a, y]], 'f1') + pol([[x + a, y], [x + a + d[0], y - d[1]], [x + a + d[0], y + a - d[1]], [x + a, y + a]], 'f3') + rect(x, y, a, a, 'f0')) +
            g(s, rect(x + t * k, y + t * k, b, b, 'f2'))
        );
    }

    // ══ Les figures grans ════════════════════════════════════════════════════
    // La mateixa capsa a totes dues: 12 cm per fora, 10 cm per dins
    E.GRAN.volumCapsa = function (h, nu) {
        var a = 102,
            x = 44,
            y = 58,
            d = [44, 37];
        return svg(
            'gran', 220, 190, 'Una capsa tancada, amb forma de cub, que per fora fa 12 centímetres d’aresta',
            pol([[x + 10, y + a], [x + a, y + a], [x + a + d[0], y + a - d[1]], [x + a + d[0], y + a - d[1] + 10], [x + a + 12, y + a + 10], [x + 18, y + a + 10]], 'ombra') + g(h, caixa(x, y, a, a, d[0], d[1]) + lin([x, y + 17], [x + a, y + 17], 'junta') + lin([x + a, y + 17], [x + a + d[0], y + 17 - d[1]], 'junta')) +
                (nu ? '' : txt(x + a / 2, y + a + 19, '12 cm', 15) + txt(x - 6, y + a / 2 + 5, '12 cm', 15, 'txt', 'end').replace('x="38"', 'x="40"') + txt(x + a + 28, y + a - 4, '12 cm', 15, 'txt', 'start'))
        );
    };
    E.GRAN.capacitatCapsa = function (h, nu) {
        var k = 9.6,
            x = 38,
            y = 46;
        return svg(
            'gran', 220, 190, 'La mateixa capsa, partida per la meitat: per dins fa 10 centímetres d’aresta',
            pol([[x + 8, y + 12 * k], [x + 12 * k, y + 12 * k], [x + 12 * k + 24, y + 12 * k - 21], [x + 12 * k + 24, y + 12 * k - 11], [x + 12 * k + 9, y + 12 * k + 9], [x + 16, y + 12 * k + 9]], 'ombra') + tallada(x, y, k, 1, 'h-gris', h) +
                (nu ? '' : txt(x + 6 * k, y + 6 * k + 6, '10 cm', 17, 'txt-fosc') + lin([x + k + 3, y + 7.6 * k], [x + 11 * k - 3, y + 7.6 * k], 'cota-fosca'))
        );
    };
    E.MINI.volumCapsa = caixa(8, 25, 40, 40, 16, 15) + lin([8, 33], [48, 33], 'junta') + lin([48, 33], [64, 18], 'junta');
    E.MINI.capacitatCapsa = tallada(8, 21, 3.7, 1.9, 'h-gris', '');

    // ══ El repte ═════════════════════════════════════════════════════════════
    /** La capsa no canvia per fora (12 cm). v: el gruix de les parets, en cm. */
    E.REPTE.parets = function (v, hA, hB) {
        var k = 13.4,
            x = 46,
            y = 40,
            b = FORA - 2 * v,
            c = E.DADES.parets(v);
        return svg(
            'escena', 360, 236, 'Una capsa partida per la meitat: per fora fa 12 centímetres i les parets fan ' + coma(v) + ' centímetres de gruix. Per dins fa ' + b + ' centímetres',
            pol([[x + 10, y + 12 * k], [x + 12 * k, y + 12 * k], [x + 12 * k + 34, y + 12 * k - 29], [x + 12 * k + 34, y + 12 * k - 19], [x + 12 * k + 12, y + 12 * k + 10], [x + 18, y + 12 * k + 10]], 'ombra') + tallada(x, y, k, v, hA, hB) +
                txt(x + 6 * k, y + 6 * k + 6, b + ' cm', b > 5 ? 18 : 15, 'txt-fosc') + lin([x + v * k + 3, y + 6 * k + 16], [x + (12 - v) * k - 3, y + 6 * k + 16], 'cota-fosca') +
                txt(x + 6 * k, y + 12 * k + 26, '12 cm', 16) + txt(256, 104, 'volum', 15, 'txt', 'start') + txt(256, 123, '1.728 cm³', 16, 'txt', 'start') + txt(256, 160, 'capacitat', 15, 'txt', 'start') + txt(256, 179, c.V + ' cm³', 16, 'txt', 'start')
        );
    };
    E.DADES.parets = function (v) {
        var b = FORA - 2 * v;
        return { a: coma(v), b: b, V: milers(b * b * b), valor: coma(v) + ' cm' };
    };

    // ══ Solapes, endevinalles i relació ══════════════════════════════════════
    /** Una maleta de cabina: 55 cm × 40 cm × 20 cm per fora. */
    E.DIBUIX.maleta = function (hA, hB) {
        var k = 1.95,
            w = 40 * k,
            h = 55 * k,
            x = 52,
            y = 36,
            d = [20 * k * 0.62, 20 * k * 0.5];
        return svg(
            'dib', 320, 176, 'Una maleta que per fora fa 55 per 40 per 20 centímetres. El volum és de 44 litres, i la capacitat és més petita',
            ell(108, 149, 66, 8, 'ombra') + cam('M' + (x + 26) + ' ' + (y - 6) + ' V12 H' + (x + 62) + ' V' + (y - 6), 'marca-text buida') + g(hA, caixa(x, y, w, h, d[0], d[1]) + [0.25, 0.5, 0.75].map(function (t) { return lin([x + t * w, y + 9], [x + t * w, y + h - 9], 'junta'); }).join('')) +
                cer(x + 12, y + h + 5, 5.5, 'punt-text') + cer(x + w - 10, y + h + 5, 5.5, 'punt-text') + cer(x + w + d[0] - 6, y + h - d[1] + 6, 5, 'punt-text') +
                txt(x - 7, y + h / 2 + 5, '55 cm', 15, 'txt', 'end') + txt(x + w / 2, y + h + 26, '40 cm', 15) + txt(x + w + 20, y + h + 6, '20 cm', 15, 'txt', 'start') +
                g(hA, cer(200, 42, 8, 'f0')) + txt(214, 47, 'volum:', 15, 'txt', 'start') + txt(214, 66, '44 litres', 15, 'txt', 'start') + g(hB, cer(200, 92, 8, 'f0')) + txt(214, 97, 'capacitat:', 15, 'txt', 'start') + txt(214, 116, 'més petita', 15, 'txt', 'start')
        );
    };
    /** El perfil d'una nina russa de 100 d'altura: un cos arrodonit i un cap rodó. t: quant s'aprima, perquè el buit de dins segueixi la mateixa forma. */
    function nina(z, t) {
        var cos = z < 34 ? 28 + 5 * Math.sin((z / 34) * (Math.PI / 2)) : z < 72 ? 24 + 9 * Math.cos(((z - 34) / 38) * Math.PI) : 0,
            q = 21 - t,
            cap = Math.abs(z - 79) < q ? Math.sqrt(q * q - (z - 79) * (z - 79)) : 0;
        return Math.max(cos - t, cap, 0);
    }
    function contorn(x, y, k, t) {
        for (var z = t, l = []; z <= 100 - t; z += 1) l.push([nina(z, t), z]);
        return l.map(function (p) { return [x + p[0] * k, y - p[1] * k]; }).concat(l.reverse().map(function (p) { return [x - p[0] * k, y - p[1] * k]; }));
    }
    /** Dues nines russes: la gran, partida per la meitat, amb el buit de dins; la petita, sencera. */
    E.DIBUIX.nines = function (hA, hB) {
        function cara(x, y, k) {
            return cer(x, y - 78 * k, 14 * k, 'plat-clar') + cer(x - 5 * k, y - 79 * k, 1.8 * k, 'punt-fosc') + cer(x + 5 * k, y - 79 * k, 1.8 * k, 'punt-fosc') + cam('M' + n(x - 4.4 * k) + ' ' + n(y - 73 * k) + ' q' + n(4.4 * k) + ' ' + n(3.6 * k) + ' ' + n(8.8 * k) + ' 0', 'somriure');
        }
        return svg(
            'dib', 320, 176, 'Una nina russa gran, partida per la meitat, amb el buit de dins, i una nina petita. El volum de la petita és més petit que la capacitat de la gran',
            ell(92, 148, 58, 9, 'ombra') + g('h-gris', pol(contorn(86, 146, 1.42, 0), 'f0')) + g(hB, pol(contorn(86, 146, 1.42, 4.5), 'f2')) + txt(86, 112, 'capacitat', 14, 'txt-fosc') +
                ell(238, 148, 36, 7, 'ombra') + g(hA, pol(contorn(234, 146, 0.86, 0), 'f0')) + cara(234, 146, 0.86) + txt(234, 125, 'volum', 13, 'txt-clar') + txt(86, 170, 'la nina gran', 15) + txt(234, 170, 'la nina petita', 15)
        );
    };
    /** Una ampolla de mig litre feta amb 150 cm³ de vidre, enfonsada en una galleda plena: tancada, surten 650 cm³ d'aigua; oberta, 150 cm³. */
    E.DIBUIX.galledes = function (hA, hB) {
        function una(x, tancada, v, nom) {
            var y = 34,
                b = 118, // el fons de la galleda
                r = '',
                e = 0.115; // píxels per cm³ a la gerra
            // la galleda, plena d'aigua fins a dalt
            r += g('h-mar', pol([[x + 3, y + 2], [x + 81, y + 2], [x + 73, b - 3], [x + 11, b - 3]], 'f2'));
            // l'ampolla
            r += g('h-verd', cam('M' + (x + 35) + ' 46 V60 C' + (x + 35) + ' 68 ' + (x + 27) + ' 68 ' + (x + 27) + ' 77 V108 H' + (x + 57) + ' V77 C' + (x + 57) + ' 68 ' + (x + 49) + ' 68 ' + (x + 49) + ' 60 V46', tancada ? 'vidre buit' : 'vidre ple')) + (tancada ? g('h-vermell', rect(x + 33, 40, 18, 8, 'f0', 2)) : '');
            r += cam('M' + x + ' ' + y + ' L' + (x + 9) + ' ' + b + ' H' + (x + 75) + ' L' + (x + 84) + ' ' + y, 'marca-text buida');
            // la gerra amb l'aigua que ha sortit
            r += g('h-mar', rect(x + 104, b - v * e, 34, v * e, 'f1')) + cam('M' + (x + 104) + ' ' + (b - 84) + ' V' + b + ' H' + (x + 138) + ' V' + (b - 84), 'marca-text buida prima') + txt(x + 121, b + 18, v + ' cm³', 14);
            return r + txt(x + 42, b + 18, nom, 14);
        }
        return svg('dib', 320, 146, 'Una ampolla tancada i una ampolla oberta, enfonsades en dues galledes plenes. Amb la tancada surten 650 centímetres cúbics d’aigua; amb l’oberta, 150', una(6, true, 650, 'tancada') + una(172, false, 150, 'oberta'));
    };
    /** Tres capses iguals per fora, amb les parets cada vegada més primes. */
    E.DIBUIX.paretsPrimes = function (hA, hB) {
        return svg(
            'dib', 320, 148, 'Tres capses iguals per fora, amb un volum de 1.728 centímetres cúbics. Com més primes són les parets, més gran és la capacitat: 216, 1.000 i 1.331 centímetres cúbics',
            [3, 1, 0.5].map(function (t, i) {
                var x = 14 + i * 104;
                return tallada(x, 40, 6, t, hA, hB) + txt(x + 40, 132, E.DADES.parets(t).V + ' cm³', 15);
            }).join('') + txt(160, 14, 'volum: 1.728 cm³', 15)
        );
    };
    /** Una bola de ferro massissa, que només té volum, i una nevera oberta. */
    E.DIBUIX.bolaInevera = function (hA, hB) {
        return svg(
            'rel', 320, 176, 'Una bola de ferro massissa, que té volum però no té capacitat, i una nevera oberta: la capacitat és el que hi cap a dins',
            ell(86, 138, 52, 9, 'ombra') + g(hA, E.bola(80, 86, 52)) + txt(80, 168, 'volum', 17) + ell(238, 146, 62, 8, 'ombra') +
                g('h-gris', rect(200, 14, 70, 130, 'f0', 7)) + g(hB, rect(207, 21, 56, 78, 'f2', 3) + rect(207, 105, 56, 32, 'f2', 3)) + [47, 73].map(function (y) { return lin([207, y], [263, y], 'prestatge'); }).join('') +
                g('h-verd', cam('M215 47 v-13 l3 -5 v-4 h6 v4 l3 5 v13Z', 'f0')) + g('h-vermell', cer(240, 66, 6.5, 'f0') + cer(253, 66, 6.5, 'f0')) + g('h-blau', rect(238, 31, 13, 16, 'f0')) + g('h-taronja', rect(214, 84, 22, 15, 'f0', 2)) + g('h-verd', cer(250, 92, 7, 'f0')) +
                g('h-gris', pol([[270, 18], [300, 6], [300, 152], [270, 140]], 'f2') + lin([293, 60], [293, 92], 'pal')) + txt(238, 168, 'capacitat', 17)
        );
    };
});
