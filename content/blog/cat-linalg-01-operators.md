---
title: "From operators to endofunctors"
date: 2025-10-08
lastmod: 2026-12-22
description: "How do we add two objects? Starting with pairs of coordinates, we build a category of pairs of vector spaces and ask what becomes of a linear operator."
series: "Categorified Linear Algebra"
---

Let $\mathbb{k}$ be a field. Take two vectors in $\mathbb{k}^2$. Their sum is
$$(a,b)+(c,d)=(a+c,b+d).$$

What if, in place of a pair of scalars, we took a pair of vector spaces? We could still add coordinate by coordinate, using the direct sum of vector spaces.
$$(V,W)\oplus(X,Y)=(V\oplus X,W\oplus Y).$$

For instance, if our pairs have dimensions $(2,1)$ and $(1,3)$, their sum has dimensions $(3,4)$. We can do the same thing with any number of coordinates.

For a vector space with a chosen basis, a vector is a tuple of scalars. One level up, our objects are tuples of vector spaces. What should the maps between them be? We can give a linear map in each coordinate. A map from $(V,W)$ to $(X,Y)$ is a pair
$$(f,g),\qquad f\colon V\to X,\quad g\colon W\to Y.$$
We compose two such pairs coordinate by coordinate. Each pair of spaces has an identity map $(\operatorname{id}_V,\operatorname{id}_W)$.

We now have a *category*. The pairs of spaces are its *objects*, the pairs of maps are its *morphisms*, and composition is associative because composition of linear maps is associative in each coordinate. We will write $\mathcal V$ for the category of finite-dimensional vector spaces over $\mathbb{k}$ and $\mathcal V^2$ for this category of pairs.

## From a matrix to an endofunctor

Consider the linear operator
$$T(a,b)=(a+b,b).$$
Replacing addition by direct sum suggests the following rule on objects.
$$S(V,W)=(V\oplus W,W).$$
What happens to a map $(f,g)$? The same rule gives
$$S(f,g)=(f\oplus g,g),$$
where $(f\oplus g)(v,w)=(f(v),g(w))$. Applying this rule to an identity gives an identity. Applying it to a composite gives the composite of the resulting maps. A rule on objects and morphisms with these two properties is called a *functor*. Since the source and target are the same category, $S$ is an *endofunctor*.

There is a useful check on the analogy. If $a=\dim V$ and $b=\dim W$, the dimensions of $S(V,W)$ are precisely $(a+b,b)$. Here we are doing arithmetic with nonnegative integers.

What becomes of scalar multiplication? A vector space $U$ can act on our pair by
$$U\otimes(V,W)=(U\otimes_\mathbb{k} V,U\otimes_\mathbb{k} W).$$
If tensor products are unfamiliar, choose a basis of $U$ with $r$ elements. Each basis vector contributes one copy of $V$ to $U\otimes V$, so in these coordinates $U\otimes V\cong V^{\oplus r}$. Taking $U=\mathbb{k}^2$ doubles both dimensions. This accounts for multiplication by natural numbers. It leaves open how to interpret an arbitrary scalar in an eigenvalue equation.

We can even write the operator above as a matrix of spaces. Replace each $1$ by $\mathbb{k}$ and each $0$ by the zero space. The first row of
$$\begin{pmatrix}\mathbb{k}&\mathbb{k}\\0&\mathbb{k}\end{pmatrix}$$
gives $(\mathbb{k}\otimes V)\oplus(\mathbb{k}\otimes W)\cong V\oplus W$. The second gives $(0\otimes V)\oplus(\mathbb{k}\otimes W)\cong W$. These are exactly the two coordinates of $S(V,W)$.

## The ambient setting

The category of pairs is an example of a $\mathbb{k}$-linear abelian category. For now, we only need a few of its features. We have direct sums of objects, and we can add or scale maps between a fixed source and target. These are two different additions. For instance, $f+g$ is defined for two maps $V\to W$, whereas $V\oplus W$ is itself a vector space.

More generally, a category $\mathcal A$ is *$\mathbb{k}$-linear* if every morphism set $\operatorname{Hom}_{\mathcal A}(M,N)$ is a $\mathbb{k}$-vector space and composition is bilinear. We take $S\colon\mathcal A\to\mathcal A$ to be $\mathbb{k}$-linear, meaning it acts linearly on these spaces of maps. We will specify when we also need direct sums or other operations on objects.

## The category $\operatorname{Rep}(S)$

In linear algebra, the equation $Tv=\mu v$ compares the image of a vector with a scalar multiple of that vector. In a general $\mathbb{k}$-linear category, scalar multiplication is defined on maps. There need be no object called $\mu M$.

We can begin by asking for a way to compare $M$ with $S(M)$. In the example above, there is an inclusion $V\to V\oplus W$ sending $v$ to $(v,0)$. Together with the identity on $W$ it gives a map $(V,W)\to S(V,W)$. There are other choices, including the zero map. Let us keep track of the choice.

**Definition.** A *representation of $S$* is a pair $(M, s_M)$ where $M$ is an object of $\mathcal{A}$ and $s_M : M \to S(M)$ is a morphism in $\mathcal{A}$.

A *morphism* $f : (M, s_M) \to (N, s_N)$ in $\operatorname{Rep}(S)$ is a morphism $f : M \to N$ in $\mathcal{A}$ satisfying
$$S(f) \circ s_M = s_N \circ f.$$

Starting at $M$, we can first apply $s_M$ and then $S(f)$, or first apply $f$ and then $s_N$. Requiring the two routes to agree gives the commutative square

$$\begin{array}{ccc} M & \xrightarrow{\,s_M\,} & S(M) \\ \downarrow\!f & & \downarrow\!S(f) \\ N & \xrightarrow{\,s_N\,} & S(N) \end{array}$$

To see that these representations and morphisms form a category $\operatorname{Rep}(S)$, we check identities and composition.

For the identity on $(M,s_M)$, functoriality gives $S(\operatorname{id}_M)=\operatorname{id}_{S(M)}$. Thus both paths through the square give $s_M$.

For composition, suppose $f : (M, s_M) \to (N, s_N)$ and $g : (N, s_N) \to (P, s_P)$ are morphisms.
Then
$$\begin{aligned}
S(gf)s_M &= S(g)S(f)s_M\\
 &= S(g)s_N f\\
 &= s_P gf.
\end{aligned}$$
The first step uses functoriality and the other two use the squares for $f$ and $g$.
So $g \circ f$ is a morphism $(M, s_M) \to (P, s_P)$. $\square$

## The first dictionary entry

We can now extend the correspondence we began with pairs of coordinates.

| Linear algebra | Categorified version |
|---|---|
| vector space $V$ | $\mathbb{k}$-linear category $\mathcal A$ |
| addition of vectors | direct sum of objects, when available |
| multiplication by a natural number | taking that many copies in a direct sum |
| linear operator $T$ | $\mathbb{k}$-linear endofunctor $S$ |
| vector $v \in V$ | object $M \in \mathcal{A}$ |
| image $Tv$ | image $S(M)$ |
| comparing $v$ with its image | choosing a structure map $s_M\colon M\to S(M)$ |

A representation records one choice of map. For an operator $T$, the eigenvalue equation $Tv=\mu v$ asks which nonzero $v$ are sent to a prescribed multiple of themselves. A single scalar $\mu$ gives a rule for multiplying *every* vector. Can we choose our structure maps simultaneously, in a way that respects every morphism?
