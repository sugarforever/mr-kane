# PEN Volume 1 · Concepts and Methods

Each section summarizes the methods in its Project PEN article and gives a cue for using them elsewhere. Follow the source links for the full problems and proofs.

## 2.1 Increasing multiplicative functions

[Problem set](../chapter-1-problems.md#problem-1-0-1-pen-k12) · [Project PEN solution article](2-01-increasing-multiplicative-functions.md)

**Article methods — Sandwich a multiplicative function.** Use multiplication and values already known to manufacture fixed values bracketing the unknown one. Strict increase and integer outputs can force the one remaining value. The article compares induction on small factors with bounds from \(f(2n)=2f(n)\).

**When to use it.** Try this when an order condition and a product rule give two independent ways to constrain the same value.

## 2.2 Three ways to reach a Diophantine equation

[Problem set](../chapter-1-problems.md#problem-1-0-2-pen-h15) · [Project PEN solution article](2-02-three-ways-to-reach-a-diophantine-equation.md)

**Article methods — Choose a modulus after splitting by parity.** For even \(x\), the equation \(x^2+4=y^5\) forces an impossible square residue modulo \(16\). In the odd case, rewrite as a sum of squares. An odd prime \(p\equiv3\pmod4\) divides \(u^2+v^2\) only if it divides both terms' bases. The article uses this obstruction to rule out the odd case.

**When to use it.** For equations with squares and odd powers, use parity to choose between a small-modulus test and a restriction on prime factors.

## 2.3 A theorem on sum-free subsets

[Problem set](../chapter-1-problems.md#problem-1-0-3-pen-o53) · [Project PEN solution article](2-03-a-theorem-on-sum-free-subsets.md)

**Article methods — Find a monochromatic additive triple.** The first proof uses \(S_t=tS_{t-1}+1\), where \(S_t=\lfloor t!e\rfloor\). Choose a large color class and subtract its least element. Under the assumption of no monochromatic additive triple, the positive differences avoid that color. The Ramsey proof colors the edge joining \(i<j\) by the color of \(j-i\). A monochromatic triangle supplies three differences with \(x+y=z\).

**When to use it.** When an additive relation is hard to find among elements, look for it among differences or as a triangle in a graph.

## 2.4 A hidden symmetry

[Problem set](../chapter-1-problems.md#problem-1-0-4-pen-i11) · [Project PEN solution article](2-04-a-hidden-symmetry.md)

**Article methods — Turn a floor sum into a residue count.** For \(x=i^2/p\), the difference \(\lfloor2x\rfloor-2\lfloor x\rfloor\) tests whether the fractional part is at least \(1/2\). For \(p\equiv1\pmod4\), take \(\lambda^2\equiv-1\pmod p\). Multiplying \(i\) by \(\lambda\) exchanges each nonzero square residue with its negative, pairing the lower and upper halves.

**When to use it.** In floor sums whose terms can take only two values, identify what the indicator counts and look for a residue symmetry.

## 2.5 On the monotonicity of the divisor function

[Problem set](../chapter-1-problems.md#problem-1-0-5-pen-j11) · [Project PEN solution article](2-05-on-the-monotonicity-of-the-divisor-function.md)

**Article methods — Bound the growth in two ways.** For the strict-monotonicity claim, pair divisors \(d,N/d\). Even \(n\) gives a small upper bound for the divisor count of \(n^2+1\), while strict growth of an even-valued sequence forces a larger lower bound. For the weak-monotonicity claim, the Chinese remainder theorem first gives values with arbitrarily many prime factors. A second CRT construction makes certain neighbouring arguments coprime in the required polynomial values, letting the proof multiply divisor counts and iterate a lower bound. Products of the smallest primes give comparison inputs with a smaller upper bound.

**When to use it.** For a divisor-count sequence, test parity and growth first. If weak monotonicity does not force any growth by itself, look for a multiplicative inequality that can be iterated.

## 2.6 Vieta-Jumping

[Problem set](../chapter-1-problems.md#problem-1-0-6-pen-a3) · [Project PEN solution article](2-06-vieta-jumping.md)

**Article methods — Jump to the other integer root.** Hold the quotient in the problem fixed and regard one variable as the root of a monic quadratic. Vieta's formulas make the other root integral. In a minimal counterexample, checking the sign and size of that root is what makes the jump valid. The article applies the descent to both PEN A3 and A4.

**When to use it.** Look for a symmetric integer equation quadratic in each variable and a quantity that stays fixed when replacing one root.

## 2.7 A Combinatorial Congruence

[Problem set](../chapter-1-problems.md#problem-1-0-7-pen-d2) · [Project PEN solution article](2-07-a-combinatorial-congruence.md)

**Article methods — Separate endpoint terms in a binomial congruence.** For \(1\le j<p\), \(p\mid\binom pj\) and \(\binom{p+j}{j}\equiv1\pmod p\). That lets you simplify the product modulo \(p^2\) even though only one factor was reduced modulo \(p\). Handle \(j=0,p\) separately. The second proof first transforms the sum by comparing a coefficient in two expansions.

**When to use it.** Before expanding to high precision, mark which factors already supply part of the required prime power.

## 2.8 An arithmetic partition

[Problem set](../chapter-1-problems.md#problem-1-0-8-pen-o35) · [Project PEN solution article](2-08-an-arithmetic-partition.md)

**Article methods — Read an exact tiling through its translates.** Translate the partition into copies of one set at different offsets. One proof studies the first consecutive blocks of each translate. Another counts how many elements of the base set lie below each threshold, giving a recurrence whose shifted copies add to the total count. The finite sumset approach uses the first nonzero offset to peel off equal blocks.

**When to use it.** When translated pieces cover the integers exactly once, their first gaps and boundary counts strongly restrict the offsets.

## 2.9 Primitive Roots: Revisited

[Problem set](../chapter-1-problems.md#problem-1-0-9-pen-b6) · [Project PEN solution article](2-09-primitive-roots-revisited.md)

**Article methods — Combine smaller exponent periods.** For a composite modulus, work on coprime factors and recombine congruences. Euler's theorem gives candidate periods on each factor, but their least common multiple can be smaller than their product. Powers of \(2\) require their own argument. The article formulates the general period using the Carmichael function.

**When to use it.** Separate the prime-power factors of a modulus when the exponent from Euler's theorem appears larger than needed.

## 2.10 Partitions

[Problem set](../chapter-1-problems.md#problem-1-0-10-pen-o49) · [Project PEN solution article](2-10-partitions.md)

**Article methods — Balance a partition by pairing differences.** Pair each digit permutation \(N\) with the one obtained by replacing each digit \(d\) with \(6-d\). The pair sum is fixed, so the difference of the squares is that fixed sum times a simpler difference. The article then switches digits \(1\) and \(2\) to pair those differences again and constructs a signed balance.

**When to use it.** When two groups must have equal total weight, pair symmetric objects first and balance the much simpler differences.
