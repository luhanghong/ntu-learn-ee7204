---
course: 26S1 EE7204 Linear Systems
course_part: "Part I (Prof. Xie Lihua, School of EEE)"
content_item: "EE2006/IM2006 Engineering Mathematics I: Laplace Transform (EK Teoh, Jan 2017)"
source_pdf: ee2006-laplace-transform-teoh-2017.pdf
source_pages: 99
conversion: manual transcription from rendered page images, verified page by page
---

# EE2006/IM2006 Engineering Mathematics I: Laplace Transform (EK Teoh, Jan 2017)

> Structured transcription of `ee2006-laplace-transform-teoh-2017.pdf`. The PDF remains the authoritative source for figures and layout. Figures are described in text; equations are typeset in LaTeX.

## Page 1

### EE2006 / IM2006 ENGINEERING MATHEMATICS I [AY2016/17 - Semester 2 (Week 3 to 4)]

### LAPLACE TRANSFORM

Dr Teoh Eam Khwang
Associate Professor
School of EEE, NTU

Office: S2-B2b-64, Tel: 6790 5393
E-mail: eekteoh@ntu.edu.sg
Homepage: http://www.ntu.edu.sg/eee/eee4/cv/eekteoh.htm

Acknowledgement:
The lecture notes were modified from the notes originally prepared by Dr Eric Sung.

## Page 2

### Text Book

Erwin Kreysziq, Advanced Engineering Mathematics, 10th Edition, John Wiley & Sons, Inc., 2011. <!-- sic: "Kreysziq" (author is Kreyszig) -->

### References

O'Neil P. V., Advanced Engineering Mathematics, 3rd Edition, Wadsworth Inc., 1991.

Jeffrey. A., Advanced Engineering Mathematics, Harcourt Academic Press, 2002.

## Page 3

### Background Knowledge

#### The Unit Step Function, $u(t)$

The unit step function $u(t)$ is defined as follows

$$
\begin{aligned}
u(t) &= 1\,,\ t \ge 0 \\
&= 0\,,\ t < 0
\end{aligned}
$$

Unit Step Function:

> **Figure:** Plot of the unit step, vertical axis labelled "u(t)", horizontal axis labelled "t", level "1" marked on the vertical axis. The red curve is 0 for negative t and jumps to 1 at the origin, with an arrow pointing to the jump labelled "t = 0". Annotation beside the plot: "Extremely useful function; know it well".

Get to know this very important function; you will be using it very often. (Annotation with an arrow pointing to the definition box.)

## Page 4

### Delayed Unit Step Function

$$
u(t-a) = \begin{cases} 0 & \text{if}\quad t < a \\ 1 & \text{if}\quad t \ge a \end{cases}
$$

$a$ is a constant

> **Figure:** Plot titled $u(t-a)$ with horizontal axis "t" and the level "1" marked on the vertical axis by a dashed line. The blue curve is 0 up to $t = a$ and 1 afterwards; a dashed vertical line at the jump, with an arrow labelled "t = a".

This is similar to the unit step except that the jump takes place not at $t = 0$ but at $t = a$.

## Page 5

### Pure Shift or Delay

Given any function $f(t)$.

Then $f(t - T)$ is a purely shifted function of $f(t)$ by T to the right.

The two waveforms are exactly the same except the latter is shifted forward in $t$ by an amount, T.

> **Figure:** Two plots. Top: an arbitrary red waveform labelled $f(t)$ against axis $t$, crossing the origin, rising to a peak, then decaying to a flat level. Bottom: the same waveform labelled $f(t - T)$ against axis $t$, shifted to the right so that it crosses the axis at the point marked "T"; a small blue arrow points to the right. Below: block diagram $f(t)$ -> block "Pure Delay $T$" -> $f(t - T)$.

## Page 6

_Example_ : _Suppose that $f(t) = t^2 e^t \sin 3t$._

_What is $f(t-5)$ ?_

_Ans_ : $f(t-5) = (t-5)^2 e^{t-5} \sin 3(t-5)$

Example : Suppose that $f(t) = \sin 3t\, u(t)$.

Then $f(t-7) \ne \sin 3(t-7)\, u(t)$ (the final $t$ in red)

Instead $f(t-7) = \sin 3(t-7)\, u(t-7)$ (each $t-7$ highlighted in blue)

i.e. for a pure shift, every $t$ that occurs in $f(t)$ must be shifted by the same amount.

Note : in general $f(t) \ne f(t)\, u(t)$

$Q$ : _If_ $F(s) = \dfrac{s+1}{s(s^2+9)}$, _what is_ $F(s-3)$?

## Page 7

### Revision: Integration by parts:

$$
\int_a^b u\,dv = uv\Big|_a^b - \int_a^b v\,du \qquad \text{[integration by parts]}
$$

**Derivation :**

Let $u(t)$ and $v(t)$ be functions of independent variable $t$.

$$
\frac{d(uv)}{dt} = u\frac{dv}{dt} + v\frac{du}{dt} \qquad \textit{Product Rule (Differentiation by Parts)}
$$

Integrate both sides w.r.t. t from interval $a$ to $b$

$$
\int_a^b u\frac{dv}{dt}\,dt = uv\Big|_a^b - \int_a^b v\frac{du}{dt}\,dt
$$

Rearranging :

$$
\int_a^b u\,dv = uv\Big|_a^b - \int_a^b v\,du
$$

> **Figure:** A small hand-drawn hash (crossed lines) mark at the lower right, marking the end of the derivation.

## Page 8

$$
\int_a^b u\,dv = uv\Big|_a^b - \int_a^b v\,du \qquad \text{[integration by parts]}
$$

---

**Example** _Solve_ $\int_0^1 t\,e^{-t}\,dt$ _using integration by parts._

_Let_ $u = t$ _and_ $dv = e^{-t}dt$ (u = t in blue, dv in red)

_then_ $du = dt$ _and_ $v = \int e^{-t}dt = -e^{-t}$

$$
\begin{aligned}
\therefore\ \int_0^1 t\,e^{-t}dt &= uv - \int_0^1 v\,du = t(-e^{-t})\Big|_0^1 - \int_0^1 (-e^{-t})\,dt \\
&= [-e^{-1} - 0] + \int_0^1 e^{-t}\,dt = [-e^{-1}] + (-e^{-t})\Big|_0^1 \\
&= [-e^{-1}] - e^{-1} + 1 = 1 - 2e^{-1}
\end{aligned}
$$

(An end-of-proof square box follows.)

## Page 9

### Laplace Transforms

1. Definition
   - (a) Linearity
   - (b) Inverse Laplace Transform
2. Properties of Laplace Transforms
   - (a) Differentiation
   - (b) Integration
   - (c) Shifting on the s-axis
   - (d) Shifting on the t-axis
3. Convolution
4. Applications of Laplace Transforms
   - (a) Solutions of ODE
   - (b) Linear Systems Analysis

## Page 10

> **Figure:** Scanned page with handwritten annotations, in two parts.
>
> Part "(1)." (handwritten): Top left, a plot of a periodic train of rectangular pulses labelled $f_T(t)$ against axis $t$, with pulse edges at $-\tau$ and $\tau$ around the origin and the period marked "T" by a double-headed arrow; caption "periodic function". A circled label "Fourier Series" arrows to the right-hand plot: a line spectrum labelled $c_n$ against axis $w$, with lines $c_0$, $c_1$, $c_2$ indicated by arrows, ticks "0", "$w_0$", "$2w_0$", caption "discrete frequency", and the relations $w_0 = \dfrac{2\pi}{T}$, $\Delta w = w_0$. Handwritten note: "(A Combination of Harmonics)". Below each plot a downward arrow labelled $T \to \infty$.
>
> Part "(2)." (handwritten): "Thus from (F3.2)" and the relation $c_n T \to \int_{-\infty}^{\infty} f(t) e^{-jwt}\,dt$ as $T \to \infty$ (the integral circled by hand), with a circled label "Fourier Transform". Left plot: a single rectangular pulse labelled $f(t)$ between $-\tau$ and $\tau$ on axis $t$, caption "non-periodic function". Right plot: a continuous curve labelled $F(w)$ against axis $w$ (a sinc-like shape: a main lobe centred at the origin with side lobes below the axis), with an arrow labelled $F(w)$ pointing to a dashed-line value at a point marked $w$; caption "continuous frequency". Handwritten note: "(A Combination of Frequencies)". Handwritten at bottom right: "18(a)."

## Page 11

**Fourier Series** --- for periodic signals

**Forier Transforms** --- frequency analysis of non-periodic signals <!-- sic: "Forier" -->

**Fourier Transforms** can tell us about the frequency contents of a signal. **_But it cannot tell us about transients_**. When we switch on a light bulb connected to an 230 V a.c. mains, after some time the light will be receiving the 230 volts sine voltage. But when the switch is just closed, the voltage across the light bulb is not immediately at 230 volts a.c. How do we describe this voltage during the transient time before the voltage across the bulb settles to the steady-state sinusoidal voltage of 230V a.c.?

