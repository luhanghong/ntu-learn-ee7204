# Chapter 6: Time-domain Synthesis of Linear Feedback Systems

Course part: Part I, lecturer Prof. Xie Lihua (School of EEE).

Source: [lecture-07-time-domain-synthesis-of-linear-feedback-systems.pdf](lecture-07-time-domain-synthesis-of-linear-feedback-systems.pdf) (full transcription: [lecture-07-time-domain-synthesis-of-linear-feedback-systems.md](lecture-07-time-domain-synthesis-of-linear-feedback-systems.md)) (25 slides). The slide title reads "Chapter 7"; the 2026 course overview lists it as Chapter 6. The deck ends with an overview of Part I. Companion reading: section 3.4 in [../../03-reading-materials/02-state-space-approach/](../../03-reading-materials/02-state-space-approach/).

## Study summary

### 7.1 to 7.2 State feedback and pole placement
- Control synthesis: find `u` so that the closed loop meets the specifications; the focus is SISO LTI stabilization.
- `u = -Kx + v` gives `x' = (A - BK) x + Bv` and `G_c(s) = C(sI - A + BK)^{-1} B`.
- Specifications from the second-order prototype: overshoot `e^{-pi zeta / sqrt(1 - zeta^2)}`, rise, peak, and settling time; resonance peak, resonance frequency, bandwidth. Place the remaining poles 4 to 6 times farther left than the dominant pair.
- Pole placement procedure: check controllability; compute `Delta(s)` of A and the desired `Delta*(s)`; `K_bar = [a0* - a0, ..., a_{n-1}* - a_{n-1}]` in controllable canonical coordinates; build `P` from `[A^{n-1}b ... Ab b]` and the coefficients; `K = K_bar P^{-1}`. Alternatively, match the coefficients of `det(sI - A + BK)` directly.

### 7.3 Stabilization
- For an uncontrollable system, the Kalman decomposition shows the closed-loop eigenvalues are those of `A11 - B1 K1` plus the fixed eigenvalues of `A22`; the system is stabilizable iff `A22` is Hurwitz.

### 7.4 State observer (Luenberger)
- `x_hat' = A x_hat + Bu + L(y - C x_hat)`; the error obeys `e' = (A - LC) e`.
- Observer poles are freely assignable iff `(A, C)` is observable (by duality, place the poles of `A' - C'L'`); `A - LC` can be made Hurwitz iff `(A, C)` is detectable.

### 7.5 Observer-based feedback
- `u = -K x_hat + v`; in `(x, e)` coordinates the closed-loop matrix is `[A - BK, BK; 0, A - LC]`.
- Separation principle: the closed-loop eigenvalues are those of `A - BK` and `A - LC`, so K and L are designed independently.

### Overview of Part I (final slides)
In the Week 7 lecture (recording 0:54 to 1:02, see [week-07](../../02-lecture-recordings/week-07/README.md)) Prof. Xie read these two slides as the Part I exam scope, and on the last bullet, pole placement, said only to take a look (caption words uncertain).

Descriptions of linear systems, ODE to state space, linearization, solution of state equations, stability (BIBO, Lyapunov, LTI via eigenvalues and the Lyapunov equation, nonlinear via linearization, domain of attraction, global stability), controllability and observability, stabilizability and detectability, Kalman decomposition, pole placement.
