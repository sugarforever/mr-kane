# 2.1 Three Ways to Attack a Functional Equation

Project PEN · Volume 2, No. 1 · Spring 2009 · Printed pages 3–7 · *Alexander Remorov*

## Problem

**Problem 1 (PEN K11).** *(Canada 2002)* Find all functions $f : \mathbb{N}_0 \to \mathbb{N}_0$ such that for all $m, n \in \mathbb{N}_0$:

$$
mf(n) + nf(m) = (m+n)f(m^2+n^2). \tag{2.1}
$$

## First Solution

We claim that the only function satisfying the conditions is the constant function.

Assume there exists $a, b \in \mathbb{N} : f(a) > f(b)$. Take $a, b$ such that $f(a) - f(b)$ is minimal. Then:

$$
(a+b)f(b) < af(b) + bf(a) < (a+b)f(a) \tag{2.2}
$$

From the given functional equation, $af(b) + bf(a) = (a+b)f(a^2+b^2)$. Substituting this into (2.2) gives:

$$
(a+b)f(b) < (a+b)f(a^2+b^2) < (a+b)f(a) \Rightarrow f(b) < f(a^2+b^2) < f(a) \tag{2.3}
$$

Then $f(a^2+b^2) - f(b) < f(a) - f(b)$, contradicting the choice of $a$ and $b$. Hence the existence of $a, b \in \mathbb{N}$: $f(a) \ne f(b)$ is impossible. Hence there exists $t \in \mathbb{N}_0 : \forall x \in \mathbb{N} : f(x) = t$.

Finally, substituting $m = 0, n = 1$ into the original functional equation, we obtain that $f(0) = f(1)$. Hence there exists $t \in \mathbb{N}_0 : \forall x \in \mathbb{N}_0 : f(x) = t$. It is clear that that any $t \in \mathbb{N}_0$ works. Therefore the only solution is $\forall x \in \mathbb{N}_0 : f(x) = t$ for any fixed $t \in \mathbb{N}_0$.

In the above solution, the key idea was using the extremal principle and arriving at a contradiction because of (2.3). This technique is applicable to this problem because of the discreteness of integers and is often used in solving many equations related to integers, including diophantine equations, where very often the first step is taking the minimal solution and then trying to find a smaller one. $\blacksquare$

## Second Solution

Let $f(0) = z$. Let $S$ be the set of all non-negative integers such that $\forall x \in S : f(x) = z$. Clearly $0 \in S$. We note that:

1. Plugging into the functional equation $m = 0, n = t \in \mathbb{N}_0$, we get $tf(0) = tf(t^2) \Rightarrow f(t^2) = f(0)$, so:

$$
\forall t \in \mathbb{N} : t^2 \in S \tag{2.4}
$$

2. If $a, b \in S$, then substituting $m = a, n = b$ into the functional equation, we get $af(b) + bf(a) = (a+b)f(a^2+b^2)$. But $a, b \in S$, so $f(b) = f(a) = z$, so we get:

$$
(a+b)f(a^2+b^2) = af(0) + bf(0) \Rightarrow f(a^2+b^2) = z \tag{2.5}
$$

Therefore:

$$
\forall a, b \in S : a^2 + b^2 \in S \tag{2.6}
$$

3. If $a, b, c, d \in \mathbb{N}$, $a, b, c \in S$, $a^2 + b^2 = c^2 + d^2$ then from (2.6), $a, b \in S \Rightarrow a^2 + b^2 \in S$. Also substituting $m = c, n = d$ into the functional equation, we get: $cf(d) + df(c) = (c+d)f(c^2+d^2)$. But $c \in S$, $c^2 + d^2 = a^2 + b^2 \in S \Rightarrow f(c) = z$, $f(c^2+d^2) = z$, so

$$
cf(d) + dz = (c+d)z \Rightarrow f(d) = z \tag{2.7}
$$

Hence:

$$
\forall a, b, c, d \in \mathbb{N},\ a, b, c \in S,\ a^2 + b^2 = c^2 + d^2 : d \in S. \tag{2.8}
$$

Now we can use the properties (2.4), (2.6), (2.8) of the function to solve the problem. Let us first prove $x \in S$ for small positive integers $x$.

