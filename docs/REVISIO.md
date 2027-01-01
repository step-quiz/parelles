# Text and mathematics review

One row per built pair. The assistant drafts the texts; the owner reviews them sentence by sentence in the artifact «Textos de
Parelles, frase per frase» (see `docs/STATE.md`) before a lot is published. If a text changes later, set its row back to `pending`.

| Pair | Drafted | Texts reviewed | Mathematics reviewed | Published |
|---|---|---|---|---|
| `quadrat-rombe` | 2026-12-25 | 2026-12-25 | 2026-12-25 | 2026-12-25 |
| `con-cilindre` | 2026-12-25 | 2026-12-25 | 2026-12-25 | 2026-12-25 |
| `area-perimetre` | 2026-12-25 | 2026-12-25 | 2026-12-25 | 2026-12-25 |
| `circumferencia-ellipse` | 2026-12-25 | 2026-12-26 | 2026-12-26 | 2026-12-26 |
| `aresta-costat` | 2026-12-25 | 2026-12-26 | 2026-12-26 | 2026-12-26 |
| `altura-costat` | 2026-12-25 | 2026-12-26 | 2026-12-26 | 2026-12-26 |
| `hexagon-regular-irregular` | 2026-12-25 | 2026-12-26 | 2026-12-26 | 2026-12-26 |
| `prisma-piramide` | 2026-12-25 | 2026-12-26 | 2026-12-26 | 2026-12-26 |
| `longitud-circumferencia-area-cercle` | 2026-12-25 | 2026-12-26 | 2026-12-26 | 2026-12-26 |
| `circumferencia-cercle` | 2026-12-25 | 2026-12-26 | 2026-12-26 | 2026-12-26 |
| `cub-ortoedre` | 2026-12-25 | 2026-12-26 | 2026-12-26 | 2026-12-26 |
| `area-volum` | 2026-12-25 | 2026-12-26 | 2026-12-26 | 2026-12-26 |
| `quadrat-rectangle` | 2026-12-26 | 2026-12-26 | 2026-12-26 | 2026-12-26 |
| `equilater-isosceles` | 2026-12-26 | 2026-12-26 | 2026-12-26 | 2026-12-26 |
| `radi-diametre` | 2026-12-26 | 2026-12-26 | 2026-12-26 | 2026-12-26 |
| `diametre-corda` | 2026-12-26 | 2026-12-26 | 2026-12-26 | 2026-12-26 |
| `convex-concau` | 2026-12-26 | 2026-12-27 | 2026-12-27 | 2026-12-27 |
| `secants-perpendiculars` | 2026-12-26 | 2026-12-27 | 2026-12-27 | 2026-12-27 |
| `iguals-semblants` | 2026-12-26 | 2026-12-27 | 2026-12-27 | 2026-12-27 |
| `poliedre-revolucio` | 2026-12-27 | 2027-01-01 | 2027-01-01 | 2027-01-01 |
| `volum-capacitat` | 2026-12-27 | 2027-01-01 | 2027-01-01 | 2027-01-01 |
| `central-inscrit` | 2026-12-27 | 2027-01-01 | 2027-01-01 | 2027-01-01 |
| `piramide-con` | 2026-12-27 | 2027-01-01 | 2027-01-01 | 2027-01-01 |

The texts of the interface (`js/ui/textos.js`) were approved on 2026-12-25, and the three added later for lot 2 (`conversa.iQueAMi`, `conversa.iAMiCurt`, `mira.perque`) on 2026-12-26.
The four added with lot 3 (`conversa.siATots`, `conversa.iATots`, `conversa.iJoTampoc`, `conversa.joTampoc`) were on the page with the mark «nova», and he left them as they were (2026-12-26).

Four sentences of approved pairs changed on 2026-12-26 because he had corrected the same claim in a new pair, with his yes in a dialog: `trets.eixos.pista` of `quadrat-rectangle`, `hexagon-regular-irregular` and
`circumferencia-ellipse` (there «de manera que les dues meitats encaixin bé», since they have no sides), and riddle 4 of `circumferencia-cercle` («tants radis com vulguem»).

