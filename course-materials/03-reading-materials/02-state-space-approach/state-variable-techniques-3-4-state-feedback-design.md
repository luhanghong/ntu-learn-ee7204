---
course: 26S1 EE7204 Linear Systems
course_part: "Part I (Prof. Xie Lihua, School of EEE)"
content_item: State Variable Techniques 3.4: State Feedback Design
source_pdf: state-variable-techniques-3-4-state-feedback-design.pdf
source_pages: 24
conversion: manual transcription from rendered page images, verified page by page
---

# State Variable Techniques 3.4: State Feedback Design

> Structured transcription of `state-variable-techniques-3-4-state-feedback-design.pdf`. The PDF remains the authoritative source for figures and layout. Figures are described in text; equations are typeset in LaTeX.

## Page 1

<!-- printed page 165 -->

### 3.4 State Feedback Design

We have discussed control design using the frequency domain approach in the last chapter. The approach is widely accepted in industries.

State-space based design techniques can be applied to address optimal performance and to meet a large number of specifications for complex MIMO systems.

### 3.4.1 Pole-Placement

As is known, poles of a system determine its stability and are also related to its transient performance. Here we shall study how state

## Page 2

<!-- printed page 166 -->

feedback can be designed to achieve desired closed-loop system poles.

Consider the plant

$$
\begin{aligned}
\dot{x} &= Ax + Bu \\
y &= Cx
\end{aligned}
\tag{3.13}
$$

where $u$ is the input and $y$ is the output. The open-loop transfer function is

$$
G(s) = \frac{Y(s)}{U(s)} = C(sI - A)^{-1}B = C\frac{adj(sI - A)}{|sI - A|}B
$$

The open-loop poles are the eigenvalues of matrix $A$.

## Page 3

<!-- printed page 167 -->

Assume all state variables are measurable. Introduce the feedback control

$$
u = -Kx + r \tag{3.14}
$$

where $K = \begin{bmatrix} k_1 & k_2 & \cdots & k_n \end{bmatrix}$ is the state feedback gain matrix which is to be chosen to place the closed-loop poles and $r$ is the reference input. See Fig. 3.3.

> **Figure:** Block diagram of state feedback. Input $r$ enters a summing junction with sign "+". The junction output $u$ goes to a block labeled "Plant", whose output is $y$ (arrow to the right). The plant has state outputs tapped below it, labeled $x_n$, "...", $x_2$, $x_1$. Feedback paths: $x_n$ -> block $k_n$ -> junction (sign "-"); $x_2$ -> block $k_2$ -> junction (sign "-"); $x_1$ -> block $k_1$ -> junction (sign "-"). Caption: "Fig. 3.3 State feedback".

By substituting (3.14) into (3.13), we get the closed-loop system:

## Page 4

<!-- printed page 168 -->

$$
\begin{aligned}
\dot{x} &= (A - BK)x + Br \\
y &= Cx
\end{aligned}
\tag{3.15}
$$

The closed-loop transfer function is then

$$
M(s) = C[sI - (A - BK)]^{-1}B
$$

and the closed-loop poles will be determined by the eignevalues of the closed-loop matrix $(A - BK)$. <!-- sic: "eignevalues" -->

**Remark**:

If in addition to pole-placement, a steady state error is required for a step input $r$, (3.14) can be modified as $u = -Kx + hr$. In this case, the closed-loop system will be

$$
M(s) = C[sI - (A - BK)]^{-1}Bh
$$

## Page 5

<!-- printed page 169 -->

Given *K, h* can be designed such that $M(0) = 1$ to achieve zero steady state error.

**Example 3.13** Consider the hard disk servo system

$$
\begin{aligned}
\dot{x} &= \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} x + \begin{bmatrix} 0 \\ 1 \end{bmatrix} u \\
y &= \begin{bmatrix} 1 & 0 \end{bmatrix} x
\end{aligned}
$$

Its simulation block is:

