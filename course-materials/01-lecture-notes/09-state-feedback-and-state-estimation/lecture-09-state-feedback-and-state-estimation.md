---
course: 26S1 EE7204 Linear Systems
course_part: "Part II (Prof. Su Rong, School of EEE)"
content_item: "EE7204 Chapter 9: State Feedback and State Estimation"
source_pdf: lecture-09-state-feedback-and-state-estimation.pdf
source_pages: 45
conversion: manual transcription from rendered page images, verified page by page
---

# EE7204 Chapter 9: State Feedback and State Estimation

> Structured transcription of `lecture-09-state-feedback-and-state-estimation.pdf`. The PDF remains the authoritative source for figures and layout. Figures are described in text; equations are typeset in LaTeX. The pdfscreen navigation bar repeated at the bottom of every slide is omitted.

## Page 1

### Lecture 9: State Feedback and State Estimation

### 9.1 State Feedback

Consider a SISO system

$$
\begin{aligned}
\dot{\mathbf{x}}(t) &= \mathbf{A}\mathbf{x}(t) + \mathbf{b}u(t), \quad \mathbf{x} \in \mathbf{R}^n \\
y(t) &= \mathbf{c}\mathbf{x}(t), \quad u, y \in \mathbf{R}
\end{aligned} \tag{1}
$$

State feedback law

$$
u = r - \mathbf{k}\mathbf{x} = r - [k_1, k_2, \cdots, k_n]\mathbf{x} = r - \sum_{i=1}^{n} k_i x_i \tag{2}
$$

> **Figure:** Scanned block diagram with caption "Figure 8.2 State feedback." Input $r$ enters a summing junction (signs $+$ on $r$, $-$ on the feedback path); its output $u$ goes to block $\mathbf{b}$; the output of $\mathbf{b}$ enters a second summing junction (drawn as a circled $+$) whose output $\dot{\mathbf{x}}$ goes to block $\frac{1}{s}$; its output $\mathbf{x}$ goes to block $\mathbf{c}$, whose output is $y$. $\mathbf{x}$ is fed back through block $\mathbf{A}$ into the circled-plus junction, and through block $\mathbf{k}$, whose output $z$ returns to the $-$ input of the first junction. A dashed box encloses the plant ($\mathbf{b}$, the circled-plus junction, $\frac{1}{s}$, $\mathbf{A}$, $\mathbf{c}$).

## Page 2

Closed-loop system

$$
\begin{aligned}
\dot{\mathbf{x}}(t) &= (\mathbf{A} - \mathbf{b}\mathbf{k})\mathbf{x}(t) + \mathbf{b}r(t) \\
y(t) &= \mathbf{c}\mathbf{x}(t)
\end{aligned} \tag{3}
$$

**Theorem 9.1** The pair $(\mathbf{A} - \mathbf{b}\mathbf{k}, \mathbf{b})$, for any $1 \times n$ real constant vector $\mathbf{k}$, is controllable iff $(\mathbf{A}, \mathbf{b})$ is controllable.

The proof follows by realizing that

$$
\begin{aligned}
\mathcal{C}_f &= [\mathbf{b}, (\mathbf{A} - \mathbf{b}\mathbf{k})\mathbf{b}, (\mathbf{A} - \mathbf{b}\mathbf{k})^2\mathbf{b}, \cdots, (\mathbf{A} - \mathbf{b}\mathbf{k})^{n-1}\mathbf{b}] \\
&= [\mathbf{b}, \mathbf{A}\mathbf{b}, \mathbf{A}^2\mathbf{b}, \cdots, \mathbf{A}^n\mathbf{b}] \\
&\quad \times \begin{bmatrix} 1 & -\mathbf{k}\mathbf{b} & -\mathbf{k}(\mathbf{A} - \mathbf{b}\mathbf{k})\mathbf{b} & \cdots & -\mathbf{k}(\mathbf{A} - \mathbf{b}\mathbf{k})^{n-2}\mathbf{b} \\ 0 & 1 & -\mathbf{k}\mathbf{b} & \cdots & -\mathbf{k}(\mathbf{A} - \mathbf{b}\mathbf{k})^{n-2}\mathbf{b} \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & 0 & \cdots & -\mathbf{k}\mathbf{b} \\ 0 & 0 & 0 & \cdots & 1 \end{bmatrix}
\end{aligned} \tag{4}
$$

<!-- sic: the second line ends with A^n b (the last column would be A^{n-1} b), and the last entry of the second row of the matrix repeats the exponent n-2; both as printed -->

The theorem can also be proven by the definition of controllability:

If (1) is controllable, $\exists$ input $u_1(t)$ to transfer from any initial state $\mathbf{x}_0$ to any final state $\mathbf{x}_1$. Now, by choosing $r_1 = u_1 + \mathbf{k}\mathbf{x}$, the input $r_1$ transfers $\mathbf{x}_0$ to $\mathbf{x}_1$.

## Page 3

Note that the external input $r(t)$ controls the state through $u$!

Although controllability is invariant under state feedback, observability is not!

**Example 9.1** Consider

$$
\begin{aligned}
\dot{\mathbf{x}}(t) &= \begin{bmatrix} 1 & 2 \\ 3 & 1 \end{bmatrix}\mathbf{x}(t) + \begin{bmatrix} 0 \\ 1 \end{bmatrix}u(t) \\
y(t) &= \begin{bmatrix} 1 & 2 \end{bmatrix}\mathbf{x}(t)
\end{aligned}
$$

With the control law

$$
u = r - [3 \ \ 1]\mathbf{x}
$$

the closed-loop system becomes

$$
\begin{aligned}
\dot{\mathbf{x}}(t) &= \begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}\mathbf{x}(t) + \begin{bmatrix} 0 \\ 1 \end{bmatrix}u(t) \\
y(t) &= \begin{bmatrix} 1 & 2 \end{bmatrix}\mathbf{x}(t)
\end{aligned}
$$

<!-- sic: the closed-loop input is printed as u(t), not r(t) -->

## Page 4

The controllability matrix is

$$
\mathcal{C}_f = \begin{bmatrix} 0 & 2 \\ 1 & 0 \end{bmatrix}, \quad \text{nonsingular.} \qquad \text{Hence, controllable!}
$$

while the observability matrix is

$$
\mathcal{O}_f = \begin{bmatrix} 1 & 2 \\ 1 & 2 \end{bmatrix}, \quad \text{singular.} \qquad \text{Hence, unobservable!}
$$

What can be achieved by state feedback, given controllability?

--- Arbitrary eigenvalue assignment!

## Page 5

**Example 9.2** Consider a plant described by

$$
\dot{x} = \begin{bmatrix} 1 & 3 \\ 3 & 1 \end{bmatrix}x + \begin{bmatrix} 1 \\ 0 \end{bmatrix}u
$$

Note that the $A$-matrix has characteristic polynomial (CP)

$$
\Delta(s) = (s - 1)^2 - 9 = (s - 4)(s + 2)
$$

which has roots at 4 and -2, and hence is unstable.
Introduce the state feedback $u = r - [k_1 \ \ k_2]x$. Then, the closed-loop system is

$$
\dot{x} = \begin{bmatrix} 1 - k_1 & 3 - k_2 \\ 3 & 1 \end{bmatrix}x + \begin{bmatrix} 1 \\ 0 \end{bmatrix}r
$$

which has the CP

$$
\Delta_f(s) \ = \ (s - 1 + k_1)(s - 1) - 3(3 - k_2) = s^2 + (k_1 - 2)s + (3k_2 - k_1 - 8)
$$

By designing $k_1$ and $k_2$ properly, we can place the closed-loop poles at any locations. For example, if we want to place the closed-loop poles at $-1 \pm j2$. Then, the desired CP is $(s + 1 + j2)(s + 1 - j2) = s^2 + 2s + 5$. By setting

$$
k_1 - 2 = 2, \ \ 3k_2 - k_1 - 8 = 5 \ \Longrightarrow \ k_1 = 4, \ k_2 = 17/3
$$

## Page 6

We now present more systematic approaches for state feedback design.

**Theorem 9.2** Consider the state equation (1) with $n = 4$ and its CP

$$
\Delta(s) = \det(s\mathbf{I} - \mathbf{A}) = s^4 + \alpha_1 s^3 + \alpha_2 s^2 + \alpha_3 s + \alpha_4 \tag{5}
$$

If (1) is controllable, $\exists$ a state transformation $\bar{\mathbf{x}} = \mathbf{P}\mathbf{x}$ with

$$
\mathbf{Q} \triangleq \mathbf{P}^{-1} = [\mathbf{b}, \mathbf{A}\mathbf{b}, \mathbf{A}^2\mathbf{b}, \mathbf{A}^3\mathbf{b}] \begin{bmatrix} 1 & \alpha_1 & \alpha_2 & \alpha_3 \\ 0 & 1 & \alpha_1 & \alpha_2 \\ 0 & 0 & 1 & \alpha_1 \\ 0 & 0 & 0 & 1 \end{bmatrix} \tag{6}
$$

that transforms (1) into the controllable canonical form

$$
\begin{aligned}
\dot{\bar{\mathbf{x}}}(\mathbf{t}) &= \bar{\mathbf{A}}\bar{\mathbf{x}}(\mathbf{t}) + \bar{\mathbf{b}}\mathbf{u}(\mathbf{t}) = \begin{bmatrix} -\alpha_1 & -\alpha_2 & -\alpha_3 & -\alpha_4 \\ 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{bmatrix}\bar{\mathbf{x}} + \begin{bmatrix} 1 \\ 0 \\ 0 \\ 0 \end{bmatrix}\mathbf{u} \\
y(t) &= \bar{\mathbf{c}}\bar{\mathbf{x}}(t) = \begin{bmatrix} \beta_1 & \beta_2 & \beta_3 & \beta_4 \end{bmatrix}
\end{aligned} \tag{7}
$$

