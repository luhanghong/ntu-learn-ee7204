---
course: 26S1 EE7204 Linear Systems
course_part: "Part I (Prof. Xie Lihua, School of EEE)"
content_item: "EE7204 Lecture 4a: Solution of State-space Equations"
source_pdf: lecture-04a-solution-of-state-space-equations.pdf
source_pages: 43
conversion: manual transcription from rendered page images, verified page by page
---

# EE7204 Lecture 4a: Solution of State-space Equations

> Structured transcription of `lecture-04a-solution-of-state-space-equations.pdf`. The PDF remains the authoritative source for figures and layout. Figures are described in text; equations are typeset in LaTeX.

## Page 1

### Chapter 3

### Solution of State-space Equation

## Page 2

### Existence and Uniqueness of Solution

Consider linear time-varying state equation

$$
\dot{x} = A(t)x + B(t)u, \;\; x(t_0) = x_0, \; t \in [t_0, \; t_a] \tag{1}
$$

- If all elements of $A(t)$ and $B(t)$ and the input $u(t)$ are real and continuous on $[t_0, \; t_a]$, then solution of state equation (1) exists and is unique. These conditions can be satisfied by many physical systems.
- The above conditions can be relaxed to:

$$
\begin{aligned}
&(a) \; \int_{t_0}^{t_a} |a_{ij}(t)| dt < \infty, \;\; i, j = 1, 2, \cdots, n; \\
&(b) \; \int_{t_0}^{t_a} [b_{ij}(t)]^2 \, dt < \infty, \; i, j = 1, 2, \cdots, n, \; j = 1, 2, \cdots, p; \\
&(c) \; \int_{t_0}^{t_a} [u_j(t)]^2 \, dt < \infty, \; j = 1, 2, \cdots, p
\end{aligned}
$$
<!-- sic: in (b) the index list reads "i, j = 1, 2, ..., n, j = 1, 2, ..., p" as printed -->

- For LTI systems, (a) and (b) are automatically satisfied, so condition (c) suffices to guarantee the existence and uniqueness of solution.

## Page 3

### Solution of State Equation:

- LTI system:

$$
\dot{\mathbf{x}}(t) = A\mathbf{x}(t) + B\mathbf{u}(t), \;\; \mathbf{x}(t_0) = x_0 \tag{2}
$$

$$
\mathbf{y}(t) = C\mathbf{x}(t) + D\mathbf{u}(t) \tag{3}
$$

- Premultiplying $e^{-At}$ on both sides of (2),

$$
e^{-At}\dot{\mathbf{x}}(t) - e^{-At}A\mathbf{x}(t) = e^{-At}B\mathbf{u}(t)
$$

  Applying the fact that $Ae^{At} = e^{At}A$,

$$
\frac{d}{dt}(e^{-At}\mathbf{x}(t)) = e^{-At}B\mathbf{u}(t)
$$

- Integrating from $t_0$ to $t$ yields

$$
e^{-At}\mathbf{x}(t) - e^{-At_0}\mathbf{x}(t_0) = \int_{t_0}^{t} e^{-A\tau}B\mathbf{u}(\tau)d\tau
$$

  or yet

$$
\mathbf{x}(t) = e^{A(t-t_0)}\mathbf{x}(t_0) + \int_{t_0}^{t} e^{A(t-\tau)}Bu(\tau)d\tau \tag{4}
$$

## Page 4

Observe from (4) that the state response is the sum of the zero input response and zero state response (superposition). The output is then

$$
\mathbf{y}(t) = Ce^{A(t-t_0)}\mathbf{x}(t_0) + C\int_{t_0}^{t} e^{A(t-\tau)}Bu(\tau)d\tau + D\mathbf{u}(t) \tag{5}
$$

- The key is to compute the state transition matrix $e^{At}$.
- Method 1: Apply the method of Chapter 2: (1) Compute the eigenvalues of $A$; (2) Find $h(\lambda)$ of degree $n-1$ such that $h(\lambda_i) = e^{\lambda_i t}$ (or $h^{(i)}(\lambda_i) = (e^{\lambda t})^{(i)}|_{\lambda=\lambda_i}$) where $\lambda_i, \; i = 1, 2, \cdots, n$ are the eigenvalues of $A$; and (3) $e^{At} = h(A)$.
- Method 2: Use Jordan form: (1) Compute $T$ such that $A = T\hat{A}T^{-1}$, where $\hat{A}$ is a Jordan form; (2) $e^{At} = Te^{\hat{A}t}T^{-1}$. Note that $e^{\hat{A}t}$ is computed in Chapter 2.
- Method 3: Use Laplace inverse transform:

$$
e^{At} = \mathcal{L}^{-1}(sI - A)^{-1}
$$

## Page 5

**Example 3.1** *Consider the state equation with $t_0 = 0$:*

$$
\dot{\mathbf{x}}(t) = \begin{bmatrix} 0 & -1 \\ 1 & -2 \end{bmatrix}\mathbf{x}(t) + \begin{bmatrix} 0 \\ 1 \end{bmatrix}u(t)
$$

*Since*

$$
(sI - A)^{-1} = \begin{bmatrix} s & 1 \\ -1 & s+2 \end{bmatrix}^{-1} = \begin{bmatrix} (s+2)/(s+1)^2 & -1/(s+1)^2 \\ 1/(s+1)^2 & s/(s+1)^2 \end{bmatrix}
$$

$$
e^{At} = \mathcal{L}^{-1}(sI - A)^{-1} = \begin{bmatrix} (1+t)e^{-t} & -te^{-t} \\ te^{-t} & (1-t)e^{-t} \end{bmatrix}
$$

*Hence,*

$$
\mathbf{x}(t) = \begin{bmatrix} (1+t)e^{-t} & -te^{-t} \\ te^{-t} & (1-t)e^{-t} \end{bmatrix}\mathbf{x}(0) + \begin{bmatrix} -\int_0^t (t-\tau)e^{-(t-\tau)}u(\tau)d\tau \\ \int_0^t [1 - (t-\tau)] \, e^{-(t-\tau)}u(\tau)d\tau \end{bmatrix}
$$

## Page 6

**Example 3.2** *Consider the LTI system*

$$
\dot{x} = \begin{bmatrix} 2 & -1 & -1 \\ 0 & -1 & 0 \\ 0 & 2 & 1 \end{bmatrix} x + \begin{bmatrix} 7 \\ 2 \\ 3 \end{bmatrix} u
$$

*To find $e^{At}$, we first calculate the eigenvalues of $A$:*

$$
|\lambda I - A| = (\lambda - 2)(\lambda + 1)(\lambda - 1) = 0
$$

*Thus,*

