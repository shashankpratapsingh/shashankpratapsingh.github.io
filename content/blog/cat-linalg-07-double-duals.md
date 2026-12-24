---
title: "Double duals and eigenfunctionals"
date: 2026-02-25
lastmod: 2026-12-22
description: "Evaluation at an object gives a functional on the dual category. We examine when evaluation recovers the original category and how eigenvalues act on functionals."
series: "Categorified Linear Algebra"
---

The previous post defined the canonical functor $J_{\mathcal{A}} : \mathcal{A} \to \mathcal{A}^{**}$ by $J_{\mathcal{A}}(M)(F) = F(M)$.
For a finite-dimensional vector space $V$, the analogous map $V \to V^{**}$ is an isomorphism.
For categories, we need to pay attention to the size of the spaces we allow as values of our functionals.

## Reflexivity as a condition

**Definition.** A $\mathbb{k}$-linear category $\mathcal{A}$ is *reflexive* if $J_{\mathcal{A}} : \mathcal{A} \to \mathcal{A}^{**}$ is an equivalence of categories.

Recall the row of vector spaces in Part VI. If we put no restriction on the size of its entries, even a row with a single entry can contain an infinite-dimensional space. Here is what that means for evaluation.

Take $\mathcal A=\mathcal V$, the category of finite-dimensional vector spaces. With the dual of Part VI, the rule
$$F\longmapsto\bigoplus_{n\ge1}F(\mathbb{k})$$
is a linear functional on $\mathcal V^*$. On a natural transformation $\eta$ it takes a countable direct sum of copies of $\eta_\mathbb{k}$. Could this rule be evaluation at a finite-dimensional space $V$?

Try it on the inclusion $F\colon\mathcal V\to\operatorname{Vect}_\mathbb{k}$. Evaluation at $V$ gives $V$, whereas our rule gives an infinite-dimensional space. Thus evaluation misses at least one object up to isomorphism.

If we require finite-dimensional values at both stages, we do recover $\mathcal V$. Indeed, a linear functor $F\colon\mathcal V\to\mathcal V$ is determined up to natural isomorphism by $F(\mathbb{k})$. For $v\in V$ write $i_v(a)=av$. The natural map
$$V\otimes F(\mathbb{k})\longrightarrow F(V),\qquad v\otimes u\longmapsto F(i_v)(u)$$
is an isomorphism on $\mathbb{k}$ and therefore on every finite direct sum of copies of $\mathbb{k}$. It also respects transformations between functors. So a functional is described by a single space $U=F(\mathbb{k})$, and evaluation at $V$ becomes $U\mapsto V\otimes U$. Applying the same argument again identifies this functional with $V$.

## Eigenfunctionals

Return to the dual of Part VI. For a linear operator $T$ on $V$, a functional $f$ is an eigenvector of $T^*$ when $f\ne0$ and $f(Tv)=\mu f(v)$ for all $v$. In particular, we are comparing $f$ and $f\circ T$. In the categorical setting the corresponding comparison is a map from $F$ to $F\circ S$.

**Definition.** The *functional-side representation category* $\operatorname{Rep}(S^*)$ has as objects pairs $(F, \sigma_F)$ where $F : \mathcal{A} \to \operatorname{Vect}_\mathbb{k}$ is a $\mathbb{k}$-linear functor and $\sigma_F : F \Rightarrow F \circ S$ is a natural transformation.

A morphism $\eta : (F, \sigma_F) \to (G, \sigma_G)$ in $\operatorname{Rep}(S^*)$ is a natural transformation $\eta : F \Rightarrow G$ satisfying $\sigma_G \circ \eta = ({\eta \circ S}) \circ \sigma_F$, where $\eta \circ S$ denotes the whiskering.

Given the natural transformation $\lambda : \operatorname{id} \Rightarrow S$ and any functional $F \in \mathcal{A}^*$, define
$$F(\lambda) : F \Rightarrow F \circ S$$
by $(F(\lambda))_M = F(\lambda_M) : F(M) \to F(S(M))$.

**Proposition.** The natural transformation $F(\lambda)$ is well-defined: it is natural in $M$.

*Proof.* For a morphism $f : M \to N$, functoriality of $F$ gives $F(S(f)) \circ F(\lambda_M) = F(S(f) \circ \lambda_M)$.
Naturality of $\lambda$ gives $S(f) \circ \lambda_M = \lambda_N \circ f$, so $F(S(f)) \circ F(\lambda_M) = F(\lambda_N \circ f) = F(\lambda_N) \circ F(f)$.
This is the naturality condition for $F(\lambda)$. $\square$

**Definition.** The *canonical $\lambda$-eigenfunctional* associated to $F$ is the pair $(F, F(\lambda))$.

The category $\operatorname{Eig}_{\lambda^*}(S^*)$ consists of all canonical $\lambda$-eigenfunctionals, with morphisms those natural transformations $\eta : F \Rightarrow G$ satisfying the functorial compatibility with $F(\lambda)$ and $G(\lambda)$.

## Naturality in the functional

**Theorem.** The assignment $F \mapsto F(\lambda)$ defines a natural transformation
$$\lambda^* : \operatorname{id}_{\mathcal{A}^*} \Rightarrow S^*.$$

*Proof.* The component of $\lambda^*$ at $F$ is $F(\lambda) : F \Rightarrow F \circ S = S^*(F)$.
Naturality of $\lambda^*$ requires: for a natural transformation $\eta : F \Rightarrow G$, the square
$$(\eta \circ S) \circ F(\lambda) = G(\lambda) \circ \eta$$
commutes.
At an object $M$, this is $\eta_{S(M)} \circ F(\lambda_M) = G(\lambda_M) \circ \eta_M$, which holds by naturality of $\eta$ applied to the morphism $\lambda_M : M \to S(M)$. $\square$

## Evaluating the eigenvalue

There is a useful distinction between the two naturality checks. In the first we fixed $F$ and varied $M$. In the second we fixed $M$ and varied $F$.

For example, take the projection $F(V,W)=V$ and the transformation from Part II. The component of $F(\lambda)$ is the inclusion $V\to V\oplus W$. With the second projection it is the identity of $W$. Both come from applying the chosen functional to the same pair of maps.
