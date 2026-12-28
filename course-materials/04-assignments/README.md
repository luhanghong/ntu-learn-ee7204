# Assignments

Take-home assignment sheets, one folder per assignment (`NN-assignment-N/`), numbered in issue order. Assignment 1 is the Part I assignment of Prof. Xie Lihua (School of EEE); Assignment 2 is the Part II assignment of Prof. Su Rong (School of EEE), taken from the sheet itself (PDF author "Su Rong", Chapters 7 to 9), since it prints no part or lecturer. Each PDF sits next to a same-name `.md` page-by-page transcription (LaTeX math, figures described in text), verified against the rendered pages; the PDF remains authoritative for figures and layout. These folders hold the sheets only; worked notes are study-guide pages, `../06-study-guides/assignment-NN-notes.html`. Official solutions are not part of the archive.

| # | Assignment | File | Notes | Deadline (as printed) | Covers |
| --- | --- | --- | --- | --- | --- |
| 01 | EE7204 Linear Systems-Assignment #1 | [assignment-01.pdf](01-assignment-1/assignment-01.pdf) (4 pages) | [Assignment 1 notes](../06-study-guides/assignment-notes/assignment-01-notes.html) | "Friday, 20 October 2026" (see [key-information.md](../00-index/key-information.md)) | Ch. 1 to 6 |
| 02 | Assignment 2 (untitled sheet) | [assignment-02.pdf](02-assignment-2/assignment-02.pdf) (1 page) | [Assignment 2 notes](../06-study-guides/assignment-notes/assignment-02-notes.html) | none printed (see the content notes) | Ch. 7 to 9 |

## Content notes

- **Assignment 1 (01)**: five questions, each with parts.
  1. Translational Oscillator with Rotating Actuator: derive the equations of motion, write the state equation with $x = (\theta, \dot{\theta}, x_c, \dot{x}_c)$, find all equilibria and linearize (Ch. 1).
  2. (a) diagonal or Jordan form (as printed) of a $3 \times 3$ matrix and $e^{At}$; (b) output of an LTI system for a given initial state and a unit-step input (Ch. 2, 3).
  3. (a) uniform asymptotic stability of a linear time-varying system with a given Lyapunov function; (b) equilibria, exponential stability, and a domain-of-attraction estimate for a nonlinear system (Ch. 4).
  4. (a) ranges of $a$ and $b$ for controllability and observability; (b) controllability test and Kalman canonical decomposition of a 4-state system (Ch. 5).
  5. (a) internal and BIBO stability of an LTI system (Ch. 4); (b) arbitrary pole assignability and a state-feedback gain for poles at $-2, -1 \pm j1$ (Ch. 6).
- Source misprints are kept and flagged with `<!-- sic: ... -->` in the transcription ("inertial", "Fine", "stale", "the matrices ... respectively" with only one matrix printed, and the deadline "Friday, 20 October 2026", which falls on a Tuesday).
- **Assignment 2 (02)**: four questions on one page, with no title, instructions or deadline. Received as `EE7204_2526S1_Assignment.pdf`; the PDF was last modified on 27 October 2025 and the file name says "2526S1", so it may be the previous run's sheet issued again: confirm on NTULearn.
  1. Coprimeness of a given $N(s)$, $D(s)$ (every entry has the factor $s + 2$), a unimodular $U(s)$ to the row Hermite form and the GCRD, then column reducedness of the reduced $\hat D(s)$ (Ch. 7).
  2. A $3\times2$ $G(s)$: a coprime right fraction, poles and transmission zeros, column reducedness, and a minimal realization with integrator coefficient matrices (Ch. 7, 8). This $G(s)$ has rank 1 for all $s$, so the transmission-zero definition of Chapter 8 does not apply as printed; see the [notes](../06-study-guides/assignment-notes/assignment-02-notes.html#q2).
  3. The first two rows of the Q2 $G(s)$: a minimal realization and a state feedback $u = r - Kx$ placing all poles at $-3$ by the Lyapunov method (Ch. 8, 9).
  4. Robust tracking of a step reference with rejection of a constant disturbance by integral action, $u = \mathbf{k}x + k_ax_a$, for a 2-state SISO plant; no pole locations are given (Ch. 9).
- Deadline from the lectures only: in Week 8 (recording 2:40:07 to 2:40:14, see [week-08](../02-lecture-recordings/week-08/README.md)) Prof. Su Rong said "assignment two will also be given in Week 11" and can be handed in "by the end of the week 14 before your exam start"; in Week 10 (recording 2:56, see [week-10](../02-lecture-recordings/week-10/README.md)) he said "You need to submit it within two weeks, by the end of the week" (the captions stop there). By the Media Gallery dates, Week 14 is the week of 17 November 2026.
- Assignment 2 misprints flagged in the transcription: "metrices", "u=r-kx" with a matrix gain, "k = [k k_a]" reusing $k$, $B$ in the text but $\mathbf{b}$ in the figure, "coprime" without a side, and $U(s)$ reused in Q1(3).