$$
\lambda_1 = 2, \; \lambda_2 = 1, \; \lambda_3 = -1
$$

*We now find their corresponding eigenvectors by solving:*

$$
\begin{bmatrix} 2 & -1 & -1 \\ 0 & -1 & 0 \\ 0 & 2 & 1 \end{bmatrix}\begin{bmatrix} v_{i1} \\ v_{i2} \\ v_{i3} \end{bmatrix} = \lambda_i \begin{bmatrix} v_{i1} \\ v_{i2} \\ v_{i3} \end{bmatrix}
$$

*We have*

$$
v_1 = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \; v_2 = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}, \; v_3 = \begin{bmatrix} 0 \\ 1 \\ -1 \end{bmatrix}
$$

## Page 7

*Note that $A = P\Sigma P^{-1}$, where*

$$
P = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & -1 \end{bmatrix}, \; P^{-1} = \begin{bmatrix} 1 & -1 & -1 \\ 0 & 1 & 1 \\ 0 & 1 & 0 \end{bmatrix}
$$

*and*

$$
\Sigma = diag\{2, 1, -1\}
$$

*Thus,*

$$
\begin{aligned}
e^{At} &= Pe^{\Sigma t}P^{-1} = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 1 & -1 \end{bmatrix}\begin{bmatrix} e^{2t} & 0 & 0 \\ 0 & e^{t} & 0 \\ 0 & 0 & e^{-t} \end{bmatrix}\begin{bmatrix} 1 & -1 & -1 \\ 0 & 1 & 1 \\ 0 & 1 & 0 \end{bmatrix} \\
&= \begin{bmatrix} e^{2t} & -e^{2t} + e^{t} & -e^{2t} + e^{t} \\ 0 & e^{-t} & 0 \\ 0 & e^{t} - e^{-t} & e^{t} \end{bmatrix}
\end{aligned}
$$

## Page 8

For a given matrix $A$, if there exist a transformation matrix $P$ such that $P^{-1}AP = J$, where

$$
J = \begin{bmatrix} \lambda_1 & 1 & 0 & 0 & 0 \\ 0 & \lambda_1 & 1 & 0 & 0 \\ 0 & 0 & \lambda_1 & 0 & 0 \\ 0 & 0 & 0 & \lambda_1 & 0 \\ 0 & 0 & 0 & 0 & \lambda_2 \end{bmatrix}
$$

Then,

$$
e^{At} = P\begin{bmatrix} e^{\lambda_1 t} & te^{\lambda_1 t} & \frac{1}{2!}t^2e^{\lambda_1 t} & 0 & 0 \\ 0 & e^{\lambda_1 t} & te^{\lambda_1 t} & 0 & 0 \\ 0 & 0 & e^{\lambda_1 t} & 0 & 0 \\ 0 & 0 & 0 & e^{\lambda_1 t} & 0 \\ 0 & 0 & 0 & 0 & e^{\lambda_2 t} \end{bmatrix}P^{-1}
$$

## Page 9

Let us consider the zero-input response $e^{At}\mathbf{x}(0)$. Consider an example of Jordan block, we have

$$
e^{At} = T\begin{bmatrix} e^{\lambda_1 t} & te^{\lambda_1 t} & t^2e^{\lambda_1 t}/2 & 0 & 0 \\ 0 & e^{\lambda_1 t} & te^{\lambda_1 t} & 0 & 0 \\ 0 & 0 & e^{\lambda_1 t} & 0 & 0 \\ 0 & 0 & 0 & e^{\lambda_1 t} & 0 \\ 0 & 0 & 0 & 0 & e^{\lambda_2 t} \end{bmatrix}T^{-1}
$$

It is clear that every entry of $e^{At}$ is a linear combination of $\{e^{\lambda_1 t}, \; te^{\lambda_1 t}, t^2e^{\lambda_1 t}, \; e^{\lambda_2 t}\}$.

- If every eigenvalue has negative real part, then any zero-input response will approach 0 as $t \to \infty$.
- If $A$ has an eigenvalue with a positive real part, then most zero input responses will go unbounded as $t \to \infty$.
- If $A$ has some eigenvalues with zero real part and all with index 1 and the remaining eigenvalues all have negative real parts, then zero-input response will not go unbounded. However, if the index is 2 or higher, some zero-input responses may go unbounded, for example, if $A$ has eigenvalue 0 with index 2, $e^{At}$ will contain $\{1, t\}$ and hence some zero-input responses may go unbounded.

## Page 10

### State Transition Matrix of LTI system $\dot{x} = Ax + Bu$

**Definition 3.1** *The state transition matrix is defined as the $n \times n$ matrix solution $\Phi(t - t_0)$ of the equation*

$$
\dot{\Phi}(t - t_0) = A\Phi(t - t_0), \;\; \Phi(0) = I, \; t \ge t_0 \tag{6}
$$

**Definition 3.2** *A fundamental matrix of the LTI system is the solution to the matrix equation*

$$
\dot{\Psi}(t) = A\Psi(t), \;\; \Psi(t_0) = H, \; t \ge t_0, \tag{7}
$$

*where $H$ is any nonsingular matrix.*

Clearly, fundamental matrix is not unique (different $H$ results in different solution).

**Lemma 3.1** *One fundamental matrix can be derived by $n$ linearly independent solutions of the state equation*

$$
\dot{x}(t) = Ax(t), \;\; x(t_0) = x_0
$$

## Page 11

*Proof* Let the $n$ linearly independent solutions of the state equation be given by $x_i(t), \; i = 1, 2, \cdots, n$ and $\mathbf{X}(t) = [x_1(t) \; x_2(t) \; \cdots \; x_n(t)]$. Then, $\dot{x}_i(t) = Ax_i(t)$ and

$$
\begin{aligned}
\dot{\mathbf{X}}(t) &= [\dot{x}_1(t) \; \dot{x}_2(t) \; \cdots \; \dot{x}_n(t)] \\
&= [Ax_1(t) \; Ax_2(t) \; \cdots \; Ax_n(t)] = AX(t)
\end{aligned}
$$

$\mathbf{X}(t_0) = [x_1(t_0) \; x_2(t_0) \; \cdots \; x_n(t_0)] = H$ is nonsingular. Hence, $\mathbf{x}(t)$ is a fundamental matrix.
<!-- sic: "Hence, x(t) is a fundamental matrix" is printed with a lowercase bold x -->

**Lemma 3.2** *A fundamental matrix of the LTI system can be given by*

$$
\Psi(t) = e^{At}, \;\; t \ge t_0 \tag{8}
$$

*Proof* Note that $\dot{\Psi}(t) = \frac{de^{At}}{dt} = Ae^{At} = A\Psi(t), \;\; t \ge t_0$. Also, since $e^{At_0}$ is nonsingular for any $t_0$, set $H = e^{At_0}$. The result follows from Definition 3.2.

