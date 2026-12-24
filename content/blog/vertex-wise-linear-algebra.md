---
title: "Vertex-wise linear algebra"
date: 2025-09-15
lastmod: 2026-12-22
description: "An introduction to quiver representations through two familiar classification problems in linear algebra."
---

Two familiar problems in linear algebra begin with a matrix. In one we look for its Jordan normal form. In the other we use row and column operations to reduce it to a matrix with an identity block and zeros elsewhere. Why are we allowed to use different operations in these two problems?

The distinction comes down to how many bases we get to choose. We can keep track of these choices by drawing a vertex for each space and an arrow for each linear map.

## The single-object universe

Consider a finite-dimensional vector space $V$ and a linear operator $T\colon V\to V$. Choosing a basis gives a matrix $A$. A change of basis replaces it by $P^{-1}AP$. The same matrix $P$ appears on both sides because we use the same basis for the input and the output.

Over an algebraically closed field we can choose a basis that puts $A$ in Jordan normal form. Up to the order of its blocks, this form classifies operators up to similarity.

In the language of quivers, this is a graph with one vertex and one loop.

The vertex carries $V$ and the loop carries $T$. Changing the basis at the vertex affects both ends of the loop.

## The two-object universe

Suppose instead that we have a linear map $f\colon V\to W$ between two finite-dimensional spaces.

Visually, this is a graph with two nodes connected by a single arrow.

We assign $V$ to the first vertex, $W$ to the second and $f$ to the arrow. Now we can choose bases independently at the two vertices. The matrix $A$ changes to $Q^{-1}AP$.

If $f$ has rank $r$, choose a basis of its image and lift those $r$ vectors to $V$. Adjoin a basis of $\ker f$ to the lifts and extend the image basis to a basis of $W$. The resulting matrix has an identity block of size $r$ and zeros elsewhere. With the dimensions fixed, the rank determines the answer.

## Connecting the vertices

One vertex with a loop led us to Jordan normal form. Two vertices with an arrow led us to rank. What happens when several arrows meet at a vertex?

A choice of basis at that vertex affects every arrow incident to it. For a chain $V_1\to V_2\to V_3$, for instance, we have to use the same basis of $V_2$ for the target of the first map and the source of the second. This is the sense in which we are doing linear algebra vertex by vertex.

## Quivers

A *quiver* $Q$ is a directed graph. It consists of the following data.
- A set of vertices $Q_0$
- A set of arrows $Q_1$
- Two maps: $s, t: Q_1 \to Q_0$ (source and target) which assign to every arrow $\alpha \in Q_1$ its **source** node $s(\alpha)$ and its **target** node $t(\alpha)$.

## Representations

A *representation* of $Q$ over a field $\mathbb{k}$ assigns the following.
- A vector space $V_i$ to each vertex $i \in Q_0$
- A linear map $f_\alpha: V_{s(\alpha)} \to V_{t(\alpha)}$ to each arrow $\alpha \in Q_1$

### The dimension vector

Suppose $Q$ has vertices $1,\ldots,n$ and the spaces are finite-dimensional. The *dimension vector* of a representation is the tuple
$$\mathbf{d} = (\dim V_1, \dim V_2, \ldots, \dim V_n)$$

Direct sums of representations are taken vertex by vertex, using the direct sum of the two maps on each arrow. The dimension vectors then add coordinate by coordinate.

## Morphisms of representations

Given two representations $V$ and $W$ of the same quiver $Q$, a *morphism* $\phi\colon V\to W$ is a collection of linear maps
$$\phi_i: V_i \to W_i$$

such that for every arrow $\alpha: i \to j$, the following diagram commutes:

$$\begin{array}{ccc} V_i & \xrightarrow{f_\alpha} & V_j \\ \downarrow\!\phi_i & & \downarrow\!\phi_j \\ W_i & \xrightarrow{g_\alpha} & W_j \end{array}$$

In other words, $\phi_j f_\alpha=g_\alpha\phi_i$. If all the $\phi_i$ are invertible, this says exactly that the two representations differ by changes of coordinates at the vertices.

## The atoms of linear algebra

A nonzero representation is *indecomposable* if it cannot be written as a direct sum of two nonzero representations. Every finite-dimensional representation of a finite quiver splits into indecomposables. Indeed, each time we split a summand into two nonzero pieces, both have smaller total dimension.

For a single arrow, our choice of bases above gives the decomposition explicitly. Each of the $r$ ones in the identity block contributes a copy of $\mathbb{k}\xrightarrow{1}\mathbb{k}$. The remaining basis vectors give copies of $\mathbb{k}\to0$ and $0\to \mathbb{k}$. Each of these three representations is indecomposable.

### Gabriel’s theorem

Which quivers have only finitely many indecomposable representations up to isomorphism?

Gabriel’s theorem answers this question for finite connected quivers over an algebraically closed field. There are finitely many isomorphism classes of finite-dimensional indecomposable representations precisely when the underlying unoriented graph is a Dynkin diagram of type $A_n$, $D_n$, $E_6$, $E_7$ or $E_8$.

For these quivers the dimension vector gives a bijection between the isomorphism classes of indecomposables and the positive roots of the associated root system, written in the basis of simple roots. This is where the same diagrams that occur in the classification of simple complex Lie algebras enter the picture.

The single arrow has type $A_2$. The dimension vectors $(1,1)$, $(1,0)$ and $(0,1)$ that we just found are its three positive roots.

## The categorical perspective

A quiver gives a category $\mathcal Q$ whose objects are the vertices and whose morphisms are directed paths. Composition joins paths end to end. The path of length zero at a vertex serves as its identity.

A representation specifies a vector space at each vertex and a linear map on each arrow. This tells us what to do with a whole path as well. We compose the maps along its arrows. A rule that respects composition and identities in this way is called a *functor*.

$$F: \mathcal{Q} \to \textbf{Vect}_\mathbb{k}$$

The squares defining morphisms of representations commute on arrows and therefore on all paths. In categorical language, these morphisms are *natural transformations* between the corresponding functors.

For a single loop, the paths of lengths zero, one and two give the identity, the operator and its square. For a single arrow between two different vertices, there is no path of length two. Even when the matrix of $f\colon V\to W$ happens to be square, the quiver gives us no way to apply $f$ twice without first identifying $W$ with $V$.

## Further reading

- Ralf Schiffler, *Quiver Representations*.
- Pavel Etingof et al., *Introduction to Representation Theory*, Chapter 4.
- Alexander Kirillov Jr., *Quiver Representations and Quiver Varieties*.
