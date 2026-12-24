---
title: "Linear factors, generalized eigenobjects, and factorization"
date: 2026-05-30
lastmod: 2026-12-22
description: "What does a repeated linear factor tell us about eigenvectors, and how much of a factorization can we recover from a scalar shadow?"
series: "Categorified Linear Algebra"
---

In ordinary linear algebra over an algebraically closed field, the minimal polynomial of an operator $T$ on a nonzero finite-dimensional space factors as $\prod_i(x-\mu_i)^{n_i}$. The exponent $n_i$ is the size of the largest Jordan block for $\mu_i$.

For $T(a,b)=(a+b,b)$, the operator $T-I$ sends $(a,b)$ to $(b,0)$. Apply it again and we get zero. So $T$ has minimal polynomial $(x-1)^2$, although only vectors with $b=0$ are fixed in one step.

## Linear factor data

The equation $(T-\mu I)v=0$ is another way of writing $Tv=\mu v$. In Part II a natural transformation $\lambda\colon\operatorname{id}_{\mathcal A}\Rightarrow S$ provided the maps used to specify canonical eigenobjects. We will call $\lambda$ a *linear factor datum* in view of this analogy.

For a representation $(M,s_M)$ the degree-one condition is $s_M=\lambda_M$. Since these are parallel maps we can also write $s_M-\lambda_M=0$. This subtraction takes place in a vector space of morphisms. It is different from subtracting classes in the Grothendieck group.

## Generalized eigenobjects

A generalized eigenvector of order at most $n$ for $\mu$ satisfies $(T-\mu I)^n v=0$. In our two-coordinate example, one application of $T-I$ takes every vector into the fixed line. A second application kills that line.

We can see the same two steps inside the pair of vector spaces from Part I. With $S(V,W)=(V\oplus W,W)$, the canonical inclusion $\lambda_M$ has quotient
$$S(M)/\lambda_M(M)\cong(W,0).$$
Here the quotient is taken in each coordinate. Applying the same quotient construction to $(W,0)$ gives zero. On dimensions this is exactly the calculation
$$(a,b)\longmapsto(b,0)\longmapsto(0,0).$$

This example suggests a question about generalized eigenobjects. When can a repeated linear factor be described by a filtration whose successive layers have the prescribed eigenstructure?

There is a choice to settle before making a general definition. Taking the quotient above measures what lies outside the image of $\lambda_M$. Comparing $s_M$ with $\lambda_M$ measures whether two maps agree. For example, the canonical pair $(M,\lambda_M)$ already satisfies the degree-one comparison, even when the quotient $(W,0)$ is nonzero. We will leave the general higher-order condition open.

## Factorization data for categorified polynomials

There is a related question for the polynomial expressions of Part IX. Suppose we already have factors with nonnegative integer coefficients. What information does their multiplication retain?

**Definition.** A *factorization datum at* $S$ for a categorified polynomial expression $P(S)=\bigoplus_i V_i\otimes S^i$ is a pair of expressions $Q(S)$ and $R(S)$ together with a specified natural isomorphism
$$P(S) \xrightarrow{\sim} Q(S) \circ R(S).$$

We can require in addition that this isomorphism come from a factorization of the coefficient spaces in each degree. If $Q$ and $R$ have coefficients $U_i$ and $W_j$, respectively, this amounts to choosing isomorphisms
$$V_m\cong\bigoplus_{i+j=m} U_i\otimes W_j.$$

**Proposition.** Such degreewise isomorphisms exist if and only if $|P|(x)=|Q|(x)\,|R|(x)$ as polynomials with nonnegative integer coefficients.

*Proof.* Taking dimensions gives the ordinary Cauchy product. Conversely, equality of coefficients says that the two finite-dimensional spaces in each degree have equal dimension. Choosing bases gives the required isomorphisms. The composition formula of Part IX then supplies a factorization at $S$. $\square$

For example, take $(1+x)^2=1+2x+x^2$ over the integers. With real coefficient spaces, in degree one we have to identify $\mathbb R^2$ with the sum of two copies of $\mathbb R$. Choosing the standard basis in either order already gives two different identifications. The scalar shadow determines the dimension and leaves the identification to us.

An isomorphism after evaluation alone need not preserve the degrees. If $S$ is the identity, the expressions for $4$ and $(1+x)^2$ both give four copies of the input, even though the two polynomials differ.

## The connection to eigenvalues

The two polynomials $(1+x)^2$ and $(x-1)^2$ illustrate why we have kept track of the coefficients. The first can be multiplied directly using sums and tensor products of spaces. For the second, the coefficient $-2$ led us in Part X to compare two sums. In our running example the comparison was
$$S^2(M)\oplus M\cong S(M)\oplus S(M).$$
The repeated factor also appeared in the two successive quotients above. Which features of this example make those two descriptions agree on dimensions?