- $1 = 1^2$, so by (2.4), we get $1 \in S$.
- $2 = 1^2 + 1^2$, $1 \in S$ so by (2.6), we get $2 \in S$.
- $4 = 2^2$, so by (2.4), we get $4 \in S$.
- Substituting $m = 3, n = 4$ into the functional equation we obtain $4f(3) + 3f(4) = 7f(25)$; $25 = 5^2 \in S$, $4 \in S$, so $4f(3) + 3z = 7z \Rightarrow f(3) = z \Rightarrow 3 \in S$.
- $5 = 2^2 + 1^2$; $1, 2 \in S$, so by (2.6), we get $5 \in S$.

Therefore, $1, 2, 3, 4, 5 \in S$.

Let us now use mathematical induction on $t$ to prove that

$$
\forall t \in \mathbb{N}, t \ge 5 : 1, 2, 3, \ldots, t \in S \tag{2.9}
$$

**Base Step.** We have proved (2.9) for $t = 5$ in the previous paragraph.

**Induction Step.** Assume (2.9) holds for $t = r - 1 \in \mathbb{N}$, $r \ge 5$. We need to prove (2.9) for $t = r$. We consider two cases:

**Case 1: $r$ is odd.** Then we need to prove $r \in S$. It is quite natural to try to use (2.8) in order to prove $r \in S$. Let us look for integers $a, b, c \in S$, such that $a^2 + b^2 = c^2 + r^2$. Note $1, 2, \ldots, r-1 \in S$, so it is enough to find $a, b, c \in \{1, 2, \ldots, r-1\}$. Take $a = r - 2$, then:

$$
a^2 + b^2 = c^2 + r^2 \Leftrightarrow (r-2)^2 + b^2 = c^2 + r^2 \Leftrightarrow b^2 - c^2 = 4(r-1) \tag{2.10}
$$

Now $r$ is odd, so $r - 1$ is even, so $r - 1 = 2s$, hence we just need to find $b, c \in \{1, 2, \ldots, r-1\}$ so that $b^2 - c^2 = 8s$, and then $r \in S$ by (2.8).

If we set $b - c = 4$, $b + c = 2s$, we get $b = s + 2$, $c = s - 2$, and as $r - 1$ is even and is greater than or equal to $5$, $r - 1 \ge 6 \Rightarrow 2s \ge 6 \Rightarrow s \ge 3$. But then $s + 2 < 2s \Leftrightarrow s > 2$, which is true for $s \ge 3$. Also $s \ge 3 \Rightarrow s - 2 \ge 1$. So $b = s + 2$, $c = s - 2 \in \{1, 2, \ldots, r-1\}$, hence $a = r - 2$, $b = s + 2$, $c = s - 2 \in S$ and $a^2 + b^2 = c^2 + r^2$, so by (2.8), $r \in S$, so (2.9) holds for $t = r$ if $r$ is odd.

**Case 2: $r$ is even.** We will try to use the same technique as in case 1. However, this time taking $a = r - 2$ will not work, as we would then get $b^2 - c^2 = 4(r-1)$, but now $r - 1$ is odd and can be prime, and then we would not find the desired $b, c \in \{1, 2, \ldots, r-1\}$. But we can take $a = r - 4$, because then:

$$
b^2 - c^2 = r^2 - (r-4)^2 = 8(r-2) = 16u \tag{2.11}
$$

where $r - 2 = 2u$, as it is even, because $r$ is even. Then we set $b - c = 8$, $b + c = 2u \Rightarrow b = u + 4$, $c = u - 4$. Then

$$
b = u + 4 < 2u + 1 = r - 1 \Leftrightarrow u > 3, \quad c = u - 4 \ge 1 \Leftrightarrow u \ge 5 \tag{2.12}
$$

So if $u \ge 5$, the desired $a, b, c$ exist, as then $a = r - 4$, $b = u + 4$, $c = u - 4 \in \{1, 2, \ldots, r-1\}$, $a^2 + b^2 = c^2 + r^2$, so by (2.8), $r \in S$ and (2.9) holds for $t = r$ if $r$ is even and $2u = r - 2 \ge 10 \Leftrightarrow r \ge 12$. Hence it remains to prove the result for $r = 6, 8, 10$.

