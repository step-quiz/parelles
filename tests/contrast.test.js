/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: tests/contrast.test.js
 * ROL: Contrast (WCAG) dels colors de css/tokens.css, en clar i en fosc: el text, com
 *      a mínim 4,5:1 sobre cada fons on surt; les figures, 1,5:1 sobre el color del bloc
 *      (a més del color, sempre tenen forma, nom i etiqueta).
 * ÚS: node tests/contrast.test.js
 * ============================================================================
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { suite, ok, finish } = require('./harness');

const css = fs.readFileSync(path.join(__dirname, '..', 'css', 'tokens.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const tall = css.indexOf('@media');
function llegeix(s) {
    const t = {};
    for (const m of s.matchAll(/(:root|\.h-\w+)\s*\{([^}]*)\}/g)) {
        t[m[1]] = t[m[1]] || {};
        for (const v of m[2].matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/g)) t[m[1]][v[1]] = v[2];
    }
    return t;
}
const clar = llegeix(css.slice(0, tall));
const fosc = llegeix(css.slice(tall));
for (const k of Object.keys(clar)) fosc[k] = Object.assign({}, clar[k], fosc[k]);

const lum = h =>
    [1, 3, 5]
        .map(i => parseInt(h.slice(i, i + 2), 16) / 255)
        .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
        .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
};

for (const [nom, t] of [['clar', clar], ['fosc', fosc]]) {
    suite('Mode ' + nom);
    const R = t[':root'];
    const tons = Object.keys(t).filter(k => k !== ':root');
    const mal = [];
    const mira = (etq, a, b, min) => {
        const c = contrast(a, b);
        if (c < min) mal.push(`${etq} ${c.toFixed(2)}`);
    };
    for (const f of ['fons', 'panell', 'panell-suau', 'plana', 'espai', 'mesura', 'passa']) mira(`text/${f}`, R.text, R[f], 4.5);
    for (const f of ['fons', 'panell', 'panell-suau']) mira(`text-suau/${f}`, R['text-suau'], R[f], 4.5);
    mira('tinta-inv/tinta', R['tinta-inv'], R.tinta, 4.5);
    mira('be/panell', R.be, R.panell, 4.5);
    for (const f of ['llum', 'raig']) mira(`text/${f}`, R.text, R[f], 4.5); // els dibuixos amb text, a l'escenari
    for (const h of tons) {
        mira(`${h} ct/panell`, t[h].ct, R.panell, 4.5);
        mira(`${h} ct/cf`, t[h].ct, t[h].cf, 4.5);
        mira(`${h} text/cf`, R.text, t[h].cf, 4.5);
        mira(`${h} fosc/c1`, R.fosc, t[h].c1, 4.5);
    }
    // text a sobre d'una figura: només els tons que en porten
    for (const h of ['.h-blau', '.h-lila', '.h-rosa', '.h-vermell', '.h-mar']) mira(`${h} sobre/c`, R.sobre, t[h].c, 4.5);
    for (const h of ['.h-verd', '.h-ambre', '.h-taronja']) mira(`${h} fosc/c`, R.fosc, t[h].c, 4.5);
    ok(`${tons.length} tons: tot el text es llegeix`, !mal.length, mal.join(' · '));
    const fluix = [];
    for (const h of tons) for (const f of ['plana', 'espai', 'mesura', 'panell', 'llum', 'raig']) if (contrast(t[h].c, R[f]) < 1.5) fluix.push(`${h}/${f} ${contrast(t[h].c, R[f]).toFixed(2)}`);
    ok('les figures es distingeixen del fons', !fluix.length, fluix.join(' · '));
}

finish('CONTRAST');
