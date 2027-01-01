/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: js/motor/resposta.js
 * ROL: Què contesten les figures a la frase de l'alumne. Parlen elles, en primera
 *      persona: qui surt a la frase torna a dir el que n'ha entès («Sí, tinc un vèrtex.»),
 *      s'estranya si no li quadra («Que tinc dues bases iguals? Compta’m les bases.») o
 *      pregunta pel que falta («I jo? Quantes bases tinc?»). No posa nota.
 * ARQUITECTURA: Funció pura: conversa(parella, lectura, intent, textos) torna una llista
 *      de rèpliques { qui: 'A' | 'B' | 'AB', diu }. Script clàssic; amb Node, s'exporta.
 *      Els textos fixos són a js/ui/textos.js; els de cada parella, a data/parelles/.
 * DEPENDÈNCIES: la lectura de js/motor/lector.js
 * ============================================================================
 */
(function (arrel, fabrica) {
    'use strict';
    var api = fabrica();
    if (typeof module === 'object' && module.exports) module.exports = api;
    else arrel.Resposta = api;
})(typeof self !== 'undefined' ? self : this, function () {
    'use strict';

    // Els trets s'escriuen en primera persona («tinc una base»); aquí es posen en plural («tenim una base»)
    var PLURAL = {
        tinc: 'tenim', soc: 'som', surto: 'sortim', faig: 'fem', vaig: 'anem', puc: 'podem', dic: 'diem', acabo: 'acabem', giro: 'girem',
        mesuro: 'mesurem', compto: 'comptem', creixo: 'creixem', ocupo: 'ocupem', omplo: 'omplim', cobreixo: 'cobrim', depenc: 'depenem', necessito: 'necessitem', envolto: 'envoltem', passo: 'passem', uneixo: 'unim', divideixo: 'dividim', toco: 'toquem', arribo: 'arribem', formo: 'formem', tallo: 'tallem', encaixo: 'encaixem',
        deixo: 'deixem', poso: 'posem', abraço: 'abracem', disminueixo: 'disminuïm', em: 'ens',
    };
    var VERBS = Object.keys(PLURAL).concat(
        Object.keys(PLURAL).map(function (k) {
            return PLURAL[k];
        })
    );

    /** Posa en plural el primer verb de la frase. */
    function plural(s) {
        var ms = s.split(' ');
        for (var i = 0; i < ms.length; i++)
            if (PLURAL[ms[i]]) {
                ms[i] = PLURAL[ms[i]];
                break;
            }
        return ms.join(' ');
    }
    /** El tret, dit per qui el té. */
    function tret(t, qui) {
        return qui === 'AB' ? t.nosaltres || plural(t.diu) : t.diu;
    }
    /** Com ho diu qui no ho compleix sempre. Si no ho compleix sempre cap dels dos, cada un té la seva frase: [A, B]. */
    function nega(t, i) {
        return Array.isArray(t.nega) ? t.nega[i] : t.nega;
    }
    /** El que l'alumne ha dit de «qui», dit per ell mateix. */
    function afirma(d, qui, C) {
        var t = d.tret;
        function diu(s) {
            return qui === 'AB' ? plural(s) : s;
        }
        if (d.modal === 'V') return C.vegades + ' ' + tret(t, qui);
        if (d.pos !== false) return tret(t, qui);
        if (d.mai && d.res === 'fals') return mai(tret(t, qui), C);
        // «puc no tenir…», «no tinc dues bases»: com ho diu qui no ho compleix sempre
        if (qui !== 'AB' && t.nega && t.val[qui === 'A' ? 0 : 1] !== 'S') return nega(t, qui === 'A' ? 0 : 1);
        // «cap dels dos té angles rectes»: si a un li pot passar, tots dos ho diuen com ell («podem no tenir…»)
        if (qui === 'AB' && Array.isArray(t.nega) && t.val.indexOf('V') >= 0) return plural(nega(t, t.val.indexOf('V')));
        return t.no ? diu(t.no) : C.no + ' ' + tret(t, qui);
    }
    /** El que passa de debò, quan la frase deia una cosa falsa: «No mesuro la vora. Mesuro la superfície de dins.» */
    function deDebo(d, qui, p, C) {
        var t = d.tret,
            i = qui === 'A' ? 0 : 1,
            v = t.val[i];
        if (v === 'S') return (d.pos === false ? C.siQue : C.sempre) + ' ' + tret(t, qui) + '.';
        if (d.mai && d.pos === false) return C.vegades + ' ' + tret(t, qui) + '.' + (t.matis ? ' ' + t.matis : '');
        var z = revers(p, t, i);
        return (nega(t, i) || C.no + ' ' + tret(t, qui)) + '.' + (z ? ' ' + maj(tret(z, qui)) + '.' : '') + (v === 'V' && t.matis ? ' ' + t.matis : '');
    }
    /** «tinc els quatre angles rectes» → «no tinc mai els quatre angles rectes» */
    function mai(s, C) {
        var ms = s.split(' ');
        if (VERBS.indexOf(ms[0]) >= 0 && !/^(em|ens|puc|podem)$/.test(ms[0])) ms.splice(1, 0, 'mai');
        return C.no + ' ' + ms.join(' ');
    }
    /** El tret que l'altre compleix en lloc d'aquest: «una sola base» ↔ «dues bases iguals». */
    function revers(p, t, i) {
        var id = Array.isArray(t.revers) ? t.revers[i] : t.revers;
        return (
            p.trets.filter(function (x) {
                return x.id === id && x.val[i] === 'S';
            })[0] || null
        );
    }
    /** «tinc una base» + «tinc un vèrtex» → «tinc una base i un vèrtex» */
    function junta(l) {
        var verb = '';
        return l
            .map(function (x, i) {
                var v = x.split(' ')[0],
                    igual = v === verb && VERBS.indexOf(v) >= 0;
                verb = v;
                return (i === 0 ? '' : i === l.length - 1 ? ' i ' : ', ') + (igual ? x.slice(v.length + 1) : x);
            })
            .join('');
    }
    /** Amb un «de vegades» a la taula, la diferència no hi és sempre. */
    function deVegades(t) {
        return t.val.indexOf('V') >= 0;
    }
    function maj(s) {
        return s.charAt(0).toUpperCase() + s.slice(1);
    }
    /** «em calculen», «em pots dibuixar»: ho fan els altres («I a mi em calculen…»). En canvi, «I jo em multiplico…». */
    function aMi(s) {
        return /^(no )?em (\S+en|pots) /.test(s);
    }

    /** El mateix, en plural: «Sí, a tots dos ens mesuren…», «ens pots dibuixar…». */
    function aNosaltres(s) {
        return /^(no )?ens (\S+en|pots) /.test(s);
    }

    function conversa(p, r, intent, T) {
        var C = T.conversa,
            omple = T.omple,
            out = [],
            altre = { A: 'B', B: 'A' };

        /** Una rèplica. Si parla el mateix d'abans, continua la mateixa bafarada. */
        function diu(qui, text) {
            var u = out[out.length - 1];
            if (u && u.qui === qui) u.diu += ' ' + text;
            else out.push({ qui: qui, diu: text });
        }
        /** «Té quatre costats» ja va dins de «té els quatre costats iguals»: no cal repetir-ho. */
        function jaHoDiu(d) {
            return (d.tret.dins || []).some(function (id) {
                return r.dites.some(function (x) {
                    return x.tret.id === id && x.qui === d.qui && x.res !== 'fals' && x.pos !== false;
                });
            });
        }
        /** Què diu cada figura del que l'alumne n'ha dit, en l'ordre en què surten a la frase. */
        function repliquen() {
            var ordre = [],
                be = {}, // el que és veritat, per figura
                mal = {}, // la primera cosa falsa, per figura
                pistes = {},
                parlat = '', // última figura que ha parlat sola
                dit = '';
            r.dites.forEach(function (d) {
                var qui = d.res !== 'fals' || d.cmp ? d.qui : d.mal === 'AB' ? 'A' : d.mal;
                if (d.res !== 'fals' && jaHoDiu(d)) return;
                if (ordre.indexOf(qui) < 0) ordre.push(qui);
                if (d.res === 'fals') {
                    // de dues coses falses, la més concreta: «la base circular» abans que «base»
                    if (!mal[qui] || (mal[qui].tret.dins || []).indexOf(d.tret.id) >= 0) mal[qui] = d;
                }
                else (be[qui] = be[qui] || []).push(d);
            });
            ordre.forEach(function (qui) {
                if (mal[qui]) return estranya(qui, mal[qui]);
                var l = [],
                    x,
                    cmp,
                    bons = be[qui].filter(function (d) { return !d.tret.feble; });
                if (bons.length) be[qui] = bons;
                be[qui].sort(function (a, b) { return (a.pos === false) - (b.pos === false) || a.de - b.de; });
                be[qui].forEach(function (d) {
                    x = d.cmp ? omple(d.cmp === 'igual' ? C.iguals : deVegades(d.tret) ? C.potserDiferents : C.diferents, { nom: d.tret.nom }) : afirma(d, qui, C);
                    if (l.indexOf(x) < 0) l.push(x);
                });
                x = junta(l);
                cmp = be[qui].every(function (d) { return d.cmp; });
                // «cap dels dos no és…»: «És veritat, no som…», i no «Sí, tots dos no som…»
                if (qui === 'AB' && !cmp && /^no /.test(x)) diu(qui, omple(out.length ? C.i : C.esVeritat, { x: x }));
                else if (qui === 'AB') diu(qui, omple(cmp ? (out.length ? C.i : C.si) : T.tots(p, aNosaltres(x) ? (out.length ? C.iATots : C.siATots) : out.length ? C.iTots : C.siTots), { x: x }));
                else if (parlat && x === dit) diu(qui, /^no /.test(x) ? C.iJoTampoc : C.iJoTambe);
                else if (aMi(x)) diu(qui, omple(out.length ? C.iAMiEm : /^no /.test(x) ? C.esVeritat : C.si, { x: x }));
                else diu(qui, omple(out.length ? (parlat ? C.iJo : C.jo) : /^(puc |als \S+ )?no /.test(x) ? C.esVeritat : C.si, { x: x }));
                if (qui !== 'AB') {
                    parlat = qui;
                    dit = x;
                }
                // el matís l'afegeix qui el porta: només un, el de la primera cosa que n'ha dit
                var m = be[qui].filter(function (d) { return d.res === 'matis' && d.tret.matis && !d.modal; })[0];
                if (m) diu(qui, m.tret.matis);
            });
            /** S'estranya i dona una pista; el segon cop, diu què passa de debò. */
            function estranya(qui, d) {
                var t = d.tret,
                    jo = parlat && parlat !== qui;
                if (d.cmp) {
                    if (intent > 1) return diu('AB', omple(d.cmp !== 'igual' ? C.siIguals : deVegades(t) ? C.noSempreIguals : C.noIguals, { nom: t.nom }));
                    diu('AB', omple(C.que, { x: C.sou[d.cmp] + ' ' + t.nom }));
                    diu('A', t.pista);
                    return diu('B', C.iAMi);
                }
                var x = intent > 1 ? deDebo(d, qui, p, C) : afirma(d, qui, C);
                if (intent > 1) diu(qui, maj((jo ? (aMi(x) ? C.iAMiCurt : C.iJoCurt) + ' ' : '') + x));
                else diu(qui, omple(jo ? (aMi(x) ? C.iQueAMi : C.iQueJo) : C.que, { x: x }) + (pistes[t.pista] ? '' : ' ' + t.pista));
                pistes[t.pista] = true;
                parlat = qui;
                dit = '';
            }
        }

        if (r.senseVerb) diu('AB', C.senseVerb);
        else if (r.confusio) diu(r.confusio.qui, r.confusio.diu);
        // «cap rombe no és un quadrat»: el fet, sense donar-li la raó
        else if (r.relacioFalsa && p.explica.relacio) diu(p.explica.relacio.qui, maj(p.explica.relacio.diu.replace(/^És veritat, /, '')));
        else if (r.ver === 'vague') diu('AB', p.explica.vague);
        else if (r.ver === 'fals') repliquen();
        else if (r.ver === 'mig') {
            if (r.falta) {
                repliquen();
                var d = r.dites
                    .filter(function (x) {
                        return x.qui === altre[r.falta] && x.tret.pregunta;
                    })
                    .pop();
                var jaParla = out.some(function (x) { return x.qui === r.falta; });
                if (d && jaParla) diu(r.falta, omple(C.pero, { x: d.tret.pregunta.charAt(0).toLowerCase() + d.tret.pregunta.slice(1) }));
                else diu(r.falta, C.iJoQue + (d ? ' ' + d.tret.pregunta : ''));
            } else if (r.feble) diu('AB', r.feble.feble);
            else if (r.relacio && p.explica.relacio) diu(p.explica.relacio.qui, p.explica.relacio.diu);
            else if (r.tema && r.tema.pregunta) {
                r.dites = r.dites.filter(function (x) { return x.cmp; });
                repliquen();
                diu('A', (out.length || r.diuAlgu ? '' : C.vasBe + ' ') + r.tema.pregunta);
                diu('B', r.tema.contra || C.iJoQue);
            } else if (r.comu) {
                repliquen();
                if (out.length === 1 && out[0].qui !== 'AB') diu(altre[out[0].qui], (r.dites.every(function (x) { return x.pos === false; }) ? C.joTampoc : C.joTambe) + ' ' + T.tots(p, C.comu));
                else diu('AB', T.tots(p, C.comu));
            } else diu('AB', T.tots(p, C.mig));
        } else {
            repliquen();
            // si la frase només en descrivia un, l'altre també diu com és
            var sols = r.dites.filter(function (x) {
                return x.qui.length === 1 && x.tret.val[0] !== x.tret.val[1];
            });
            if (
                sols.length &&
                sols.every(function (x) {
                    return x.qui === sols[0].qui;
                })
            ) {
                var y = altre[sols[0].qui],
                    t = sols[0].tret,
                    i = y === 'A' ? 0 : 1,
                    z = t.val[i] === 'S' ? t : revers(p, t, i),
                    w = z ? z.diu : nega(t, i);
                if (!r.dites.some(function (x) { return x.qui === y; })) diu(y, omple(aMi(w) ? C.iAMiEm : C.iJo, { x: w }) + (t.val[i] === 'V' && t.matis ? ' ' + t.matis : ''));
            }
            (p.lector.millor || []).forEach(function (z) {
                if (
                    r.lectura.mots.some(function (w) {
                        return z.si.indexOf(w.m) >= 0;
                    })
                )
                    diu(z.qui, z.diu);
            });
            diu('AB', C.be);
        }
        return out;
    }

    return { conversa: conversa, plural: plural, tret: tret };
});
