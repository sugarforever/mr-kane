# 2.5 On the monotonicity of the divisor function

Project PEN · Volume 1, No. 1 · Fall 2008 · Printed pages 18–21

## Problem

**Problem 5 (PEN J11).**

(a) *(Saint-Petersburg 1998)* Let $d(n)$ denote the number of positive divisors of the number $n$. Prove that the sequence $d(n^2+1)$ does not become strictly monotonic from some point onwards.

(b) Prove that $d\big((n^2+1)^2\big)$ does not become monotonic from any given point onwards.

## Solution for (a)

Intuitively, the sequence being required to be strictly monotonic points that it will eventually grow rather *fast*. This is a hint to the solution. Note that if $n$ is even, then the set of divisors of $n^2+1$ can be partitioned into pairs $\left\{d, \frac{n^2+1}{d}\right\}$, where $d < \frac{n^2+1}{d}$. Clearly $d$ is odd and less than $n$. Hence we have at most $\frac{n}{2}$ pairs, consequently $d(n^2+1) \le n$.

Assuming to the contrary that the sequence becomes strictly monotonic starting with an $N$, it's obvious that it must be increasing (otherwise $d(n^2+1)$ would be forced to take negative values from some point $n > N$ onwards). Note that since $n^2+1$ is not a perfect square for any $n > 0$, hence $d(n^2+1)$ is an even number for every positive integer $n$. Since $d(n^2+1)$ is strictly monotonic for $n \ge N$, we deduce

$$
d\big((n+1)^2+1\big) \ge d(n^2+1) + 2.
$$

A straightforward induction proves that

$$
d\big((n+k)^2+1\big) \ge d(n^2+1) + 2k. \tag{2.55}
$$

By the inequality established in the beginning of the solution, for $N + t$ even we obtain the inequalities

$$
N + t > d\big((N+t)^2+1\big) \ge d(N^2+1) + 2t, \tag{2.56}
$$

or

$$
N > d(N^2+1) + t \tag{2.57}
$$

for any $t > 0$ which is impossible, since the rest of the terms of the inequality are constant. $\blacksquare$

**Afterthoughts 2.5.1.** *It must be mentioned that the problem was proposed for the Elemination Round of Saint-Peterburg Mathematical Olympiad in 1998 for 11th grade. The problem's author is A. Golovanov. Only 2 contestants solved the problem at the contest.*

## Solution for (b)

Note that since the sequence is not required to be strictly monotonic, we cannot infer that it will grow very fast, so the argument used at (a) fails. We will prove the following generalization:

**Claim 2.5.1.** *Let $t$ and $m$ be two positive integers. Then the sequence $d\big((n^2+m^2)^t\big)$ does not become monotonic from any given point onwards.*

Suppose, to the contrary, that from some point onwards, the sequence becomes monotonic. We will firstly show that it must be increasing. Indeed, take a prime $p$ of the form $4k+1$. Clearly $-1$ is a quadratic residue $\pmod p$, hence so is $-m^2$, so there is an integer $r$ so that $p \mid r^2 + m^2$. Take now $d$ different primes $s_1, \ldots, s_d$ of the form $4u+1$ and let $r_i \in \mathbb{Z}$ so that $s_i \mid r_i^2 + m^2$. Using the Chinese Remainder Theorem there is an integer $N$, so that $N \equiv r_i \pmod{s_i}$, for every $i = 1, \ldots, d$. Then $N^2 + m^2 \equiv r_i^2 + m^2 \pmod{s_i}$, hence $s_1 \ldots s_d \mid N^2 + m^2$. This implies that $d\big((N^2+m^2)^t\big)$ is unbounded, consequently it must be increasing from some point $x_0$ onwards.

For shortness of notations let $f_n = f(n) = d\big((n^2+m^2)^t\big)$. We will use the following very simple result.

**Lemma 2.5.1.** $\gcd\big(a^2+m^2, (a-1)^2+m^2\big) = 1$ *if* $\gcd(2a-1, 4m^2+1) = 1$.

*Proof.* Let $\gcd(2a-1, 4m^2+1) = 1$ and suppose there is a prime $p$ dividing both $a^2+m^2$ and $(a-1)^2+m^2$. By subtraction, we obtain $p \mid 2a-1$. Then $2a \equiv 1 \pmod p$, so $4a^2 \equiv 1 \pmod p$, or $4a^2 + 4m^2 \equiv 1 + 4m^2 \pmod p$. Since $p \mid 4(a^2+m^2)$ we obtain $0 \equiv 1 + 4m^2 \pmod p$, contradicting $\gcd(2a-1, 4m^2+1) = 1$. $\blacksquare$

