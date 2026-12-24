---
title: "A dictionary of categorified linear algebra"
date: 2026-06-22
selected: true
lastmod: 2026-12-22
description: "A side-by-side account of familiar constructions in linear algebra and their categorical counterparts."
series: "Categorified Linear Algebra"
---

We began with a pair of coordinates $(a,b)$ and replaced it by a pair of vector spaces $(V,W)$. Where we added numbers, we took direct sums. Where we multiplied numbers, we took tensor products. The following dictionary collects the constructions that grew out of those two choices.

## The dictionary

| Linear algebra | Categorified linear algebra |
|---|---|
| Vector $v \in V$ | Object $M \in \mathcal{A}$ |
| Vector space $V$ | $\mathbb{k}$-linear category $\mathcal A$, for example an abelian category of tuples of vector spaces |
| Coordinates $(a_1,\ldots,a_n)$ | Tuple $(V_1,\ldots,V_n)$ |
| Vector addition | Direct sum of objects, when available |
| Scalar multiplication | Tensoring each coordinate with a vector space, recovering multiplication by its dimension on dimensions |
| Linear operator $T : V \to V$ | Endofunctor $S : \mathcal{A} \to \mathcal{A}$ |
| Action $Tv$ | Image $S(M)$ |
| Comparing $Tv$ with a multiple of $v$ | Choosing a structure map $s_M\colon M\to S(M)$ |
| Eigenvalue $\mu\in \mathbb{k}$ | Eigenvalue datum $\lambda\colon\operatorname{id}_{\mathcal A}\Rightarrow S$ |
| Eigenvector condition $Tv=\mu v$ | Canonical eigenobject condition $s_M=\lambda_M$ |
| Eigenspace $E_\mu(T)$ | Category of canonical pairs $\operatorname{Eig}_\lambda(S)\subseteq\operatorname{Rep}(S)$ |
| Krylov sequence $v, Tv, T^2v, \ldots$ | Orbit tower $M \to S(M) \to S^2(M) \to \cdots$ |
| Commuting operators $ST = TS$ | Commutation datum $\alpha : ST \xRightarrow{\sim} TS$ |
| Preservation $T(E_\mu(S)) \subseteq E_\mu(S)$ | $\widetilde{T}$ preserves $\operatorname{Eig}_\lambda(S)$ |
| Compatibility condition | $\alpha_M^{-1} \circ T(\lambda_M) = \lambda_{T(M)}$ |
| Invariant flag | Filtration $\mathcal{A}_0 \subseteq \cdots \subseteq \mathcal{A}_n = \mathcal{A}$ |
| Triangularization | Preserved filtration with specified eigendata on the successive quotients |
| Diagonalization | Decomposition $\mathcal{A} \simeq \bigoplus_\beta \mathcal{A}_\beta$ into stable eigenblocks |
| Linear functional $V \to \mathbb{k}$ | $\mathbb{k}$-linear functor $F : \mathcal{A} \to \operatorname{Vect}_\mathbb{k}$ |
| Dual space $V^*$ | $\mathcal{A}^* = \operatorname{Fun}_\mathbb{k}(\mathcal{A}, \operatorname{Vect}_\mathbb{k})$ |
| Transpose $L^* : W^* \to V^*$ | Precomposition: $L^*(F) = F \circ L$ |
| Double dual $V^{**}$ | $\mathcal{A}^{**} = \operatorname{Fun}_\mathbb{k}(\mathcal{A}^*, \operatorname{Vect}_\mathbb{k})$ |
| Reflexivity $V \cong V^{**}$ | Equivalence $J_{\mathcal{A}} : \mathcal{A} \xrightarrow{\sim} \mathcal{A}^{**}$ (a condition, not automatic) |
| Eigenvector of $T^*$ | Canonical $\lambda^*$-eigenfunctional $(F, F(\lambda))$ |
| Nonnegative integer coefficient | Coefficient vector space of that dimension |
| Polynomial in $T$ | $P(S) = \bigoplus_i V_i \otimes S^i$ |
| Polynomial multiplication (Cauchy) | $P(S) \circ Q(S) \cong \bigoplus_n \left(\bigoplus_{i+j=n} V_i \otimes W_j\right) \otimes S^n$ |
| Polynomial relation $p(T)=0$ | Natural isomorphism $P_+(S)\cong P_-(S)$ for the two sides of the relation |
| Annihilator of a vector | Annihilator of $[M]$ in $\mathbb Z[x]$ for an exact $S$ |
| Linear factor $x-\mu$ | Linear factor datum $\lambda\colon\operatorname{id}\Rightarrow S$ |
| Repeated factor $(x-1)^2$ | Two successive quotients in the example of Part XI |
| Polynomial factorization $p=qr$ | Degreewise factorization of coefficient spaces, giving $P(S)\cong Q(S)\circ R(S)$ |

## What the categorified version adds

A few entries in the dictionary deserve a second look.

**Structure and condition.** In linear algebra, $Tv=\mu v$ is a condition on $v$. In $\operatorname{Rep}(S)$ a map $s_M\colon M\to S(M)$ is data attached to $M$. Fixing $\lambda$ then imposes the condition $s_M=\lambda_M$. Every object has one such canonical lift. This explains why the category of these lifts is isomorphic to $\mathcal A$.

In our example, requiring the inclusion $(V,W)\to(V\oplus W,W)$ to be invertible picks out the pairs $(V,0)$ up to isomorphism. Their dimension pairs are the nonnegative integer points on the fixed line of the matrix from Part I.

**Equality and isomorphism.** When $ST=TS$ for two linear operators, we can exchange their order in a calculation. For functors we chose an isomorphism $\alpha\colon ST\Rightarrow TS$. The choice appears in the formula for the lifted structure map $\alpha_M^{-1}T(s_M)$, so we have to keep track of which comparison we use.

**Scalar shadows and coefficient spaces.** A dimension tells us how many basis vectors we need. It leaves the choice of basis open. Similarly, equality of dimension polynomials in a factorization ensures that we can identify the corresponding coefficient spaces degree by degree. Specifying those identifications is part of the construction.

## Returning to the original question

We began with a question.

> What remains of elementary linear algebra if a vector space is replaced by a $\mathbb{k}$-linear category and a linear operator is replaced by an endofunctor?

For the operator $(a,b)\mapsto(a+b,b)$, we were able to follow the calculation from its matrix to its iterates, its transpose and the relation $T^2+I=2T$. Starting with the functor $(V,W)\mapsto(V\oplus W,W)$, the same calculations told us how to put spaces together and how to map between them.

Consider just the upper-right $1$ in the original matrix. It explains why the second coordinate contributes to the first, why precomposition adds the first coefficient to the second, and why two copies of $W$ appear in the first coordinate of $S^2(V,W)$. In the orbit tower we could even distinguish the two copies by asking where a particular vector was sent. Taking dimensions leaves us with the number $2$.

The number tells us how many copies there are. The maps tell us which copy a vector entered.