> **Figure:** Simulation block diagram. Input $r$ -> block "h" -> summing junction -> block $\frac{1}{s}$ -> (branch point) -> block $\frac{1}{s}$ -> output $x_1$ (arrow to the right). The two $\frac{1}{s}$ blocks are enclosed in a dotted box labeled "Plant". Feedback: from the branch point between the two integrators -> block $k_2$ -> junction (sign "-"); from the output $x_1$ -> block $k_1$ -> junction (no sign shown).
<!-- uncertain: page 5, the input label left of block "h" is clipped in the rendered image; the PDF text layer gives "r". The text layer also contains a label "x2" that is not visible in the rendered figure. -->

The state feedback gain $K = \begin{bmatrix} k_1 & k_2 \end{bmatrix}$ and the closed-loop matrix is

## Page 6

<!-- printed page 170 -->

$$
\begin{aligned}
A - BK &= \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} - \begin{bmatrix} 0 \\ 1 \end{bmatrix} \begin{bmatrix} k_1 & k_2 \end{bmatrix} \\
&= \begin{bmatrix} 0 & 1 \\ -k_1 & -k_2 \end{bmatrix}
\end{aligned}
$$

Then

$$
\begin{aligned}
|sI - (A - BK)| &= \begin{vmatrix} s & -1 \\ k_1 & s + k_2 \end{vmatrix} \\
&= s^2 + k_2 s + k_1
\end{aligned}
\tag{3.16}
$$

If the desired closed-loop poles are

$$
s = -1 \pm j1
$$

i.e. the desired characteristic equation is

$$
(s + 1 - j1)(s + 1 + j1) = s^2 + 2s + 2
$$

## Page 7

<!-- printed page 171 -->

Hence, by comparing it with (3.16), we obtained $k_1 = 2, k_2 = 2$.

The closed-loop transfer function is

$$
\begin{aligned}
M(s) &= C(sI - (A - BK))^{-1}Bh \\
&= \begin{bmatrix} 1 & 0 \end{bmatrix} \begin{bmatrix} s & -1 \\ 2 & s + 2 \end{bmatrix}^{-1} \begin{bmatrix} 0 \\ 1 \end{bmatrix} h \\
&= \frac{h}{s^2 + 2s + 2}
\end{aligned}
$$

To meet the zero steady state error for a unit step input $r$,

$$
M(0) = \frac{h}{2} = 1 \Rightarrow h = 2
$$

For this example, it can be seen that any desired closed-loop poles can be

## Page 8

<!-- printed page 172 -->

achieved by choosing appropriate $k_1$ and $k_2$. This is because that the system is controllable as the controllability matrix

$$
Q = \begin{bmatrix} B & AB \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}
$$

has $rank(Q) = 2$. In fact, we have the following result.

*The closed-loop poles of a system can be arbitrarily assigned if and only if the system is controllable.*

This means that if a system is controllable, we can always design a proper state feedback control to achieve any desired closed-loop system poles.

## Page 9

<!-- printed page 173 -->

**Example 3.14** Consider a system with

$$
A = \begin{bmatrix} 0 & 1 & 0 \\ 64.4 & 0 & -16 \\ 0 & 0 & -100 \end{bmatrix}, \quad B = \begin{bmatrix} 0 \\ 0 \\ 100 \end{bmatrix}
$$

The eigenvalues of $A$ (open-loop poles)

are $s = -100, -8.025, 8.025,$ which implies that the open-loop system is unstable.

Design a state feedback control that would place the closed-loop poles at:

$$
s = -20, -6 \pm j4.9
$$

**Solution:** First, check the controllability. The controllability matrix is

## Page 10

<!-- printed page 174 -->

$$
\begin{aligned}
Q &= [B \ AB \ A^2B] \\
&= \begin{bmatrix} 0 & 0 & -1600 \\ 0 & -1600 & 1.6 \times 10^5 \\ 100 & -10^4 & 10^6 \end{bmatrix}
\end{aligned}
$$

is non-singular. Hence, the pair *(A,B)* is controllable. The desired CE is

$$
(s + 20)(s + 6 + j4.9)(s + 6 - j4.9) = 0
$$

i.e.

