# IrMO teaching map

Use these as lesson routes, not a fixed sequence. Explain standard mathematics in original words. Links identify official resources; fetch them when source-specific detail matters. Do not claim an official exercise or theorem has been checked solely from its title.

## Number theory

| Section | Prerequisites | Core idea and teaching cue | Evidence to move on |
| --- | --- | --- | --- |
| Divisibility and parity | Integer multiplication | Write even numbers as 2k and odd numbers as 2k+1; turn patterns into proofs | Explains a new parity argument for all integers |
| Remainders and modular arithmetic | Division with remainder | Explain congruence as equal remainders; enumerate exhaustive cases; squares modulo 3 or 4 are 0 or 1 | Uses a remainder restriction to rule out an integer equation and explains completeness |
| Factorisation and integer equations | Expanding brackets | Difference of squares; rearrange xy terms into a product equal to a constant; enumerate valid factor pairs | Finds all solutions and checks signs, domains, and completeness |
| Coprimality and Euclid's lemma | Divisors and primes | A common divisor divides the difference; for prime p, p dividing ab implies p divides a or b | Distinguishes the prime/coprime hypotheses from invalid cancellation |
| Greatest common divisor | Divisibility | Replacing b by b-ka preserves common divisors; use subtraction to simplify expressions | Justifies a gcd reduction, rather than only calculating it |
| Perfect squares | Prime factorisation; inequalities | Even prime exponents; coprime factors of a square are squares; trap expressions between consecutive squares | Chooses and justifies either a factorisation or bounding argument |

Important qualifications: a square may be zero; the coprime-factor square rule here concerns positive integers. From a dividing N and b dividing N, infer ab dividing N when gcd(a,b)=1. Avoid presenting this as true for arbitrary a,b. A prime dividing a square divides its base.

Sources: [official number theory page](https://www.irmo.ie/number_theory.html), linking to [Project PEN](https://projectpen.wordpress.com/all-issues/). The sequence above is editorial guidance, not a claim that IrMO publishes six matching handouts.

## Geometry

The [official geometry page](https://www.irmo.ie/geometry.html) lists these eight handouts by Sabin Tabirca at UCC.

| Section and source | Prerequisites | First teaching target | Natural next step |
| --- | --- | --- | --- |
| [Medial triangle](https://www.irmo.ie/1.Medial_triangle.pdf) | Midpoints; triangle area; similarity | Midpoint segment is parallel to the third side and half its length; medial triangle has one-quarter area | Nested midpoint triangles; centroid and centre relationships |
| [Equilateral triangles](https://www.irmo.ie/2.Equilateral_Triangles.pdf) | 60-degree angles; congruence | Rotation through 60 degrees preserves lengths and can align useful segments | Pompeiu distance construction; include degenerate cases when appropriate |
| [Inversion and applications to Ptolemy and Euler](https://www.irmo.ie/3.Inversion%2Bapp.pdf) | Similarity; circle angles; power of a point | Inversion of radius r about O sends P to P' on ray OP with OP·OP'=r²; O itself is excluded | Circles through O become lines away from O; Ptolemy for a cyclic quadrilateral |
| [Feuerbach's theorem](https://www.irmo.ie/4.Feuerbach.pdf) | Incircle; excircles; nine-point circle; inversion | Explain tangency and the named circles before the theorem | Nine-point circle is internally tangent to incircle and externally tangent to excircles; equilateral incircle/nine-point circle coincide |
| [Orthic triangle](https://www.irmo.ie/5.Orthic_triangle.pdf) | Altitudes; right angles; cyclic quadrilaterals | Join altitude feet; right angles reveal circles | In acute ABC the corresponding orthic angles are 180°−2A, 180°−2B, 180°−2C; do not apply that formula blindly to obtuse or right triangles |
| [Ceva, Menelaus and Van Aubel](https://www.irmo.ie/6.Menelaus.pdf) | Ratios; similarity; side extensions | Ceva tests concurrence; Menelaus tests collinearity; Van Aubel relates ratios at a common intersection | Derive one theorem using areas or similarity; specify internal/external points and signed or unsigned conventions |
| [Lemoine point](https://www.irmo.ie/7.Lemoine.pdf) | Medians; angle bisectors; Ceva | Reflect a median in the angle bisector to obtain a symmedian; three symmedians meet at the Lemoine point | A-symmedian meets BC at D with BD/DC=AB²/AC² |
| [Lemoine point and circles](https://www.irmo.ie/8.Lem%2Bcircles.pdf) | Symmedians; perpendicular distance; triangle area; cyclic geometry | For sides a=BC, b=CA, c=AB, Lemoine point distances to those sides are in ratio a:b:c | Pedal triangle and related circles; derive distance scale 2Δ/(a²+b²+c²) from the three subtriangle areas |

For foundational geometry, teach similarity, circle angles, perpendiculars, and area before specialist centres. For Ceva with D,E,F internal to BC,CA,AB, use (BD/DC)(CE/EA)(AF/FB)=1. Menelaus requires side-line placement or directed-length conditions; an unsigned product alone does not distinguish collinearity from concurrence. Fetch the handout before teaching its specific Van Aubel configuration or Euler application.

## Other preparation tools

- Proof: distinguish examples from exhaustive cases; explain necessity, sufficiency, and checking candidates.
- Algebra: identities, factorisation, domains, sequences; introduce functional equations on demand.
- Inequalities: nonnegative squares; AM–GM for nonnegative quantities; track equality conditions.
- Counting: order and repetition; disjoint exhaustive cases; double counting; pigeonhole principle; colourings and invariants.

[Past-paper index](https://www.irmo.ie/problems.html) includes the [compendium](https://maths.ucd.ie/~dukes/Irish_Maths_Olympiad_Compendium.pdf) and [2009 Paper 1](https://www.irmo.ie/IrMO2009paper1solutions.pdf) / [Paper 2](https://www.irmo.ie/IrMO2009paper2solutions.pdf) with solutions. Check current PDF coverage rather than relying on the index's year label. Historical paper formats do not establish current competition rules.