<!-- sic: the output line ends with the row vector, without a trailing \bar{x}(t) -->

## Page 7

Furthermore, we have

$$
\bar{\mathbf{A}} = \mathbf{Q}^{-1}\mathbf{A}\mathbf{Q} = \mathbf{P}\mathbf{A}\mathbf{P}^{-1}, \quad \bar{\mathbf{b}} = \mathbf{Q}^{-1}\mathbf{b} = \mathbf{P}\mathbf{b} \quad \bar{\mathbf{c}} = \mathbf{c}\mathbf{Q} = \mathbf{c}\mathbf{P}^{-1}
$$

and the transfer function for both (1) and (7) is

$$
\hat{g}(s) = \frac{\beta_1 s^3 + \beta_2 s^2 + \beta_3 s + \beta_n}{s^4 + \alpha_1 s^3 + \alpha_2 s^2 + \alpha_3 s + \alpha_4} \tag{8}
$$

<!-- sic: the last numerator coefficient is printed beta_n (n = 4 here) -->

*Proof:* Let $\mathcal{C}$ and $\bar{\mathcal{C}}$ be the controllability matrix of (1) and (7), resp. For SISO, both $\mathcal{C}$ and $\bar{\mathcal{C}}$ are square. If (1) is controllable, then $\mathcal{C}$ and $\bar{\mathcal{C}}$ are both nonsingular, and are related by

$$
\bar{\mathcal{C}} = \mathbf{Q}^{-1}\mathcal{C} \ \text{or} \ \bar{\mathcal{C}} = \mathbf{P}\mathcal{C}
$$

Thus, we have

$$
\mathbf{P} = \bar{\mathcal{C}}\mathcal{C}^{-1} \qquad \text{or} \qquad \mathbf{Q} = \mathcal{C}\bar{\mathcal{C}}^{-1} \tag{8a}
$$

The controllability matrix of (7) can be computed as

$$
\bar{\mathcal{C}} = \begin{bmatrix} 1 & -\alpha_1 & \alpha_1^2 - \alpha_2 & -\alpha_1^3 + 2\alpha_1\alpha_2 - \alpha_3 \\ 0 & 1 & -\alpha_1 & \alpha_1^2 - \alpha_2 \\ 0 & 0 & 1 & -\alpha_1 \\ 0 & 0 & 0 & 1 \end{bmatrix}
$$

## Page 8

whose inverse turns out to be

$$
\bar{\mathcal{C}}^{-1} = \begin{bmatrix} 1 & \alpha_1 & \alpha_2 & \alpha_3 \\ 0 & 1 & \alpha_1 & \alpha_2 \\ 0 & 0 & 1 & \alpha_1 \\ 0 & 0 & 0 & 1 \end{bmatrix} \tag{9}
$$

Substituting (9) into (8a) yield (6). Furthermore, straightforward calculation verifies (8). $\square$ <!-- sic: "yield" -->

**Theorem 9.3** If (1) is controllable, then the eigenvalues of $\mathbf{A} - \mathbf{b}\mathbf{k}$ can be arbitrarily assigned by using the state feedback (2), provided that complex conjugate eigenvalues are assigned in pairs.

*Proof:* Use $n = 4$ to illustrate. If (1) is controllable, then it can be transformed into the controllable canonical form (7).

Then, from (8a), we have

$$
u = r - \mathbf{k}\mathbf{x} = r - \mathbf{k}\mathbf{P}^{-1}\bar{\mathbf{x}} \triangleq r - \bar{\mathbf{k}}\bar{\mathbf{x}}
$$

with $\bar{\mathbf{k}} = \mathbf{k}\mathbf{P}^{-1}$.

## Page 9

Then

$$
\mathbf{P}(\mathbf{A} - \mathbf{b}\mathbf{k})\mathbf{P}^{-1} = \bar{\mathbf{A}} - \bar{\mathbf{b}}\bar{\mathbf{k}}
$$

From any desired set of eigenvalues, we can get

$$
\Delta_f(s) = s^4 + \bar{\alpha}_1 s^3 + \bar{\alpha}_2 s^2 + \bar{\alpha}_3 s + \bar{\alpha}_4 \tag{10}
$$

and choose

$$
\bar{\mathbf{k}} = \begin{bmatrix} \bar{\alpha}_1 - \alpha_1 & \bar{\alpha}_2 - \alpha_2 & \bar{\alpha}_3 - \alpha_3 & \bar{\alpha}_4 - \alpha_4 \end{bmatrix} \tag{11}
$$

i.e.,

$$
\mathbf{k} = \begin{bmatrix} \bar{\alpha}_1 - \alpha_1 & \bar{\alpha}_2 - \alpha_2 & \bar{\alpha}_3 - \alpha_3 & \bar{\alpha}_4 - \alpha_4 \end{bmatrix} \bar{\mathcal{C}}\mathcal{C}^{-1} \tag{11a}
$$

## Page 10

Then the closed-loop system becomes

$$
\begin{aligned}
\dot{\bar{\mathbf{x}}}(\mathbf{t}) &= (\bar{\mathbf{A}} - \bar{\mathbf{b}}\bar{\mathbf{k}})\bar{\mathbf{x}}(\mathbf{t}) + \bar{\mathbf{b}}\mathbf{r}(\mathbf{t}) \\
&= \begin{bmatrix} -\bar{\alpha}_1 & -\bar{\alpha}_2 & -\bar{\alpha}_3 & -\bar{\alpha}_4 \\ 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{bmatrix}\bar{\mathbf{x}} + \begin{bmatrix} 1 \\ 0 \\ 0 \\ 0 \end{bmatrix} r \\
y(t) &= \bar{\mathbf{c}}\bar{\mathbf{x}}(t) = \begin{bmatrix} \beta_1 & \beta_2 & \beta_3 & \beta_4 \end{bmatrix}
\end{aligned} \tag{12}
$$

<!-- sic: the output line ends with the row vector, without a trailing \bar{x}(t) -->

which, because of the companion form, has (10) as its characteristic polynomial, and so does $\mathbf{A} - \mathbf{b}\mathbf{k}$ (which is similar to $\bar{\mathbf{A}} - \bar{\mathbf{b}}\bar{\mathbf{k}}$). Hence,

$$
\mathbf{k} = \bar{\mathbf{k}}\mathbf{P} = \bar{\mathbf{k}}\bar{\mathcal{C}}\mathcal{C}^{-1} \tag{13}
$$

This completes the proof. $\square$

*An alternative proof:*

$$
\begin{aligned}
\Delta_f(s) &= \det(s\mathbf{I} - \mathbf{A} + \mathbf{b}\mathbf{k}) = \det\left[(s\mathbf{I} - \mathbf{A})[\mathbf{I} + (s\mathbf{I} - \mathbf{A})^{-1}\mathbf{b}\mathbf{k}]\right] \\
&= \det(s\mathbf{I} - \mathbf{A})\det[\mathbf{I} + (s\mathbf{I} - \mathbf{A})^{-1}\mathbf{b}\mathbf{k}]
\end{aligned}
$$

i.e.,

$$
\Delta_f(s) = \Delta(s)[1 + \mathbf{k}(s\mathbf{I} - \mathbf{A})^{-1}\mathbf{b}]
$$

## Page 11

Thus,

$$
\Delta_f(s) - \Delta(s) = \Delta(s)\mathbf{k}(s\mathbf{I} - \mathbf{A})^{-1}\mathbf{b} = \Delta(s)\bar{\mathbf{k}}(s\mathbf{I} - \bar{\mathbf{A}})^{-1}\bar{\mathbf{b}} \tag{14}
$$

Let $z(t)$ be the output of the feedback gain (as shown in Figure 2), and let

$$
\bar{\mathbf{k}} = [\bar{k}_1, \bar{k}_2, \cdots, \bar{k}_n]
$$

Then, the transfer function from $u$ to $z$ is

$$
\bar{\mathbf{k}}(s\mathbf{I} - \bar{\mathbf{A}})^{-1}\bar{\mathbf{b}} = \frac{\bar{k}_1 s^n + \cdots + \bar{k}_{n-1}s + \bar{k}_n}{\Delta(s)} \tag{15}
$$

and the transfer function from $u$ to $y$ is

$$
\bar{\mathbf{c}}(s\mathbf{I} - \bar{\mathbf{A}})^{-1}\bar{\mathbf{b}} = \frac{\bar{\beta}_1 s^n + \cdots + \bar{\beta}_{n-1}s + \bar{\beta}_n}{\Delta(s)}
$$

Substituting (15), (5) and (10) into (14) gives

$$
(\bar{\alpha}_1 - \alpha_1)s^n + \cdots + (\bar{\alpha}_{n-1} - \alpha_{n-1})s + (\bar{\alpha}_n - \alpha_n) = \bar{k}_1 s^n + \cdots + \bar{k}_{n-1}s + \bar{k}_n
$$

i.e., (11).

<!-- sic: the leading terms on this page are printed with s^n (degree n) rather than s^{n-1}; "Figure 2" refers to the diagram captioned Figure 8.2 on page 1 -->

## Page 12

Comparing the transfer functions of the open loop $(\mathbf{A}, \mathbf{b}, \mathbf{c})$ and the closed-loop $(\mathbf{A} - \mathbf{b}\mathbf{k}, \mathbf{b}, \mathbf{c})$

$$
\hat{g}(s) = \frac{\beta_1 s^n + \cdots + \beta_{n-1}s + \beta_n}{s^n + \alpha_1 s^{n-1} + \cdots + \alpha_{n-1}s + \alpha_n} \tag{16}
$$