$$
s^3 + 32s^2 + 300s + 1200 = 0 \tag{3.17}
$$

The CE of the closed-loop system for $K = \begin{bmatrix} k_1 & k_2 & k_3 \end{bmatrix}$ is

$$
|sI - (A - BK)|
$$

## Page 11

<!-- printed page 175 -->

$$
\begin{aligned}
&= \begin{vmatrix} s & -1 & 0 \\ -64.4 & s & 16 \\ 100k_1 & 100k_2 & s + 100 + 100k_3 \end{vmatrix} \\
&= s^3 + 100(k_3 + 1)s^2 - (64.4 + 1600k_2)s \\
&\quad -1600k_1 - 6400(k_3 + 1) = 0
\end{aligned}
\tag{3.18}
$$

Comparing (3.18) with (3.17), we have

$$
\begin{aligned}
100(k_2 + 1) &= 32 \\
-64.4 - 1600k_2 &= 300 \\
-1600k_1 - 6440(k_3 + 1) &= 1200
\end{aligned}
$$
<!-- sic: first line reads k_2 although (3.18) has 100(k_3 + 1); third line reads 6440 although (3.18) has 6400 -->

Solving, we obtain the state feedback gain:

$$
K = \begin{bmatrix} k_1 & k_2 & k_3 \end{bmatrix} = \begin{bmatrix} -2.038 & -0.22775 & -0.68 \end{bmatrix}
$$

## Page 12

<!-- printed page 176 -->

### 3.4.2 Ackermann's Formula

#### Case I: Controllable Canonical Form

Consider the transfer function of a plant

$$
G(s) = \frac{b_{n-1}s^{n-1} + \cdots b_1 s + b_0}{s^n + a_{n-1}s^{n-1} + \cdots a_1 s + a_0}
$$

Its controllable canonical form is

$$
\dot{x} = \begin{bmatrix} 0 & 1 & 0 & \cdots & 0 \\ 0 & 0 & 1 & \cdots & 0 \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & 0 & \cdots & 1 \\ -a_0 & -a_1 & -a_2 & \cdots & -a_{n-1} \end{bmatrix} x + \begin{bmatrix} 0 \\ 0 \\ \vdots \\ 0 \\ 1 \end{bmatrix} u
$$

$$
y = \begin{bmatrix} b_0 & b_1 & b_2 & \cdots & b_{n-1} \end{bmatrix} x
$$

## Page 13

<!-- printed page 177 -->

Let the state feedback be

$$
u = -Kx = -\begin{bmatrix} k_1 & k_2 & \cdots & k_n \end{bmatrix} x + r
$$

Then,

$$
\begin{aligned}
BK &= \begin{bmatrix} 0 \\ 0 \\ \vdots \\ 1 \end{bmatrix} \begin{bmatrix} k_1 & k_2 & \cdots & k_n \end{bmatrix} \\
&= \begin{bmatrix} 0 & 0 & \cdots & 0 \\ 0 & 0 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ k_1 & k_2 & \cdots & k_n \end{bmatrix}
\end{aligned}
$$

and the closed-loop system matrix is

## Page 14

<!-- printed page 178 -->

$$
A - BK = \begin{bmatrix} 0 & 1 & 0 & \cdots & 0 \\ 0 & 0 & 1 & \cdots & 0 \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & 0 & \cdots & 1 \\ -(a_0 + k_1) & -(a_1 + k_2) & -(a_2 + k_3) & \cdots & -(a_{n-1} + k_n) \end{bmatrix}
$$

It is clear that the closed-loop system characteristic equation is

$$
\begin{aligned}
&|sI - (A - BK)| \\
&= s^n + (a_{n-1} + k_n)s^{n-1} + \cdots (a_1 + k_2)s + (a_0 + k_1) = 0
\end{aligned}
\tag{3.19}
$$

On the other hand, from the desired closed-loop poles, we can know the desirable C.E.:

$$
\begin{aligned}
\alpha(s) &= (s - s_1)(s - s_2)\cdots(s - s_n) \\
&= s^n + \alpha_{n-1}s^{n-1} + \cdots \alpha_1 s + \alpha_0 = 0
\end{aligned}
\tag{3.20}
$$

