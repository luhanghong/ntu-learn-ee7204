---
course: 26S1 EE7204 Linear Systems
course_part: "Part I (Prof. Xie Lihua, School of EEE)"
content_item: Simple Notes on Linear Algebra
source_pdf: simple-notes-on-linear-algebra.pdf
source_pages: 14
conversion: manual transcription from rendered page images, verified page by page
---

# Simple Notes on Linear Algebra

> Structured transcription of `simple-notes-on-linear-algebra.pdf`. The PDF remains the authoritative source for figures and layout. Figures are described in text; equations are typeset in LaTeX.

## Page 1

### Determinant of a $2 \times 2$ Matrix

The **determinant** of the matrix $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$, denoted by $|A|$, is given by

$$
|A| = \det A = \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc
$$

## Page 2

### Determinant of a $3 \times 3$ Matrix

The determinant of the matrix

$$
A = \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{bmatrix}
$$

is

$$
|A| = a_{11} \begin{vmatrix} a_{22} & a_{23} \\ a_{32} & a_{33} \end{vmatrix} - a_{12} \begin{vmatrix} a_{21} & a_{23} \\ a_{31} & a_{33} \end{vmatrix} + a_{13} \begin{vmatrix} a_{21} & a_{22} \\ a_{31} & a_{32} \end{vmatrix}
$$

## Page 3

### Determinant of a $3 \times 3$ Matrix

The computation of the $3 \times 3$ determinant takes the form

$$
|A| = a_{11} \begin{vmatrix} * & * & * \\ * & a_{22} & a_{23} \\ * & a_{32} & a_{33} \end{vmatrix} - a_{12} \begin{vmatrix} * & * & * \\ a_{21} & * & a_{23} \\ a_{31} & * & a_{33} \end{vmatrix} + a_{13} \begin{vmatrix} * & * & * \\ a_{21} & a_{22} & * \\ a_{31} & a_{32} & * \end{vmatrix}
$$

In other words, the determinant of a $3 \times 3$ matrix is calculated by using an **expansion along the first row**. With an adjustment of signs as shown in figure below, the determinant can be computed by using an expansion along any row or column.

$$
\begin{bmatrix} + & - & + \\ - & + & - \\ + & - & + \end{bmatrix}
$$

Hint: To reduce computation, expand along a row/column which has many zeros.

## Page 4

### Example: Determinant of a $3 \times 3$ Matrix

Compute $\det(A)$ where $A = \begin{bmatrix} 2 & 1 & -1 \\ 3 & 1 & 4 \\ 5 & -3 & 3 \end{bmatrix}$.

**Solution:**

Expand along row 1

$$
\det(A) = |A| = 2 \begin{vmatrix} 1 & 4 \\ -3 & 3 \end{vmatrix} - 1 \begin{vmatrix} 3 & 4 \\ 5 & 3 \end{vmatrix} + (-1) \begin{vmatrix} 3 & 1 \\ 5 & -3 \end{vmatrix} = 55
$$

Expand along row 2

$$
\det(A) = |A| = -3 \begin{vmatrix} 1 & -1 \\ -3 & 3 \end{vmatrix} + 1 \begin{vmatrix} 2 & -1 \\ 5 & 3 \end{vmatrix} - 4 \begin{vmatrix} 2 & 1 \\ 5 & -3 \end{vmatrix} = 55
$$

Expand along row 3

$$
\det(A) = |A| = 5 \begin{vmatrix} 1 & -1 \\ 1 & 4 \end{vmatrix} - (-3) \begin{vmatrix} 2 & -1 \\ 3 & 4 \end{vmatrix} + 3 \begin{vmatrix} 2 & 1 \\ 3 & 1 \end{vmatrix} = 55
$$

## Page 5

### Adjoint Matrix and Inverse

$$
A^{-1} = \frac{1}{\det(A)} \mathrm{adj}(A) \quad \text{where} \quad \mathrm{adj}(A) = \begin{bmatrix} C_{11} & C_{12} & \ldots & C_{1n} \\ C_{21} & C_{22} & \ddots & C_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ C_{n1} & C_{n2} & \ldots & C_{nn} \end{bmatrix}^T
$$

is the transpose of the cofactor matrix and is called the **adjoint** matrix of $A$.

**Example** Let $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$. Then $\mathrm{adj}(A) = \begin{bmatrix} C_{11} & C_{12} \\ C_{21} & C_{22} \end{bmatrix}^T$

$$
= \begin{bmatrix} (+1)M_{11} & (-1)M_{12} \\ (-1)M_{21} & (+1)M_{22} \end{bmatrix}^T = \begin{bmatrix} d & -c \\ -b & a \end{bmatrix}^T = \begin{bmatrix} d & -b \\ -c & a \end{bmatrix}
$$

## Page 6

### Eigenvalues and Eigenvectors

