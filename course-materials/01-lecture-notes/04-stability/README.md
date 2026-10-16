# Chapter 4: Stability

Course part: Part I, lecturer Prof. Xie Lihua (School of EEE).

Source: [lecture-05-stability.pdf](lecture-05-stability.pdf) (full transcription: [lecture-05-stability.md](lecture-05-stability.md)) (44 slides). The slide title reads "Chapter 5 Stability"; the 2026 course overview lists it as Chapter 4.

## Study summary

### BIBO (input-output) stability
- A SISO LTI system with impulse response `g(t)` is BIBO stable iff `integral_0^inf |g(t)| dt < inf` (Theorem 5.1).
- For a BIBO stable system: a step input gives `y -> g_hat(0) a`; a sinusoid gives `|g_hat(j w0)| sin(w0 t + angle g_hat(j w0))` in steady state.
- A proper rational `g_hat(s)` is BIBO stable iff every pole has a negative real part; a MIMO system iff every entry is.
- Every pole of `G(s) = C(sI - A)^{-1} B + D` is an eigenvalue of A, but not conversely (pole-zero cancellation), so BIBO stability does not imply internal stability.
- Discrete time: absolutely summable `g(k)`; all poles strictly inside the unit circle.

### Internal stability (Lyapunov)
- Equilibrium points; uniqueness of solutions under a Lipschitz condition; shift the equilibrium to the origin.
- Definitions: stable in the sense of Lyapunov, asymptotically stable, uniformly (asymptotically) stable, global.
- Lyapunov direct method (Theorem 5.8): a positive definite, radially unbounded `V(x, t)` whose derivative along trajectories is negative definite gives global uniform asymptotic stability. The condition is sufficient only; `V` acts as a generalized energy function.
- Examples: mass-spring-damper energy; arguing asymptotic stability when `V'` is only negative semidefinite.

### Linear systems
- `x' = A(t) x` is stable iff `||Phi(t, t0)|| <= gamma(t0)`; asymptotically stable iff `Phi(t, t0) -> 0`.
- Uniform exponential stability: `||x(t)|| <= gamma e^{-lambda (t - t0)} ||x0||`; equivalently `integral_tau^t ||Phi(t, sigma)|| dsigma <= beta` when `||A(t)||` is bounded (Theorem 5.9).
- LTI: exponentially stable iff all eigenvalues of A have negative real parts (Theorem 5.10). Stability in the sense of Lyapunov additionally allows imaginary-axis eigenvalues with 1x1 Jordan blocks only.
- Lyapunov equation (Theorem 5.11): A is Hurwitz iff for any `Q > 0` the equation `A'P + PA = -Q` has a unique solution `P = integral_0^inf e^{A't} Q e^{At} dt > 0`.
- LTV: uniform (exponential) stability via `P(t)` with `eta I <= P(t) <= rho I` and `P' + A'P + PA <= -mu I` (Theorems 5.12 and 5.13).

### Nonlinear systems via linearization
- For `w' = f(w)` with Jacobian A at the equilibrium: A Hurwitz gives local exponential stability; an eigenvalue with positive real part gives instability; eigenvalues with zero real part are inconclusive (Theorem 5.14).
- The domain of attraction can be estimated from level sets of `V = x'Px`.

### Discrete time
- `x(k+1) = A x(k)` is asymptotically stable iff all `|lambda_i(A)| < 1` iff `A'PA - P = -Q` has a positive definite solution for any `Q > 0` (Theorem 5.15).

### Summary slide
BIBO vs internal stability; LTI stability via eigenvalues or the Lyapunov equation; LTV via `P' + A'P + PA <= -mu I`; nonlinear via linearization at an equilibrium, plus global stability.

### Exercises in the deck
BIBO stability of given impulse responses, eigenvalue bounds via shifted Lyapunov equations, asymptotic vs BIBO stability of a third-order system.