**The Laplace Transform** allows us to analyse this transient response as well as the frequency contents of a signal. Also, we will see that Laplace Transforms can help us solve linear differential equations quite easily.

## Page 12

In **Fourier Transform**, we use the operator $jw$.
In **Laplace Transform**, we use the complex operator $s = \sigma + jw$.

So for $e^{-st} = e^{-\sigma t - jwt} = e^{-\sigma t} e^{-jwt}$ ,

=> the $e^{-jwt}$ part gives us the frequency response of the signal, since $e^{jwt} = \cos wt + j \sin wt$ **[Euler's formula]**

$\Rightarrow$ the $e^{-\sigma t}$ part gives us the transient response.
($e^{-\sigma t}$ is an exponential rise or decay. If $\sigma$ is positive, $e^{-\sigma t}$ tends to zero as $t$ increases. Thus the $\sigma$ component tells us about the stability of the system. Also, it will tell us how fast the response will reach the steady state if stable).

## Page 13

### Introduction

#### 1. Definition

$f(t)$ is a given function with variable $t$, for all $t \ge 0$, Laplace Transform (**L.T.**) of $f(t)$ is

$$
L\{f(t)\} = F(s) = \int_0^\infty f(t)\,e^{-st}dt.
$$

$F(s)$ is a function of $s$ where $s$ is generally a complex variable $s = \sigma + jw$.

Original function $f(t)$ is the "inverse" of $F(s)$ defined by

$$
f(t) = \mathcal{L}^{-1}[F(s)] \qquad \text{for } t > 0
$$

Note : The integration starts from $t = 0$. Hence we are concerned with functions (signals) from $t = 0$ onwards.

## Page 14

**Example** : If $f(t) = u(t)$.

_u(t) is the unit step function_

Find the Laplace Transform of $u(t)$ $L(u(t)) = F(s)$.

**Solution:** From the definition of the Laplace Transform

$$
\begin{aligned}
L(u(t)) &= \int_0^\infty u(t)\,e^{-st}dt \\
&= \int_0^\infty 1\,e^{-st}dt \\
&= \int_0^\infty e^{-st}dt
\end{aligned}
$$

(Side note with arrows from the first line to the second: since $u(t) = 1$ in the interval of integration from $0$ to $\infty$)

Recall: $\int e^{kt}dt = (1/k)\,e^{kt}$ where $k$ is a constant.

## Page 15

$$
\begin{aligned}
&= \int_0^\infty e^{-st}dt = \frac{-1}{s}\, e^{-st}\Big|_0^\infty \\
&= \frac{-1}{s}\,(e^{-s\infty} - e^{-s0}) \\
&= \frac{-1}{s}\,(0 - 1) = \frac{1}{s}
\end{aligned}
$$

Since $e^{-s\infty} = 0$, $e^{-s0} = 1$ (an arrow points to $e^{-s\infty} = 0$ from the note "Why ? see next page")

Hence

$$
\mathcal{L}[u(t)] = \frac{1}{s}
$$

_This is the most basic transform that you must remember._

## Page 16

**Example** : Suppose $f(t) = e^{-at}$ _for constant a._
Find $F(s) = L(e^{-at})$ using the definition of the Laplace Transform (i.e. from first principles).

Solution

$$
\begin{aligned}
L(e^{-at}) &= \int_0^\infty e^{-at} e^{-st}dt \\
&= \int_0^\infty e^{-(s+a)t}dt \\
&= \frac{-1}{s+a} e^{-(s+a)t}\Big|_0^\infty \\
&= \frac{-1}{s+a}(e^{-(s+a)\infty} - e^{-(s+a)0}) \\
&= \frac{-1}{s+a}(0-1) = \frac{1}{s+a}
\end{aligned}
$$

## Page 17

Thus we find that

$$
L(e^{-at}) = \frac{1}{s+a} \qquad \text{for any constant a.}
$$

---

_Hence_ $L(e^{-jt}) = \dfrac{1}{s+j}$ _for_ $j = \sqrt{-1}$

_and_ $L(e^{jt}) = \dfrac{1}{s-j}$

## Page 18

### Linearity of Laplace Transforms

**Theorem 0.1.** _The Laplace transformation is a_ **linear** _operation. That is for any functions $f(t)$ and $g(t)$ whose_ **L.T.** _exist and for any constants $a$ and $b$_

$$
\mathcal{L}[af(t) + bg(t)] = a\mathcal{L}[f(t)] + b\mathcal{L}[g(t)]
$$

_Proof._

$$
\begin{aligned}
LHS &= \int_0^\infty [af(t) + bg(t)]e^{-st}dt \\
&= a\int_0^\infty f(t)e^{-st}dt + b\int_0^\infty g(t)e^{-st}dt \\
&= a\mathcal{L}[f(t)] + b\mathcal{L}[g(t)]
\end{aligned}
$$

## Page 19

Using these results, we can easily find $L(\sin t)$.

This is done by converting the sine function into two exponential functions by **_Euler's Formula._**

$$
e^{j\theta} = \cos\theta + j\sin\theta \qquad \text{--- } (i)
$$

(labels under the equation: "polar" under $e^{j\theta}$, "cartesian" under $\cos\theta + j\sin\theta$)

thus

$$
e^{-j\theta} = \cos\theta - j\sin\theta \qquad \text{--- } (ii)
$$

(i) - (ii) and rearranging, yields

$$
\sin\theta = \frac{e^{j\theta} - e^{-j\theta}}{2j}
$$

## Page 20

Then

$$
\begin{aligned}
L(\sin t) &= L\left(\frac{e^{jt} - e^{-jt}}{2j}\right) \\
&= \frac{1}{2j}L(e^{jt}) - \frac{1}{2j}L(e^{-jt}) \\
&= \frac{1}{2j}\frac{1}{s-j} - \frac{1}{2j}\frac{1}{s+j} \\
&= \frac{1}{2j}\frac{2j}{s^2+1} = \frac{1}{s^2+1}
\end{aligned}
$$

(Annotation "linearity property" with arrows pointing between the first and second lines. Handwritten in red beside the third line: $= \dfrac{1}{2j}\left(\dfrac{1}{s-j} - \dfrac{1}{s+j}\right)$)

_Hence_

$$
L(\sin t) = \frac{1}{s^2+1}
$$

## Page 21

In general, we have

$$
L(\sin w_0 t) = \frac{w_0}{s^2 + w_0^2}
$$

---

**Q** : Using Euler's formula, show that

$$
L\{\cos\theta\} = \frac{e^{j\theta} + e^{-j\theta}}{2}
$$

<!-- sic: printed with L{...} on the left side; the identity intended is cos(theta) = (e^{j theta} + e^{-j theta})/2 -->

**Q** : Then what is $L(\cos\theta)$ ?

## Page 22

To find the Laplace Transform of the unit ramp function $f(t) = t\,u(t)$

$$
L\{t\,u(t)\} = \int_0^\infty t\,u(t)\,e^{-st}dt = \int_0^\infty t\,e^{-st}dt
$$

> **Figure:** Plot of $t\,u(t)$ against axis $t$: a red line that is zero for negative t and rises linearly from the origin with slope 1 (continuing dashed beyond the plot); dashed guide lines run from the point on the line at $t = 1$ to the label "1" on the vertical axis and to the label "1" on the horizontal axis.

When the integrand is made up of a product of two or more functions in $t$ , try **_integration by parts_** to solve the integration.

## Page 23

_Caution_ : when using the integration by parts formula, the $u$ term here is not the unit step function. (A red arrow points to the $u$ in the equation below.)

$$
\mathcal{L}[t] = \int_0^\infty te^{-st}dt = \int_0^\infty u\frac{dv}{dt}dt
$$

where we have chosen $u = t$ and $dv = e^{-st}dt$

so

$$
\frac{du}{dt} = 1 \qquad \text{and}
$$

$$
v = \int e^{-st}dt = \frac{e^{-st}}{-s}
$$

## Page 24

$$
\begin{aligned}
\mathcal{L}[t] &= \left[uv - \int v\frac{du}{dt}dt\right]_0^\infty \\
&= \left[\frac{te^{-st}}{-s}\right]_0^\infty - \int_0^\infty \left(\frac{e^{-st}}{-s}\right)1dt \\
&= 0 + \frac{1}{s}\left[\frac{e^{-st}}{-s}\right]_0^\infty = \frac{1}{s^2}
\end{aligned}
$$

---

Choice of $u$ and $dv$ is important. See what happens when you try this instead : $u = e^{-st}$ and $dv = t\,dt$ .

[You will find that the integration problem gets more complicated.]

## Page 25

What is $\mathcal{L}[t^2]$ :

$$
\mathcal{L}[t^2] = \int_0^\infty t^2 e^{-st}dt
$$

Let $u = t^2$ and $dv = e^{-st}dt$

$$
\begin{aligned}
&= \int_0^\infty t^2 d\left(\frac{e^{-st}}{s}\right) \\
&= \frac{t^2 e^{-st}}{-s}\Big|_0^\infty + \frac{1}{s}\int_0^\infty 2te^{-st}dt = \frac{2}{s}\int_0^\infty te^{-st}dt \\
&= \frac{2}{s}\frac{1}{s^2} = \frac{2!}{s^3}
\end{aligned}
$$

<!-- sic: the second line is printed as d(e^{-st}/s) without a minus sign in the denominator -->

(The integral $\int_0^\infty te^{-st}dt$ is underlined, with an arrow and the note "solved in previous example".)

## Page 26

In the same way, we can find the Laplace Transform of various functions

### Laplace Transform Table

| | $f(t)$ | $F(s) = \int_0^\infty f(t)e^{-st}dt$ |
|---|---|---|
| 1. Unit impulse | $\delta(t)$ | $1$ |
| 2. Unit step | $u(t)$ | $\dfrac{1}{s}$ |
| 3. Unit ramp | $r(t) = tu(t)$ | $\dfrac{1}{s^2}$ |
| 4. Unit parabola | $p(t) = \dfrac{1}{2}t^2u(t)$ | $\dfrac{1}{s^3}$ |
| 5. Exponential | $e^{-at}$ | $\dfrac{1}{s+a}$ |
| 6. t-Multiplication exponential | $te^{-at}$ | $\dfrac{1}{(s+a)^2}$ |

## Page 27

| | $f(t)$ | $F(s) = \int_0^\infty f(t)e^{-st}dt$ |
|---|---|---|
| 7. Sine | $\sin\omega t$ | $\dfrac{\omega}{s^2+\omega^2}$ |
| 8. Cosine | $\cos\omega t$ | $\dfrac{s}{s^2+\omega^2}$ |
| 9. Damped Sine | $e^{-at}\sin\omega t$ | $\dfrac{\omega}{(s+a)^2+\omega^2}$ |
| 10. Damped Cosine | $e^{-at}\cos\omega t$ | $\dfrac{s+a}{(s+a)^2+\omega^2}$ |

## Page 28

### The Shift / Exponential Property of Laplace Transform

## Page 29

**Derive from first principle, the Laplace Transform of $f(t) = u(t-a)$ ?**

$$
\begin{aligned}
L\{f(t)\} = L\{u(t-a)\} &= \int_0^\infty f(t)e^{-st}dt \\
&= \int_0^\infty u(t-a)e^{-st}dt = \int_0^a 0\cdot e^{-st}dt + \int_a^\infty 1\cdot e^{-st}dt \\
&= \int_a^\infty e^{-st}dt = \frac{1}{-s}e^{-st}\Big|_a^\infty \\
&= \frac{1}{-s}(0 - e^{-sa}) = \frac{e^{-as}}{s}
\end{aligned}
$$

(Arrows from the terms $0\cdot e^{-st}$ and $1\cdot e^{-st}$ point to the note: "Since $u(t-a)$ is 0 for t < a and 1 for $t \ge a$". An arrow from the third line points to the note: "Recall: $\int e^{kt}dt = (1/k)\,e^{kt}$ where k is a constant.")

## Page 30

We see that

$$
L[u(t)] = 1/s \qquad \text{and} \qquad L[u(t-a)] = 1/s \times e^{-as}
$$

i.e. if the function $u(t)$ is shifted in $t$ by an amount $a$, the result gave rise to an extra term $e^{-as}$ in the laplace domain.

**In fact, this is true for all functions $f(t)$, not just for $u(t)$ !**

We will encounter the Theorem A that :

if $L[f(t)u(t)] = F(s)$

then $L[f(t-a)\,u(t-a)] = F(s)\,e^{-as}$ and vice versa.

## Page 31

For example, if we know that

$$
L[f(t)u(t)] = s/(s^2+9)
$$

Then if we shift $f(t)u(t)$ in time by a pure time delay of **5** units, then the shifted function is

$$
f(t-5)\,u(t-5).
$$

So by the above theorem :

$$
L[f(t-5)\,u(t-5)] = s/(s^2+9)\,e^{-5s}.
$$

(An end-of-example square box follows.)

## Page 32

Find the Laplace transform of $f(t) = e^{-at}u(t)$ .

$f(t)$ for $t \ge 0$ is equivalent to the expression $f(t)\,u(t)$.
We can solve this from first principle as have been done earlier :

$$
\begin{aligned}
L\{f(t)u(t)\} &= L\{e^{-at}u(t)\} = \int_0^\infty e^{-at}e^{-st}dt \\
&= \int_0^\infty e^{-(s+a)t}dt = \frac{-1}{s+a}e^{-(s+a)t}\Big|_0^\infty \\
&= \frac{-1}{s+a}(e^{-(s+a)\infty} - e^{-(s+a)0}) = \frac{-1}{s+a}(0-1) \\
&= \frac{1}{s+a}
\end{aligned}
$$

## Page 33

Or we could solve it by applying previous result and the shift / exponential property.

We observe here that an exponential term in the time domain gave rise to a shift (from $s$ to $s+a$) in the $s$ (Laplace) domain. Therefore

since $L[u(t)] = 1/s$

we have by applying the shift /exp property,

$$
L[e^{-at}u(t)] = 1/s\,\Big|_{s \to s+a} = 1/(s+a)
$$

## Page 34

Again, this is true not just for $u(t)$ but for all functions $f(t)$.

We will encounter Theorem B later that says

If $L[f(t)] = F(s)$, then $L[f(t)e^{-at}] = F(s+a)$

and vice versa.

For example, since the Laplace transform of $t$ is $1/s^2$, the Laplace transform of $te^{-3t}$ is $1/(s+3)^2$,
i.e. $L[te^{-3t}] = 1/(s+3)^2$

## Page 35

**Example** Suppose $L\{f(t)\} = \dfrac{s}{s^2+4}$

(Note with an arrow: We know that this is the LT of _cos 2t_)

Then,

$$
\begin{aligned}
L\{f(t)\,e^{-5t}\} &= \frac{s}{s^2+4}\Big|_{s \to s+5} \\
&= \frac{s+5}{(s+5)^2+4}
\end{aligned}
$$

## Page 36

From Theorems A and B seen previously, we come up with a very general property which we will refer to as the

_shift / exponential property_ :

**_" A pure shift in one domain ( t or s) gives rise to the multiplication of an exponential term ( s or t ) in the other domain and vice versa "_**

**This is just a way to remember the general property; it is not rigorously stated.**

## Page 37

**_The shift/exponential property of Laplace Transform is important for simplification of the problem._**

Example : Find the Laplace Transform of $e^{-(t-2)}\cos(t-2)u(t-2)$

Note that there is a time shift. So first find the simpler transform without the shift first.

$$
L[e^{-t}\cos(t)u(t)]
$$

then

$$
L\{e^{-(t-2)}\cos(t-2)u(t-2)\} = e^{-2S}\,L\{e^{-t}\cos(t)u(t)\}
$$

<!-- sic: exponent printed with a capital S -->

Next, what is $L[e^{-t}\cos(t)u(t)]$ ?

Note there is an exponential term $e^{-t}$ multiplied to _cos(t) u(t)_.

## Page 38

So, first solve for $L[\cos(t)u(t)]$

$$
\because\quad L[\cos(t)u(t)] = \frac{s}{s^2+1}
$$

Working backwards,

$$
L[e^{-t}\cos(t)u(t)] = L[\cos(t)u(t)]\,\Big|_{s \to s+1} = \frac{s+1}{(s+1)^2+1}
$$

(Note with an arrow: using the shift/exp property)

and finally,

$$
\begin{aligned}
&L\{e^{-(t-2)}\cos(t-2)u(t-2)\} \\
&= e^{-2s}\,L\{e^{-t}\cos(t)u(t)\} \\
&= e^{-2s}\,\frac{s+1}{(s+1)^2+1}
\end{aligned}
$$

(Note with an arrow at the first line: using the shift/exp property)

## Page 39

### Laplace Transform Table

| | $f(t)$ | $F(s) = \int_0^\infty f(t)e^{-st}dt$ |
|---|---|---|
| 1. Unit impulse | $\delta(t)$ | $1$ |
| 2. Unit step | $u(t)$ | $\dfrac{1}{s}$ |
| 3. Unit ramp | $r(t) = tu(t)$ | $\dfrac{1}{s^2}$ |
| 4. Unit parabola | $p(t) = \dfrac{1}{2}t^2u(t)$ | $\dfrac{1}{s^3}$ |
| 5. Exponential | $e^{-at}$ | $\dfrac{1}{s+a}$ |
| 6. t-Multiplication exponential | $te^{-at}$ | $\dfrac{1}{(s+a)^2}$ |

## Page 40

| | $f(t)$ | $F(s) = \int_0^\infty f(t)e^{-st}dt$ |
|---|---|---|
| 7. Sine | $\sin\omega t$ | $\dfrac{\omega}{s^2+\omega^2}$ |
| 8. Cosine | $\cos\omega t$ | $\dfrac{s}{s^2+\omega^2}$ |
| 9. Damped Sine | $e^{-at}\sin\omega t$ | $\dfrac{\omega}{(s+a)^2+\omega^2}$ |
| 10. Damped Cosine | $e^{-at}\cos\omega t$ | $\dfrac{s+a}{(s+a)^2+\omega^2}$ |

(A pink arrow points to row 9, Damped Sine.)

## Page 41

### Inverse Laplace Transform

If

$$
\mathcal{L}\{f(t)\} = F(s) = \int_0^\infty f(t)\,e^{-st}dt
$$

then

$$
\mathcal{L}^{-1}\{F(s)\} = f(t) = \frac{1}{2\pi j}\int_{a-j\infty}^{a+j\infty} F(s)\,e^{st}ds
$$

Given $F(s)$, we may try to find its inverse Laplace Transform of by <!-- sic: "of by" --> complex integration of the above. But this is unnecessary (and tedious). We will instead depend on the Transform Tables of basic structures and properties to find the inverse Laplace Transform.

## Page 42

### Inverse Laplace Transform by Transform Tables

_The basic method is to reduce the given Laplace Transform into a sum of basic terms that can be found in the Laplace Transform Table. Hence you need to know the table well so that with more complex problems you will have a direction to work towards._

**_Partial Fractions_** The most frequently encountered method is by use of Partial Fractions to break a compound Laplace function into simpler terms that can be found in the standard Laplace Transform table.

1. First use **partial fractions** to rewrite the given $F(s)$ as a sum of simple terms for which the inverse Laplace Transform is straightforward.
2. Then take the Inverse **L.T.** as the sum of the Inverse **L.T.** of the simple terms.

## Page 43

Example : Given $F(s) = \dfrac{3}{s^2+3s-10}$

Find $f(t) = L^{-1}[F(s)]$ .

Solution: Use Partial Fractions

$$
\frac{3}{s^2+3s-10} = \frac{A}{s+5} + \frac{B}{s-2} = \frac{(A+B)s + (-2A+5B)}{(s+5)(s-2)}
$$

By equating of coefficients :

$$
\begin{aligned}
s^1 &: \quad A + B = 0 \\
s^0 &: \quad -2A + 5B = 3
\end{aligned}
$$

$$
\therefore \qquad A = -\frac{3}{7} \quad \text{and} \quad B = \frac{3}{7}
$$

## Page 44

Therefore,

$$
\begin{aligned}
L^{-1}\left\{\frac{3}{s^2+3s-10}\right\} &= L^{-1}\left\{\frac{-3/7}{s+5} + \frac{3/7}{s-2}\right\} \\
&= -\frac{3}{7}L^{-1}\left\{\frac{1}{s+5}\right\} + \frac{3}{7}L^{-1}\left\{\frac{1}{s-2}\right\} \\
&= -\frac{3}{7}e^{-5t}u(t) + \frac{3}{7}e^{2t}u(t)
\end{aligned}
$$

## Page 45

Example : Given $F(s) = \dfrac{s+1}{s^2(s^2+9)}$

Find $f(t) = L^{-1}[F(s)]$ .

Solution: Use Partial Fractions

$$
\frac{s+1}{s^2(s^2+9)} = \frac{A}{s} + \frac{B}{s^2} + \frac{Cs+D}{s^2+9} = \frac{As(s^2+9) + B(s^2+9) + Cs^3 + Ds^2}{s^2(s^2+9)}
$$

By equating of coefficients :

$$
\begin{aligned}
&s^3 : \quad A + C = 0 \\
&s^2 : \quad B + D = 0 \\
&s^1 : \quad 9A = 1, \qquad s^0 : \quad 9B = 1
\end{aligned}
$$

## Page 46

So, $A = \dfrac{1}{9}$ , $B = \dfrac{1}{9}$ , $C = -\dfrac{1}{9}$ and $D = -\dfrac{1}{9}$

Therefore,

$$
\begin{aligned}
L^{-1}\left\{\frac{s+1}{s^2(s^2+9)}\right\} &= L^{-1}\left\{\frac{1}{9}\frac{1}{s} + \frac{1}{9}\frac{1}{s^2} - \frac{1}{9}\frac{s+1}{s^2+9}\right\} \\
&= \frac{1}{9}L^{-1}\left\{\frac{1}{s}\right\} + \frac{1}{9}L^{-1}\left\{\frac{1}{s^2}\right\} - \frac{1}{9}L^{-1}\left\{\frac{s}{s^2+3^2}\right\} - \frac{1}{27}L^{-1}\left\{\frac{3}{s^2+3^2}\right\} \\
&= \frac{1}{9}u(t) + \frac{1}{9}tu(t) - \frac{1}{9}\cos 3tu(t) - \frac{1}{27}\sin 3tu(t)
\end{aligned}
$$

## Page 47

### (B) Completing the square

$$
\frac{1}{s^2+as+b} = \frac{1}{(s+\frac{a}{2})^2 + [b - (\frac{a}{2})^2]}
$$

Proof:

$$
\begin{aligned}
\frac{1}{s^2+as+b} &= \frac{1}{(s+\frac{a}{2})^2 + [b - (\frac{a}{2})^2]} \\
&= \frac{1}{s^2 + as + \frac{a^2}{4} + b - \frac{a^2}{4}} = \frac{1}{s^2+as+b}
\end{aligned}
$$

$\nabla\nabla\nabla$

See next 2 examples.

## Page 48

Example : Given $F(s) = \dfrac{1}{s^2-2s+5}$

Find $f(t) = L^{-1}[F(s)]$ .

Solution: Use completing the square

$$
\frac{1}{s^2-2s+5} = \frac{1}{(s-1)^2+4} = \frac{1}{(s-1)^2+2^2}
$$

Therefore,

$$
L^{-1}\left\{\frac{1}{s^2-2s+5}\right\} = L^{-1}\left\{\frac{1}{(s-1)^2+2^2}\right\} = \frac{1}{2}e^t\sin 2tu(t)
$$

## Page 49

Example : Given $F(s) = \dfrac{2s-1}{s^2+6s+10}$

Find $f(t) = L^{-1}[F(s)]$ .

Solution: Use completing the square

$$
\begin{aligned}
\frac{2s-1}{s^2+6s+10} &= \frac{2s-1}{(s+3)^2+1} = \frac{2(s+3)-7}{(s+3)^2+1} \\
&= \frac{2(s+3)}{(s+3)^2+1} - \frac{7}{(s+3)^2+1}
\end{aligned}
$$

Therefore,

$$
\begin{aligned}
L^{-1}\left\{\frac{2s-1}{s^2+6s+10}\right\} &= L^{-1}\left\{\frac{2(s+3)}{(s+3)^2+1^2} - \frac{7}{(s+3)^2+1^2}\right\} \\
&= 2L^{-1}\left\{\frac{s+3}{(s+3)^2+1^2}\right\} - 7L^{-1}\left\{\frac{1}{(s+3)^2+1^2}\right\} = 2e^{-3t}\cos tu(t) - 7e^{-3t}\sin tu(t)
\end{aligned}
$$

## Page 50

We will be using the following important **properties** also :

| | $f(t)$ | $F(s) = \int_0^\infty f(t)e^{-st}dt$ |
|---|---|---|
| 11. Linearity | $c_1f_1(t) + c_2f_2(t)$ | $c_1F_1(s) + c_2F_2(s)$ |
| 12. Differentiation | $\dfrac{d}{dt}f(t)$ | $sF(s) - f(0-)$ |
| 13. n-Fold differentiation | $\dfrac{d^n}{dt^n}f(t)$ | $s^nF(s) - s^{n-1}f(0-) - s^{n-2}f'(0-) - \cdots - sf^{(n-2)}(0-) - f^{(n-1)}(0-)$ |
| 14. Integration | $\int_{0-}^t f(\tau)d\tau$ | $\dfrac{F(s)}{s}$ |
| 15. t-Multiplication | $tf(t)$ | $\dfrac{-d}{ds}F(s)$ |

## Page 51

| | $f(t)$ | $F(s)$ |
|---|---|---|
| 16. n-Fold t-Multiplication | $t^nf(t)$ | $(-1)^n\dfrac{d^n}{ds^n}F(s)$ |
| 17. Time shift | $f(t-t_0)u(t-t_0)$ ; $t_0 > 0$ | $e^{-st_0}F(s)$ |
| 18. Frequency shift | $e^{-s_0t}f(t)$ | $F(s+s_0)$ |
| 19. Time-frequency scaling | $f(ct)$ ; $c > 0$ | $\dfrac{1}{c}F\left(\dfrac{s}{c}\right)$ |
| 20. Periodic Function | $f(t) = f_1(t)u(t) + f_1(t-T)u(t-T) + f_1(t-2T)u(t-2T) + \cdots$ | $\dfrac{1}{1-e^{-sT}}F_1(s)$ |

Note : In the above table, all functions f(t) should be zero for all t < 0. That is, it should be f(t)u(t). So all the functions f(t) listed above should really be multiplied by u(t).

## Page 52

<!-- printed page 51(a) -->

### Laplace Transform Table

| | $f(t)$ | $F(s)$ |
|---|---|---|
| 1. Unit impulse | $\delta(t)$ | $1$ |
| 2. Unit step | $u(t)$ | $\dfrac{1}{s}$ |
| 3. Unit ramp | $r(t) = tu(t)$ | $\dfrac{1}{s^2}$ |
| 4. Unit parabola | $p(t) = \dfrac{1}{2}t^2u(t)$ | $\dfrac{1}{s^3}$ |
| 5. Exponential | $e^{-at}$ | $\dfrac{1}{s+a}$ |
| 6. t-Multiplication exponential | $te^{-at}$ | $\dfrac{1}{(s+a)^2}$ |
| 7. Sine | $\sin\omega t$ | $\dfrac{\omega}{s^2+\omega^2}$ |
| 8. Cosine | $\cos\omega t$ | $\dfrac{s}{s^2+\omega^2}$ |
| 9. Damped Sine | $e^{-at}\sin\omega t$ | $\dfrac{\omega}{(s+a)^2+\omega^2}$ |
| 10. Damped Cosine | $e^{-at}\cos\omega t$ | $\dfrac{s+a}{(s+a)^2+\omega^2}$ |
| 11. Linearity | $c_1f_1(t) + c_2f_2(t)$ | $c_1F_1(s) + c_2F_2(s)$ |
| 12. Differentiation | $\dfrac{d}{dt}f(t)$ | $sF(s) - f(0)$ |
| 13. n-Fold differentiation | $\dfrac{d^n}{dt^n}f(t)$ | $s^nF(s) - s^{n-1}f(0) - s^{n-2}f'(0) - \cdots - sf^{(n-2)}(0) - f^{(n-1)}(0)$ |
| 14. Integration | $\int_{0-}^t f(\tau)d\tau$ | $\dfrac{F(s)}{s}$ |
| 15. t-Multiplication | $tf(t)$ | $\dfrac{-d}{ds}F(s)$ |

Note: Laplace Transform Table continues on page 2

## Page 53

<!-- printed page 51(b) -->

| | $f(t)$ | $F(s)$ |
|---|---|---|
| 16. n-Fold t-Multiplication | $t^nf(t)$ | $(-1)^n\dfrac{d^n}{ds^n}F(s)$ |
| 17. Time shift | $f(t-t_0)u(t-t_0)$ ; $t_0 > 0$ | $e^{-st_0}F(s)$ |
| 18. Frequency shift | $e^{-s_0t}f(t)$ | $F(s+s_0)$ |
| 19. Time-frequency scaling | $f(ct)$ ; $c > 0$ | $\dfrac{1}{c}F\left(\dfrac{s}{c}\right)$ |
| 20. Periodic Function | $f(t) = f_1(t)u(t) + f_1(t-T)u(t-T) + f_1(t-2T)u(t-2T) + \cdots$ | $\dfrac{1}{1-e^{-sT}}F_1(s)$ |

## Page 54

### 2. Properties of Laplace Transforms

We have seen two properties already :

- i) linearity of the L.T..
- ii) shift / exponential property