## Page 15

<!-- printed page 179 -->

By comparing (3.19) and (3.20), we get

$$
a_{i-1} + k_i = \alpha_{i-1}, \qquad i = 1, 2, \cdots, n
$$

i.e. $k_i = \alpha_{i-1} - a_{i-1}, i = 1, 2, \cdots, n$.

#### Case II: General form

Given the state-space model:

$$
\begin{aligned}
\dot{x} &= Ax + Bu \\
y &= Cx
\end{aligned}
$$

which is not in the controllable canonical form. Assume the system is controllable, i.e. the controllability matrix

$$
Q = \begin{bmatrix} B & AB & \cdots & A^{n-1}B \end{bmatrix}
$$

## Page 16

<!-- printed page 180 -->

is of *rank(Q)= n* (or $|Q| \ne 0$, invertible).

Assume the desired CE is

$$
\alpha(s) = s^n + \alpha_{n-1}s^{n-1} + \cdots \alpha_1 s + \alpha_0
$$

Then, the required state feedback can be computed by the Ackermann's formula:

$$
K = \begin{bmatrix} 0 & 0 & \cdots & 1 \end{bmatrix} Q^{-1} \alpha(A)
$$

where

$$
\alpha(A) = A^n + \alpha_{n-1}A^{n-1} + \cdots \alpha_1 A + \alpha_0 I
$$

**Example 3.15** Consider the system

$$
\dot{x} = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} x + \begin{bmatrix} 0 \\ 1 \end{bmatrix} u
$$

## Page 17

<!-- printed page 181 -->

Design a state feedback control $u = -Kx + r$ such that the closed-poles are $-1 \pm j1$.

The desired CE is

$$
\alpha(s) = (s + 1 - j1)(s + 1 + j1) = s^2 + 2s + 2
$$

The controllability matrix

$$
Q = \begin{bmatrix} B & AB \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}
$$

Since $|Q| = -1 \ne 0,$ the system is controllable.

$$
Q^{-1} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}
$$

## Page 18

<!-- printed page 182 -->

$$
\begin{aligned}
\alpha(A) &= A^2 + 2A + 2I \\
&= \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} + 2\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} + 2\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} \\
&= \begin{bmatrix} 2 & 2 \\ 0 & 2 \end{bmatrix}
\end{aligned}
$$

Using the Ackermann's formula, the feedback gain is

$$
K = \begin{bmatrix} 0 & 1 \end{bmatrix} Q^{-1} \alpha(A) = \begin{bmatrix} 2 & 2 \end{bmatrix}
$$

**Example 3.16** We consider the rotary arm version of an inverted pendulum as shown in Fig.3.4.

> **Figure:** Photograph (Fig.3.4, no printed caption) of a rotary inverted pendulum lab apparatus: a grey box-shaped base on a round plate carrying a horizontal rotating arm, with a thin pendulum rod attached at the arm tip and pointing upward; cables and a small electronics board with a heat sink are visible at the base.

In the upward position, the linearized model is (from K.V. Ling)

## Page 19

<!-- printed page 183 -->

$$
\begin{aligned}
\dot{x} &= Ax + Bu \\
y &= Cx
\end{aligned}
$$

> **Figure:** Small schematic of the rotary pendulum geometry, placed to the right of the equations. A pendulum rod with a tip mass labeled $m_1$ and length labeled $l_1$; a vertical reference line with angle $\beta$ between it and the rod; coordinate axes labeled x, y, z; a horizontal arm of length labeled $L_0$; angles labeled $\alpha$ (in the horizontal plane near the x axis) and $\theta$ (around the arm pivot).

where $x = \begin{bmatrix} \omega & \dot{\theta} & \theta \end{bmatrix}^T$ with $\omega$ the angular velocity of the arm and $\theta$ is the angular position of the pendulum.

