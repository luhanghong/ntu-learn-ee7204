---
course: 26S1 EE7204 Linear Systems
course_part: "Part I (Prof. Xie Lihua, School of EEE)"
content_item: "EE7204 Linear Systems-Assignment #1"
source_pdf: assignment-01.pdf
source_pages: 4
conversion: manual transcription from rendered page images, verified page by page
---

# EE7204 Linear Systems-Assignment #1

> Structured transcription of `assignment-01.pdf` (take-home Assignment 1, 2026; received as `EE7204-Assignment #1_2026.pdf`). The PDF remains the authoritative source for figures and layout. Figures are described in text; equations are typeset in LaTeX. Question and part labels follow the source.

## Page 1

### EE7204 Linear Systems-Assignment #1

### Instructions:

- (a) This is a take home assignment. Student is to work on the assignment himself/herself. Penalty shall be imposed for any plagiarism in the assignment.
- (b) Student should submit hard copy of the assignment to Professor Xie Lihua located at S2-B2c-94. The submission deadline is Friday, 20 October 2026. <!-- sic: 20 October 2026 is a Tuesday -->

**1.** Figure 1 shows a schematic diagram of a Translational Oscillator with Rotating Actuator system. The system consists of a platform of mass $M$ connected to a fixed frame of reference by a linear spring, with spring constant $k$. The platform can only move in the horizontal plane, parallel to the spring axis. On the platform, a rotating proof mass is actuated by a DC motor. It has mass $m$ and moment of inertial $I$ around its center of mass, located at a distance $L$ from its rotational axis. <!-- sic: "inertial" for "inertia" --> The control torque applied to the proof mass is denoted by $u$. The rotating proof mass creates a force which can be controlled to dampen the translational motion of the platform. We will derive a model for the system, neglecting friction. Figure 1a shows that the proof mass is subject to forces $F_x$ and $F_y$ and a torque $u$. The governing equations are

$$
\begin{aligned}
& m\frac{d^2}{dt^2}(x_c + L\sin\theta) = F_x, \qquad m\frac{d^2}{dt^2}(L\cos\theta) = F_y \\
& I\frac{d^2\theta}{dt^2} = u + F_y L\sin\theta - F_x L\cos\theta
\end{aligned}
$$

where $\theta$ is the angular position of the proof mass (measured counter clockwise). The platform is subject to the forces $F_x$ and $F_y$, in the opposite directions, as well as the restoring force of the spring. Newton's law for the platform yields

$$
M\frac{d^2 x_c}{dt^2} = -F_x - kx_c
$$

where $x_c$ is the translational position of the platform.

**(a)** Carrying out the indicated differentiation and eliminating $F_x$ and $F_y$, show that the equations of motion reduce to

$$
\begin{bmatrix} I + mL^2 & mL\cos\theta \\ mL\cos\theta & M + m \end{bmatrix}
\begin{bmatrix} \ddot{\theta} \\ \ddot{x}_c \end{bmatrix}
=
\begin{bmatrix} u \\ mL\dot{\theta}^2\sin\theta - kx_c \end{bmatrix}
$$

## Page 2

<!-- Question 1 (a) continues from page 1. -->

and thus obtain

$$
\begin{bmatrix} \ddot{\theta} \\ \ddot{x}_c \end{bmatrix}
= \frac{1}{\Delta(\theta)}
\begin{bmatrix} m + M & -mL\cos\theta \\ -mL\cos\theta & I + mL^2 \end{bmatrix}
\begin{bmatrix} u \\ mL\dot{\theta}^2\sin\theta - kx_c \end{bmatrix}
$$

where

$$
\Delta(\theta) = (I + mL^2)(m + M) - m^2L^2\cos^2\theta \ge (I + mL^2)M + mI > 0
$$

**(b)** Using $x_1 = \theta, x_2 = \dot{\theta}, x_3 = x_c,$ and $x_4 = \dot{x}_c$ as the state variables and $u$ as the control input, write down the state equation.

**(c)** Fine all equilibrium points of the system and linearize the system at one of the equilibrium points. <!-- sic: "Fine" for "Find" -->