$$
\hat{g}_f(s) = \frac{\beta_1 s^n + \cdots + \beta_{n-1}s + \beta_n}{s^n + \bar{\alpha}_1 s^{n-1} + \cdots + \bar{\alpha}_{n-1}s + \bar{\alpha}_n} \tag{17}
$$

<!-- sic: the numerators are printed with leading term beta_1 s^n, not beta_1 s^{n-1} -->

Hence,
State feedback affects only the poles of the system!
State feedback has no effect on the zeros of the system!
Unobservability results if pole-zero cancellation in $\hat{g}_f(s)$!

There are various formula for calculating the feedback gain for pole-placement: <!-- sic: "formula" -->

**Ackermann's Formula**

$$
\mathbf{k} = \begin{bmatrix} 0 & 0 & \cdots & 0 & 1 \end{bmatrix} \begin{bmatrix} \mathbf{b}, & \mathbf{A}\mathbf{b}, & \cdots, & \mathbf{A}^{n-1}\mathbf{b} \end{bmatrix}^{-1} \phi(\mathbf{A})
$$

where

$$
\phi(\mathbf{A}) = \mathbf{A}^n + \bar{\alpha}_1\mathbf{A}^{n-1} + \bar{\alpha}_2\mathbf{A}^{n-2} + \cdots + \bar{\alpha}_n\mathbf{I}
$$

## Page 13

**Diagonal Canonical Form Formula**

If the desired eigenvalues $\mu_1, \ \mu_2, \ \cdots, \ \mu_n$ of the closed-loop system are all distinct, then

$$
\mathbf{k} = \begin{bmatrix} 1 & 1 & \cdots & 1 & 1 \end{bmatrix} \begin{bmatrix} \xi_1, & \xi_2, & \cdots, & \xi_n \end{bmatrix}^{-1}
$$

where $n \times 1$ vectors $\xi_1, \xi_2, \cdots, \xi_n$ are given by

$$
\xi_i = (\mathbf{A} - \mu_i\mathbf{I})^{-1}\mathbf{b}, \quad i = 1, 2, \cdots, n
$$

with $\mu_i$'s the desired eigenvalues of the closed-loop system.

Note that $\xi_i$'s are just eigenvectors of the closed-loop system matrix $\mathbf{A} - \mathbf{b}\mathbf{k}$, i.e.,

$$
(\mathbf{A} - \mathbf{b}\mathbf{k})\xi_i = \mu_i\xi_i
$$

Note: This formula applies only when the desired eigenvalues are all distinct; and $\xi_i$'s and $\mu_i$'s can be complex.

## Page 14

Of course, when calculating by hand, one would use a more direct approach, instead of these formulae:

Desired Characteristic Polynomial =

$$
\Delta_f(s) = s^n + \bar{\alpha}_1 s^{n-1} + \bar{\alpha}_2 s^{n-2} + \cdots + \bar{\alpha}_{n-1}s + \bar{\alpha}_n
$$

Actual Characteristic Polynomial =

$$
\det[s\mathbf{I} - (\mathbf{A} - bk)]
$$

Then, equating coefficients of like powers of $s$ in the above, we get $n$ equations in $n$ unknowns.

Solve these $n$ equations to get $\mathbf{k} = [k_1, \ k_2, \ \cdots, \ k_n]$.

## Page 15

**Preferred Region for Eigenvalues:**

> **Figure:** Scanned figure with caption "Figure 8.3 Desired eigenvalue location." Two panels.
> (a): the $s$-plane with axes "Re $s$" and "Im $s$" and origin labeled 0. Two straight lines run from the origin into the left half-plane, symmetric about the real axis, bounding a sector (the upper line is hatched on its outer side); the angle at the origin is marked $\theta$; a dashed vertical line lies at distance $\sigma$ left of the imaginary axis (marked by arrows and $\sigma$ below the axis); a dashed circle of radius $r$ is centered at the origin (label $r$ on the imaginary axis). The label C sits in the left part of the sector.
> (b): the $z$-plane with axes "Re $z$" and "Im $z$"; a solid unit circle with points labeled 1 (on the imaginary axis), $-1$ and 1 (on the real axis); a dashed circle of radius $e^{-\sigma}$ (arrow label $e^{-\sigma}$); a hatched heart-shaped (cardioid-like) closed region touching the point 1.

Let the desired eigenvalues be of the form

$$
s = -\zeta\omega_n \pm j\omega_n\sqrt{1 - \zeta^2}
$$

Then

$$
\sigma = \zeta\omega_n, \qquad r = \omega_n
$$

## Page 16

NOTE:

- Absolute Stability $\sigma$: the larger the $|\sigma|$, the larger the actuating signal (control $u$).
- Good damping range: around 0.7.
- Pole-clustering usually results in slow response and large $u$.
  Can place eigenvalues evenly on circle of radius $r$ inside the region.
- Radius $r$: the larger the radius $r$, the larger the actuating signal.

## Page 17

**Solving the Lyapunov Equation**

Consider controllable $(\mathbf{A}, \mathbf{b})$ with $\mathbf{A} \in \mathbf{R}^{n \times n}$ and $\mathbf{b} \in \mathbf{R}^{n \times 1}$. The following method of eigenvalue assignment is applicable when the selected eigenvalues DO NOT contain any eigenvalues of $\mathbf{A}$.

<u>Procedure 9.1</u>

1. Select an $n \times n$ matrix $\mathbf{F}$ that has the set of desired eigenvalues (which does not contain any eigenvalues of $\mathbf{A}$).
2. Select an arbitrary $\bar{\mathbf{k}} \in \mathbf{R}^{1 \times n}$ such that $(\mathbf{F}, \bar{\mathbf{k}})$ is observable.
3. Solve the unique $\mathbf{T}$ in the Lyapunov equation $\mathbf{A}\mathbf{T} - \mathbf{T}\mathbf{F} = \mathbf{b}\bar{\mathbf{k}}$.
4. Computer the feedback gain $\mathbf{k} = \bar{\mathbf{k}}\mathbf{T}^{-1}$. <!-- sic: "Computer" -->

**Justification:** If $\mathbf{T}$ is nonsingular, then $\bar{\mathbf{k}} = \mathbf{k}\mathbf{T}$, and

$$
\begin{aligned}
\mathbf{A}\mathbf{T} - \mathbf{T}\mathbf{F} = \mathbf{b}\bar{\mathbf{k}} \quad &\Longrightarrow \quad (\mathbf{A} - \mathbf{b}\mathbf{k})\mathbf{T} = \mathbf{T}\mathbf{F} \\
&\qquad \text{or} \qquad (\mathbf{A} - \mathbf{b}\mathbf{k}) = \mathbf{T}\mathbf{F}\mathbf{T}^{-1}
\end{aligned}
$$

So $(\mathbf{A} - \mathbf{b}\mathbf{k})$ and $\mathbf{F}$ have the same set of eigenvalues.

Why $\mathbf{F}$ and $\mathbf{A}$ can not have common eigenvalues?

## Page 18

Consider Lyapunov equation

$$
\mathbf{A}\mathbf{M} + \mathbf{M}\mathbf{B} = \mathbf{C} \quad \text{or } \mathcal{A}(\mathbf{M}) = \mathbf{C} \text{ with } \mathcal{A}(\mathbf{M}) \triangleq \mathbf{A}\mathbf{M} + \mathbf{M}\mathbf{B}
$$

where $\mathbf{A} \in \mathbf{R}^{n \times n}$, $\mathbf{B} \in \mathbf{R}^{m \times m}$, and $\mathbf{C}$, $\mathbf{M} \in \mathbf{R}^{n \times m}$. We can also consider $\mathcal{A} : \mathbf{R}^{n \times m} \to \mathbf{R}^{n \times m}$, or simply $\mathcal{A} : \mathbf{R}^{nm} \to \mathbf{R}^{nm}$.
Then $\mathcal{A}$ has $nm$ eigenvalues, and $\eta$ is an eigenvalue of $\mathcal{A}$ if

$$
\mathcal{A}(\mathbf{M}) = \eta\mathbf{M}, \quad \text{for some } \mathbf{M} \ne 0, \mathbf{M} \in \mathbf{R}^{nm}
$$

Suppose that
$\lambda_i, i = 1, 2, \cdots, n$ are the eigenvalues of $\mathbf{A}$, and
$\mu_j, j = 1, 2, \cdots, m$ are eigenvalues of $\mathbf{B}$.
Namely,
$\exists \mathbf{x}_i \in \mathbf{R}^{n \times 1}, \mathbf{x}_i \ne 0$, such that $\mathbf{A}\mathbf{x}_i = \lambda_i\mathbf{x}_i$, and
$\exists \mathbf{y}_j \in \mathbf{R}^{1 \times n}, \mathbf{y}_j \ne 0$, such that $\mathbf{y}_j\mathbf{B} = \mu_j\mathbf{y}_j$. <!-- sic: y_j printed in R^{1 x n} although B is m x m -->
Then $\eta_k = \lambda_i + \mu_j, i = 1, 2, \cdots, n; j = 1, 2, \cdots, m; k = 1, 2, \cdots, nm$, are the eigenvalues of $\mathcal{A}$:

$$
\mathcal{A}(\mathbf{x}_i\mathbf{y}_j) = \mathbf{A}\mathbf{x}_i\mathbf{y}_j + \mathbf{x}_i\mathbf{y}_j\mathbf{B} = \lambda_i\mathbf{x}_i\mathbf{y}_j + \mathbf{x}_i\mathbf{y}_j\mu_j = (\lambda_i + \mu_j)\mathbf{x}_i\mathbf{y}_j
$$

## Page 19

