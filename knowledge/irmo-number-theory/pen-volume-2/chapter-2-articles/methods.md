# PEN Volume 2 · Concepts and Methods

Each section summarizes the methods in its Project PEN article and gives a cue for using them elsewhere. Follow the source links for the full problems and proofs.

## 2.1 Three Ways to Attack a Functional Equation

[Problem set](../chapter-1-problems.md#problem-1-0-1-pen-k11) · [Project PEN solution article](2-01-three-ways-to-attack-a-functional-equation.md)

**Article methods — Use extremal values or build a closed set.** Substitute zero to show \(f(t^2)=f(0)\). One proof assumes the function takes two different values and chooses a pair with the smallest positive gap, then uses the weighted-average relation. Another studies the set of inputs where \(f=f(0)\) and derives closure rules from the original equation.

**When to use it.** For functional equations on integers, exploit integrality of value gaps and record exactly which inputs a useful substitution makes reachable.

## 2.2 A Generalization of an Identity

[Problem set](../chapter-1-problems.md#problem-1-0-2-pen-i10) · [Project PEN solution article](2-02-a-generalization-of-an-identity.md)

**Article methods — Pair complementary fractional parts.** Subtract the fractional part from each term before summing. The indices \(k,p-k\) give opposite nonzero residues, so the paired fractional parts sum to one. The polynomial part reduces to the usual sum of cubes. The article gives the same pairing for other functions satisfying the complementary-residue conditions.

**When to use it.** When a floor sum has \(k\) indexed modulo \(p\), pair \(k\) with \(-k\) and verify that neither fractional part vanishes.

## 2.3 Minimum prime divisors

[Problem set](../chapter-1-problems.md#problem-1-0-3-pen-a14-a71) · [Project PEN solution article](2-03-minimum-prime-divisors.md)

**Article methods — Force the order using the least prime divisor.** Take the least prime \(p\mid n\). In A14, the order of \(2\bmod p\) divides both \(n\) and \(p-1\). Their gcd is one by the minimality of \(p\), forcing a contradiction. A71 uses the same least-prime strategy with \(2^n\equiv-1\pmod p\), where the order instead divides \(2n\); divisibility modulo \(n^2\) then adds a prime-power constraint.

**When to use it.** Choose the least prime divisor when an order will divide both a power exponent and \(p-1\).

## 2.4 Different Approaches to an Intuitive Problem

[Problem set](../chapter-1-problems.md#problem-1-0-4-pen-n17) · [Project PEN solution article](2-04-different-approaches-to-an-intuitive-problem.md)

**Article methods — Recover rational bases, then expose a denominator.** From \(a-b\ne0\) and \(a^2-b^2\), recover \(a+b\) and hence rational \(a,b\). If a denominator remains, compare the power of a prime in the numerator of \(a^n-b^n\) with the increasing power required by the denominator. One proof uses lifting the exponent, with separate conditions at \(2\).

**When to use it.** When all power differences are integral, start with the low powers to recover the bases and use higher powers to amplify any denominator.

## 2.5 Exponential Congruence Sequence

[Problem set](../chapter-1-problems.md#problem-1-0-5-pen-d5-d6) · [Project PEN solution article](2-05-exponential-congruence-sequence.md)

**Article methods — Reduce power-tower exponents through periods.** For the last two digits in M16, the base \(3\) is coprime to \(100\), so exponents can be reduced using Euler or Carmichael periods. Track the smaller exponent modulus before computing the outer power. In the base-\(2\) generalization, separate the power of \(2\) in the modulus from its odd part, using direct divisibility for the former and exponent recursion for the latter.

**When to use it.** Before reducing a tower's exponent, check coprimality at each modulus. A prime-power component dividing the base behaves differently.

## 2.6 Using Quadratic Residues

[Problem set](../chapter-1-problems.md#problem-1-0-6-pen-c2) · [Project PEN solution article](2-06-using-quadratic-residues.md)

**Article methods — Invert the linear system and test square residues.** Set the two linear forms equal to \(x^2\) and \(y^2\), then solve for \(a,b\). Integrality imposes congruences modulo the determinant magnitude \(15^2+16^2=13\cdot37\). Quadratic residue tests restrict the possible roots; the sign conditions on the reconstructed \(a,b\) must also hold.

**When to use it.** When two linear expressions must be squares, use the inverse system to turn the integrality requirement into a small set of residue tests.

## 2.7 A Hidden Divisibility

[Problem set](../chapter-1-problems.md#problem-1-0-7-pen-a13) · [Project PEN solution article](2-07-a-hidden-divisibility.md)

**Article methods — Rewrite an integer product as quotients of binomials.** The article first compares the prime valuations of the numerator and denominator. Its second proof identifies the same product as \(\prod_{k=1}^{p-1}\binom pk/p\) by comparing the exponents of each \(k\) after expanding the factorials. For prime \(p\) and \(0<k<p\), each quotient is an integer.

**When to use it.** When a product has exponents that vary linearly with the index, try expanding a product of factorial ratios and compare the individual exponents.

## 2.8 Fractions Mod p and Wolstenholme's theorem

[Problem set](../chapter-1-problems.md#problem-1-0-8-pen-a23-a24) · [Project PEN solution article](2-08-fractions-mod-p-and-wolstenholmes-theorem.md)

**Article methods — Pair modular inverses and keep one extra power of the prime.** A fraction modulo \(m\) represents multiplication by an inverse, so the denominator must be coprime to \(m\). In A23, pair \(k\) and \(p-k\); the paired sum supplies one \(p\), leaving a sum of inverse squares modulo \(p\). In A24, \(\binom pj/p\equiv(-1)^{j-1}/j\pmod p\); extracting that first \(p\) reduces the original modulo-\(p^2\) sum to an alternating reciprocal sum modulo \(p\).

**When to use it.** When every term already supplies a prime factor, divide it out symbolically and work at the lower precision.

## 2.9 A binomial sum divisible by primes

[Problem set](../chapter-1-problems.md#problem-1-0-9-pen-e16) · [Project PEN solution article](2-09-a-binomial-sum-divisible-by-primes.md)

**Article methods — Convert a binomial sum into a low-degree polynomial sum.** Use upper-index negation and symmetry to replace \((-1)^j\binom{n_i}{j}\) modulo \(p\) by a polynomial in \(j\) of degree \(p-1-n_i\), valid for \(0\le j<p\) and \(n_i<p\). If the sum of those degrees is below \(p-1\), the full residue sum vanishes. The article proves this using alternating finite differences and \(\binom{p-1}{j}\equiv(-1)^j\pmod p\).

**When to use it.** Before summing a binomial product modulo \(p\), look for its complementary upper indices and check the resulting degree bound.

## 2.10 Sequences of Consecutive Integers

[Problem set](../chapter-1-problems.md#problem-1-0-10-pen-a37-a9-o51) · [Project PEN solution article](2-10-sequences-of-consecutive-integers.md)

**Article methods — Control common factors in a short interval.** If a prime divides two integers in an interval, it divides their difference. In A37 this makes large-prime valuations local to a single factor, so a square product forces each such valuation to be even. In A9 and O51, shortlist the small primes that can be shared, then count survivors. O51 starts with residues coprime to \(30\) and eliminates candidates with the remaining small primes.

**When to use it.** For consecutive-integer products and coprimality problems, bound shared primes by the largest possible gap before doing residue casework.
