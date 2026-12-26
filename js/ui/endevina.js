/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/ui/endevina.js
 * ROL: El mode «Endevina»: una veu darrere del teló diu què és («Tinc dues bases iguals.
 *      Qui soc?») i l'alumne toca qui creu que parla. El teló s'obre, surt qui parlava i
 *      explica per què. L'últim acte, si la parella en té, és una curiositat. No hi ha nota ni
 *      comptador, però ha de quedar clar de seguida com ha anat: el teló s'obre de tres maneres.
 *        Sí        de bat a bat i amb tota la llum
 *        Gairebé   a mitges: ha dit un dels dos i eren tots dos, o a l'inrevés
 *        No        s'aixeca, i qui havia triat l'alumne diu «Jo no!» (ho diu la figura, no el
 *                  web; l'escenari no es queda mai a les fosques: equivocar-se no es castiga)
 * ARQUITECTURA: Script clàssic (window.Endevina). st = { i, tria, oberta } (app.js el
 *      guarda); tria és null mentre el teló és tancat; oberta, el de l'últim acte. Qui parla
 *      ho diu Taula.solucio, i com ha anat, Taula.resultat.
 * DEPENDÈNCIES: Taula, Figures, Textos, Comu
 * ============================================================================
 */
(function () {
    'use strict';
    var T = window.Textos,
        C = window.Comu,
        F = window.Figures,
        Ta = window.Taula;

    /** Els quatre que poden parlar, sota l'escenari. */
    function repartiment(p) {
        var a = F.mini(p.A.mini, p.A.to),
            b = F.mini(p.B.mini, p.B.to);
        return (
            '<div class="tries' + (C.llarg(p.A.nom) || C.llarg(p.B.nom) ? ' llargues' : '') + '">' +
            [
                [a, C.maj(p.A.nom)],
                [b, C.maj(p.B.nom)],
                [a + b, T.tots(p, T.endevina.tots)],
                [F.mini('algu', 'neutre'), T.endevina.altre],
            ]
                .map(function (x, i) {
                    return '<button type="button" class="tria" data-tria="' + i + '"><span class="tria-dib">' + x[0] + '</span><span>' + x[1] + '</span></button>';
                })
                .join('') +
            '</div>'
        );
    }
    function tresParaules() {
        return (
            '<div class="tries paraules">' +
            T.endevina.respostesSmm
                .map(function (x, i) {
                    return '<button type="button" class="tria" data-tria="' + i + '"><span>' + x + '</span></button>';
                })
                .join('') +
            '</div>'
        );
    }
    /** Qui surt a escena. Si l'endevinalla parla d'un cas especial (un hexàgon còncau), porta el seu dibuix (q.gran). */
    function gran(p, q, i) {
        var x = i === 3 ? q.altre : i ? p.B : p.A;
        return F.gran((i < 3 && q.gran) || x.gran, x.to, true);
    }
    function dita(t) {
        return '<span class="dita">' + t + '</span>';
    }
    /**
     * Què es veu quan s'obre el teló. fons: darrere del teló; davant: qui treu el cap.
     * 'si': tota la llum · 'mig': surt també qui faltava, o qui hi sobrava diu que ell no ·
     * 'no': qui havia triat l'alumne diu «Jo no!».
     */
    function acte(p, q, qui, tria, com) {
        var X = T.endevina,
            llum = com === 'si' ? F.llum() : '';
        if (q.smm) return { fons: llum + '<div class="actors dibuix">' + F.dibuix(q.dibuix, p.A.to, p.B.to) + '</div>', davant: '' };
        var surten = qui !== 2 ? [qui] : tria === 1 ? [1, 0] : [0, 1],
            fons =
                llum +
                '<div class="actors">' +
                surten
                    .map(function (i) {
                        return gran(p, q, i);
                    })
                    .join('') +
                '</div>';
        if (com === 'si') return { fons: fons, davant: '' };
        if (com === 'mig' && qui === 2) return { fons: fons, davant: '<div class="prosceni dalt">' + dita(X.joTambe) + '</div>' };
        // qui no parlava: el que ha triat l'alumne, o el que sobrava
        var y = com === 'mig' ? 1 - qui : tria,
            diu = y === 2 ? X.nosaltresNo : y < 2 && Ta.valor(p, q, y) === 'V' ? X.joNoSempre : X.joNo,
            cara = (y === 0 || y === 2 ? F.mini(p.A.mini, p.A.to) : '') + (y === 1 || y === 2 ? F.mini(p.B.mini, p.B.to) : '') + (y === 3 ? F.mini('algu', 'neutre') : '');
        return { fons: fons, davant: '<div class="prosceni">' + dita(diu) + '<span class="cares">' + cara + '</span></div>' };
    }
    /** «Sí, soc el con!» · «Gairebé: som tots dos!» · «No, soc el con!» */
    function esPresenta(p, q, qui, com) {
        var X = T.endevina,
            nom = qui === 3 ? q.altre.nom : (qui ? p.B : p.A).el,
            t = q.smm ? X.respostesSmm[qui] + '!' : qui === 2 ? T.tots(p, X.som) : T.omple(com === 'mig' ? X.nomes : X.soc, { x: nom });
        return T.omple(X[com], { x: t.charAt(0).toLowerCase() + t.slice(1) });
    }

    /** L'escena: la veu a dalt, el teló (a: el que es veu quan és obert) i, a sota, el públic. */
    function escena(veu, qui, a, com, public_) {
        return (
            '<div class="joc"><div class="veu"><div class="bafarada"><h2 class="endevinalla">' + C.net(veu) + '</h2>' + qui + '</div>' +
            '<div class="escenari' + (a ? ' obert ' + com : '') + '">' + (a ? a.fons : '') + F.telo() + (a ? a.davant : '') + '</div></div>' +
            '<div class="platea">' + public_ + '</div></div>'
        );
    }
    function ple(attr, text) {
        return '<button type="button" class="btn ple" ' + attr + '>' + text + '</button>';
    }

    /** Els botons amb què s'acaba el mode. */
    function acabat(per) {
        return '<div class="accions">' + ple('data-mode="explica" aria-describedby="' + per + '"', T.endevina.continua) + '<button type="button" class="btn" data-tornahi>' + T.endevina.torna + '</button></div>';
    }
    /** L'últim acte: una curiositat, sense res a endevinar. */
    function comiat(p, st) {
        var X = T.endevina,
            f = p.endevina.final;
        if (!st.oberta) return escena(f.p, '', null, '', ple('data-obre', X.obre));
        return escena(
            f.p, '', { fons: '<div class="actors dibuix">' + F.dibuix(f.dibuix, p.A.to, p.B.to) + '</div>', davant: '' }, '',
            '<div class="panell"><p id="per">' + C.net(f.r) + '</p>' + acabat('per') + '</div>'
        );
    }

    function html(p, st) {
        var X = T.endevina,
            l = p.endevina.endevinalles;
        if (st.i >= l.length) return comiat(p, st);
        var q = l[st.i],
            queden = l.length - st.i - 1;
        if (st.tria === null) return escena(q.diu, '<p class="qui' + (q.smm ? ' llarga' : '') + '" id="qui">' + (q.smm ? X.smm : X.qui) + '</p>', null, '', q.smm ? tresParaules() : repartiment(p));
        var qui = Ta.solucio(p, q),
            com = Ta.resultat(p, q, st.tria),
            to = q.smm || qui === 2 ? '' : ' ' + (qui === 3 ? q.altre.to : (qui ? p.B : p.A).to),
            t = esPresenta(p, q, qui, com);
        return escena(
            q.diu,
            '<p class="qui' + to + (t.length > 19 ? ' llarga' : '') + '" id="qui">' + t + '</p>',
            acte(p, q, qui, st.tria, com), com,
            '<div class="panell"><p id="per">' + C.net(q.per) + '</p>' + (queden || p.endevina.final ? ple('data-seguent aria-describedby="qui per"', queden > 1 ? X.unaAltra : queden ? X.ultima : X.acaba) : acabat('qui per')) + '</div>'
        );
    }

    window.Endevina = { html: html };
})();
