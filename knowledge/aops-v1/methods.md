# AoPS Volume 1 · Concepts and Methods

Use these starting points to choose a technique while working a problem. The linked sections contain the examples and exercises.

## Simplify before solving

A repeated expression can be a new variable. For instance, an equation involving \(x^4\) and \(x^2\) may be quadratic in \(u=x^2\). Factor or solve in \(u\), then translate back and check the domain. If fractions or radicals are involved, keep denominator and sign restrictions when transforming the equation. Read [Quadratic substitutions](chapters/06-quadratic-equations.md#6-4-2-substitutions) and [Algebraic manipulations](chapters/07-special-factorizations-and-clever-manipulations.md#7-2-manipulations).

## Work with remainders or prime factors

For an impossible equation or a last-digit question, reduce to a short list of possible residues. Powers often repeat, and equality of integers requires equality modulo every positive modulus. When the problem asks for a gcd or lcm, write the prime powers and take the minimum or maximum exponent respectively. Read [Modular arithmetic](chapters/05-using-the-integers.md#5-4-modular-arithmetic) and [Common and uncommon factors](chapters/05-using-the-integers.md#5-7-common-and-uncommon-factors).

## Turn an angle into a length ratio

When two triangles share an acute angle or have parallel corresponding sides, check for similarity. Match the vertices by angle before writing ratios. In a circle problem, two secants through \(P\) give equal products \(PA\cdot PB=PC\cdot PD\); use whole distances from \(P\) to the intersections. Read [Similar triangles](chapters/11-triangles-a-k-a-geometry.md#11-6-similar-triangles) and [Power of a point](chapters/17-power-of-a-point.md).

## Solve an inequality by finding sign changes

Factor a polynomial inequality or locate the roots before testing intervals. For a quadratic with two distinct real roots, the sign is constant between successive roots and on each outer interval. Include endpoints only if the stated inequality allows equality. When multiplying by an expression of unknown sign, split into cases or use a sign chart. Read [Linear inequalities](chapters/22-inequalities.md#22-2-linear-inequalities) and [Quadratic inequalities](chapters/22-inequalities.md#22-3-quadratic-inequalities).

## Count cases or count the complement

Break a construction into choices and multiply when each stage has the same number of available options for every earlier selection. If choices vary, split into disjoint cases and add. When the forbidden outcome has a simpler description, subtract that count from the unrestricted total. For probability, define the sample space before using a favourable count divided by a total. Read [Restrictions on multiplication](chapters/25-learning-to-count.md#25-4-restrictions-on-multiplication), [Counting the wrong thing](chapters/25-learning-to-count.md#25-7-counting-the-wrong-thing-part-i) and [Probability casework](chapters/26-statistics-and-probability.md#26-4-casework).

## Pick a proof by the shape of the claim

Use induction when the \(n+1\) case can be built from \(n\), keeping the base case and the implication explicit. Use the pigeonhole principle to force a collision after identifying the objects and the categories. For contradiction, write down the negation you are assuming before deriving an incompatible result. Read [Contradiction](chapters/28-prove-it.md#28-2-contradiction), [Induction](chapters/28-prove-it.md#28-4-mathematical-induction) and [Pigeonhole principle](chapters/28-prove-it.md#28-5-shooting-holes-in-pigeons).
