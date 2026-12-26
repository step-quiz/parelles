/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/motor/taula.js
 * ROL: El que es calcula a partir de la taula de trets d'una parella:
 *      - solucio(p, q): qui parla en una endevinalla d'«Endevina»
 *      - resultat(p, q, tria): si l'alumne l'ha endevinat ('si'), en part ('mig') o no ('no')
 *      - valor(p, q, i): si A (0) o B (1) ho compleix sempre (S), de vegades (V) o mai (N)
 *      - errors(p): incoherències de la taula (les proves la passen a cada parella)
 * ARQUITECTURA: Funcions pures. Script clàssic; amb Node, s'exporta (tests).
 *      Qui parla: 0 A · 1 B · 2 tots dos · 3 algú altre. En una de «Sempre, de vegades
 *      o mai?»: 0 sempre · 1 de vegades · 2 mai.
 * DEPENDÈNCIES: cap
 * ============================================================================
 */
(function (arrel, fabrica) {
    'use strict';
    var api = fabrica();
    if (typeof module === 'object' && module.exports) module.exports = api;
    else arrel.Taula = api;
})(typeof self !== 'undefined' ? self : this, function () {
    'use strict';

    function tret(p, id) {
        for (var i = 0; i < p.trets.length; i++) if (p.trets[i].id === id) return p.trets[i];
        return null;
    }
    /** Qui compleix sempre el tret: 0 A, 1 B, 2 tots dos, 3 cap. Amb nega, qui no el compleix mai («No soc mai…»). */
    function quiSempre(t, nega) {
        var a = t.val[0] === (nega ? 'N' : 'S'),
            b = t.val[1] === (nega ? 'N' : 'S');
        return a && b ? 2 : a ? 0 : b ? 1 : 3;
    }
    /** Si l'endevinalla cita un tret, la solució surt de la taula: no s'escriu a mà. */
    function solucio(p, q) {
        return q.smm ? q.ok : q.altre ? 3 : quiSempre(tret(p, q.tret), q.nega);
    }
    /** 'mig': ha dit un dels dos i eren tots dos, o ha dit tots dos i només era un. */
    function resultat(p, q, tria) {
        var qui = solucio(p, q);
        if (tria === qui) return 'si';
        if (q.smm || tria === 3 || qui === 3) return 'no';
        return tria === 2 || qui === 2 ? 'mig' : 'no';
    }
    /** Quan parla algú altre no hi ha cap tret de la taula: ho diu l'endevinalla (val), i si no, mai. */
    function valor(p, q, i) {
        var v = (q.tret ? tret(p, q.tret).val : q.val || ['N', 'N'])[i];
        return q.nega && v !== 'V' ? (v === 'S' ? 'N' : 'S') : v;
    }
    function errors(p) {
        var e = [],
            vist = {};
        function hiEs(id, on) {
            if (!tret(p, id)) e.push(on + ': no hi ha cap tret «' + id + '»');
        }
        p.trets.forEach(function (t) {
            if (vist[t.id]) e.push('tret repetit: ' + t.id);
            vist[t.id] = 1;
            if (!/^[SVN]$/.test(t.val[0]) || !/^[SVN]$/.test(t.val[1])) e.push(t.id + ': valor desconegut');
            // Si tot A és un B, el que B compleix sempre (o mai) també ho compleix sempre (o mai) A.
            if (p.inclusio && t.val[1] !== 'V' && t.val[0] !== t.val[1]) e.push(t.id + ': ' + p.B.nom + ' ' + t.val[1] + ', però ' + p.A.nom + ' ' + t.val[0]);
        });
        p.mira.cartes.forEach(function (c, i) {
            c.trets.forEach(function (id) {
                hiEs(id, 'targeta ' + (i ? 'B' : 'A'));
            });
        });
        p.mira.comuns.forEach(function (c) {
            hiEs(c.tret, 'comuns');
            var t = tret(p, c.tret);
            if (t && (t.val[0] !== 'S' || t.val[1] !== 'S')) e.push('comuns: «' + c.tret + '» no ho compleixen sempre tots dos');
        });
        p.endevina.endevinalles.forEach(function (q, i) {
            var on = 'endevinalla ' + (i + 1);
            if (!!q.tret + !!q.altre + !!q.smm !== 1) e.push(on + ': ha de portar un tret, algú altre o «smm», i només una de les tres coses');
            else if (q.tret) {
                hiEs(q.tret, on);
                if (tret(p, q.tret) && quiSempre(tret(p, q.tret), q.nega) === 3) e.push(on + ': cap dels dos no ho compleix sempre; cal dir qui és (altre)');
            } else if (q.altre && !(q.altre.nom && q.altre.gran && q.altre.to)) e.push(on + ': falta el nom, el dibuix o el to de qui parla');
            else if (q.altre && (valor(p, q, 0) === 'S' || valor(p, q, 1) === 'S')) e.push(on + ': si ho compleix sempre un dels dos, no pot parlar algú altre');
            else if (q.smm && [0, 1, 2].indexOf(q.ok) < 0) e.push(on + ': no té resposta');
            if (!q.per) e.push(on + ': no explica per què');
        });
        return e;
    }

    return { tret: tret, quiSempre: quiSempre, solucio: solucio, resultat: resultat, valor: valor, errors: errors };
});
