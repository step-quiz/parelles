/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/cataleg.js
 * ROL: Els cartells de la llista, en l'ordre en què surten. Una parella funciona quan
 *      té el seu fitxer a data/parelles/<id>.js; mentre no el té, el cartell diu «Aviat».
 * ARQUITECTURA: Dades (window.CATALEG); també es carrega amb Node (tests).
 *      a, b: les dues parts del títol. tons: el color de cada figura (css/tokens.css).
 *      dibuix: un dibuix propi; si no n'hi ha, les dues icones de minis.
 * DEPENDÈNCIES: cap
 * ============================================================================
 */
(function (arrel, c) {
    'use strict';
    if (typeof module === 'object' && module.exports) module.exports = c;
    else arrel.CATALEG = c;
})(typeof self !== 'undefined' ? self : this, [
    { id: 'quadrat-rombe', a: 'Quadrat', b: 'i rombe', bloc: 'plana', cursos: ['2ESO'], tons: ['h-blau', 'h-lila'], dibuix: 'paret' },
    { id: 'con-cilindre', a: 'Con', b: 'i cilindre', bloc: 'espai', cursos: ['2ESO'], tons: ['h-rosa', 'h-mar'], dibuix: 'cossos' },
    { id: 'area-perimetre', a: 'Àrea', b: 'i perímetre', bloc: 'mesura', cursos: ['1ESO'], tons: ['h-verd', 'h-taronja'], dibuix: 'camp' },
    { id: 'quadrat-rectangle', a: 'Quadrat', b: 'i rectangle', bloc: 'plana', cursos: ['2ESO'], tons: ['h-blau', 'h-vermell'], minis: ['quadrat', 'rectangle'] },
    { id: 'circumferencia-ellipse', a: 'Circumferència', b: 'i el·lipse', bloc: 'plana', cursos: ['1ESO'], tons: ['h-verd', 'h-indi'], minis: ['circumferencia', 'ellipse'] },
    { id: 'aresta-costat', a: 'Aresta', b: 'i costat', bloc: 'espai', cursos: ['2ESO'], tons: ['h-mar', 'h-taronja'], minis: ['aresta', 'costat'] },
    { id: 'secants-perpendiculars', a: 'Rectes perpendiculars', b: 'i secants', bloc: 'plana', cursos: ['1ESO'], tons: ['h-blau', 'h-rosa'], minis: ['perpendicular', 'secant'] },
    { id: 'altura-costat', a: 'Altura', b: 'i costat inclinat', bloc: 'mesura', cursos: ['1ESO'], tons: ['h-taronja', 'h-blau'], minis: ['altura', 'costatInclinat'] },
    { id: 'convex-concau', a: 'Polígon convex', b: 'i còncau', bloc: 'plana', cursos: ['1ESO'], tons: ['h-mar', 'h-vermell'], minis: ['convex', 'concau'] },
    { id: 'poliedre-revolucio', a: 'Poliedre', b: 'i cos de revolució', bloc: 'espai', cursos: ['2ESO'], tons: ['h-lila', 'h-taronja'], minis: ['poliedre', 'revolucio'] },
    { id: 'radi-diametre', a: 'Radi', b: 'i diàmetre', bloc: 'plana', cursos: ['1ESO'], tons: ['h-lila', 'h-verd'], minis: ['radi', 'diametre'] },
    { id: 'hexagon-regular-irregular', a: 'Hexàgon regular', b: 'i irregular', bloc: 'plana', cursos: ['1ESO'], tons: ['h-verd', 'h-vermell'], minis: ['hexagon', 'hexagonIrregular'] },
    { id: 'prisma-piramide', a: 'Prisma', b: 'i piràmide', bloc: 'espai', cursos: ['2ESO'], tons: ['h-indi', 'h-vermell'], minis: ['prisma', 'piramide'] },
    { id: 'longitud-circumferencia-area-cercle', a: 'Longitud de la circumferència', b: 'i àrea del cercle', bloc: 'mesura', cursos: ['1ESO'], tons: ['h-verd', 'h-rosa'], minis: ['longitud', 'areaCercle'] },
    { id: 'equilater-isosceles', a: 'Triangle equilàter', b: 'i isòsceles', bloc: 'plana', cursos: ['1ESO'], tons: ['h-ambre', 'h-indi'], minis: ['equilater', 'isosceles'] },
    { id: 'volum-capacitat', a: 'Volum', b: 'i capacitat', bloc: 'mesura', cursos: ['2ESO'], tons: ['h-mar', 'h-ambre'], minis: ['volumCapsa', 'capacitatCapsa'] },
    { id: 'circumferencia-cercle', a: 'Circumferència', b: 'i cercle', bloc: 'plana', cursos: ['1ESO'], tons: ['h-verd', 'h-rosa'], minis: ['circumferencia', 'cercle'] },
    { id: 'cub-ortoedre', a: 'Cub', b: 'i ortoedre', bloc: 'espai', cursos: ['2ESO'], tons: ['h-mar', 'h-verd'], minis: ['cub', 'ortoedre'] },
    { id: 'central-inscrit', a: 'Angle central', b: 'i inscrit', bloc: 'plana', cursos: ['2ESO'], tons: ['h-mar', 'h-rosa'], minis: ['central', 'inscrit'] },
    { id: 'iguals-semblants', a: 'Figures iguals', b: 'i semblants', bloc: 'plana', cursos: ['2ESO'], tons: ['h-rosa', 'h-indi'], minis: ['igual', 'semblant'] },
    { id: 'area-volum', a: 'Àrea', b: 'i volum', bloc: 'mesura', cursos: ['2ESO'], tons: ['h-verd', 'h-mar'], minis: ['quadrets', 'cubets'] },
    { id: 'piramide-con', a: 'Piràmide', b: 'i con', bloc: 'espai', cursos: ['2ESO'], tons: ['h-ambre', 'h-rosa'], minis: ['piramide', 'con'] },
    { id: 'diametre-corda', a: 'Diàmetre', b: 'i corda', bloc: 'plana', cursos: ['1ESO'], tons: ['h-verd', 'h-ambre'], minis: ['diametre', 'corda'] },
]);
