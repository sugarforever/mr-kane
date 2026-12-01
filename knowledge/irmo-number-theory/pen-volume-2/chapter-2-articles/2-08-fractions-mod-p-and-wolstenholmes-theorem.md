# 2.8 Fractions Mod p and Wolstenholme's theorem

Project PEN · Volume 2, No. 1 · Spring 2009 · Printed pages 29–32 · *Daniel Kohen*

## Problems

**Problem 8 (PEN A23).** *[GhEw pp.104] (Wolstenholme's Theorem)* Prove that if $1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{p-1}$ is expressed as a fraction, where $p > 3$ is a prime, then $p^2$ divides the numerator.

**Problem 9 (PEN A24).** *[Putnam 1996]* Let $p > 3$ be a prime number and $k = \left\lfloor \frac{2p}{3} \right\rfloor$. Prove that $\binom{p}{1} + \binom{p}{2} + \cdots + \binom{p}{k}$ is divisible by $p^2$.

## Fractions mod p

First we will prove some easy elementary facts that will allow us to work with fractions $\bmod p$. This is very useful in some problems but it's not well known. Sometimes, when students are taught congruences they don't think of things such as $k \equiv \frac{1}{2} \pmod p$, because it doesn't seem quite natural. But in fact we will see that this makes pefect sense, as long as we are careful that the denominators are relatively prime to the modulus (it's equivalent to the fact that we cannot divide by zero in usual fractions).

**Definition 1:** Let $b$ and $m$ be integers such that $\gcd(b, m) = 1$

$$
k \equiv \frac{1}{b} \pmod m \iff bk \equiv 1 \pmod m \tag{2.69}
$$

This notation makes perfect sense because $k$, which is the multplicative inverse of $b \bmod m$ exists, since $\gcd(b, m) = 1$ and it's trivial to see that $k$ is uniquely determined. Moreover the equivalency between both equations is clear when multyplying or dividing by $b$ (it can be done since $\gcd(b, m) = 1$).

When we see something like $\frac{a}{b} \bmod m$ with $(b, m) = 1$ we can think of the fraction like an integer $k$ which satisfies $bk \equiv a \pmod m$.

## Proof of A23

First of all, we can see that that all the denominators are not multiple of $p$ so, as previously showed, we can treat them as integers, so we are left to prove that for $p > 3$

$$
1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{p-1} \equiv 0 \pmod{p^2} \tag{2.70}
$$

Since $p > 3$ is odd, there are an even number of terms in the summation. An useful idea in this kind of problems is to make pairs of numbers in the summation. A natural way of doing this is to sum up the pair of number of the form $\frac{1}{i}$ and $\frac{1}{p-i}$. Then $\frac{1}{i} + \frac{1}{p-i} = \frac{p-i+i}{(p-i)i} = \frac{p}{(p-i)i}$ **(I)**. Since $p > 2$ our problem is equivalent to prove that

$$
2\left(1 + \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{p-1}\right) \equiv 0 \pmod{p^2} \tag{2.71}
$$

Using **(I)** we have to prove that

$$
\sum_{i=1}^{p-1} \frac{p}{(p-i)i} \equiv 0 \pmod{p^2} \tag{2.72}
$$

Now we get the $p$ factor out; the expression we have to prove is:

$$
\sum_{i=1}^{p-1} \frac{1}{(p-i)i} \equiv 0 \pmod p \tag{2.73}
$$

Now we use that

$$
p - i \equiv -i \pmod p \implies \sum_{i=1}^{p-1} \frac{1}{-i^2} \equiv 0 \pmod p \tag{2.74}
$$

Since $p > 3$ we can clearly multiply this expression by $-1$ (We have added a $-2$ factor to the original equation). Now we have to show that

$$
\sum_{i=1}^{p-1} \frac{1}{i^2} \equiv 0 \pmod p \tag{2.75}
$$

Now we are going to replace $\frac{1}{i}$ by its inverse $\bmod p$. If a number is the same as its inverse then we have

$$
i^2 \equiv 1 \pmod p \tag{2.76}
$$

So $i \equiv 1 \pmod p$ or $i \equiv -1 \pmod p$.

Now if we consider the numbers $\frac{1}{i}$ with $i$ between $2$ and $p - 2$ we have an even amount of numbers, each of whom has an inverse in that interval. As a conclusion the equation (2.75) can be rewritten as:

$$
\sum_{i=1}^{p-1} i^2 \equiv 0 \pmod p \tag{2.77}
$$

Luckily there is a closed form for calculating the sum of the first $n$ squares, which can be easily proved by straightforward induction.

$$
\sum_{i=1}^{p-1} i^2 = \frac{p(p+1)(2p+1)}{6} \equiv 0 \pmod p \tag{2.78}
$$

> **Erratum for (2.78).** The printed formula above has an off-by-one error. The sum through $p-1$ is $\frac{(p-1)p(2p-1)}{6}$, which still vanishes modulo $p$.

(Since $p > 3$, $6$ is relatively prime to $p$.) That finishes the proof of the problem. $\blacksquare$

This theorem, and the technique used to solve them, is very useful in lots of problems, for example, Iberoamerican 2005 problem 3 and APMO 2006 problem 3. The reader might be interested in solving this problems without this ideas and find how difficult they are. However, using fractions $\bmod p$ and the ideas used to solve A23, they will find that they are not so diffilcult problems. In addition problem 4 of IMO 2005 was a lot easier if the contestant was used to fractions $\bmod p$. This examples shows that this idea, despite the fact that it is very simple, allows to us to tackle some tough problems.

