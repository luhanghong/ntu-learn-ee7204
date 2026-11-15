---
course: 26S1 EE7204 Linear Systems
course_part: "Part I (Prof. Xie Lihua, School of EEE)"
content_item: State Variable Techniques 3.2: Solution of State Equations
source_pdf: state-variable-techniques-3-2-solution-of-state-equations.pdf
source_pages: 17
conversion: manual transcription from rendered page images, verified page by page
---

# State Variable Techniques 3.2: Solution of State Equations

> Structured transcription of `state-variable-techniques-3-2-solution-of-state-equations.pdf`. The PDF remains the authoritative source for figures and layout. Figures are described in text; equations are typeset in LaTeX.

## Page 1

<!-- printed page 134 -->

### 3.2 Solution of State Equations

The standard form of the state equation is

$$
\dot{x}(t) = Ax(t) + Bu(t) \tag{3.8}
$$

Note that $x$ is a vector.

For a scalar ODE

$$
\dot{x} = ax + bu
$$

its solution can be obtained by applying Laplace transform:

$$
sX(s) - x(0) = aX(s) + bU(s)
$$

i.e.

$$
X(s) = \frac{x(0)}{s-a} + \frac{1}{s-a} bU(s) \tag{3.9}
$$

Note that

## Page 2

<!-- printed page 135 -->

$$
L^{-1}\left\{ \frac{1}{s-a} \right\} = e^{at}
$$

Also, recall the property that if in s-domain

$$
Y(s) = H(s)U(s)
$$

and $h(t)$ and $u(t)$ are respectively the inverse Laplace transforms of $H(s)$ and $U(s)$, then

$$
y(t) = \int_0^t h(t-\tau) u(\tau) d\tau
$$

By taking inverse Laplace transform on (3.9), we obtain the solution

$$
x(t) = e^{at} x(0) + \int_0^t e^{a(t-\tau)} bu(\tau) d\tau
$$

## Page 3

<!-- printed page 136 -->

Similarly, for system (3.8), applying the Laplace transform leads to

$$
sX(s) - x(0) = AX(s) + BU(s)
$$

where $x(0)$ is the initial state of the system. Hence,

$$
X(s) = (sI - A)^{-1} x(0) + (sI - A)^{-1} BU(s) \tag{3.10}
$$

Denote the inverse Laplace transform

$$
L^{-1}\{(sI - A)^{-1}\} \triangleq e^{At} = \Phi(t)
$$

$\Phi(t)$ is called the *transition matrix* or *fundamental matrix.*

## Page 4

<!-- printed page 137 -->

Therefore, from (3.10) we have

$$
x(t) = e^{At} x(0) + \int_0^t e^{A(t-\tau)} Bu(\tau) d\tau \tag{3.11}
$$

The above implies that the solution of the state $x(t)$ consists of two parts: the first is due to the initial state $x(0)$, named as *natural response* and other is due to the input, named as *forced response*.

When there is no input, i.e. $u(t) \equiv 0$,

$$
x(t) = e^{At} x(0)
$$

### Computation of $e^{At}$:

#### Method 1: Inverse Laplace transform

$$
e^{At} = L^{-1}\{(sI - A)^{-1}\}
$$

## Page 5

<!-- printed page 138 -->

**Example 3.6** Consider a satellite control system whose transfer function is given by $\frac{\theta(s)}{U(s)} = \frac{1}{Js^2}$, where $J$ is the moment of inertia and a state space model with $x = \begin{bmatrix} \theta & \dot{\theta} \end{bmatrix}^T$ is

$$
\dot{x} = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} x + \begin{bmatrix} 0 \\ 1/J \end{bmatrix} u
$$

Since $A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$,

$$
(sI - A)^{-1} = \begin{bmatrix} s & -1 \\ 0 & s \end{bmatrix}^{-1} = \begin{bmatrix} 1/s & 1/s^2 \\ 0 & 1/s \end{bmatrix}
$$

Then,

$$
e^{At} = L^{-1}\left\{(sI - A)^{-1}\right\} = \begin{bmatrix} 1 & t \\ 0 & 1 \end{bmatrix}
$$

## Page 6

<!-- printed page 139 -->

#### Method 2: Taylor expansion

Recall that for a scalar case

$$
e^{at} = 1 + at + a^2 \frac{t^2}{2!} + a^3 \frac{t^3}{3!} + \cdots
$$

Similarly, for matrix exponential, we have

$$
e^{At} = I + At + A^2 \frac{t^2}{2!} + A^3 \frac{t^3}{3!} + \cdots \tag{3.12}
$$

For the example 3.6,

$$
\begin{aligned}
A &= \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \\
A^2 &= \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix},
\end{aligned}
$$

$$
A^3 = 0, \cdots, A^n = 0
$$

## Page 7

