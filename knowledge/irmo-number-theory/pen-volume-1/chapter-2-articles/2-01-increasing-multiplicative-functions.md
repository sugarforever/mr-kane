# 2.1 Increasing multiplicative functions

Project PEN · Volume 1, No. 1 · Fall 2008 · Printed pages 3–7

## Problem

**Problem 1 (PEN K12).** *(Canada 1969)* Let $\mathbb{N} = \{1, 2, 3, \cdots\}$ denote the set of positive integers. Find all functions $f : \mathbb{N} \to \mathbb{N}$ such that for all $m, n \in \mathbb{N}$: $f(2) = 2$, $f(mn) = f(m)f(n)$, $f(n+1) > f(n)$.

## First Solution

To get some idea, we first evaluate $f(n)$ for small positive integers $n$. It follows from $f(1 \cdot 1) = f(1) \cdot f(1)$ that $f(1) = 1$. By the multiplicity, we get $f(4) = f(2)^2 = 4$. It follows from the inequality $2 = f(2) < f(3) < f(4) = 4$ that $f(3) = 3$. Also, we compute $f(6) = f(2)f(3) = 6$. Since $4 = f(4) < f(5) < f(6) = 6$, we get $f(5) = 5$.

We prove by induction that $f(n) = n$ for all $n \in \mathbb{N}$. We know that it holds for $n = 1, 2, 3$. Now, let $n > 2$ and suppose that $f(k) = k$ for all $k \in \{1, \cdots, n\}$. We show that $f(n+1) = n+1$.

**Case 1: $n+1$ is composite.** One may write $n+1 = ab$ for some positive integers $a$ and $b$ with $2 \le a \le b \le n$. By the inductive hypothesis, we have $f(a) = a$ and $f(b) = b$. It follows that $f(n+1) = f(a)f(b) = ab = n+1$.

**Case 2: $n+1$ is prime.** In this case, $n+2$ is even. Write $n+2 = 2k$ for some positive integer $k$. Since $n \ge 2$, we get $2k = n+2 \ge 4$ or $k \ge 2$. Since $k = \frac{n+2}{2} \le n$, by the inductive hypothesis, we have $f(k) = k$. It follows that $f(n+2) = f(2k) = f(2)f(k) = 2k = n+2$. From the inequality

$$
n = f(n) < f(n+1) < f(n+2) = n+2 \tag{2.1}
$$

we see that $f(n+1) = n+1$.

By induction, we conclude that $f(n) = n$ for all positive integers $n$. $\blacksquare$

## Second Solution

As in the previous solution, we get $f(1) = 1$. From the multiplicativity of $f$, we find that $f(2n) = f(2)f(n) = 2f(n)$ for all positive integers $n$. This implies that

$$
f\left(2^k\right) = 2^k \tag{2.2}
$$

for all positive integers $k$. Let $k \in \mathbb{N}$. From the assumption, we obtain the inequality

$$
2^k = f\left(2^k\right) < f\left(2^k + 1\right) < \cdots < f\left(2^{k+1} - 1\right) < f\left(2^{k+1}\right) = 2^{k+1}. \tag{2.3}
$$

In other words, the increasing sequence of $2^k + 1$ positive integers

$$
f\left(2^k\right), f\left(2^k + 1\right), \cdots, f\left(2^{k+1} - 1\right), f\left(2^{k+1}\right) \tag{2.4}
$$

lies in the set of $2^k + 1$ consecutive integers $\{2^k, 2^k + 1, \cdots, 2^{k+1} - 1, 2^{k+1}\}$. This means that $f(n) = n$ for all $2^k \le n \le 2^{k+1}$. Since this holds for all positive integers $k$, we conclude that $f(n) = n$ for all $n \ge 2$. $\blacksquare$

## Third Solution

The assumption that $f(mn) = f(m)f(n)$ for all positive integers $m$ and $n$ is too strong. We can establish the following proposition.

> **Proposition 2.1.1.** *(Putnam 1963/A2)* Let $f : \mathbb{N} \to \mathbb{N}$ be a strictly increasing function satisfying that $f(2) = 2$ and $f(mn) = f(m)f(n)$ for all relatively prime $m$ and $n$. Then, $f$ is the identity function on $\mathbb{N}$.

**Proof.** Since $f$ is strictly increasing, we find that $f(n+1) \ge f(n) + 1$ for all positive integers $n$. It follows that $f(n+k) \ge f(n) + k$ for all positive integers $n$ and $k$. We now determine $p = f(3)$. On the one hand, we obtain

$$
f(18) \ge f(15) + 3 \ge f(3)f(5) + 3 \ge f(3)\big(f(3) + 2\big) + 3 = p^2 + 2p + 3. \tag{2.5}
$$

On the other hand, we obtain

$$
f(18) = f(2)f(9) \le 2\big(f(10) - 1\big) = 2f(2)f(5) - 2 \le 4\big(f(6) - 1\big) - 2 = 4f(2)f(3) - 6 = 8p - 6. \tag{2.6}
$$