We will now examine more properties.

## Page 55

### 2 (a) Differentiation of $f(t)$

**Theorem 0.2.**

$$
\mathcal{L}\left[\frac{df}{dt}\right] = \mathcal{L}[f'(t)] = s\mathcal{L}[f(t)] - f(0)
$$

_Proof._ Consider the case where $f'(t)$ is piecewise continuous for all $t \ge 0$. Then

The proof turns out to be very simple if we apply **_integration by parts_** to the transform.

$$
\mathcal{L}[f'(t)] = \int_0^\infty e^{-st}f'(t)dt = \int_0^\infty u\frac{dv}{dt}dt
$$

by letting $u = e^{-st}$ and $dv = f'(t)\,dt$ in the above

## Page 56

$$
\begin{aligned}
&= uv\Big|_0^\infty - \int_0^\infty v\frac{du}{dt}dt \\
&= e^{-st}f(t)\Big|_0^\infty - \int_0^\infty f(t)(-s)e^{-st}dt \\
&= -f(0) + s\int_0^\infty e^{-st}f(t)dt
\end{aligned}
$$

(Side notes with arrows: to the second line, "dv = f'(t) dt = (df/dt) dt = df. Integrating both sides, $\therefore \int dv = \int df$, v = f(t)"; to the underlined term $(-s)e^{-st}dt$, "Since u = $e^{-st}$, du = $-s\,e^{-st}$ dt"; to the underlined integral in the third line, "Definition of Laplace Transform of f(t)". A downward arrow links the first term of the second line to $-f(0)$ in the third line. The limits $\infty$ and 0 of the evaluation bar in the first line are handwritten.)

Hence

$$
\mathcal{L}[f'(t)] = s\mathcal{L}[f(t)] - f(0)
$$

Note : Suppose the Laplace Transform of $f(t)$ is $F(s)$. Then the L.T. of the differentiation of f(t) is equal to multiplication of $F(s)$ by the operator _s plus_ an initial condition term.

## Page 57

Similarly,

$$
\begin{aligned}
\mathcal{L}[f''(t)] &= \mathcal{L}\left[\frac{d^2f(t)}{dt^2}\right] \\
&= s\mathcal{L}[f'(t)] - f'(0) \\
&= s[s\mathcal{L}[f(t)] - f(0)] - f'(0) \\
&= s^2\mathcal{L}[f(t)] - sf(0) - f'(0)
\end{aligned}
$$

Extending this,

$$
\mathcal{L}[f'''(t)] = s^3F(s) - s^2f(0) - s^1f'(0) - f''(0)
$$

By induction, it can be shown that

$$
\begin{aligned}
\mathcal{L}[f^n(t)] = {} & s^nF(s) - s^{n-1}f(0) - s^{n-2}f^1(0) - \ldots \\
& -sf^{n-2}(0) - f^{n-1}(0)
\end{aligned}
$$

\* Notice that we do not see any differentiation terms in the $s$-domain. This is important because Laplace Transform gives us a way to solve differential equations algebraically in the s-domain without having to resort to integrations/differentiations.

## Page 58

Example : We know that $L\{\sin t\} = \dfrac{1}{s^2+1}$

Use this result to find $L(\cos t)$.

Solution By the differentiation property

$$
L\left\{\frac{d}{dt}\sin t\right\} = s\frac{1}{s^2+1} - \sin(0) = \frac{s}{s^2+1}
$$

$$
L\left\{\frac{d}{dt}\mathbf{sin}\ t\right\} = L\{\mathbf{cos}\ t\} = \frac{s}{s^2+1}
$$

(which was what have been found before by other methods).

## Page 59

### 2(b) Integration of a function $f(t)$

**Theorem 0.3.** _Suppose $f(t)$ is_ **piecewise continuous**

_Then_

$$
\mathcal{L}\left\{\int_0^t f(\tau)d\tau\right\} = \frac{1}{s}\mathcal{L}[f(t)] \quad (s > 0, s > \gamma)
$$

_or_

$$
\mathcal{L}^{-1}\left\{\frac{1}{s}F(s)\right\} = \int_0^t f(\tau)d\tau
$$

---

_Remark 0.2._ Suppose $G(s) = \dfrac{1}{s}F(s)$

First find $f(t) = \mathcal{L}^{-1}[F(s)]$ Then $g(t) = \int_0^t f(\tau)d\tau$

## Page 60

To prove this integration property, use the result of the differentiation property.

(Handwritten:)

Let $\mathcal{L}\{f(t)\} = F(s)$

let $g'(t) = f(\tau) \to g(t) = \int_0^t f(\tau)\,d\tau$ <!-- uncertain: page 60, handwritten argument of f in g'(t) = f(.) looks like tau -->

then

$$
\begin{aligned}
\mathcal{L}\{f(t)\} &= \mathcal{L}\{g'(t)\} \\
&= s\mathcal{L}\{g(t)\} - g(0)
\end{aligned}
$$

(in red) now $g(0) = \int_0^0 f(\tau)\,d\tau = 0$

## Page 61

(Handwritten, continuing from the previous page:)

$$
\begin{aligned}
&= s\mathcal{L}\{g(t)\} \\
&= s\mathcal{L}\left\{\int_0^t f(\tau)\,d\tau\right\}
\end{aligned}
$$

$$
\therefore\ \mathcal{L}\left\{\int_0^t f(\tau)\,d\tau\right\} = \frac{1}{s}\mathcal{L}(f(t))
$$

\# (end-of-proof mark)

## Page 62

**So if you see the term 1/s in G(s), we could simplify the problem by using the integral property.**

**Example** Find the inverse transform of $G(s) = \dfrac{1}{s(s^2+w^2)}$ **using the integral property.**

Solution:

$$
\begin{aligned}
\mathcal{L}^{-1}\left\{\frac{1}{s^2+w^2}\right\} &= \mathcal{L}^{-1}\left\{\frac{1}{w}\frac{w}{s^2+w^2}\right\} \\
&= \frac{1}{w}\sin(wt)
\end{aligned}
$$

Therefore

$$
\begin{aligned}
\mathcal{L}^{-1}\left\{\frac{1}{s}\frac{1}{s^2+w^2}\right\} &= \int_0^t \frac{1}{w}\sin(w\tau)d\tau \\
&= \frac{1}{w}\left[-\frac{\cos(w\tau)}{w}\right]_0^t \\
&= \frac{1}{w^2}(1 - \cos(wt))
\end{aligned}
$$

_Conform this result by solving using partial fractions instead._ (with an arrow pointing to the result) <!-- sic: "Conform" -->

## Page 63

### 4. Differentiations and Integrations of $F(s)$

We have previously studied differentiation and integration on $f(t)$, now we do the same for F(s).

**Theorem 0.7.** _Suppose_

$$
\mathcal{L}[f(t)] = F(s)
$$

_Then_

$$
\mathcal{L}[tf(t)] = -F'(s)
$$

(Note with an arrow: $F'(s) = dF(s)/ds$)

_or_

$$
\mathcal{L}^{-1}\left[F'(s)\right] = -tf(t)
$$

_Furthermore,_

$$
\mathcal{L}\left[\frac{f(t)}{t}\right] = \int_s^\infty F(u)du
$$

_or_

$$
\mathcal{L}^{-1}\left[\int_s^\infty F(u)du\right] = \frac{f(t)}{t}
$$

## Page 64

_Remark 0.7._

1. Differentiation of the transform of a function corresponds to the multiplication of the function by $-\mathbf{t}$.
2. Integration of the transform of a function corresponds to the division of the function by $\mathbf{t}$. For this case, the limit of
   $$
   \lim_{t \to 0^+} \frac{f(t)}{t}
   $$
   must exists. (the final "s" of "exists" is struck through by hand)
3. It can be shown that
   $$
   \mathcal{L}[t^nf(t)] = \frac{(-1)^n d^n}{ds^n}(F(s))
   $$

## Page 65

Example Find the Laplace Transform of $t\sin 2t$.

Let $\mathcal{L}(\sin 2t) = F(s)$

First note that $\mathcal{L}[\sin(2t)] = \dfrac{2}{s^2+4} = F(s)$

$$
\begin{aligned}
L[t\sin(2t)] &= -\frac{d}{ds}F(s) = -\frac{d}{ds}\left[\frac{2}{s^2+4}\right] \\
&= \frac{4s}{[s^2+4]^2}
\end{aligned}
$$

---

**Q** : We know that $L(t) = 1/s^2$

Consequently find $L(t^2)$ using the differentiation property.

## Page 66

### Shifting on the s-axis

**Theorem 2.3.** _Suppose_ $\mathcal{L}[f(t)] = F(s)$

_Then_ $\mathcal{L}[e^{-at}f(t)] = F(s+a)$

(Note: We have encountered this property before. But now let us prove it.)

_Proof._

$$
\begin{aligned}
F(s+a) &= \int_0^\infty e^{-(s+a)t}f(t)dt \\
&= \int_0^\infty e^{-st}[e^{-at}f(t)]dt \\
&= \mathcal{L}[e^{-at}f(t)]
\end{aligned}
$$

(Note with arrows to the first and last lines: using the definition of Laplace Transform)

## Page 67

**Example 12:**

Given

$$
\mathcal{L}[\sin(wt)] = \frac{w}{s^2+w^2}
$$

Then

$$
\mathcal{L}[e^{-at}\sin(wt)] = \frac{w}{(s+a)^2+w^2}
$$

(Side label: **_shift/exponential property_**)

**Example 13:**

Given

$$
\mathcal{L}[\cos(wt)] = \frac{s}{s^2+w^2}
$$

Then

$$
\mathcal{L}[e^{-at}\cos(wt)] = \frac{(s+a)}{(s+a)^2+w^2}
$$

(Note with arrows: not forgetting to change EVERY s to (s + a))

## Page 68

{It works the other way also}

Example Find the inverse Laplace Transform of $\dfrac{1}{(s+3)^2}$

Solution : Notice that all the terms in s occur as (s + 3). We can consider

$\dfrac{1}{(s+3)^2}$ as a shift from $\dfrac{1}{s^2}$

Thus solve first for $L^{-1}\{\dfrac{1}{s^2}\} = t\,u(t)$

Then $L^{-1}\{\dfrac{1}{(s+3)^2}\} = e^{-3t}t\,u(t)$ (side label: **_shift/exponential property_**)

(An end-of-example square box follows.)

## Page 69

Example Find the inverse Laplace Transform of $\dfrac{s}{(s+3)^2}$

Solution : In this example, not all s are in the form of (s + 3).

The transform is not a shifted function of another. But if we do this :

$$
\frac{s}{(s+3)^2} = \frac{s+3-3}{(s+3)^2} = \frac{s+3}{(s+3)^2} - \frac{3}{(s+3)^2} = \frac{1}{(s+3)} - \frac{3}{(s+3)^2}
$$

Now, it is possible to apply the shift/exponential property to both terms

$$
L^{-1}\frac{s}{(s+3)^2} = L^{-1}\frac{1}{(s+3)} - L^{-1}\frac{3}{(s+3)^2}
$$

(Arrow from the left side: How many ways can you solve this ? Try them all. Arrow from the last term: See previous example)

## Page 70

### 2(d) Shifting on the $t$-axis

**Theorem 0.5.** _Suppose_

$$
\mathcal{L}[f(t)] = F(s)
$$

_Then_

$$
\mathcal{L}[f(t-a)u(t-a)] = e^{-as}F(s)
$$

_or_

$$
\mathcal{L}^{-1}[e^{-as}F(s)] = f(t-a)u(t-a)
$$

_The proof is not too difficult. Have a go at it. Start with the laplace transform formula._

_Remark 0.5._ $f(t-a)u(t-a)$ describes the result of translating $f(t)$ to the right by an amount $a$ and setting the function to zero for all $t < a$.

## Page 71

### Example of a shifted function

> **Figure:** Three plots. Top left: a parabola-like black curve labelled "f(t)" with its minimum at the origin, and a red dashed copy shifted right to have its minimum at t = 1, labelled by an arrow "f(t - 1)"; axis "t" with tick "1". Top right: a step labelled "u(t-1)" of height "1" starting at t = "1"; axis "t". Bottom (preceded by "="): a curve labelled "f(t-1)u(t-1)" that is zero (red line) up to t = "1" and then rises like the right half of the parabola; axis "t".

Note : $f(t-1)$ is a perfectly shifted replica of $f(t)$.

Also : $f(t-1)$ is not the same as $f(t-1)\,u(t-1)$ !!!

$f(t-1)\,u(t-1)$ is the shifted version of $f(t)\,u(t)$ !!!

## Page 72

(Handwritten:)

EXAMPLE $\mathcal{L}(t\,u(t-1)) = \ ?$

ANS Not all $t$ are in the form $(t-1)$

$$
\begin{aligned}
&\to [\mathcal{L}((t-1)+1]\,u(t-1)) \\
&= \mathcal{L}[(t-1)u(t-1)] + \mathcal{L}(u(t-1)) \qquad \text{[linearity]} \\
&= e^{-s}\mathcal{L}(t\,u(t)) + e^{-s}\mathcal{L}(u(t)) \qquad \text{[shift]} \\
&= e^{-s}\frac{1}{s^2} + e^{-s}\frac{1}{s}
\end{aligned}
$$

<!-- sic: handwritten brackets in the first line are placed as transcribed; "t-1" and "+1" in red, as are "t u(t)" and "u(t)" in the third line -->

## Page 73

### CONVOLUTION

Consider a linear single input-single output system.

Suppose that we can represent the system by a time function h(t) or by its Transfer Function H(s) in the Laplace Domain

> **Figure:** Two block diagrams under the heading "Linear System". Top: x(t) -> block "h(t) Impulse Response" -> y(t). Bottom: X(s) -> block "H(s) Transfer Function" -> Y(s).

One may intuitively write y(t) = h(t)x(t)

But this is incorrect !!!

## Page 74

Instead, the input-output relationship of a linear system in the time domain is given by

$$
y(t) = h(t) * x(t)
$$

where " $*$ " is a strange operation called **Convolution**.

Furthermore, the input-output relationship of the same linear system in the Laplace domain is given by

$$
Y(s) = H(s)\,X(s)
$$

where H(s) is the Laplace Transform of $h(t)$, X(s) is the Laplace Transform of $x(t)$, and Y(s) is the Laplace Transform of $y(t)$.

## Page 75

The convolution of f(t) with h(t) is denoted as

$$
y(t) = f(t) * h(t)
$$

and the convolution operation is defined as

$$
y(t) = \int_{-\infty}^t f(\tau)h(t-\tau)d\tau
$$

Since Convolution is a symmetric operator,

$$
y(t) = f(t) * h(t) = h(t) * f(t) \qquad \text{[commutative]}
$$

$$
\begin{aligned}
\therefore\ y(t) &= \int_{-\infty}^t f(\tau)h(t-\tau)d\tau \\
&= \int_{-\infty}^t h(t-\tau)f(\tau)d\tau
\end{aligned}
$$

## Page 76

The general form of the convolution is given by

$$
y(t) = \int_{-\infty}^\infty f(\tau)h(t-\tau)d\tau
$$

where the interval of integration is from $-\infty$ to $+\infty$.

Convolution is used in other situations, not just in Lapace Transforms problems. <!-- sic: "Lapace" -->

## Page 77

Example Convolve $x(t) = e^{-t}u(t)$ with $h(t) = e^{-2t}u(t)$

Solution :

$$
\begin{aligned}
h(t) * x(t) &= \int_{-\infty}^\infty h(\tau)x(t-\tau)d\tau \\
&= \int_{-\infty}^\infty e^{-2\tau}u(\tau)e^{-(t-\tau)}u(t-\tau)d\tau \\
&= \int_0^\infty e^{-2\tau}1e^{-(t-\tau)}u(t-\tau)d\tau \\
&= e^{-t}\int_0^t e^{-2\tau}e^{\tau}1d\tau = e^{-t}\int_0^t e^{-\tau}d\tau \\
&= e^{-t}(-e^{-\tau}\Big|_0^t) = e^{-t}(-e^{-t} + e^{-0})
\end{aligned}
$$

(Note with an arrow to $u(t-\tau)$ in the second line: when $t \ge \tau$ , $u(t-\tau) = 1$. Terms are colour coded: $h(\tau)$ and its expansion in blue, $x(t-\tau)$ and its expansion in red; the lower limit 0 and the factor 1 in the third line in magenta; $u(t-\tau)$ in the third line, the upper limit $t$ of the first integral and the factor 1 in the fourth line in teal.)

## Page 78

**Theorem 0.9.** _Let_

$$
\mathcal{L}[f(t)] = F(s)\ ,\ \mathcal{L}[g(t)] = G(s)
$$

_Then_

$$
H(s) = F(s)G(s)
$$

_is defined by the_ **convolution** _$h(t)$ of $f(t)$ and $g(t)$ where_

$$
h(t) = (f * g)(t) = \int_0^t f(\tau)g(t-\tau)d\tau
$$

$*$ means convolution.

(Note with an arrow to the lower limit 0: In general, this limit should be $-\infty$. But for L.T., it can be set to 0.)

**This Convolution Theorem is useful because it gives an alternative to calculating the output of a linear system in the Laplace Domain and so avoiding the convolution operation in the time domain.**

## Page 79

The important point of the **Convolution Theorem** to note is that a convolution in the time domain results in a multiplication operation in the Laplace domain.

$$
f(t) * g(t) \leftrightarrow F(s)G(s)
$$

In fact, the converse is also true :

$$
f(t)g(t) \leftrightarrow F(s) * G(s)
$$

(Note with arrows to both boxes: where F(s) and G(s) are the L.T.s of f(t) and g(t) respectively.)

General Statement : _A convolution in one domain is equivalent to a multiplication in the other domain and vice versa._

## Page 80

### Convolution

_Remark 0.8._ The convolution $f * g$ has the following important properties :-

1. $f * g = g * f$ (commutative law)
2. $f * (g_1 + g_2) = f * g_1 + f * g_2$ (distributive law)
3. $(f * g) * v = f * (g * v)$ (associative law)
4. $f * 0 = 0 * f = 0$

---

Note that $1 * g \ne g$

$$
1 * t = \int_0^t 1.(t-\tau)d\tau = \left[t\tau - \frac{\tau^2}{2}\right]_0^t = \frac{t^2}{2}
$$

## Page 81

### Solving Differential Equations by Laplace Transform

The key knowledge is the differentiation property

_If_ $\mathbf{L}\{f(t)\} = F(s)$

_then_ $\mathbf{L}\{\dfrac{d}{dt}f(t)\} = sF(s) - f(0)$

_and_ $\mathbf{L}\{\dfrac{d^2}{dt^2}f(t)\} = s^2F(s) - sf(0) - \dfrac{d}{dt}f(0)$

_e.t.c._

(Note with arrows to $f(0)$ and $\frac{d}{dt}f(0)$: these are constants in the s-domain)

Remark : A constant in the Laplace domain is not a constant in the time domain !!! and vice versa.

## Page 82

**Example 22:**

Solve the initial value problem :

$$
\frac{d^2y}{dt^2} + 4\frac{dy}{dt} + 3y = 0 \quad ; \quad y(0) = 3 \quad ; \quad y'(0) = 1
$$

(Side note: i.e. find the function y(t) that satisfies the differential equation.)

Solution : Let L{y(t)} = Y(s). Then by the differentiation property :

$$
[s^2Y(s) - sy(0) - y'(0)] + 4[sY(s) - y(0)] + 3Y(s) = 0
$$

Using the initial values given,

$$
[s^2Y(s) - 3s - 1] + 4[sY(s) - 3] + 3Y(s) = 0
$$

_Re_ arranging,

$$
[s^2 + 4s + 3]Y(s) = 3s + 1 + 12
$$

or

$$
Y(s) = \frac{3s+13}{s^2+4s+3}
$$

## Page 83

$$
Y(s) = \frac{3s+13}{s^2+4s+3} = \frac{3s+13}{(s+3)(s+1)}
$$

Using partial fraction expansion

$$
\frac{3s+13}{(s+3)(s+1)} = \frac{A}{s+3} + \frac{B}{s+1} = \frac{A(s+1) + B(s+3)}{(s+3)(s+1)}
$$

By equating of coefficients

$$
\begin{aligned}
s^1 &: \quad 3 = A + B \\
s^0 &: \quad 13 = A + 3B
\end{aligned}
$$

Therefore

$$
A = -2 \qquad B = 5
$$

## Page 84

Hence

$$
Y(s) = \frac{3s+13}{(s+3)(s+1)} = \frac{-2}{s+3} + \frac{5}{s+1}
$$

Taking the Inverse Laplace Transform, the output is

$$
y(t) = (-2e^{-3t} + 5e^{-t})u(t)
$$

Remark: Laplace Transform converts differential equations to Algebraic Equations. It also converts initial value problem to a problem with simple algebraic operations.

## Page 85

### Analysis of System Response

Find $v_c(t)$.

> **Figure:** RC circuit: a voltage source labelled $v_i$ (with "+" marking) in series with a switch that closes at "t=0", a resistor "R" and a capacitor; the capacitor voltage is marked $v_c$ (with "+" marking) by a double-headed arrow between dashed extension lines. Below: plot of the input $V_i(t)$ against axis "t": a rectangular pulse of height "1" from "0" to "T", zero afterwards.

One of the strengths of Laplace Transforms is its application to transient response analysis.

## Page 86

Solution:

$$
v_i(t) = [u(t) - u(t-T)]
$$

First note that

$$
C = \frac{q}{v_c} \to q = Cv_c\ , \quad i = \frac{dq}{dt} = C\frac{dv_c}{dt}
$$

Using Kirchoff's Law, <!-- sic: "Kirchoff" -->


$$
Ri + v_c(t) = v_i(t) = u(t) - u(t-T)
$$

$$
RC\frac{dv_c(t)}{dt} + v_c(t) = v_i(t) = u(t) - u(t-T)
$$

## Page 87

Let

$$
\mathcal{L}[v_c(t)] = V_c(s)
$$

Taking **L.T.**,

$$
RC[sV_c(s) - v_c(0^+)] + V_c(s) = \frac{1}{s}[1 - e^{-Ts}]
$$

(Handwritten in red, with an arrow to the right-hand side: $V_{in}(s)$)

With an initially uncharged capacitor, $v_c(0^+) = 0$,

$$
RC[sV_c(s)] + V_c(s) = \frac{1}{s}[1 - e^{-Ts}]
$$

or

$$
V_c(s) = \frac{1}{s(RCs+1)}[1 - e^{-Ts}]
$$

## Page 88

Using partial fraction expansion

$$
\frac{1}{s(RCs+1)} = \frac{1}{RCs(s+\frac{1}{RC})} = \frac{1}{RC}\left[\frac{A}{s} + \frac{B}{s+\frac{1}{RC}}\right]
$$

By equating of coefficients

$$
\begin{aligned}
s^1 &: \quad 0 = A + B \\
s^0 &: \quad 1 = \frac{A}{RC}
\end{aligned}
$$

Therefore

$$
A = RC \qquad B = -RC
$$

## Page 89

Hence,

$$
\mathcal{L}^{-1}\left[\frac{1}{s(RCs+1)}\right] = \mathcal{L}^{-1}\left[\frac{1}{s} - \frac{1}{s+\frac{1}{RC}}\right] = \left(1 - e^{-\frac{t}{RC}}\right)
$$

It follows that

$$
\begin{aligned}
\mathcal{L}^{-1}[V_c(s)] &= \mathcal{L}^{-1}\left[\frac{1}{s(RCs+1)} - \frac{1}{s(RCs+1)}e^{-Ts}\right] \\
&= [1 - e^{-\frac{t}{RC}}]u(t) - [1 - e^{-\frac{(t-T)}{RC}}]u(t-T)
\end{aligned}
$$

Note the transient response of the charging and discharging of the capacitor computed using Laplace Transforms.

> **Figure:** Plot of $V_c(t)$ against time: the curve rises from 0 in a concave exponential charging curve up to a peak at time "T" (dotted guide lines to the level "1" on the vertical axis and to "T" on the horizontal axis), then decays exponentially towards zero after T.

## Page 90

### Transfer Function of a Linear System

For a linear system, the **Transfer Function H(s)** is defined as the ratio of the output T.F. Y(s) over the input T.F. X(s).

> **Figure:** Block diagram: X(s) -> block "H(s) Transfer Function" -> Y(s).

$$
H(s) = \frac{Y(s)}{X(s)}
$$

or $Y(s) = H(s)\,X(s)$ (arrow from the note: How can this calculation be justified ?)

According to the Convolution Theorem, the inverse L.T. of H(s)X(s) is equal to $h(t) * x(t)$. So, Y(s) = H(s)X(s) is justified only if $y(t) = h(t) * x(t)$ is justified. How do we justify this convolution then ?

## Page 91

Example What is the T.F of this linear system ?

> **Figure:** Circuit: a source $v_{in}(t)$ drives a series resistor "R" followed by a shunt capacitor "C"; the output $v_{out}(t)$ is taken across the capacitor (upward arrow). A loop current $i(t)$ is drawn as a circular arrow. The R and C part is enclosed in a shaded box labelled "linear system".

Solution : we have seen in the previous example that

$$
(RCs + 1)\,V_{out}(s) = V_{in}(s)
$$

$$
\therefore\ \frac{V_{out}(s)}{V_{in}(s)} = \frac{1}{RCs+1} = H(s)
$$

**_Don't forget $\to$ in calculating the transfer function, the initial conditions are all set to zero._**

**Q**: In the above problem, find the T.F. defined by $I(s)/V_{in}(s)$

## Page 92

As described before, the TF of a linear system is defined as the ratio of the Laplace Transformed output to the Laplace Transformed input.

For the same system, we could define different quantities as input and as output. For example, we could have $\mathbf{V_{out}(s)/V_{in}(s)}$ or $\mathbf{I(s)/V_{in}(s)}$ in the previous example.

Hence, for a given linear system, there could be different TFs depending on what we define as input and output.

**Note** : If someone asks you what the TF of a linear system is, you should first ask the person what is the input and the output he is considering.

## Page 93

### The impulse function $\delta(t)$

We have seen how useful the _unit step function u(t)_ has been for Laplace Transforms. Now we look at another important function -

the _impulse function_ $\delta(t)$

## Page 94

### Impulse Function

> **Figure:** Left: a rectangular pulse of height $1/\omega$ (dashed guide to the vertical axis) between "a" and "a+ $\omega$" on axis $\tau$, with a pointer "area = 1". An arrow labelled "$\omega \to 0$" leads to the right plot: a tall magenta arrow (impulse) at "a", labelled $\delta(t)$, also pointed to by "area = 1".

The unit impulse function $\delta(t-a)$ is defined by

$$
\delta(t-a) = \lim_{w \to 0}\frac{1}{w}[u(t-a) - u(t-(a+w))]
$$

area of the pulse = 1

## Page 95

and

$$
\begin{aligned}
\mathcal{L}[\delta(t-a)] &= \lim_{w \to 0}\frac{1}{ws}(e^{-as} - e^{-(a+w)s}) \\
&= \lim_{w \to 0}\frac{1}{ws}(e^{-as} - e^{-as}e^{-ws}) \\
&= \lim_{w \to 0}e^{-as}\frac{1}{ws}[1 - e^{-ws}]
\end{aligned}
$$

Now expand $e^{-ws}$ as a power series: $e^x = 1 + x + \dfrac{1}{2!}x^2 + \dfrac{1}{3!}x^3 + \ldots$

$$
\begin{aligned}
&= \lim_{w \to 0}e^{-as}\frac{1}{ws}\left[1 - \left(1 - ws + \frac{1}{2!}(ws)^2 + \ldots\right)\right] \\
&= e^{-as}
\end{aligned}
$$

$\therefore\ \mathbf{L}\{\delta(t-a)\} = e^{-as}$

when a = 0 =>

$$
\therefore\ \mathbf{L}\{\delta(t)\} = 1
$$

## Page 96

**A linear system can be described in the time domain by h(t) or equivalently in the Laplace domain by H(s).**

Let us examine this linear system again.

> **Figure:** Two block diagrams under the heading "Linear System". Top: x(t) -> block "h(t) Impulse Response" -> y(t). Bottom: X(s) -> block "H(s) Transfer Function" -> Y(s).

Recall this ? $H(s) = \dfrac{Y(s)}{X(s)}$

If we inject an input $x(t) = \delta(t)$

then X(s) = 1 and so Y(s) = H(s) X(s) = H(s).1 = H(s)

Thus Y(s) = H(s) or $y(t) = \mathbf{L}^{-1}\{H(s)\} = h(t)$.

Hence we describe the linear system in time domain by h(t).

h(t) is called the **impulse response** of the linear system since it is the output response y(t) due to an input unit impulse, $\delta(t)$.

## Page 97

Example A linear dynamic system is described by

$$
\frac{dy(t)}{dt} + 3y(t) = x(t)
$$

(i) Find the impulse response h(t) and the Transfer Function of this system

(ii) If x(t) = u(t) - u(t - 2), what is the output response y(t) for t > 2 ? Find this by convolution operation and by use of the Convolution Theorem.

Solution :

> **Figure:** Block diagram titled "Linear System": input "x(t)" / "X(s)" -> block containing "h(t)", "?", "H(s)" -> output "y(t)" / "Y(s)".

(i) It will be easier to first find the T.F. H(s) and then take the inverse of H(s) to get h(t), the impulse response.

## Page 98

Let $\mathbf{L}\{y(t)\} = Y(s)$ and $\mathbf{L}\{x(t)\} = X(s)$. Then the Laplace Transform of the differential equation is

$$
L\left\{\frac{dy(t)}{dt} + 3y(t) = x(t)\right\} \Rightarrow [sY(s) - y(0)] + 3Y(s) = X(s)
$$

\* To find the T.F., all initial conditions must be set to zero. Thus

$$
sY(s) + 3Y(s) = X(s) \qquad \text{or} \qquad (s+3)Y(s) = X(s)
$$

$$
\therefore\ \frac{Y(s)}{X(s)} = \frac{1}{s+3} = H(s) \qquad \text{the required T.F.}
$$

So

$$
h(t) = \mathbf{L}^{-1}\{H(s)\} = \mathbf{L}^{-1}\left\{\frac{1}{s+3}\right\} = e^{-3t}
$$

## Page 99

(ii) to find the output response by Convolution

$$
\begin{aligned}
y(t) &= \int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau \\
&= \int_{-\infty}^\infty [u(\tau) - u(\tau-2)]e^{-3(t-\tau)}u(t-\tau)d\tau \\
&= \int_{-\infty}^t [u(\tau) - u(\tau-2)]e^{-3(t-\tau)}d\tau \\
&= \int_0^t [1 - u(\tau-2)]e^{-3(t-\tau)}d\tau \qquad \text{for } t > 2 \\
&= e^{-3t}\int_0^2 e^{3\tau}d\tau = \frac{1}{3}e^{-3t}[e^6 - 1]
\end{aligned}
$$

(Note with an arrow to $u(t-\tau)$ in the second line: when $t \ge \tau$ , $u(t-\tau) = 1$)

E N D
