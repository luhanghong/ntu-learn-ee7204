# Chapter 5: Controllability and Observability

Course part: Part I, lecturer Prof. Xie Lihua (School of EEE).

Source: [lecture-06-controllability-and-observability.pdf](lecture-06-controllability-and-observability.pdf) (full transcription: [lecture-06-controllability-and-observability.md](lecture-06-controllability-and-observability.md)) (60 slides). The slide title reads "Chapter 6"; the 2026 course overview lists it as Chapter 5. Slide 1 is the Quiz 1 announcement (see [../../00-index/key-information.md](../../00-index/key-information.md)). Companion reading: section 3.3 in [../../03-reading-materials/02-state-space-approach/](../../03-reading-materials/02-state-space-approach/).

## Study summary

### Controllability
- `(A(t), B(t))` is controllable on `[t0, tf]` iff the controllability Gramian `W(t0, tf) = integral_{t0}^{tf} Phi(tf, tau) B B' Phi'(tf, tau) dtau` is nonsingular; the Gramian also yields an explicit transfer input.
- LTI equivalent conditions (Theorem 6.2): (i) `(A, B)` controllable; (ii) `W_c(t) > 0` for any `t > 0`; (iii) `C = [B AB ... A^{n-1} B]` has rank n; (iv) PBH test: `[A - lambda I, B]` has full row rank for every eigenvalue; (v) no left eigenvector of A is orthogonal to B; (vi) the eigenvalues of `A + BF` can be assigned freely.
- If A is Hurwitz and `(A, B)` is controllable, `A W_c + W_c A' = -BB'` has a unique positive definite solution.
- Pointwise (frozen-time) tests can mislead for LTV systems.
- Controllability indices `mu_i` and index `mu`, with `n/p <= mu <= n - p + 1`; invariant under equivalence transformations and reordering of the columns of B.

### Observability
- Dual concept; `(A, C)` observable on `[t0, tf]` iff the observability Gramian `M(t0, tf) = integral Phi'(t, t0) C' C Phi(t, t0) dt` is nonsingular.
- LTI tests: `O = [C; CA; ...; CA^{n-1}]` has full column rank; PBH `[A - lambda I; C]` has full column rank; `(A, C)` observable iff `(A', C')` controllable.
- The observable canonical form is always observable; observability indices `nu_i` and index `nu`.

### Stabilizability and detectability
- A mode `lambda` is uncontrollable if some left eigenvector satisfies `x*B = 0` (unobservable if some right eigenvector satisfies `Cx = 0`).
- Stabilizable iff every mode with `Re lambda >= 0` is controllable; detectable iff every such mode is observable. The PBH tests restricted to `Re lambda >= 0` apply.

### Kalman decomposition
- If `rank C = k < n`, a transformation `T` splits the state into controllable and uncontrollable parts: `A_bar = [A11 A12; 0 A22]`, `B_bar = [B1; 0]`; the transfer function depends only on `(A11, B1)`.
- The dual decomposition separates observable and unobservable parts; the full four-part form gives `G(s) = C_co (sI - A_co)^{-1} B_co + D`, while internal stability depends on all subsystems.
- Numerically, T comes from a QR factorization of the controllability matrix.

### Discrete-time and sampled systems
- `C_d = [B AB ... A^{n-1} B]`; discrete Gramians `W_dc = sum A^m B B' (A')^m`. Three notions (controllable, controllable to the origin, reachable) coincide in continuous time but differ in discrete time when A is singular.
- Controllability after sampling (Theorem 6.15): sufficient condition `|Im(lambda_i - lambda_j)| != 2 pi m / T` whenever `Re(lambda_i - lambda_j) = 0`; also necessary for single-input systems.

### Summary slide
Controllability, observability, stabilizability, detectability; rank tests for LTI systems; Kalman decomposition; controllability of sampled systems.

### Exercises in the deck
Controllability and observability tests, block-triangular controllability, reduction to a controllable and observable realization, conditions on the B and C entries of a Jordan-form system.