> **Definition: Eigenvalues and Eigenvectors**
>
> Let $A$ be an $n \times n$ matrix. A number $\lambda$ is called an **eigenvalue** of $A$ if there exist a nonzero vector $\mathbf{v}$ in $\mathbb{R}^n$ such that <!-- sic: "there exist" (there exists) -->
>
> $$
> A\mathbf{v} = \lambda \mathbf{v}
> $$
>
> Every nonzero vector $\mathbf{v}$ satisfying this equation is called an **eigenvector** of $A$ **corresponding to the eigenvalue** $\lambda$.

Example:

Let $A = \begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}$. Since $A \begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$, so $\begin{bmatrix} 1 \\ 0 \end{bmatrix}$ is an eigenvector of $A$ corresponding to the eigenvalue $\lambda_1 = 1$. The other eigenvector of $A$ is $\begin{bmatrix} 1 \\ -1 \end{bmatrix}$ corresponding to the eigenvalue $\lambda_2 = -1$.

## Page 7

### Finding eigenvalues and eigenvectors of $n \times n$ matrix

By definition, if $\lambda$ is an eigenvalue and $\mathbf{v}$ is the corresponding eigenvector of the matrix $A$, then

$$
A\mathbf{v} = \lambda \mathbf{v} \quad \Rightarrow (\lambda I - A)\mathbf{v} = \mathbf{0}
$$

Since $\mathbf{v} \ne 0$, we must have

$$
\det(\lambda I - A) = 0, \quad \text{which we can solve to find all the eigenvalues of } A.
$$

Once the eigenvalues are found, we then substitute the particular eigenvalue $\lambda_i$ and solve the following linear system for the corresponding eigenvector $\mathbf{v_i}$

$$
(\lambda_i I - A)\mathbf{v_i} = \mathbf{0}
$$

In other words, $\mathbf{v_i}$ is in the null space of $(\lambda_i I - A)$, and we sometimes refer it as the **eigenspace** corresponding to $\lambda_i$.

## Page 8

### Example: Eigenvalues and Eigenvector

Find the eigenvalues and eigenvectors for the matrix $A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$.

**Solution:**

**Step 1:** Find the eigenvalues

$$
\det(\lambda I - A) = 0 \Rightarrow \begin{vmatrix} \lambda & -1 \\ -1 & \lambda \end{vmatrix} = \lambda^2 - 1 = 0 \Rightarrow \lambda = \pm 1
$$

**Step 2:** Find the corresponding eigenvectors

Substitute $\lambda_1 = 1$, solve for $\mathbf{v}_1$.

$$
(\lambda_1 I - A)\mathbf{v}_1 = 0 \Rightarrow \begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = 0 \Rightarrow x_1 = x_2 \Rightarrow \mathbf{v}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}
$$

Similarly, substitute $\lambda_2 = -1$, solve for $\mathbf{v}_2$.

$$
(\lambda_2 I - A)\mathbf{v}_2 = 0 \Rightarrow \begin{bmatrix} -1 & -1 \\ -1 & -1 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = 0 \Rightarrow x_1 = -x_2 \Rightarrow \mathbf{v}_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}
$$

## Page 9

### Diagonalisation, $A = PDP^{-1}$

> An $n \times n$ matrix $A$ is diagonalisable if and only if $A$ has $n$ linearly independent eigenvectors. Moreover, if $D = P^{-1}AP$, with $D$ a diagonal matrix, then the diagonal entries of $D$ are the eigenvalues of $A$ and the column vectors of $P$ are the corresponding eigenvectors.

Proof:

Suppose $A$ has $n$ linearly independent eigenvectors $\mathbf{v_1}, \mathbf{v_2}, \ldots, \mathbf{v_n}$ corresponding to the eigenvalues $\lambda_1, \lambda_2, \ldots, \lambda_n$, then

$$
A\mathbf{v_i} = \lambda_i \mathbf{v_i} \quad \Rightarrow A \underbrace{\begin{bmatrix} \mathbf{v_1} & \mathbf{v_2} & \ldots & \mathbf{v_n} \end{bmatrix}}_{P} = \underbrace{\begin{bmatrix} \mathbf{v_1} & \mathbf{v_2} & \ldots & \mathbf{v_n} \end{bmatrix}}_{P} \underbrace{\begin{bmatrix} \lambda_1 & 0 & \ldots & 0 \\ 0 & \lambda_2 & \ldots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \ldots & \lambda_n \end{bmatrix}}_{D}
$$

## Page 10

### Example: Diagonalisation of a matrix

Diagonalise

$$
A = \begin{bmatrix} 1 & 0 & 0 \\ 6 & -2 & 0 \\ 7 & -4 & 2 \end{bmatrix}
$$

Solution:

It can be shown that the eigenvalues and the corresponding eigenvectors of $A$ are

