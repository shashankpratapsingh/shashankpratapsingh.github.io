---
title: "Eigenvalues as natural transformations"
date: 2025-11-01
lastmod: 2026-12-22
description: "A scalar acts on every vector space. Asking how a family of structure maps can respect every morphism leads to natural transformations."
series: "Categorified Linear Algebra"
---

The previous post introduced $\operatorname{Rep}(S)$: the category of objects equipped with a chosen structure map $s_M : M \to S(M)$.
A map $M\to S(M)$ can be chosen separately for each object. In the eigenvalue equation $Tv=\mu v$, on the other hand, once we know $\mu$, we know how to form $\mu v$ for every $v$. What would a single rule for choosing the structure maps look like?

## Scalar multiplication and linear maps

In ordinary linear algebra, once $\mu$ is fixed, the map $v \mapsto \mu v$ is defined for every $v \in V$ at once.
If $f\colon V\to W$ is linear, then $f(\mu v)=\mu f(v)$. We can multiply by $\mu$ before applying $f$ or afterwards.

For the pairs in Part I, write $M=(V,W)$. Take $\lambda_M$ to be the pair consisting of the inclusion $V\to V\oplus W$ and the identity on $W$. Writing the two coordinate maps together, we have $(v,w)\mapsto((v,0),w)$. For a map $(f,g)\colon M\to N$, either route sends $(v,w)$ to $((f(v),0),g(w))$. We can express this agreement without using coordinates.

## The definition of a categorified eigenvalue

In general, a *natural transformation* from a functor $F$ to a functor $G$ gives a map $F(M)\to G(M)$ for each object $M$. These maps must fit together so that the square determined by every morphism commutes. Here $F$ will be the identity functor, which leaves objects and maps unchanged, and $G$ will be $S$.

**Definition.** In this series we take a *categorified eigenvalue* for $S$ to be a natural transformation
$$\lambda : \operatorname{id}_{\mathcal{A}} \Rightarrow S.$$

For every object $M \in \mathcal{A}$, the component $\lambda_M : M \to S(M)$ is a specific morphism.
Naturality requires that for every morphism $f : M \to N$ in $\mathcal{A}$,
$$S(f) \circ \lambda_M = \lambda_N \circ f.$$

This is the same square we used to define a morphism in $\operatorname{Rep}(S)$. The difference is that we now require it to commute for every morphism in $\mathcal A$.

**Example.** Take $\mathcal{A} = \operatorname{Vect}_\mathbb{k}$ and $S = \operatorname{id}$.
A natural transformation $\lambda : \operatorname{id} \Rightarrow \operatorname{id}$ assigns to each vector space $V$ a linear map $\lambda_V : V \to V$, naturally in $V$.
Write $\mu=\lambda_\mathbb{k}(1)$. Given $v\in V$, let $i_v\colon \mathbb{k}\to V$ send $a$ to $av$. Naturality gives
$$\lambda_V(v)=\lambda_V(i_v(1))=i_v(\lambda_\mathbb{k}(1))=\mu v.$$
Conversely, multiplication by any fixed scalar gives such a family. In this example we recover exactly the scalars in $\mathbb{k}$.

## The canonical eigenobject category

Every object $M \in \mathcal{A}$ together with the component $\lambda_M$ gives a representation $(M, \lambda_M) \in \operatorname{Rep}(S)$.

**Definition.** The *canonical $\lambda$-eigenobject category* is
$$\operatorname{Eig}_\lambda(S) = \{(M, \lambda_M) : M \in \mathcal{A}\} \subseteq \operatorname{Rep}(S).$$

A morphism $(M, \lambda_M) \to (N, \lambda_N)$ in $\operatorname{Eig}_\lambda(S)$ is any morphism $f : M \to N$ in $\mathcal{A}$.
The compatibility condition $S(f) \circ \lambda_M = \lambda_N \circ f$ is automatically satisfied by naturality of $\lambda$.

**Theorem.** The forgetful functor $U : \operatorname{Eig}_\lambda(S) \to \mathcal{A}$, sending $(M, \lambda_M) \mapsto M$, is an isomorphism of categories.

*Proof.* The inverse sends $M$ to $(M,\lambda_M)$ and acts as the identity on morphisms. Naturality ensures that every morphism has this lift. Forgetting and restoring the prescribed map gives back the original pair, and both composites fix every morphism. $\square$

## Comparison with classical eigenspaces

For a fixed $\mu$, the equation $Tv=\mu v$ selects a subspace $E_\mu(T)$ of $V$. For example, $T(a,b)=(a+b,b)$ fixes precisely the vectors $(a,0)$.

Our construction makes a different choice about what to fix. In $\operatorname{Rep}(S)$ an object includes both $M$ and a map $s_M$. Fixing $\lambda$ picks out one such pair over each $M$, namely $(M,\lambda_M)$. This explains why forgetting the structure map recovers all of $\mathcal A$.

We can see the distinction in the same example. Every pair $(V,W)$ has the map $\lambda_M$ above. If we ask in addition when this particular map is an isomorphism, the answer is precisely when $W=0$. Taking dimensions then gives pairs of the form $(a,0)$. Invertibility is an extra condition here. The definition of a canonical eigenobject only specifies which map we choose.

## Iterating the structure map

The natural transformation $\lambda$ acts on $M$ once to give $\lambda_M : M \to S(M)$.
It can also be applied again, to $S(M)$, giving $\lambda_{S(M)} : S(M) \to S^2(M)$.
Composing, one gets a map $M \to S^2(M)$.
We will compare this composite with the one obtained by applying $S$ to the first arrow.
