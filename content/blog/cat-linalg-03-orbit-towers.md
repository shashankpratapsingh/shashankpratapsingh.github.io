---
title: "Orbit towers and iterated eigenmaps"
date: 2025-11-24
lastmod: 2026-12-22
description: "How does the sequence of iterates of a vector change when we replace a linear operator by an endofunctor?"
series: "Categorified Linear Algebra"
---

Given a linear operator $T : V \to V$ and a vector $v \in V$, one forms the Krylov sequence
$$v,\quad Tv,\quad T^2v,\quad T^3v,\quad \ldots$$
All of these live in $V$.
For a finite-dimensional space, linear relations among these vectors lead to cyclic subspaces and minimal polynomials.

For the operator $T(a,b)=(a+b,b)$, the successive vectors are
$$(a,b),\quad(a+b,b),\quad(a+2b,b),\ldots.$$
Starting instead with $(V,W)$ and $S(V,W)=(V\oplus W,W)$ gives
$$(V,W),\quad(V\oplus W,W),\quad(V\oplus W\oplus W,W),\ldots.$$
The dimensions follow the same pattern. How are the successive pairs related by maps?

## The orbit tower of a representation

Let $(M, s_M) \in \operatorname{Rep}(S)$.
The structure map $s_M : M \to S(M)$ can be promoted to a map $S(s_M) : S(M) \to S^2(M)$ by applying $S$.
Applying $S$ again gives $S^2(s_M) : S^2(M) \to S^3(M)$, and so on.
The resulting arrows form a sequence

$$M \xrightarrow{s_M} S(M) \xrightarrow{S(s_M)} S^2(M) \xrightarrow{S^2(s_M)} S^3(M) \to \cdots$$

**Definition.** The *orbit tower* of $(M, s_M)$ is this sequence together with its transition maps.

The composite map from $M$ to $S^n(M)$ is
$$s_M^{(n)} = S^{n-1}(s_M) \circ S^{n-2}(s_M) \circ \cdots \circ S(s_M) \circ s_M,$$
with $s_M^{(0)} = \operatorname{id}_M$ by convention.

**Lemma.** For all $m, n \geq 0$,
$$s_M^{(m+n)} = S^m(s_M^{(n)}) \circ s_M^{(m)}.$$

*Proof.* By induction on $n$.
The base case $n = 0$ gives $s_M^{(m)} = S^m(\operatorname{id}_M) \circ s_M^{(m)} = s_M^{(m)}$, which holds.
For the inductive step, assume the formula holds for $n$.
Then
$$\begin{aligned}
s_M^{(m+n+1)}&=S^{m+n}(s_M)\circ s_M^{(m+n)}\\
&=S^m(S^n(s_M))\circ S^m(s_M^{(n)})\circ s_M^{(m)}\\
&=S^m(s_M^{(n+1)})\circ s_M^{(m)}.
\end{aligned}$$
Here we used the induction hypothesis and functoriality of $S^m$. $\square$

## The difference from a Krylov sequence

In linear algebra, the Krylov sequence $v, Tv, T^2 v, \ldots$ is a sequence of *elements* of $V$.
We can take linear combinations of these vectors. For example, the sequence of pairs of scalars above satisfies $T^2v-2Tv+v=0$.

In a category we can form direct sums when they exist. But the maps $M\to S^i(M)$ have different targets in general, so we cannot simply take a linear combination of them. The orbit tower keeps track of the transition maps. Even on the same list of objects, taking zero maps instead of inclusions would give quite a different diagram.

## Orbit towers for canonical eigenobjects

Fix $\lambda\colon\operatorname{id}\Rightarrow S$ and start with $s_M=\lambda_M$. There are two ways to continue after the first step. The orbit tower uses $S(\lambda_M)$. Taking the component of $\lambda$ at the next object gives $\lambda_{S(M)}$.

In the example of pairs, consider just the first coordinate of $S(M)$. On $V\oplus W$ the two maps into $V\oplus W\oplus W$ have the following effect, in the order just given.
$$\begin{aligned}
(v,w)&\longmapsto(v,0,w),\\
(v,w)&\longmapsto(v,w,0).
\end{aligned}$$
They differ when $w\ne0$, yet they agree on every $(v,0)$ coming from the first step. This is exactly what naturality at $\lambda_M$ gives us.
$$S(\lambda_M)\circ\lambda_M=\lambda_{S(M)}\circ\lambda_M.$$

The same agreement holds for longer composites. Write $a_n=s_M^{(n)}$. By the lemma, splitting off the first arrow gives $a_{n+1}=S(a_n)\circ\lambda_M$. Naturality at $a_n$ gives
$$a_{n+1}=\lambda_{S^n(M)}\circ a_n.$$
So the composites from $M$ can also be computed along
$$M \xrightarrow{\lambda_M} S(M) \xrightarrow{\lambda_{S(M)}} S^2(M) \xrightarrow{\lambda_{S^2(M)}} S^3(M) \to \cdots$$

If $S(\lambda_X)=\lambda_{S(X)}$ for every $X$, even the individual arrows agree with those of the orbit tower. Compare this with an eigenvector $v$ of $T$, whose iterates are
$$v,\quad \mu v,\quad \mu^2 v,\quad \mu^3 v,\quad \ldots$$
In both cases we can start at the initial term and take successive steps using a single rule. What happens to that rule if we apply another operator commuting with the first?
