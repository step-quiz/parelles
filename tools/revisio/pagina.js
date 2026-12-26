/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: tools/revisio/pagina.js
 * ROL: La pàgina de revisió de textos: un camp per frase, el canvi marcat amb
 *      l'original i un botó per tornar-hi, comptador, filtres i un comentari per grup. Les
 *      frases que ha refet l'assistent ensenyen com eren abans.
 * ARQUITECTURA: Script clàssic. Desa sola a la base de l'artifact (capacitat db), només
 *      les frases canviades, i en guarda una còpia a localStorage. Una escriptura a la
 *      vegada per document; el que s'escriu ara guanya sobre el que arriba.
 *        canvis/<clau>      { original, nou, vegades, estat: 'pendent' | 'aplicat', quan }
 *        comentaris/<grup>  { text, quan }
 *        revisades/<parella> { quan }  ho marca ell quan n'ha acabat una: les frases que no hi ha
 *                                      tocat són aprovades
 *        de_claude/<clau>   { text }   la resposta de l'assistent
 * DEPENDÈNCIES: dades.js (window.REVISIO), figures.js (window.Figures)
 * ============================================================================
 */
(function () {
    'use strict';
    var D = window.REVISIO,
        F = window.Figures,
        COPIA = 'parelles-textos:v1',
        $ = function (id) {
            return document.getElementById(id);
        };
    var canvis = {}, // clau → text nou
        coment = {}, // grup → text
        revis = {}, // parella → 1 quan diu que ja l'ha revisada
        pendents = {}, // camí → 1 mentre no és a la base
        fixes = {}, // clau → els altres llocs on surt, en gris
        caixes = {}; // clau o grup → elements de la pàgina

    function nou(etq, cl, text) {
        var x = document.createElement(etq);
        if (cl) x.className = cl;
        if (text !== undefined) x.textContent = text;
        return x;
    }
    function net(t) {
        return t.replace(/\s+/g, ' ').trim();
    }
    function paraules(t) {
        return (t.match(/[^\s]*[A-Za-zÀ-ÿ0-9}][^\s]*/g) || []).length;
    }
    function actual(k) {
        return canvis[k] === undefined ? D.claus[k].s : canvis[k];
    }

    // ── La còpia en aquest navegador ──────────────────────────────────────────
    try {
        var v = JSON.parse(localStorage.getItem(COPIA) || '{}');
        Object.keys(v.canvis || {}).forEach(function (k) {
            if (D.claus[k] && D.claus[k].s === v.canvis[k][0]) canvis[k] = String(v.canvis[k][1]);
        });
        coment = v.coment || {};
        revis = v.revis || {};
        pendents = v.pendents || {};
    } catch (e) {
        /* sense emmagatzematge també va */
    }
    function mirall() {
        var c = {};
        Object.keys(canvis).forEach(function (k) {
            c[k] = [D.claus[k].s, canvis[k]];
        });
        try {
            localStorage.setItem(COPIA, JSON.stringify({ canvis: c, coment: coment, revis: revis, pendents: pendents }));
        } catch (e) {
            /* res */
        }
    }

    // ── La pàgina ─────────────────────────────────────────────────────────────
    function creix(t) {
        if (window.CSS && CSS.supports('field-sizing', 'content')) return;
        t.style.height = 'auto';
        t.style.height = t.scrollHeight + 4 + 'px';
    }
    function pintaFrase(k, sensecamp) {
        var c = caixes[k],
            s = actual(k),
            canviat = canvis[k] !== undefined,
            n = paraules(s);
        if (!sensecamp && c.camp.value !== s) {
            c.camp.value = s;
            creix(c.camp);
        }
        (fixes[k] || []).forEach(function (x) {
            x.textContent = s || '(esborrada)';
        });
        c.frase.classList.toggle('canviada', canviat);
        c.marca.hidden = !canviat;
        c.orig.hidden = !canviat;
        c.compte.textContent = canviat && !s ? 'frase esborrada' : n + (n === 1 ? ' paraula' : ' paraules');
        for (var x = c.frase.parentNode; x && x.id !== 'parts'; x = x.parentNode) if (/\b(bloc|grup|part)\b/.test(x.className)) x.classList.toggle('amb', !!x.querySelector('.canviada'));
    }
    function pintaCompte() {
        var n = Object.keys(canvis).length;
        $('compta').textContent = n + (n === 1 ? ' frase canviada' : ' frases canviades');
        $('cap').hidden = !(document.body.classList.contains('nomes') && !n);
    }
    function faFrase(x) {
        var d = D.claus[x.k],
            f = nou('div', 'frase'),
            id = 'f-' + x.k,
            e = nou('label', 'etq', x.etq),
            camp = nou('textarea', 'camp'),
            meta = nou('div', 'meta'),
            compte = nou('span'),
            marca = nou('b', '', 'canviada'),
            orig = nou('div', 'orig'),
            torna = nou('button', '', 'Torna a l’original'),
            rep = nou('p', 'rep');
        e.htmlFor = id;
        if (x.etq) f.append(e);
        if (x.abans) f.append(nou('span', 'vora', x.abans + '…'));
        camp.id = id;
        camp.rows = 1;
        camp.spellcheck = true;
        camp.autocomplete = 'off';
        if (!x.etq) camp.setAttribute('aria-label', (x.abans ? x.abans + '… ' : '') + 'Frase');
        camp.value = actual(x.k);
        torna.type = 'button';
        orig.append(nou('span', '', 'Original: ' + d.s), torna);
        meta.append(marca, compte);
        if (d.n > 1) meta.append(nou('span', '', 'surt a ' + d.n + ' llocs i es canvia a tots'));
        rep.hidden = true;
        if (d.abans !== undefined) {
            f.classList.add('refeta');
            meta.prepend(nou('b', 'marca-refeta', d.abans === '' ? 'nova' : 'refeta'));
        }
        f.append(camp);
        if (x.despres) f.append(nou('span', 'vora', '…' + x.despres));
        f.append(meta);
        if (d.abans) f.append(nou('p', 'abans', 'Abans: ' + d.abans));
        f.append(orig, rep);
        caixes[x.k] = { frase: f, camp: camp, compte: compte, marca: marca, orig: orig, rep: rep };
        camp.addEventListener('input', function () {
            creix(camp);
            canvia(x.k, camp.value);
        });
        camp.addEventListener('keydown', function (ev) {
            if (ev.key === 'Enter') {
                ev.preventDefault();
                camp.blur();
            }
        });
        camp.addEventListener('blur', function () {
            pintaFrase(x.k);
        });
        torna.addEventListener('click', function () {
            canvia(x.k, d.s);
            pintaFrase(x.k);
            camp.focus();
        });
        return f;
    }
    /** Una frase que ja ha sortit: només per context (es canvia al primer lloc). */
    function faFixa(x) {
        var f = nou('div', 'fixa'),
            t = nou('span', '', actual(x.k));
        if (x.etq) f.append(nou('span', 'etq', x.etq));
        f.append((x.abans ? x.abans + ' ' : ''), t, (x.despres ? ' ' + x.despres : ''));
        (fixes[x.k] = fixes[x.k] || []).push(t);
        return f;
    }
    function faDibuix(d) {
        var x = nou('div', 'dib' + (d[0] === 'dues' ? ' dues fons' : d[0] === 'gran' || (d[0] === 'dibuix' && /^(mateixa|dins|separats)$/.test(d[1])) ? ' fons' : ''));
        // figures.js torna SVG fet per aquest repositori: cap text de l'usuari
        x.innerHTML = d[0] === 'gran' ? F.gran(d[1], d[2]) : d[0] === 'dues' ? F.gran(d[1], d[2], true) + F.gran(d[3], d[4], true) : d[0] === 'repte' ? F.repte(d[1], d[2], d[3], d[4], d[5]) : F.dibuix(d[1], d[2], d[3]);
        return x;
    }
    /** Les claus d'una part comencen pel seu id; les dels botons i missatges, per «textos_». */
    function esDe(k, id) {
        return k.indexOf((id === 'web' ? 'textos' : id) + '_') === 0;
    }
    /** Quantes frases d'una parella (o de totes) ha refet l'assistent des de l'última revisió. noves: només les que abans no hi eren. */
    function quantesRefetes(id, noves) {
        return Object.keys(D.claus).filter(function (k) {
            return D.claus[k].abans !== undefined && (!noves || D.claus[k].abans === '') && (!id || esDe(k, id));
        }).length;
    }
    /** «hi he refet 2 frases, i porten la marca «refeta»», «hi he afegit una frase, i porta la marca «nova»» */
    function queHeFet(r, n) {
        var totes = r === n,
            q = r === 1 ? 'una frase, i porta' : r + ' frases, i porten';
        return 'hi he ' + (totes ? 'afegit ' : 'refet ') + q + ' la marca ' + (totes ? '«nova»' : n ? '«refeta» o «nova»' : '«refeta»') + '.';
    }
    D.parts.forEach(function (p) {
        var s = nou('section', 'part ' + (p.bloc || 'web')),
            dins = nou('div', 'dins'),
            h = nou('h2'),
            a = nou('a', p.bloc || 'web', p.a + ' ' + p.b);
        s.id = p.id;
        a.href = '#' + p.id;
        $(p.revisada ? 'velles' : 'parelles').append(a);
        if (p.revisada) $('velles').hidden = false;
        h.append(nou('b', '', p.a), ' ' + p.b);
        dins.append(h);
        var r = quantesRefetes(p.id);
        if (p.revisada) dins.append(nou('p', 'revisada', 'Ja la vas revisar el ' + p.revisada + '. ' + (r ? 'Després només ' + queHeFet(r, quantesRefetes(p.id, true)) : 'No cal que hi tornis.')));
        p.grups.forEach(function (g) {
            var x = nou('div', 'grup');
            if (g.nom) x.append(nou('h3', '', g.nom));
            g.blocs.forEach(function (b) {
                var y = nou('div', 'bloc');
                y.append(nou('h4', '', b.titol));
                if (b.dib) y.append(faDibuix(b.dib));
                b.linies.forEach(function (l) {
                    y.append(l.fixa ? faFixa(l) : faFrase(l));
                });
                x.append(y);
            });
            if (g.nota) x.append(nou('p', 'nota', g.nota));
            var c = nou('div', 'com'),
                e = nou('label', '', 'Comentari' + (g.nom ? ' de «' + g.nom + '»' : '') + ' (opcional)'),
                t = nou('textarea', 'camp'),
                rep = nou('p', 'rep');
            e.htmlFor = t.id = 'c-' + g.id;
            t.rows = 1;
            t.value = coment[g.id] || '';
            rep.hidden = true;
            t.addEventListener('input', function () {
                coment[g.id] = t.value;
                creix(t);
                desa('comentaris/' + g.id, 700);
            });
            c.append(e, t, rep);
            x.append(c);
            caixes[g.id] = { camp: t, rep: rep };
            dins.append(x);
        });
        if (!p.revisada) {
            // amb aquest botó sé quines parelles ha acabat: les frases que no hi ha tocat són bones
            var b = nou('button', 'acaba'),
                y = nou('div', 'fi-part');
            b.type = 'button';
            b.addEventListener('click', function () {
                if (revis[p.id]) delete revis[p.id];
                else revis[p.id] = 1;
                pintaRevisada(p.id);
                desa('revisades/' + p.id, 0);
            });
            y.append(b, nou('p', 'nota', ''));
            dins.append(y);
            caixes['r-' + p.id] = { boto: b, nota: y.lastChild, enllac: a, nom: p.a + ' ' + p.b };
        }
        s.append(dins);
        $('parts').append(s);
    });
    function pintaRevisada(id) {
        var c = caixes['r-' + id];
        if (!c) return;
        c.boto.setAttribute('aria-pressed', String(!!revis[id]));
        c.boto.textContent = revis[id] ? '✓ Ja l’he revisada' : 'Ja l’he revisada';
        c.nota.textContent = revis[id] ? 'Dono per bones les frases que no has tocat. Quan vulguis que ho apliqui, escriu «Revisa artifact» al xat.' : 'Toca-ho quan hagis acabat amb aquesta parella.';
        c.enllac.textContent = (revis[id] ? '✓ ' : '') + c.nom;
    }
    /** Les parts que ja ha revisat (i que, a més, compleixen f). */
    function fetes(f) {
        return D.parts.filter(function (p) {
            return p.revisada && (!f || f(p));
        });
    }
    [].forEach.call(document.querySelectorAll('.frase.refeta'), function (f) {
        for (var x = f.parentNode; x && x.id !== 'parts'; x = x.parentNode) if (/\b(bloc|grup|part)\b/.test(x.className)) x.classList.add('te-refetes');
    });
    var refetes = quantesRefetes(),
        afegides = quantesRefetes('', true),
        onSon = fetes(function (p) { return quantesRefetes(p.id); }).map(function (p) { return '«' + p.a + ' ' + p.b + '»'; }),
        revisades = fetes(),
        queden = Object.keys(D.claus).filter(function (k) {
            return D.claus[k].abans !== undefined || !revisades.some(function (p) {
                return esDe(k, p.id);
            });
        }).length;
    var noves = D.parts.length - revisades.length;
    $('intro').textContent =
        (!queden ? 'Ja ho has revisat tot. Si vols canviar alguna frase més, ho pots fer aquí.' : noves === 1 ? 'Només queda una parella per revisar.' : noves ? 'Queden ' + noves + ' parelles per revisar. Comença per la que vulguis: del que hi canviïs, n’aprendré per a les altres.' : 'Ja ho has revisat tot. Després he retocat ' + (queden === 1 ? 'una frase, que porta' : queden + ' frases, que porten') + ' la marca «refeta».') + (noves && refetes ? ' A més, a ' + onSon.join(' i ') + ' ' + queHeFet(refetes, afegides) : '');
    $('marcades').hidden = $('refetes').hidden = !refetes;
    if (refetes && refetes === afegides) $('marcades').textContent = 'Les frases que he afegit a una part que ja havies revisat porten la marca «nova».';
    $('refetes').textContent = (refetes === afegides ? 'Les noves (' : 'Les refetes (') + refetes + ')';

    function canvia(k, text) {
        var t = net(text);
        if (t === D.claus[k].s) delete canvis[k];
        else canvis[k] = t;
        pintaFrase(k, true);
        pintaCompte();
        desa('canvis/' + k, 700);
    }

    // ── Desar ─────────────────────────────────────────────────────────────────
    var bd = null,
        mode = 'connectant',
        rellotge = {},
        ocupat = {},
        brut = {},
        errors = 0;
    function diu() {
        var q = Object.keys(pendents).length;
        $('estat').textContent = mode === 'connectant' ? 'Connectant…' : mode === 'local' ? 'No es desa' : errors ? 'Reintentant…' : q ? 'Desant…' : 'Desat';
        $('estat').className = mode === 'local' ? 'mal' : '';
        $('avis').hidden = mode !== 'local';
    }
    function escriu(cami) {
        if (!bd) return;
        if (ocupat[cami]) {
            brut[cami] = 1;
            return;
        }
        ocupat[cami] = 1;
        delete brut[cami];
        var i = cami.indexOf('/'),
            col = cami.slice(0, i),
            id = cami.slice(i + 1),
            q = new Date().toISOString(),
            p;
        function fi(ok) {
            delete ocupat[cami];
            if (ok) {
                errors = 0;
                if (brut[cami]) escriu(cami);
                else {
                    delete pendents[cami];
                    mirall();
                }
            } else {
                errors++;
                if (errors < 8) setTimeout(escriu, 2500 * errors, cami);
                else posa('local');
            }
            diu();
        }
        try {
            if (col === 'revisades') p = revis[id] ? bd.doc(cami).set({ quan: q }) : bd.doc(cami).delete();
            else if (col === 'canvis') p = canvis[id] === undefined ? bd.doc(cami).delete() : bd.doc(cami).set({ original: D.claus[id].s, nou: canvis[id], vegades: D.claus[id].n, estat: 'pendent', quan: q });
            else p = (coment[id] || '').trim() ? bd.doc(cami).set({ text: coment[id], quan: q }) : bd.doc(cami).delete();
        } catch (e) {
            fi(false);
            return;
        }
        Promise.resolve(p).then(
            function () {
                fi(true);
            },
            function () {
                fi(false);
            }
        );
    }
    function desa(cami, ms) {
        pendents[cami] = 1;
        mirall();
        diu();
        clearTimeout(rellotge[cami]);
        rellotge[cami] = setTimeout(function () {
            delete rellotge[cami];
            escriu(cami);
        }, ms);
    }
    function posa(m) {
        mode = m;
        if (m === 'local') bd = null;
        diu();
    }
    async function connecta() {
        var amfitrio = window.claude,
            x = null;
        if (!amfitrio || typeof amfitrio.use !== 'function') {
            posa('local');
            return;
        }
        var tm = setTimeout(function () {
            if (mode === 'connectant') posa('local');
        }, 12000);
        try {
            x = await amfitrio.use('db');
        } catch (e) {
            x = null;
        }
        if (!x) {
            clearTimeout(tm);
            posa('local');
            return;
        }
        var vist = {};
        function primera(c) {
            vist[c] = 1;
            if (!vist.canvis || !vist.comentaris || !vist.revisades || bd) return;
            clearTimeout(tm);
            bd = x;
            posa('nuvol');
            Object.keys(pendents).forEach(escriu); // el que havia quedat només en aquest navegador
            diu();
        }
        function lliure(cami) {
            return !pendents[cami] && !ocupat[cami] && !rellotge[cami];
        }
        function mal() {
            clearTimeout(tm);
            if (!bd) posa('local');
        }
        try {
            x.collection('canvis').onSnapshot(function (s) {
                var hi = {};
                s.docs.forEach(function (d) {
                    var z = d.data() || {};
                    // un canvi aplicat, o fet sobre un text antic, ja no compta
                    if (!D.claus[d.id] || z.estat === 'aplicat' || z.original !== D.claus[d.id].s) return;
                    hi[d.id] = 1;
                    if (lliure('canvis/' + d.id) && document.activeElement !== caixes[d.id].camp) {
                        canvis[d.id] = String(z.nou);
                        pintaFrase(d.id);
                    }
                });
                if (!(s.metadata && s.metadata.fromCache))
                    Object.keys(canvis).forEach(function (k) {
                        if (!hi[k] && lliure('canvis/' + k)) {
                            delete canvis[k];
                            pintaFrase(k);
                        }
                    });
                mirall();
                pintaCompte();
                primera('canvis');
            }, mal);
            x.collection('comentaris').onSnapshot(function (s) {
                s.docs.forEach(function (d) {
                    var c = caixes[d.id];
                    if (c && lliure('comentaris/' + d.id) && document.activeElement !== c.camp) {
                        c.camp.value = coment[d.id] = String((d.data() || {}).text || '');
                        creix(c.camp);
                    }
                });
                mirall();
                primera('comentaris');
            }, mal);
            x.collection('revisades').onSnapshot(function (s) {
                var hi = {};
                s.docs.forEach(function (d) {
                    hi[d.id] = 1;
                });
                D.parts.forEach(function (p) {
                    if (!lliure('revisades/' + p.id)) return;
                    if (hi[p.id]) revis[p.id] = 1;
                    else if (!(s.metadata && s.metadata.fromCache)) delete revis[p.id];
                    pintaRevisada(p.id);
                });
                mirall();
                primera('revisades');
            }, mal);
            x.collection('de_claude').onSnapshot(
                function (s) {
                    s.docs.forEach(function (d) {
                        var c = caixes[d.id],
                            t = (d.data() || {}).text;
                        if (!c) return;
                        c.rep.hidden = !t;
                        c.rep.textContent = t ? 'Resposta: ' + t : '';
                    });
                },
                function () {}
            );
        } catch (e) {
            mal();
        }
    }

    // ── Botons ────────────────────────────────────────────────────────────────
    /** Dos filtres que s'exclouen: només les canviades, o només les refetes. */
    function filtra(id, cl, altre, altreCl) {
        $(id).addEventListener('click', function () {
            var on = document.body.classList.toggle(cl);
            this.setAttribute('aria-pressed', String(on));
            document.body.classList.remove(altreCl);
            $(altre).setAttribute('aria-pressed', 'false');
            pintaCompte();
            if (on) window.scrollTo(0, Math.min(scrollY, document.querySelector('.barra').offsetTop));
        });
    }
    filtra('filtre', 'nomes', 'refetes', 'nomes-refetes');
    filtra('refetes', 'nomes-refetes', 'filtre', 'nomes');
    $('copia').addEventListener('click', function () {
        var l = Object.keys(canvis).map(function (k) {
                return k + '\n  original: ' + D.claus[k].s + '\n  nou: ' + (canvis[k] || '(esborrada)');
            }),
            c = Object.keys(coment)
                .filter(function (g) {
                    return coment[g].trim();
                })
                .map(function (g) {
                    return 'Comentari de ' + g + ': ' + coment[g];
                }),
            t = 'Textos de Parelles\n' + (l.concat(c).join('\n') || 'Cap canvi.');
        function aMa() {
            $('caixa').hidden = false;
            $('caixa').value = t;
            $('caixa').focus();
            $('caixa').select();
            $('copiat').textContent = 'Selecciona el text i copia’l.';
        }
        try {
            navigator.clipboard.writeText(t).then(function () {
                $('copiat').textContent = 'Copiat. Enganxa-ho al xat.';
            }, aMa);
        } catch (e) {
            aMa();
        }
    });

    Object.keys(D.claus).forEach(function (k) {
        pintaFrase(k);
        creix(caixes[k].camp);
    });
    D.parts.forEach(function (p) {
        pintaRevisada(p.id);
    });
    pintaCompte();
    diu();
    connecta();
})();
