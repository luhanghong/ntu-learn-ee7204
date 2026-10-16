---
course: 26S1 EE7204 Linear Systems
course_part: "Part I (Prof. Xie Lihua, School of EEE)"
content_item: State Variable Techniques 3.1: Introduction
source_pdf: state-variable-techniques-3-1-introduction.pdf
source_pages: 24
conversion: manual transcription from rendered page images, verified page by page
---

# State Variable Techniques 3.1: Introduction

> Structured transcription of `state-variable-techniques-3-1-introduction.pdf`. The PDF remains the authoritative source for figures and layout. Figures are described in text; equations are typeset in LaTeX.

## Page 1

<!-- printed page 110 -->

### Chapter 3

### STATE VARIABLE TECHNIQUES

Contents

1. State-space representation
2. Canonical forms
3. Solution of state equations
4. Controllability and observability
5. State feedback design

## Page 2

<!-- printed page 111 -->

### 3.1 Introduction

As you have studied, the behavior of a dynamic system can be described by an ordinary differential equation (ODE) or a transfer function. A state-space model is another representation which uses a group of first order ODEs.

**Example 3.1**

The input-output relationship of a servo motor can be described by a transfer function

$$
\frac{Y(s)}{U(s)} = \frac{K}{s(Ts+1)} = \frac{K/T}{s(s+1/T)}
$$

or a second order ODE

$$
\ddot{y} + \frac{1}{T}\dot{y} = \frac{K}{T}u \tag{3.1}
$$

## Page 3

<!-- printed page 112 -->

where $y$ is the angular position of the motor and $u$ is the input voltage.

If we introduce

$$
x_1 = y,\ \ x_2 = \dot{y} \Rightarrow \dot{x}_1 = x_2 \tag{3.2}
$$

then from the ODE (3.1) we have

$$
\dot{x}_2 = \ddot{y} = -\frac{1}{T}\dot{y} + \frac{K}{T}u = -\frac{1}{T}x_2 + \frac{K}{T}u \tag{3.3}
$$

Putting (3.2) and (3.3) together leads to a state-space model:

$$
\begin{aligned}
\begin{bmatrix} \dot{x}_1 \\ \dot{x}_2 \end{bmatrix} &= \begin{bmatrix} 0 & 1 \\ 0 & -1/T \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} + \begin{bmatrix} 0 \\ K/T \end{bmatrix} u \\
y &= \begin{bmatrix} 1 & 0 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix}
\end{aligned} \tag{3.4}
$$

That is, a second order ODE can be described by two first order ODEs. In

## Page 4

<!-- printed page 113 -->

general, an $n$-th order ODE can be represented by $n$ first order ODEs.

The general form of a state-space model is

$$
\begin{aligned}
\dot{x} &= Ax + Bu \\
y &= Cx + Du
\end{aligned} \tag{3.5}
$$

where $x = \begin{bmatrix} x_1 & x_2 & \cdots & x_n \end{bmatrix}^T$ is the state vector, $u = \begin{bmatrix} u_1 & \cdots & u_m \end{bmatrix}^T$ is the input vector and $y = \begin{bmatrix} y_1 & \cdots & y_p \end{bmatrix}^T$ is the output vector. Here, "$T$" is the transpose. $(A, B, C, D)$ are system matrices:

$$
A = \begin{bmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{n1} & a_{n2} & \cdots & a_{nn} \end{bmatrix}, \quad B = \begin{bmatrix} b_{11} & \cdots & b_{1m} \\ b_{21} & \cdots & b_{2m} \\ \vdots & \vdots & \vdots \\ b_{n1} & \cdots & b_{nm} \end{bmatrix}
$$

## Page 5

<!-- printed page 114 -->

$$
C = \begin{bmatrix} c_{11} & c_{12} & \cdots & c_{1n} \\ \vdots & \vdots & \vdots & \vdots \\ c_{p1} & c_{p2} & \cdots & c_{pn} \end{bmatrix}, \quad D = \begin{bmatrix} d_{11} & \cdots & d_{1m} \\ \vdots & \ddots & \vdots \\ d_{p1} & \cdots & d_{pm} \end{bmatrix},
$$

Note that $x, u, y$ are functions of time, i.e. they should be $x(t), u(t), y(t)$. However, for notational simplification, the dependence on $t$ will be dropped.

Advantages of state-space techniques:

- *To study more general models.* A state-space model can describe multi-input and multi-output (MIMO), time-varying and nonlinear systems.

## Page 6

<!-- printed page 115 -->

- *To perform computer aided analysis and design.* Analysis of system stability and performance and design of optimal systems can be carried out by state-space techniques.

- *To study both internal and external behaviors of systems.* For example, the state-space model (3.4) describes not only the output (position, $x_1$) but also the velocity ($x_2$). A transfer function only presents the output of the system, which may not reflect the internal behavior including stability.

For the sake of simplicity of presentation, we only consider single input single output (SISO) systems in this course. That is, the

## Page 7

<!-- printed page 116 -->

input $u$ and output $y$ in (3.5) will be scalars ($m = p = 1$) rather than vectors.

### 3.2 Canonical Forms

Consider a transfer function of the form:

$$
\begin{aligned}
\frac{Y(s)}{U(s)} &= \frac{b_{n-1}s^{n-1} + \cdots + b_1 s + b_0}{s^n + a_{n-1}s^{n-1} + \cdots + a_1 s + a_0} \\
&= \frac{b_{n-1}s^{-1} + \cdots + b_1 s^{-(n-1)} + b_0 s^{-n}}{1 + a_{n-1}s^{-1} + \cdots + a_1 s^{-(n-1)} + a_0 s^{-n}}
\end{aligned}
$$

#### (a) Controllable canonical form (CCF)

## Page 8

<!-- printed page 117 -->

For simplicity, consider the case of $n = 3$, i.e.

$$
Y(s) = \frac{b_2 s^{-1} + b_1 s^{-2} + b_0 s^{-3}}{1 + a_2 s^{-1} + a_1 s^{-2} + a_0 s^{-3}} U(s)
$$

Define

$$
W(s) = \frac{1}{1 + a_2 s^{-1} + a_1 s^{-2} + a_0 s^{-3}} U(s)
$$

Then,

$$
W(s) = U(s) - (a_2 s^{-1} + a_1 s^{-2} + a_0 s^{-3}) W(s)
$$

$$
Y(s) = (b_2 s^{-1} + b_1 s^{-2} + b_0 s^{-3}) W(s)
$$

which lead to the block diagram in Fig 3.1.

## Page 9

<!-- printed page 118 -->

> **Figure:** Block diagram of the controllable canonical form. Input "u(t)" enters a summing junction (no sign marked on this input); the junction output is labeled "w" and feeds a chain of three integrator blocks $\frac{1}{s}$ in series. The output of the first integrator is labeled $x_3$, the output of the second $x_2$, and the output of the third $x_1$. Feedback paths: $x_3 \to$ block $a_2 \to$ summing junction (-); $x_2 \to$ block $a_1 \to$ summing junction (-); $x_1 \to$ block $a_0 \to$ summing junction (-). Feedforward paths: $x_3 \to$ block $b_2 \to$ output summing junction (+); $x_2 \to$ block $b_1 \to$ output summing junction (+); $x_1 \to$ block $b_0 \to$ output summing junction (+). The output summing junction produces "y(t)".
>
> Caption: Fig. 3.1 Controllable canonical form

Define the state variables $x_1, x_2, x_3$ as indicated in Fig. 3.1 and denote the state vector $x = \begin{bmatrix} x_1 & x_2 & x_3 \end{bmatrix}^T$. Note for a third order system, three state variables are sufficient.

From Fig. 3.1, we have the following:

## Page 10

<!-- printed page 119 -->

$$
\begin{aligned}
\dot{x}_1 &= x_2 \\
\dot{x}_2 &= x_3 \\
\dot{x}_3 &= w = -a_0 x_1 - a_1 x_2 - a_2 x_3 + u \\
y &= b_0 x_1 + b_1 x_2 + b_2 x_3
\end{aligned}
$$

i.e.

$$
\begin{aligned}
\dot{x} &= \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -a_0 & -a_1 & -a_2 \end{bmatrix} x + \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} u \\
y &= \begin{bmatrix} b_0 & b_1 & b_2 \end{bmatrix} x
\end{aligned}
$$