Now we will provide a proof for A24, and in the way we will find an easy generalization for A32 (IMO 1979 problem 1).

## Proof of A24

First we state **A32** *[IMO 1979/1]* Let $a$ and $b$ be natural numbers such that

$$
\frac{a}{b} = 1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \cdots - \frac{1}{1318} + \frac{1}{1319} \tag{2.79}
$$

Prove that $a$ is divisible by $1979$.

We will rewrite the statement of A24 as

$$
\sum_{i=1}^{k} \frac{(p-1)!\,p}{(p-i)!\,i!} \equiv 0 \pmod{p^2} \tag{2.80}
$$

We get rid of the $p$ in the summation and we have to prove that

$$
\sum_{i=1}^{k} \frac{(p-1)!}{(p-i)!\,i!} \equiv 0 \pmod p \tag{2.81}
$$

Now we compute

$$
\frac{(p-1)!}{(p-i)!} = (p-i+1)(p-i+2) \cdots (p-1) \tag{2.82}
$$

And

$$
p - i + j \equiv (-1)(i - j) \pmod p \tag{2.83}
$$

Putting (2.82) and (2.83) into (2.81) $\implies$

$$
\sum_{i=1}^{k} \frac{\left((-1)^{i-1}\right)(i-1)!}{i!} \equiv 0 \pmod p \implies \sum_{i=1}^{k} \frac{(-1)^{i-1}}{i} \equiv 0 \pmod p \tag{2.84}
$$

Since $1979$ is a prime, and in this case $k = 1319$, we find that the statement of A32 is equivalent to showing the generalization provided by (2.84). Now we will continue our proof. Since $p > 3$, $p = 6l + 1$ or $p = 6l - 1$.

**Case 1)** $p = 6l + 1 \implies k = 4l$

$$
\sum_{i=1}^{k} \frac{(-1)^{i-1}}{i} = \left(\sum_{i=1}^{4l} \frac{1}{i}\right) - 2\left(\sum_{i=1}^{2l} \frac{1}{2i}\right) = \left(\sum_{i=1}^{4l} \frac{1}{i}\right) - \left(\sum_{i=1}^{2l} \frac{1}{i}\right) = \left(\sum_{i=2l+1}^{4l} \frac{1}{i}\right) \tag{2.85}
$$

Now, as previosuly done in A23, we will make pair of numbers of the form $\frac{1}{2l+t}$ and $\frac{1}{4l+1-t}$ $\implies$

$$
\frac{1}{2l+t} + \frac{1}{4l+1-t} = \frac{2l + t + 4l + 1 - t}{(4l+1-t)(2l+t)} = \frac{6l+1}{(4l+1-t)(2l+t)} = \frac{p}{(4l+1-t)(2l+t)} \tag{2.86}
$$

Since the range of $t$ is the numbers between $1$ and $l$, the denominators are relatively prime to $p$. Moreover, each term of the form $\frac{1}{2l+t}$ has a pair which forms a multiple of $p$ in equation (2.85), so (2.85) can be rewritten as

$$
\sum_{i=2l+1}^{4l} \frac{1}{i} = \left(\frac{1}{2l+1} + \frac{1}{4l}\right) + \left(\frac{1}{2l+2} + \frac{1}{4l-1}\right) + \cdots + \left(\frac{1}{3l} + \frac{1}{3l+1}\right) \tag{2.87}
$$

Every pair of number in the parenthesis have a sum $\equiv 0 \pmod p$ so the whole summation is a multiple of $p$, finishing the proof.

**Case 2)** $p = 6l - 1 \implies k = 4l - 1$

$$
\sum_{i=1}^{k} \frac{(-1)^{i-1}}{i} = \left(\sum_{i=1}^{4l-1} \frac{1}{i}\right) - 2\left(\sum_{i=1}^{2l-1} \frac{1}{2i}\right) = \left(\sum_{i=1}^{4l-1} \frac{1}{i}\right) - \left(\sum_{i=1}^{2l-1} \frac{1}{i}\right) = \left(\sum_{i=2l}^{4l-1} \frac{1}{i}\right) \tag{2.88}
$$

Again we rewrite this as

$$
\sum_{i=2l}^{4l-1} \frac{1}{i} = \left(\frac{1}{2l} + \frac{1}{4l-1}\right) + \left(\frac{1}{2l+1} + \frac{1}{4l-2}\right) + \cdots + \left(\frac{1}{3l-1} + \frac{1}{3l}\right) \tag{2.89}
$$

Each of the pairs between parenthesis is a multiple of $p$ because

$$
\frac{1}{2l-1+t} + \frac{1}{4l-t} = \frac{2l - 1 + t + 4l - t}{(2l-1+t)(4l-t)} = \frac{6l-1}{(2l-1+t)(4l-t)} = \frac{p}{(2l-1+t)(4l-t)} \tag{2.90}
$$

This hold for $t$ between $1$ and $l$, and the denominators are clearly relatively prime to $p$. Since all the terms between parenthesis are a multiple of $p$ the whole summation is a multiple of $p$ and the problem is finished. $\blacksquare$

## References

1. *PEN Problem A23*, <http://www.mathlinks.ro/Forum/viewtopic.php?t=150391>
2. *PEN Problem A24*, <http://www.mathlinks.ro/Forum/viewtopic.php?t=150392>
3. *PEN Problem A32*, <http://www.mathlinks.ro/Forum/viewtopic.php?t=150400>
4. *Problems suggested*, <http://www.mathlinks.ro/Forum/resources.php>
