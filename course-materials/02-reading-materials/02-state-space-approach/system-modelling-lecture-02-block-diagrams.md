---
course: 26S1 EE7204 Linear Systems
course_part: "Part I (Prof. Xie Lihua, School of EEE)"
content_item: System Modelling Lecture 2: Block Diagrams
source_pdf: system-modelling-lecture-02-block-diagrams.pdf
source_pages: 30
conversion: manual transcription from rendered page images, verified page by page
---

# System Modelling Lecture 2: Block Diagrams

> Structured transcription of `system-modelling-lecture-02-block-diagrams.pdf`. The PDF remains the authoritative source for figures and layout. Figures are described in text; equations are typeset in LaTeX.

## Page 1

### Lecture 2: System Modelling - Block Diagrams

a) Linear Systems

b) Differential Equations

c) Transfer Functions

d) Block Diagrams

e) Multi-loop Block Diagrams

## Page 2

### a) Linear Systems

In order to solve a control system problem, the descriptions of the system and its components must be put into a form suitable for analysis and evaluation.

The following methods can be used to model physical components and systems:

1. **Differential Equations**
2. ***Transfer Functions***
3. ***Block Diagrams***
4. *State-Space Model*

## Page 3

Our focus will be on linear systems. A system is **linear** if it obeys the principle of ***superposition*** and ***homogenity***, i.e. <!-- sic: homogenity -->

If $r_1(t)$ produces $y_1(t)$

and $r_2(t)$ produces $y_2(t)$

then, $r_1(t) + r_2(\mathrm{t})$ produces $y_1(t) + y_2(t)$

and $ar_1(t) + br_2(t)$ produces $ay_1(t) + by_2(t)$

> **Figure:** A single block labeled "Linear System". An input arrow enters from the left, labeled above "$r(t) = r_i(t)$" and below "$r(t) = r_1(t) + r_2(t)$". An output arrow leaves to the right, labeled above "$y(t) = y_i(t)$" and below "$y(t) = y_1(t) + y_2(t)$".

## Page 4

### b) Differential Equations

The input/output relationship for a linear system takes the form of a linear differential equation.

> **Figure:** Input arrow labeled "$r(t)$" -> block "Linear System" -> output arrow labeled "$y(t)$".

In general, the differential equation for the input/output relationship is:

$$
\sum_{i=0}^{n} a_i \frac{d^i}{dt^i} y(t) = \sum_{i=0}^{m} b_i \frac{d^i}{dt^i} r(t) \tag{1}
$$

> **Figure:** A green right-pointing arrow icon (navigation button) to the right of equation (1); no label.

For physical systems, $n \ge m$. *(We say that these systems are* ***causal systems****.)* <!-- "causal systems" is bold, italic and underlined in the source -->

We can apply ***Laplace Transformation*** to linear differential equations to obtain transfer functions that describe the behaviour of the systems. See Appendix 2.1 for a brief review of Laplace Transform. <!-- "transfer functions" is underlined as a hyperlink in the source -->

## Page 5

### c) Transfer Functions

Taking Laplace transform of (1), assuming zero initial conditions, we obtain

$$
\left\{ \sum_{i=0}^{n} a_i s^i \right\} Y(s) = \left\{ \sum_{i=0}^{m} b_i s^i \right\} R(s)
$$

> **Figure:** A green right-pointing arrow icon (navigation button) to the right of the equation; no label.

where $Y(s)$ and $R(s)$ are the Laplace transforms of $y(t)$ and $r(t)$.

The ***transfer function*** of the system is given by

$$
T(s) = \frac{Y(s)}{R(s)} = \frac{\sum_{i=0}^{m} b_i s^i}{\sum_{i=0}^{n} a_i s^i} \tag{2}
$$

The transfer function describes the **input-output behaviour** of the system. In (2), the system is of order $n$.

In **block diagram** representation, we have

> **Figure:** Input arrow labeled "$R(s)$" -> block "$T(s)$" -> output arrow labeled "$Y(s) = T(s)R(s)$".

