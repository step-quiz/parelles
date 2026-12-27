/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/ui/comu.js
 * ROL: El que fan servir totes les pantalles: escapar text, buscar una parella i
 *      el que es desa al navegador.
 * ARQUITECTURA: Script clàssic (window.Comu). localStorage, sempre dins de try/catch
 *      (si no n'hi ha, tot funciona igual fins que es tanca la pestanya):
 *      - «parelles:v1:fet»     { id: { mira, endevina, explica } }
 *      - «parelles:v1:frases»  { id: { frase } }
 * DEPENDÈNCIES: window.PARELLES (data/parelles/*.js)
 * ============================================================================
 */
(function () {
    'use strict';
    var FET = 'parelles:v1:fet',
        FRASES = 'parelles:v1:frases',
        memoria = {};

    function llegeix(clau) {
        if (!memoria[clau]) {
            memoria[clau] = {};
            try {
                var v = JSON.parse(localStorage.getItem(clau) || '{}');
                if (v && typeof v === 'object' && !Array.isArray(v)) memoria[clau] = v;
            } catch (e) {
                /* sense emmagatzematge: es treballa igual */
            }
        }
        return memoria[clau];
    }
    function posa(clau, id, camp, valor) {
        var v = llegeix(clau);
        if (!v[id] || typeof v[id] !== 'object') v[id] = {};
        v[id][camp] = valor;
        try {
            localStorage.setItem(clau, JSON.stringify(v));
        } catch (e) {
            /* sense emmagatzematge: es treballa igual */
        }
    }

    window.Comu = {
        esc: function (t) {
            return String(t).replace(/[&<>"']/g, function (c) {
                return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
            });
        },
        /** Text d'una parella a punt per a la pantalla: «12 m²», «5 vèrtexs», «6 · 2 = 12» o «πr · r = πr²» no es parteixen mai entre dues línies. */
        net: function (t) {
            return t.replace(/ × /g, '\u00a0×\u00a0').replace(/([\d)²³°r]) ([+−·=:≈]) (?=[\d(πr])/g, '$1\u00a0$2\u00a0').replace(/(\d) (?=[a-zà-ú])/g, '$1\u00a0');
        },
        /** Si té una paraula massa llarga per a una casella estreta («Circumferència», «Suplementari»). */
        llarg: function (t) {
            return t.split(' ').some(function (x) {
                return x.length > 11;
            });
        },
        maj: function (t) {
            return t.charAt(0).toUpperCase() + t.slice(1);
        },
        /** Les dues parts del títol: els noms de les dues figures o, si la parella parla d'una relació («Rectes perpendiculars i secants»), p.titol. */
        titol: function (p) {
            return p.titol || [p.A.nom, p.B.nom];
        },
        parella: function (id) {
            return (
                (window.PARELLES || []).filter(function (p) {
                    return p.id === id;
                })[0] || null
            );
        },
        fets: function (id) {
            return llegeix(FET)[id] || {};
        },
        marca: function (id, mode) {
            posa(FET, id, mode, true);
        },
        frase: function (id) {
            return String((llegeix(FRASES)[id] || {}).frase || '');
        },
        desaFrase: function (id, frase) {
            posa(FRASES, id, 'frase', frase);
        },
    };
})();
