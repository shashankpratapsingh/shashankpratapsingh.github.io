---
title: "Categorified functionals and transpose"
date: 2026-02-02
lastmod: 2026-12-22
description: "Linear functionals turn vectors into scalars. A functor to vector spaces plays the corresponding role for objects."
series: "Categorified Linear Algebra"
---

A row vector $(a,b)$ turns a pair of coordinates $(x,y)$ into a single scalar $ax+by$. What would a row of vector spaces do to a pair $(V,W)$?

Replacing multiplication by tensor product and addition by direct sum gives
$$F_{A,B}(V,W)=(A\otimes V)\oplus(B\otimes W).$$
The output is one vector space. On a pair of maps $(f,g)$ we use the direct sum of $\operatorname{id}_A\otimes f$ and $\operatorname{id}_B\otimes g$. For example, choosing $(A,B)=(\mathbb{k},0)$ gives the first coordinate projection up to natural isomorphism.

## Categorified functionals

A linear functional on a vector space $V$ is a linear map $V \to \mathbb{k}$.
Replacing $V$ by a $\mathbb{k}$-linear category $\mathcal{A}$ and $\mathbb{k}$ by the category of $\mathbb{k}$-vector spaces, the direct analogue is a $\mathbb{k}$-linear functor
$$F : \mathcal{A} \to \operatorname{Vect}_\mathbb{k}.$$

**Definition.** The *categorified dual* of $\mathcal{A}$ is
$$\mathcal{A}^* = \operatorname{Fun}_\mathbb{k}(\mathcal{A}, \operatorname{Vect}_\mathbb{k}),$$
the category of $\mathbb{k}$-linear functors from $\mathcal A$ to $\operatorname{Vect}_\mathbb{k}$, with natural transformations as morphisms. Here $\operatorname{Vect}_\mathbb{k}$ allows vector spaces of arbitrary dimension. We can take the starting category to be small and use a larger universe when forming functor categories.

The objects of $\mathcal{A}^*$ are the categorified functionals.

**Example.** For any object $M \in \mathcal{A}$, the representable functor $\operatorname{Hom}_{\mathcal{A}}(M, -)$ is a $\mathbb{k}$-linear functor $\mathcal{A} \to \operatorname{Vect}_\mathbb{k}$.
A morphism $f\colon X\to Y$ acts on this functional by sending $u\colon M\to X$ to $fu$. In particular, taking $X=M$ and $u=\operatorname{id}_M$ recovers $f$. We will use this way of testing equality of maps in Part VIII.

## Transpose as precomposition

For a linear map $L : V \to W$, the transpose $L^* : W^* \to V^*$ is defined by precomposition: given a functional $F : W \to \mathbb{k}$, the functional $L^*(F) = F \circ L$ is a functional on $V$.
For example, precomposing the functional $(x,y)\mapsto ax+by$ with $(x,y)\mapsto(x+y,y)$ gives $ax+(a+b)y$. Thus the transpose sends the coefficients $(a,b)$ to $(a,a+b)$.

**Definition.** For a $\mathbb{k}$-linear functor $L : \mathcal{A} \to \mathcal{B}$, the *transpose* is
$$L^* : \mathcal{B}^* \to \mathcal{A}^*,$$
defined by $L^*(F) = F \circ L$ for each $F \in \mathcal{B}^*$.
On a natural transformation $\eta\colon F\Rightarrow G$, the component of $L^*(\eta)$ at $M$ is $\eta_{L(M)}$.

**Theorem.** For composable $\mathbb{k}$-linear functors $\mathcal{A} \xrightarrow{L} \mathcal{B} \xrightarrow{K} \mathcal{C}$,
$$(KL)^* = L^* K^*.$$

*Proof.* For $F\in\mathcal C^*$, we have $(KL)^*(F)=F\circ(KL)=(F\circ K)\circ L=L^*(K^*(F))$. Both sides send a transformation $\eta$ to the family with components $\eta_{K(L(M))}$. $\square$

In particular, for endofunctors $S, T : \mathcal{A} \to \mathcal{A}$,
$$(ST)^* = T^* S^*.$$

Returning to the row of vector spaces, precomposition with $S(V,W)=(V\oplus W,W)$ gives
$$\begin{aligned}
F_{A,B}(S(V,W))&\cong(A\otimes V)\oplus(A\otimes W)\oplus(B\otimes W)\\
&\cong F_{A,A\oplus B}(V,W).
\end{aligned}$$
The same addition that appeared in the second coefficient of the transposed row now appears as a direct sum.

## The double dual

For a finite-dimensional vector space $V$, the canonical map $V \to V^{**}$ sending $v$ to the evaluation functional $F \mapsto F(v)$ is an isomorphism.

**Definition.** The *double dual* of $\mathcal{A}$ is
$$\mathcal{A}^{**} = \operatorname{Fun}_\mathbb{k}(\mathcal{A}^*, \operatorname{Vect}_\mathbb{k}).$$

There is a canonical $\mathbb{k}$-linear functor
$$J_{\mathcal{A}} : \mathcal{A} \to \mathcal{A}^{**}$$
defined by $J_{\mathcal{A}}(M)(F) = F(M)$ for $M \in \mathcal{A}$ and $F \in \mathcal{A}^*$.
On morphisms, $J_{\mathcal{A}}(f)_F = F(f)$ for $f : M \to N$.

**Proposition.** The assignment $J_{\mathcal{A}}$ is a $\mathbb{k}$-linear functor.

*Proof.* For a natural transformation $\eta : F \Rightarrow G$ in $\mathcal{A}^*$ and a morphism $f : M \to N$ in $\mathcal{A}$, naturality of $\eta$ gives $\eta_N \circ F(f) = G(f) \circ \eta_M$.
This gives naturality of $J_{\mathcal A}(f)$ in $F$. Since every $F$ is a linear functor, the components $F(f)$ preserve identities, composition and linear combinations as $f$ varies. $\square$

**Definition.** A $\mathbb{k}$-linear category $\mathcal{A}$ is *reflexive* if $J_{\mathcal{A}} : \mathcal{A} \to \mathcal{A}^{**}$ is an equivalence of categories.

Whether evaluation is an equivalence depends in part on which functors we allow in the dual.

## Functionals and eigenstructure

Fix a natural transformation $\lambda\colon\operatorname{id}_{\mathcal A}\Rightarrow S$.
Applying a functional $F : \mathcal{A} \to \operatorname{Vect}_\mathbb{k}$ to the component $\lambda_M$ gives a linear map $F(\lambda_M) : F(M) \to F(S(M))$.
As $M$ varies, do these maps give a natural transformation from $F$ to $F\circ S$?