## Page 6

### d) Block Diagrams

Block diagrams are used to give the functional representation of control systems. Three main symbols used are: summer/comparator, element block and take-off point.

1. Summer or Comparator

> **Figure:** Two summing junctions (circles with an X inside). Left: input $R$ enters from the left with sign "+", input $Y$ enters from below with sign "+", output arrow to the right labeled "$E=R+Y$". Right: input $R$ enters from the left with sign "+", input $Y$ enters from below with sign "-", output arrow to the right labeled "$E=R-Y$".

2. Element Block

> **Figure:** Left: $E$ -> block $G$ -> output labeled "$Y=G.E$". Right: $E$ -> block $G_1$ -> block $G_2$ -> output labeled "$Y=(G_2.G_1).E$".

3. Take-off Point

> **Figure:** Two take-off points. Left: a signal line runs to the right and ends in an arrow labeled $Y$; from a point on this line a branch goes down and then back to the left, ending in an arrow labeled $Y$. Right: a signal line runs to the right and ends in an arrow labeled $R$ (label below); from a point on this line a branch goes up and then to the right, ending in an arrow labeled $R$.

## Page 7

Example:

A feedback servomechanism (e.g. in the case of the elevator system) with **negative feedback** is represented as

> **Figure:** Negative feedback loop. $R(s)$ enters a summing junction with sign "+" -> block $G_c(s)$ (labeled above "Compensating network") -> block $A$ (labeled above "Amplifier") -> block $G_m(s)$ (labeled above "Motor") -> output $Y(s)$. A take-off point on the output line feeds down and left into block $H(s)$ (labeled below "Feedback Network"), whose output returns to the summing junction from below with sign "-".

$Y(s)$ may be the displacement, velocity or acceleration.

To analyyze the behaviour of the system, we need to derive the relationship between $Y(s)$ and $R(s)$. <!-- sic: analyyze -->

## Page 8

### Generalized Block Diagram

- (single-input single-output systems)

> **Figure:** Single-loop feedback system. $R(s)$ enters a summing junction with sign "+"; the junction output $E(s)$ -> block $G(s)$ -> output $Y(s)$. A take-off point on the output line feeds down and left into block $H(s)$; the output of $H(s)$, labeled $B(s)$, returns to the summing junction from below with sign "-".

$R(s)$ = reference input

$Y(s)$ = controlled output

$E(s)$ = actuating error

$B(s)$ = feedback variable

$G(s)$ = forward transfer function (FTF)

$H(s)$ = feedback transfer function

$G(s)H(s)$ = loop transfer function or open loop transfer function (OLTF)

$\dfrac{Y(s)}{R(s)}$ = overall transfer function or closed-loop transfer function (CLTF)

## Page 9

Clearly,

$$
\begin{aligned}
Y(s) &= G(s)E(s) \\
E(s) &= R(s) - B(s) = R(s) - H(s)Y(s)
\end{aligned}
$$

$$
\begin{aligned}
\therefore \quad & Y(s) = G(s)R(s) - G(s)H(s)Y(s) \\
\Rightarrow \quad & (1 + G(s)H(s))Y(s) = G(s)R(s)
\end{aligned}
$$

$$
i.e. \quad \frac{Y(s)}{R(s)} = \frac{G(s)}{1 + G(s)H(s)} = \frac{FTF}{1 + OLTF}
$$

$1 + G(s)H(s) = 0$ is referred to as the ***characteristic equation*** of the system.

*Exercise: Derive the closed-loop transfer function of a positive feedback system. (See Appendix 2.2)*

> **Figure:** Two green right-pointing arrow icons (navigation buttons), one to the right of the closed-loop transfer function and one below the characteristic-equation sentence, and a green smiley-face icon at the bottom right; no labels.

## Page 10

### e) Multi-loop Block Diagrams

The block diagrams of many practical systems contain several interacting loops. Such a complex block diagram can be simplified by block diagram algebra.

Two points to note when simplifying the block diagrams:

a) The product of the transfer functions in the loop forward path must remain the same.