Furthermore, $\det\mathcal{A} = \Pi_{k=1}^{nm}\eta_k$. Hence, $\mathcal{A}$ is nonsingular if $\eta_k = \lambda_i + \mu_j \ne 0$, in which case, $\mathcal{A}(\mathbf{M}) = \mathbf{C}$ has a unique solution.

Therefore, $\mathbf{A}\mathbf{T} - \mathbf{T}\mathbf{F} = \mathbf{b}\bar{\mathbf{k}}$ has a unique solution $T$ if $\mathbf{A}$ and $\mathbf{F}$ have no common eigenvalues.

Is the solution $\mathbf{T}$ nonsingular? $\qquad$ Yes, under certain conditions!

**Theorem 9.4** If $\mathbf{A}$ and $\mathbf{F}$ have no eigenvalues in common, then the unique soultion $\mathbf{T}$ of $\mathbf{A}\mathbf{T} - \mathbf{T}\mathbf{F} = \mathbf{b}\bar{\mathbf{k}}$ is nonsingular iff $(\mathbf{A}, \mathbf{b})$ is controllable and $(\mathbf{F}, \bar{\mathbf{k}})$ is observable. <!-- sic: "soultion" -->

*Proof* Take $n = 4$. Let

$$
\Delta(s) \triangleq \det(s\mathbf{I} - \mathbf{A}) = s^4 + \alpha_1 s^3 + \alpha_2 s^2 + \alpha_3 s + \alpha_4 \tag{20}
$$

$$
\Delta(\mathbf{A}) = \mathbf{A}^4 + \alpha_1\mathbf{A}^3 + \alpha_2\mathbf{A}^2 + \alpha_3\mathbf{A} + \alpha_4\mathbf{I} = \mathbf{0}
$$

$$
\Delta(\mathbf{F}) = \mathbf{F}^4 + \alpha_1\mathbf{F}^3 + \alpha_2\mathbf{F}^2 + \alpha_3\mathbf{F} + \alpha_4\mathbf{I} \tag{21}
$$

If $\bar{\lambda}_i$ is an eigenvalue of $\mathbf{F}$, then $\Delta(\bar{\lambda}_i)$ is an eigenvalue of $\Delta(\mathbf{F})$, and

$$
\det[\Delta(\mathbf{F})] = \prod_{i=1}^{n}\Delta(\bar{\lambda}_i)
$$

## Page 20

Since $\mathbf{A}$ and $\mathbf{F}$ have no eigenvalues in common, we have

$$
\Delta(\bar{\lambda}_i) \ne 0, \qquad \text{for all eigenvalues } \bar{\lambda}_i \text{ of } \mathbf{F}
$$

Hence, $\Delta(\mathbf{F})$ is nonsingular. Note that

$$
\begin{aligned}
\mathbf{A}\mathbf{T} - \mathbf{T}\mathbf{F} &= \mathbf{b}\bar{\mathbf{k}}, \qquad \qquad \mathbf{A}\mathbf{T} = \mathbf{T}\mathbf{F} + \mathbf{b}\bar{\mathbf{k}} \\
\mathbf{A}^2\mathbf{T} - \mathbf{T}\mathbf{F}^2 &= \mathbf{A}(\mathbf{T}\mathbf{F} + \mathbf{b}\bar{\mathbf{k}}) - \mathbf{T}\mathbf{F}^2 = \mathbf{A}\mathbf{b}\bar{\mathbf{k}} + (\mathbf{A}\mathbf{T} - \mathbf{T}\mathbf{F})\mathbf{F} \\
&= \mathbf{A}\mathbf{b}\bar{\mathbf{k}} - \mathbf{b}\bar{\mathbf{k}}\mathbf{F}
\end{aligned}
$$

<!-- sic: the last line is printed with a minus sign; the list below gives A b kbar + b kbar F -->

Proceeding forward, we have

$$
\begin{aligned}
\mathbf{A}^0\mathbf{T} - \mathbf{T}\mathbf{F}^0 &= \mathbf{0} \\
\mathbf{A}\mathbf{T} - \mathbf{T}\mathbf{F} &= \mathbf{b}\bar{\mathbf{k}} \\
\mathbf{A}^2\mathbf{T} - \mathbf{T}\mathbf{F}^2 &= \mathbf{A}\mathbf{b}\bar{\mathbf{k}} + \mathbf{b}\bar{\mathbf{k}}\mathbf{F} \\
\mathbf{A}^3\mathbf{T} - \mathbf{T}\mathbf{F}^3 &= \mathbf{A}^2\mathbf{b}\bar{\mathbf{k}} + \mathbf{A}\mathbf{b}\bar{\mathbf{k}}\mathbf{F} + \mathbf{b}\bar{\mathbf{k}}\mathbf{F}^2 \\
\mathbf{A}^4\mathbf{T} - \mathbf{T}\mathbf{F}^4 &= \mathbf{A}^3\mathbf{b}\bar{\mathbf{k}} + \mathbf{A}^2\mathbf{b}\bar{\mathbf{k}}\mathbf{F} + \mathbf{A}\mathbf{b}\bar{\mathbf{k}}\mathbf{F}^2 + \mathbf{b}\bar{\mathbf{k}}\mathbf{F}^3
\end{aligned}
$$

Multiplying $\alpha_4$, $\alpha_3$, $\alpha_2$, $\alpha_1$ and $1$, resp., into the above equations and sum them up, we have

## Page 21

$$
\begin{aligned}
\text{LHS} &= \Delta(\mathbf{A})\mathbf{T} - \mathbf{T}\Delta(\mathbf{F}) = -\mathbf{T}\Delta(\mathbf{F}) \\
\text{RHS} &= [\mathbf{b}, \mathbf{A}\mathbf{b}, \mathbf{A}^2\mathbf{b}, \mathbf{A}^3\mathbf{b}] \begin{bmatrix} \alpha_3 & \alpha_2 & \alpha_1 & 1 \\ \alpha_2 & \alpha_1 & 1 & 0 \\ \alpha_1 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \end{bmatrix} \begin{bmatrix} \bar{\mathbf{k}} \\ \bar{\mathbf{k}}\mathbf{F} \\ \bar{\mathbf{k}}\mathbf{F}^2 \\ \bar{\mathbf{k}}\mathbf{F}^3 \end{bmatrix}
\end{aligned} \tag{22}
$$

As $\Delta(\mathbf{F})$ is nonsingular, we have that $\mathbf{T}$ is nonsingular iff $(\mathbf{A}, \mathbf{b})$ is controllable and $(\mathbf{F}, \bar{\mathbf{k}})$ is observable. $\square$

Therefore, we can select $\mathbf{F}$ to have the desired e-values and e-vector structures (so long as $\mathbf{F}$ and $\mathbf{A}$ have no common e-values), and select $\bar{\mathbf{k}}$ with $(\mathbf{F}, \bar{\mathbf{k}})$ observable, then the solution $\mathbf{T}$ of $\mathbf{A}\mathbf{T} - \mathbf{T}\mathbf{F} = \mathbf{b}\bar{\mathbf{k}}$ is unique and nonsingular, and the feedback gain

$$
\mathbf{k} = \bar{\mathbf{k}}\mathbf{T}^{-1}
$$

with $\mathbf{A} - \mathbf{b}\mathbf{k}$ similar to $\mathbf{F}$ (hence have the same e-values).

## Page 22

### 9.2 Regulation and Tracking

Consider the feedback system shown in Fig. 8.2. *Regulation*: When $r = 0$, the response of the system is caused by nonzero initial condition.

$$
y(t) = \mathbf{c}e^{(\mathbf{A} - \mathbf{b}\mathbf{k})t}\mathbf{x}(0)
$$

The problem is to find a state feedback so that the response will die out at a desired rate. This is called a *regulation problem*. That is to say, we need to find a state feedback to stabilize the system.
(*Asymptotic*) *Tracking*: Stabilize the system when $r$ (the set point) is constant $\ne 0$ and further, $y(t)$ approaches $r$ when $t \to \infty$.

*Servomechanism*: Tracking time-varying reference signal $r(t)$.

## Page 23

> **Figure:** Scanned figure with caption "Figure 8.4 (a) State feedback with internal model. (b) Interchange of two summers. (c) Transfer-function block diagram."
> (a): $r$ enters a summing junction (signs $+$ on $r$, $-$ on the feedback of $y$); its output $\dot{x}_a$ goes to block $\frac{1}{s}$, output $x_a$, then to block $k_a$, output $v$. $v$ enters a second summing junction ($+$), whose other input ($+$) is the output of block $\mathbf{k}$; its output $u$ enters a third summing junction ($+$) together with the disturbance $w$ entering from above ($+$); its output $\bar{u}$ goes to block $\mathbf{b}$, then to a fourth summing junction ($+$) whose output $\dot{\mathbf{x}}$ goes to an integrator block $\int$ with output $\mathbf{x}$; $\mathbf{x}$ goes to block $\mathbf{c}$ with output $y$. $\mathbf{x}$ is fed back through block $\mathbf{A}$ into the fourth junction ($+$) and into block $\mathbf{k}$. $y$ is fed back to the $-$ input of the first junction.
> (b): $v$ enters a summing junction ($+$) together with $w$ from above ($+$); its output $\bar{v}$ enters a second summing junction ($+$) together with $\mathbf{kx}$ from below ($+$); the output is $\bar{u}$.
> (c): $r$ enters a summing junction ($+$, with $-$ on the feedback of $y$); its output goes to block $\frac{k_a}{s}$ with output $v$; $v$ enters a summing junction ($+$) together with $w$ from above ($+$); its output $\bar{v}$ goes to block $\hat{\bar{g}}(s)$ with output $y$, which is fed back to the $-$ input of the first junction.

## Page 24

#### 9.2.1 Robust Tracking and Disturbance Rejection

Consider

