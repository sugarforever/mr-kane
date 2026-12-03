# 2009 · Official Solutions

22nd Irish Mathematical Olympiad · 9 May 2009 · Solutions published with the two papers on irmo.ie

These are the official solutions for [the 2009 papers](2009.md). Try each problem before you read its solution.

The official papers number each paper's questions from 1. This page uses the compendium numbers, so Paper 2 Question 1 is Problem 6.

## Paper 1

### Problem 1

[Concepts and methods](2009-methods.md#problem-1)

*Proposed by Gordon Lessells.*

Hamilton Avenue has eight houses. On one side of the street are the houses numbered 1, 3, 5, 7 and directly opposite are houses 2, 4, 6, 8 respectively. An eccentric postman starts deliveries at house 1 and delivers letters to each of the houses, finally returning to house 1 for a cup of tea. Throughout the entire journey he must observe the following rules. The numbers of the houses delivered to must follow an odd-even-odd-even pattern throughout, each house except house 1 is visited exactly once (house 1 is visited twice) and the postman at no time is allowed to cross the road to the house directly opposite. How many different delivery sequences are possible?

#### Solution

Considering the order in which the houses 1, 2, 3, 4 are visited we have six possibilities

$$
1234, \quad 1243, \quad 1324, \quad 1342, \quad 1423, \quad 1432.
$$

For each of these we can find an ordering of 5678 which describes the order in which the houses 5, 6, 7, 8 are visited. In each case there turn out to be two orderings which satisfy the criteria. Intertwining these with the ordering of 1234 gives a total of **twelve** delivery sequences as follows:

$$
\begin{gathered}
17283546, \quad 18253647, \quad 17254638, \quad 18274536, \quad 16382547, \quad 18352746, \\
16354728, \quad 18364527, \quad 16472538, \quad 17452836, \quad 16453827, \quad 17463528.
\end{gathered}
$$

Alternatively, there are six choices for the second and eighth houses to be visited. Each of these gives rise to two possibilities.

### Problem 2

[Concepts and methods](2009-methods.md#problem-2)

*Proposed by Jim Leahy.*

Let $ABCD$ be a square. The line segment $AB$ is divided internally at $H$ so that $|AB|\cdot|BH| = |AH|^2$. Let $E$ be the mid point of $AD$ and $X$ be the midpoint of $AH$. Let $Y$ be a point on $EB$ such that $XY$ is perpendicular to $BE$. Prove that $|XY| = |XH|$.

#### Solution

Let the square $ABCD$ have side length $2a$. Let $|AH| = x$. Then

$$
x^2 = 2a(2a - x).
$$

Hence

$$
x^2 + 2ax = 4a^2.
$$

Solving (and taking $a = 1$, as the rest of the solution does) we find $x = \sqrt{5} - 1$.

Observe that $\triangle BXY$ and $\triangle BEA$ are similar. Since $|BE| = \sqrt{5}$ and $|EA| = 1$,

$$
\begin{aligned}
|XY| &= \frac{|BX|}{\sqrt{5}} \\
&= \frac{3 - \sqrt{5} + \frac{\sqrt{5} - 1}{2}}{\sqrt{5}} \\
&= \frac{\sqrt{5} - 1}{2}.
\end{aligned}
$$

Hence $|XH| = |XY|$. $\blacksquare$

### Problem 3

[Concepts and methods](2009-methods.md#problem-3)

*Proposed by Bernd Kreussler.*

Find all positive integers $n$ for which $n^8 + n + 1$ is a prime number.

#### Solution

Let $f(x) = x^8 + x + 1$. Numerical values get large very quickly:

$$
\begin{aligned}
f(1) &= 3 \\
f(2) &= 259 = 7 \times 37 \\
f(3) &= 6565 = 5 \times 13 \times 101 \\
f(4) &= 65541 = 3 \times 7 \times 3121.
\end{aligned}
$$

These numbers may suggest that $f(n)$ will be a prime number only if $n = 1$. To prove this, we try to factorise the polynomial $x^8 + x + 1$. Progress can be made if it is suspected that $x^2 + x + 1$ is a factor. This can quickly be tested by using a cubic root of unity $\omega \ne 1$. It satisfies $\omega^2 + \omega + 1 = 0$ and $\omega^3 = 1$, hence $\omega^8 = \omega^2$ from which we directly see $f(\omega) = 0$. Polynomial division gives now easily the factorisation $f(x) = (x^2 + x + 1)(x^6 - x^5 + x^3 - x^2 + 1)$.

Another way to obtain this factorisation is the following. We write $x^8 + x + 1 = x^8 - x^2 + x^2 + x + 1$ and observe

$$
x^8 - x^2 = x^2(x^6 - 1) = x^2(x^3 + 1)(x^3 - 1) = x^2(x^3 + 1)(x - 1)(x^2 + x + 1).
$$

This gives $f(x) = x^8 + x + 1 = (x^2 + x + 1)\bigl(x^2(x^3 + 1)(x - 1) + 1\bigr)$.

If $n \ge 2$, we have $n^2 + n + 1 \ge 7$ and $n^2(n^3 + 1)(n - 1) + 1 \ge 37$, hence $f(n)$ is not a prime number if $n \ge 2$. As $f(1) = 3$ is a prime number, we conclude that $n = 1$ is the only positive integer for which $n^8 + n + 1$ is a prime number.

### Problem 4

[Concepts and methods](2009-methods.md#problem-4)

*Proposed by Donal Hurley.*

Given an $n$-tuple of numbers $(x_1, x_2, \ldots, x_n)$ where each $x_i = +1$ or $-1$, form a new $n$-tuple

$$
(x_1x_2, x_2x_3, x_3x_4, \ldots, x_nx_1),
$$

and continue to repeat this operation. Show that if $n = 2^k$ for some integer $k \ge 1$, then after a certain number of repetitions of the operation, we obtain the $n$-tuple $(1, 1, 1, \ldots, 1)$.

#### First solution

Use induction on $k$. Result clear for $k = 1$. Assume it is true for some $k \ge 1$ and now consider an arbitrary $n$-tuple $(x_1, x_2, \ldots, x_n)$ of length $n = 2^{k+1}$. Since $x_i^2 = 1$ for all $i$, the second iteration

$$
(x_1x_2^2x_3,\ x_2x_3^2x_4,\ \ldots,\ x_{n-1}x_n^2x_1,\ x_nx_1^2x_2)
$$

can be written as

$$
(x_1x_3,\ x_2x_4,\ x_3x_5,\ \ldots,\ x_{n-1}x_1,\ x_nx_2)
$$

which is the result of the interlacing of the two $\left(\frac{n}{2}\right)$-tuples

$$
(x_1x_3,\ x_3x_5,\ \ldots,\ x_{n-1}x_1) \quad \text{and} \quad (x_2x_4,\ x_4x_6,\ \ldots,\ x_nx_2). \tag{$\ast\ast$}
$$

The same rule can be used to obtain the fourth iteration of the original $n$-tuple by interlacing the second iteration of the two $\left(\frac{n}{2}\right)$-tuples of $(\ast\ast)$, the sixth iteration of the original by interweaving the third iterations etc. Thus $2j$ iterations ($j \ge 2$) of the original $n$-tuple yields the same result as the interlacing of the $j^{\text{th}}$ iterations of the two $\left(\frac{n}{2}\right)$-tuples of $(\ast\ast)$. But the induction hypothesis guarantees that these iterations of the $(\ast\ast)$ tuples consist only of ones for sufficiently large $j$. Thus we conclude that, for $j$ sufficiently large, $2j$ iterations of the original $n$-tuple gives the $n$-tuple

$$
(1, 1, \ldots, 1)
$$

as required. $\blacksquare$

#### Second solution

Throughout, we assume that all subscripts are read "modulo $n$". For example, if $n = 4$, then $x_5$ is the same as $x_1$, $x_6$ means $x_2$, etc. More generally, $x_{n+i}$ is to be identified with $x_i$.

Let $(x_{1,r}, x_{2,r}, \ldots, x_{n,r})$ be the $r$th iterate. So

$$
\begin{aligned}
(x_{1,0}, x_{2,0}, \ldots, x_{n,0}) &= (x_1, x_2, \ldots, x_n), \\
(x_{1,1}, x_{2,1}, \ldots, x_{n,1}) &= (x_1x_2, x_2x_3, \ldots, x_nx_1), \\
(x_{1,2}, x_{2,2}, \ldots, x_{n,2}) &= (x_1x_2^2x_3, x_2x_3^2x_4, \ldots, x_nx_1^2x_2)
\end{aligned}
$$

etc.

**Lemma.** For all $r \ge 0$,

$$
x_{i,r} = \prod_{j=0}^{r} x_{i+j}^{\binom{r}{j}}.
$$

*Proof.* We can prove this by induction on $r$. The cases $r = 0$ and $r = 1$ are clearly true. Now suppose that $r \ge 2$ and that

$$
x_{i,l} = \prod_{j=0}^{l} x_{i+j}^{\binom{l}{j}}
$$

for all $l \le r - 1$. Then

$$
\begin{aligned}
x_{i,r} &= x_{i,r-1}\,x_{i+1,r-1} \\
&= \prod_{j=0}^{r-1} x_{i+j}^{\binom{r-1}{j}} \prod_{j=0}^{r-1} x_{i+1+j}^{\binom{r-1}{j}} \\
&= \prod_{j=0}^{r-1} x_{i+j}^{\binom{r-1}{j}} \prod_{j=1}^{r} x_{i+j}^{\binom{r-1}{j-1}} \\
&= x_i\left(\prod_{j=1}^{r-1} x_{i+j}^{\binom{r-1}{j}}\,x_{i+j}^{\binom{r-1}{j-1}}\right)x_{i+r} \\
&= x_i\left(\prod_{j=1}^{r-1} x_{i+j}^{\binom{r-1}{j} + \binom{r-1}{j-1}}\right)x_{i+r} \\
&= x_i\left(\prod_{j=1}^{r-1} x_{i+j}^{\binom{r}{j}}\right)x_{i+r} \\
&= \prod_{j=0}^{r} x_{i+j}^{\binom{r}{j}}
\end{aligned}
$$

as required. $\blacksquare$

Observe that

$$
x_{i,n} = x_i\left(\prod_{j=1}^{n-1} x_{i+j}^{\binom{n}{j}}\right)x_{i+n} = \prod_{j=1}^{n-1} x_{i+j}^{\binom{n}{j}}
$$

since $x_ix_{i+n} = (x_i)^2 = 1$.

Now, we complete the solution by proving the following.

**Lemma.** For all $k \ge 1$ and $1 \le j \le 2^k - 1$, the binomial coefficient $\binom{2^k}{j}$ is even.

*Proof.* There are various ways to prove this. For example, we can use the fact that the power of 2 that divides $m!$ is

$$
\left\lfloor \frac{m}{2} \right\rfloor + \left\lfloor \frac{m}{2^2} \right\rfloor + \left\lfloor \frac{m}{2^3} \right\rfloor + \cdots
$$

Therefore, the power of 2 that divides $\binom{2^k}{j}$ is

$$
2^{k-1} + \cdots + 1 - \left(\left\lfloor \frac{j}{2} \right\rfloor + \cdots + \left\lfloor \frac{j}{2^{k-1}} \right\rfloor\right) - \left(\left\lfloor \frac{2^k - j}{2} \right\rfloor + \cdots + \left\lfloor \frac{2^k - j}{2^{k-1}} \right\rfloor\right). \tag{1}
$$

However, the expression in (1) is strictly bigger than 0 since for all $1 \le j \le 2^k - 1$ and $1 \le s \le k$,

$$
2^{k-s} \ge \left\lfloor \frac{j}{2^s} \right\rfloor + \left\lfloor \frac{2^k - j}{2^s} \right\rfloor
$$

and the inequality is strict for at least one $s$ between 1 and $k$ (this happens whenever $2^s$ does not divide $j$). $\blacksquare$

Thus, if $n = 2^k$ then $x_{i,n} = 1$ for all $i$.

### Problem 5

[Concepts and methods](2009-methods.md#problem-5)

*Proposed by Finbarr Holland.*

Suppose $a, b, c$ are real numbers such that $a + b + c = 0$ and $a^2 + b^2 + c^2 = 1$. Prove that

$$
a^2b^2c^2 \le \frac{1}{54},
$$

and determine the cases of equality.

#### First solution

Since the result is trivial if one of $a, b, c$ is zero, and not all of the nonzero ones can have the same sign, we may suppose without loss of generality that $a, b > 0$ and $c < 0$.

Then $c = -(a + b)$, whence

$$
1 = a^2 + b^2 + c^2 = 2(a^2 + ab + b^2),
$$

and so

$$
a^2 + ab + b^2 = \frac{1}{2}.
$$

Hence, by AM–GM,

$$
3ab = ab + 2ab \le ab + a^2 + b^2 = \frac{1}{2},
$$

i.e., $ab \le 1/6$, with equality if and only if

$$
a = b = \frac{1}{\sqrt{6}}.
$$

It follows that

$$
c^2 = a^2 + 2ab + b^2 = \frac{1}{2} + ab \le \frac{1}{2} + \frac{1}{6} = \frac{2}{3},
$$

with equality as before. So

$$
a^2b^2c^2 = (ab)^2(c^2) \le \frac{1}{36}\cdot\frac{2}{3} = \frac{1}{54},
$$

with equality if and only if

$$
a = b = \frac{1}{\sqrt{6}}, \quad c = -\frac{2}{\sqrt{6}}.
$$

Finally, removing the sign restriction imposed at the outset, we see that the result holds and that there is equality only when two of $a, b, c$ are equal to $\pm 1/\sqrt{6}$ and the third is equal to $\mp 2/\sqrt{6}$. $\blacksquare$

#### Second solution

First of all,

$$
0 = (a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca),
$$

i.e.,

$$
ab + bc + ca = -\frac{1}{2},
$$

and so $a, b, c$ are the roots of the cubic

$$
x^3 - \frac{1}{2}x - abc = 0.
$$

Since this cubic is in normal form $x^3 - px - q = 0$, and the roots of this are real, $27q^2 \le 4p^3$, with equality if and only if two of the roots are equal, and the third is the negative of one of these, $(\ast)$ we may deduce that

$$
27(abc)^2 \le 4\left(\frac{1}{2}\right)^3 = \frac{1}{2}, \qquad a^2b^2c^2 \le \frac{1}{54},
$$

with equality as before.

**Remark.** Proof of $(\ast)$. This follows from the following well-known statement about the discriminant of a cubic in normal form: suppose $a, b, c$ are the roots of the cubic $x^3 - px - q$. Then

$$
(a - b)^2(b - c)^2(c - a)^2 = 4p^3 - 27q^2.
$$

Alternatively, an examination of the graph of a real cubic reveals that its roots are real if and only if the product of its local extrema is nonpositive. A calculus argument reveals that the extrema occur when $x = \pm\sqrt{p/3}$. Hence the requirement is that

$$
\left(\frac{p\sqrt{p}}{3\sqrt{3}} - \frac{p\sqrt{p}}{\sqrt{3}} - q\right)\left(-\frac{p\sqrt{p}}{3\sqrt{3}} + \frac{p\sqrt{p}}{\sqrt{3}} - q\right) \le 0 \iff \left(-\frac{2p\sqrt{p}}{3\sqrt{3}} - q\right)\left(\frac{2p\sqrt{p}}{3\sqrt{3}} - q\right) \le 0,
$$

i.e.,

$$
-\frac{4p^3}{27} + q^2 \le 0,
$$

with equality if and only if 0 is either a local max or a local min, in which case the cubic has a double root, etc.

## Paper 2

### Problem 6

[Concepts and methods](2009-methods.md#problem-6)

*Proposed by Stephen Buckley. Paper 2, Question 1.*

Let $p(x)$ be a polynomial with rational coefficients. Prove that there exists a positive integer $n$ such that the polynomial $q(x)$ defined by

$$
q(x) = p(x + n) - p(x)
$$

has integer coefficients.

#### Solution

Each term in $p(x)$ is of the form $a_ix^i$, where $a_i$ is rational. Expanding $a_ix^i - a_i(x + k)^i$, we see that $k$ is a factor in all terms. Thus it suffices to pick $k$ (the $n$ of the problem) to equal the LCM of the denominators of the numbers $a_i$.

### Problem 7

[Concepts and methods](2009-methods.md#problem-7)

*Proposed by Marius Ghergu. Paper 2, Question 2.*

For any positive integer $n$ define

$$
E(n) = n(n + 1)(2n + 1)(3n + 1)\cdots(10n + 1).
$$

Find the greatest common divisor of $E(1), E(2), E(3), \ldots, E(2009)$.

#### Solution

Let $m$ be the g.c.d. of $E(1), E(2), E(3), \ldots, E(2009)$.

Since $m \mid E(1) = 2 \cdot 3 \cdot \ldots \cdot 11$, it follows that any prime divisor of $m$ is less than or equal to 11. Let $p$ be a prime number such that $p \mid m$. Since $p \le 11 < 2009$, it follows that $m \mid E(p) = p(p + 1)(2p + 1)(3p + 1)\cdots(10p + 1)$. Remark that $p + 1, 2p + 1, 3p + 1, \ldots, 10p + 1$ are relatively prime to $p$, so $E(p)$ (and thus $m$) is divisible by $p$ but not by $p^2$. We have thus proved that $m$ is not divisible by the square of any prime number.

Since $m \mid E(1) = 2 \cdot 3 \cdot \ldots \cdot 11$, it follows that $m$ divides the product of all prime numbers less than or equal to 11, that is, $m \mid 2310$.

To show that $m = 2310$ it is enough to prove that for all $n \ge 1$, the number $E(n)$ is divisible by 2310.

Let $n \ge 1$. Then, one of the numbers $n$ or $n + 1$ is divisible by 2, so $2 \mid E(n)$. Similarly, one of the numbers $n, n + 1, 2n + 1$ is divisible by 3 so $3 \mid E(n)$. Then, one of the numbers $n, n + 1, 2n + 1, 3n + 1, 4n + 1$ is divisible by 5 which yields $5 \mid E(n)$. In the same manner we obtain $7 \mid E(n)$ and $11 \mid E(n)$. Therefore $E(n)$ is a multiple of $2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 = 2310$ and so, the g.c.d. is **2310**.

### Problem 8

[Concepts and methods](2009-methods.md#problem-8)

*Proposed by Bernd Kreussler. Paper 2, Question 3.*

Find all pairs $(a, b)$ of positive integers, such that $(ab)^2 - 4(a + b)$ is the square of an integer.

#### Solution

If $(ab)^2 - 4(a + b) = x^2$ with positive integers $a, b$ and an integer $x \ge 0$, we have $x < ab$. As $(ab)^2 - (ab - 1)^2 = 2ab - 1$ is odd, we even have $x \le ab - 2$. This implies $(ab)^2 - 4(a + b) \le (ab - 2)^2 = (ab)^2 - 4ab + 4$, from which we obtain

$$
ab \le a + b + 1. \tag{1}
$$

After swapping $a$ and $b$ if necessary, we may assume $a \le b$. If $a \ge 3$, we get $ab \ge 3b \ge a + b + b > a + b + 1$ in contradiction to (1). Hence $a = 2$ or $a = 1$.

If $a = 1$, we have $b^2 - 4(b + 1) = x^2$, which is equivalent to $(b - 2 - x)(b - 2 + x) = 8$. Because $(b - 2 - x) + (b - 2 + x) = 2b - 4$ is even and $b - 2 - x \le b - 2 + x$, the only possibility is $b - 2 - x = 2$ and $b - 2 + x = 4$. This yields $(a, b) = (1, 5)$ as the only possible solution with $1 = a \le b$.

If $a = 2$, we have $4b^2 - 4(b + 2) = x^2$, which is equivalent to $(2b - 1 - x)(2b - 1 + x) = 9$. Here we have two possibilities. Either $2b - 1 - x = 2b - 1 + x = 3$ or $2b - 1 - x = 1$, $2b - 1 + x = 9$. In the first case we obtain $b = 2$ and in the second $b = 3$. So we have shown that $(a, b) = (2, 2)$ and $(a, b) = (2, 3)$ are the only possible solutions with $2 = a \le b$.

A simple calculation verifies that the five pairs $(1, 5), (5, 1), (2, 2), (2, 3)$ and $(3, 2)$ indeed satisfy the requirements of the problem.

### Problem 9

[Concepts and methods](2009-methods.md#problem-9)

*Proposed by Tom Laffey. Paper 2, Question 4.*

At a strange party, each person knew exactly 22 others.

For any pair of people X and Y who knew one another, there was no other person at the party that they both knew.

For any pair of people X and Y who did not know one another, there were exactly 6 other people that they both knew.

How many people were at the party?

#### Solution

Suppose there were $n$ people at the party. For each person $P_i$ at the party, let

$$
S_i = \{j : P_i \text{ knows } P_j\}.
$$

Fix $i$. We count the number of distinct pairs $(j, k)$ such that $j \in S_i$ and $k \in S_j$. There are $22^2 = 484$ such pairs in all. There are 22 such pairs with $k = i$. Suppose $k \ne i$. Then $P_k$ is one of the $n - 22 - 1$ people different from $P_i$ that $P_i$ does not know and there are 6 corresponding $j$ for which we must include $(j, k)$ in our count. Hence $484 = 22 + 6(n - 23)$ and $n = 100$.

### Problem 10

[Concepts and methods](2009-methods.md#problem-10)

*Proposed by Jim Leahy. Paper 2, Question 5.*

In the triangle $ABC$ we have $|AB| < |AC|$. The bisectors of the angles at $B$ and $C$ meet $AC$ and $AB$ at $D$ and $E$ respectively. $BD$ and $CE$ intersect at the incentre $I$ of $\triangle ABC$.

Prove that $\angle BAC = 60^\circ$ if and only if $|IE| = |ID|$.

#### Solution

Let $\angle BAC = 2\alpha$, $\angle CBA = 2\beta$ and $\angle ACB = 2\gamma$. Assume first that $2\alpha = \angle BAC = 60^\circ$. This implies $2\beta + 2\gamma = 120^\circ$, i.e. $\beta + \gamma = 60^\circ$. Hence, $\angle DIE = \angle BIC = 120^\circ$. Therefore, $\angle BAC + \angle DIE = 180^\circ$ and the quadrilateral $EIDA$ is cyclic. As $AI$ bisects $\angle BAC$, the chords $EI$ and $DI$ subtend angles of $30^\circ$ at the circumference of the circumcircle of $EIDA$. This implies $|IE| = |ID|$.

Conversely, assume $|IE| = |ID|$. The bisector $BD$ divides $CA$ in the ratio $|AB| : |BC|$. This can easily be seen from the sine rule for the two triangles $\triangle BDA$ and $\triangle BCD$ and using that $\sin(180^\circ - x) = \sin(x)$.

Let $|BC| = a$, $|CA| = b$ and $|AB| = c$. From $\frac{|CD|}{|DA|} = \frac{a}{c}$ and $|CD| + |DA| = b$ we obtain $|DA| = \frac{bc}{a + c}$. Similarly we get $|AE| = \frac{bc}{a + b}$. Because $|CA| > |AB|$ by assumption, we have $b > c$ and so $\frac{bc}{a + c} > \frac{bc}{a + b}$, hence $|DA| > |AE|$.

Let $D'$ be the reflection of $D$ in $AI$. Since $|DA| > |AE|$, $D'$ will lie between $E$ and $B$ on $AB$. Then $\triangle AID \equiv \triangle AID'$, hence $|ID'| = |ID|$ and $\angle ID'A = \angle ADI = 2\gamma + \beta$. Since $|IE| = |ID|$ we have $|IE| = |ID'|$ from which we get $\angle D'EI = \angle ID'A = 2\gamma + \beta$. From $\angle IEA = 2\beta + \gamma$ we obtain now

$$
180^\circ = \angle IEA + \angle D'EI = 2\beta + \gamma + 2\gamma + \beta = 3(\beta + \gamma),
$$

which implies $\beta + \gamma = 60^\circ$. Since $\alpha + \beta + \gamma = 90^\circ$, we get $\alpha = 30^\circ$ and so $\angle BAC = 2\alpha = 60^\circ$. $\blacksquare$

## Transcription notes

Four small slips in the original solutions were corrected here:

- Problem 2: the original says "solving we find $x = \sqrt{5} - 1$" without saying it takes $a = 1$. The rest of the calculation uses $a = 1$, so this page says so.
- Problem 4, first solution: the induction hypothesis is stated for "some $k > 1$"; it should be $k \ge 1$, since the base case is $k = 1$.
- Problem 4, second solution: the original refers to "the expression in (??)", a broken cross-reference to expression (1).
- Problem 5, remark: the original says the product of the local extrema is "nonnegative"; the inequality that follows needs it to be nonpositive.