From case 1, we get that for $x$ odd, $x \ge 5$, $x \in S$. Then $7 \in S$, $9 \in S$. Now $4, 7, 9 \in S$; $6^2 + 7^2 = 9^2 + 4^2$, so by (2.8), $6 \in S$. Also $8 = 2^2 + 2^2$; $2 \in S \Rightarrow 8 \in S$ by (2.6). Finally $10 = 3^2 + 1^2$; $1, 3 \in S \Rightarrow 10 \in S$ by (2.6).

By mathematical induction it follows that (2.9) holds for all $t \in \mathbb{N}$, and it immediately follows that the only solution is $\forall x \in \mathbb{N}_0 : f(x) = t$ for any fixed $t \in \mathbb{N}_0$.

Note that we did not use the original functional equation in the solution after establishing (2.4), (2.6) and (2.8). However, (2.4), (2.6) and (2.8) give us less freedom than the original functional equation, but these three relations allow to transform the problem of solving a functional equation into the problem of proving that the set of non-negative integers satisfying (2.4), (2.6), (2.8) is the set of all non-negative integers, and problems like this are very often solved using mathematical induction. $\blacksquare$

## Third Solution

A very standard technique for solving functional equations with a unique solution is to consider the function $g(x) = f(x) - h(x)$, where $f(x)$ is the original function, and $h(x)$ is the solution. This is useful because $g(x)$ must be $0$ for all $x$ in the domain, which often makes it easier to prove that $g(x)$ is always $0$, especially when there are no expressions of the form $f(f(x))$, $f(f(f(x)))$, etc. In this problem, we can see that $f(x) = f(0)$ is a solution and probably is the only solution. So, let us consider $g(x) = f(x) - f(0)$.

Substituting $f(x) = g(x) + f(0)$ into the original functional equation, we get:

$$
mg(n) + ng(m) = (m+n)g(m^2+n^2) \tag{2.13}
$$

Now, $g(0) = 0$. Substituting $m = 0, n = t \in \mathbb{N}$ into (2.13), we obtain $tg(0) = tg(t^2) \Rightarrow g(t^2) = g(0) = 0$. Therefore

$$
\forall t \in \mathbb{N} : g(t^2) = 0 \tag{2.14}
$$

Substituting into (2.13) $m = a, n = b$, $a, b \in \mathbb{N}$, $a > b$ such that there exists $c \in \mathbb{N} : a^2 + b^2 = c^2$, we get:

$$
ag(b) + bg(a) = (a+b)g(a^2+b^2) = (a+b)g(c^2) = 0 = g(a^2+b^2) \tag{2.15}
$$

Therefore:

$$
g(a) = -\frac{a}{b} g(b),\ a > b \Rightarrow |g(a)| > |g(b)| \tag{2.16}
$$

This is very powerful, as we notice that $g(x) = f(x) - f(0)$ is bounded from below, because $f : \mathbb{N}_0 \to \mathbb{N}_0$. Assume there exists $r \in \mathbb{N} : g(r) \ne 0$. Clearly $r \ne 0$. We just now need to construct an infinite sequence of positive integers $r = x_0 < x_1 < x_2 \ldots$ such that for $i = 1, 2, 3 \ldots$, there exist $y_i \in \mathbb{Z} : x_{i-1}^2 + x_i^2 = y_i^2$, because then from (2.16), $|g(x_0)| < |g(x_1)| < |g(x_2)| < \ldots$, and the signs of $g(x_i), g(x_{i+1})$ will be different. But $\forall x \in \mathbb{N} : f(x), f(0) \in \mathbb{N}_0 \Rightarrow g(x) \in \mathbb{Z}$. Then

$$
|g(x_0)| < |g(x_1)| < |g(x_2)| < \ldots \Rightarrow |g(x_z)| \ge |g(x_{z-1})| + 1 \ge |g(x_{z-1})| + 2 \ge \ldots \ge |g(x_0)| + z \tag{2.17}
$$

Then for $z$ sufficiently large, $|g(x_z)| > f(0)$. But then $|g(x_{z+1})| > f(0)$, and one of $g(x_z), g(x_{z+1})$ is negative and is less than $-f(0)$, but this is impossible as $\forall x \in \mathbb{N} : g(x) = f(x) - f(0) \ge -f(0)$. Therefore the existence of $r \in \mathbb{N} : g(r) \ne 0$ is impossible, so $\forall x \in \mathbb{N}_0 : f(x) = f(0)$, and we would be done as long as we can construct the sequence $r = x_0 < x_1 < x_2 \ldots$

