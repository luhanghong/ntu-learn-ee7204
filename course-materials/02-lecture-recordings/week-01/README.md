# Week 1 (11 August 2026): Chapter 1, Introduction to Dynamical Systems

Course part: Part I, lecturer Prof. Xie Lihua (School of EEE).

Recording: Media Gallery entry "26S1-EE7204-Week 1" (3:00:00; the lecture runs 0:00 to about 2:41:30, with a break from about 1:37:20 to 1:51:40). Deck: [lecture-01-02-introduction-to-dynamical-systems.md](../../01-lecture-notes/01-introduction-to-dynamical-systems/lecture-01-02-introduction-to-dynamical-systems.md) (PDF pages are cited as "p. N"). Files in this folder: [week-01-transcript.md](week-01-transcript.md) (what was said), [week-01-screen.md](week-01-screen.md) (what was shown, including all red ink), and the caption attachments [week-01-captions.txt](week-01-captions.txt) and [week-01-captions.json](week-01-captions.json). Times below are recording times.

## Coverage against the notes

| Time | Notes pages | What happened |
| --- | --- | --- |
| 0:00 to 0:10 | none (p. 1 on screen) | Why the course is less analytical than before; the lecturer's research (embodied AI robotics slides, not in the notes); the reading materials shown in File Explorer and Acrobat |
| 0:10 to 0:15 | p. 2 to 4 | Course overview: 13 weeks, Part I in Weeks 1 to 7 (state-space approach), assessment, textbooks |
| 0:15 to 0:26 | p. 5 to 6 | 1.1 Motivation: modeling, analysis, design; state-space vs polynomial approach; why linear systems; feedback |
| 0:26 to 0:50 | p. 7 to 12 | 1.2 and 1.3 Basic concepts: SISO / MIMO, memory, continuous / discrete time, causality, state, lumped vs distributed (delay), superposition, LTI vs LTV |
| 0:50 to 1:10 | p. 13 to 16 | 1.4 Descriptions: zero-input and zero-state response, ODE, impulse response $g(t,\tau)$ and convolution, state-space equations, time invariance, transfer function |
| 1:10 to 1:37 | p. 17 to 22 | Realizations from an ODE or transfer function: Example 1.2 worked in ink, the general companion form, the $m=n$ case, the diagonal form by partial fractions (Example 1.4) |
| 1:52 to 1:56 | p. 23 to 24 | Realization from a block diagram (Example 1.5): one state per first-order block |
| 1:56 to 2:13 | p. 25 to 30 | Transfer function from state space, $C(sI-A)^{-1}B+D$; Example 1.6 with $\det(sI-A)$ and the adjoint matrix; delay is not rational; proper, strictly proper, biproper, improper; poles, zeros, MIMO; MATLAB conversions |
| 2:13 to 2:41 | p. 31 to 36, 38 to 39 | 1.5 Linearization by Taylor expansion; Example 1.7 (satellite), Jacobian set up in ink; Example 1.8 (tunnel-diode circuit) only shown; Acrobat "Section 3.1" (reading material) at the end |

Not covered in Week 1: Example 1.9 (rocket, p. 40 to 42), 1.6 Discrete-time systems (p. 43 to 46), the exercises (p. 47).

## How the lecture builds

1. A system maps inputs to outputs; engineering systems are causal and, here, finite dimensional (lumped).
2. Linear means superposition holds; time invariant means constant coefficients. Total response = zero-input + zero-state.
3. An LTI system has three input-output descriptions (ODE, impulse response, transfer function) and one internal description (state space).
4. Conversions are the working core of the chapter: ODE or transfer function to state space (companion form, diagonal form, block diagram), and state space back to a transfer function through $(sI-A)^{-1}=\mathrm{adj}(sI-A)/\det(sI-A)$. A realization is never unique.
5. Real systems are nonlinear; around an operating point the Taylor expansion gives a linear model $A=\partial f/\partial x$, $B=\partial f/\partial u$ evaluated at $(x_0,u_0)$.

## Pacing and emphasis

