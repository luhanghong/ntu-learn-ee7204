# Chapter 3: Solution of State-space Equations

Course part: Part I, lecturer Prof. Xie Lihua (School of EEE).

Sources (each with a full transcription in the same-name `.md` file):
- [lecture-04a-solution-of-state-space-equations.pdf](lecture-04a-solution-of-state-space-equations.pdf) (43 slides; titled "Chapter 3 Solution of State-space Equation"). Its numbering matches the 2026 course overview, and it extends Lecture 4 with canonical forms, equivalent time-varying equations, and periodic systems. Treat it as the primary version.
- [lecture-04-state-space-solutions.pdf](lecture-04-state-space-solutions.pdf) (35 slides; titled "Chapter 4 State-space Solutions"). Shorter version of the same material.

Companion reading: section 3.2 in [../../02-reading-materials/02-state-space-approach/](../../02-reading-materials/02-state-space-approach/) and the Laplace transform notes in [../../02-reading-materials/01-laplace-transform/](../../02-reading-materials/01-laplace-transform/).

## Study summary

### LTI continuous-time solution
- Existence and uniqueness for `x' = A(t) x + B(t) u` under integrability conditions (automatically satisfied for LTI).
- `x(t) = e^{A(t-t0)} x(t0) + integral_{t0}^{t} e^{A(t-tau)} B u(tau) dtau`; `y = C x + D u`.
- Three ways to compute `e^{At}`: (1) a polynomial `h(lambda)` matching `e^{lambda t}` on the spectrum of A; (2) Jordan form, `e^{At} = T e^{Jt} T^{-1}`; (3) `e^{At} = L^{-1}[(sI - A)^{-1}]`.
- Modes: entries of `e^{At}` are combinations of `t^k e^{lambda t}`; boundedness and decay depend on eigenvalue real parts and Jordan block sizes. Complex eigenvalues use the real modal form.

### State transition matrix and fundamental matrix
- A fundamental matrix `Psi(t)` solves `Psi' = A Psi` with a nonsingular initial value; `Phi(t, t0) = Psi(t) Psi^{-1}(t0)` is unique and independent of the choice of `Psi`.
- Properties: `Phi(t, t) = I`, `Phi^{-1}(t, t0) = Phi(t0, t)`, `Phi(t2, t0) = Phi(t2, t1) Phi(t1, t0)`, `d/dt Phi(t, t0) = A Phi(t, t0)`.

### Discretization and discrete-time solution
- Zero-order hold with period T: `A_d = e^{AT}`, `B_d = (integral_0^T e^{A tau} dtau) B` (`= A^{-1}(A_d - I) B` when A is nonsingular). MATLAB `c2d`.
- `x(k) = A^k x(0) + sum_{m=0}^{k-1} A^{k-1-m} B u(m)`; modes behave like `k^j lambda^k`.

### Equivalence and canonical forms
- `x_bar = P x` gives `(P A P^{-1}, P B, C P^{-1}, D)` with the same characteristic polynomial and transfer function (algebraic equivalence). Zero-state equivalence (same transfer function) is weaker.
- Companion form from `Q = [b Ab ... A^{n-1} b]`; modal form for complex eigenvalues (MATLAB `canon(..., 'modal')`).

### Linear time-varying systems (Lecture 4a)
- `e^{integral A}` is generally not a solution unless `A(t)` commutes with its integral.
- Fundamental matrix and `Phi(t, t0)` for LTV systems; `x(t) = Phi(t, t0) x0 + integral_{t0}^{t} Phi(t, tau) B(tau) u(tau) dtau`; impulse response matrix `G(t, tau) = C(t) Phi(t, tau) B(tau) + D(t) delta(t - tau)`.
- Example: rocket ascent with mass depletion.
- Equivalent time-varying equations: `A_bar = (P A + P') P^{-1}`; with `P(t) = e^{A0 t} X^{-1}(t)` any LTV system can be transformed to one with a constant `A_bar`.
- Periodic systems `A(t+T) = A(t)`: Floquet decomposition `Phi(t, tau) = P(t) e^{R(t - tau)} P^{-1}(tau)` with T-periodic `P`; `x(t) -> 0` iff all eigenvalues of `e^{RT} = Phi(T, 0)` lie inside the unit disk.

### Exercises in the decks
Oscillator solution, unit-step response by two methods, discretization with `T = 1` and `T = pi`, fundamental and state transition matrices of `x' = [0 1; 0 t] x`.