$$
\begin{aligned}
\dot{\mathbf{x}}(t) &= \mathbf{A}\mathbf{x}(t) + \mathbf{b}u(t) + \mathbf{b}w(t), \quad \mathbf{x} \in \mathbf{R}^n \\
y(t) &= \mathbf{c}\mathbf{x}(t), \quad u, w, y \in \mathbf{R}
\end{aligned} \tag{26}
$$

where $w$ is the disturbance.

**Objective:** Make $y(t)$ track asymptotically any step reference $r$, in the presence of disturbance $w$ and plant parameter variations.
In order to eliminate steady-state tracking error (for constant $r$), integral action on tracking error $x_a = r - y$ is introduced as shown in Figure 8.4. <!-- sic: "x_a = r - y" as printed; (27) and Figure 8.4 give \dot{x}_a = r - y -->
That is,

$$
\dot{x}_a = r - y = r - \mathbf{c}\mathbf{x} \tag{27}
$$

$$
u = \begin{bmatrix} \mathbf{k} & k_a \end{bmatrix} \begin{bmatrix} \mathbf{x} \\ x_a \end{bmatrix} \tag{28}
$$

The complete augmented system is

$$
\begin{aligned}
\begin{bmatrix} \dot{\mathbf{x}} \\ \dot{x}_a \end{bmatrix} &= \begin{bmatrix} \mathbf{A} + \mathbf{b}\mathbf{k} & \mathbf{b}k_a \\ -\mathbf{c} & 0 \end{bmatrix} \begin{bmatrix} \mathbf{x} \\ x_a \end{bmatrix} + \begin{bmatrix} \mathbf{0} \\ 1 \end{bmatrix} r + \begin{bmatrix} \mathbf{b} \\ 0 \end{bmatrix} w \\
y &= \begin{bmatrix} \mathbf{c} & 0 \end{bmatrix} \begin{bmatrix} \mathbf{x} \\ x_a \end{bmatrix}
\end{aligned} \tag{29}
$$

## Page 25

**Theorem 9.5** If $(\mathbf{A}, \mathbf{b})$ is controllable and if $\hat{g}(s) = \mathbf{c}(s\mathbf{I} - \mathbf{A})^{-1}\mathbf{b}$ has no zero at $s = 0$, then all eigenvalues of $\begin{bmatrix} \mathbf{A} + \mathbf{b}\mathbf{k} & \mathbf{b}k_a \\ -\mathbf{c} & 0 \end{bmatrix}$ can be arbitrarily assigned by selecting a feedback gain $\begin{bmatrix} \mathbf{k} & k_a \end{bmatrix}$.

*Proof:* Need to show that $\left(\begin{bmatrix} \mathbf{A} & \mathbf{0} \\ -\mathbf{c} & 0 \end{bmatrix}, \begin{bmatrix} \mathbf{b} \\ 0 \end{bmatrix}\right)$ is controllable. Take $n = 4$ and assume $\mathbf{A}$, $\mathbf{b}$ and $\mathbf{c}$ are in controllable canonical form.

$$
\begin{aligned}
\bar{\mathcal{C}} &= \begin{bmatrix} \mathbf{b} & \mathbf{A}\mathbf{b} & \mathbf{A}^2\mathbf{b} & \mathbf{A}^3\mathbf{b} & \mathbf{A}^4\mathbf{b} \\ 0 & -\mathbf{c}\mathbf{b} & -\mathbf{c}\mathbf{A}\mathbf{b} & -\mathbf{c}\mathbf{A}^2\mathbf{b} & -\mathbf{c}\mathbf{A}^3\mathbf{b} \end{bmatrix} \\
&= \begin{bmatrix} 1 & -\alpha_1 & \alpha_1^2 - \alpha_2 & -(\alpha_1^2 - \alpha_2)\alpha_1 + \alpha_1\alpha_2 - \alpha_3 & \bar{\mathcal{C}}_{1,5} \\ 0 & 1 & -\alpha_1 & \alpha_1^2 - \alpha_2 & \bar{\mathcal{C}}_{1,4} \\ 0 & 0 & 1 & -\alpha_1 & \bar{\mathcal{C}}_{2,4} \\ 0 & 0 & 0 & 1 & -\alpha_1 \\ 0 & -\beta_1 & \beta_1\alpha_1 - \beta_2 & -(\beta_1\alpha_1 - \beta_2)\alpha_1 + \beta_1\alpha_2 - \beta_3 & \bar{\mathcal{C}}_{5,5} \end{bmatrix}
\end{aligned}
$$

where

$$
\bar{\mathcal{C}}_{5,5} = (\beta_1\alpha_1 - \beta_2)(\alpha_1^2 - \alpha_2) - (\beta_1\alpha_2 - \beta_3)\alpha_1 + \beta_1\alpha_3 - \beta_4
$$

## Page 26

Adding to the last row: $\beta_1 \times$ row 2, $\beta_2 \times$ row 3, and $\beta_3 \times$ row 4, we have

$$
\begin{bmatrix} 1 & -\alpha_1 & \alpha_1^2 - \alpha_2 & -(\alpha_1^2 - \alpha_2)\alpha_1 + \alpha_1\alpha_2 - \alpha_3 & \bar{\mathcal{C}}_{1,5} \\ 0 & 1 & -\alpha_1 & \alpha_1^2 - \alpha_2 & \bar{\mathcal{C}}_{1,4} \\ 0 & 0 & 1 & -\alpha_1 & \bar{\mathcal{C}}_{2,4} \\ 0 & 0 & 0 & 1 & -\alpha_1 \\ 0 & 0 & 0 & 0 & -\beta_4 \end{bmatrix} \tag{31}
$$

which is nonsingular iff $\beta_4 \ne 0$.

Note that $\beta_4 \ne 0$ is exactly the condition that the plant has no zero at $s = 0$. Hence, $\left(\begin{bmatrix} \mathbf{A} & \mathbf{0} \\ -\mathbf{c} & 0 \end{bmatrix}, \begin{bmatrix} \mathbf{b} \\ 0 \end{bmatrix}\right)$ is controllable, and Theorem 9.5 follows from Theorem 9.3. The proof is complete. $\square$

## Page 27

The controllability of $\left(\begin{bmatrix} \mathbf{A} & \mathbf{0} \\ -\mathbf{c} & 0 \end{bmatrix}, \begin{bmatrix} \mathbf{b} \\ 0 \end{bmatrix}\right)$ can also be deduced from pole-zero cancellation.
If there is a zero at $s = 0$, then there will be pole-zero cancellation with the integrator in Figure 8.4, hence, losing controllability.
If no zero at $s = 0$, then no cancellation. Hence controllable.
Let the desired characteristic polynomial for (29) be $\Delta_f(s)$. Then

$$
\Delta_f(s) = \det\begin{bmatrix} s\mathbf{I} - \mathbf{A} - \mathbf{b}\mathbf{k} & -\mathbf{b}k_a \\ \mathbf{c} & s \end{bmatrix}, \qquad \text{of degree } n + 1 \tag{32}
$$

Now we show output $y$ will track asymptotically and robustly any step reference $r(t) = a$, and reject any step disturbance with unknown magnitude.
We modify the block diagram as shown in Figure 8.4(a). Then the transfer function from $\bar{v}$ to $y$ is <!-- sic: "Figure 8.4(a)"; the modified diagram with the two summers interchanged is Figure 8.4(b) -->

$$
T_{y\bar{v}}(s) \triangleq \hat{\bar{g}}(s) \triangleq \frac{\bar{N}(s)}{\bar{D}(s)} \triangleq \mathbf{c}(s\mathbf{I} - \mathbf{A} - \mathbf{b}\mathbf{k})^{-1}\mathbf{b} \tag{33}
$$

with

$$
\bar{D}(s) = \det(s\mathbf{I} - \mathbf{A} - \mathbf{b}\mathbf{k})
$$

Hence, we have Figure 8.4(c).

## Page 28

Next, we link $\Delta_f(s)$ in (32) to $\hat{\bar{g}}(s)$ in (33).
Note that

$$
\begin{aligned}
&\begin{bmatrix} \mathbf{I} & \mathbf{0} \\ -\mathbf{c}(s\mathbf{I} - \mathbf{A} - \mathbf{b}\mathbf{k})^{-1} & 1 \end{bmatrix} \begin{bmatrix} (s\mathbf{I} - \mathbf{A} - \mathbf{b}\mathbf{k}) & -\mathbf{b}k_a \\ \mathbf{c} & s \end{bmatrix} \\
&= \begin{bmatrix} (s\mathbf{I} - \mathbf{A} - \mathbf{b}\mathbf{k}) & -\mathbf{b}k_a \\ 0 & s + \mathbf{c}(s\mathbf{I} - \mathbf{A} - \mathbf{b}\mathbf{k})^{-1}\mathbf{b}k_a \end{bmatrix}
\end{aligned}
$$

Taking the determinant and using (32) and (33), we have

$$
1 \cdot \Delta_f(s) = \bar{D}(s)\left(s + \frac{\bar{N}(s)}{\bar{D}(s)}k_a\right)
$$

hence

$$
\Delta_f(s) = s\bar{D}(s) + k_a\bar{N}(s)
$$

From Figure 8.4(c), we have

$$
T_{yw}(s) = \frac{\frac{\bar{N}(s)}{\bar{D}(s)}}{1 + \frac{k_a\bar{N}(s)}{s\bar{D}(s)}} = \frac{s\bar{N}(s)}{s\bar{D}(s) + k_a\bar{N}(s))} = \frac{s\bar{N}(s)}{\Delta_f(s)}
$$

<!-- sic: unbalanced closing parenthesis in the middle denominator -->

## Page 29

For any constant disturbance $w(t) = \bar{w}$,

