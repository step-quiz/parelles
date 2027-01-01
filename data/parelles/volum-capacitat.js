/**
 * ============================================================================
 * PROJECTE: parelles (Step Quiz, vanilla JS)
 * FITXER: data/parelles/volum-capacitat.js
 * ROL: La parella «Volum i capacitat»: una taula de trets i els textos dels tres modes.
 * ARQUITECTURA: Dades. Al navegador s'afegeix a window.PARELLES; amb Node, s'exporta.
 *      trets[].val = [A, B]: S (sempre), V (de vegades), N (mai). D'aquí surten la
 *      qui parla a «Endevina» i què contesten les figures a «Explica»; «Mira» en cita els trets.
 *      El format de cada camp és a docs/SPEC.md. Revisió dels textos: docs/REVISIO.md.
 * DEPENDÈNCIES: cap
 * ============================================================================
 */
(function (arrel, p) {
    'use strict';
    if (typeof module === 'object' && module.exports) module.exports = p;
    else (arrel.PARELLES = arrel.PARELLES || []).push(p);
})(typeof self !== 'undefined' ? self : this, (function () {
    'use strict';
    /** Què diu que li passa a «nom» quan les parets són més gruixudes: '=' (no canvia), '-' o '+'; '' si no en diu res. */
    function efecte(t, nom) {
        var m = new RegExp(nom + '[^.;]{0,40}?(no (?:canvi|vari|augment|disminu)|continua|segueix|[eé]s (?:el|la) mateix|disminu|baixa|es redueix|[eé]s m[eé]s petit|[eé]s menor|augment|creix|puja|[eé]s m[eé]s gran|[eé]s major)', 'i').exec(t);
        if (!m) return '';
        return /^(no|cont|seg|[eé]s (el|la) )/i.test(m[1]) ? '=' : /^(dis|baix|es re|[eé]s m[eé]s petit|[eé]s menor)/i.test(m[1]) ? '-' : '+';
    }
    /** «Si les parets són més gruixudes, la capacitat disminueix»: true si ho diu bé, false si no; null si no parla d’això. */
    function gruix(t) {
        var v, c;
        if (!/(paret|gruix)/i.test(t) || !/\b(si|quan|com m[eé]s|en fer)\b/i.test(t)) return null;
        v = efecte(t, 'volum');
        c = efecte(t, 'capa[cs]i');
        if (v === '-' || c === '+' || c === '=') return false;
        return v === '=' || c === '-' ? true : null;
    }
    return {
        id: 'volum-capacitat',
        bloc: 'mesura',
        cursos: ['2ESO'],
        A: { nom: 'volum', el: 'el volum', del: 'del volum', El: 'El volum', to: 'h-mar', gran: 'volumCapsa', mini: 'volumCapsa', formes: 'volum volums volumen volumens' },
        B: { nom: 'capacitat', el: 'la capacitat', del: 'de la capacitat', El: 'La capacitat', to: 'h-ambre', gran: 'capacitatCapsa', mini: 'capacitatCapsa', formes: 'capacitat capacitats capacidad capacidades capasitat' },
        llibre: { text: 'Llibre de 2n, activitat 5.10', url: 'https://llibre.step-quiz.net/2eso.html#ud5-10' },
        trets: [
            { id: 'magnitud', val: ['S', 'S'], diu: 'soc una magnitud', nosaltres: 'som magnituds', pista: 'Pensa en una capsa amb les parets molt gruixudes.' },
            { id: 'recipients', val: ['S', 'S'], diu: 'em tenen tots els recipients', pista: 'Pensa en una ampolla.' },
            { id: 'unitats', val: ['S', 'S'], feble: 'A tots dos ens pots mesurar en litres o en cm³, perquè 1 litre és exactament 1 dm³. Què mesurem cada un?', diu: 'em pots mesurar en litres o en cm³', pista: 'Pensa que 1 litre és exactament 1 dm³.' },
            { id: 'superficie', val: ['N', 'N'], revers: ['ocupa', 'dins'], diu: 'mesuro una superfície', nega: ['no mesuro cap superfície', 'no mesuro cap superfície'], pista: 'Pensa en una capsa amb les parets molt gruixudes.' },
            { id: 'ocupa', val: ['S', 'N'], revers: 'dins', diu: 'mesuro l’espai que ocupa un cos', nega: 'no mesuro tot l’espai que ocupa un cos', pregunta: 'Què mesuro?', pista: 'Pensa en una capsa amb les parets molt gruixudes.' },
            { id: 'dins', val: ['N', 'S'], revers: 'ocupa', diu: 'mesuro el que hi cap a dins d’un recipient', nega: 'no mesuro el que hi cap a dins', pregunta: 'Què mesuro?', pista: 'Pensa en una capsa amb les parets molt gruixudes.' },
            { id: 'tots', val: ['S', 'N'], diu: 'em tenen tots els cossos', nega: 'no em tenen tots els cossos', pregunta: 'Em té una pedra?', contra: 'I a mi?', pista: 'Pensa en una pedra. Ocupa un espai? Hi cap alguna cosa a dins?' },
            { id: 'fora', val: ['S', 'N'], revers: 'dedins', diu: 'em calcules amb les mides de fora', nega: 'no em calcules amb les mides de fora', pregunta: 'Amb quines mides em calcules, amb les de fora o amb les de dins?', contra: 'I a mi?', pista: 'Pensa en una capsa amb les parets molt gruixudes.' },
            { id: 'dedins', val: ['N', 'S'], revers: 'fora', diu: 'em calcules amb les mides de dins', nega: 'no em calcules amb les mides de dins', pregunta: 'Amb quines mides em calcules, amb les de fora o amb les de dins?', contra: 'I a mi?', pista: 'Pensa en una capsa amb les parets molt gruixudes.' },
            { id: 'murs', val: ['S', 'N'], diu: 'compto també l’espai que ocupen les parets', nega: 'no compto l’espai que ocupen les parets', pregunta: 'Compto l’espai que ocupen les parets?', contra: 'I jo?', pista: 'Pensa en una capsa amb les parets molt gruixudes.' },
            { id: 'parets', val: ['N', 'S'], diu: 'disminueixo quan les parets són més gruixudes i per fora no canvia res', nega: 'no disminueixo quan les parets són més gruixudes i per fora no canvia res', pregunta: 'Què em passa si les parets són més gruixudes i per fora no canvia res?', contra: 'I a mi?', pista: 'Recorda la capsa de 12 cm d’aresta.' },
            { id: 'mes', val: ['S', 'N'], revers: 'menys', diu: 'tinc el valor més gran dels dos, en un mateix recipient', nega: 'no tinc el valor més gran dels dos', pregunta: 'En un mateix recipient, tinc el valor més gran o el més petit?', contra: 'I jo?', pista: 'Pensa que les parets també ocupen espai.' },
            { id: 'menys', val: ['N', 'S'], revers: 'mes', diu: 'tinc el valor més petit dels dos, en un mateix recipient', nega: 'no tinc el valor més petit dels dos', pregunta: 'En un mateix recipient, tinc el valor més gran o el més petit?', contra: 'I jo?', pista: 'Pensa que les parets també ocupen espai.' },
        ],
        mira: {
            lema: 'Tenim una maleta. Quant espai ocupa al cotxe? Quanta roba hi cap a dins?',
            cartes: [
                { text: 'És l’espai que ocupa un cos. Per exemple, per fora aquesta capsa tancada és un cub de 12 cm d’aresta. Per tant, el seu volum és de 12³ = 1.728 cm³.', trets: ['ocupa', 'fora'] },
                { text: 'És el que hi cap a dins d’un recipient. Per exemple, per dins aquesta capsa és un cub de 10 cm d’aresta. Per tant, la seva capacitat és de 10³ = 1.000 cm³, és a dir, 1 litre.', trets: ['dins', 'dedins'] },
            ],
            comuns: [
                { text: 'Són magnituds que usem quan mesurem recipients, com ara una capsa, una ampolla o una nevera.', tret: 'recipients' },
                { text: 'Podem fer servir les mateixes unitats, perquè 1 litre és exactament 1 dm³. Per exemple, una ampolla d’1,5 litres té una capacitat de 1.500 cm³.', tret: 'unitats' },
            ],
            repte: {
                dibuix: 'parets',
                titol: 'Canvia el gruix de les parets, sense canviar la capsa per fora, i observa quanta sorra hi cap.',
                text: 'Per fora, la capsa sempre fa 12 cm d’aresta. Mou el control fins que la capacitat sigui d’1 litre.',
                control: 'Gruix',
                min: 0.5,
                max: 4,
                pas: 0.5,
                inici: 3,
                bo: [1],
                diu: 'Les parets fan {a} cm de gruix i, per dins, la capsa fa {b} cm d’aresta. Hi caben {V} cm³ de sorra. En canvi, el volum de la capsa tancada no canvia i sempre és de 1.728 cm³.',
                fet: 'Les parets fan 1 cm de gruix i, per dins, la capsa fa 10 cm d’aresta. Per tant, la capacitat és de 1.000 cm³, és a dir, 1 litre. En canvi, el volum continua sent de 1.728 cm³.',
            },
            solapes: [
                {
                    p: 'Una maleta amb forma d’ortoedre fa 55 cm × 40 cm × 20 cm per fora. Hi caben 44 litres de roba?',
                    r: 'No. 55 · 40 · 20 = 44.000 cm³, és a dir, 44 litres, però aquest és el volum de la maleta. La capacitat sempre és més petita, perquè les parets també ocupen espai.',
                    dibuix: 'maleta',
                },
                {
                    p: 'Què s’ha de complir perquè una nina russa càpiga a dins d’una altra?',
                    r: 'El volum de la nina petita ha de ser més petit que la capacitat de la nina gran. A més, la forma ha d’encaixar. Per exemple, un llapis té poc volum, però no cap en una capsa de llumins.',
                    dibuix: 'nines',
                },
            ],
            relacio: {
                dibuix: 'bolaInevera',
                punts: [
                    {
                        frase: 'El volum és l’espai que ocupa un cos.',
                        detall: 'Tots els cossos tenen volum. Per exemple, una bola de ferro massissa té volum, encara que a dins no hi càpiga res.',
                    },
                    {
                        frase: 'En canvi, la capacitat és el que hi cap a dins d’un recipient.',
                        detall: 'Per exemple, la capacitat d’una nevera ens diu quant menjar hi cap, però no ens diu quant espai ocupa a la cuina.',
                    },
                ],
            },
        },
        endevina: {
            endevinalles: [
                { diu: 'Una pedra em té, encara que a dins no hi càpiga res.', tret: 'tots', per: 'Tots els cossos ocupen un espai i, per tant, tenen volum. En canvi, només els recipients tenen capacitat.' },
                { diu: 'Si fem més gruixudes les parets d’un termo, sense canviar-lo per fora, jo disminueixo.', tret: 'parets', per: 'Com més gruixudes són les parets, menys espai queda a dins. En canvi, per fora el termo no ha canviat i, per tant, el seu volum és el mateix.' },
                { diu: 'Em pots mesurar en litres o en cm³.', tret: 'unitats', per: '1 litre és exactament 1 dm³, és a dir, 1.000 cm³. Per això, tots dos podem fer servir aquestes unitats.' },
                {
                    diu: 'Dic quant paper fa falta per embolicar una capsa.',
                    altre: { nom: 'l’àrea', gran: 'areaQuadrats', to: 'h-verd' },
                    per: 'El paper cobreix la superfície de la capsa, i jo mesuro superfícies. En canvi, el volum mesura un espai, i la capacitat també.',
                },
                { diu: 'La capacitat d’una capsa és més gran que el seu volum.', smm: true, ok: 2, per: 'L’espai de dins només és una part de l’espai que ocupa la capsa tancada, perquè les parets també ocupen espai. Com més primes són les parets, més s’assemblen tots dos valors, però la capacitat sempre és més petita.', dibuix: 'paretsPrimes' },
            ],
            final: {
                p: 'Enfonsem una ampolla de vidre buida en una galleda plena d’aigua, primer tancada i després oberta. Quanta aigua surt cada vegada?',
                r: 'Si és tancada, surt tanta aigua com el volum de l’ampolla. En canvi, si és oberta, l’aigua hi entra i només surt tanta aigua com el volum del vidre. Sense comptar el tap, la diferència és la capacitat.',
                dibuix: 'galledes',
            },
        },
        explica: {
            model: 'El volum és l’espai que ocupa un cos. La capacitat és el que hi cap a dins d’un recipient.',
            vague: 'Amb això encara no ens distingeixes. Pensa en una capsa amb les parets molt gruixudes. Què mesurem cada un?',
        },
        // Vocabulari del lector de frases (js/motor/lector.js)
        lector: {
            mots: {
                ocupa: 'ocupa ocupen ocupar ocupat',
                dins: 'cabuda dins dintre dentro interior cap caben cabre capiga conte contenen contenir contingut omple omplir omples posar guardar ficar entra',
                fora: 'fora fuera exterior',
                litres: 'litre litres ml mililitres cl dl',
                cubics: 'cm3 m3 dm3 mm3',
                superficie: 'superficie superficies area arees cm2 m2',
                recipient: 'recipient recipients envas envasos ampolla ampolles got gots capsa capses pot nevera botella',
                paret: 'paret parets gruix gruixudes gruixuda',
                gran: 'gran grans major majors gros grossa supera superen superior superiors',
                petit: 'petit petita petits petites menor menors inferior inferiors',
                espai: 'espai espais espacio lloc',
                cosfisic: 'cos cossos objecte objectes cosa',
                magnitud: 'magnitud magnituds',
                massis: 'pedra pedres dau daus roca roques totxo totxos massis massissa massissos massisses ferro plom',
            },
            expressions: [
                ['hi cap', 'dins'], ['no hi cap res', 'massis'], ['no hi cap', 'no dins'], ['hi caben', 'dins'], ['pot cabre', 'dins'], ['poden cabre', 'dins'], ['hi pot cabre', 'dins'], ['hi pots posar', 'dins'], ['es pot posar', 'dins'], ['pots posar', 'dins'], ['pot contenir', 'dins'], ['hi pots ficar', 'dins'], ['es pot omplir', 'dins'], ['espai de dins', 'dins'], ['espai que hi ha a dins', 'dins'], ['espai que hi ha dins', 'dins'], ['espai interior', 'dins'], ['espai que queda a dins', 'dins'], ['espai buit', 'dins'], ['la part de dins', 'dins'], ['cap a dins', 'dins'], ['cap dins', 'dins'], ['a dins', 'dins'],
                ['espai que ocupa', 'ocupa'], ['lloc que ocupa', 'ocupa'], ['espai que agafa', 'ocupa'], ['lloc que agafa', 'ocupa'], ['espai ocupat', 'ocupa'], ['espai necessita', 'ocupa'], ['espai necessites', 'ocupa'], ['espai necessiten', 'ocupa'], ['lloc necessita', 'ocupa'], ['lloc necessites', 'ocupa'], ['per posar lo', ''], ['per guardar lo', ''], ['per posar la', ''], ['per guardar la', ''], ['ocupa un espai', 'ocupa'], ['espai que ocupen', 'ocupa'],
                ['mides de fora', 'fora'], ['mesures de fora', 'fora'], ['per fora', 'fora'], ['part de fora', 'fora'], ['mides de dins', 'dins'], ['mesures de dins', 'dins'], ['per dins', 'dins'],
                ['metres quadrats', 'superficie'], ['centimetres quadrats', 'superficie'], ['cm quadrats', 'superficie'], ['m quadrats', 'superficie'], ['unitats quadrades', 'superficie'], ['cap diferencia', ''],
                ['centimetres cubics', 'cubics'], ['metres cubics', 'cubics'], ['unitats cubiques', 'cubics'], ['cm cubics', 'cubics'], ['m cubics', 'cubics'],
                ['tots els cossos', 'totscossos'], ['tots els objectes', 'totscossos'], ['totes les coses', 'totscossos'], ['qualsevol cos', 'totscossos'], ['qualsevol objecte', 'totscossos'], ['tot te volum', 'totscossos'], ['una pedra', 'totscossos'], ['una bola', 'totscossos'], ['nomes els recipients', 'nomesrec'], ['nomes el tenen els recipients', 'nomesrec'], ['nomes en tenen els recipients', 'nomesrec'], ['nomes la tenen els recipients', 'nomesrec'], ['nomes tenen els recipients', 'nomesrec'], ['nomes ho tenen els recipients', 'nomesrec'],
                ['te volum i capacitat', '@AB enrecipients'], ['te capacitat i volum', '@AB enrecipients'], ['tenen volum i capacitat', '@AB enrecipients'], ['tenen capacitat i volum', '@AB enrecipients'],
                ['hi cap poc', '@B dins'], ['hi cap poca cosa', '@B dins'], ['hi caben poques coses', '@B dins'], ['hi cap molt', '@B dins'], ['hi cap molta cosa', '@B dins'], ['hi caben moltes coses', '@B dins'],
                ['litre es el mateix que un', 'litres'], ['litre es igual a un', 'litres'], ['litre es igual que un', 'litres'], ['litre es el mateix que 1', 'litres'], ['litre es igual a 1', 'litres'], ['litre es igual que 1', 'litres'], ['decimetre cubic', 'cubics'], ['decimetres cubics', 'cubics'], ['centimetre cubic', 'cubics'],
                ['compta el gruix', 'ambparets'], ['inclou el gruix', 'ambparets'], ['te en compte el gruix', 'ambparets'],
                ['pot ser d una cosa plena', 'totscossos'], ['a dins no hi cap res', 'massis'], ['no hi cap res a dins', 'massis'], ['no hi cap res dins', 'massis'], ['que cap a', 'dins'], ['que cap a la', 'dins'], ['que cap a l', 'dins'], ['que cap al', 'dins'], ['que cap en', 'dins'],
                ['mes volum que capacitat', '@A gran'], ['menys capacitat que volum', '@B petit'], ['mes capacitat que volum', '@B gran'], ['menys volum que capacitat', '@A petit'],
                ['cosa plena', 'totscossos'], ['pilota plena', 'totscossos'], ['bola plena', 'totscossos'], ['cos ple', 'totscossos'], ['objecte ple', 'totscossos'], ['objecte es ple', 'totscossos'], ['cos es ple', 'totscossos'], ['objecte esta ple', 'totscossos'],
                ['mes gran', 'gran'], ['mes gros', 'gran'], ['mes petit', 'petit'], ['mes petita', 'petit'], ['1 l', 'litres'], ['2 l', 'litres'],
                ['no tots tenen', 'nomesrec'], ['no tots els cossos tenen', 'nomesrec'], ['no tots la tenen', 'nomesrec'], ['no tots en tenen', 'nomesrec'], ['no tots $', 'nomesrec'], ['no tots els objectes tenen', 'nomesrec'], ['no totes les coses tenen', 'nomesrec'], ['no tot te', 'nomesrec'],
                ['recipients tenen', 'enrecipients'], ['recipients no tenen', 'no enrecipients'], ['per a recipients', 'derecipients'], ['per als recipients', 'derecipients'], ['dels recipients', 'derecipients'], ['de recipients', 'derecipients'],
                ['inclou les parets', 'ambparets'], ['capacitat mes les parets', '@A ambparets'], ['capacitat mes el gruix de les parets', '@A ambparets'], ['volum menys les parets', '@B senseparets'], ['volum menys el gruix de les parets', '@B senseparets'], ['volum mes les parets', '@B ambparets'], ['capacitat menys les parets', '@A senseparets'], ['espai de les parets', 'ambparets'], ['espai que ocupen les parets', 'ambparets'], ['compta l espai de les parets', 'ambparets'], ['compta l espai que ocupen les parets', 'ambparets'], ['inclou tambe les parets', 'ambparets'], ['compta les parets', 'ambparets'], ['compta tambe les parets', 'ambparets'], ['comptant les parets', 'ambparets'], ['contant les parets', 'ambparets'], ['amb les parets', 'ambparets'], ['te en compte les parets', 'ambparets'], ['tambe les parets', 'ambparets'], ['sense les parets', 'senseparets'], ['sense comptar les parets', 'senseparets'], ['sense contar les parets', 'senseparets'],
                ['depen del gruix', 'gruix'], ['depen de les parets', 'gruix'], ['depen de com son de gruixudes les parets', 'gruix'],
            ],
            negaTot: true,
            tapa: { dins: ['cosfisic'] },
            noms: {},
            adjs: { igual: true, diferent: true },
            sols: { ocupa: 1, dins: 1, fora: 1, litres: 1, cubics: 1, superficie: 1, gran: 1, petit: 1, magnitud: 1, massis: 1, totscossos: 1, nomesrec: 1, enrecipients: 1, derecipients: 1, ambparets: 1, senseparets: 1, gruix: 1 },
            temes: {},
            compara: {},
            ortografia: { '@A': 'volum', '@B': 'capacitat', superficie: 'superfície' },
            escriptura: { volumen: 'volum', volumens: 'volums', capacidad: 'capacitat', capacidades: 'capacitats', capasitat: 'capacitat', espacio: 'espai', dentro: 'dins', fuera: 'fora', botella: 'ampolla' },
            conceptes: {
                ocupa: ['ocupa', 1], dins: ['dins', 1], fora: ['fora', 1], litres: ['unitats', 1], cubics: ['unitats', 1], superficie: ['superficie', 1], gran: ['mes', 1], petit: ['menys', 1], totscossos: ['tots', 1], massis: ['tots', 1], magnitud: ['magnitud', 1], nomesrec: ['tots', -1], derecipients: ['tots', -1, { A: null, AB: null, null: null }], enrecipients: ['recipients', 1], ambparets: ['murs', 1], senseparets: ['murs', -1], gruix: ['parets', 1, { A: null, AB: null, null: null }],
            },
            anula: {},
            confusions: [
                { si: function (r, t) { return /(s[oó]n|[eé]s) (el mateix|iguals|igual|la mateixa cosa)|signifiquen el mateix|mesuren el mateix|no hi ha (cap )?difer[eè]ncia/i.test(t) && !/\bno (?!hi ha)|prim|gaireb[eé]|quasi|casi|litre|\bdm|\bcm/i.test(t) && !r.af.some(function (e) { return e.qui === 'A' || e.qui === 'B'; }); }, qui: 'AB', diu: 'No som el mateix. Pensa en una capsa amb les parets molt gruixudes. Què mesurem cada un?' },
                { ver: 'mig', si: function (r, t) { return gruix(t) === true; }, qui: 'AB', diu: 'És veritat, si per fora no canvia res. I què mesurem cada un?' },
                { si: function (r, t) { return gruix(t) === false; }, qui: 'AB', diu: 'Imagina’t que les parets són cada vegada més gruixudes i per fora no canvia res. Què ocorre amb l’espai de dins?' },
                { ver: 'mig', si: function (r, t) { return /(gaireb[eé]|quasi|casi|pr[aà]cticament) (el mateix|igual)|\bmolt volum.{0,12}\b(poca|menys) capacitat|\bpoca capacitat.{0,12}\bmolt volum/i.test(t) && !/\bno\b/i.test(t); }, qui: 'AB', diu: 'És veritat que pot ocórrer, i depèn del gruix de les parets. Què mesurem cada un?' },
                { si: function (r, t) { return /\bpoc volum.{0,12}\b(molta|m[eé]s) capacitat|\b(molta|m[eé]s) capacitat.{0,12}\b(poc|menys) volum/i.test(t) && !/\bno\b/i.test(t); }, qui: 'AB', diu: 'Això no pot ocórrer en un mateix recipient, perquè les parets també ocupen espai. Què mesurem cada un?' },
                { si: function (r, t) { return /\bpes(a|en|ar)?\b|\bmassa\b|\bquilos?\b|\bkg\b/i.test(t); }, qui: 'AB', diu: 'Cap dels dos no diu quant pesa una cosa. Una capsa plena de plomes i una capsa plena de sorra poden tenir el mateix volum i la mateixa capacitat, però pesen diferent. Què mesurem cada un?' },
            ],
        },
    };
})());