$$
\begin{aligned}
A &= \begin{bmatrix} -1.25 & -0.0071 & -0.5928 \\ -6.9724 & -0.5329 & -44.5746 \\ 0 & 1 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 0.5388 \\ -3.0056 \\ 0 \end{bmatrix} \\
C &= \begin{bmatrix} 0 & 0 & 1 \end{bmatrix}
\end{aligned}
$$

Design a feedback gain to place the closed-loop system poles at $-6, \quad -2.3 \pm j5.5$.

The eigenvalues of the matrix $A$ (open-loop poles) are

$$
-6.8978, \quad -1.3435, \quad 6.4584
$$

## Page 20

<!-- printed page 184 -->

Clearly, there exists an unstable pole in the open-loop. Why?

From the desired closed-loop poles, we can know the desired characteristic CE:

$$
\begin{aligned}
\alpha(s) &= (s + 6)(s^2 + 4.6s + 35.54) \\
&= s^3 + 10.6s^2 + 63.14s + 213.24
\end{aligned}
$$

Using Matlab, it can be computed

$$
\begin{aligned}
Q &= \begin{bmatrix} B & AB & A^2B \end{bmatrix} \\
&= \begin{bmatrix} 0.5388 & -0.6948 & 0.8751 \\ 3.0056 & -5.3584 & 141.6736 \\ 0 & 3.0056 & -5.3584 \end{bmatrix}
\end{aligned}
$$
<!-- sic: row 2, column 1 of Q is printed as 3.0056 (positive), although B on page 19 has -3.0056 as its second entry -->

and

## Page 21

<!-- printed page 185 -->

$$
Q^{-1} = \begin{bmatrix} 1.7039 & 0.0273 & 0.4425 \\ -0.0691 & 0.0124 & 0.3388 \\ -0.0388 & 0.0069 & 0.0034 \end{bmatrix}
$$

$$
\alpha(A) = \begin{bmatrix} 153.4 & -5.9 & -59.7 \\ -637.1 & 612 & 4600.9 \\ -61.5 & 102.4 & 666.1 \end{bmatrix}
$$

The feedback is then

$$
\begin{aligned}
K &= \begin{bmatrix} 0 & 0 & 1 \end{bmatrix} Q^{-1} \alpha(A) \\
&= \begin{bmatrix} -10.58 & 4.83 & 36.57 \end{bmatrix}
\end{aligned}
$$

With $u = -Kx + r$, the closed-loop system is

$$
\begin{aligned}
\dot{x} &= (A - BK)x + Br \\
y &= Cx
\end{aligned}
$$

## Page 22

<!-- printed page 186 -->

The step response is obtained below, which indicates that the control law is able to stabilize the pendulum (make $\theta$ converge to zero).

> **Figure:** MATLAB plot titled "Step Response". Y axis "Amplitude" with ticks -0.01, -0.005, 0, 0.005, 0.01, 0.015, 0.02, 0.025, 0.03, 0.035, 0.04; x axis "Time (sec)" with ticks 0, 0.5, 1, 1.5, 2, 2.5. A dashed horizontal line at 0. The blue curve starts at 0, rises to a peak of about 0.038 near t = 0.35, falls through zero near t = 0.75 to a minimum of about -0.008 near t = 1, crosses zero again near t = 1.3, reaches a small positive peak of about 0.002 near t = 1.5, dips slightly below zero around t = 2, and settles near 0 by t = 2.5.

Matlab commands:

```
>A=[];B=[];
```

## Page 23

<!-- printed page 187 -->

```
>J=[-6   -2.3+j5.5.   -2.3-j5.5]
```
<!-- sic: "j5.5." with a trailing period inside the vector, as printed -->

```
>K=acker(A,B,J)
```

**Remark:**

1) Ackermann's formua can be easily applied to design a state feedback gain using Matlab. <!-- sic: "formua" -->

2) In practice, it is usual that not all state variables are measurable. For example, in the inverted pendulum system, we may only measure the angular positions of the arm and pendulum. In this case, an observer is needed to estimate the state. That is, we shall also concern with the observer design in which the concept

## Page 24

<!-- printed page 188 -->

of observability plays an important role. This, however, is beyond the scope of the course.