<!-- printed page 140 -->

Hence,

$$
e^{At} = I + At = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} + \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} t = \begin{bmatrix} 1 & t \\ 0 & 1 \end{bmatrix}
$$

In general, this method is suitable for computation using computers.

#### Method 3: Diagonalization of Matrix $A$

If there is a linear transformation matrix $P$ such that

$$
\begin{aligned}
P^{-1} A P = \Sigma &= diag\left\{\lambda_1, \lambda_2, \cdots, \lambda_n\right\} \\
&= \begin{bmatrix} \lambda_1 & 0 & \cdots & 0 \\ 0 & \lambda_2 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & 0 & \lambda_n \end{bmatrix}
\end{aligned}
$$

## Page 8

<!-- printed page 141 -->

then $A = P \Sigma P^{-1}$ and

$$
e^{At} = P e^{\Sigma t} P^{-1}
$$

(you may verify this using (3.12))

with

$$
e^{\Sigma t} = diag\left\{e^{\lambda_1 t}, e^{\lambda_2 t}, \cdots, e^{\lambda_n t}\right\}
$$

The key to this approach is to find the linear transformation matrix $P$. Suppose the matrix $A$ has distinct eigenvalues $\lambda_1, \lambda_2, \cdots \lambda_n$. Let $v_1, v_2, \cdots, v_n$ be the corresponding eigenvectors. Then,

$$
\begin{aligned}
A v_1 &= \lambda_1 v_1 \\
A v_2 &= \lambda_2 v_2 \\
&\vdots \\
A v_n &= \lambda_n v_n
\end{aligned}
$$

## Page 9

<!-- printed page 142 -->

i.e.

$$
A \begin{bmatrix} v_1 & v_2 & \cdots & v_n \end{bmatrix} = \begin{bmatrix} v_1 & v_2 & \cdots & v_n \end{bmatrix} \Sigma
$$

Let $P = \begin{bmatrix} v_1 & v_2 & \cdots & v_n \end{bmatrix}$. Since for distinct eigenvalues, their eigenvectors are independent of each other. Then, $P$ is non-singular.

$$
AP = P \Sigma \Rightarrow P^{-1} A P = \Sigma
$$

**Example 3.7**

$$
A = \begin{bmatrix} 0 & 1 \\ 0 & -2 \end{bmatrix}
$$

First, compute the eigenvalues:

## Page 10

<!-- printed page 143 -->

$$
|\lambda I - A| = \left| \begin{bmatrix} \lambda & -1 \\ 0 & \lambda + 2 \end{bmatrix} \right| = \lambda(\lambda + 2) = 0
$$

$$
\Rightarrow \lambda_1 = 0, \lambda_2 = -2 \text{ (distinct)}
$$

Computation of eigenvectors:

$$
(A - \lambda_1 I) v_1 = \begin{bmatrix} 0 & 1 \\ 0 & -2 \end{bmatrix} \begin{bmatrix} v_{11} \\ v_{12} \end{bmatrix} = 0
$$

$$
\Rightarrow v_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix} \quad \text{(one of the solutions)}
$$

Similarly,

$$
(A - \lambda_2 I) v_2 = \begin{bmatrix} 2 & 1 \\ 0 & 0 \end{bmatrix} \begin{bmatrix} v_{21} \\ v_{22} \end{bmatrix} = 0
$$

## Page 11

<!-- printed page 144 -->

$$
\Rightarrow \quad v_2 = \begin{bmatrix} 1 \\ -2 \end{bmatrix} \quad \text{(one of the solutions)}
$$

Hence, $P = \begin{bmatrix} v_1 & v_2 \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 0 & -2 \end{bmatrix}$ and

$$
\begin{aligned}
e^{At} &= P e^{\Sigma t} P^{-1} \\
&= \begin{bmatrix} 1 & 1 \\ 0 & -2 \end{bmatrix} \begin{bmatrix} e^{0t} & 0 \\ 0 & e^{-2t} \end{bmatrix} \begin{bmatrix} 1 & 1 \\ 0 & -2 \end{bmatrix}^{-1} \\
&= \begin{bmatrix} 1 & \frac{1}{2}(1 - e^{-2t}) \\ 0 & e^{-2t} \end{bmatrix}
\end{aligned}
$$

It should be noted that when the matrix $A$ has repeated eigenvalues, we may not be able to transform it to a diagonal one but a Jordan form, .e.g. <!-- sic: ".e.g." -->

## Page 12

<!-- printed page 145 -->

$$
J = \begin{bmatrix} \lambda_1 & 1 & 0 \\ 0 & \lambda_1 & 0 \\ 0 & 0 & \lambda_2 \end{bmatrix}
$$

We shall not go into the detail of Jordan form.

**Example 3.8**

Obtain the time response of the system