$$
y(s) = T_{yw}(s)w(s) = \frac{s\bar{N}(s)}{\Delta_f(s)}\frac{\bar{w}}{s} = \frac{\bar{w}\bar{N}(s)}{\Delta_f(s)} \tag{34}
$$

Given that $\Delta_f(s)$ is stable, the response $y$ due to $w(t) = \bar{w}$ becomes 0 when $t \to \infty$, even when there are parameter variations in $k_a$ and in the plant.
Finally,

$$
\hat{g}_{yr}(s) = \frac{\frac{k_a}{s}\frac{\bar{N}(s)}{\Delta_f(s)}}{1 + \frac{k_a}{s}\frac{\bar{N}(s)}{\Delta_f(s)}} = \frac{k_a\bar{N}(s)}{s\bar{D}(s) + k_a\bar{N}(s)} = \frac{k_a\bar{N}(s)}{\Delta_f(s)}
$$

<!-- sic: the inner fractions of the first expression are printed N(s)/Delta_f(s); the next step requires Nbar(s)/Dbar(s) -->

In steady state, we have the DC gain

$$
\hat{g}_{yr}(0) = \frac{k_a\bar{N}(0)}{0 \cdot \bar{D}(0) + k_a\bar{N}(0)} = 1 \tag{35}
$$

so long as
$\bar{N}(0) \ne 0$ $\quad$ (since plant has no zero at $s = 0$), and
$k_a \ne 0$ $\quad$ (since the closed-loop poles (i.e. $\Delta_f(s)$) are all stable).
This completes the proof. $\square$

## Page 30

*Internal Model Principle:* The integrator in the control loop in Figure 8.4 represents a model for constant disturbance $w(t)$. In general, a model of the disturbance must be included in the controller in order to reject asymptotically any disturbance.

**Example 9.3:** Consider a system described by

$$
\hat{y}(s) = G(s)\hat{u}(s) + \hat{w}(s),
$$

where $\hat{u}(s)$ is the control input and $\hat{w}(s)$ is the disturbance input,

$$
G(s) = \frac{s - 1}{(s + 3)(s + 5)}
$$

(a) Construct a minimal realization for $G(s)$.

(b) Suppose that the state variable in (a) can be measured. Design a feedback controller so that the closed-loop output $y(t)$ asymptotically tracks any step reference input $r(t)$ in the presence of unknown step disturbance $w(t)$, and closed-loop system has all its poles to the left of $s = -1$.

## Page 31

Note that $G(s) = \frac{s-1}{s^2+8s+15}$. A CCF form can be given by

$$
\begin{aligned}
\dot{x} \ &= \ \begin{bmatrix} 0 & 1 \\ -15 & -8 \end{bmatrix}x + \begin{bmatrix} 0 \\ 1 \end{bmatrix}u = Ax + bu \\
y \ &= \ [-1 \ \ 1]x + w = Cx + w
\end{aligned}
$$

which obviously is a minimal realization. Then,

$$
\dot{x}_a = r - y = -Cx + r - w
$$

Let $u = [K \ \ k_a]\begin{bmatrix} x \\ x_a \end{bmatrix}$, where $K = [k_1 \ \ k_2]$. Then,

$$
\begin{aligned}
\begin{bmatrix} \dot{x} \\ \dot{x}_a \end{bmatrix} \ &= \ \begin{bmatrix} A + bK & bk_a \\ -C & 0 \end{bmatrix} \begin{bmatrix} x \\ x_a \end{bmatrix} + \begin{bmatrix} 0 \\ 1 \end{bmatrix} r + \begin{bmatrix} 0 \\ -1 \end{bmatrix} w \\
y \ &= \ [C \ \ 0]\begin{bmatrix} x \\ x_a \end{bmatrix} + w
\end{aligned}
$$

## Page 32

The closed-loop matrix

$$
A_c = \begin{bmatrix} A + bK & bk_a \\ -C & 0 \end{bmatrix} = \begin{bmatrix} 0 & 1 & 0 \\ -15 + k_1 & -8 + k_2 & k_a \\ 1 & -1 & 0 \end{bmatrix}
$$

Then,

$$
\begin{aligned}
\Delta_f(s) \ &= \ |sI - A_c| = s[s^2 + (8 - k_2)s - k_a] + (15 - k_1)s - k_a \\
&= \ s^3 + (8 - k_2)s^2 + (15 - k_1 - k_a)s - k_a
\end{aligned}
$$

Set all the three closed-loop poles at $s = -2$. Then, $\Delta_f(s) = (s + 2)^3$. By comparing the coefficients, we get

$$
k_1 = 11, \ \ k_2 = 2, \ \ k_a = -8
$$

<!-- sic: the expansion of |sI - A_c| has a sign slip: it is s[s^2 + (8 - k_2)s + k_a] + (15 - k_1)s - k_a = s^3 + (8 - k_2)s^2 + (15 - k_1 + k_a)s - k_a, so (s + 2)^3 gives k_1 = -5 (with the printed k_1 = 11 the characteristic polynomial is s^3 + 6s^2 - 4s + 8, unstable); k_2 = 2 and k_a = -8 are right -->

## Page 33

#### 9.2.2 Stabilization

Controllability is sufficient for stabilization, but not necessary. One need not to be able to have the ability to assign all the poles for stability, so long as the uncontrollable poles are stable, i.e. stabilizable. Consider

$$
\begin{bmatrix} \dot{\bar{\mathbf{x}}}_{\mathbf{c}}(\mathbf{t}) \\ \dot{\bar{\mathbf{x}}}_{\bar{\mathbf{c}}}(\mathbf{t}) \end{bmatrix} = \begin{bmatrix} \bar{\mathbf{A}}_c & \bar{\mathbf{A}}_{12} \\ \mathbf{0} & \bar{\mathbf{A}}_{\bar{c}} \end{bmatrix} \begin{bmatrix} \bar{\mathbf{x}}_c(t) \\ \bar{\mathbf{x}}_{\bar{c}}(t) \end{bmatrix} + \begin{bmatrix} \bar{\mathbf{b}}_c(t) \\ \mathbf{0} \end{bmatrix} u \tag{36}
$$

If $\bar{\mathbf{A}}_{\bar{c}}$ is stable (and $(\bar{\mathbf{A}}_c, \bar{\mathbf{b}}_c)$ controllable), then this system is *stabilizable*, even though not controllable.

$$
u = r - \mathbf{k}\mathbf{u} = r - \bar{\mathbf{k}}\bar{\mathbf{x}} = r - \begin{bmatrix} \bar{\mathbf{k}}_1 & \bar{\mathbf{k}}_2 \end{bmatrix} \begin{bmatrix} \bar{\mathbf{x}}_c(t) \\ \bar{\mathbf{x}}_{\bar{c}}(t) \end{bmatrix}
$$

<!-- sic: "k u" as printed (the feedback is on the state) -->

$$
\begin{bmatrix} \dot{\bar{\mathbf{x}}}_{\mathbf{c}}(\mathbf{t}) \\ \dot{\bar{\mathbf{x}}}_{\bar{\mathbf{c}}}(\mathbf{t}) \end{bmatrix} = \begin{bmatrix} \bar{\mathbf{A}}_c - \bar{\mathbf{b}}_c\bar{\mathbf{k}}_1 & \bar{\mathbf{A}}_{12} - \bar{\mathbf{b}}_c\bar{\mathbf{k}}_2 \\ \mathbf{0} & \bar{\mathbf{A}}_{\bar{c}} \end{bmatrix} \begin{bmatrix} \bar{\mathbf{x}}_c(t) \\ \bar{\mathbf{x}}_{\bar{c}}(t) \end{bmatrix} + \begin{bmatrix} \bar{\mathbf{b}}_c(t) \\ \mathbf{0} \end{bmatrix} r \tag{37}
$$

Since $(\bar{\mathbf{A}}_c, \bar{\mathbf{b}}_c)$ is controllable, there exists $\bar{\mathbf{k}}_1$ such that $\bar{\mathbf{A}}_c - \bar{\mathbf{b}}_c\bar{\mathbf{k}}_1$ is asymptotically stable and so is the system.

## Page 34

### 9.3 State Estimator

Consider

$$
\begin{aligned}
\dot{\mathbf{x}}(t) &= \mathbf{A}\mathbf{x}(t) + \mathbf{b}u(t), \quad \mathbf{x} \in \mathbf{R}^n \\
y(t) &= \mathbf{c}\mathbf{x}(t), \quad u, y \in \mathbf{R}
\end{aligned} \tag{38}
$$

Assume only $y(t)$ is available for measurement. $\mathbf{x}$ is not measurable.
How to implement state feedback? Use state estimator!
Open-loop State Estimator:

$$
\dot{\hat{\mathbf{x}}}(\mathbf{t}) = \mathbf{A}\hat{\mathbf{x}}(\mathbf{t}) + \mathbf{b}\mathbf{u}(\mathbf{t}) \tag{39}
$$

which leads to error $\dot{\mathbf{e}} = A\mathbf{e}$, where the state estimator error $\mathbf{e} = \mathbf{x} - \hat{\mathbf{x}}$, and requires $A$ to be stable.
Closed-loop State Estimator:

$$
\dot{\hat{\mathbf{x}}}(\mathbf{t}) = \mathbf{A}\hat{\mathbf{x}}(\mathbf{t}) + \mathbf{b}\mathbf{u}(\mathbf{t}) + \mathbf{l}(\mathbf{y}(\mathbf{t}) - \mathbf{c}\hat{\mathbf{x}}(\mathbf{t}))
$$

i.e.

$$
\dot{\hat{\mathbf{x}}}(\mathbf{t}) = (\mathbf{A} - \mathbf{l}\mathbf{c})\hat{\mathbf{x}}(\mathbf{t}) + \mathbf{b}\mathbf{u}(\mathbf{t}) + \mathbf{l}\mathbf{y}(\mathbf{t}) \tag{41}
$$

