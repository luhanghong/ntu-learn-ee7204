# Chapter 2: Basics of Linear Algebra

Course part: Part I, lecturer Prof. Xie Lihua (School of EEE).

Source: [lecture-03-basics-of-linear-algebra.pdf](lecture-03-basics-of-linear-algebra.pdf) (full transcription: [lecture-03-basics-of-linear-algebra.md](lecture-03-basics-of-linear-algebra.md)) (39 slides). The slide title reads "Chapter 3 Basics of Linear Algebra"; the 2026 course overview lists it as Chapter 2. Companion reading: [../../03-reading-materials/04-linear-algebra/](../../03-reading-materials/04-linear-algebra/) and the matrix Laplace transform in [../../03-reading-materials/01-laplace-transform/](../../03-reading-materials/01-laplace-transform/).

## Study summary

### Vectors and spaces
- Linear independence, span, basis, dimension; representation of `x` with respect to a basis `Q = [q1 ... qn]`: `x = Q x_bar`.
- Vector norms: 1-norm, 2-norm, infinity-norm, general p-norm. Inner product, Schwarz inequality, orthogonal and orthonormal vectors.

### Matrices
- Transpose rules, range space `R(A)`, rank, null space `N(A)`, nullity `= n - rank(A)`.
- `Ax = y` is solvable iff `rank(A) = rank([A y])`; general solution `x = x_p + alpha_1 n_1 + ... + alpha_k n_k`.
- Determinant properties: `det(AB) = det(A) det(B)`, block triangular determinant; inverse `A^{-1} = adj(A) / det(A)`; `(AB)^{-1} = B^{-1} A^{-1}`.

### Eigenvalues, similarity, Jordan form
- `det(lambda I - A) = 0` (characteristic equation); n independent eigenvectors give `T^{-1} A T = diag(lambda_i)`.
- Repeated eigenvalues: generalized eigenvectors (chains with `(A - lambda I)^k v = 0`), Jordan blocks, Jordan canonical form. The number of Jordan blocks for `lambda` equals `nullity(A - lambda I)`.
- `det(A)` = product of eigenvalues, `trace(A)` = sum of eigenvalues; the nilpotent part satisfies `(J - lambda I)^k = 0`.

### Functions of a square matrix
- Minimal polynomial; Cayley-Hamilton theorem (`Delta(A) = 0`).
- Any `f(A)` equals a polynomial `h(A)` of degree `n - 1` that matches `f` on the spectrum of A (including derivatives for repeated eigenvalues). This is the standard route to `e^{At}`.
- For a Jordan block, `f(J)` carries `f(lambda), f'(lambda)/1!, f''(lambda)/2!, ...` on the super-diagonals.

### Other tools
- Induced matrix norms (`||A||_1` max column sum, `||A||_2` max singular value, `||A||_inf` max row sum) and the Frobenius norm.
- Symmetric and positive (semi)definite matrices; Rayleigh-Ritz inequality `lambda_min x'x <= x'Ax <= lambda_max x'x`.
- Block determinant formulas and the matrix inversion lemma (Sherman-Morrison-Woodbury).
- Matrix differentiation: `d/dt A^{-1} = -A^{-1} (dA/dt) A^{-1}`.
- Singular value decomposition `A = U Sigma V*`.
- Laplace transform and z-transform of matrix functions and their basic properties.

### Exercises in the deck
Solvability of `x(n)` from an input sequence, Jordan forms, companion-form characteristic polynomial and eigenvectors, computing `A^100`.
