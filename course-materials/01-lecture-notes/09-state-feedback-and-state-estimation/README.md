# Chapter 9: State Feedback and State Estimation

Course part: Part II, lecturer Prof. Su Rong (School of EEE).

Source: [lecture-09-state-feedback-and-state-estimation.pdf](lecture-09-state-feedback-and-state-estimation.pdf) (full transcription: [lecture-09-state-feedback-and-state-estimation.md](lecture-09-state-feedback-and-state-estimation.md)) (45 slides). The first slide reads "Lecture 9"; the scanned figures carry textbook captions ("Figure 8.2" to "Figure 8.4", C. T. Chen, *Linear System Theory and Design*, Chapter 8). Part I covers the SISO basics with a different sign convention in [Chapter 6](../06-time-domain-synthesis/README.md); this deck adds the canonical-form proof, the Lyapunov-equation method, integral action for robust tracking, and the multivariable case.

Notation: SISO plant `x' = A x + b u`, `y = c x`; state feedback `u = r - k x`. Section 9.2.1 switches to `u = [k k_a][x; x_a]` with a plus sign.

## Study summary

### 9.1 State feedback (slides 1 to 21)
- Closed loop `x' = (A - b k) x + b r`. Theorem 9.1: `(A - b k, b)` is controllable iff `(A, b)` is; observability is not preserved (Example 9.1: `k = [3 1]` makes the pair unobservable).
- Theorem 9.2: a controllable `(A, b)` is transformed by `x_bar = P x` into the controllable canonical form with `-alpha_1, ..., -alpha_n` in the first row and `b_bar = e_1`; `P = C_bar C^{-1}`, and `C_bar^{-1}` is the upper triangular Toeplitz matrix of `1, alpha_1, ..., alpha_{n-1}`.
- Theorem 9.3 (arbitrary eigenvalue assignment): `k_bar = [alpha_bar_1 - alpha_1, ..., alpha_bar_n - alpha_n]`, `k = k_bar P = k_bar C_bar C^{-1}`. An alternative proof uses `Delta_f(s) = Delta(s)[1 + k (sI - A)^{-1} b]`.
- State feedback moves the poles but not the zeros of `g(s)`; a closed-loop pole-zero cancellation means the closed loop is unobservable.
- Other gain formulas: Ackermann `k = [0 ... 0 1][b Ab ... A^{n-1}b]^{-1} phi(A)`; the eigenvector formula `k = [1 ... 1][xi_1 ... xi_n]^{-1}` with `xi_i = (A - mu_i I)^{-1} b` for distinct desired poles; by hand, match the coefficients of `det(sI - A + b k)` with `Delta_f(s)` (Example 9.2: `k = [4, 17/3]` for poles `-1 +- 2j`).
- Preferred region: `sigma = zeta omega_n`, `r = omega_n`; damping around 0.7; a larger `sigma` or `r` needs a larger control signal; spread the poles instead of clustering them.
- Lyapunov-equation method (Procedure 9.1): pick `F` with the desired eigenvalues (none shared with `A`) and `k_bar` with `(F, k_bar)` observable, solve `A T - T F = b k_bar`, then `k = k_bar T^{-1}` and `A - b k = T F T^{-1}`. The Sylvester operator `M -> A M + M B` has eigenvalues `lambda_i + mu_j`, so the solution is unique when `A` and `F` share no eigenvalue; Theorem 9.4: `T` is nonsingular iff `(A, b)` is controllable and `(F, k_bar)` is observable.

### 9.2 Regulation, tracking, robust tracking (slides 22 to 33)
- Regulation: drive the zero-input response to zero at a desired rate; tracking: `y -> r` for constant `r`; servomechanism: time-varying `r`.
- Integral action (9.2.1): `x_a' = r - y`, `u = k x + k_a x_a`. Augmented matrix `[A + b k, b k_a; -c, 0]`. Theorem 9.5: its eigenvalues are freely assignable if `(A, b)` is controllable and `g(s)` has no zero at `s = 0` (a zero at `s = 0` would cancel the integrator).
- With `N_bar / D_bar = c (sI - A - b k)^{-1} b`: `Delta_f(s) = s D_bar(s) + k_a N_bar(s)`, `T_yw = s N_bar / Delta_f` (a step disturbance is rejected), and the DC gain from `r` is exactly 1, robust to parameter changes as long as `Delta_f` stays stable. The integrator is the internal model of a constant signal.
- Example 9.3: `G(s) = (s - 1)/((s + 3)(s + 5))`, step reference and step output disturbance, all poles at `-2`. Correct result: `k_1 = -5`, `k_2 = 2`, `k_a = -8` (see Source notes).
- Stabilization (9.2.2): enough that the uncontrollable part `A_c_bar` of the Kalman decomposition is stable.

### 9.3 State estimator (slides 34 and 35)
- The open-loop estimator `x_hat' = A x_hat + b u` needs a stable `A`; the closed-loop (Luenberger) estimator adds `l (y - c x_hat)`, so `e' = (A - l c) e`.
- Theorem 9.6: the eigenvalues of `A - l c` are freely assignable iff `(A, c)` is observable; by duality, design `k` for `(A^T, c^T)` and set `l = k^T`.
- Lyapunov observer (Procedure 9.2): `T A - F T = l c` with `(F, l)` controllable, `z' = F z + T b u + l y`, `x_hat = T^{-1} z`.

### 9.4 Feedback from estimated states (slides 36 to 38)
- `u = r - k x_hat`; in `(x, e)` coordinates the closed-loop matrix is `[A - b k, b k; 0, A - l c]`, so `k` and `l` are designed separately (separation property). The error is uncontrollable from `r`, and the transfer function `c (sI - A + b k)^{-1} b` does not show the observer.

### 9.5 to 9.7 Multivariable case (slides 38 to 45)
- `u = r - K x`, `K` is `p x n`; Theorems 9.7 and 9.8 repeat the SISO results for `(A, B)`. The gain has more freedom than needed.
- Lyapunov method (Procedure 9.3): `A T - T F = B K_bar`; `T` is not guaranteed invertible, so retry with another `K_bar` if needed.
- Canonical-form method: transform to the multi-input controllable canonical form (controllability indices, for example `mu_1 = 4`, `mu_2 = 2`) and choose `K_bar` so that the closed loop is block triangular with the desired factors.
- MIMO observer `e' = (A - L C) e` and the separation property carry over unchanged.

## Source notes

The slides carry several slips, kept in the transcription with `<!-- sic -->` markers. The one that changes an answer is Example 9.3 (slide 32): the expansion of `|sI - A_c|` has a sign slip; correctly `Delta_f(s) = s^3 + (8 - k_2) s^2 + (15 - k_1 + k_a) s - k_a`, so `(s + 2)^3` gives `k_1 = -5`. The printed `k_1 = 11` gives `s^3 + 6 s^2 - 4 s + 8`, which is unstable (checked numerically). Others: `A^n b` for `A^{n-1} b` in (4), leading terms `s^n` for `s^{n-1}` in (15) to (17), "x_a = r - y" for `x_a' = r - y` (slide 24), "Figure 8.4(a)" for 8.4(b) (slide 27), and "p x m" for `p x n` in Theorem 9.7.
