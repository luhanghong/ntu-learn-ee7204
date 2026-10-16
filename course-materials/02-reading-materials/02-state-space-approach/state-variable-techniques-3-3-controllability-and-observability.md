---
course: 26S1 EE7204 Linear Systems
course_part: "Part I (Prof. Xie Lihua, School of EEE)"
content_item: "State Variable Techniques 3.3: Controllability and Observability"
source_pdf: state-variable-techniques-3-3-controllability-and-observability.pdf
source_pages: 14
conversion: manual transcription from rendered page images, verified page by page
---

# State Variable Techniques 3.3: Controllability and Observability

> Structured transcription of `state-variable-techniques-3-3-controllability-and-observability.pdf`. The PDF remains the authoritative source for figures and layout. Figures are described in text; equations are typeset in LaTeX.

## Page 1

<!-- printed page 151 -->

### 3.3 Controllability and Observability

The concepts of controllability and observability play an important role in modern control engineering. They were introduced by R.E. Kalman in 1960.

Consider the state-space system

$$
\begin{aligned}
\dot{x} &= Ax + Bu \\
y &= Cx
\end{aligned}
\tag{3.13}
$$

where

- $x$ = state vector ($n$-vector)
- $u$ = control input
- $y$ = output
- $A$ = $n \times n$ matrix
- $B$ = $n \times 1$ matrix

## Page 2

<!-- printed page 152 -->

- $C$ = $1 \times n$ matrix.

The system is said to be *state controllable* if it is possible to find an unconstrained control input $u(t)$ to transfer the system from any initial state $x(t_0)$ to any other state $x(t_f)$in a finite interval of time $t_f - t_0$. When all state variables are controllable, the system is said to be *completely state controllable* or simply *controllable.* Otherwise, the system is said to be uncontrollable.

<!-- sic: page 2, no space between "x(t_f)" and "in" in the rendered source -->

The system is said to be *observable* if given any input $u(t)$, it is possible to determine the initial state $x(t_0)$ from the output $y(t)$ over a finite time interval $t_0 \le t \le t_f$.

## Page 3

<!-- printed page 153 -->

To better illustrate the concepts of controllability and observability, let us consider the bridge circuit:

> **Figure:** Bridge circuit. A voltage source (circle) on the left, labeled $u$ just to its right. From its top terminal a wire runs through an inductor labeled $L$ (current label $i_L$ above the wire, to the right of $L$) to the top node of a diamond-shaped resistor bridge. The bridge has resistor $R_1$ from the top node to the left node, $R_2$ from the top node to the right node, $R_3$ from the left node to the bottom node, and $R_4$ from the right node to the bottom node. A capacitor labeled $C$ connects the left and right nodes across the middle of the bridge; its voltage is labeled $u_c$. The bottom node of the bridge is wired back to the bottom terminal of the source $u$.

The input of the system is $u$ and we select the inductor current $i_L$ and capacitor voltage $u_c$ to be the state variables. The output is the voltage $u_c$.

When $R_1 R_4 \ne R_2 R_3$, i.e. the bridge is not balanced, we can choose the input $u$ to change the state variables $i_L$ and $u_c$. The state is completely controllable.

## Page 4

<!-- printed page 154 -->

On the other hand, since $y = u_c$, so the initial value $u_c(0)$ is clearly known for given output. Also, there exists relationship between the output $u_c$ and $i_L$, we can determine $i_L(0)$ from the output $u_c$. So, the system is *observable*.

When $R_1 R_4 = R_2 R_3$, i.e. the bridge is balanced, $u_c$ will not be controllable as it is always zero. The system is not controllable. In this case, from the output we cannot determine $i_L(0)$, i.e. the system is not observable.

### Criteria for controllability and observability

## Page 5

<!-- printed page 155 -->

The system (3.13) is controllable if and only if $rank(Q) = n$, where

$$
Q = \begin{bmatrix} B & AB & \cdots & A^{n-1}B \end{bmatrix}
$$

and $n$ is the order of the system. $Q$ is also called the controllability matrix. For SISO systems, $rank(Q) = n$ is equivalent to $\det(Q) \ne 0$.

On the other hand, the system is observable if and only if $rank(W) = n$, where

$$
W = \begin{bmatrix} C \\ CA \\ \vdots \\ CA^{n-1} \end{bmatrix}
$$

## Page 6

<!-- printed page 156 -->

$W$ is called the observability matrix.

**Example 3.9** Consider the bridge circuit. Let $L = C = 1$. Then, it is easy to obtain the state-space model:

$$
\begin{aligned}
\begin{bmatrix} \dot{i}_L \\ \dot{u}_c \end{bmatrix} &= \begin{bmatrix} a & b \\ c & d \end{bmatrix} \begin{bmatrix} i_L \\ u_c \end{bmatrix} + \begin{bmatrix} 1 \\ 0 \end{bmatrix} u \\
y = u_c &= \begin{bmatrix} 0 & 1 \end{bmatrix} \begin{bmatrix} i_L \\ u_c \end{bmatrix}
\end{aligned}
$$

where