b) The product of the transfer functions around the loop must remain the same.

See Appendix 2.3 for some standard manipulations.

**Mason's Gain Formula**" can also be applied to determine the overall transfer function. Interested students can refer to the book by B. C. Kuo. <!-- sic: unmatched closing quotation mark after "Mason's Gain Formula" -->

## Page 11

Three basic and useful block diagram manipulations are illustrated below. You verify the equivalence by checking the consistency of the signals.

> **Figure:** Three pairs of equivalent block diagrams, each pair joined by a double-headed hollow arrow ($\Leftrightarrow$).
>
> - Pair 1 (take-off point after a block moved to before it). Left: $R$ -> block $G$ -> $Y$; a take-off point after $G$ feeds block $H$ -> output $Z$. Right: $R$ -> block $G$ -> $Y$; a take-off point before $G$ (on the $R$ line) feeds block $G$ -> block $H$ -> output $Z$.
> - Pair 2 (take-off point before a block moved to after it). Left: $R$ -> block $G$ -> $Y$; a take-off point before $G$ (on the $R$ line) feeds block $H$ -> output $Z$. Right: $R$ -> block $G$ -> $Y$; a take-off point after $G$ feeds block $\frac{1}{G}$ -> block $H$ -> output $Z$.
> - Pair 3 (summing junction before a block moved to after it). Left: $R$ -> summing junction (+) -> block $G$ -> $Y$; feedback from $Y$ through block $H$ to the junction (-). Right: $R$ -> block $G$ -> summing junction (+) -> $Y$; feedback from $Y$ through block $H$ -> block $G$ to the junction (-).

The main idea is that, after each manipulation, certain part of the system will yield a standard form (e.g. single-loop or parallel paths), which can then be simplified into a single block.

> **Figure:** A green right-pointing arrow icon (navigation button) after the last sentence; no label.

## Page 12

Example: Find the overall transfer function for the following block diagram:

> **Figure:** Multi-loop block diagram. $R$ -> summing junction 1 (+) -> summing junction 2 (+) -> block $G_1$ -> summing junction 3 (+) -> a take-off point -> block $G_2$ -> point labeled $x$ -> block $G_3$ -> summing junction 4 (+) -> output $Y$. From the take-off point between junction 3 and $G_2$, a parallel branch goes through block $G_4$ into junction 4 from above (+). From point $x$ a branch goes down (hopping over the $H_2$ return line) through block $H_1$ into junction 2 from below (-). From the output $Y$ a branch goes through block $H_2$ into junction 3 from below (-). From the output $Y$ an outer branch returns to junction 1 from below (-). A blue dash-dot box encloses $G_4$, $G_2$, $G_3$ and junction 4.

i) Move take-off point $x$ backwards, we get

> **Figure:** The same diagram after step i). $R$ -> junction 1 (+) -> junction 2 (+) -> block $G_1$ -> junction 3 (+) -> take-off point -> block $G_2$ -> block $G_3$ -> junction 4 (+) -> $Y$; parallel branch from the take-off point before $G_2$ through block $G_4$ into junction 4 (+). The inner feedback branch now starts at the take-off point before $G_2$ and passes (hopping over the $H_2$ return line) through block $G_2H_1$ into junction 2 (-). Feedback from $Y$ through block $H_2$ into junction 3 (-). Outer feedback from $Y$ to junction 1 (-). A red dash-dot box encloses $G_4$, $G_2$, $G_3$ and junction 4.

## Page 13

ii) Combining $G_2$, $G_3$ and $G_4$, we get

> **Figure:** $R$ -> junction 1 (+) -> junction 2 (+) -> block $G_1$ -> junction 3 (+) -> point labeled $a$ -> block $G_2G_3+G_4$ -> $Y$. From point $a$ a branch goes down (hopping over the $H_2$ return line) through block $G_2H_1$ into junction 2 (-). Feedback from $Y$ through block $H_2$ into junction 3 (-). Outer feedback from $Y$ to junction 1 (-). A blue dashed box encloses junction 3, point $a$, block $G_2G_3+G_4$ and block $H_2$.