$$
\lambda_1 = 1, \mathbf{v_1} = \begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix}, \quad \lambda_2 = -2, \mathbf{v_2} = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}, \quad \lambda_3 = 2, \mathbf{v_3} = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}
$$

Thus

$$
P = \begin{bmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 1 & 1 & 1 \end{bmatrix}, \quad D = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & 2 \end{bmatrix} \text{ and } A = PDP^{-1}.
$$

## Page 11

### Example: Matrix not diagonalisable

Diagonalise $\begin{bmatrix} -1 & 1 & 0 \\ 0 & -1 & 1 \\ 0 & 0 & 2 \end{bmatrix}$

Solution:

The matrix has eigenvalues $\lambda = -1, -1, 2$. For eigenvalue $\lambda = -1$, the eigenvector is $\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}$, and for eigenvalue $\lambda = 2$, the eigenvector is $\begin{bmatrix} 1 \\ 3 \\ 9 \end{bmatrix}$. The matrix is not diagonalisable because it does not have a full set of independent eigenvectors.

## Page 12

### Linear Independence

The set of vectors $S = \{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_m\}$ in $\mathbb{R}^n$ is **linear independent** provided that the only solution to the equation

$$
c_1 \mathbf{v}_1 + c_2 \mathbf{v}_2 + \cdots + c_m \mathbf{v}_m = 0
$$

is the trival solution $c_1 = c_2 = \cdots = c_m = 0$. Otherwise, the set $S$ is **linearly dependent**. <!-- sic: "trival" (trivial); "linear independent" (linearly independent) -->

In other words, to determine whether the set of vectors $\mathbf{v_1}, \ldots, \mathbf{v_n}$ is LI, we form

$$
\begin{bmatrix} \mathbf{v_1} & \ldots & \mathbf{v_n} \end{bmatrix} \begin{bmatrix} c_1 \\ \vdots \\ c_n \end{bmatrix} = 0 \quad \text{and solve for } c_1, \ldots, c_n.
$$

If $c_1 = \ldots = c_n = 0$, then $\mathbf{v_1}, \ldots, \mathbf{v_n}$ are LI; otherwise LD.

## Page 13

### Example: Linear Independence

Determine whether the vectors

$$
\mathbf{v}_1 = \begin{bmatrix} 1 \\ 0 \\ 1 \\ 2 \end{bmatrix}, \mathbf{v}_2 = \begin{bmatrix} 0 \\ 1 \\ 1 \\ 2 \end{bmatrix}, \text{ and } \mathbf{v}_3 = \begin{bmatrix} 1 \\ 1 \\ 1 \\ 3 \end{bmatrix} \text{ are linearly independent or linearly dependent.}
$$

**Solution:** Form the equation $c_1 \mathbf{v}_1 + c_2 \mathbf{v}_2 + c_3 \mathbf{v}_3 = \mathbf{0}$ and solve for $c_1, c_2$ and $c_3$.

$$
\left[\begin{array}{ccc|c} 1 & 0 & 1 & 0 \\ 0 & 1 & 1 & 0 \\ 1 & 1 & 1 & 0 \\ 2 & 2 & 3 & 0 \end{array}\right] \sim \cdots \sim \left[\begin{array}{ccc|c} 1 & 0 & 1 & 0 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right]
$$

Since the solution is $c_1 = c_2 = c_3 = 0$, the vectors are linearly independent.

## Page 14

### Example: Linear Independence

Determine whether the vectors

$$
\mathbf{v}_1 = \begin{bmatrix} 1 \\ 0 \\ 2 \end{bmatrix}, \mathbf{v}_2 = \begin{bmatrix} -1 \\ 1 \\ 2 \end{bmatrix}, \mathbf{v}_3 = \begin{bmatrix} -2 \\ 3 \\ 1 \end{bmatrix}, \mathbf{v}_4 = \begin{bmatrix} 2 \\ 1 \\ 1 \end{bmatrix} \text{ are linearly independent}
$$

**Solution:** Form the equation $c_1 \mathbf{v}_1 + c_2 \mathbf{v}_2 + c_3 \mathbf{v}_3 + c_4 \mathbf{v}_4 = \mathbf{0}$ and solve for $c_1, c_2, c_3$ and $c_4$.

$$
\begin{bmatrix} 1 & -1 & -2 & 2 \\ 0 & 1 & 3 & 1 \\ 2 & 2 & 1 & 1 \end{bmatrix} \sim \cdots \sim \begin{bmatrix} 1 & -1 & -2 & 2 \\ 0 & 1 & 3 & 1 \\ 0 & 0 & -7 & -7 \end{bmatrix}
$$

Since there are many (non-trival) solutions the vectors are Linearly Dependent. <!-- sic: "non-trival" (non-trivial) -->