$$
a = -\frac{R_1 R_2}{R_1 + R_2} - \frac{R_3 R_4}{R_3 + R_4}, \quad b = \frac{R_1}{R_1 + R_2} - \frac{R_3}{R_3 + R_4}
$$

$$
c = \frac{R_2 R_3 - R_1 R_4}{(R_1 + R_2)(R_3 + R_4)}, \quad d = -\frac{1}{R_1 + R_2} - \frac{1}{R_3 + R_4}
$$

## Page 7

<!-- printed page 157 -->

The controllability and observability matrices are

$$
Q = \begin{bmatrix} 1 & a \\ 0 & c \end{bmatrix}, \quad W = \begin{bmatrix} 0 & 1 \\ c & d \end{bmatrix}
$$

Note that when $R_1 R_4 = R_2 R_3$, $c = 0$ and $rank(Q) = 1 < 2$ and $rank(W) = 1 < 2$. The system is not controllable and not observable.

When $R_1 R_4 \ne R_2 R_3$, $c \ne 0$ and $rank(Q) = 2$ and $rank(W) = 2$. The system is controllable and observable.

**Remark:**

## Page 8

<!-- printed page 158 -->

1) Like stability, controllability and observability are structure property of a system. They have nothing to do with input. They play an important role in feedback control design.

2) For system

   $$
   \begin{aligned}
   \dot{x} &= Ax + Bu \\
   y &= Cx
   \end{aligned}
   $$

   introduce a linear transformation: $x = Pz$, where $P$ is a non-singular matrix. The transformed system is given by

   $$
   \begin{aligned}
   \dot{z} &= P^{-1}APz + P^{-1}Bu \\
   y &= CPz
   \end{aligned}
   $$

## Page 9

<!-- printed page 159 -->

   The above transformation does not change the controllability and observability of the system. That is, if the original system is controllable and observable, so is the transformed one.

3) For an uncontrollable or unobservable system, there will be a zero-pole cancellation when computing its transfer function.

**Example 3.10** Consider the system

$$
\begin{aligned}
\begin{bmatrix} \dot{x}_1 \\ \dot{x}_2 \end{bmatrix} &= \begin{bmatrix} 0 & 1 \\ 2.5 & -1.5 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} + \begin{bmatrix} 1 \\ 1 \end{bmatrix} u \\
y &= \begin{bmatrix} 1 & 0 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix}
\end{aligned}
$$

## Page 10

<!-- printed page 160 -->

Controllability matrix

$$
Q = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}
$$

$rank(Q) = 1 < 2$. The system is not completely controllable. Its transfer function can be computed as

$$
G(s) = C(sI - A)^{-1} B = \frac{s + 2.5}{(s + 2.5)(s - 1)}
$$

Clearly, there is a zero-pole cancellation.

To see why the system is not controllable, let us introduce a linear transformation:

$$
z = \begin{bmatrix} 1 & 0 \\ 1 & -1 \end{bmatrix} x
$$

## Page 11

<!-- printed page 161 -->

i.e. $z_1 = x_1, z_2 = x_1 - x_2$. Then, the transformed state-space model is

$$
\begin{aligned}
\dot{z}_1 &= z_1 - z_2 + u \\
\dot{z}_2 &= -2.5 z_2
\end{aligned}
$$

Clearly, the state variable $z_2$ is not influenced by the control input $u$. That is, the system is not controllable. Hence, the original system is not controllable.

**Example 3.11**

$$
\dot{x} = \begin{bmatrix} 1 & 2 & 0 \\ 3 & -1 & a \\ 0 & 0 & 2 \end{bmatrix} x + \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} u
$$

Then,

## Page 12

<!-- printed page 162 -->

$$
AB = \begin{bmatrix} 0 \\ a \\ 2 \end{bmatrix}, \quad A^2 B = \begin{bmatrix} 2a \\ a \\ 4 \end{bmatrix}
$$

and the controllability matrix

$$
Q = \begin{bmatrix} 0 & 0 & 2a \\ 0 & a & a \\ 1 & 2 & 4 \end{bmatrix}
$$

It is clear that

$$
|Q| = \begin{vmatrix} 0 & 2a \\ a & a \end{vmatrix} = -2a^2
$$

Hence, the system is controllable if $a \ne 0$. If $a = 0$, it is not controllable. Can you explain?

## Page 13

<!-- printed page 163 -->

**Example 3.12** Consider the system

$$
\begin{aligned}
\begin{bmatrix} \dot{x}_1 \\ \dot{x}_2 \end{bmatrix} &= \begin{bmatrix} -1 & 0 \\ 0 & -2 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} + \begin{bmatrix} 1 \\ 0 \end{bmatrix} u \\
y &= \begin{bmatrix} 1 & c \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix}
\end{aligned}
$$

Study the observability of the system.

**Solution** The observability matrix

$$
W = \begin{bmatrix} C \\ CA \end{bmatrix} = \begin{bmatrix} 1 & c \\ -1 & -2c \end{bmatrix}
$$

$$
|W| = -c
$$

Therefore, if $c \ne 0$, the system is observable. Otherwise, it is unobservable.

## Page 14

<!-- printed page 164 -->

Please explain.

Note that the observability has nothing to do with the input matrix $B$.
