# Chapter 1: Introduction to Dynamical Systems

Course part: Part I, lecturer Prof. Xie Lihua (School of EEE).

Source: [lecture-01-02-introduction-to-dynamical-systems.pdf](lecture-01-02-introduction-to-dynamical-systems.pdf) (full transcription: [lecture-01-02-introduction-to-dynamical-systems.md](lecture-01-02-introduction-to-dynamical-systems.md)) (47 slides). The deck opens with the course overview, textbook, and assessment slides (see [../../00-index/key-information.md](../../00-index/key-information.md)). Companion reading: [../../02-reading-materials/03-system-modelling/](../../02-reading-materials/03-system-modelling/) and the block-diagram notes in [../../02-reading-materials/02-state-space-approach/](../../02-reading-materials/02-state-space-approach/).

## Study summary

### 1.1 to 1.3 Basic concepts
- Approaches to linear systems: state-space method and polynomial method (this course focuses on these two). Nonlinear systems are often approximated by linearized models.
- Classifications: SISO / SIMO / MISO / MIMO; static (memoryless) vs dynamic; continuous-time vs discrete-time; causal (output depends only on past and current input); lumped (finite number of state variables) vs distributed (infinite, e.g. input delay `y(t) = u(t-1)`).
- State `x(t0)`: together with `u(t), t >= t0`, it uniquely determines `y(t), t >= t0`.
- Linear system: superposition `L(c1 u1 + c2 u2) = c1 L(u1) + c2 L(u2)`. LTI vs LTV.
- Total response = zero-input response + zero-state response.

### 1.4 Mathematical descriptions
- Input-output description: impulse response `g(t, tau)`; `y(t) = integral g(t, tau) u(tau) dtau`; causal and initially at rest gives `y(t) = integral_{t0}^{t} g(t, tau) u(tau) dtau`; LTI reduces to convolution with `g(t - tau)`. MIMO uses the impulse response matrix `G(t, tau)`.
- Transfer function of an LTI SISO ODE: `g(s) = (b_m s^m + ... + b_0) / (s^n + a_{n-1} s^{n-1} + ... + a_0)`.
- State-space description: `x' = A(t) x + B(t) u`, `y = C(t) x + D(t) u`; LTI when A, B, C, D are constant.

### Obtaining state-space models
- From an ODE or transfer function: choose `x1 = y, x2 = y', ..., xn = y^(n-1)` (companion-form realization); when `m = n`, split off the direct term first.
- Partial fractions with distinct poles give a diagonal realization (`x_i' = lambda_i x_i + k_i u`, `k_i = lim_{s->lambda_i} (s - lambda_i) g(s)`).
- The realization is not unique: any nonsingular `x_bar = P x` gives another one.
- From a block diagram: assign a state to each first-order block output.
- From state space to transfer function: `G(s) = C (sI - A)^{-1} B + D = C adj(sI - A) B / det(sI - A) + D`. MATLAB: `ss2tf`, `tf2ss`, `tf2zp`.
- Properness: proper (`deg D >= deg N`), strictly proper, biproper, improper. Poles, zeros, and blocking zeros for MIMO.

### 1.5 Linearization
- For `x' = h(x, u, t)`, `y = f(x, u, t)` around a nominal trajectory `(x0(t), u0(t))`: `A = dh/dx`, `B = dh/du`, `C = df/dx`, `D = df/du` evaluated on the nominal trajectory (may be time-varying).
- Examples: communication satellite orbit, tunnel-diode circuit (piecewise linear regions), rocket with variable mass.

### 1.6 Discrete-time systems
- `y(k) = sum g(k, m) u(m)`; LTI uses the z-transform `y(z) = g(z) u(z)`.
- State space: `x(k+1) = A x(k) + B u(k)`, `y(k) = C x(k) + D u(k)`; `G(z) = C (zI - A)^{-1} B + D`.
- A unit delay has transfer function `z^{-1}`; unlike the continuous-time delay, it is a lumped system.

### Exercises in the deck
State-space realizations of given ODEs and transfer functions; transfer function of a given state-space model.