iii) Move take off point $a$ forward,

> **Figure:** $R$ -> junction 1 (+) -> junction 2 (+) -> block $G_1$ -> junction 3 (+) -> block $G_2G_3+G_4$ -> $Y$. Feedback from $Y$ through block $H_2$ into junction 3 (-). Feedback from $Y$ through block $\frac{G_2H_1}{G_2G_3+G_4}$ into junction 2 (-). Outer feedback from $Y$ to junction 1 (-). A red dashed box encloses junction 3, block $G_2G_3+G_4$ and block $H_2$.

## Page 14

iv) Simplify the inner block

> **Figure:** $R$ -> junction 1 (+) -> junction 2 (+) -> block $\frac{G_1(G_2G_3+G_4)}{1+H_2(G_2G_3+G_4)}$ -> $Y$. Feedback from $Y$ through block $\frac{G_2H_1}{G_2G_3+G_4}$ into junction 2 (-). Outer feedback from $Y$ to junction 1 (-). A red dashed box encloses junction 2, the forward block and the $\frac{G_2H_1}{G_2G_3+G_4}$ feedback block.

v) Simplify further

> **Figure:** $R$ -> summing junction (+) -> block $\frac{G_1(G_2G_3+G_4)}{1+G_1G_2H_1+H_2(G_2G_3+G_4)}$ -> $Y$; unity feedback from $Y$ to the junction (-).

Finally,

$$
\frac{Y}{R} = \frac{G_1(G_2G_3 + G_4)}{1 + G_1G_2H_1 + H_2(G_2G_3 + G_4) + G_1(G_2G_3 + G_4)}
$$

NB: For simplicity of expression, we'll drop the arguments where necessary.

## Page 15

Alternatively, we can define some auxiliary variables as follows:

> **Figure:** The multi-loop diagram of page 12 with auxiliary signals labeled. $R$ -> summing junction 1 (+) -> signal $e_1$ -> summing junction 2 (+) -> signal $e_2$ -> block $G_1$ -> summing junction 3 (+) -> signal $e_3$ -> block $G_2$ -> block $G_3$ -> summing junction 4 (+) -> $Y$. From the $e_3$ line a parallel branch goes through block $G_4$ into junction 4 from above (+). From the point between $G_2$ and $G_3$ a branch goes down (hopping over the $H_2$ return line) through block $H_1$ into junction 2 (-). Feedback from $Y$ through block $H_2$ into junction 3 (-). Outer feedback from $Y$ to junction 1 (-).

Then,

$$
\begin{aligned}
e_1 &= R - Y \\
e_2 &= e_1 - H_1G_2e_3 \\
e_3 &= G_1e_2 - H_2Y \\
Y &= (G_4 + G_2G_3)e_3
\end{aligned}
$$

After eliminating $e_1$ - $e_3$, we will get the same transfer function. *Try it. (See Appendix 2.4)*

## Page 16

*Exercise: Consider the block diagram given below.* <!-- "Exercise" is underlined in the source -->

> **Figure:** $R$ -> summing junction 1 (+) -> block $G_1$ -> summing junction 2 (+) -> take-off point -> block $G_2$ -> $Y$. From the take-off point between junction 2 and $G_2$, a branch goes down (hopping over the other feedback line) and back to junction 1 (-). From the output $Y$ a branch goes down and back to junction 2 (-).

*Show that the closed-loop transfer function is given by*

$$
\frac{Y}{R} = \frac{G_1G_2}{1 + G_1 + G_2}
$$

*(See Appendix 2.5)*

## Page 17

### *Appendix 2.1: Laplace Transforms*

Laplace transform of a time domain function $f(t)$ is

$$
\mathcal{L}\{f(t)\} = F(s) = \int_{-\infty}^{\infty} f(\tau)e^{-s\tau}d\tau
$$

(Doubled-sided Laplace transform) <!-- sic: Doubled-sided -->

where $s = \sigma + j\omega$ is the complex variable.