which is called the Controllable Canonical Form (CCF). The CCF plays an important role in state feedback design.

**Example 3.2** Let

## Page 11

<!-- printed page 120 -->

$$
G(s) = \frac{2s+1}{s^3 + 2s^2 + 3s + 1}
$$

Its CCF is

$$
\dot{x} = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ -1 & -3 & -2 \end{bmatrix} x + \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} u
$$

$$
y = \begin{bmatrix} 1 & 2 & 0 \end{bmatrix} x
$$

The above canonical form can be easily extended to a general $n$-th order system:

$$
\begin{aligned}
\dot{x} &= A_c x + B_c u \\
y &= C_c x
\end{aligned} \tag{3.6}
$$

where

## Page 12

<!-- printed page 121 -->

$$
A_c = \begin{bmatrix} 0 & 1 & 0 & \cdots & 0 \\ 0 & 0 & 1 & \cdots & 0 \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & 0 & \cdots & 1 \\ -a_0 & -a_1 & -a_2 & \cdots & -a_{n-1} \end{bmatrix}, \quad B_c = \begin{bmatrix} 0 \\ 0 \\ \vdots \\ 0 \\ 1 \end{bmatrix}
$$

$$
C_c = \begin{bmatrix} b_0 & b_1 & b_2 & \cdots & b_{n-1} \end{bmatrix}
$$

**Example 3.3** Given the transfer function of a system

$$
\frac{Y(s)}{U(s)} = \frac{s^2+3}{s^2-2s+2} = 1 + \frac{2s+1}{s^2-2s+2}
$$

Then,

$$
Y(s) = U(s) + \frac{2s+1}{s^2-2s+2} U(s)
$$

## Page 13

<!-- printed page 122 -->

Its controllable canonical form is

$$
\begin{aligned}
\dot{x} &= \begin{bmatrix} 0 & 1 \\ -2 & 2 \end{bmatrix} x + \begin{bmatrix} 0 \\ 1 \end{bmatrix} u \\
y &= \begin{bmatrix} 1 & 2 \end{bmatrix} x + u
\end{aligned}
$$

#### (b) Observable Canonical Form (OCF)

$$
\begin{aligned}
G(s) = \frac{Y(s)}{U(s)} &= \frac{b_2 s^2 + b_1 s + b_0}{s^3 + a_2 s^2 + a_1 s + a_0} \\
&= \frac{b_2 s^{-1} + b_1 s^{-2} + b_0 s^{-3}}{1 + a_2 s^{-1} + a_1 s^{-2} + a_0 s^{-3}}
\end{aligned}
$$

Define

## Page 14

<!-- printed page 123 -->

$$
\begin{aligned}
W(s) &= (b_2 s^{-1} + b_1 s^{-2} + b_0 s^{-3}) U(s) \\
Y(s) &= \frac{1}{1 + a_2 s^{-1} + a_1 s^{-2} + a_0 s^{-3}} W(s)
\end{aligned}
$$

or

$$
Y(s) = W(s) - (a_2 s^{-1} + a_1 s^{-2} + a_0 s^{-3}) Y(s)
$$

A block diagram can then be drawn:

