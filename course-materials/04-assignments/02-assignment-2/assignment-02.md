---
course: 26S1 EE7204 Linear Systems
course_part: "Part II (Prof. Su Rong, School of EEE)"
content_item: "EE7204 Assignment 2 (untitled sheet)"
source_pdf: assignment-02.pdf
source_pages: 1
conversion: manual transcription from rendered page images, verified page by page
---

# EE7204 Assignment 2 (untitled sheet)

> Structured transcription of `assignment-02.pdf` (take-home Assignment 2; received as `EE7204_2526S1_Assignment.pdf`). The sheet prints no title, course part, instructions or deadline; the title here is descriptive, and the part is taken from the item itself (PDF author "Su Rong", questions on Chapters 7 to 9). The PDF remains the authoritative source for the figure and layout. The figure is described in text; equations are typeset in LaTeX. Question and part labels follow the source.

## Page 1

**1.** Given two polynomial matrices

$$
N(s) = \begin{bmatrix} s + 2 & (s + 2)^2 \\ (s + 2)(s + 3) & (s + 4)(s^2 - 4) \end{bmatrix} \text{ and } D(s) = \begin{bmatrix} (s + 2)^2 & s + 2 \\ s + 2 & s^3 + 8 \end{bmatrix}
$$

(1) Determine whether N(s) and D(s) are coprime. <!-- sic: "coprime" without "right" or "left" -->

(2) Calculate a unimodular matrix U(s) that can reduce the matrix $\begin{bmatrix} D(s) \\ N(s) \end{bmatrix}$ to a row Hermite form, and determine the greatest common right divisor of N(s) and D(s).

(3) Let $\hat{N}(s)$ and $\hat{D}(s)$ be coprime matrices derived from (2). Determine whether $\hat{D}(s)$ is column reduced. If not, find a unimodular matrix U(s) to make it column reduced. <!-- sic: the name U(s) is reused from part (2) -->

**2.** Given a matrix transfer function $G(s) = \begin{bmatrix} \frac{2}{s+1} & \frac{2}{s+4} \\ \frac{s+2}{(s+1)^2} & \frac{s+2}{(s+4)(s+1)} \\ \frac{s+2}{(s+1)(s+4)} & \frac{s+2}{(s+4)^2} \end{bmatrix}$ of a MIMO system,

(1) Find one coprime right polynomial fraction description $G(s) = N(s)D(s)^{-1}$.

(2) Determine all poles and transmission zeros of G(s).

(3) Determine whether D(s) is column reduced. If not, make it column reduced.

(4) Determine a minimal realization of G(s) by using integrator coefficient matrices.

**3.** Given a matrix transfer function $G(s) = \begin{bmatrix} \frac{2}{s+1} & \frac{2}{s+4} \\ \frac{s+2}{(s+1)^2} & \frac{s+2}{(s+4)(s+1)} \end{bmatrix}$, determine a minimal realization of G(s) by using integrator coefficient metrices. Design a state feedback law u=r-kx, that assigns all system poles to s=-3 by using the Lyapunov method. <!-- sic: "metrices" for "matrices"; "u=r-kx" with a lowercase k although the system has two inputs, so the gain is a matrix -->

**4.** Given an SISO system shown below, where $A = \begin{bmatrix} -2 & 3 \\ 2 & 4 \end{bmatrix}$, $B = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$ and $c = \begin{bmatrix} 1 & 1 \end{bmatrix}$, design feedback $k = \begin{bmatrix} k & k_a \end{bmatrix}$ to reject a constant disturbance w and asymptotically track a step reference r. <!-- sic: "k = [k k_a]" uses k both for the whole gain and for its state part; the text names the input matrix B while the figure labels the block b -->

> **Figure:** A block diagram (no caption). From the left, $r$ enters a summing junction (sign $+$ on $r$, sign $-$ on the feedback from below); its output $\dot{x}_a$ goes to block $\frac{1}{s}$, whose output $x_a$ goes to block $k_a$, whose output is $v$. $v$ enters a second summing junction (sign $+$), whose other input (sign $+$, from below) is the output of block $\mathbf{k}$; its output $u$ enters a third summing junction (sign $+$) together with $w$ entering from above (sign $+$); its output $\bar{u}$ goes to block $\mathbf{b}$, drawn with a double arrow to a fourth summing junction (sign $+$). That junction's output $\dot{\mathbf{x}}$ goes to an integrator block $\int$ with output $\mathbf{x}$, and $\mathbf{x}$ goes to block $\mathbf{c}$ with output $y$. $\mathbf{x}$ also branches down to block $\mathbf{A}$, whose output returns to the fourth junction (sign $+$), and to block $\mathbf{k}$. $y$ is fed back along the bottom of the diagram to the $-$ input of the first junction. The vector signals ($\mathbf{x}$, $\dot{\mathbf{x}}$, the output of $\mathbf{b}$ and of $\mathbf{A}$) are drawn as double lines.
