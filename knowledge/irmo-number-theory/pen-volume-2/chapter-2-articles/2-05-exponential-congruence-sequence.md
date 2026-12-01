# 2.5 Exponential Congruence Sequence

Project PEN · Volume 2, No. 1 · Spring 2009 · Printed pages 19–23 · *Soo-Hong Lee, Harun Siljak, Marin Misur*

## Problem

**Problem 5 (PEN M16, D5, D6).**

**M16.** Define a sequence $a_n$ by $a_1 = 3$ and $a_{i+1} = 3^{a_i}$ for $i \ge 1$. Which integers between $00$ and $99$ inclusive occur as the last two digits in the decimal expansion of infinitely many $a_i$?

**D5.** Prove that for $n \ge 2$,

$$
\underbrace{2^{2^{\cdot^{\cdot^{2}}}}}_{n \text{ terms}} \equiv \underbrace{2^{2^{\cdot^{\cdot^{2}}}}}_{n-1 \text{ terms}} \pmod n. \tag{2.57}
$$

**D6.** Show that, for any fixed integer $n \ge 1$ the sequence

$$
2, \ 2^2, \ 2^{2^2}, \ 2^{2^{2^2}}, \ \cdots \pmod n \tag{2.58}
$$

is eventually constant.

The first solution of problem M16 we'll present here is in a traditionalized, brute-force manner (which is rather straightforward):

## Solution 1 (M16)

First, we note that $a_1 \equiv 3 \pmod{100}$ and $a_2 \equiv 27 \pmod{100}$. Using square-and-multiply algorithm, we get:

$$
\begin{aligned}
3^6 &\equiv 27^2 \equiv 29 \pmod{100}, \\
3^{12} &\equiv 29^2 \equiv 41 \pmod{100}, \\
3^{24} &\equiv 41^2 \equiv 81 \pmod{100}, \\
3^{27} &\equiv 27 \times 81 \equiv 87 \pmod{100}.
\end{aligned}
$$

So, we have $a_3 \equiv 87 \pmod{100}$. What about $a_4$?

$3^{81} \equiv 87^3 \equiv 3 \pmod{100}$, $3^{87} \equiv 29 \times 3 \equiv 87 \pmod{100}$. So $a_4 \equiv 3^{100k} 87 \pmod{100}$. This takes us to an interesting hypothesis: if $3^{100} \equiv 1 \pmod{100}$, then for every next $m$, $m \ge 3$, $a_m \equiv 87 \pmod{100}$. It follows that the answer to the question in the problem would be $87$. Why?

$a_m = 100k + 87$, $a_{m+1} = 3^{100k+87} = 3^{100k} 3^{87}$ and if the assumption about $3^{100}$ is true, it is congruent to $3^{87} \equiv 87 \pmod{100}$ and so on for next $m$.

$3^{100} = 3^1 \times 3^{12} \times 3^{87} \equiv 3 \times 41 \times 87 \equiv 1 \pmod{100}$, so the assumption is proven: $87$ is the desired number. $\blacksquare$

Logical question arises now: can the calculation be simplified in any manner? As we shall see, introducing few basic concepts will reduce the calculation to smaller numbers — such calculation would be far more worthwhile than the one we introduced: what if the desired residue appeared in tenth, and not in third iteration as in our case? The calculations would have been tedious and the following algorithm will make it fairly easy (also note that the first solution, unlike second, cannot be considered algorithmized, as algorithms exclude intuition and 'experimenting').

## Solution 2 (M16)

First, we'll introduce (without a proof) a very well known fact in number theory:

