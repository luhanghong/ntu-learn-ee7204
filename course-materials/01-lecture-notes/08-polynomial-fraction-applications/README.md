# Chapter 8: Polynomial Fraction Applications

Course part: Part II, lecturer Prof. Su Rong (School of EEE).

Source: [lecture-08-polynomial-fraction-applications.pdf](lecture-08-polynomial-fraction-applications.pdf) (full transcription: [lecture-08-polynomial-fraction-applications.md](lecture-08-polynomial-fraction-applications.md)) (24 slides). NTULearn files the deck as Chapter 8; its first slide reads "Lecture 9". Builds on the coprime and column-reduced fractions of [Chapter 7](../07-polynomial-fraction-description/README.md). Abbreviations: CRPFD / CLPFD = coprime right / left polynomial fraction description.

## Study summary

The deck applies polynomial fractions to three problems: minimal realization, poles and zeros, and state feedback.

### Minimal realization (slides 1 to 10)
- Definition 8.1: the degree of a CRPFD `N(s) D^{-1}(s)` (that is, `deg det D(s)`) is the McMillan degree of `G(s)`. With `D(s)` column reduced it equals `c_1[D] + ... + c_m[D]`.
- Lemma 8.1: every realization of `G(s)` has dimension at least the McMillan degree.
- Integrator coefficient matrices `A_o, B_o` (block diagonal chains of integrators, block sizes `alpha_i`) and integrator polynomial matrices `Psi(s) = blockdiag{[1, s, ..., s^{alpha_i - 1}]^T}`, `Delta(s) = diag{s^{alpha_i}}`; Lemma 8.2: `(sI - A_o)^{-1} B_o = Psi(s) Delta^{-1}(s)`.
- Theorem 8.1 (the realization recipe): write `N(s) = N_l Psi(s)` and `D(s) = D_hc Delta(s) + D_l Psi(s)` with `alpha_i = c_i[D]`. Then a minimal realization is `A = A_o - B_o D_hc^{-1} D_l`, `B = B_o D_hc^{-1}`, `C = N_l`, of dimension `n = sum c_i[D]`.
- Reading the result: row `alpha_1 + ... + alpha_i` of `A` is row `i` of `-D_hc^{-1} D_l`, the same row of `B` is row `i` of `D_hc^{-1}`, and the other rows are the integrator shifts (Example 8.1, `n = 2 + 3 = 5`).
- Theorem 8.2 is the dual for a CLPFD with `D_L(s)` row reduced: `N_L = Psi^T N_l`, `D_L = Delta D_hr + Psi^T D_l`, `A = A_o^T - D_l D_hr^{-1} B_o^T`, `B = N_l`, `C = D_hr^{-1} B_o^T`.

### Poles and zeros (slides 11 to 19)
- Definition 8.2: `s_0` is a pole of `G(s)` iff `det D(s_0) = 0` for a coprime `N D^{-1}` (the same roots for every coprime fraction, left or right).
- Theorem 8.3: for a minimal realization, `s_0` is a pole iff some `x_0` gives `C e^{At} x_0 = y_0 e^{s_0 t}` with `y_0 != 0` (take `x_0` an eigenvector for `s_0`).
- Definition 8.3: if `rank G(s) = min(m, p)` for almost all `s`, then `s_0` is a transmission zero iff `rank N(s_0) < min(m, p)` for a CRPFD (equivalently `N_L(s_0)` for a CLPFD), since `rank G = rank N = rank N_L` wherever defined.
- Example 8.2: a MIMO `G(s)` can have a pole and a transmission zero at the same point (diagonal `G` with poles and zeros at `-1` and `-2`), which cannot happen in SISO. Example 8.3: a tall `G(s)` whose entries have zeros may still have no transmission zero.
- Theorem 8.4 (`m <= p`, `s_0` not a pole): `s_0` is a transmission zero iff some `u_0 != 0` and `x_0` make the output identically zero for `u(t) = u_0 e^{s_0 t}`. Constructive: pick `u_0` with `N(s_0) D^{-1}(s_0) u_0 = 0` (that is, `G(s_0) u_0 = 0`) and `x_0 = (s_0 I - A)^{-1} B u_0`.
- For `m > p` (fat `G`): `s_0` is a transmission zero iff a row vector `h != 0` makes `h y(t) = 0` for every `u_0` with a suitable `x_0`.

### State feedback (slides 20 to 24)
- Pseudo-state: `D(s) xi(s) = U(s)`, `Y(s) = N(s) xi(s)`; the state of realization (8) is `x = L^{-1}[Psi(s) xi(s)]`, so state feedback `u = Kx + Mr` reads `U(s) = K Psi(s) xi(s) + M R(s)`.
- Closed loop (with `M` invertible): `Y = N(s) D_hat^{-1}(s) R` with `D_hat(s) = M^{-1} D(s) - M^{-1} K Psi(s) = M^{-1} D_hc Delta(s) + M^{-1}(D_l - K) Psi(s)`; it is column reduced but not necessarily coprime.
- Assignment: to reach any desired `D_hat(s) = D_hat_hc Delta(s) + D_hat_l Psi(s)`, choose `M = D_hc D_hat_hc^{-1}` and `K = D_l - M D_hat_l`.
- Feedback leaves `N(s)` (the transmission zeros) unchanged, but `N D_hat^{-1}` may lose coprimeness, so zeros can cancel closed-loop poles: feedback keeps controllability but can destroy observability.

## Source notes

The slides carry several typos and numbering slips, kept in the transcription with `<!-- sic -->` markers: for example the proof of Theorem 8.1 cites "Lemma 7.1" for Lemma 8.1, the state equation of Theorem 8.2 lacks a `+` before `N_l u`, the matrix printed as `D_hc^{-1} D_l` in Example 8.1 is its negative (the final `A` is right), the `(1,1)` entry of Example 8.3 has `(s+3)^3` against `(s+3)^2` in its factor, and slide 18 calls `m > p` "more output than input" (it means more inputs than outputs).