Fifteen more on 2026-12-27, for the same reason and also with his yes: the 14 hints «Mira’m bé els/les…» of `quadrat-rombe`, `quadrat-rectangle`, `hexagon-regular-irregular`, `equilater-isosceles` and `cub-ortoedre`, now «Fixa’t bé en els
meus/les meves…», and the model answer of `secants-perpendiculars` («formen **un angle** de 90°», as in his sentence of Mira).

## Historical claims made in the texts

None. The owner deleted Eudoxus from `con-cilindre` (2026-12-25), and the assistant deleted Dido from `area-perimetre` for the same reason: a curiosity
has to be a mathematical fact.

## Mathematical claims worth a second look

- `area-perimetre`, riddle 2: scaling a figure by 2 multiplies its perimeter by 2 and its area by 4. The riddle says «sense
  canviar la seva forma»: without similarity the claim is false.
- `area-perimetre`, riddle 1: walking once along the edge of a field covers exactly its perimeter. (A picture frame does not: its outer edge is longer.)
- `area-perimetre`, flap 2: isoperimetric theorem, «de totes les figures planes que tenen el mateix perímetre, el cercle sempre és la que té més àrea».
  With 12 m of rope: equilateral triangle 6.93 m², square 9 m², circle 11.46 m².
- `area-perimetre`, challenge: 4 × 3 needs the least fence **among the five fields shown** (whole metres). Among all rectangles of 12 m² the square of side
  √12 m needs less (13.86 m), so the text says «tots aquests camps».
- `area-perimetre`, relation (his example): rectangles of 3 cm × 4 cm and 6 cm × 2 cm have the same area, 12 cm², and perimeters of 14 cm and 16 cm.
- `area-perimetre`, riddle 5: 4 m × 4 m has more area than 12 m × 1 m (16 > 12 m²) and less perimeter (16 < 26 m).
- `quadrat-rombe`: because definitions are inclusive, the rhombus never says «no tinc els angles rectes» but «puc no tenir els
  angles rectes», and never «no som iguals» but «no sempre som iguals».
- `quadrat-rombe`, challenge, `mira.repte.diu`: unequal diagonals prove that the tiles are not squares, not that they are rhombi (that follows from the
  equal sides). Hence «Són rombes **però no quadrats**, i ho pots veure perquè…» (his choice, 2026-12-25).
- `con-cilindre`, last act: a frustum needs a cut parallel to the base; the question says so.
- `con-cilindre`, riddle 4: a right triangle turned around its hypotenuse gives two cones that share their base (the foot of the altitude always
  lies inside the hypotenuse). Checked numerically for 3-4-5.
- `con-cilindre`, flap 2: «exactament tres» holds for equal base and equal height, and the sentence says so («sempre que»). The condition is sufficient,
  not necessary (r = 2, h = 1 against R = 1, H = 4 also gives one third), so never write «només si» there.
- `area-perimetre`, last act: x² = 4x has only one positive solution, x = 4, so 4 m × 4 m is the only square whose area (m²) and perimeter (m) are the
  same number. The coincidence depends on the unit; the text says «si mesures en metres».

### Lot 2 (the table above says which pairs he has reviewed)