**Lemma 3.3** *Given a fundamental matrix of the LTI system, the state transition matrix $\Phi(t - t_0)$ can be given by*

$$
\Phi(t - t_0) = \Psi(t)\Psi^{-1}(t_0), \;\; t \ge t_0 \tag{9}
$$

## Page 12

*Proof* It follows from (9) that

$$
\dot{\Phi}(t - t_0) = \dot{\Psi}(t)\Psi^{-1}(t_0) = A\Psi(t)\Psi^{-1}(t_0) = A\Phi(t - t_0)
$$

Also, when $t = t_0$,

$$
\Phi(0) = \Phi(t_0 - t_0) = \Psi(t_0)\Psi^{-1}(t_0) = I
$$

**Lemma 3.4** *The state transition matrix is unique and independent of $\Psi(t)$.*

*Proof* By the ODE theory, given the initial condition, the solution of (6) is unique. Further, if $\Psi_1(t)$ and $\Psi_2(t)$ are two fundamental matrices, then there exists a nonsingular matrix $P$ such as $\Psi_2(t) = \Psi_1(t)P$. Hence,

$$
\Phi(t - t_0) = \Psi_2(t)\Psi_2^{-1}(t_0) = \Psi_1(t)PP^{-1}\Psi_1^{-1}(t_0) = \Psi_1(t)\Psi_1^{-1}(t_0)
$$

That is, $\Phi(t - t_0)$ is independent of the choice $\Psi(t)$.

From (8) and (9), the state transition matrix is given by $\Phi(t - t_0) = e^{A(t-t_0)}$. Thus, the solution of the state equation can be expressed as

$$
x(t) = \Phi(t - t_0)x(t_0) + \int_{t_0}^{t} \Phi(t - \tau)Bu(\tau)d\tau, \;\; t \ge t_0 \tag{10}
$$

## Page 13

### Properties of State Transition Matrix

- $\Phi(0) = I$.
- $\Phi^{-1}(t - t_0) = [\Psi(t)\Psi^{-1}(t_0)]^{-1} = \Psi(t_0)\Psi^{-1}(t) = \Phi(t_0 - t)$.
- $\Phi(t_2 - t_1)\Phi(t_1 - t_0) = \Psi(t_2)\Psi^{-1}(t_1)\Psi(t_1)\Psi^{-1}(t_0) = \Psi(t_2)\Psi^{-1}(t_0) = \Phi(t_2 - t_0)$.
- $\Phi(t_2 + t_1) = \Phi(t_2 - (-t_1)) = \Phi(t_2 - 0)\Phi(0 - (-t_1)) = \Phi(t_2)\Phi(t_1)$.
- $\Phi(mt) = \Phi(\sum_{i=1}^{m} t) = [\Phi(t)]^m$.
- $\dot{\Phi}(t - t_0) = A\Phi(t - t_0) = \Phi(t - t_0)A$.
- $\frac{d}{dt}\Phi^{-1}(t - t_0) = \frac{d}{dt}\Phi(t_0 - t) = -A\Phi(t_0 - t) = -\Phi(t_0 - t)A$.

## Page 14

### Discretization

- Consider the continuous-time system:

$$
\dot{\mathbf{x}}(t) = A\mathbf{x}(t) + B\mathbf{u}(t) \tag{11}
$$

$$
\mathbf{y}(t) = C\mathbf{x}(t) + D\mathbf{u}(t) \tag{12}
$$

- For computation or controller design, the system is to be discretized.
- Assuming sampling period of $T$ and considering zero order hold for control input, i.e. $u(t) = u(kT) := u(k), \; kT \le t \le (k+1)T$ for $k = 0, 1, 2, \cdots$. Then,

$$
\begin{aligned}
\mathbf{x}(k+1) &= e^{AT}\mathbf{x}(k) + \int_{kT}^{(k+1)T} e^{A[(k+1)T - \tau]}B\mathbf{u}(\tau)d\tau \\
&= e^{AT}\mathbf{x}(k) + \int_{0}^{T} e^{\alpha A}d\alpha B\mathbf{u}(k)
\end{aligned} \tag{13}
$$

  Hence, if we compute only the response at $t = kT$, (11)-(12) becomes

$$
\mathbf{x}(k+1) = A_d\mathbf{x}(k) + B_d\mathbf{u}(k) \tag{14}
$$

$$
\mathbf{y}(k) = C_d\mathbf{x}(k) + D_d\mathbf{u}(k) \tag{15}
$$

## Page 15

- where

$$
A_d = e^{AT}, \;\; B_d = \int_0^T e^{A\tau}d\tau B, \;\; C_d = C, \;\; D_d = D
$$

- Note that if $A$ is non-singular,

$$
\begin{aligned}
\int_0^T e^{A\tau}d\tau &= \int_0^T \left(I + A\tau + A^2\frac{\tau^2}{2!} + \cdots\right)d\tau \\
&= TI + \frac{T^2}{2!}A + \frac{T^3}{3!}A^2 + \cdots \\
&= A^{-1}\left(TA + \frac{T^2}{2!}A^2 + \frac{T^3}{3!}A^3 + \cdots + I - I\right) \\
&= A^{-1}(e^{AT} - I) = A^{-1}(A_d - I)
\end{aligned}
$$

- Thus,

$$
B_d = A^{-1}(A_d - I)B
$$

- Matlab: [Ad,Bd]=c2d(A,B,T)  
  Conversion from continuous-time state equation to discrete-time one under sampling period $T$

## Page 16

**Example 3.3** *Consider LTI system*

$$
\dot{x} = \begin{bmatrix} 0 & 1 \\ 0 & -2 \end{bmatrix}x + \begin{bmatrix} 0 \\ 1 \end{bmatrix}u, \;\; t \ge 0
$$

*Given sampling period $T = 0.1s$, find the discretized state-space model.*

- *Find $e^{At}$:*

$$
(sI - A)^{-1} = \begin{bmatrix} s & -1 \\ 0 & s+2 \end{bmatrix}^{-1} = \begin{bmatrix} \frac{1}{s} & \frac{1}{s(s+2)} \\ 0 & \frac{1}{s+2} \end{bmatrix}
$$

  *By taking inverse Laplace transform,*

$$
e^{At} = \begin{bmatrix} 1 & 0.5(1 - e^{-2t}) \\ 0 & e^{-2t} \end{bmatrix}
$$

- *Compute:*