**Proposition 2.5.1 (Euler's Theorem).** *If $a$ and $n$ are relatively prime, then*

$$
a^{\phi(n)} \equiv 1 \pmod n \tag{2.59}
$$

*where $\phi(n)$ is Euler's function: number of positive integers smaller than $n$ which are relatively prime to $n$ (which can be calculated as $\phi(n) = \prod_{i=1}^{k} \phi(p_i^{c_i}) = \prod_{i=1}^{k} p_i^{c_i - 1}(p_i - 1)$ if $n = \prod_{i=1}^{k} p_i^{c_i}$ represents the prime factorization of $n$).*

Now, note that $a_i \equiv 3^{a_{i-1}} \equiv 3^{\,a_{i-1} \bmod \phi(100)} \pmod{100}$, so this congruence is determined by $a_{i-1}$ taken $\pmod{\phi(100) = 40}$. Analoguously, the latter congruence is determined by $a_{i-2}$ taken $\pmod{\phi(40) = 16}$. Now, next one is $a_{i-3}$ taken $\pmod{\phi(16) = 8}$, determined by $a_{i-4}$ $\pmod{\phi(8) = 4}$ and finally $a_{i-5}$ $\pmod{\phi(4) = 2}$. Now, noting that $3 \equiv 1 \pmod 2$

$$
\begin{aligned}
a_{i-4} &\equiv 3^{a_{i-5}} \equiv 3^1 \equiv 3 \pmod 4, \\
a_{i-3} &\equiv 3^{a_{i-4}} \equiv 3^3 \equiv 3 \pmod 8, \\
a_{i-2} &\equiv 3^{a_{i-3}} \equiv 3^3 \equiv 11 \pmod{16}, \\
a_{i-1} &\equiv 3^{a_{i-2}} \equiv 3^{11} \equiv 27 \pmod{40}, \\
a_i &\equiv 3^{a_{i-1}} \equiv 3^{27} \equiv 87 \pmod{100},
\end{aligned}
$$

$\blacksquare$

Euler function in general case doesn't represent least value we're looking for. Using its reduced form (so-called Carmichael function), we can offer even shorter solution:

## Solution 3 (M16)

**Definition 2.5.1 (Carmichael function).** *If $a$ and $n$ are relatively prime, then Carmichael function $\lambda(n)$ represents the least positive integer for which*

$$
a^{\lambda(n)} \equiv 1 \pmod n \tag{2.60}
$$

*holds. It can be calculated as $\lambda(n) = \operatorname{lcm}\left(\lambda(p_1^{c_1}), \ldots, \lambda(p_n^{c_n})\right)$ where*

$$
\lambda(p^c) =
\begin{cases}
\phi(p^c) = p^{c-1}(p-1) & \text{if } p > 2 \text{ or } p = 2, c < 3 \\
p^{c-2} & \text{if } p = 2, c \ge 3
\end{cases}
$$

*if $n = \prod_{i=1}^{k} p_i^{c_i}$ represents the prime factorization of $n$.*

Now, using this fact, our iteration procedure from Solution 2 reduces to the chain $100 \to 20 \to 4 \to 2$, and as $a_{i-3} \equiv 1 \pmod 2$:

$$
\begin{aligned}
a_{i-2} &\equiv 3^{a_{i-3}} \equiv 3^1 \equiv 3 \pmod 4, \\
a_{i-1} &\equiv 3^{a_{i-2}} \equiv 3^3 \equiv 27 \pmod{20}, \\
a_i &\equiv 3^{a_{i-1}} \equiv 3^7 \equiv 87 \pmod{100},
\end{aligned}
$$

with the same conclusion as in Solution 2. $\blacksquare$

## Generalization

It is quite natural to ask: is this sequence of threes 'special'? Can the numbers $3, 100$ be replaced with other integer constants? The answer to the latter question is yes, i.e. the following generalization holds:

**Proposition 2.5.2 (Generalization).** *For arbitrary integers $k, m$, sequence defined by $a_1 = k$, $a_n = k^{a_{n-1}}$ becomes eventually constant $\pmod m$.*

*Proof 1.* Let's suppose the opposite, i.e. the Proposition is wrong for some positive integer $m$. Then there is a least such number (denote it with $c$). Obviously, $c \ne 1$. For all integers $c$, the sequence $a_n \pmod c$ eventually becomes cyclic (reader may try to prove this claim). We will denote the period of this cycle with $t$. The definition of $t$ implies that there are $t - 1$ nonzero residues modulo $c$, so $t \le c - 1 < c$. Since $(a_n)_{n=1}^{\infty}$ does not become constant $\pmod c$, it follows the sequence of exponents of these terms, i.e., the sequence $(b_n)$, defined as $b_1 = 1$, $b_n = k^{b_{n-1}}$ does not become constant $\pmod t$. Then the problem statement is false for $m = t$. Since $t < c$, this yields a contradiction. Therefore the Proposition is true. $\blacksquare$

*Proof 2 — outline.* It is enough to prove the claim for $m = p^c$ where $p$ is prime (and $c$ is a positive integer). Why? By Chinese Remainder Theorem, if the Proposition holds for relatively prime moduli $p$ and $q$, then it also holds for modulo $pq$ (proof is straightforward). Now, if $p$ divides $c$, the proof is trivial. If $p$ isn't a divisor of $c$, then we can do the proof using strong induction on $m$, using Euler's Theorem. This technique will be efficiently used in the Solution (D5), so we will not go into details in this outline. $\blacksquare$

Notice that this generalization yields also the proof for D6 (in fact, this is generalized D6).

We have shown that these sequences do converge, and what do they converge to in one particular case (M16). Now we will see when do they become constant, in case $a_1 = 2$ (D5).

## Solution (D5)

We can prove stronger statement by induction over $n$. First, write $a_n = \underbrace{2^{2^{\cdot^{\cdot^{2}}}}}_{n \text{ times}}$

**Proposition 2.5.3.** *$a_m \pmod n$ is constant for all $m \ge n - 1$.*

*Proof.* Base case $n = 1$ is obvious.

If $n$ is even, write $n = 2^s t$. Then the sequence is clearly constant after $n - 1$ modulo $2^s$. It is also true for modulo $t$ by the induction hypothesis.

So we can suppose that $n$ is odd. Then there is a constant $c$ satisfying

$$
a_m \equiv c \pmod{\phi(n)} \tag{2.61}
$$

for all $m$ after $\phi(n) - 1$ ($\le n - 2$). Thus $a_m \equiv 2^c \pmod n$ ($m \le n - 1$) by Euler Theorem, as desired. $\blacksquare$

This can prove a following corollary.

**Corollary 2.5.1.** *$\underbrace{2^{2^{\cdot^{\cdot^{2}}}}}_{n \text{ terms}} - \underbrace{2^{2^{\cdot^{\cdot^{2}}}}}_{n-1 \text{ terms}}$ is divisible by all positive integer less or equal than $n$.*

$\blacksquare$

The form $2^{a_n} = a_{n+1}$ looks like ISL2006 N9. This can also lead to a little bit different problem.

**Proposition 2.5.4.** *Prove that for arbitrary positive integer $n$, there exists an integer $m$ such that*

$$
\frac{2^m - m}{n} \tag{2.62}
$$

*is integer.*

*Proof.* Using the previous proposition, there is a constant $c$ satisfying

$$
\underbrace{2^{2^{\cdot^{\cdot^{2}}}}}_{n \text{ terms}} \equiv c \pmod{n\phi(n)}. \tag{2.63}
$$

By the definition, $2^c \equiv \underbrace{2^{2^{\cdot^{\cdot^{2}}}}}_{n+1 \text{ terms}} \equiv c \pmod n$. So $c$ can be a desired $m$. $\blacksquare$

We can replace "2" in this problem into any positive integer. And this proof works on other equations such as $a_n = 3 \cdot 2^{a_{n-1}}$ or $a_n = 2^{a_{n-1}} + 3^{a_{n-1}}$ or $a_n = 2^{2^{a_{n-1}}}$ (replace $\phi(n)$ into $\phi(\phi(n))$). From this, we get a generalized corollary.

**Corollary 2.5.2.** *For an arbitrary positive integer $n$, there exists an integer $m$ such that $f(m)$ is integer, where $f(n)$ is*

$$
\frac{a \cdot b^m - m}{n} \tag{2.64}
$$

*or*

$$
\frac{a_1^m + \cdots + a_k^m - m}{n} \tag{2.65}
$$

*or*

$$
\frac{2^{2^m} - m}{n} \tag{2.66}
$$

*for integers $a, b, a_1, \cdots, a_k$.*

Proof is same as the one for the last Proposition. However, this method doesn't work for Original Shortlisted problem.

First 50 constants for $a_n = 2^{a_{n-1}}$ are 0, 0, 1, 0, 1, 4, 2, 0, 7, 6, 9, 4, 3, 2, 1, 0, 1, 16, 5, 16, 16, 20, 6, 16, 11, 16, 7, 16, 25, 16, 2, 0, 31, 18, 16, 16, 9, 24, 16, 16, 18, 16, 4, 20, 16, 6, 17, 16, 23, 36. Notice that 16 appears very often in first 200 constants and the trend continues.

If we return to the problem D5, following question may be of some interest: what is the smallest integer $k$ for which $a_k \equiv a_{k+1} \equiv \ldots \pmod{100}$? According to D5 problem statement, $k \le n - 1$ (and clearly, $k$ is a function of $n$). As shown in [1], bound can be improved to $k \le \lceil \log_2 n \rceil$. In the same book, reader can find further analysis concerning these lower bounds.

## Remarks

**Remark 2.5.1 (Numerical data).** *Numerical examples of this congruences convergence are available in [3] sequences A133612–A133619 (submitted by Daniel Geisler).*

**Remark 2.5.2 (Ackermann function).** *In the theory of hyper-operators, power towers (iterated exponentials like those in problems we observed) are often regarded as the fourth hyperoperator (more precisely, first hyper-operator after exponentiation) and called tetration. Inductively, $n^{th}$ hyper-operator is defined as iterated $(n-1)^{st}$ hyper-operator. The theory of hyper-operators is closely related to so-called Ackermann function, which is defined in the following manner:*

**Definition 2.5.2.** *For positive integers $i, j$, Ackermann function $A(i, j)$ is defined as*

$$
A(i, j) =
\begin{cases}
j + 1 & \text{if } i = 0 \\
A(i - 1, 1) & \text{if } i > 0, j = 0 \\
A(i - 1, A(i, j - 1)) & \text{if } i > 0, j > 0
\end{cases} \tag{2.67}
$$

*Froemke and Grossman in their paper [2] define (standard) mod-$n$ Ackermann function as:*

**Definition 2.5.3.** *For positive integers $i, j$, standard mod-$n$ Ackermann function $A_n(i, j)$ is defined as*

$$
A_n(i, j) =
\begin{cases}
j + 1 \pmod n & \text{if } i = 0 \\
A_n(i - 1, 1) & \text{if } i > 0, j = 0 \\
A_n(i - 1, A(i, j - 1)) & \text{if } i > 0, j > 0
\end{cases} \tag{2.68}
$$

*where $n$ is a positive integer.*

*Close relations between Ackermann's function and hyper-operators (Ackermann function can be represented in hyper-operator form as $A(m, n) = hyper(2, m, n + 3) - 3$ — we will not go into details, more information can be found in specialised literature) lead to interesting questions: do the sequences of pentations, hexations, etc. eventually become constant? Does the mod-$n$ Ackermann function eventually become constant? The latter question has been analyzed in [2], with an interesting result: the conjecture that the mod-$n$ Ackermann eventually becomes constant for each $n$ holds for all $n < 4{,}000{,}000$ with a surprising unique exception: $n = 1969$. For more information, see [2] and [3] sequence A085119.*

## References and Further Reading

1. K. S. Kedlaya, B. Poonen, R. Vakil: *"The William Lowell Putnam Mathematical Competition 1985–2000 Problems, Solutions, and Commentary"*, MAA 2002.
2. J. Froemke, J. W. Grossman: *"A mod-n Ackermann Function, or What's So Special about 1969?"*, The American Mathematical Monthly 100 (1993).
3. N. J. A. Sloane: *The Online Encyclopedia of Integer Sequences*, <http://www.research.att.com/~njas/sequences/Seis.html>
4. *MathLinks Forums*, <http://www.mathlinks.ro/viewtopic.php?t=15089>
