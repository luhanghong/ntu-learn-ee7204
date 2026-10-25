# Chapter 10: Pole Placement and Robust Tracking

Course part: Part II, lecturer Prof. Su Rong (School of EEE).

Source: [lecture-10-pole-placement-and-robust-tracking.pdf](lecture-10-pole-placement-and-robust-tracking.pdf) (full transcription: [lecture-10-pole-placement-and-robust-tracking.md](lecture-10-pole-placement-and-robust-tracking.md)) (28 slides). The first slide reads "Lecture 10". Figure numbers ("Figure 9.1", "Figure 9.2") and the pointer to "Section 9.2.3 of CT Chen" follow C. T. Chen, *Linear System Theory and Design*, Chapter 9. Builds on the state feedback and observers of [Chapter 9](../09-state-feedback-and-state-estimation/README.md).

## Study summary

### 10.1 Control configurations (slides 1 and 2)
- Open loop; unity feedback `u = C(s)[p r - y]`; controller-estimator (plant input-output feedback); two-parameter `u = C_1(s) r - C_2(s) y`.
- Minimum-phase zeros have negative real parts; nonminimum-phase zeros have zero or positive real parts.

### Compensator (Diophantine) equation (slide 3)
- `A(s) D(s) + B(s) N(s) = F(s)`, unknowns `A, B`. Theorem 10.1: solvable for every `F` iff `D` and `N` are coprime (scale the Bezout identity `A_bar D + B_bar N = 1` by `F`).

### 10.2 Unity-feedback pole placement (slides 4 to 9)
- With `g(s) = N/D` and `C(s) = B/A`: `g_c = p B N / (A D + B N)`. Closed-loop poles are the roots of `F = A D + B N`; the compensator adds the zeros of `B`.
- Matching coefficients gives the linear system `[A_0 B_0 A_1 B_1 ... A_m B_m] S_m = [F_0 F_1 ... F_{n+m}]`, where `S_m` stacks shifted coefficient rows of `D` and `N` (size `2(m+1) x (n+m+1)`).
- Full column rank needs `m >= n - 1`; `S_{n-1}` is the (transposed) Sylvester resultant, nonsingular iff `D, N` coprime.
- Theorem 10.2: for a strictly proper coprime plant of degree `n`, any `m >= n - 1` and any `F` of degree `n + m` admit a proper `C = B/A` with `deg A = m` (proper because `A_m D_n = F_{n+m} != 0`); the solution is unique for `m = n - 1` and not unique for `m > n - 1`.
- Step tracking without an internal model: `y(inf) = g_c(0) a`, so set `p = F_0 / (B_0 N_0)`. This depends on exact plant parameters, so it is not robust.

### Robust tracking and disturbance rejection (slides 10 to 20)
- Model the signals: `r = N_r / D_r`, `w = N_w / D_w` with known denominators. `phi(s)` = least common denominator of the unstable poles of `r` and `w` (for example `s` for steps, `s^2 + omega_0^2` for sinusoids).
- Theorem 10.3 (internal model principle): if no root of `phi` is a zero of the plant, then `D phi` and `N` are coprime; solve `A D phi + B N = F` with stable `F` and use `C(s) = B / (A phi)`. Then `y_w = N A phi N_w / (F D_w)` and `e = A D phi N_r / (F D_r)` have only stable poles, so `y -> r` and the disturbance is rejected, robustly (as long as the loop stays stable).
- Example 10.1: `g = (s - 2)/(s^2 - 1)`, step tracking, `phi = s`, `deg A = 2`, five poles at `-2, -2 +- j, -1 +- 2j`.
- Embedding the internal model (Example 10.2): raise `deg A` to `n` and use the free parameter to force `A_0 = 0`, so `1/s` sits inside `B/A` and the compensator is one degree lower.
- Example 10.3: when the plant already contains `1/s`, only the disturbance model `s^2 + 4` goes into `A(s)`; result `C(s) = (4 s^2 + 2 s + 4)/(s^2 + 4)` for `F = (s + 2)(s^2 + 2 s + 2)`.

### Servomechanism problem in state space (slides 21 to 28)
- Plant `x' = A x + B u + E w`, `y = C x + F w`, `p = m`; disturbance model `w' = A_w w` (constant disturbance: `A_w = 0`).
- Observer for the augmented state `[x; w]` with gains `H_1, H_2`; control `u = K_1 x_hat + K_2 w_hat + N r`.
- Separation: the characteristic polynomial is `det[sI - (A + B K_1)]` times the observer-error determinant, so `K_1` and `H_1, H_2` place the poles independently.
- Steady state for step `r_0` and constant `w_0`: choose `N = -[C (A + B K_1)^{-1} B]^{-1}` and `K_2 = N C (A + B K_1)^{-1} E - N F`, then `y(inf) = r_0`.
- `C (A + B K_1)^{-1} B` is invertible iff `[A B; C 0]` is invertible (Theorem 10.4 assumes this, plus controllability for `E = 0` and observability of the augmented plant).

## Source notes

Kept in the transcription with `<!-- sic -->` markers. The one that changes an answer is in Example 10.1: the slide prints `A_1 = 0` and `C(s) = (-96.3 s^2 - 118.7 s - 25)/((s^2 + 127.3) s)`, but the printed linear system gives `A_1 = F_4 = 8`. The correct compensator is therefore `C(s) = (-96.3 s^2 - 118.7 s - 25)/((s^2 + 8 s + 127.3) s)` (checked numerically). Others: "deg F(s) = m" for `n + m` (slide 8), `g(0)` for `g_c(0)` (slide 9), and two slips in (30) on slide 25 (the `-A_w` term is dropped and the `B K_2` entry has the wrong sign; (31) and (33) are right).
