# 2.3 Minimum prime divisors

Project PEN · Volume 2, No. 1 · Spring 2009 · Printed pages 11–14 · *Daniel Kohen*

## Problem

**Problem 3 (PEN A14, A71).**

**A14.** Let $n > 1$ be an integer. Show that $n$ does not divide

$$
2^n - 1 \tag{2.19}
$$

**A71.** Determine all integers $n > 1$ such that

$$
\frac{2^n + 1}{n^2} \tag{2.20}
$$

is an integer.

## Order of an element

First we will introduce some definitions and we will provide the proof of an elementary fact. Let $d$ be the least natural number that satisfies

$$
a^d \equiv 1 \pmod p \tag{2.21}
$$

Then we write

$$
\operatorname{ord}_p a = d \tag{2.22}
$$

**Lemma 1:**

$$
a^k \equiv 1 \pmod p \iff k \equiv 0 \pmod{\operatorname{ord}_p a} \tag{2.23}
$$

**Proof:**

$$
\operatorname{ord}_p a = d \tag{2.24}
$$

Let $k = dt + r$, $d > r \ge 0$ (which is valid by the division algorithm). So we get that

$$
a^{dt+r} \equiv 1 \pmod p \tag{2.25}
$$

Since $a^d \equiv 1 \pmod p \implies a^{dt} \equiv 1 \pmod p \implies a^r \equiv 1 \pmod p$ but

$$
d > r \tag{2.26}
$$

If $r = 0$ the claims follows and if $r > 0$ we are contradicting the minimality of $d$, so we see that this is not possible.

It is worthy to stop here and analyze the importance of the definition we have just introduced. It not only uses elementary number theory but also relies on a very powerful principle that states that every set of natural numbers has an element which is less than the others. Clearly the idea of a least-element allows us to find contradictions about minimality after supposing a number satisfies a given condition and is the smallest of the sort. This is a key concept in maths; especially in number theory.

## Proof of A14

Since $n > 1$, $n$ has a prime divisor, then we can choose it so that it is minimal. Clearly if $n$ is even we get that $2^n - 1$ is odd. An even number can't divide an odd number so $n$ is odd. Let $p$ be the minimal prime that divides $n$ ($p > 2$). We can write $n = pk$

$$
2^{pk} \equiv 1 \pmod p \tag{2.27}
$$

Because $2^p \equiv 2 \pmod p$ by Fermat's little theorem, we get that

$$
2^k \equiv 1 \pmod p \tag{2.28}
$$

Let

$$
d = \operatorname{ord}_p 2 \tag{2.29}
$$

So $k = dt$ for some integer $t$. Clearly $d > 1$. Since $2^{p-1} \equiv 1 \pmod p$ by Fermat's little theorem, we obtain

$$
p - 1 \equiv 0 \pmod d \tag{2.30}
$$

so

$$
1 < d \le p - 1 < p \tag{2.31}
$$

We obtain that $d$ is a divisor of $k$, and it follows it is also a divisor of $n$. Because $p > d > 1$, we are contradicting the minimality of $p$; it follows that this is not possible, so there are not any solutions for $n > 1$, as we wished to prove. $\blacksquare$

## Proof of A71

Clearly $n$ is odd. Again we define $p$ as the least prime divisor of $n$. We have that

$$
2^n \equiv -1 \pmod p \tag{2.32}
$$

squaring both sides

$$
2^{2n} \equiv 1 \pmod p \tag{2.33}
$$

Again we put $n = pk$ and we have, reasoning in the same way as the previous problem, that

$$
2^{2k} \equiv 1 \pmod p \tag{2.34}
$$

Let

$$
d = \operatorname{ord}_p 2 \tag{2.35}
$$

Then $2k \equiv 0 \pmod d$ and $p - 1 \equiv 0 \pmod d$. If $\gcd(k, d) > 1$, as exposed before, $\gcd(d, n) > 1$ and $d$ is smaller than $p$, which is absurd. So the only possibility is that $d$ divides $2$.

- $d = 1$ is not possible.
- $d = 2$ we have that

$$
2^2 \equiv 1 \pmod p \implies p = 3 \tag{2.36}
$$

**Hensel Lemma (Lifting the exponent):** Let $p$ be an odd prime. Suppose that $a \equiv b \pmod p$ ($\gcd(ab, p) = 1$). Let's define $X$ as the maximum exponent of $p$ dividing $a - b$ and $Y$ the maximum exponent of $p$ dividing the positive number $m$. Then

$$
X + Y \tag{2.37}
$$

is the maximum exponent of $p$ dividing

$$
a^m - b^m \tag{2.38}
$$

Now, back to the problem, let $X$ be the exponent of $3$ in $n$. Since $n^2$ divides $2^{2n} - 1$ then we get: $2X$ is the exponent of $3$ in $n^2$. Since the exponent of $3$ in $2^2 - 1$ is $1$ we have that the exponent of $3$ in $2^{2n} - 1$ is $X + 1$. So we must have

$$
X + 1 \ge 2X \implies X = 1 \tag{2.39}
$$

Then we may write $n = 3t$ with $\gcd(3, t) = 1$.

Now we will continue with our reasoning, as shown before. Let $q$ be the least prime divisor of $t$

$$
t = ql \tag{2.40}
$$

Again we get that

$$
2^{6l} \equiv 1 \pmod q \tag{2.41}
$$

Then if

$$
c = \operatorname{ord}_q 2 \tag{2.42}
$$

easily we conclude that $c$ divides $6l$ and if $\gcd(l, c) > 1$ we will get a similar contradiction as in previous lines. So $c$ divides $6$; the cases $c = 1$ and $c = 2$ lead to $q = 1$ implying $n = 3$ which works and $q = 3$ which doesn't make any sense.

If $c = 3$ or $c = 6$ replacing in

$$
2^c \equiv 1 \pmod q \implies q = 7 \tag{2.43}
$$

We must have

$$
2^n \equiv -1 \pmod 7 \tag{2.44}
$$

It is easy to check that $2^1 \equiv 2 \pmod 7$, $2^2 \equiv 4 \pmod 7$, $2^3 \equiv 1 \pmod 7$. But $2^{k+3} \equiv 2^3 2^k \equiv 2^k \pmod 7$. So for all $k$, $2^k \not\equiv -1 \pmod 7$. As a corollary the only posibility is that $n = 3$ which indeed satisfies the equation. The proof is finished. $\blacksquare$

## References

1. *PEN Problem A14*, <http://www.mathlinks.ro/Forum/viewtopic.php?t=150382>
2. *PEN Problem A71*, <http://www.mathlinks.ro/Forum/viewtopic.php?t=150439>