$$
\begin{aligned}
A_d &= e^{AT} = \begin{bmatrix} 1 & 0.5(1 - e^{-2T}) \\ 0 & e^{-2T} \end{bmatrix} = \begin{bmatrix} 1 & 0.091 \\ 0 & 0.819 \end{bmatrix} \\
B_d &= \left(\int_0^T e^{At}dt\right)B = \int_0^T \begin{bmatrix} 1 & 0.5(1 - e^{-2t}) \\ 0 & e^{-2t} \end{bmatrix}dt \begin{bmatrix} 0 \\ 1 \end{bmatrix} = \begin{bmatrix} 0.005 \\ 0.091 \end{bmatrix}
\end{aligned}
$$

## Page 17

### Solution of Discrete-time State Equation

- From the state equation

$$
\mathbf{x}(k+1) = A\mathbf{x}(k) + B\mathbf{u}(k)
$$

  by recursion, we have

$$
\mathbf{x}(k) = A^k\mathbf{x}(0) + \sum_{m=0}^{k-1} A^{k-1-m}B\mathbf{u}(m) \tag{16}
$$

  and the output is

$$
\mathbf{y}(k) = CA^k\mathbf{x}(0) + \sum_{m=0}^{k-1} CA^{k-1-m}B\mathbf{u}(m) + D\mathbf{u}(k)
$$

- $A^k$ is called *transition matrix* like $e^{At}$ in continuous-time case.
- For Jordan block

$$
\hat{A} = \begin{bmatrix} \lambda_1 & 1 & 0 & 0 & 0 \\ 0 & \lambda_1 & 1 & 0 & 0 \\ 0 & 0 & \lambda_1 & 0 & 0 \\ 0 & 0 & 0 & \lambda_1 & 0 \\ 0 & 0 & 0 & 0 & \lambda_2 \end{bmatrix} \Longrightarrow A^k = T\begin{bmatrix} \lambda_1^k & k\lambda_1^{k-1} & k(k-1)\lambda_1^{k-2}/2 & 0 & 0 \\ 0 & \lambda_1^k & k\lambda_1^{k-1} & 0 & 0 \\ 0 & 0 & \lambda_1^k & 0 & 0 \\ 0 & 0 & 0 & \lambda_1^k & 0 \\ 0 & 0 & 0 & 0 & \lambda_2^k \end{bmatrix}T^{-1}
$$

## Page 18

Let us consider the zero-input response $A^k\mathbf{x}(0)$. Consider an example of Jordan block, we have

$$
A^k = T\begin{bmatrix} \lambda_1^k & k\lambda_1^{k-1} & k(k-1)\lambda_1^{k-2}/2 & 0 & 0 \\ 0 & \lambda_1^k & k\lambda_1^{k-1} & 0 & 0 \\ 0 & 0 & \lambda_1^k & 0 & 0 \\ 0 & 0 & 0 & \lambda_1^k & 0 \\ 0 & 0 & 0 & 0 & \lambda_2^k \end{bmatrix}T^{-1}
$$

It is clear that every entry of $A^k$ is a linear combination of $\{\lambda_1^k, \; k\lambda_1^{k-1}, \; k^2\lambda_1^{k-2}, \; \lambda_2^k\}$.

- If every eigenvalue has its magnitude less than 1, then any zero-input response will approach 0 as $k \to \infty$.
- If $A$ has an eigenvalue with magnitude greater than 1, then most zero input responses will go unbounded as $k \to \infty$.
- If $A$ has some eigenvalues with magnitude 1 and all with index 1 and the remaining eigenvalues all have magnitudes less than 1, then zero-input response will not go unbounded. However, if the index is 2 or higher, some zero-input responses may go unbounded, for example, if $A$ has eigenvalue 1 with index 2, $A^k$ contains $\{1, k\}$ and hence some zero-input responses may go unbounded.

## Page 19

**Equivalent State Equations:** Consider the n-dimensional state equation:

$$
\dot{\mathbf{x}}(t) = A\mathbf{x}(t) + B\mathbf{u}(t) \tag{17}
$$

$$
\mathbf{y}(t) = C\mathbf{x}(t) + D\mathbf{u}(t) \tag{18}
$$

Suppose we now introduce a state transformation $\bar{\mathbf{x}} = P\mathbf{x}$, where $P$ is nonsingular. Then, from (17)-(18) we have

$$
\dot{\bar{\mathbf{x}}}(t) = \bar{A}\bar{\mathbf{x}}(t) + \bar{B}\mathbf{u}(t) \tag{19}
$$

$$
\mathbf{y}(t) = \bar{C}\mathbf{x}(t) + \bar{D}\mathbf{u}(t) \tag{20}
$$
<!-- sic: as printed, (20) has C-bar times bold x without a bar -->

where

$$
\bar{A} = PAP^{-1}, \;\; \bar{B} = PB, \;\; \bar{C} = CP^{-1}, \;\; \bar{D} = D.
$$

- (19-(20) is said to be (algebraically) equivalent to (17)-(18). <!-- sic: "(19-(20)" missing closing parenthesis -->
- The matrix $D$, called direct transmission part between input and output, is independent of the state transformation.
- It can be easily shown that

$$
\bar{\Delta}(\lambda) = det(\lambda I - \bar{A}) = det(\lambda I - A) = \Delta(\lambda)
$$

$$
\hat{G}(s) = \bar{C}(sI - \bar{A})^{-1}\bar{B} + \bar{D} = C(sI - A)^{-1}B + D = G(s)
$$

## Page 20

Two state equations are said to be *zero state equivalent* if they have the same transfer matrix,

$$
C(sI - A)^{-1}B + D = \bar{C}(sI - \bar{A})^{-1}\bar{B} + \bar{D}
$$

i.e.

$$
D + CBs^{-1} + CABs^{-2} + CA^2Bs^{-3} + \cdots = \bar{D} + \bar{C}\bar{B}s^{-1} + \bar{C}\bar{A}\bar{B}s^{-2} + \bar{C}\bar{A}^2\bar{B}s^{-3} + \cdot
$$
<!-- uncertain: page 20, this line is clipped at the right slide edge; only the final "+" and a single dot are visible, anything after that is cut off -->

**Theorem 3.1** *Two linear time-invariant state equations $\{A, B, C, D\}$ and $\{\bar{A}, \bar{B}, \bar{C}, \bar{D}\}$ are zero-state equivalent or have the same transfer matrix if and only if $D = \bar{D}$ and*

$$
CA^mB = \bar{C}\bar{A}^m\bar{B}, \;\; m = 0, 1, 2, \cdots
$$

Clearly, algebraic equivalence implies zero-state equivalence but the converse is generally not true.  
See Example 4.4 of page 96 (C.T. Chen) where the state equations for system 1:

$$
\dot{x} = 0x + 0u, \;\; y = 0.5u
$$

and for system 2: $\dot{x} = x, \;\; y = 0.5x + 0.5u$. The zero-state responses of the above systems are the same but they are not algebraically equivalent.

## Page 21

### Canonical Form:

(a) Companion form  
Consider a single input system: $\dot{\mathbf{x}} = A\mathbf{x} + bu$, where $b$ is a column vector. If the set of vectors $\{b, Ab, A^2b, \cdots, A^{n-1}b\}$ are linearly independent and

$$
A^nb = \beta_1 b + \beta_2 Ab + \cdots + \beta_n A^{n-1}b
$$

then the representation of $A$ w.r.t. the basis $\{b, Ab, A^2b, \cdots, A^{n-1}b\}$ is

$$
\bar{A} = TAT^{-1} = \begin{bmatrix} 0 & 0 & \cdots & 0 & \beta_1 \\ 1 & 0 & \cdots & 0 & \beta_2 \\ 0 & 1 & \cdots & 0 & \beta_3 \\ \vdots & \vdots & \ddots & \vdots & \vdots \\ 0 & 0 & \cdots & 1 & \beta_n \end{bmatrix}
$$

which is said to be in a *companion form*, where $T = Q^{-1}$ with $Q = [b \; Ab \; A^2b \; \cdots \; A^{n-1}b]$.

## Page 22

**Example 3.4**

$$
A = \begin{bmatrix} 3 & 2 & -1 \\ -2 & 1 & 0 \\ 4 & 3 & 1 \end{bmatrix}, \;\; b = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}
$$

