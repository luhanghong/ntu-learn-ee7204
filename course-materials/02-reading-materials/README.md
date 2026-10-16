# Reading Materials

Supplementary background notes, numbered in the order the folders appear on NTULearn. All four folders are Part I readings (Prof. Xie Lihua, School of EEE), even where a handout comes from another module or author. Each PDF sits next to a same-name `.md` page-by-page transcription (LaTeX math, figures described in text), verified against the rendered pages; the PDF remains authoritative for figures and layout.

| # | NTULearn folder | Files | Supports |
| --- | --- | --- | --- |
| 01 | Reading materials: Laplace Transform | [ee2006-laplace-transform-teoh-2017.pdf](01-laplace-transform/ee2006-laplace-transform-teoh-2017.pdf) (99 pages; EE2006/IM2006 Engineering Mathematics I, EK Teoh, Jan 2017) | Transfer functions (Ch. 1), `e^{At} = L^{-1}[(sI - A)^{-1}]` (Ch. 3) |
| 02 | Reading materials: State-space approach | [system-modelling-lecture-02-block-diagrams.pdf](02-state-space-approach/system-modelling-lecture-02-block-diagrams.pdf) (30 pages); "Chapter 3 State Variable Techniques" sections [3.1 Introduction](02-state-space-approach/state-variable-techniques-3-1-introduction.pdf) (24), [3.2 Solution of State Equations](02-state-space-approach/state-variable-techniques-3-2-solution-of-state-equations.pdf) (17), [3.3 Controllability and Observability](02-state-space-approach/state-variable-techniques-3-3-controllability-and-observability.pdf) (14), [3.4 State Feedback Design](02-state-space-approach/state-variable-techniques-3-4-state-feedback-design.pdf) (24) | Ch. 1, 3, 5, 6 |
| 03 | Reading materials: modeling | [system-modelling-lecture-03-modelling-of-physical-systems.pdf](03-system-modelling/system-modelling-lecture-03-modelling-of-physical-systems.pdf) (24 pages) | Ch. 1 modelling examples |
| 04 | Reading materials: simple notes on linear algebra | [simple-notes-on-linear-algebra.pdf](04-linear-algebra/simple-notes-on-linear-algebra.pdf) (14 slides) | Ch. 2 |

## Content notes

- **Laplace Transform (01)**: four parts: (1) definition and transform table (impulse, step, ramp, exponential, sinusoids); (2) properties, including shifting and periodic functions; (3) convolution; (4) applications, including partial-fraction inversion and solving differential equations.
- **Block Diagrams (02)**: from the same "System Modelling" lecture series as item 03 (Lecture 2 of that series). Covers linear systems, differential equations, transfer functions, block diagrams, and multi-loop block diagram reduction. Kept in the State-space approach folder to match NTULearn.
- **State Variable Techniques 3.1 to 3.4 (02)**: page numbers 110 onward from an undergraduate control text. 3.1 state-space representation and canonical forms; 3.2 solution of state equations via Laplace transform and `e^{At}`; 3.3 controllability and observability (Kalman rank tests); 3.4 pole placement by state feedback and observers.
- **Modelling of Physical Systems (03)**: series and parallel RLC circuits, translational mechanical systems, and electromechanical systems (motor).
- **Simple notes on linear algebra (04)**: 2x2 and 3x3 determinants and cofactor expansion, adjoint and inverse, eigenvalues and eigenvectors, diagonalisation `A = P D P^{-1}` (and a non-diagonalisable example), linear independence tests.
