---
title: "The same compatibility equation on both sides"
date: 2026-03-21
lastmod: 2026-12-22
description: "The condition for preserving eigenobjects appears again on the dual category. We compare the equations by following a functional through the two composites."
series: "Categorified Linear Algebra"
---

Post IV established that the lifted functor $\widetilde{T}$ preserves canonical $\lambda$-eigenobjects if and only if
$$\alpha_M^{-1} \circ T(\lambda_M) = \lambda_{T(M)}$$
for every object $M$.
Does the transpose preserve the corresponding eigenfunctionals? Recall that precomposition reverses the order of a product, just as transposing a product of matrices does. We will need to keep track of that reversal.

## The transposed commutation datum

Given $\alpha\colon ST\xRightarrow{\sim}TS$, we have $T^*S^*(F)=FST$ and $S^*T^*(F)=FTS$.

**Definition.** For functionals $F \in \mathcal{A}^*$, the component of $\alpha^*$ at $F$ is the natural transformation
$$\alpha^*_F = F(\alpha) : F \circ S \circ T \Rightarrow F \circ T \circ S.$$
Thus $\alpha^*$ goes from $T^*S^*$ to $S^*T^*$. At an object $M$ the map is $F(\alpha_M)\colon FST(M)\to FTS(M)$.

To lift $T^*$ as in Part IV, the commutation datum in that part's convention is $(\alpha^*)^{-1}$. The structure map of the lift uses the inverse of that datum, hence $\alpha^*$ itself.

## The functional-side preservation theorem

**Theorem.** The lifted functor $\widetilde{T^*}$ on $\operatorname{Rep}(S^*)$ preserves canonical $\lambda^*$-eigenfunctionals if and only if
$$T(\lambda_M) = \alpha_M \circ \lambda_{T(M)}$$
for every object $M \in \mathcal{A}$.

*Proof.* A canonical $\lambda^*$-eigenfunctional is a pair $(F, F(\lambda))$.
The transpose sends $F$ to $FT$. We can put a structure map on $FT$ in two ways. Lifting the given one gives the composite
$$FT(M)\xrightarrow{F(\lambda_{T(M)})} FST(M)
\xrightarrow{F(\alpha_M)}FTS(M).$$
The canonical map for $FT$ is $(FT)(\lambda_M)=F(T(\lambda_M))$. Thus preservation asks that
$$F(\alpha_M\circ\lambda_{T(M)})=F(T(\lambda_M))$$
for all $F$ and $M$. The equation in the theorem immediately implies this equality.

Conversely, the two maps inside $F$ both start at $T(M)$. As in Part VI, take the functional $\operatorname{Hom}_{\mathcal A}(T(M),-)$ and evaluate the resulting equality at $\operatorname{id}_{T(M)}$. We obtain $\alpha_M\circ\lambda_{T(M)}=T(\lambda_M)$. $\square$

## Reading the two equations together

Object side:
$$\alpha_M^{-1} \circ T(\lambda_M) = \lambda_{T(M)}.$$

Functional side:
$$T(\lambda_M) = \alpha_M \circ \lambda_{T(M)}.$$

Composing the first equation on the left with $\alpha_M$ gives the second. Thus we can test preservation on objects or on functionals.

There is a familiar reason why a test by functionals can work. Two vectors in $\mathbb{k}^n$ are equal if every coordinate functional gives the same answer on them. Here the representable functionals provide a way to distinguish two maps, and the identity map tells us where to evaluate.
