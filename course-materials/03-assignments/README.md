# Assignments

Take-home assignment sheets, one folder per assignment (`NN-assignment-N/`), numbered in issue order. Assignment 1 is the Part I assignment of Prof. Xie Lihua (School of EEE); record the part and lecturer of each later assignment when it arrives. Each PDF sits next to a same-name `.md` page-by-page transcription (LaTeX math, figures described in text), verified against the rendered pages; the PDF remains authoritative for figures and layout. A folder may also hold a notes page `assignment-NN-notes.html` with checks, remarks and alternative methods (math rendered with the KaTeX vendored in `../04-study-guides/assets/third-party/`). Official solutions are not part of the archive.

| # | Assignment | File | Notes | Deadline (as printed) | Covers |
| --- | --- | --- | --- | --- | --- |
| 01 | EE7204 Linear Systems-Assignment #1 | [assignment-01.pdf](01-assignment-1/assignment-01.pdf) (4 pages) | [assignment-01-notes.html](01-assignment-1/assignment-01-notes.html) | "Friday, 20 October 2026" (see [key-information.md](../00-index/key-information.md)) | Ch. 1 to 6 |
| 02 | Assignment 2 | not collected yet ([02-assignment-2/](02-assignment-2/README.md)) | | | |

## Content notes

- **Assignment 1 (01)**: five questions, each with parts.
  1. Translational Oscillator with Rotating Actuator: derive the equations of motion, write the state equation with $x = (\theta, \dot{\theta}, x_c, \dot{x}_c)$, find all equilibria and linearize (Ch. 1).
  2. (a) diagonal or Jordan form (as printed) of a $3 \times 3$ matrix and $e^{At}$; (b) output of an LTI system for a given initial state and a unit-step input (Ch. 2, 3).
  3. (a) uniform asymptotic stability of a linear time-varying system with a given Lyapunov function; (b) equilibria, exponential stability, and a domain-of-attraction estimate for a nonlinear system (Ch. 4).
  4. (a) ranges of $a$ and $b$ for controllability and observability; (b) controllability test and Kalman canonical decomposition of a 4-state system (Ch. 5).
  5. (a) internal and BIBO stability of an LTI system (Ch. 4); (b) arbitrary pole assignability and a state-feedback gain for poles at $-2, -1 \pm j1$ (Ch. 6).
- Source misprints are kept and flagged with `<!-- sic: ... -->` in the transcription ("inertial", "Fine", "stale", "the matrices ... respectively" with only one matrix printed, and the deadline "Friday, 20 October 2026", which falls on a Tuesday).