> **Figure:** Block diagram of the observable canonical form. Input "u(t)" runs along the top and branches down into three gain blocks $b_0$, $b_1$, $b_2$. Along the middle, a chain: summing junction 1 -> integrator $\frac{1}{s}$ (output labeled $x_1$) -> summing junction 2 -> integrator $\frac{1}{s}$ (output labeled $x_2$) -> summing junction 3 -> integrator $\frac{1}{s}$ (output labeled $x_3$) -> output "y(t)". Summing junction 1: $b_0$ from above (+), $a_0$ from below (-). Summing junction 2: $x_1$ from the left (+), $b_1$ from above (+), $a_1$ from below (-). Summing junction 3: $x_2$ from the left (+), $b_2$ from above (+), $a_2$ from below (-). A feedback line from $x_3$ runs along the bottom and feeds up into the blocks $a_0$, $a_1$, $a_2$.
>
> Caption: Fig. 3.2 Observable canonical form

## Page 15

<!-- printed page 124 -->

From Fig. 3.2, define the state vector $x = \begin{bmatrix} x_1 & x_2 & x_3 \end{bmatrix}^T$. Then,

$$
\begin{aligned}
\dot{x}_1 &= -a_0 x_3 + b_0 u \\
\dot{x}_2 &= x_1 - a_1 x_3 + b_1 u \\
\dot{x}_3 &= x_2 - a_2 x_3 + b_2 u \\
y &= x_3
\end{aligned}
$$

We have the observable canonical form:

$$
\begin{aligned}
\dot{x} &= \begin{bmatrix} 0 & 0 & -a_0 \\ 1 & 0 & -a_1 \\ 0 & 1 & -a_2 \end{bmatrix} x + \begin{bmatrix} b_0 \\ b_1 \\ b_2 \end{bmatrix} u \\
y &= \begin{bmatrix} 0 & 0 & 1 \end{bmatrix} x
\end{aligned}
$$

Again, the above OCF can be easily extended to a general $n$-th order system:

## Page 16

<!-- printed page 125 -->

$$
\begin{aligned}
\dot{x} &= A_o x + B_o u \\
y &= C_o x
\end{aligned} \tag{3.7}
$$

where

$$
A_o = \begin{bmatrix} 0 & 0 & \cdots & 0 & -a_0 \\ 1 & 0 & \cdots & 0 & -a_1 \\ 0 & 1 & \cdots & 0 & -a_2 \\ \vdots & \vdots & \ddots & \vdots & \vdots \\ 0 & 0 & \cdots & 1 & -a_{n-1} \end{bmatrix}, \quad B_o = \begin{bmatrix} b_0 \\ b_1 \\ b_2 \\ \vdots \\ b_{n-1} \end{bmatrix}
$$

$$
C_o = \begin{bmatrix} 0 & 0 & \cdots & 0 & 1 \end{bmatrix}
$$

**Example 3.4** Consider again the transfer function as in Example 3.2

$$
G(s) = \frac{2s+1}{s^3 + 2s^2 + 3s + 1}
$$

## Page 17

<!-- printed page 126 -->

The observable canonical form is

$$
\dot{x} = \begin{bmatrix} 0 & 0 & -1 \\ 1 & 0 & -3 \\ 0 & 1 & -2 \end{bmatrix} x + \begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix} u
$$

$$
y = \begin{bmatrix} 0 & 0 & 1 \end{bmatrix} x
$$

Examples 3.2 and 3.4 indicate that state-space representation of a system is not unique.

**Duality:**

It can be observed from (3.6) and (3.7) that the CCF and OCF have the following relationship (duality)

## Page 18

<!-- printed page 127 -->

$$
A_o = A_c^T, \quad B_o = C_c^T, \quad C_o = B_c^T
$$

#### Relationship between state-space model and transfer function

Given a state-space representation

$$
\begin{aligned}
\dot{x} &= Ax + Bu \\
y &= Cx + Du
\end{aligned}
$$

By applying the Laplace transform assuming zero initial condition,

$$
sX(s) = AX(s) + BU(s)
$$

i.e.

$$
X(s) = (sI - A)^{-1} BU(s)
$$