Combining these two, we deduce $p^2 + 2p + 3 \le 8p - 6$ or $(p-3)^2 \le 0$. So, we have $f(3) = p = 3$.

We now prove that $f\left(2^l + 1\right) = 2^l + 1$ for all positive integers $l$. Since $f(3) = 3$, it clearly holds for $l = 1$. Assuming that $f\left(2^l + 1\right) = 2^l + 1$ for some positive integer $l$, we obtain

$$
f\left(2^{l+1} + 2\right) = f(2)f\left(2^l + 1\right) = 2\left(2^l + 1\right) = 2^{l+1} + 2. \tag{2.7}
$$

Since $f$ is strictly increasing, this means that $f\left(2^l + k\right) = 2^l + k$ for all $k \in \{1, \cdots, 2^l + 2\}$. In particular, we get $f\left(2^{l+1} + 1\right) = 2^{l+1} + 1$, as desired.

Now, we find that $f(n) = n$ for all positive integers $n$. It clearly holds for $n = 1, 2$. Let $l$ be a fixed positive integer. We have $f\left(2^l + 1\right) = 2^l + 1$ and $f\left(2^{l+1} + 1\right) = 2^{l+1} + 1$. Since $f$ is strictly increasing, this means that $f\left(2^l + k\right) = 2^l + k$ for all $k \in \{1, \cdots, 2^l + 1\}$. Since it holds for all positive integers $l$, we conclude that $f(n) = n$ for all $n \ge 3$. This completes the proof. $\blacksquare$

## Fourth Solution

We can establish the following general result.

> **Proposition 2.1.2.** Let $f : \mathbb{N} \to \mathbb{R}^+$ be a function satisfying the conditions:
>
> (a) $f(mn) = f(m)f(n)$ for all positive integers $m$ and $n$, and
>
> (b) $f(n+1) \ge f(n)$ for all positive integers $n$.
>
> Then, there is a constant $\alpha \in \mathbb{R}$ such that $f(n) = n^\alpha$ for all $n \in \mathbb{N}$.

**Proof.** We have $f(1) = 1$. Our job is to show that $\frac{\ln f(n)}{\ln n}$ is constant when $n > 1$. Assume to the contrary that

$$
\frac{\ln f(m)}{\ln m} > \frac{\ln f(n)}{\ln n} \tag{2.8}
$$

for some positive integers $m, n > 1$. Writing $f(m) = m^x$ and $f(n) = n^y$, we have $x > y$ or

$$
\frac{\ln n}{\ln m} > \frac{\ln n}{\ln m} \cdot \frac{y}{x}. \tag{2.9}
$$

So, we can pick a positive rational number $\frac{A}{B}$, where $A, B \in \mathbb{N}$, so that

$$
\frac{\ln n}{\ln m} > \frac{A}{B} > \frac{\ln n}{\ln m} \cdot \frac{y}{x}. \tag{2.10}
$$

Hence, $m^A < n^B$ and $m^{Ax} > n^{By}$. On the one hand, since $f$ is monotone increasing, the first inequality $m^A < n^B$ means that $f\left(m^A\right) \le f\left(n^B\right)$. On the other hand, since $f\left(m^A\right) = f(m)^A = m^{Ax}$ and $f\left(n^B\right) = f(n)^B = n^{By}$, the second inequality $m^{Ax} > n^{By}$ means that

$$
f\left(m^A\right) = m^{Ax} > n^{By} = f\left(n^B\right). \tag{2.11}
$$

This is a contradiction. $\blacksquare$

## Fifth Solution

It is known that we get the same result when we only assume that $f$ is *monotone* increasing and multiplicative. In fact, in 1946, Paul Erdős proved the following result in [1]:

> **Theorem 2.1.1.** Let $f : \mathbb{N} \to \mathbb{R}$ be a function satisfying the conditions:
>
> (a) $f(mn) = f(m) + f(n)$ for all relatively prime $m$ and $n$, and
>
> (b) $f(n+1) \ge f(n)$ for all positive integers $n$.
>
> Then, there exists a constant $\alpha \in \mathbb{R}$ such that $f(n) = \alpha \ln n$ for all $n \in \mathbb{N}$.

This implies the following multiplicative result.

> **Theorem 2.1.2.** Let $f : \mathbb{N} \to \mathbb{R}^+$ be a function satisfying the conditions:
>
> (a) $f(mn) = f(m)f(n)$ for all relatively prime $m$ and $n$, and
>
> (b) $f(n+1) \ge f(n)$ for all positive integers $n$.
>
> Then, there is a constant $\alpha \in \mathbb{R}$ such that $f(n) = n^\alpha$ for all $n \in \mathbb{N}$.

