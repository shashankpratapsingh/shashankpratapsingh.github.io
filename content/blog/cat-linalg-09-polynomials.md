---
title: "Categorified polynomials and the Cauchy product"
date: 2026-04-13
lastmod: 2026-12-22
description: "Replacing scalar coefficients by vector spaces turns the familiar rule for multiplying polynomials into a formula involving direct sums and tensor products."
series: "Categorified Linear Algebra"
---

Given a linear operator $T : V \to V$, ordinary linear algebra studies expressions of the form
$$p(T) = a_0 \operatorname{id} + a_1 T + \cdots + a_n T^n, \qquad a_i \in \mathbb{k}.$$
These are polynomials in $T$ with scalar coefficients.
What should take the place of a coefficient? In Part I a scalar multiplied each coordinate of a vector. A vector space $U$ played a similar role by tensoring with each entry of a tuple. Let us try that same operation on each term of a polynomial.

The powers $S^i$ are successive applications of our endofunctor, and we can add their outputs by taking direct sums. We assume that $\mathcal A$ admits finite direct sums and tensoring by finite-dimensional vector spaces, with the usual natural identifications $S(U\otimes M)\cong U\otimes S(M)$. These operations work coordinate by coordinate in our example of tuples.

## Categorified polynomial expressions

**Definition.** Choose finite-dimensional vector spaces $V_0,\ldots,V_n$ as coefficients. The corresponding *categorified polynomial expression* evaluated at $S$ is
$$P(S) = \bigoplus_{i=0}^n V_i \otimes S^i,$$
where each $V_i$ is a finite-dimensional $\mathbb{k}$-vector space and $V_i \otimes S^i$ denotes the functor sending $M$ to $V_i \otimes_\mathbb{k} S^i(M)$.

The sum is taken object by object. We keep the coefficient spaces as part of the expression, since evaluating at a particular functor can lose the distinction between powers.

**Example.** Take $\mathbb{k} = \mathbb{R}$, $V_0 = \mathbb{R}^2$, $V_1 = \mathbb{R}$, and $V_i = 0$ for $i \geq 2$.
The categorified polynomial $P(S) = \mathbb{R}^2 \otimes \operatorname{id} \oplus \mathbb{R} \otimes S$ sends $M$ to $M \oplus M \oplus S(M)$.
The scalar shadow (defined below) is the polynomial $2 + x$.

## The scalar shadow

Taking dimensions of the coefficient spaces gives the *scalar shadow*:
$$|P|(x)=\sum_{i=0}^n\dim_\mathbb{k}(V_i)x^i\in\mathbb Z_{\ge0}[x].$$

This is the same passage from spaces to dimensions that took $(V,W)$ to a pair of numbers in Part I. We obtain nonnegative integer coefficients. To allow subtraction, we will need another step.

A family of maps $V_i\to W_i$ induces a natural transformation between the corresponding evaluations. Taking dimensions loses the choice of those maps.

## Multiplication: the categorified Cauchy product

Ordinary polynomial multiplication uses the Cauchy product:
$$\left(\sum_i a_i x^i\right)\left(\sum_j b_j x^j\right) = \sum_n \left(\sum_{i+j=n} a_i b_j\right) x^n.$$

In the categorified version, scalar multiplication $a_i b_j$ becomes tensor product $V_i \otimes W_j$, and scalar addition $\sum_{i+j=n}$ becomes direct sum $\bigoplus_{i+j=n}$.

**Cauchy product.** Given expressions $P$ and $Q$ with coefficients $V_i$ and $W_j$, respectively, their composite is naturally isomorphic to the following sum.
$$P(S) \circ Q(S) \cong \bigoplus_{n \geq 0} \left(\bigoplus_{i+j=n} V_i \otimes_\mathbb{k} W_j\right) \otimes S^n.$$

*Proof.* First distribute the composition over the two finite sums. For each pair of terms we have
$$\begin{aligned}
V_i\otimes S^i(W_j\otimes S^j(M))
&\cong V_i\otimes W_j\otimes S^i(S^j(M))\\
&=V_i\otimes W_j\otimes S^{i+j}(M).
\end{aligned}$$
Grouping the terms with $i+j=n$ proves the formula. $\square$

**Corollary.** Writing $P\circ Q$ for the formal expression with these grouped coefficients, we have $|P\circ Q|(x)=|P|(x)\,|Q|(x)$. This follows by taking dimensions.

## What the Cauchy product means

The coefficient of $x^n$ in the classical product is $\sum_{i+j=n} a_i b_j$, a single number.
The coefficient of $S^n$ in the categorified product is $\bigoplus_{i+j=n} V_i \otimes W_j$, a vector space.

For instance, multiply $2+x$ by $1+x$. The coefficient of $x$ comes from $2\cdot1+1\cdot1$. Using the real spaces from our earlier example, we obtain
$$(\mathbb R^2\otimes\mathbb R)\oplus(\mathbb R\otimes\mathbb R).$$
Its dimension is three. We can still see which summand came from the constant term of the first factor.

In linear algebra we often want to go further and ask whether a polynomial vanishes on a vector. Even the relation $Tv-v=0$ involves a minus sign. How can we express it using direct sums?
