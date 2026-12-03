# 2009 · Concepts and Methods

Study notes for both papers of IrMO 2009. The sections describe methods and when to reuse them. The official solutions linked under each problem contain the full proofs and answers. Supplementary derivations are labelled separately.

## Paper 1

### Problem 1

[Problem statement](2009.md#problem-1) · [Official solution](2009-solutions.md#problem-1)

**Official solution methods — split by parity.** Fix the order of the odd-numbered houses, starting at house 1. Fill the intervening positions with even-numbered houses, including the gap before the return to house 1. In each gap, the even house opposite either odd endpoint is forbidden. Count only fillings that use each even house once. The labels 1–4 and 5–8 in the official enumeration can be read as relabelled odd and even groups, with opposing houses paired in order. The official solution also counts by fixing the second and eighth houses first.

**When to use it.** When two kinds of objects must alternate, choose one subsequence first. Its gaps turn restrictions about neighbours into restrictions on individual positions.

### Problem 2

[Problem statement](2009.md#problem-2) · [Official solution](2009-solutions.md#problem-2)

**Official solution methods — normalize the scale and use similarity.** Take the square to have side length \(2\). If \(x=|AH|\), the given product relation becomes \(x^2=2(2-x)\). Find the positive root, then use the similar right triangles \(BXY\) and \(BEA\) to turn the perpendicular distance into the ratio \(|XY|/|BX|=|EA|/|BE|\). Pythagoras gives \(|BE|\) and the midpoint gives \(|XH|=x/2\).

**When to use it.** A scale-invariant length identity lets you set a convenient side length. For a perpendicular distance to a slanted segment, look for a larger right triangle with the same acute angle.

### Problem 3

[Problem statement](2009.md#problem-3) · [Official solution](2009-solutions.md#problem-3)

**Official solution methods — detect a quadratic factor.** With a nontrivial cube root of unity \(\omega\), the relations \(\omega^3=1\) and \(\omega^2+\omega+1=0\) give \(f(\omega)=0\) for \(f(x)=x^8+x+1\). Its conjugate is also a root, so \(x^2+x+1\) is a factor. The official solution also exposes it without complex numbers by writing \(f(x)=(x^8-x^2)+(x^2+x+1)\), then factoring \(x^8-x^2=x^2(x^6-1)\) through \(x^3-1\). For primality, check that the resulting integer factors exceed \(1\) before ruling out a value.

**Supplementary derivation — integer congruences.** Set \(d=n^2+n+1\). Since \(n^3-1=(n-1)d\), we have \(n^3\equiv1\pmod d\), so \(n^8+n+1\equiv n^2+n+1\equiv0\pmod d\). This finds the same divisor without polynomial division. Check \(1<d<n^8+n+1\) when \(n\ge2\), and check the small case separately.

**When to use it.** Exponents that repeat modulo a small number can suggest a cyclotomic factor or a modulus built from the variable.

### Problem 4

[Problem statement](2009.md#problem-4) · [Official solution](2009-solutions.md#problem-4)

**Official solution methods — repeated steps create smaller cycles or binomial exponents.** Two steps cancel the squared middle sign and leave \(x_ix_{i+2}\), splitting the cycle into odd and even positions. This gives induction on the power of two. The other official proof tracks each initial sign's exponent after \(r\) steps as a binomial coefficient \(\binom rj\). For \(r=2^k\), all interior coefficients are even, and the endpoints refer to the same sign on the cycle.

**Supplementary derivation — encode signs over \(\mathbb F_2\).** Write \(x_i=(-1)^{a_i}\), and let \(S\) cyclically shift the bits by one position. One step on the bits is \(I+S\). In characteristic two, repeated squaring gives \((I+S)^{2^k}=I+S^{2^k}\), and the second term is \(I\) on this cycle. This is the operator form of the same cancellations.

**When to use it.** Rules involving repeated products of signs simplify when only parity of an exponent matters.

### Problem 5

[Problem statement](2009.md#problem-5) · [Official solution](2009-solutions.md#problem-5)

**Official solution methods — AM–GM or a cubic discriminant.** After choosing the two same-sign variables \(a,b\), eliminate \(c\) using \(c=-(a+b)\). The normalization gives \(a^2+ab+b^2=\tfrac12\), so \(3ab\le\tfrac12\) by \(a^2+b^2\ge2ab\), and \(c^2=\tfrac12+ab\). Both bounds have the same equality condition, \(a=b\). The symmetric approach uses Vieta: \(a,b,c\) are the roots of \(x^3-\tfrac12x-abc\). For a real-rooted cubic \(x^3-px-q\), the discriminant \(4p^3-27q^2\) is nonnegative, with equality at a repeated root. The official solution also obtains that condition by checking the local extrema.

**When to use it.** For a symmetric inequality, try both eliminating one variable and encoding the elementary symmetric expressions as polynomial coefficients. Keep track of when the inequalities become equalities.

## Paper 2

### Problem 6

[Problem statement](2009.md#problem-6) · [Official solution](2009-solutions.md#problem-6)

**Official solution methods — use the translation to clear denominators.** Choose \(n\) to be a common multiple of the denominators of the coefficients of \(p\). In \((x+n)^i-x^i\), the term without \(n\) cancels, and every remaining coefficient is divisible by \(n\). Multiplying that difference by the rational coefficient of \(x^i\) therefore leaves integer coefficients.

**When to use it.** For differences of translated polynomials, expand monomials individually and inspect which terms survive the subtraction.

### Problem 7

[Problem statement](2009.md#problem-7) · [Official solution](2009-solutions.md#problem-7)

**Official solution methods — bound the gcd with selected inputs, then prove universal divisibility.** The value at \(n=1\) limits the candidate primes. If a candidate prime is \(p\), evaluate at \(n=p\): the prefactor is divisible by \(p\), whereas each \(kp+1\) is \(1\bmod p\). This excludes \(p^2\) from the gcd. For the other direction, if \(p\mid n\) the prefactor suffices. Otherwise \(n\) is invertible modulo \(p\), and \(kn+1\equiv0\pmod p\) for some \(1\le k\le p-1\). For each candidate prime, this range fits among the available factors.

**When to use it.** In a gcd of many values, a few special inputs can rule out extra prime powers; a separate residue argument can show which primes are present in every value.

### Problem 8

[Problem statement](2009.md#problem-8) · [Official solution](2009-solutions.md#problem-8)

**Official solution methods — compare neighbouring squares, then factor.** If the expression equals \(x^2\) with \(x\ge0\), then \(x<ab\). The gap \((ab)^2-(ab-1)^2=2ab-1\) is odd, so it cannot equal the given multiple of \(4\). Thus \(x\le ab-2\). Comparing with \((ab-2)^2\) yields \(ab\le a+b+1\); by symmetry order \(a\le b\) and use this to bound the smaller variable. In each remaining case, complete the square in \(b\) and factor the resulting difference of squares. Check parity and substitute candidates back.

**When to use it.** If a square is just below a known square, exclude small gaps by congruences before solving the remaining cases.

### Problem 9

[Problem statement](2009.md#problem-9) · [Official solution](2009-solutions.md#problem-9)

**Official solution methods — double-count two-step walks.** Represent people by vertices and acquaintances by edges. Fix a starting vertex. Counting by the intermediary gives \(22^2\) walks of length two. Counting by the endpoint gives \(22\) returning walks, zero walks to neighbours, and \(6\) walks to each other vertex. Equate the two counts.

**When to use it.** Common-neighbour conditions count two-edge walks to a chosen endpoint. For a regular graph, the count by intermediaries is often immediate.

### Problem 10

[Problem statement](2009.md#problem-10) · [Official solution](2009-solutions.md#problem-10)

**Official solution methods — cyclicity forward, reflection backward.** For the forward implication, the incenter angle formula \(\angle BIC=90^\circ+\tfrac12\angle A\) makes the opposite angles of \(A,E,I,D\) supplementary when \(\angle A=60^\circ\). In the resulting circle, the bisector \(AI\) gives equal inscribed angles and hence equal chords \(IE,ID\). For the converse, the angle-bisector theorem and \(|AB|<|AC|\) give \(|AD|>|AE|\). Reflect \(D\) across \(AI\) to a point \(D'\) on \(AB\) beyond \(E\). Then \(ID'=ID=IE\), so base angles in the isosceles triangle \(IED'\) give the needed relation between the half-angles at \(B\) and \(C\).

**When to use it.** A bisector suggests reflection when two points lie on the two sides of an angle. In a cyclic quadrilateral, equal inscribed angles give a direct way to compare lengths.