$$
\begin{aligned}
\dot{x} &= \begin{bmatrix} 0 & 1 \\ -2 & -3 \end{bmatrix} x + \begin{bmatrix} 0 \\ 1 \end{bmatrix} u \\
y &= \begin{bmatrix} 1 & 0 \end{bmatrix} x
\end{aligned}
$$

where $u(t)$ is the unit-step function occurring at $t = 0$.

## Page 13

<!-- printed page 146 -->

**Solution:** $A = \begin{bmatrix} 0 & 1 \\ -2 & -3 \end{bmatrix}$.

Computation of $e^{At}$:

Method 1 :

$$
sI - A = \begin{bmatrix} s & 0 \\ 0 & s \end{bmatrix} - \begin{bmatrix} 0 & 1 \\ -2 & -3 \end{bmatrix} = \begin{bmatrix} s & -1 \\ 2 & s + 3 \end{bmatrix}
$$

$$
(sI - A)^{-1} = \frac{1}{(s^2 + 3s + 2)} \begin{bmatrix} s + 3 & 1 \\ -2 & s \end{bmatrix}
$$

Taking inverse Laplace transform:

$$
e^{At} = \begin{bmatrix} 2e^{-t} - e^{-2t} & e^{-t} - e^{-2t} \\ -2e^{-t} + 2e^{-2t} & -e^{-t} + 2e^{-2t} \end{bmatrix}
$$

Method 3:

## Page 14

<!-- printed page 147 -->

$$
|\lambda I - A| = \begin{vmatrix} \lambda & -1 \\ 2 & \lambda + 3 \end{vmatrix} = (\lambda + 2)(\lambda + 1) = 0
$$

i.e. $\quad \lambda_1 = -2, \quad \lambda_2 = -1$ which are distinct.

Next, we compute the corresponding eigenvectors.

$$
\begin{aligned}
(A - \lambda_1 I) v_1 &= \begin{bmatrix} 2 & 1 \\ -2 & -1 \end{bmatrix} \begin{bmatrix} v_{11} \\ v_{12} \end{bmatrix} = 0 \\
\Rightarrow \quad v_1 &= \begin{bmatrix} 1 \\ -2 \end{bmatrix}
\end{aligned}
$$

and

$$
(A - \lambda_2 I) v_2 = \begin{bmatrix} 1 & 1 \\ -2 & -2 \end{bmatrix} \begin{bmatrix} v_{21} \\ v_{22} \end{bmatrix} = 0
$$

## Page 15

<!-- printed page 148 -->

$$
\Rightarrow \quad v_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}
$$

Hence,

$$
\begin{aligned}
P &= \begin{bmatrix} v_1 & v_2 \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ -2 & -1 \end{bmatrix} \\
P^{-1} &= \begin{bmatrix} -1 & -1 \\ 2 & 1 \end{bmatrix}
\end{aligned}
$$

Therefore,

$$
e^{At} = P \begin{bmatrix} e^{-2t} & 0 \\ 0 & e^{-t} \end{bmatrix} P^{-1}
$$

which gives

## Page 16

<!-- printed page 149 -->

$$
e^{At} = \begin{bmatrix} 2e^{-t} - e^{-2t} & e^{-t} - e^{-2t} \\ -2e^{-t} + 2e^{-2t} & -e^{-t} + 2e^{-2t} \end{bmatrix}
$$

Recall the solution of the state

$$
x(t) = e^{At} x(0) + \int_0^t e^{A(t-\tau)} Bu(\tau) d\tau
$$

If $x(0) = 0$, then

$$
\begin{aligned}
x(t) &= \int_0^t e^{A(t-\tau)} Bu(\tau) d\tau = \int_0^t e^{A(t-\tau)} \begin{bmatrix} 0 \\ 1 \end{bmatrix} 1 d\tau \\
&= \int_0^t \begin{bmatrix} e^{-(t-\tau)} - e^{-2(t-\tau)} \\ -e^{-(t-\tau)} + 2e^{-2(t-\tau)} \end{bmatrix} d\tau = \begin{bmatrix} \frac{1}{2} - e^{-t} + \frac{1}{2} e^{-2t} \\ e^{-t} - e^{-2t} \end{bmatrix}
\end{aligned}
$$

and the output

## Page 17

<!-- printed page 150 -->

$$
y(t) = \begin{bmatrix} 1 & 0 \end{bmatrix} x(t) = \frac{1}{2} - e^{-t} + \frac{1}{2} e^{-2t}
$$

**Remark:**

The time response of a system is now commonly obtained by simulations using Matlab/Simulink, e.g.

- step(A,B,C,D)
- For other input types, e.g. $u = \sin(t)$,

```
>t=0:0.1:10; u=sin(t)

>lsim(A,B,C,D,u,t,x0)
```