*It can be verified:*

$$
A^3b = 17b - 15Ab + 5A^2b
$$

*Since $Q = [b \; Ab \; A^2b]$,*

$$
Ab = Q\begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \;\; A^2b = Q\begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}, \;\; A^3b = Q\begin{bmatrix} 17 \\ -15 \\ 5 \end{bmatrix}
$$

*Hence,*

$$
Q^{-1}AQ = \begin{bmatrix} 0 & 0 & 17 \\ 1 & 0 & -15 \\ 0 & 1 & 5 \end{bmatrix}
$$

## Page 23

### (b) Modal form

- Suppose $A$ has complex eigenvalues. Since $A$ has only real coefficients, complex eigenvalues must be in the form complex conjugate.
- For example, $A$ has two real and two complex eigenvalues, then,

$$
J = T^{-1}AT = \begin{bmatrix} \lambda_1 & 0 & 0 & 0 \\ 0 & \lambda_2 & 0 & 0 \\ 0 & 0 & \alpha + \beta & 0 \\ 0 & 0 & 0 & \alpha - j\beta \end{bmatrix}
$$
<!-- sic: entry (3,3) is printed as "alpha + beta" (no j) -->

  which is not useful in practice.
- It can be further transformed to the modal form:

$$
\begin{aligned}
T_1^{-1}JT_1 &= \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & j & -j \end{bmatrix}\begin{bmatrix} \lambda_1 & 0 & 0 & 0 \\ 0 & \lambda_2 & 0 & 0 \\ 0 & 0 & \alpha + j\beta & 0 \\ 0 & 0 & 0 & \alpha - j\beta \end{bmatrix}\begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0.5 & -0.5j \\ 0 & 0 & 0.5 & 0.5j \end{bmatrix} \\
&= \begin{bmatrix} \lambda_1 & 0 & 0 & 0 \\ 0 & \lambda_2 & 0 & 0 \\ 0 & 0 & \alpha & \beta \\ 0 & 0 & -\beta & \alpha \end{bmatrix} = \bar{A}
\end{aligned}
$$

- Matlab: [am,bm,cm,dm,T]=canon(a,b,c,d,'modal')

## Page 24

### Linear Time-Varying Systems

- State equations:

$$
\dot{\mathbf{x}}(t) = A(t)\mathbf{x}(t) + B(t)\mathbf{u}(t) \tag{21}
$$

$$
\mathbf{y}(t) = C(t)\mathbf{x}(t) + D(t)\mathbf{u}(t) \tag{22}
$$

  where $\mathbf{x} \in \mathcal{R}^n$ is the state, $\mathbf{u} \in \mathcal{R}^m$ is the input and $\mathbf{y} \in \mathcal{R}^p$ is the output.
- $A(t), \;\; B(t), \;\; C(t), \;\; D(t)$ are continuous, real-valued functions on $[t_0, \infty)$.
- Input $\mathbf{u}(t)$ is piecewise continuous.

## Page 25

- Scalar ODE: $\dot{x} = ax \;\; \Longrightarrow \;\; x(t) = e^{at}x(0)$.
- Matrix case: $\dot{\mathbf{x}}(t) = A\mathbf{x} \;\; \Longrightarrow \;\; \mathbf{x}(t) = e^{At}\mathbf{x}(0)$.
- Time-varying scalar ODE: $\dot{x} = a(t)x \;\; \Longrightarrow \;\; x(t) = e^{\int_0^t a(\tau)d\tau}x(0)$ since

$$
\frac{d}{dt}e^{\int_0^t a(\tau)d\tau} = a(t)e^{\int_0^t a(\tau)d\tau} = e^{\int_0^t a(\tau)d\tau}a(t)
$$

- For time-varying matrix case: $\dot{\mathbf{x}}(t) = A(t)\mathbf{x}(t)$, is

$$
\mathbf{x}(t) = e^{\int_0^t A(\tau)d\tau}\mathbf{x}(0)
$$

  a solution?
- Answer is no in general. Since

$$
e^{\int_0^t A(\tau)d\tau} = I + \int_0^t A(\tau)d\tau + \frac{1}{2}\left(\int_0^t A(\tau)d\tau\right)\left(\int_0^t A(s)ds\right) + \cdots
$$

  but

$$
\begin{aligned}
\frac{d}{dt}\left(e^{\int_0^t A(\tau)d\tau}\right) &= A(t) + \frac{1}{2}A(t)\left(\int_0^t A(s)ds\right) + \frac{1}{2}\left(\int_0^t A(\tau)d\tau\right)A(t) + \cdots \\
&\ne A(t)e^{\int_0^t A(\tau)d\tau}
\end{aligned}
$$

## Page 26

### Fundamental matrix:

- Consider $\dot{\mathbf{x}} = A(t)\mathbf{x}$.
- Suppose for every initial state $\mathbf{x}_i(t_0), \; i = 1, 2, \cdots, n$, the solution is $\mathbf{x}_i(t)$.
- Let $\mathbf{X} = [\mathbf{x}_1 \; \mathbf{x}_2 \; \cdots \; \mathbf{x}_n]$. If $\mathbf{X}(t_0)$ is non-singular, $\mathbf{X}(t)$ is called *fundamental matrix* which is non-singular.
- Fundamental matrix is not unique.