Then, Eqns (38) and (41) lead to

$$
\dot{\mathbf{e}} = (\mathbf{A} - \mathbf{l}\mathbf{c})\mathbf{e} \tag{42}
$$

## Page 35

**Theorem 9.6** Consider the pair $(\mathbf{A}, \mathbf{c})$. All eigenvalues of $\mathbf{A} - \mathbf{l}\mathbf{c}$ can be assigned arbitrarily by selecting a real constant vector (observer gain) $\mathbf{l}$ iff $(\mathbf{A}, \mathbf{c})$ is observable.

Duality: $\mathbf{A} - \mathbf{l}\mathbf{c}$ has the same eigenvalues as $\mathbf{A}^T - \mathbf{c}^T\mathbf{l}^T$. So observer design problem $\mathbf{A} - \mathbf{l}\mathbf{c}$ is the dual of the controller design problem $\mathbf{A}^T - \mathbf{c}^T\mathbf{l}^T$.

Similarly, can solve the Lyapunov equation for observer design:

<u>Procedure 9.2</u>

1. Select an $n \times n$ matrix $\mathbf{F}$ that has the set of desired eigenvalues (which does not contain any eigenvalues of $\mathbf{A}$).
2. Select an arbitrary $\mathbf{l} \in \mathbf{R}^{n \times 1}$ such that $(\mathbf{F}, \mathbf{l})$ is controllable.
3. Solve the unique (nonsingular) $\mathbf{T}$ in the Lyapunov equation $\mathbf{T}\mathbf{A} - \mathbf{F}\mathbf{T} = \mathbf{l}\mathbf{c}$.
4. The state estimator (observer) is given by

$$
\dot{\mathbf{z}} = \mathbf{F}\mathbf{z} + \mathbf{T}\mathbf{b}u + \mathbf{l}y \tag{43}
$$

$$
\hat{\mathbf{x}} = \mathbf{T}^{-1}\mathbf{z} \tag{44}
$$

## Page 36

### 9.4 Feedback from Estimated States

$$
\begin{aligned}
\dot{\mathbf{x}}(t) &= \mathbf{A}\mathbf{x}(t) + \mathbf{b}u(t), \quad \mathbf{x} \in \mathbf{R}^n \\
y(t) &= \mathbf{c}\mathbf{x}(t), \quad u, y \in \mathbf{R}
\end{aligned} \tag{51}
$$

Consider the state observer:

$$
\dot{\hat{\mathbf{x}}}(\mathbf{t}) = (\mathbf{A} - \mathbf{l}\mathbf{c})\hat{\mathbf{x}}(\mathbf{t}) + \mathbf{b}\mathbf{u}(\mathbf{t}) + \mathbf{l}\mathbf{y} \tag{52}
$$

$$
u = r - \mathbf{k}\hat{\mathbf{x}} \tag{53}
$$

Note that if $(\mathbf{A}, \mathbf{b})$ is controllable, the state feedback $u = r - \mathbf{k}\mathbf{x}$ can place the eigenvalues of $(\mathbf{A} - \mathbf{b}\mathbf{k})$ in any desired locations. On the other hand, if $(\mathbf{A}, \mathbf{c})$ is observable, the state observer can place the eigenvalues of $(\mathbf{A} - \mathbf{l}\mathbf{c})$ at any desired locations.

## Page 37

The augmented system is described by

$$
\begin{bmatrix} \dot{\mathbf{x}} \\ \dot{\hat{\mathbf{x}}} \end{bmatrix} = \begin{bmatrix} \mathbf{A} & -\mathbf{b}\mathbf{k} \\ \mathbf{l}\mathbf{c} & \mathbf{A} - \mathbf{l}\mathbf{c} - \mathbf{b}\mathbf{k} \end{bmatrix} \begin{bmatrix} \mathbf{x} \\ \hat{\mathbf{x}} \end{bmatrix} + \begin{bmatrix} \mathbf{b} \\ \mathbf{b} \end{bmatrix} r \tag{54}
$$

$$
\mathbf{y} = \begin{bmatrix} \mathbf{c} & \mathbf{0} \end{bmatrix} \begin{bmatrix} \mathbf{x} \\ \hat{\mathbf{x}} \end{bmatrix}
$$

Using state transformation

$$
\begin{bmatrix} \mathbf{x} \\ \mathbf{e} \end{bmatrix} = \begin{bmatrix} \mathbf{I} & \mathbf{0} \\ \mathbf{I} & -\mathbf{I} \end{bmatrix} \begin{bmatrix} \mathbf{x} \\ \hat{\mathbf{x}} \end{bmatrix}
$$

we have

$$
\begin{bmatrix} \dot{\mathbf{x}} \\ \dot{\mathbf{e}} \end{bmatrix} = \begin{bmatrix} \mathbf{A} - \mathbf{b}\mathbf{k} & \mathbf{b}\mathbf{k} \\ \mathbf{0} & \mathbf{A} - \mathbf{l}\mathbf{c} \end{bmatrix} \begin{bmatrix} \mathbf{x} \\ \mathbf{e} \end{bmatrix} + \begin{bmatrix} \mathbf{b} \\ \mathbf{0} \end{bmatrix} r \tag{55}
$$

$$
\mathbf{y} = \begin{bmatrix} \mathbf{c} & \mathbf{0} \end{bmatrix} \begin{bmatrix} \mathbf{x} \\ \mathbf{e} \end{bmatrix}
$$

That is, the controller part $(\mathbf{A} - \mathbf{b}\mathbf{k})$ and the observer part $(\mathbf{A} - \mathbf{l}\mathbf{c})$ can be designed independently --- *the separation property*.

## Page 38

Obviously, $\hat{\mathbf{x}}$ (or equiv $\mathbf{e}$) is uncontrollable, and the system can be simplified to (assuming $\mathbf{x}(0) = \hat{\mathbf{x}}(0) = 0$)

$$
\dot{x} = (\mathbf{A} - \mathbf{b}\mathbf{k})\mathbf{x} + \mathbf{b}r, \qquad y = \mathbf{c}\mathbf{x}
$$

and the transfer function is given by

$$
G_f(s) = \mathbf{c}(s\mathbf{I} - \mathbf{A} + \mathbf{b}\mathbf{k})^{-1}\mathbf{b}
$$

Note that the observer dynamics is totally absent in the input-output description!

### 9.5 State Feedback --- Multivariable Case

Consider a MIMO system

$$
\begin{aligned}
\dot{\mathbf{x}}(t) &= \mathbf{A}\mathbf{x}(t) + \mathbf{B}\mathbf{u}(t), \quad \mathbf{x} \in \mathbf{R}^n \\
\mathbf{y}(t) &= \mathbf{C}\mathbf{x}(t), \quad \mathbf{u} \in \mathbf{R}^p, \quad \mathbf{y} \in \mathbf{R}^m
\end{aligned} \tag{56}
$$

State feedback law

$$
\mathbf{u} = \mathbf{r} - \mathbf{K}\mathbf{x}, \qquad \mathbf{K} \in \mathbf{R}^{p \times n} \tag{57}
$$

Closed-loop System

$$
\begin{aligned}
\dot{\mathbf{x}}(t) &= (\mathbf{A} - \mathbf{B}\mathbf{K})\mathbf{x}(t) + \mathbf{B}\mathbf{r}(t) \\
\mathbf{y}(t) &= \mathbf{C}\mathbf{x}(t), \quad \mathbf{u} \in \mathbf{R}^p, \quad \mathbf{y} \in \mathbf{R}^m
\end{aligned} \tag{58}
$$

## Page 39

**Theorem 9.7** The pair $(\mathbf{A} - \mathbf{B}\mathbf{K}, \mathbf{B})$, for any $p \times m$ real constant matrix $\mathbf{K}$, is controllable iff $(\mathbf{A}, \mathbf{B})$ is controllable. <!-- sic: "p x m" (K is p x n in (57)) -->

**Theorem 9.8** All eigenvalues of $\mathbf{A} - \mathbf{B}\mathbf{K}$ can be assigned arbitrarily (provided complex conjugate eigenvalues are assigned in pairs) by selecting a real constant $\mathbf{K}$ iff $(\mathbf{A}, \mathbf{B})$ is controllable.

There are more parameters ($\mathbf{K}$ is $p \times n$) than necessary for eigenvalue assignment.

The actual process of choosing $\mathbf{K}$ can be by:

(a) Lyapunov-Equation Method: similar to SISO. See CT Chen, pp259-260.
(b) Canonical-Form Method: See WJ Rugh, Chapter 13 (notes pp63-70), or CT Chen, pp260-263.
(c) Cyclic Design Method.

We shall present the first two methods.

## Page 40

#### 9.5.1 Lyapunov-Equation Method

Consider an $n$-dimensional $p$-input pair $(\mathbf{A}, \mathbf{B})$. Find a $p \times n$ real constant matrix $\mathbf{K}$ such that $(\mathbf{A} - \mathbf{B}\mathbf{K})$ has a desired set of eigenvalues, assuming that the set does not contain any eigenvalue of $\mathbf{A}$.

**Procedure 9.3:**

- Select an $n \times n$ matrix $\mathbf{F}$ with the desired set of eigenvalues
- Select an arbitrary $p \times n$ matrix $\bar{\mathbf{K}}$ such that $(\mathbf{F}, \bar{\mathbf{K}})$ is observable
- Solve the unique $\mathbf{T}$ in the Lyapunov equation $\mathbf{A}\mathbf{T} - \mathbf{T}\mathbf{F} = \mathbf{B}\bar{\mathbf{K}}$
- If $\mathbf{T}$ is nonsingular, compute $\mathbf{K} = \bar{\mathbf{K}}\mathbf{T}^{-1}$. Otherwise, choose another $\bar{\mathbf{K}}$ and repeat the process