- `circumferencia-ellipse`: inclusive definition (every circumference is an ellipse with equal diameters). The two-nail construction covers both because
  the nails may coincide. Rope 10 cm, nails at distance v: diameters 10 cm and √(100 − v²) cm. An egg has one axis of symmetry only because one end is
  more pointed than the other (a hen's egg); an ellipse has at least two, hence his «sempre podem trobar DOS eixos» (a circumference has infinitely many).
- `aresta-costat`: by his textbook's definition (2n 5.7) an edge is a **segment** where two faces meet, so a cylinder has none. The same segment is an
  edge of the polyhedron and a side of two faces: `poliedre`/`poligon` are therefore about what it is *called* («em dic així als poliedres»), never
  «l'aresta no és un costat». Net of the cube: 24 sides, 5 folds, 14 free sides, 12 edges. Football: (12 · 5 + 20 · 6) / 2 = 90 seams.
  Flap 1: he wrote «un cilindre no té cap segment». The lateral surface is full of segments that go from one base to the other (his own textbook, 2n 5.9, calls the
  one of the cone «generatriu»; the drawing shows two), so the assistant added «on es trobin dues cares»: the only edge-like curves of a cylinder are the two
  circumferences. Euler's sum is out: he deleted the last act.
- `altura-costat`: the height goes to the *line* of the base (it may fall outside). It is less than or equal to **the two sides that start at the same vertex**, with equality only when that
  side is perpendicular to the base; the base is not included (sides 13, 13 and 10 cm: height 12 cm > base 10 cm, flap 1). «Costat inclinat» is never perpendicular, so it is always
  strictly longer. The height is sometimes a side (right triangle, a leg as base), hence `perimetre: ['V', 'S']`. The text says that we *use* the height for the area, not that it is
  «necessària» (the owner's word in chat): the three sides are enough (Heron). Triangle of the conclusion: 5, 5 and 6 cm, height 4 cm, perimeter 16 cm, area 12 cm².
  Flap 3: he cut «, o les seves prolongacions,». «Les tres altures sempre es tallen en un mateix punt» is the theorem of the orthocentre as it is usually stated, with heights as lines; in an
  obtuse triangle the three *segments* do not meet, only their lines do. Kept as he wrote it (he had read the other version), and told him. The drawing is an acute triangle.
- `hexagon-regular-irregular`: irregular = not all sides equal **or** not all angles equal; so an irregular hexagon may have equal sides, or equal angles, but not both. The owner asked in
  chat (2026-12-26) whether it can*not* have all its angles equal: it can. Flap 2 shows it: cut the corners of an equilateral triangle of side 9, parallel to the opposite sides, by 1, 2 and 3;
  every angle is 120° and the sides are 1, 6, 2, 4, 3 and 5. His model answer, «o bé té costats diferents, o bé té angles diferents», is an inclusive «or»: most irregular hexagons fail in both. The angle sum: any
  hexagon, convex or not, splits into 4 triangles by diagonals (the drawing `quatreTriangles` uses the three from one vertex). Same thing with four sides (rhombus, rectangle, square); only for triangles does one condition imply the other.
  The figure has integer angles 105, 135, 100, 125, 140, 115 (sum 720). Pentagons: 3 · 108° = 324° < 360° < 4 · 108°. Last act: with a compass opening a little
  smaller than the radius, five equal chords subtend less than 60° each, so the sixth side is longer: 2r·sin(2.5θ) > 2r·sin(θ/2) for 0 < θ < 60°.
- `prisma-piramide`: last act: a pyramid on an n-gon has n + 1 faces and a prism n + 2, so the least are 4 and 5; three planes never bound a solid.
  Lateral faces of a prism are parallelograms, not always rectangles. A prism does have vertices: «el prisma no té vèrtexs» is answered as false.
  A cube splits into three congruent pyramids whose base is a face and whose height is the edge. Edges of a pyramid: 2n, always even.
- `longitud-circumferencia-area-cercle` (named «Longitud i àrea del cercle» until 2026-12-26): a circle has no length; its boundary has. He wrote «entre 63 m i 64 m» for a round town square («plaça») of radius 10 m; 2π · 10 = 62.83, so it says «entre 62 m i 63 m»
  (corrected and told). His card says «el perímetre de la circumferència», as his 4t ESO booklet does; strictly the perimeter is the circle's (so the tables of the IEC dictionary of mathematics). It is common
  usage, not an error: kept, and told. Rope around the Earth: 1 / (2π) = 0.159 m whatever the radius, but the
  area inside the rope grows by 2πR·h + πh² = R · 1 m + 0.08 m² ≈ 6.38 km² with R = 6,378,137 m («més de 6 km²»). «Entre el seu diàmetre sempre surt π»: all circles are similar; the area follows from the
  circumference (flap 2, half the circumference times r). «Més de tres vegades el diàmetre» is always true because π > 3.
  Flap 2: the rearranged sectors only tend to a rectangle πr × r; the text says «s’assemblarà … com més sectors tallem, més …».
- `circumferencia-cercle`: the disc includes its boundary; the centre belongs to the disc and not to the circumference. Two different circumferences share 0, 1 or 2 points.
  Last act: a line has no width, so whatever is cut out of paper is a ring (an annulus: his textbook, 1r 7.8, says «anell» and «corona»), and a ring has an area.
- `cub-ortoedre`: inclusive definition; «totes les cares són rectangles» is said of both. The 11 nets were computed (11 of the 35 hexominoes fold into a cube) and
  a test folds them again. Among boxes of equal volume the cube has the least area (AM–GM): 600 cm² against 700 cm² for 5 × 10 × 20.
- `area-volum`: the two big figures are a rectangle of 4 × 3 small squares and a cuboid of 4 × 3 × 2 small cubes on the same base (his request, 2026-12-26: never a square and a cube there). The units of the
  conclusion, 1 cm² and 1 cm³, are a square and a cube by definition. «Té la mateixa àrea que 12 quadrats d’1 m de costat junts», not «hi caben 12 quadrats» (false for a wall 0.5 m high). 2 × 2 × 2 has 8 cm³ and
  24 cm²; 7 × 1 × 1 has 7 cm³ and 30 cm².

### Lot 3, group 1 (reviewed 2026-12-26)

Every number below is computed again by suite «3 ter» of `tests/parelles.test.js` from the drawing.

- `quadrat-rectangle`: a square is a rectangle (inclusive). Diagonals of a v × 4 rectangle meet at 2·atan(4/v), rounded to degrees («uns»), 90° only for v = 4. Grid of 2 × 2: 5 squares and 9 rectangles, the 5
  squares among them. Frame with equal opposite sides, 68 × 51 cm: diagonals 85 and 85, or 97 and 71 when skewed (97² + 71² = 2 · (68² + 51²), parallelogram law). The question gives «costats oposats iguals» because
  equal diagonals alone do not make a rectangle (an isosceles trapezium has them). «Cap angle no és recte»: in a parallelogram one right angle makes the four of them right.
- `equilater-isosceles`: an equilateral triangle is isosceles. Nine equal sticks: 4-4-1 and 3-3-3 (2-2-5 does not close, since 2 + 2 < 5). An isosceles triangle with a 60° angle is equilateral, wherever that angle is (both
  cases are in the text). Third side of the challenge: 10·sin(v/2) cm. The three heights are equal only in the equilateral one; an isosceles triangle always has two equal.
  His edits: «alguns costats iguals» for what both share (true with two and with three), and «de manera que els costats encaixin bé» in the hint about folding: without it, a rectangle can be folded in half in infinitely many ways.
- `radi-diametre`: «radi» is the segment and also its length, as in his 1r 6.2. Six coins around an equal one: centres at distance 2r, six equilateral triangles, 6 · 60° = 360°, so *exactly* six. Two parallel tangents are one
  diameter apart (the plate between two books). «Un diàmetre mesura més que un radi» is «de vegades»: always in the same circumference, but a radius of 5 cm is longer than a diameter of 4 cm.
- `diametre-corda`: a diameter is a chord. Chord at distance d from the centre with r = 5: 2·√(25 − d²) = 9.8, 9.2, 8 and 6 cm. Three straight cuts: 6 pieces if they share one point, 7 (the most) if they meet in three different points inside. The corner of
  a sheet on the circumference marks a diameter, and the last act proves it with two isosceles triangles: 180° : 2 = 90°. «Una corda mesura més que un diàmetre» (same circumference): never, by the triangle inequality with the two radii.

### Lot 3, group 2

He reviewed it on 2026-12-27 and removed two of the five pairs after seeing them built: `recta-segment` and `complementaris-suplementaris` («no m’agraden»).

Every number below is computed again by suite «3 ter» of `tests/parelles.test.js` from the drawing.

- `convex-concau`: a polygon is convex if all its interior angles are less than 180°, concave if some angle is more (his 2n 5.1); no vertex has exactly 180°, so every polygon is one or the other. Used without proof: with all its angles under 180° a
  simple polygon is convex; any simple polygon can be cut into triangles by inner diagonals, so the sum of the angles depends only on the number of sides (540° for the two pentagons of the cards, 360° for a quadrilateral); a straight cut of a convex polygon
  always gives two pieces; a concave polygon always has a diagonal that is not entirely inside. The M gives five pieces with one cut (it crosses four strokes). Star: 5 · 36° + 5 · 252° = 1440° = 8 · 180°.
  A circle is a convex figure, not a polygon. The line around a figure is its «vora» and «perímetre» is the length of that line (his 1r 6.4 and 7.5, and the pair `area-perimetre`), so the rubber band touches «tota la seva vora». Museum: from any point of a convex room everything is seen; an L is seen whole from the square that its two arms share; no point sees the whole U of the drawing, and two do (checked on a grid).
- `secants-perpendiculars`: perpendicular lines are secant (his 1r 6.2: «un cas especial de secants»), so the title puts the special case first, as in every inclusive pair; the id keeps the order of the approved catalogue. The figure that speaks is one line, compared with a grey one. The grey line is
  never horizontal: «perpendicular» is not «vertical». A line has no «meitats» (no midpoint), only two «parts». A line has one direction and two «sentits»: «m’allargo **en els dos sentits**» is his; the draft said «en totes dues direccions», as his 1r 6.2. One angle of 90° is enough for the other three («si formen un angle de 90°», his). Path across a street at 30°: 1/sin 30° = 2, exactly double. Two lines perpendicular to a third are parallel in the plane, not in space (three edges of a cube). Clock: 11 meetings and 22 right angles every 12 hours; the
  second one after 3:00 is at 3 h + 360/11 min ≈ 3:32:44, hence «quasi les 3 i 33».
- `iguals-semblants`: equal figures are similar with ratio 1 (his 2n 5.3 defines similar as «mateixa forma, però **poden** tenir mides diferents»). All squares are similar: equal angles, and sides in proportion because the four sides of each square are equal; rectangles are not (3 × 2 and 6 × 4 yes, 3 × 2 and 6 × 3 no). A photo stretched only sideways turns a circumference into an ellipse: his sentence says «circumferència», so the sun of the drawing has
  its edge drawn as a line. Ratio 2 multiplies the area by 4.
  Joining the midpoints of a triangle gives four equal triangles of ratio 1/2. «Equivalents» = same area. A4: 29.7 : 21 = 1.4143 and 21 : 14.85 = 1.4141 (21 : 14.8, the real A5, = 1.4189), all between 1.41 and 1.42, which illustrates the similarity but does not prove it: no «perquè» there. A turned or flipped copy is still equal.

### Lot 3, group 3 (the last four pairs; he approved the 442 sentences as they were, 2027-01-01)

Every number below is computed again by suite «3 quater» of `tests/parelles.test.js` from the drawing.

- `central-inscrit`: «abraçar un arc» is defined on the page as the part of the circumference between the two sides. The proof of «inscribed = half of central» is complete: the challenge does the case with one side through the centre (two radii make an isosceles triangle, 180° − 80° = 100°), the first flap
  adds two such cases (20° + 30°, 40° + 60°); the third case, centre outside the angle, is a subtraction and is not told. The slider goes from −20° to 200°, always on the major arc: on the minor arc AB the inscribed angle would embrace the other arc (130°). «Un angle inscrit és més petit que un angle central»: **de vegades**, always if the arc is
  the same (80° and 60° in the drawing, different arcs). A central angle may be 180° or more, an inscribed one may not. Exterior angle (riddle 4): half the *difference* of the two arcs between its sides; the first draft compared it with the inscribed angle «of the same arc», which is false if the vertex is outside but close to that arc.
  Goal: 7.32 m between the posts and a goal area 5.5 m away from each one, to scale; from every point of the arc the goal is seen at 30° (seen from above, as a segment). The same holds behind the goal; the text only speaks of the arc through the place where the player is, and gives it the name of his 2n 5.6, «arc capaç». Clock: 1 hour is 30° of central angle and 15° of inscribed angle; the
  three angles embrace the 12 hours, 12 · 15° = 180° whatever the three numbers are.
- `piramide-con`: never «un con és una piràmide amb la base rodona» (his textbook puts the pyramid among the polyhedra, 2n 5.7, and the cone among the solids of revolution, 2n 5.9). Same base area and same height give the same volume, with *any* base: at each height both sections have area (1 − t)² · A (Cavalieri). The drawing: square of side 10 cm and circle of radius 10/√π cm, 100 cm²; at half height, 25 cm².
  «El con no té arestes»: an edge is a segment where two faces meet (his 2n 5.7), as in `aresta-costat`. The lateral surface of a right cone is a circular sector; with r = 3 and h = 4 the generatrix is 5 and the angle 360° · 3 : 5 = 216°. A pyramid on an n-gon has n + 1 faces and n + 1 vertices, always. The tip cut at half height is similar to the
  whole with ratio 1/2, so it has 1/8 of the volume, in both.
- `poliedre-revolucio`: his textbook's names (2n 5.7 and 5.9; exercise 90 there is «Poliedre o revolució?»). The two groups are disjoint, but not all the solids are in one of them: half a cylinder is in neither (riddle 4). A solid of revolution always has some curved surface; it may have flat faces too (a cylinder has two), so «no té cares planes» is not judged as true. Axis: «una volta sencera» is part of the
  definition. Rectangle turned around a side: cylinder; around a diagonal: a solid with a vertex at each end (32 × 56 in the drawing); hence «de vegades». The doughnut needs the axis outside the circle. Classic football: with flat pieces it is a polyhedron of 32 faces; inflated, it is not. Ramp: on a ramp the cone does not go straight down, it turns around
  its vertex until the base is at the bottom, so the drawing and the text say so. Cube spun around a diagonal: two cones (up to 1/3 and from 2/3 of the diagonal) and a one-sheeted hyperboloid between them, whose waist is √3/2 of its widest radius. A prism with 1.000 faces: 998 lateral faces and 2 bases.
- `volum-capacitat`: his 2n 5.10 says «el volum és l’espai que ocupa el cos; la capacitat és el que hi cap a dins. Per a un recipient prim, són pràcticament el mateix». «Volum» of a container is the space it occupies **closed**, and the text always says «tancada». In the list he had approved, the challenge was a cup whose wall got thicker; an open cup made of more glass displaces more water, so its «volum» would have been ambiguous. It is now a closed box of 12 cm outside: walls of 1 cm leave exactly
  10³ = 1.000 cm³ = 1 litre, and the volume stays at 12³ = 1.728 cm³. Suitcase of 55 × 40 × 20 cm: 44 litres are its volume, not its capacity. Russian dolls: volume of the small one < capacity of the big one is necessary, not sufficient («la forma ha d'encaixar»: a pencil and a matchbox). Bottle of 500 cm³ made of 150 cm³ of glass: closed, 650 cm³ of
  water go out; open, 150 cm³; the cap is not counted, and the text says so. 1 litre is *exactly* 1 dm³.