**Example 3.5** *Consider*

$$
\dot{\mathbf{x}} = \begin{bmatrix} 0 & 0 \\ t & 0 \end{bmatrix}\mathbf{x}(t)
$$

*i.e.*

$$
\dot{x}_1(t) = 0, \;\; \dot{x}_2(t) = tx_1(t)
$$

*Then,*

$$
x_1(t) = x_1(0), \;\; x_2(t) = \int_0^t \tau x_1(0)d\tau + x_2(0) = 0.5t^2x_1(0) + x_2(0)
$$

## Page 27

Hence,

$$
\begin{aligned}
\mathbf{x}(0) &= \begin{bmatrix} x_1(0) \\ x_2(0) \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \end{bmatrix} \Longrightarrow \mathbf{x}(t) = \begin{bmatrix} 1 \\ 0.5t^2 \end{bmatrix} \\
\mathbf{x}(0) &= \begin{bmatrix} x_1(0) \\ x_2(0) \end{bmatrix} = \begin{bmatrix} 1 \\ 2 \end{bmatrix} \Longrightarrow \mathbf{x}(t) = \begin{bmatrix} 1 \\ 0.5t^2 + 2 \end{bmatrix}
\end{aligned}
$$

Since the two initial states are independent,

$$
\mathbf{X}(t) = \begin{bmatrix} 1 & 1 \\ 0.5t^2 & 0.5t^2 + 2 \end{bmatrix}
$$

is a fundamental matrix.

## Page 28

### State Transition Matrix:

- $\boldsymbol{\Phi}(t, t_0) := \mathbf{X}(t)\mathbf{X}^{-1}(t_0)$ is called *the state transition matrix*.
- The state transition matrix is the unique solution of

$$
\frac{\partial}{\partial t}\boldsymbol{\Phi}(t, t_0) = A(t)\boldsymbol{\Phi}(t, t_0) \tag{23}
$$

  with initial condition $\boldsymbol{\Phi}(t_0, t_0) = I$.
- Properties:

$$
\begin{aligned}
\boldsymbol{\Phi}(t, t) &= I \\
\boldsymbol{\Phi}^{-1}(t, t_0) &= [\mathbf{X}(t)\mathbf{X}^{-1}(t_0)]^{-1} = \mathbf{X}(t_0)\mathbf{X}^{-1}(t) = \boldsymbol{\Phi}(t_0, t) \\
\boldsymbol{\Phi}(t, t_0) &= \boldsymbol{\Phi}(t, t_1)\boldsymbol{\Phi}(t_1, t_0)
\end{aligned}
$$

  for every $t, \; t_0$ and $t_1$.

**Example 3.6** *Consider Example 3.5.*

$$
\mathbf{X}(t) = \begin{bmatrix} 1 & 1 \\ 0.5t^2 & 0.5t^2 + 2 \end{bmatrix}
$$

## Page 29

Then,

$$
\mathbf{X}^{-1}(t) = \begin{bmatrix} 0.25t^2 + 1 & -0.5 \\ -0.25t^2 & 0.5 \end{bmatrix}
$$

and the state transition matrix is

$$
\begin{aligned}
\boldsymbol{\Phi}(t, t_0) &= \begin{bmatrix} 1 & 1 \\ 0.5t^2 & 0.5t^2 + 2 \end{bmatrix}\begin{bmatrix} 0.25t_0^2 + 1 & -0.5 \\ -0.25t_0^2 & 0.5 \end{bmatrix} \\
&= \begin{bmatrix} 1 & 0 \\ 0.5(t^2 - t_0^2) & 1 \end{bmatrix}
\end{aligned}
$$

### Solution of State-space Equation of LTV Systems

- We first consider the solution of the unforced system for $t > t_0$:

$$
\dot{\mathbf{x}}(t) = A(t)\mathbf{x}(t), \;\; \mathbf{x}(t_0) = \mathbf{x}_0 \tag{24}
$$

  where $A(t)$ is assumed to be continuous for any $t \ge t_0$.
- A solution of the above system exists and can be given by

$$
\mathbf{x}(t) = \boldsymbol{\Phi}(t, t_0)\mathbf{x}_0 \tag{25}
$$

## Page 30

- Next, consider LTV systems with input

$$
\dot{\mathbf{x}}(t) = A(t)\mathbf{x}(t) + B(t)\mathbf{u}(t), \;\; \mathbf{x}(t_0) = \mathbf{x}_0 \tag{26}
$$

  with given $t_0, \; \mathbf{x}_0$ and continuous $\mathbf{u}(t)$.
- The solution to the above system exists and is uniquely given by

$$
\mathbf{x}(t) = \boldsymbol{\Phi}(t, t_0)\mathbf{x}_0 + \int_{t_0}^{t} \boldsymbol{\Phi}(t, \tau)B(\tau)\mathbf{u}(\tau)d\tau, \;\; t \ge t_0 \tag{27}
$$

  (Verify the above is indeed a solution).

  Hence, the output is

$$
\begin{aligned}
\mathbf{y}(t) &= C(t)\mathbf{x}(t) + D(t)\mathbf{u}(t) \\
&= C(t)\boldsymbol{\Phi}(t, t_0)\mathbf{x}_0 + \int_{t_0}^{t} C(t)\boldsymbol{\Phi}(t, \tau)B(\tau)\mathbf{u}(\tau)d\tau + D(t)\mathbf{u}(t)
\end{aligned} \tag{28}
$$

## Page 31

- The total response is the sum of zero-input response and zero-state response.
- A linear state equation exhibits *causal* input-output behavior as the output at any $t > t_0$ does not depend on input after $t$.
- If the initial state is zero, (28) can be rewritten as

$$
\mathbf{y}(t) = \int_{t_0}^{t} [C(t)\boldsymbol{\Phi}(t, \tau)B(\tau) + D(\tau)\delta(t - \tau)]\mathbf{u}(\tau)d\tau = \int_{t_0}^{t} \mathbf{G}(t, \tau)u(\tau)d\tau
$$

- $\mathbf{G}(t, \tau)$ is called *the impulse response matrix*.

**Example 3.7** *Consider*

$$
\dot{\mathbf{x}}(t) = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}\mathbf{x}(t) + \begin{bmatrix} 0 \\ -g + v_eu_0/(m_0 + u_0t) \end{bmatrix}, \;\; \mathbf{x}(0) = 0
$$

*where $x_1(t)$ and $x_2(t)$ are respectively the altitude and velocity of an ascending rocket. Assuming that the mass supply is exhausted at time $t_e > 0$. Calculate the state trajectory on $[0, t_e]$.*

## Page 32

It is easy to obtain