Unlike the SISO case, there is no guarantee that $\mathbf{T}$ is always invertible. However, given a controllable $(\mathbf{A}, \mathbf{B})$ and $\bar{\mathbf{K}}$ is selected such that $(\mathbf{F}, \bar{\mathbf{K}})$ is observable, it is believed that the probability for $\mathbf{T}$ to be nonsingular is 1.

## Page 41

#### 9.5.2 Canonical-Form Method

First, transform $(\mathbf{A}, \mathbf{B})$ into a controllable canonical form. For example, the system has dimension 6 and the controllability indices are $\mu_1 = 4$ and $\mu_2 = 2$, respectively. The CCF can be given by

$$
\begin{aligned}
\dot{\mathbf{x}} \ &= \ \begin{bmatrix} -\alpha_{111} & -\alpha_{112} & -\alpha_{113} & -\alpha_{114} & \vdots & -\alpha_{121} & -\alpha_{122} \\ 1 & 0 & 0 & 0 & \vdots & 0 & 0 \\ 0 & 1 & 0 & 0 & \vdots & 0 & 0 \\ 0 & 0 & 1 & 0 & \vdots & 0 & 0 \\ \cdots & \cdots & \cdots & \cdots & \cdots & \cdots & \cdots \\ -\alpha_{211} & -\alpha_{212} & -\alpha_{213} & -\alpha_{214} & \vdots & -\alpha_{221} & -\alpha_{222} \\ 0 & 0 & 0 & 0 & \vdots & 1 & 0 \end{bmatrix}\mathbf{x} + \begin{bmatrix} 1 & b_{12} \\ 0 & 0 \\ 0 & 0 \\ 0 & 0 \\ \cdots & \cdots \\ 0 & 1 \\ 0 & 0 \end{bmatrix}\mathbf{u} \\
\mathbf{y} \ &= \ \begin{bmatrix} \beta_{111} & \beta_{112} & \beta_{113} & \beta_{114} & \beta_{121} & \beta_{122} \\ \beta_{211} & \beta_{212} & \beta_{213} & \beta_{214} & \beta_{221} & \beta_{222} \end{bmatrix}\mathbf{x}
\end{aligned}
$$

## Page 42

Next, from the set of desired eigenvalues, we form

$$
\Delta_f(s) = (s^4 + \bar{\alpha}_{111}s^3 + \bar{\alpha}_{112}s^2 + \bar{\alpha}_{113}s + \bar{\alpha}_{114})(s^2 + \bar{\alpha}_{221}s + \bar{\alpha}_{222})
$$

Then, set

$$
\bar{\mathbf{K}} \ = \ \begin{bmatrix} 1 & b_{12} \\ 0 & 1 \end{bmatrix}^{-1} \begin{bmatrix} \bar{\alpha}_{111} - \alpha_{111} & \bar{\alpha}_{112} - \alpha_{112} & \bar{\alpha}_{113} - \alpha_{113} & \bar{\alpha}_{114} - \alpha_{114} & -\alpha_{121} & -\alpha_{122} \\ \bar{\alpha}_{211} - \alpha_{211} & \bar{\alpha}_{212} - \alpha_{212} & \bar{\alpha}_{213} - \alpha_{213} & \bar{\alpha}_{214} - \alpha_{214} & \bar{\alpha}_{221} - \alpha_{221} & \bar{\alpha}_{222} - \alpha_{222} \end{bmatrix}
$$

<!-- layout: on the slide the 2 x 6 matrix is broken across two printed lines after its third column -->

## Page 43

### 9.6 State Estimators --- Multivariable Case

All discussion for state estimators in the single-input case applies to the multi-input case.
Consider the $n$-dimensional $p$-input $q$-output systems

$$
\begin{aligned}
\dot{\mathbf{x}}(t) &= \mathbf{A}\mathbf{x}(t) + \mathbf{B}\mathbf{u}(t), \quad \mathbf{x} \in \mathbf{R}^n \\
\mathbf{y}(t) &= \mathbf{C}\mathbf{x}(t), \quad \mathbf{u} \in \mathbf{R}^p, \mathbf{y} \in \mathbf{R}^q
\end{aligned} \tag{73}
$$

Closed-loop State Estimator is

$$
\dot{\hat{\mathbf{x}}}(\mathbf{t}) = (\mathbf{A} - \mathbf{L}\mathbf{C})\hat{\mathbf{x}}(\mathbf{t}) + \mathbf{B}\mathbf{u}(\mathbf{t}) + \mathbf{L}\mathbf{y} \tag{74}
$$

The estimator Error is $\mathbf{e}(t) = \mathbf{x}(t) - \hat{\mathbf{x}}(t)$ with dynamics

$$
\dot{\mathbf{e}} = (\mathbf{A} - \mathbf{L}\mathbf{C})\mathbf{e} \tag{76}
$$

All eigenvalues of $\mathbf{A} - \mathbf{L}\mathbf{C}$ can be assigned arbitrarily by selecting a real constant vector (observer gain) $\mathbf{L}$ iff $(\mathbf{A}, \mathbf{C})$ is observable.
Duality: $\mathbf{A} - \mathbf{L}\mathbf{C}$ has the same eigenvalues as $\mathbf{A}^T - \mathbf{C}^T\mathbf{L}^T$. So observer design problem $\mathbf{A} - \mathbf{L}\mathbf{C}$ is the dual of the controller design problem $\mathbf{A}^T - \mathbf{C}^T\mathbf{L}^T$.
Similarly, can solve the Lyapunov equation for observer design.

## Page 44

### 9.7 Feedback from Estimated States --- MIMO

Consider

$$
\begin{aligned}
\dot{\mathbf{x}}(t) &= \mathbf{A}\mathbf{x}(t) + \mathbf{B}\mathbf{u}(t), \quad \mathbf{x} \in \mathbf{R}^n \\
\mathbf{y}(t) &= \mathbf{C}\mathbf{x}(t), \quad \mathbf{u} \in \mathbf{R}^p, \mathbf{y} \in \mathbf{R}^q
\end{aligned} \tag{80}
$$

Consider the observer

$$
\dot{\hat{\mathbf{x}}}(\mathbf{t}) = (\mathbf{A} - \mathbf{L}\mathbf{C})\hat{\mathbf{x}}(\mathbf{t}) + \mathbf{B}\mathbf{u}(\mathbf{t}) + \mathbf{L}\mathbf{y} \tag{81}
$$

$$
u = r - \mathbf{K}\hat{\mathbf{x}} \tag{82}
$$

The augmented system is described by

$$
\begin{bmatrix} \dot{\mathbf{x}} \\ \dot{\hat{\mathbf{x}}} \end{bmatrix} = \begin{bmatrix} \mathbf{A} & -\mathbf{B}\mathbf{K} \\ \mathbf{L}\mathbf{C} & \mathbf{A} - \mathbf{L}\mathbf{C} - \mathbf{B}\mathbf{K} \end{bmatrix} \begin{bmatrix} \mathbf{x} \\ \hat{\mathbf{x}} \end{bmatrix} + \begin{bmatrix} \mathbf{B} \\ \mathbf{B} \end{bmatrix} r \tag{83}
$$

$$
\mathbf{y} = \begin{bmatrix} \mathbf{C} & \mathbf{0} \end{bmatrix} \begin{bmatrix} \mathbf{x} \\ \hat{\mathbf{x}} \end{bmatrix}
$$

Using state transformation

$$
\begin{bmatrix} \mathbf{x} \\ \mathbf{e} \end{bmatrix} = \begin{bmatrix} \mathbf{I} & \mathbf{0} \\ \mathbf{I} & -\mathbf{I} \end{bmatrix} \begin{bmatrix} \mathbf{x} \\ \hat{\mathbf{x}} \end{bmatrix}
$$

## Page 45

we have

$$
\begin{bmatrix} \dot{\mathbf{x}} \\ \dot{\mathbf{e}} \end{bmatrix} = \begin{bmatrix} \mathbf{A} - \mathbf{B}\mathbf{K} & \mathbf{B}\mathbf{K} \\ \mathbf{0} & \mathbf{A} - \mathbf{L}\mathbf{C} \end{bmatrix} \begin{bmatrix} \mathbf{x} \\ \mathbf{e} \end{bmatrix} + \begin{bmatrix} \mathbf{B} \\ \mathbf{0} \end{bmatrix} r \tag{84}
$$

$$
\mathbf{y} = \begin{bmatrix} \mathbf{C} & \mathbf{0} \end{bmatrix} \begin{bmatrix} \mathbf{x} \\ \mathbf{e} \end{bmatrix}
$$

That is, the controller part $(\mathbf{A} - \mathbf{B}\mathbf{K})$ and the observer part $(\mathbf{A} - \mathbf{L}\mathbf{C})$ can be designed in dependently --- *the separation property*. <!-- sic: "in dependently" -->

Obviously, $\hat{\mathbf{x}}$ (or equiv $\mathbf{e}$) is uncontrollable, and the system can be simplified to (assuming $\mathbf{x}(0) = \hat{\mathbf{x}}(0) = 0$)

$$
\dot{x} = (\mathbf{A} - \mathbf{B}\mathbf{K})\mathbf{x} + \mathbf{B}r, \qquad y = \mathbf{C}\mathbf{x}
$$

and the transfer function is given by

$$
\hat{G}(s) = \mathbf{C}(s\mathbf{I} - \mathbf{A} + \mathbf{B}\mathbf{K})^{-1}\mathbf{B}
$$

Note that the observer dynamics is totally absent in the input-output description!