In most engineering problems, $f(t)$ is ***causal***, i.e.

$$
f(t) = 0 \qquad \text{for} \qquad t < 0
$$

Thus, single-sided Laplace transform is used, i.e.

$$
\mathcal{L}\{f(t)\} = F(s) = \int_{0}^{\infty} f(\tau)e^{-s\tau}d\tau
$$

## Page 18

### Properties of the Laplace Transforms

Let $F(s) = \mathcal{L}\{f(t)\}$.

**(1)** ***Time Differentiation***

$$
\mathcal{L}\left\{\frac{d^n}{dt^n}f(t)\right\} = s^nF(s) - \sum_{i=0}^{n-1} s^i \frac{d^{n-1-i}f(0)}{dt^{n-1-i}}
$$

**(2)** ***Time Integration***

$$
\mathcal{L}\left\{\int_0^{t_1}\int_0^{t_2}\cdots\int_0^{t_n} f(\tau_1)d\tau_1\cdots d\tau_n\right\} = \frac{F(s)}{s^n}
$$

**(3)** ***Complex Translation*** (Shifting in the $s$-domain)

$$
\mathcal{L}\left\{e^{\mp at}f(t)\right\} = F(s \pm a)
$$

## Page 19

**(4)** ***Real Translation*** (Shifting in the time domain)

$$
\mathcal{L}\{f(t - T)u(t - T)\} = e^{-sT}F(s)
$$

where $u(t - T)$ is a shifted unit-step function.

**(5)** ***Real Convolution*** (Complex Multiplication)

$$
\begin{aligned}
f_1(t) * f_2(t) &= \int_0^t f_1(\tau)f_2(t - \tau)d\tau \\
&= \int_0^t f_2(\tau)f_1(t - \tau)d\tau
\end{aligned}
$$

$$
\mathcal{L}\{f_1(t) * f_2(t)\} = F_1(s)F_2(s)
$$

**(6)** ***Initial Value Theorem***

$$
\lim_{t \to 0} f(t) = f(0) = \lim_{s \to \infty} sF(s)
$$

## Page 20

**(7)** ***Final Value Theorem***

$$
\lim_{t \to \infty} f(t) = \lim_{s \to 0} sF(s)
$$

provided $sF(s)$ is analytic in the closed right-half of the $s$-plane (i.e. the denominator of $sF(s)$ has no roots on the $j\omega$-axis or in the right-half of the $s$-plane). <!-- "analytic" is underlined in the source -->

Example: Consider $\dfrac{Y(s)}{R(s)} = T(s) = \dfrac{2}{(s+1)(s+2)}$ ; $R(s) = \dfrac{1}{s}$

i.e. $Y(s) = \dfrac{2}{s(s+1)(s+2)} = \dfrac{1}{s} - \dfrac{2}{s+1} + \dfrac{1}{s+2}$

and hence $y(t) = 1 + e^{-2t} - 2e^{-t}$. So, $y_{ss} = 1$.

Alternatively, by f.v.t., we have

$$
y_{ss} = \lim_{t \to \infty} y(t) = \lim_{s \to 0} sY(s) = 1
$$

## Page 21

Example: $F(s) = \dfrac{5}{s(s^2 + s + 2)}$

Clearly, $sF(s)$ is analytic in the closed right-half of the $s$-plane, so the f.v.t. can be applied to give

$$
f_{ss} = \lim_{t \to \infty} f(t) = \lim_{s \to 0} sF(s) = \frac{5}{2}
$$

Example: $F(s) = \dfrac{\omega}{s^2 + \omega^2}$ i.e $f(t) = \sin \omega t$

In this case, denominator of $F(s)$ has 2 roots on the $j\omega$-axis, so the f.v.t. cannot be used. (If we applied the f.v.t., it gives a final value of zero which is wrong!)

## Page 22

### Appendix 2.2

For positive feedback system, we have