$$
\Phi(t, \tau) = \begin{bmatrix} 1 & t - \tau \\ 0 & 1 \end{bmatrix}
$$

With $\mathbf{x}(0) = 0$, the zero-state response is

$$
\begin{aligned}
\mathbf{x}(t) &= \int_0^t \begin{bmatrix} 1 & t - \sigma \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 0 \\ -g + v_eu_0/(m_0 + u_0\sigma) \end{bmatrix}d\sigma \\
&= \begin{bmatrix} -gt^2/2 - (v_em_0/u_0)(1 + u_0t/m_0)ln(1 + u_0t/m_0) \\ -gt + v_eln(1 + u_0t/m_0) \end{bmatrix}, \;\; t \in [0, t_e]
\end{aligned}
$$

At $t_e$, the thrust becomes zero but the rocket will not stop. For $t > t_e$,

$$
\dot{\mathbf{x}}(t) = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}\mathbf{x}(t) + \begin{bmatrix} 0 \\ -g \end{bmatrix}
$$

and the state trajectory needs to be calculated.

## Page 33

Denote the remaining mass of the rocket by

$$
m_e = m_0 + u_0t_e
$$

Then,

$$
\mathbf{x}(t_e) = \begin{bmatrix} -gt_e^2/2 - v_et_e + (v_em_e/u_0)ln(m_e/m_0) \\ -gt_e + v_eln(m_e/m_0) \end{bmatrix}
$$

Hence, the state response is

$$
\begin{aligned}
\mathbf{x}(t) &= \Phi(t, t_e)\mathbf{x}(t_e) + \int_{t_e}^{t} \Phi(t, \sigma)\begin{bmatrix} 0 \\ -g \end{bmatrix}d\sigma \\
&= \begin{bmatrix} -v_et_e + v_e(t + m_0/u_0)ln(m_e/m_0) - gt^2/2 \\ v_eln(m_e/m_0) - gt \end{bmatrix}, \;\; t \ge t_e
\end{aligned}
$$

The above is valid until the altitude reaches zero again.

## Page 34

### Some comments on $\boldsymbol{\Phi}(t, t_0)$:

- If $A(t)$ satisfies the commutative property (e.g., $A(t)$ is diagonal or constant):

$$
A(t)\left(\int_0^t A(\tau)d\tau\right) = \left(\int_0^t A(\tau)d\tau\right)A(t)
$$

  for all $t_0$ and $t$, then,

$$
\boldsymbol{\Phi}(t, t_0) = e^{\int_{t_0}^t A(\tau)d\tau} = \sum_{k=0}^{\infty} \frac{1}{k!}\left(\int_{t_0}^t A(\tau)d\tau\right)^k
$$

- For constant $A$,

$$
\boldsymbol{\Phi}(t, \tau) = e^{A(t-\tau)} = \boldsymbol{\Phi}(t - \tau)
$$

## Page 35

**Example 3.8**

$$
A(t) = \begin{bmatrix} a(t) & a(t) \\ 0 & 0 \end{bmatrix}
$$

*where $a(t)$ is a continuous scalar function.*  
*It is easy to know that the above community condition holds. Further,* <!-- sic: "community condition" as printed -->

$$
\int_\tau^t A(\sigma)d\sigma = \begin{bmatrix} \int_\tau^t a(\sigma)d\sigma & \int_\tau^t a(\sigma)d\sigma \\ 0 & 0 \end{bmatrix}
$$

*Then, summing the exponential series we have*

$$
\Phi(t, \tau) = \begin{bmatrix} exp[\int_\tau^t a(\sigma)d\sigma] & exp[\int_\tau^t a(\sigma)d\sigma] - 1 \\ 0 & 1 \end{bmatrix}
$$

If $a(t) = 2$,

$$
\Phi(t, \tau) = e^{A(t-\tau)} = \begin{bmatrix} e^{2(t-\tau)} & e^{2(t-\tau)} - 1 \\ 0 & 1 \end{bmatrix}
$$

## Page 36

### Equivalent Time-Varying Equations

Consider the system

$$
\dot{\mathbf{x}} = A(t)\mathbf{x} + B(t)\mathbf{u}, \tag{29}
$$

$$
\mathbf{y} = C(t)\mathbf{x} + D(t)\mathbf{u} \tag{30}
$$

Define new state vector $\bar{\mathbf{x}} = P(t)\mathbf{x}$. Then, the equivalent state equation:

$$
\dot{\bar{\mathbf{x}}} = \bar{A}(t)\bar{\mathbf{x}} + \bar{B}(t)\mathbf{u}, \tag{31}
$$

$$
\mathbf{y} = \bar{C}(t)\bar{\mathbf{x}} + \bar{D}(t)\mathbf{u} \tag{32}
$$

where

$$
\begin{aligned}
\bar{A}(t) &= [P(t)A(t) + \dot{P}(t)]P^{-1}(t) \\
\bar{B}(t) &= P(t)B(t) \\
\bar{C}(t) &= C(t)P^{-1}(t) \\
\bar{D}(t) &= D(t)
\end{aligned}
$$

## Page 37

**Lemma 3.5** *If $\mathbf{X}(t)$ is a fundamental matrix of $\dot{\mathbf{x}} = A(t)\mathbf{x}$, then $\bar{\mathbf{X}}(t) = P(t)X(t)$ is a fundamental matrix of $\dot{\bar{\mathbf{x}}} = \bar{A}(t)\bar{\mathbf{x}}$.*

*Proof:* We need to show that $\bar{\mathbf{X}}(t) = P(t)X(t)$ satisfies $\dot{\bar{\mathbf{x}}} = \bar{A}(t)\bar{\mathbf{x}}$. Note that

$$
\begin{aligned}
\frac{d}{dt}[P(t)X(t)] &= \dot{P}(t)X(t) + P(t)\dot{X}(t) = \dot{P}X(t) + P(t)A(t)X(t) \\
&= [\dot{P}(t) + P(t)A(t)][P^{-1}(t)P(t)]X(t) = \bar{A}(t)[P(t)X(t)]
\end{aligned}
$$

**Theorem 3.2** *Let $A_0$ be an arbitrary constant matrix. Then there exists an equivalence transformation that transforms (29) to (31) with $\bar{A}(t) = A_0$.*

*Proof:* Let $X(t)$ be a fundamental matrix of $\dot{\mathbf{x}} = A(t)\mathbf{x}$. Then,

$$
\dot{X}^{-1}(t) = -X^{-1}(t)\dot{X}(t)X^{-1}(t) = -X^{-1}A(t)X(t)X^{-1}(t) = -X^{-1}(t)A(t)
$$

Since $A_0$ is a constant matrix, $\bar{\mathbf{X}}(t) = e^{A_0t}$ is a fundamental matrix. Then,