From the second solution, we proved that $f(1) = f(2) = f(3) = f(4) = f(0)$ so $g(1) = g(2) = g(3) = g(4) = 0$. Hence the $r \in \mathbb{N}$ for which $g(r) \ne 0$ must be greater than $4$. Let us prove that $\forall k \in \mathbb{N}, k > 4$ we can find $l \in \mathbb{N}, l > k : \exists p \in \mathbb{N} : k^2 + l^2 = p^2$.

If $k$ is even, let $k = 2h$, then we can take $l = h^2 - 1$, then $l^2 + k^2 = (k^2 + 1)^2$. Also $l > k$ as $h^2 - 1 > 2h \Leftrightarrow h^2 - 2h + 1 \ge 2 \Leftrightarrow (h-1)^2 \ge 2$, which is true because $k = 2h > 4$. Hence if $x_i = 2g$ is an even term in the sequence $r = x_0 < x_1 < x_2 \ldots$, we set $x_{i+1} = g^2 + 1$, then $x_{i+1}$ satisfies all of the properties of the sequence.

If $k$ is odd, let $k = 2h + 1$, then it is more difficult to find $l$. It would be convenient for us to take $l$ so that $l^2 + k^2 = Q(h)$ is a fourth degree polynomial in $h$, which is a perfect square for all $h$. We see that $k^2 = 4h^2 + 4h + 1$, then if $l = P(h)$ has a free term $q \in \mathbb{Z}$, then $Q(h)$ has a free term $q^2 + 1$, which must be a perfect square, so $q = 0$. Now as $Q(h)$ is a fourth degree polynomial, $P(h)$ is a second degree polynomial with free term of $0$, so it has the form $wh^2 + vh$. In this case,

$$
Q(h) = (w^2)h^4 + (2vw)h^3 + (v^2 + 4)h^2 + 4h + 1 = (R(h))^2 \tag{2.18}
$$

for some polynomial $R(h)$ with integer coefficients. This polynomial is also second degree, and because in $Q(h)$ the leading coefficient is $w^2$ and the free coefficient is $1$, $R(h) = wh^2 + sh + 1$ for some $s \in \mathbb{Z}$. But the coefficient in $Q(h)$ for $h$ is $4$, which is equal to the coefficient for $h$ in $(R(h))^2$, which is $2s$, hence $s = 2$. Then the coefficient for $h^3$ in $(R(h))^2$ is $4w$, which must be equal to the coefficient for $h^3$ in $Q(h)$, which is $2vw$, hence we have $v = 2$.

Also the coefficient for $h^2$ in $(R(h))^2$ is $2w + 4$, which must be equal to the coefficient for $h^2$ in $Q(h)$, which is $v^2 + 4$, hence we have $2w = v^2 = 2^2 \Rightarrow w = 2$. So $v = w = 2$, so $l = 2h^2 + 2h$. It is easy to check that $l^2 + k^2 = (2h^2 + 2h)^2 + (2h+1)^2 = (2h^2 + 2h + 1)^2$, and so $l = 2h^2 + 2h > 2h + 1 = k$. Hence if $x_i = 2g + 1$ is an odd term in the sequence $r = x_0 < x_1 < x_2 \ldots$, we set $x_{i+1} = 2g^2 + 2g$, then $x_{i+1}$ satisfies all of the properties of the sequence.

Therefore, starting with $r$, we can always construct the next term in the sequence depending on the parity of the current term, and as a result, the required infinite sequence $r = x_0 < x_1 < x_2 \ldots$ exists, from where it follows that $\forall x \in \mathbb{N} : g(x) = 0$, so the only solution is $\forall x \in \mathbb{N}_0 : f(x) = t$ for any fixed $t \in \mathbb{N}_0$. $\blacksquare$

## References

1. *Canadian Mathematical Olympiad 2002 Solutions*, <http://www.math.ca/Competitions/CMO/>
2. *PEN Problem K11*, <http://www.artofproblemsolving.com/Forum/viewtopic.php?t=150754>