**Proof.** (We present a slightly modified proof in [2]. For another short proof, see [3].) It is enough to show that the function $f$ is completely multiplicative: $f(mn) = f(m)f(n)$ for all $m$ and $n$. We split the proof in three steps.

### Step 1

Let $a \ge 2$ be a positive integer and let $\Omega_a = \{x \in \mathbb{N} \mid \gcd(x, a) = 1\}$. Then, we obtain

$$
L := \inf_{x \in \Omega_a} \frac{f(x+a)}{f(x)} = 1 \tag{2.12}
$$

and

$$
f\left(a^{k+1}\right) \le f\left(a^k\right) f(a) \tag{2.13}
$$

for all positive integers $k$.

**Proof of Step 1.** Since $f$ is monotone increasing, it is clear that $L \ge 1$. Now, we notice that $f(k+a) \ge Lf(k)$ whenever $k \in \Omega_a$. Let $m$ be a positive integer. We take a sufficiently large integer $x_0 > ma$ with $\gcd(x_0, a) = \gcd(x_0, 2) = 1$ to obtain

$$
f(2)f(x_0) = f(2x_0) \ge f(x_0 + ma) \ge Lf\big(x_0 + (m-1)a\big) \ge \cdots \ge L^m f(x_0) \tag{2.14}
$$

or

$$
f(2) \ge L^m. \tag{2.15}
$$

Since $m$ is arbitrary, this and $L \ge 1$ force to $L = 1$. Whenever $x \in \Omega_a$, we obtain

$$
\frac{f\left(a^{k+1}\right) f(x)}{f\left(a^k\right)} = \frac{f\left(a^{k+1} x\right)}{f\left(a^k\right)} \le \frac{f\left(a^{k+1} x + a^k\right)}{f\left(a^k\right)} = f(ax + 1) \le f\left(ax + a^2\right) = f(a)f(x+a) \tag{2.16}
$$

or

$$
\frac{f(x+a)}{f(x)} \ge \frac{f\left(a^{k+1}\right)}{f(a)f\left(a^k\right)}. \tag{2.17}
$$

It follows that $1 = \inf_{x \in \Omega_a} \frac{f(x+a)}{f(x)} \ge \frac{f\left(a^{k+1}\right)}{f(a)f\left(a^k\right)}$ so that $f\left(a^{k+1}\right) \le f\left(a^k\right) f(a)$.

### Step 2

Similarly, we have

$$
U := \sup_{x \in \Omega_a} \frac{f(x)}{f(x+a)} = 1 \tag{2.18}
$$

and

$$
f\left(a^{k+1}\right) \ge f\left(a^k\right) f(a) \tag{2.19}
$$

for all positive integers $k$.

**Proof of Step 2.** The first result immediately follows from Step 1.

$$
\sup_{x \in \Omega_a} \frac{f(x)}{f(x+a)} = \frac{1}{\inf_{x \in \Omega_a} \frac{f(x+a)}{f(x)}} = 1. \tag{2.20}
$$

Whenever $x \in \Omega_a$ and $x > a$, we have

$$
\frac{f\left(a^{k+1}\right) f(x)}{f\left(a^k\right)} = \frac{f\left(a^{k+1} x\right)}{f\left(a^k\right)} \ge \frac{f\left(a^{k+1} x - a^k\right)}{f\left(a^k\right)} = f(ax - 1) \ge f\left(ax - a^2\right) = f(a)f(x-a). \tag{2.21}
$$

It therefore follows that

$$
1 = \sup_{x \in \Omega_a} \frac{f(x)}{f(x+a)} = \sup_{x \in \Omega_a,\, x > a} \frac{f(x-a)}{f(x)} \le \frac{f\left(a^{k+1}\right)}{f(a)f\left(a^k\right)}. \tag{2.22}
$$

### Step 3

From the two previous results, whenever $a \ge 2$, we have $f\left(a^{k+1}\right) = f\left(a^k\right) f(a)$. Then, the straightforward induction gives that

$$
f\left(a^k\right) = f(a)^k \tag{2.23}
$$

for all positive integers $a$ and $k$. Since $f$ is multiplicative, whenever

$$
n = {p_1}^{k_1} \cdots {p_l}^{k_l} \tag{2.24}
$$

gives the standard factorization of $n$, we obtain

$$
f(n) = f\left({p_1}^{k_1}\right) \cdots f\left({p_l}^{k_l}\right) = f(p_1)^{k_1} \cdots f(p_l)^{k_l}. \tag{2.25}
$$

We therefore conclude that $f$ is completely multiplicative. $\blacksquare$

## References

1. P. Erdős, *On the distribution function of additive functions*, Ann. of Math., **47** (1946), 1–20.
2. E. Howe, *A new proof of Erdős's theorem on monotone multiplicative functions*, Amer. Math. Monthly **93** (1986), 593–595.
3. L. Moser and J. Lambek, *On monotone multiplicative functions*, Proc. Amer. Math. Soc., **4** (1953), 544–545.
