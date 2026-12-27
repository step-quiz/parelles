/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/ui/app.js
 * ROL: Decideix quina pantalla toca segons l'adreça, la pinta i n'atén els clics.
 * ARQUITECTURA: Una sola pàgina. Adreces:
 *      ?parella=con-cilindre#endevina   una parella i un mode (#mira, #endevina, #explica)
 *      ?parella=…&projector=1       «Mira» en gran, per a la pissarra
 *      ?curs=1eso                   només les parelles d'un curs
 *      ?bloc=espai                  només les d'un bloc
 *      Els enllaços són <a> de debò (es poden obrir en una pestanya nova); un clic
 *      normal canvia de pantalla sense tornar a carregar. Si el navegador no deixa
 *      canviar l'adreça (algun file://), funciona igual.
 * DEPENDÈNCIES: Llista, Mira, Endevina, Explica, Lector, Figures, Textos, Comu
 * ============================================================================
 */
(function () {
    'use strict';
    var T = window.Textos,
        C = window.Comu,
        MODES = Object.keys(T.modes),
        FLETXA = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 4 L7 12 L15 20"/></svg>',
        barra = document.getElementById('barra'),
        principal = document.getElementById('principal'),
        estats = {}, // el que passa a cada parella mentre la pàgina és oberta
        e; // { parella, mode, bloc, curs, projector }

    // ── Adreces ───────────────────────────────────────────────────────────────
    function te(o, k) {
        return Object.prototype.hasOwnProperty.call(o, k);
    }
    function llegeixAdreca() {
        var q = new URLSearchParams(location.search),
            mode = location.hash.slice(1),
            curs = (q.get('curs') || '').toUpperCase();
        return {
            parella: q.get('parella') || '',
            mode: MODES.indexOf(mode) >= 0 ? mode : 'mira',
            bloc: te(T.blocs, q.get('bloc')) ? q.get('bloc') : '',
            curs: te(T.cursos, curs) ? curs : '',
            projector: q.get('projector') === '1',
        };
    }
    function adreca(x) {
        var q = [];
        if (x.parella) q.push('parella=' + encodeURIComponent(x.parella));
        else {
            if (x.bloc) q.push('bloc=' + x.bloc);
            if (x.curs) q.push('curs=' + x.curs.toLowerCase());
        }
        if (x.parella && x.projector) q.push('projector=1');
        return (q.length ? '?' + q.join('&') : location.pathname.split('/').pop() || './') + (x.parella && x.mode && x.mode !== 'mira' ? '#' + x.mode : '');
    }
    function ves(x, substitueix) {
        e = x;
        try {
            history[substitueix ? 'replaceState' : 'pushState'](null, '', adreca(x));
        } catch (err) {
            /* l'adreça no canvia, però la pantalla sí */
        }
        pinta();
    }

    // ── Estat de cada parella ─────────────────────────────────────────────────
    function estat(id) {
        return (estats[id] = estats[id] || {
            mira: { obertes: {} },
            endevina: { i: 0, tria: null },
            explica: { text: '', intents: 0, r: null, model: false, comparat: false, fet: false },
        });
    }

    // ── Pinta ─────────────────────────────────────────────────────────────────
    function pintaBarra(p) {
        barra.hidden = !p;
        if (!p) {
            barra.innerHTML = '';
            return;
        }
        var fets = C.fets(p.id),
            t = C.titol(p);
        barra.innerHTML =
            '<a class="enrere" href="' + adreca({}) + '" data-inici aria-label="' + T.enrere + '">' + FLETXA + '</a>' +
            '<div class="modes" role="tablist" aria-label="' + C.maj(t[0]) + ' i ' + t[1] + '">' +
            MODES.map(function (m) {
                var ara = e.mode === m;
                return '<button type="button" role="tab" class="mode" id="mode-' + m + '" data-mode="' + m + '" aria-controls="pantalla" aria-selected="' + ara + '" tabindex="' + (ara ? 0 : -1) + '">' + T.modes[m] + (fets[m] ? ' <span aria-label="fet">✓</span>' : '') + '</button>';
            }).join('') +
            '</div><button type="button" class="btn-projector" data-projector aria-pressed="' + !!e.projector + '">' + (e.projector ? T.surtProjector : T.projector) + '</button>';
    }
    function pinta(focus) {
        var p = e.parella ? C.parella(e.parella) : null,
            t = p && C.titol(p),
            c = document.body.classList;
        if (e.projector) e.mode = 'mira';
        document.body.className = p ? 'parella ' + p.bloc + ' en-' + e.mode : 'llista';
        c.toggle('projector', !!(p && e.projector));
        document.title = (p ? C.maj(t[0]) + ' i ' + t[1] + ' · ' : '') + T.nom + ' · Step Quiz';
        pintaBarra(p);
        if (!p) {
            principal.innerHTML = (e.parella ? '<p class="panell">' + T.noTrobada + '</p>' : '') + window.Llista.html(e, adreca);
        } else {
            var st = estat(p.id),
                llarg = Math.max(t[0].length, t[1].length + 2) > 11 ? ' llarg' : '';
            principal.innerHTML =
                '<header class="cap"><h1 class="titol' + llarg + '" tabindex="-1"><b>' + C.maj(t[0]) + '</b> <span>i ' + t[1] + '</span></h1>' + (e.mode === 'mira' && p.mira.lema ? '<p class="lema">' + C.net(p.mira.lema) + '</p>' : '') + '</header>' +
                '<div id="pantalla" role="tabpanel" aria-labelledby="mode-' + e.mode + '">' + { mira: window.Mira, endevina: window.Endevina, explica: window.Explica }[e.mode].html(p, st[e.mode], adreca) + '</div>' +
                // en pantalles amples, les dues figures amb qui parla l'alumne són al costat
                (e.mode !== 'explica' ? '' : '<div class="figures-costat" aria-hidden="true">' + window.Figures.gran(p.A.gran, p.A.to, true) + window.Figures.gran(p.B.gran, p.B.to, true) + '</div>');
        }
        if (focus) {
            var f = document.querySelector(focus);
            if (f) f.focus({ preventScroll: true });
        }
    }
    function dalt() {
        window.scrollTo(0, 0);
        var h = principal.querySelector('h1');
        if (h) h.focus({ preventScroll: true });
    }
    /** Si l'element ha quedat fora de la pantalla, l'acosta (sense animació). */
    function ensenya(sel) {
        var x = document.querySelector(sel);
        if (!x) return;
        var r = x.getBoundingClientRect();
        if (r.bottom > innerHeight - 8) window.scrollBy(0, Math.min(r.bottom - innerHeight + 16, r.top - 70));
        else if (r.top < 60) window.scrollBy(0, r.top - 70);
    }

    /** El teló s'obre una sola vegada, just quan l'alumne ho fa (no en tornar a la pantalla). */
    function obreElTelo() {
        principal.querySelector('.escenari').classList.add('obrint');
        ensenya('.platea');
    }

    // ── «Explica» ─────────────────────────────────────────────────────────────
    function feta(p, st) {
        st.fet = true;
        C.desaFrase(p.id, st.text.trim());
        C.marca(p.id, 'explica');
    }
    function digues(p) {
        var st = estat(p.id).explica,
            camp = document.getElementById('frase');
        st.text = camp.value;
        if (!st.text.trim()) {
            camp.focus();
            return;
        }
        st.r = window.Lector.llegeix(st.text, p);
        // tornar a enviar la mateixa frase no compta com un altre intent
        if (st.r.ver !== 'be' && st.text.trim() !== st.darrera) st.intents++;
        st.darrera = st.text.trim();
        st.model = st.comparat = false;
        if (st.r.ver === 'be') feta(p, st);
        pinta('[data-digues]');
        ensenya('#contesta');
    }

    // ── Clics ─────────────────────────────────────────────────────────────────
    function clic(ev) {
        var b = ev.target.closest('button, a');
        if (!b) return;
        var d = b.dataset,
            p = e.parella ? C.parella(e.parella) : null,
            st = p ? estat(p.id) : null;
        if (b.tagName === 'A') {
            // Ctrl, Maj o el botó del mig: que faci el que fa sempre un enllaç
            if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.button) return;
            if (d.parella) {
                ev.preventDefault();
                ves({ parella: d.parella, mode: 'mira', bloc: e.bloc, curs: e.curs });
                dalt();
            } else if ('inici' in d) {
                ev.preventDefault();
                ves({ bloc: e.bloc, curs: e.curs });
                dalt();
            }
            return;
        }
        if ('bloc' in d) {
            ves({ bloc: d.bloc, curs: e.curs }, true);
            document.querySelector('[data-bloc="' + d.bloc + '"]').focus({ preventScroll: true });
        } else if ('copia' in d) copia();
        else if (!p) return;
        else if ('projector' in d) {
            e.mode = 'mira';
            e.projector = !e.projector;
            ves(e, true);
            document.querySelector('[data-projector]').focus({ preventScroll: true });
        } else if (d.mode) {
            if (d.fet) C.marca(p.id, d.fet);
            var pestanya = b.getAttribute('role') === 'tab';
            e.mode = d.mode;
            ves(e);
            window.scrollTo(0, 0);
            if (pestanya) document.getElementById('mode-' + d.mode).focus({ preventScroll: true });
            else principal.querySelector('h1').focus({ preventScroll: true });
        } else if (d.solapa) {
            st.mira.obertes[d.solapa] = !st.mira.obertes[d.solapa];
            var caixa = b.closest('.solapa'),
                r = caixa.querySelector('.solapa-r');
            r.hidden = !r.hidden;
            b.setAttribute('aria-expanded', String(!r.hidden));
            caixa.classList.toggle('oberta', !r.hidden);
        } else if (d.tria) {
            st.endevina.tria = Number(d.tria);
            // sense últim acte, el mode s'acaba quan s'obre l'últim teló
            if (!p.endevina.final && st.endevina.i === p.endevina.endevinalles.length - 1) C.marca(p.id, 'endevina');
            pinta('[data-seguent], [data-mode="explica"].btn');
            obreElTelo();
        } else if ('obre' in d) {
            st.endevina.oberta = true;
            pinta('[data-mode="explica"].btn');
            obreElTelo();
        } else if ('seguent' in d) {
            st.endevina.i++;
            st.endevina.tria = null;
            if (st.endevina.i >= p.endevina.endevinalles.length) C.marca(p.id, 'endevina');
            pinta('.tria, [data-obre]');
            window.scrollTo(0, 0);
        } else if ('tornahi' in d) {
            st.endevina = { i: 0, tria: null };
            pinta('.tria');
        } else if ('digues' in d) digues(p);
        else if ('model' in d) {
            st.explica.model = true;
            pinta('[data-igual], [data-inici].btn, [data-digues]');
            ensenya('.ultima');
        } else if (d.igual === 'si') {
            st.explica.comparat = true;
            feta(p, st.explica);
            pinta('[data-inici].btn');
            ensenya('.conversa .accions');
        } else if (d.igual === 'no') {
            st.explica.model = false;
            st.explica.r = null;
            pinta('#frase');
            ensenya('#frase');
        }
    }
    function copia() {
        var t = window.Llista.meves(),
            nota = document.getElementById('copia-nota'),
            camp = document.getElementById('copia-text');
        function aMa() {
            camp.hidden = false;
            camp.value = t;
            camp.focus();
            camp.select();
            nota.textContent = T.frases.ama;
        }
        try {
            navigator.clipboard.writeText(t).then(function () {
                nota.textContent = T.frases.copiades;
            }, aMa);
        } catch (err) {
            aMa();
        }
    }

    // ── Altres esdeveniments ──────────────────────────────────────────────────
    document.addEventListener('click', clic);
    document.addEventListener('input', function (ev) {
        var x = ev.target,
            p = e.parella ? C.parella(e.parella) : null;
        if (!p) return;
        if (x.id === 'frase') estat(p.id).explica.text = x.value;
        else if (x.id === 'repte-control') {
            var v = Number(x.value),
                q = window.Mira.mou(p, v);
            estat(p.id).mira.valor = v;
            document.getElementById('escena').innerHTML = q.svg;
            document.getElementById('repte-valor').textContent = q.valor;
            document.getElementById('repte-diu').textContent = q.diu;
            document.getElementById('repte').classList.toggle('fet', q.fet);
            x.setAttribute('aria-valuetext', q.valor);
            if (q.fet) C.marca(p.id, 'mira');
        }
    });
    document.addEventListener('keydown', function (ev) {
        if (ev.target.id === 'frase' && ev.key === 'Enter' && !ev.shiftKey) {
            ev.preventDefault();
            digues(C.parella(e.parella));
            return;
        }
        var k = { ArrowRight: 1, ArrowLeft: -1 }[ev.key];
        if (k && ev.target.getAttribute('role') === 'tab') {
            e.mode = MODES[(MODES.indexOf(e.mode) + k + MODES.length) % MODES.length];
            ves(e, true);
            document.getElementById('mode-' + e.mode).focus({ preventScroll: true });
        } else if (ev.key === 'Escape' && e.projector) {
            e.projector = false;
            ves(e, true);
        }
    });
    // Amb el dit no hi ha «passar-hi per sobre»: sense això, la vora s'hi queda enganxada
    document.addEventListener(
        'pointerdown',
        function (ev) {
            document.documentElement.classList.toggle('tacte', ev.pointerType !== 'mouse');
        },
        true
    );
    function torna() {
        e = llegeixAdreca();
        pinta();
    }
    window.addEventListener('popstate', torna);
    window.addEventListener('hashchange', torna);
    torna();
})();
