/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/ui/explica.js
 * ROL: El mode «Explica»: les dues figures es queixen que sempre les confonen, l'alumne
 *      els diu com les distingeix i elles contesten. La solució no es regala: només després
 *      de tres frases que no ho expliquen es pot veure la dels llibres de text. No hi ha nota.
 * ARQUITECTURA: Script clàssic (window.Explica). st = { text, intents, darrera, r, model,
 *      comparat, fet } (app.js el guarda); intents compta les frases diferents que no ho
 *      expliquen. Tot el que escriu l'alumne passa per Comu.esc.
 * DEPENDÈNCIES: Resposta, Figures, Textos, Comu
 * ============================================================================
 */
(function () {
    'use strict';
    var T = window.Textos,
        C = window.Comu,
        F = window.Figures,
        COPS = 3; // frases que no ho expliquen abans d'oferir la solució

    /** Una rèplica: qui parla (la seva icona) i la bafarada. */
    function diu(p, qui, contingut, cl) {
        var a = qui === 'B' ? '' : F.mini(p.A.mini, p.A.to),
            b = qui === 'A' ? '' : F.mini(p.B.mini, p.B.to),
            nom = qui === 'AB' ? T.tots(p, T.mira.comuns) : (qui === 'A' ? p.A : p.B).El;
        return '<div class="replica' + (cl || '') + '"><span class="cara' + (qui === 'AB' ? ' dues' : '') + '">' + a + b + '</span><div class="bafarada"><span class="sr">' + nom + ': </span>' + contingut + '</div></div>';
    }

    function html(p, st, adreca) {
        var E = T.explica,
            r = st.r,
            h =
                diu(p, 'AB', '<h2 class="endevinalla">' + E.titol + '</h2>', ' primera') +
                '<div class="meva"><label class="sr" for="frase">' + E.camp + '</label><textarea id="frase" class="frase" rows="3" maxlength="400" autocomplete="off" placeholder="' + E.buit + '">' + C.esc(st.text) + '</textarea>' +
                '<button type="button" class="btn ple" data-digues aria-describedby="contesta">' + E.digues + '</button></div><div id="contesta">';
        if (r) {
            h += window.Resposta.conversa(p, r, st.intents, T)
                .map(function (x) {
                    return diu(p, x.qui, '<p>' + C.net(x.diu) + '</p>');
                })
                .join('');
            if (r.faltes.length) h += '<p class="nota">' + T.omple(E.escriptura, { l: r.faltes.join(', ') }) + '</p>';
            if (st.model) h += diu(p, 'AB', '<p>' + E.model + '</p><p class="model">' + C.net(p.explica.model) + '</p>', ' ultima');
            if (st.comparat) h += diu(p, 'AB', '<p>' + E.comparat + '</p>');
            h += '<div class="accions">';
            if (r.ver !== 'be' && !st.model && st.intents >= COPS) h += '<button type="button" class="btn" data-model>' + E.solucio + '</button>';
            else if (st.model && !st.comparat) h += '<button type="button" class="btn" data-igual="si">' + E.si + '</button><button type="button" class="btn" data-igual="no">' + E.reescric + '</button>';
            if (st.fet) h += '<a class="btn" href="' + adreca({}) + '" data-inici>' + E.altraParella + '</a>';
            h += '</div>';
        }
        return '<div class="conversa">' + h + '</div></div>';
    }

    window.Explica = { html: html };
})();