- Concepts (p. 5 to 16) took about 55 minutes, conversions (p. 17 to 30) about 50 minutes, linearization (p. 31 to 39) about 28 minutes.
- The red ink marks what the lecturer stressed: the state definition and "once $x(t_0)$ is known" (p. 9), superposition with its equation circled (p. 11), zero-input and zero-state responses (p. 13), the impulse sketch $\delta(t-\tau)\to g(t,\tau)$ and the step $g(t+T,\tau+T)=g(t-\tau,0)$ (p. 14), and the state and output equations (p. 15).
- Worked in ink, beyond the printed slides (see the screen record for the exact ink):
  - Example 1.2: the matrix form $\dot x=\begin{bmatrix}0 & 1\\ -3 & -2\end{bmatrix}x+\begin{bmatrix}0\\ 2\end{bmatrix}u$, $y=\begin{bmatrix}1 & 0\end{bmatrix}x$ (F092 to F095).
  - Partial fractions on $\frac{1}{s^2+3s+2}$: $k_1=\lim_{s\to-2}(s+2)\frac{1}{(s+2)(s+1)}=-1$ (F110 to F113).
  - Example 1.5: the block equations $x_1=\frac{5}{s+4}(u-x_3)$, $x_2=\frac{2}{s+1}(u-x_3)$, $x_3=\frac{1}{s+2}(x_1+x_2)$ (F123).
  - Example 1.6: $sI-A$ and the first-row cofactor expansion of $\det(sI-A)$ (F133, F134); the adjoint entries were spoken (2:04 to 2:06) rather than written in the sampled frames.
  - Delay: $y(t)=u(t-1)\Rightarrow Y(s)=e^{-s}U(s)$, not rational (F141, F142).
  - Taylor: $f(x_0+\delta x)=f(x_0)+\left.\frac{df}{dx}\right|_{x_0}\delta x+\cdots$ (F152 to F155) and the structure of the $6\times6$ Jacobian of Example 1.7 (F167 to F172).

## Exam relevance

What the lecturer said (verbatim lines and context are in the transcript at the given times; collected across weeks on the [exam focus](../../06-study-guides/exam-prep/exam-focus.html#hints) page):

- 0:00:38: on the analysis in his lectures: "But I may not require you to [re?] in exam or in assignment here" (caption words; one word is unclear). The analytical parts are presented as being for interest and for PhD students. Worth checking against the recording.
- 0:09:18: the undergraduate state-space material in the reading list is "the basis" and "the basic requirements" for his part and the exam.
- 0:11:54 to 0:12:49: continuous assessment 40%: Part I has one quiz in the Week 7 lecture hour, about half an hour, on "very basic notions and techniques"; two take-home assignments (one per part); each quiz and assignment 10%; final exam 60%.
- 2:07:24: "In the exam here, we do require you to be able to calculate the inversion for [no?] four by four, up to three by three, but three here, and maybe many zero so it's pretty easy to compute" (caption words; "[no?]" is unclear, and "not four by four, up to three by three" fits the rest). In short: the inverse by adjoint over determinant, up to $3\times3$. Worth checking against the recording.
- 2:40:31: the important thing is to read the reading material "state variable techniques" and the notes; some basic linear algebra is required.

How this week meets the past finals ([05-past-exam-papers](../../05-past-exam-papers/README.md)):

- A realization from a transfer function in controllable canonical form opened 2025-2026 Q2; the hidden pole-zero cancellation there is exactly the "realization is not unique / minimal order" point made at 0:22.
- $C(sI-A)^{-1}B$ with an adjoint of a $3\times3$ matrix appears in 2023-2024 Q3(a) and 2024-2025 Q2(c), which is the skill the 2:07:24 remark names.
- Linearization at an equilibrium opened 2025-2026 Q3(a)(i).

## After this week

- Practise the four conversions on [Chapter 1 study guide](../../06-study-guides/chapters/chapter-01-introduction-to-dynamical-systems.html): companion form, diagonal form, block diagram, $C(sI-A)^{-1}B+D$ with the adjoint by hand.
- Read [state-variable techniques 3.1](../../03-reading-materials/02-state-space-approach/state-variable-techniques-3-1-introduction.md), the reading shown at the end of the lecture.
- Discrete-time systems (p. 43 to 46) and Example 1.9 were left for later weeks or self-study; check the Week 2 summary.