Take $x > x_0$ so that $\gcd(2x-1, 1+4m^2) = 1$. Then from Lemma 2.5.1 and the identity $[x^2+m^2][(x-1)^2+m^2] = (x^2-x+m^2)^2 + m^2$ we get the inequality $f_{x-1} f_x \le f_{x^2-x+m^2}$, since $d(uv) = d(u) \cdot d(v)$ if $\gcd(u, v) = 1$.

We now state the following result, which we are going to use a bit later.

**Lemma 2.5.2.** *Let $M$ be an integer. Then there exists a positive integer $\lambda$ so that the polynomial $h(x) = 4x^2 - \lambda$ satisfies*

$$
\gcd\big(2h(x)+1, M\big) = 1, \quad \forall x \in \mathbb{Z} \tag{2.58}
$$

*Proof.* Since $2h(x)+1$ is odd, we need only prove the lemma for odd $M$. So assume $M$ is odd and let $\{b_1, \ldots, b_s\}$ be the set of prime divisors of $M$. We are looking for $\lambda$ so that $b_i \nmid 2h(x) + 1 = 8x^2 - 2\lambda + 1$, $\forall i = \overline{1, s}$. Since $b_i$'s are odd, the last condition is equivalent to $b_i \nmid (4x)^2 - (4\lambda - 2)$. It is enough to find a $\lambda$ so that $4\lambda - 2$ is a quadratic nonresidue $\pmod{b_i}$. For every prime $b_i$ there exists a quadratic non-residue $r_i$ (actually there are $\frac{b_i - 1}{2}$ of them). We will apply once again the Chinese Remainder Theorem in the following way:

We are looking for an integer $L$ satisfying the following system of equations:

$$
L \equiv r_i \pmod{b_i}, \quad \forall i = \overline{1, s} \tag{2.59}
$$

$$
L \equiv 2 \pmod 4 \tag{2.60}
$$

and take $\lambda = \frac{L-2}{4}$. Clearly we can assume $\lambda > 0$. $\blacksquare$

Let's continue with the problem. Take $M = 1 + 4m^2$ in Lemma 2.5.2 to obtain such $\lambda$ and $h(x)$. Using the monotonicity of $f$ we deduce the chain of inequalities

$$
f_{x-1}^2 \le f_{x-1} f_x \le f_{x^2-x+m^2} \le f_{4(x-1)^2-\lambda},
$$

for sufficiently large $x > x_0$. Here, we may also assume that $x_0$ is sufficiently large so that $x > x_0$ guarantees that $h(x) > x_0$. Note that the inequality $f_{x-1} f_x \le f_{x^2-x+m^2}$ provides another proof that if $f$ is monotonic, then it must be increasing. Hence ${f_q}^2 \le f_{h(q)}$, where $q = x - 1 \ge x_0$, and $\gcd(2q+1, 1+4m^2) = 1$. Because by Lemma 2.5.2 we have $\gcd\big(2h(q)+1, 4m^2+1\big) = 1$ we further get $f(q)^4 \le \{f(h(q))\}^2 \le f[h(h(q))]$. By an easy induction we obtain the inequalities

$$
f(q)^{2^k} \le f\Big(\underbrace{h(h(\ldots h(q) \ldots))}_{k \text{ times}}\Big) \le f\left[(4q)^{2^k}\right]. \tag{2.61}
$$

Here we have iteratively used the fact that $h(z) < 4z^2$. We are going now to summarize the obtained results. Let $c = f(q)$ and define $g(z)$ to be the positive integer satisfying

$$
(4q)^{2^{g(z)}} \le z < (4q)^{2^{g(z)+1}}. \tag{2.62}
$$

We easily obtain $g(z) = \lfloor \log_2 \lfloor \log_{4q} z \rfloor \rfloor$. Then the above inequality and the monotonicity of $f$ implies

$$
c^{2^{g(z)}} \le f(z) \tag{2.63}
$$

for sufficiently large $z$. With this, we have found a lower estimate for $f(z)$.

Let's find an upper estimate for $f(x)$ which would contradict, for large enough $x$ the lower estimate obtained above. For this, let $(p_i)_{i \ge 1}$ be the sequence of prime numbers, *not containing* the prime divisors of $m$. Let's take a closer look at $f(p_1 \ldots p_k)$. Let $(p_1 \ldots p_k)^2 + m^2 = \prod_{i=1}^{s} q_i^{\alpha_i}$. Using divisibility arguments, we have $q_i > p_j$ for all $i = \overline{1, s}$ and $j = \overline{1, s}$. This clearly implies $\sum_{i=1}^{s} \alpha_i \le 2k$. Note that

$$
f(p_1 \cdots p_k) = d\Big(\left[(p_1 \ldots p_k)^2 + m^2\right]^t\Big) = (t\alpha_1 + 1) \ldots (t\alpha_s + 1) =_{\text{def}} h(\alpha_1, \ldots, \alpha_s) \tag{2.64}
$$

Using the already stated inequality $\sum_{i=1}^{s} \alpha_i \le 2k$ we will prove that $h(\alpha_1, \ldots, \alpha_s) \le (t+1)^{2k}$.

