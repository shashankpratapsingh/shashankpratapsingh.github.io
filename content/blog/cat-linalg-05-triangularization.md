---
title: "Triangularization and diagonalization without matrices"
date: 2026-01-10
lastmod: 2026-12-22
description: "A basis adapted to a flag gives upper-triangular matrices. Filtrations by subcategories give us a way to ask a similar question about functors."
series: "Categorified Linear Algebra"
---

When can we choose a single basis in which every operator in a family has an upper-triangular matrix? Look at the first $j$ columns of such a matrix. Their entries below row $j$ are all zero. Thus the first $j$ basis vectors span an invariant subspace $V_j$.

Letting $j$ vary gives a *flag*
$$0 = V_0 \subsetneq V_1 \subsetneq \cdots \subsetneq V_n = V,$$
with $\dim V_j=j$, preserved by every operator in the family. Conversely, choose $e_j\in V_j$ outside $V_{j-1}$ at each step of a common invariant flag. The images of $e_j$ belong to $V_j$, so all the matrices in this basis are upper triangular.

On the one-dimensional quotient $V_j/V_{j-1}$ each operator acts by a scalar. To obtain a categorical version we need to describe both the successive layers and the action on each layer.

## Categorical filtrations

For pairs, the analogue of keeping just the first coordinate line is to keep the pairs $(V,0)$. Passing to the quotient by these pairs amounts to remembering only the second coordinate. This is the example to keep in mind for the next definition.

Let $\mathcal A$ be an abelian category. Here we can take kernels, images and quotients, as we do for vector spaces. Consider a *filtration* by full subcategories
$$0 = \mathcal{A}_0 \subseteq \mathcal{A}_1 \subseteq \cdots \subseteq \mathcal{A}_n = \mathcal{A}.$$

Here $0$ denotes the zero subcategory. A full subcategory contains all the maps between its objects. For the general definition we will assume that each layer $\mathcal A_{r-1}$ is a Serre subcategory of $\mathcal A_r$, so it is closed under subobjects, quotients and extensions there. This lets us form the quotient category $\mathcal A_r/\mathcal A_{r-1}$, in which objects of the preceding layer become zero. In the example below, passing to the quotient simply drops a coordinate.

In linear algebra, an exact sequence is one in which the image of each map equals the kernel of the next at every intermediate space. An exact functor preserves short exact sequences. For pairs of vector spaces these conditions can be checked in each coordinate.

A family of exact endofunctors $\{T_i\}$ *preserves the filtration* if each $T_i$ sends each $\mathcal A_r$ into itself. Each then induces a functor $\overline T_{i,r}$ on the corresponding quotient.

For this series, we will say the family is *simultaneously triangularized along the filtration with chosen eigendata* when it preserves that filtration and we have specified a categorified eigenvalue
$$\lambda_{i,r}\colon\operatorname{id}\Rightarrow\overline T_{i,r}$$
on each quotient for each operator. These are the natural transformations of Part II. We must specify which ones we mean, since even the zero transformation is always available. The work in finding a useful triangularization lies in the choice of layers and the action we want to describe on them.

## Simultaneous diagonalization

For simultaneous diagonalization, we ask for a basis of common eigenvectors. Then the subspaces in the flag are sums of invariant lines, and each line is a summand preserved by all the operators.

In the same spirit, we will call a family *simultaneously diagonalized with chosen eigendata* if we have a finite decomposition
$$\mathcal{A} \simeq \bigoplus_{\beta \in B} \mathcal{A}_\beta$$
into stable summands, together with chosen transformations $\lambda_\beta^{(i)}\colon\operatorname{id}\Rightarrow T_i|_{\mathcal A_\beta}$. A decomposition here means that every object splits into its components and maps act component by component. The choice of which summands play the role of the coordinate lines is part of the description.

## What the matrices were hiding

For the operator from Part I, the matrix is
$$\begin{pmatrix}1&1\\0&1\end{pmatrix}.$$
It preserves the first coordinate line. On that line and on the quotient by it, the induced action is the identity. The upper-right $1$ records the contribution of the second coordinate to the first.

For pairs of vector spaces, take the filtration
$$0\subset\mathcal V\times 0\subset\mathcal V^2.$$
The functor $S(V,W)=(V\oplus W,W)$ is exact and preserves the first layer. On pairs $(V,0)$ it acts by the identity up to the usual identification $V\oplus0\cong V$. On the quotient, which remembers only $W$, it again acts by the identity. The inclusions from Part II give the identity maps on both layers under these identifications.

The upper-right entry becomes visible when we apply $S$ to a pair supported in the second coordinate.
$$S(0,W)\cong(W,W).$$
So the second summand is not preserved. Compare this with the identity functor, which acts in the same way on both layers and preserves both summands.

This example distinguishes triangular and diagonal behavior for the given coordinates. Finding a common invariant filtration for a family of functors is a further existence question.