$$
\bar{\mathbf{X}}(t) = P(t)\mathbf{X}(t) \;\; \Longrightarrow \;\; P(t) = \bar{\mathbf{X}}(t)\mathbf{X}^{-1}(t) = e^{A_0t}\mathbf{X}^{-1}(t) \tag{33}
$$

## Page 38

Hence,

$$
\begin{aligned}
\bar{A}(t) &= [P(t)A(t) + \dot{P}(t)]P^{-1}(t) \\
&= \left[e^{A_0t}\mathbf{X}^{-1}A(t) + A_0e^{A_0t}\mathbf{X}^{-1}(t) + e^{A_0t}\dot{\mathbf{X}}^{-1}(t)\right]\mathbf{X}(t)e^{-A_0t}
\end{aligned}
$$

which by using (33) leads to

$$
\bar{A}(t) = A_0e^{A_0t}\mathbf{X}^{-1}(t)\mathbf{X}(t)e^{-A_0t} = A_0
$$

Q.E.D.

If we choose $A_0 = 0$, then $P(t) = \mathbf{X}^{-1}(t)$ and

$$
\bar{A} = 0, \;\; \bar{B} = \mathbf{X}^{-1}(t)B(t), \;\; \bar{C}(t) = C(t)\mathbf{X}(t), \;\; \bar{D}(t) = D(t)
$$

**Exercise:** Show that the impulse response $\bar{\mathbf{G}}(t, \tau) = \mathbf{G}(t, \tau)$.

## Page 39

### Periodic Case

$$
A(t + T) = A(t)
$$

where $T$ is the period.  
Periodic systems have a lot of applications in signal processing, communication and control.

**Properties:**

(a) The transition matrix $\Phi(t, \tau)$ can be written in the form (Floquet Decomposition)

$$
\Phi(t, \tau) = P(t)e^{R(t-\tau)}P^{-1}(\tau) \tag{34}
$$

where $R$ is a constant matrix and $P(t)$ is a continuously differentiable, T-periodic and invertible, that is, $P(t + T) = P(t)$.

## Page 40

*Proof:* Let $e^{RT} = \Phi(T, 0)$ and $P(t) = \Phi(t, 0)e^{-Rt}$. Then,

$$
\Phi(t, 0) = P(t)e^{Rt}
$$

which implies

$$
\Phi(0, t) = \Phi^{-1}(t, 0) = e^{-Rt}P^{-1}(t)
$$

Hence,

$$
\Phi(t, \tau) = \Phi(t, 0)\Phi(0, \tau) = P(t)e^{R(t-\tau)}P^{-1}(\tau)
$$

What remains is to show $P(t + T) = P(t)$. Note that

$$
P(t + T) = \Phi(t + T, 0)e^{-R(t+T)} = \Phi(t + T, T)\Phi(T, 0)e^{-RT}e^{-Rt}
$$

Since $\Phi(T, 0)e^{-RT} = I$,

$$
P(t + T) = \Phi(t + T, T)e^{-Rt}
$$

## Page 41

On the other hand,

$$
\begin{aligned}
\frac{d}{dt}\Phi(t + T, T) &= \frac{d}{d + T}\Phi(t + T, T) = A(t + T)\Phi(t + T, T) \\
&= A(t)\Phi(t + T, T), \;\; \Phi(t + T, T)\,|_{t=0} = I
\end{aligned}
$$
<!-- sic: the denominator of the second derivative is printed as "d + T" -->

By the uniqueness of the solution, it is clear that $\Phi(t + T, T) = \Phi(t, 0)$.  
Therefore,

$$
P(t + T) = \Phi(t, 0)e^{-Rt} = P(t)
$$

(b) The transition matrix is T-periodic in the sense that $\Phi(t + T, T) = \Phi(t, 0)$.  
(c) For periodic system

$$
\dot{\mathbf{x}}(t) = A(t)\mathbf{x}(t), \;\; \mathbf{x}(t_0) = \mathbf{x}_0 \ne 0
$$

$\mathbf{x}(t) \to 0$ when $t \to \infty$ if and only if all the eigenvalues of $e^{RT} = \Phi(T, 0)$ are inside the unit-disk.

## Page 42

*Proof:* For any positive integer $k$, by applying the Floquet decomposition,

$$
\begin{aligned}
\mathbf{x}(t + kT) &= \Phi(t + kT, t_0)\mathbf{x}_0 \\
&= \Phi(t + kT, t + (k-1)T)\Phi(t + (k-1)T, t + (k-2)T) \\
&\quad \cdots \Phi(t + T, t)\Phi(t, t_0)x_0 \\
&= P(t + kT)e^{RT}P^{-1}(t + (k-1)T)P(t + (k-1)T)e^{RT} \\
&\quad P^{-1}(t + (k-2)T) \cdots P(t + T)e^{RT}P^{-1}(t)\mathbf{x}(t) \\
&= P(t + kT)[e^{RT}]^kP^{-1}(t)\mathbf{x}(t) = P(t)[e^{RT}]^kP^{-1}(t)\mathbf{x}(t)
\end{aligned}
$$

Clearly, when $k \to \infty$, $\mathbf{x}(t + kT) \to 0$ if and only if $|e^{RT}| < 1$ or the eigenvalues of $\Phi(T, 0) = e^{RT}$ are inside the unit-disk.

## Page 43

### Exercise:

1. An oscillation can be generated by

$$
\dot{\mathbf{x}} = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}\mathbf{x}
$$

   Show that its solution is

$$
\mathbf{x}(t) = \begin{bmatrix} cos(t) & sin(t) \\ -sin(t) & cos(t) \end{bmatrix}\mathbf{x}(0)
$$

2. Use two different methods to find the unit-step response of

$$
\begin{aligned}
\dot{x} &= \begin{bmatrix} 0 & 1 \\ -2 & -2 \end{bmatrix}x + \begin{bmatrix} 1 \\ 1 \end{bmatrix}u \\
y &= [2 \;\; 3]x
\end{aligned}
$$

3. Discretize the system

$$
\begin{aligned}
\dot{\mathbf{x}} &= \begin{bmatrix} 0 & 1 \\ -2 & -2 \end{bmatrix}\mathbf{x} + \begin{bmatrix} 1 \\ 1 \end{bmatrix} \\
y &= [2 \;\; 3]\mathbf{x}
\end{aligned}
$$
<!-- sic: the input vector in exercise 3 is printed without a following u -->

   with $T = 1$ and $T = \pi$.
4. Find a fundamental matrix and the state transition matrix of

$$
\dot{\mathbf{x}} = \begin{bmatrix} 0 & 1 \\ 0 & t \end{bmatrix}\mathbf{x}
$$