> **Figure:** Single-loop positive feedback system. $R(s)$ enters a summing junction with sign "+"; the junction output $E(s)$ -> block $G(s)$ -> output $Y(s)$. A take-off point on the output line feeds down and left into block $H(s)$; the output of $H(s)$, labeled $B(s)$, returns to the summing junction from below with sign "+".

Clearly, from the block diagram

$$
\begin{aligned}
Y(s) &= G(s)E(s) \\
E(s) &= R(s) + B(s) = R(s) + H(s)Y(s)
\end{aligned}
$$

$$
\therefore \quad Y(s) = G(s)R(s) + G(s)H(s)Y(s)
$$

$$
\text{i.e.} \quad \frac{Y(s)}{R(s)} = \frac{G(s)}{1 - G(s)H(s)} = \frac{FTF}{1 - OLTF}
$$

## Page 23

### Appendix 2.3

> **Figure:** Scanned table of block diagram transformations (rows 1 to 8), transcribed below. In every diagram, circles are summing points and shaded boxes are blocks. A caption below the table is cut off at the page edge; only the top half of its characters is visible and it appears to read "Fig. 7.6". <!-- uncertain: page 23, caption below the scanned table is cropped; "Fig. 7.6" read from partial glyphs -->

| No. | Transformation | Equation | Block Diagram | Equivalent Block Diagram |
|---|---|---|---|---|
| 1 | Combining Blocks in Cascade | $Y = (P_1P_2)X$ | $X$ -> block $P_1$ -> block $P_2$ -> $Y$ | $X$ -> block $P_1P_2$ -> $Y$ |
| 2 | Combining Blocks in Parallel; or Eliminating a Forward Loop | $Y = P_1X \pm P_2X$ | (Shared by rows 2 and 3.) $X$ -> take-off point -> block $P_1$ -> summing point (+) -> $Y$; from the take-off point a second path goes through block $P_2$ into the summing point from below ($\pm$) | $X$ -> block $P_1 \pm P_2$ -> $Y$ |
| 3 | Removing a Block from a Forward Path | $Y = P_1X \pm P_2X$ | (Same diagram as row 2.) | $X$ -> block $P_2$ -> take-off point -> block $\frac{P_1}{P_2}$ -> summing point (+) -> $Y$; from the take-off point a direct path (no block) goes into the summing point from below ($\pm$) |
| 4 | Eliminating a Feedback Loop | $Y = P_1(X \mp P_2Y)$ | (Shared by rows 4 and 5.) $X$ -> summing point (+) -> block $P_1$ -> $Y$; from a take-off point on $Y$ a feedback path goes through block $P_2$ into the summing point from below ($\mp$) | $X$ -> block $\frac{P_1}{1 \pm P_1P_2}$ -> $Y$ |
| 5 | Removing a Block from a Feedback Loop | $Y = P_1(X \mp P_2Y)$ | (Same diagram as row 4.) | $X$ -> block $\frac{1}{P_2}$ -> summing point (+) -> block $P_1P_2$ -> $Y$; from a take-off point on $Y$ a direct feedback path (no block) goes into the summing point from below ($\mp$) |
| 6a | Rearranging Summing Points | $Z = W \pm X \pm Y$ | $W$ -> summing point 1 (+) -> summing point 2 (+) -> $Z$; $X$ enters summing point 1 from below ($\pm$); $Y$ enters summing point 2 from below ($\pm$) | $W$ -> summing point 1 (+) -> summing point 2 (+) -> $Z$; $Y$ enters summing point 1 from below ($\pm$); $X$ enters summing point 2 from below ($\pm$) |
| 6b | Rearranging Summing Points | $Z = W \pm X \pm Y$ | $W$ -> summing point 1 (+) -> summing point 2 (+) -> $Z$; $X$ enters summing point 1 from below ($\pm$); $Y$ enters summing point 2 from below ($\pm$) | $W$ -> summing point A (+) -> $Z$; $X$ enters a lower summing point B from the left ($\pm$); $Y$ enters summing point B from below ($\pm$); the output of B enters summing point A from below (+) |
| 7 | Moving a Summing Point Ahead of a Block | $Z = PX \pm Y$ | $X$ -> block $P$ -> summing point (+) -> $Z$; $Y$ enters the summing point from below ($\pm$) | $X$ -> summing point (+) -> block $P$ -> $Z$; $Y$ -> block $\frac{1}{P}$ -> into the summing point from below ($\pm$) |
| 8 | Moving a Summing Point Beyond a Block | $Z = P[X \pm Y]$ | $X$ -> summing point (+) -> block $P$ -> $Z$; $Y$ enters the summing point from below ($\pm$) | $X$ -> block $P$ -> summing point (+) -> $Z$; $Y$ -> block $P$ -> into the summing point from below ($\pm$) |