> **Figure:** Two drawings side by side, captioned "Figure 1" (left) and "Figure 1a" (right).
>
> **Figure 1:** a square platform labeled $M$ runs between two horizontal hatched surfaces, resting on two rollers against the upper surface and two rollers against the lower surface. A vertical hatched wall on the left is connected to the left side of the platform by a zigzag spring labeled $k$. Inside the platform is a rectangular bar (the rotating proof mass arm), tilted from upper left to lower right, with a small circle (its rotation axis) near its upper-left end. A few small dots inside the platform are scan specks.
>
> **Figure 1a:** a horizontal axis runs from a short vertical tick at the left end to an arrowhead on the right. The pivot is a dot on this axis; the label $x_c$ sits above the axis to the left of the pivot, and the rightward arrowhead is labeled $F_x$. A vertical arrow points down from the pivot and is labeled $F_y$. A straight line slants down to the right from the pivot; a dot on it is labeled $m$, and the segment from the pivot is labeled $L$. The angle between the downward vertical and the slanted line is labeled $\theta$. A semicircular arc below the axis starts left of the pivot, passes under it, and ends right of the pivot in an upward arrowhead labeled $u$, so the arrow runs counter-clockwise. A faint scan mark lies to the right of $F_x$.

**2 (a)** Find a linear transformation that transforms the matrices

$$
A = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix},
$$

into the diagonal or Jordan form, respectively, and thus compute $e^{At}$. <!-- sic: "the matrices ... respectively" but only one matrix A is printed -->

**(b)** Consider the linear time-invariant system

## Page 3

<!-- Question 2 (b) continues from page 2. -->

$$
\begin{aligned}
\dot{x} &= \begin{bmatrix} -2 & 1 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & -2 \end{bmatrix} x + \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix} u, \\
y &= \begin{bmatrix} 1 & 0 & 0 \end{bmatrix} x
\end{aligned}
$$

Given the initial condition $x(0) = \begin{bmatrix} 1 & 0 & 0 \end{bmatrix}^T$, find the output of the system due to the unit-step input.

**3. (a)** Consider the linear time-varying system

$$
\begin{aligned}
\dot{x}_1 &= -\alpha x_1 + x_2\cos(\omega t) \\
\dot{x}_2 &= x_1\sin(\omega t) - \beta x_2
\end{aligned}
$$

where $\alpha, \beta, \omega > 0$ are constants. Show that the system is uniformly asymptotically stable if $2\alpha\beta > \sqrt{\alpha^2 + \beta^2}$. (Hint: You may apply the Lyapunov function candidate $V(x_1, x_2) = \alpha x_1^2 + \beta x_2^2$)

**(b)** Consider the system

$$
\begin{aligned}
\dot{x}_1 &= -2x_1 + x_1(x_1^2 + x_2^2) \\
\dot{x}_2 &= -x_2 + x_2(x_1^2 + x_2^2)
\end{aligned}
$$

Find the equilibriums and show that the equilibrium at the origin is exponentially stable. Further, determine an estimate for the domain of attraction of the equilibrium at the origin.

**4. (a)** Find the ranges of $a$ and $b$ if exists such that the system

$$
\dot{x} = \begin{bmatrix} 1 & 2 & -1 \\ 0 & 1 & 0 \\ 1 & -4 & 3 \end{bmatrix} x + \begin{bmatrix} 0 \\ 0 \\ a \end{bmatrix} u, \quad y = \begin{bmatrix} 1 & -1 & b \end{bmatrix} x
$$

is controllable and observable.

**(b)** Verify the controllability of the system:

## Page 4

<!-- Question 4 (b) continues from page 3. -->

$$
\dot{x} = \begin{bmatrix} 5 & 1 & 1 & 1 \\ 1 & 2 & 1 & 1 \\ -2 & 0 & 2 & -2 \\ -1 & -1 & -1 & 3 \end{bmatrix} x + \begin{bmatrix} 0 \\ 1 \\ -1 \\ 1 \end{bmatrix} u
$$

and find the Kalman canonical decomposition of the system.

**5. (a)** Consider the LTI system

$$
\begin{aligned}
\dot{x} &= \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 250 & 0 & -5 \end{bmatrix} x + \begin{bmatrix} 0 \\ 0 \\ 10 \end{bmatrix} u \\
y &= \begin{bmatrix} -25 & 5 & 0 \end{bmatrix} x
\end{aligned}
$$

Determine if the system is internally stale and BIBO stable. <!-- sic: "stale" for "stable" -->

**(b)** Consider the linear system

$$
\begin{aligned}
\dot{x} &= \begin{bmatrix} -1 & 1 & 0 \\ 0 & -1 & 1 \\ 0 & 1 & -1 \end{bmatrix} x + \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix} u \\
y &= \begin{bmatrix} 1 & 0 & 1 \end{bmatrix} x
\end{aligned}
$$

where $x$ is the state, $u$ is the control input and $y$ is the output. Can one find a state feedback $u = -Kx + r$, where $r$ is the reference input, so that the closed-loop poles can be at any desired locations? Design, if possible, a feedback gain $K$ so that the closed-loop poles are located at -2, $-1 \pm j1$.