Indeed, note that if $a > 1$ then $(t+1)\big(t(a-1)+1\big) \ge ta + 1$. Hence if there is some $\alpha_i > 1$, Without Loss Of Generality, $\alpha_1 > 1$, we have $h(\alpha_1, \alpha_2, \ldots, \alpha_s) \le h(\alpha_1 - 1, \alpha_2, \ldots, \alpha_s, 1)$. By repeated applications of this inequality until $\alpha_i = 1$, for all $i$, we obtain the following inequality

$$
f(p_1 \cdots p_k) = h(\alpha_1, \ldots, \alpha_s) \le h\Big(\underbrace{1, 1, \ldots, 1}_{\sum \alpha_i}\Big) \le (t+1)^{\sum \alpha_i} \le (t+1)^{2k} = T^k, \tag{2.65}
$$

where $T = (t+1)^2$. Define now the function $l(x)$ to be equal $v + 1$, where $v$ is the unique positive integer for which $p_1 \ldots p_v < x \le p_1 \ldots p_{v+1}$. Using once again the monotonicity of $f$, we establish the following upper bound for the function $f$:

$$
f(x) \le f\big(p_1 \ldots p_{l(x)}\big) \le T^{l(x)} \tag{2.66}
$$

Now, since $g(x) = \lfloor \log_2 \lfloor \log_{4q} x \rfloor \rfloor$, we have $g(x) > \log_2 \lfloor \log_{4q} x \rfloor - 1$, hence

$$
2^{g(x)} > 2^{\log_2 \lfloor \log_{4q} x \rfloor - 1} = \frac{1}{2} \lfloor \log_{4q} x \rfloor. \tag{2.67}
$$

It thus follows that

$$
T^{l(x)} \ge f(x) \ge c^{2^{g(x)}} > \sqrt{c}^{\lfloor \log_{4q} x \rfloor}. \tag{2.68}
$$

By the fact that $f$ is unbounded, we can choose $c$ as large as we want, hence we can assume $\sqrt{c} > T^2$. Then, for reaching a contradiction, we will show that $l(x) < 2\lfloor \log_{4q} x \rfloor$ for large enough $x$. Since $1 + \log_{4t} x < -2 + 2\log_{4t} x < 2\lfloor \log_{4t} x \rfloor$ for $\log_{4q} x > 3$, it is sufficient to prove $l(x) - 1 < \log_{4q} x$ for large enough $x$. The last inequality is equivalent to $(4q)^{l(x)-1} < x$. Recall that $4q$ is a constant value. We find that the primes grow very fast so that the inequality $(4q)^{l(x)-1} < p_1 \ldots p_{l(x)-1}$ holds for large enough $x$. By the definition of $l(x)$, we have then, indeed, $p_1 \ldots p_{l(x)-1} < x$, obtaining $l(x) - 1 < \log_{4q} x$, what we wanted. $\blacksquare$

## Afterthoughts

**Afterthoughts 2.5.2 (About the sequence $\{p_i\}_{i \ge 1}$).** *We omitted proof of the validity of the above inequality $(4q)^{l(x)-1} < p_1 \ldots p_{l(x)-1}$ for large enough $x$. Our sequence $\{p_i\}_{i \ge 1}$, though not equal to the sequence of prime numbers $\{P_i\}_{i \ge 1}$, is obtained from the set $P$ of all primes by removing a finite number of primes — those dividing $m$, hence when $x$ goes to $\infty$ it behaves just as $P$ does.*

**Afterthoughts 2.5.3.** *A polynomial $f \in \mathbb{Z}[X]$ is called a Bouniakowsky Polynomial if $f$ is irreducible, $\deg f > 1$ and $\gcd\big(f(1), f(2), \ldots\big) = 1$.*

**Theorem 2.5.1 (Bouniakowsky Conjecture).** *A Bouniakowsky polynomial takes prime values for infinitely many values of $x$.*

*If the Bouniakowsky Conjecture is true, then we can easily prove that $d\big((n^2+1)^t\big)$, where $t$ is a fixed positive integer, doesn't eventually become monotonic. Indeed, assume the contrary and suppose $d\big((n^2+1)^t\big)$ is monotonic from some point $n \ge n_0$. If the Conjecture is true, $n^2+1 > n_0$ is a prime for infinitely many values of $n$. For such values, $n^2+1 = p$, and $d\big((n^2+1)^t\big) = d(p^t) = t+1$. This, together with the monotonicity of the sequence would imply that $d\big((n^2+1)^t\big) \le t+1$, $\forall n \ge n_0$. However we have proven before that $n^2+1$ can have an arbitrarily large number of divisors.*

## References

1. S. L. Berlov, S. V. Ivanov, K. P. Kohasi, *St. Peterburg Mathematical Olympiads*