## Page 24

> **Figure:** Scanned continuation of the block diagram transformation table (rows 9 to 12), transcribed below.

| No. | Transformation | Equation | Block Diagram | Equivalent Block Diagram |
|---|---|---|---|---|
| 9 | Moving a Takeoff Point Ahead of a Block | $Y = PX$ | $X$ -> block $P$ -> $Y$; a take-off point after $P$ gives a branch output $Y$ (arrow pointing left) | $X$ -> take-off point -> block $P$ -> $Y$; from the take-off point before $P$ a branch goes through a second block $P$ to an output $Y$ (arrow pointing left) |
| 10 | Moving a Takeoff Point Beyond a Block | $Y = PX$ | $X$ -> take-off point -> block $P$ -> $Y$; the take-off point before $P$ gives a branch output $X$ (arrow pointing left) | $X$ -> block $P$ -> take-off point -> $Y$; from the take-off point after $P$ a branch goes through block $\frac{1}{P}$ to an output $X$ (arrow pointing left) |
| 11 | Moving a Takeoff Point Ahead of a Summing Point | $Z = X \pm Y$ | $X$ -> summing point (+) -> take-off point -> $Z$; $Y$ enters the summing point from below ($\pm$); the take-off point after the summing point gives a branch output $Z$ (arrow pointing left) | $X$ -> take-off point -> summing point 1 (+) -> $Z$; $Y$ -> take-off point -> into summing point 1 from below ($\pm$); a second summing point 2 receives $X$ from the first take-off point (+) and $Y$ from the second take-off point ($\pm$) and gives a branch output $Z$ (arrow pointing left) |
| 12 | Moving a Takeoff Point Beyond a Summing Point | $Z = X \pm Y$ | $X$ -> take-off point -> summing point (+) -> $Z$; $Y$ enters the summing point from below ($\pm$); the take-off point before the summing point gives a branch output $X$ (arrow pointing left) | $X$ -> summing point 1 (+) -> take-off point -> $Z$; $Y$ -> take-off point -> into summing point 1 from below ($\pm$); a second summing point 2 receives $Z$ from the take-off point after summing point 1 (+) and $Y$ from the $Y$ take-off point ($\mp$) and gives a branch output $X$ (arrow pointing left) |

## Page 25

### Appendix 2.4

From the block diagram, we have

$$
\begin{aligned}
e_1 &= R - Y && \text{(A1)} \\
e_2 &= e_1 - H_1G_2e_3 && \text{(A2)} \\
e_3 &= G_1e_2 - H_2Y && \text{(A3)} \\
Y &= (G_4 + G_2G_3)e_3 && \text{(A4)}
\end{aligned}
$$

Sub. (A2) into (A3), we get

$$
e_3 = G_1e_1 - H_1G_1G_2e_3 - H_2Y
$$

Eliminate $e_1$ by using (A1),

$$
\begin{aligned}
(1 + H_1G_1G_2)e_3 &= G_1e_1 - H_2Y \\
&= G_1(R - Y) - H_2Y
\end{aligned}
$$

## Page 26

$$
\text{i.e.} \qquad e_3 = \frac{G_1R - (G_1 + H_2)Y}{1 + H_1G_1G_2} \tag{A5}
$$

Sub. (A5) into (A4), we get

$$
Y = (G_4 + G_2G_3) \cdot \frac{G_1R - (G_1 + H_2)Y}{1 + H_1G_1G_2}
$$

