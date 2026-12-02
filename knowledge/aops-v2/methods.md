# AoPS Volume 2 · Concepts and Methods

Use these connections to choose a technique for an unfamiliar problem. The linked sections develop each method and give worked examples.

## Use roots to recover polynomial structure

To show that \(x-r\) divides \(P(x)\), evaluate \(P(r)\). For symmetric expressions in roots, start with the coefficient relations from Vieta instead of solving for the roots individually. If exponents naturally reduce modulo an integer, roots of unity can supply evaluations that expose a factor. Read [Finding roots](chapters/06-polynomials.md#6-3-finding-roots-of-polynomials), [Coefficients and roots](chapters/06-polynomials.md#6-4-coefficients-and-roots) and [Roots of unity](chapters/09-complex-numbers.md#9-8-the-roots-of-unity).

## Choose an inequality that exposes equality

For positive or nonnegative quantities with a fixed sum or product, try AM–GM and check when the compared terms coincide. For a squared sum of products, Cauchy–Schwarz bounds it by the product of two sums of squares; equality requires proportional vectors. When the constraints are symmetric, test an equality case before committing to a chain of estimates. Read [AM–GM](chapters/14-inequalities.md#14-2-arithmetic-mean-geometric-mean-inequality) and [Cauchy's inequality](chapters/14-inequalities.md#14-3-cauchy-s-inequality).

## Detect a circle or a common intersection

Supplementary opposite angles or a pair of equal angles subtending the same chord can establish cyclicity. Once the circle is known, Ptolemy relates the lengths of its sides and diagonals. For triangle cevians, try Ceva for concurrency and Menelaus for collinearity, with a consistent convention for directed ratios. Read [Finding cyclic quadrilaterals](chapters/04-cyclic-quadrilaterals.md#4-2-finding-cyclic-quadrilaterals), [Ptolemy](chapters/04-cyclic-quadrilaterals.md#4-3-ptolemy-s-theorem) and [Collinearity and concurrency](chapters/21-collinearity-and-concurrency.md).

## Turn a counting restriction into a coefficient

Represent each independent choice by a term whose exponent records its contribution. Multiplication combines choices, and the coefficient of \(x^n\) counts the combinations with total \(n\). Decide whether order matters before choosing the factors. If a bijection to a familiar counting problem is simpler, construct both directions explicitly. Read [Clever correspondences](chapters/17-counting-in-the-twilight-zone.md#17-2-clever-correspondences) and [Generating functions](chapters/17-counting-in-the-twilight-zone.md#17-4-generating-functions).

## Check invertibility before canceling

Cancel a coefficient modulo \(m\) freely only if it is coprime to \(m\). A linear congruence \(ax\equiv b\pmod m\) has a solution exactly when \(\gcd(a,m)\mid b\). In an integer equation, first seek an impossible residue, then try factoring, bounding or descent when congruences leave candidates. Read [Division in congruences](chapters/23-number-theory.md#23-2-division-in-congruences), [Linear congruences](chapters/23-number-theory.md#23-3-solving-linear-congruences) and [General methods for Diophantine equations](chapters/24-diophantine-equations.md#24-5-general-methods).

## Model a relationship as a graph

Use vertices for objects and edges for the relation in the problem. When every edge connects two vertices, summing degrees counts each edge twice. For an edge-by-edge traversal, first count odd-degree vertices and check that all vertices with edges lie in one connected component. Read [Counting on graphs](chapters/17-counting-in-the-twilight-zone.md#17-6-counting-on-graphs) and [Euler trails](chapters/25-graph-theory.md#25-5-euler-trails).
