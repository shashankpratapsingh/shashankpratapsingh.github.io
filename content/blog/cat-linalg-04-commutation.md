---
title: "Commuting endofunctors and preservation of eigenspaces"
date: 2025-12-17
lastmod: 2026-12-22
description: "Commuting operators preserve one another’s eigenspaces. What changes when two functors commute up to a chosen isomorphism?"
series: "Categorified Linear Algebra"
---

If two operators on a vector space commute, $ST = TS$, then $T$ maps each eigenspace of $S$ into itself.
Indeed, if $Sv=\mu v$, then $S(Tv)=T(Sv)=T(\mu v)=\mu(Tv)$.

An *isomorphism* is a morphism with an inverse. A natural transformation whose components are all isomorphisms is called a *natural isomorphism*.

Take two endofunctors $S,T$ of $\mathcal A$, writing $ST$ for $S\circ T$. Even when $ST(M)$ and $TS(M)$ are different objects, we may have a way to pass from one to the other. For example, doubling a vector space and then tensoring with $U$ gives $U\otimes(V\oplus V)$. Doing these operations in the opposite order gives $(U\otimes V)\oplus(U\otimes V)$. The familiar distributive isomorphism works for every $V$ and respects linear maps.

## Commutation data

**Definition.** A *commutation datum* for endofunctors $S, T : \mathcal{A} \to \mathcal{A}$ is a natural isomorphism $\alpha : ST \xRightarrow{\sim} TS$.

The datum $\alpha$ assigns to every object $M$ an isomorphism $\alpha_M : S(T(M)) \xrightarrow{\sim} T(S(M))$, naturally in $M$.

## Lifting $T$ to $\operatorname{Rep}(S)$

Given $(M,s_M)$, applying $T$ gives a map from $T(M)$ to $TS(M)$. A representation of $S$ on $T(M)$ needs a map into $ST(M)$. We can use $\alpha_M^{-1}$ to reach that target.

**Definition.** For $(M, s_M) \in \operatorname{Rep}(S)$, define
$$\widetilde{T}(M, s_M) = \left(T(M),\ \alpha_M^{-1} \circ T(s_M)\right).$$

On morphisms we use $T(f)$. The new structure map is the composite
$$T(M) \xrightarrow{T(s_M)} T(S(M)) \xrightarrow{\alpha_M^{-1}} S(T(M)).$$

**Proposition.** The assignment $\widetilde{T}$ is a well-defined endofunctor of $\operatorname{Rep}(S)$.

*Proof.* If $S(f)s_M=s_N f$, we have
$$\begin{aligned}
ST(f)\alpha_M^{-1}T(s_M)
 &=\alpha_N^{-1}TS(f)T(s_M)\\
 &=\alpha_N^{-1}T(S(f)s_M)\\
 &=\alpha_N^{-1}T(s_N)T(f).
\end{aligned}$$
The first equality uses naturality of $\alpha^{-1}$. This verifies the square for $T(f)$. Identities and composition are preserved by $T$. $\square$

## The preservation theorem

Fix $\lambda\colon\operatorname{id}\Rightarrow S$. When does the new structure map on $T(M)$ agree with the one prescribed by $\lambda$?

**Theorem.** The lifted functor $\widetilde{T}$ preserves $\operatorname{Eig}_\lambda(S)$ if and only if
$$\alpha_M^{-1} \circ T(\lambda_M) = \lambda_{T(M)}$$
for every object $M \in \mathcal{A}$.

*Proof.* An object $(M, \lambda_M)$ lies in $\operatorname{Eig}_\lambda(S)$, and its image under $\widetilde{T}$ is $(T(M), \alpha_M^{-1} \circ T(\lambda_M))$.
For this image to lie in $\operatorname{Eig}_\lambda(S)$, its structure map must equal $\lambda_{T(M)}$.
That is precisely the stated equation. $\square$

## Comparing with linear algebra

In linear algebra we have
$$ST = TS \quad \Rightarrow \quad T(E_\mu(S)) \subseteq E_\mu(S).$$

In the categorical calculation, $\alpha$ lets us reverse the order of the functors. We also need to know how it acts on the chosen family $\lambda$.

For instance, take both functors to be the identity on real vector spaces and $\lambda_V=\operatorname{id}_V$. We can choose $\alpha_V$ to be either the identity for every $V$ or minus the identity for every $V$. The first choice preserves $\lambda$ and the second changes its sign. The compatibility equation distinguishes these two lifts.

We will meet the same equation when we consider linear functionals.

## From eigenspaces to invariant flags

An eigenspace is one example of an invariant subspace. If we have several operators, we can ask whether they all preserve the same chain of subspaces. This is the question behind simultaneous triangularization.