## Page 19

<!-- printed page 128 -->

Then from the output equation

$$
\begin{aligned}
Y(s) &= CX(s) + DU(s) \\
&= C(sI - A)^{-1} BU(s) + DU(s)
\end{aligned}
$$

which leads to the transfer function

$$
\frac{Y(s)}{U(s)} = C(sI - A)^{-1} B + D
$$

**Example 3.5** Consider the system

$$
\begin{aligned}
\dot{x} &= \begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix} x + \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} u \\
y &= \begin{bmatrix} 0 & 0 & 1 \end{bmatrix} x
\end{aligned}
$$

We have

## Page 20

<!-- printed page 129 -->

$$
|sI - A| = \begin{vmatrix} s & 1 & 0 \\ -1 & s & -1 \\ 0 & 0 & s \end{vmatrix} = s(s^2 + 1)
$$

$$
\begin{aligned}
G(s) &= C(sI - A)^{-1} B + D \\
&= \begin{bmatrix} 0 & 0 & 1 \end{bmatrix} \frac{1}{|sI - A|} \begin{bmatrix} * & * & * \\ * & * & * \\ * & * & s^2 + 1 \end{bmatrix} \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} + 0 \\
&= \frac{s^2 + 1}{s(s^2 + 1)} = \frac{1}{s}
\end{aligned}
$$

**Note:**

- $3^{\text{rd}}$ order state-space system but $1^{\text{st}}$ order transfer function!
- When constructing $adj(sI - A)$, consider only terms which are relevant by looking at the $B$ and $C$ matrices.

## Page 21

<!-- printed page 130 -->

**Remark:**

1) The conversion from a state-space representation to the transfer function or from the transfer function to a state-space representation can be performed using Matlab:

   ```
   [num,den]=ss2tf(A,B,C,D,iu)
   ```

   where iu is the *i*-th input (for SISO system, iu=1).

   ```
   [A,B,C,D]=tf2ss(num,den)
   ```

2) State-space representation of a system is not unique, depending on the choice of the state variables. In fact, for a state-space model

## Page 22

<!-- printed page 131 -->

<!-- continuation of Remark item 2 from the previous page -->

$$
\begin{aligned}
\dot{x} &= Ax + Bu \\
y &= Cx + Du
\end{aligned}
$$

if we apply a similarity transformation $x = Pz$, where $P$ is a non-singular matrix, then

$$
\begin{aligned}
P\dot{z} &= APz + Bu \\
y &= CPz + Du
\end{aligned}
$$

which gives rise to a new state-space model with state vector $z$ instead of $x$:

$$
\begin{aligned}
\dot{z} &= P^{-1}APz + P^{-1}Bu \\
y &= CPz + Du
\end{aligned}
$$

However, the transfer function remains the same:

## Page 23

<!-- printed page 132 -->

$$
\begin{aligned}
\frac{Y(s)}{U(s)} &= CP(sI - P^{-1}AP)^{-1} P^{-1}B + D \\
&= CP[P^{-1}(sI - A)P]^{-1} P^{-1}B + D \\
&= C(sI - A)^{-1} B + D
\end{aligned}
$$

**Poles of Systems:**

For a state-space representation:

$$
\begin{aligned}
\dot{x} &= Ax + Bu \\
y &= Cx + Du
\end{aligned}
$$

its transfer function is

$$
\begin{aligned}
G(s) &= C(sI - A)^{-1} B + D \\
&= C\frac{adj(sI - A)}{|sI - A|} B + D \\
&= \frac{C\,adj(sI - A)B + D|sI - A|}{|sI - A|}
\end{aligned}
$$

## Page 24

<!-- printed page 133 -->

where $adj(\bullet)$ means the adjoint matrix. It is clear that the system poles are given by

$$
|sI - A| = 0
$$

whose solutions are in fact the eigenvalues of the matrix $A$. Hence, the eigenvalues of the system matrix $A$ are the poles of the system.