$$
\begin{aligned}
\text{i.e.} \quad & [1 + (G_4 + G_2G_3)\frac{G_1 + H_2}{1 + H_1G_1G_2}]Y \\
& = (G_4 + G_2G_3) \cdot \frac{G_1}{1 + H_1G_1G_2}R
\end{aligned}
$$

So, we have

$$
\frac{Y}{R} = \frac{G_1(G_4 + G_2G_3)}{1 + H_1G_1G_2 + (G_1 + H_2)(G_4 + G_2G_3)}
$$

## Page 27

### Appendix 2.5

> **Figure:** $R$ -> summing junction 1 (+) -> block $G_1$ -> summing junction 2 (+) -> point labeled "a" -> block $G_2$ -> point labeled "c" -> $Y$. From point a a branch goes down (hopping over the branch from c) and back to junction 1 (-). From point c a branch goes down and back to junction 2 (-).

Move take-off point a to c. We get

> **Figure:** $R$ -> summing junction 1 (+) -> block $G_1$ -> summing junction 2 (+) -> block $G_2$ -> point "c" -> $Y$. Unity feedback from c to junction 2 (-). Feedback from c through block $1/G_2$ to junction 1 (-). A red dashed box outlines junction 2, block $G_2$ and its unity feedback loop.

Simplifying the outlined feedback loop, we get:

> **Figure:** $R$ -> summing junction (+) -> block $G_1$ -> block $G_2 / (1+G_2)$ -> $Y$; feedback from $Y$ through block $1/G_2$ to the junction (-).

$$
\text{Hence,} \quad \frac{Y}{R} = \frac{G_1 \cdot \dfrac{G_2}{1 + G_2}}{1 + G_1 \cdot \dfrac{G_2}{1 + G_2} \cdot \dfrac{1}{G_2}} = \frac{G_1G_2}{1 + G_1 + G_2}
$$

## Page 28

### Summary 2: Block Diagrams

The general input/output relationship of a linear system is expressed as

$$
\sum_{i=0}^{n} a_i \frac{d^i}{dt^i} y(t) = \sum_{i=0}^{m} b_i \frac{d^i}{dt^i} r(t)
$$

or in Laplace domain:

$$
\left\{ \sum_{i=0}^{n} a_i s^i \right\} Y(s) = \left\{ \sum_{i=0}^{m} b_i s^i \right\} R(s)
$$

The ***transfer function*** of the system defines the input-output relation and it is given by

$$
T(s) = \frac{Y(s)}{R(s)} = \frac{\sum_{i=0}^{m} b_i s^i}{\sum_{i=0}^{n} a_i s^i}
$$

## Page 29

### Block Diagrams

Block diagrams are used to simplify the representation of complex systems.

Generalized Block Diagram <!-- underlined as a hyperlink in the source -->

- (single-input single-output systems)

> **Figure:** Single-loop feedback system. $R(s)$ enters a summing junction with sign "+"; the junction output $E(s)$ -> block $G(s)$ -> output $Y(s)$. A take-off point on the output line feeds down and left into block $H(s)$, whose output returns to the summing junction from below with sign "$\mp$".

We want to derive $Y(s)$ as a function of $R(s)$.

$$
Y(s) = G(s)R(s) \mp G(s)H(s)Y(s)
$$

$$
\text{i.e.} \quad \frac{Y(s)}{R(s)} = \frac{G(s)}{1 \pm G(s)H(s)} = \frac{FTF}{1 \pm OLTF}
$$

$1 + G(s)H(s) = 0$ is the ***characteristic equation*** of the system.

## Page 30

### Multi-loop Block Diagrams

If the block diagram contains several interacting loops, it can be systematically simplified by block diagram algebra.

Two points to note when simplifying the block diagrams:

a) The product of the transfer functions in the loop forward path must remain the same.

b) The product of the transfer functions around the loop must remain the same.

One can also define some auxiliary variables and then perform algebraic manipulations to obtain the transfer function.
