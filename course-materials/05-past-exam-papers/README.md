# Past exam papers

Past EE7204 final examination papers, one folder per paper (`ayYYYY-YYYY-semN/`), named by academic year and semester. Each folder holds the scanned paper renamed `exam-ayYYYY-YYYY-semN.pdf` and a same-name `.md` page-by-page transcription (LaTeX math, figures described in text), verified against the rendered pages; the PDF remains authoritative for figures and layout. The scans come from the NTU Library and carry its Singapore Copyright Act notice; they are included with permission, and NTU keeps all rights in them (see [NOTICE.md](../../NOTICE.md)). Each final covers both parts of the course: Part I (Chapters 1 to 6, Prof. Xie Lihua, School of EEE, in the 2026 run) and Part II (Chapters 7 to 10, Prof. Su Rong, School of EEE, in the 2026 run); the papers do not name the lecturers of their own runs. Worked solutions and the topic analysis live in the study guides, not here: one timed page per paper ([2023-2024](../06-study-guides/past-exams/past-exam-ay2023-2024-sem1.html), [2024-2025](../06-study-guides/past-exams/past-exam-ay2024-2025-sem1.html), [2025-2026](../06-study-guides/past-exams/past-exam-ay2025-2026-sem1.html)) and the cross-year [exam focus](../06-study-guides/exam-prep/exam-focus.html) page. Official solutions are not part of the archive.

| Folder | Paper | File | Pages (scan / printed) | Format |
| --- | --- | --- | --- | --- |
| `ay2023-2024-sem1/` | Semester 1 Examination 2023-2024 (November / December 2023) | [exam-ay2023-2024-sem1.pdf](ay2023-2024-sem1/exam-ay2023-2024-sem1.pdf) ([transcription](ay2023-2024-sem1/exam-ay2023-2024-sem1.md)) | 8 / 5 | 5 questions, all compulsory, 20 marks each, 3 hours, closed book, Laplace table appended |
| `ay2024-2025-sem1/` | Semester 1 Examination 2024-2025 (November / December 2024) | [exam-ay2024-2025-sem1.pdf](ay2024-2025-sem1/exam-ay2024-2025-sem1.pdf) ([transcription](ay2024-2025-sem1/exam-ay2024-2025-sem1.md)) | 8 / 5 | same |
| `ay2025-2026-sem1/` | Semester 1 Examination 2025-2026 (November / December 2025) | [exam-ay2025-2026-sem1.pdf](ay2025-2026-sem1/exam-ay2025-2026-sem1.pdf) ([transcription](ay2025-2026-sem1/exam-ay2025-2026-sem1.md)) | 8 / 4 | same |

Each scan holds the question paper, then blank pages, then the examination-hall cover sheet; the transcriptions keep that page order.

## Question map

Chapter numbers follow the 2026 course (see `../01-lecture-notes/`). Marks are per part.

| Paper | Q | Topic | Marks | Chapters |
| --- | --- | --- | --- | --- |
| 2023-2024 | 1 | Diagonal or Jordan form and $e^{At}$ of a $3 \times 3$ matrix; output for a given initial state and a unit-step input | 15 + 5 | 2, 3 |
| 2023-2024 | 2 | Controllability as a function of a parameter $\alpha$; controllable canonical decomposition and stabilizability | 8 + 12 | 5 |
| 2023-2024 | 3 | Internal and BIBO stability of a $3 \times 3$ system; rank of a $3 \times 2$ polynomial matrix and the values of $s$ that reduce it | 10 + 10 | 4, 7 |
| 2023-2024 | 4 | Right fraction with a given $N(s)$; coprimeness and a coprime fraction; column reduction; McMillan degree and minimal dimension | 5 + 6 + 6 + 3 | 7, 8 |
| 2023-2024 | 5 | Unity-feedback compensator for $G(s) = \frac{s-1}{s^2-2}$: five poles at $-1$ with step tracking; robust tracking with step disturbance rejection | 14 + 6 | 10 |
| 2024-2025 | 1 | Output response to $u = e^{-t}$ for a $2 \times 2$ system; Jordan form, $e^{At}$ and Lyapunov / asymptotic stability of a $3 \times 3$ matrix | 8 + 12 | 2, 3, 4 |
| 2024-2025 | 2 | Controllability and observability; Kalman canonical decomposition and detectability; transfer function | 8 + 8 + 4 | 1, 5 |
| 2024-2025 | 3 | Equilibrium and global asymptotic stability of a nonlinear system with a given Lyapunov function; unimodular $U(s)$ with $U(s)P(s)$ diagonal | 10 + 10 | 4, 7 |
| 2024-2025 | 4 | Right fraction with a given $D(s)$ for a $2 \times 3$ $G(s)$; coprime fraction; column reduction | 5 + 10 + 5 | 7 |
| 2024-2025 | 5 | Compensator $B(s)/A(s)$ for $G(s) = \frac{1}{s-1}$: poles at $-1, -1, -2$ with step tracking and disturbance rejection; whether $\deg A(s)$ can be lowered | 12 + 8 | 10 |
| 2025-2026 | 1 | Diagonal or Jordan form and $e^{At}$ of a $3 \times 3$ matrix; zero-state step response | 14 + 6 | 2, 3 |
| 2025-2026 | 2 | Controllable canonical form of a third-order transfer function, controllability and observability; Kalman decomposition, stabilizability and detectability | 10 + 10 | 1, 5 |
| 2025-2026 | 3 | Nonlinear system: equilibrium, linearization, exponential stability, global asymptotic stability with a given Lyapunov function; polynomial Bezout identity $X(s)P(s) + Y(s)Q(s) = I$ | 10 + 10 | 1, 4, 7 |
| 2025-2026 | 4 | Poles and transmission zeros of a $2 \times 3$ $G(s)$; dimension of a minimal realization | 14 + 6 | 7, 8 |
| 2025-2026 | 5 | MIMO servo with gain matrices $K_1$ (inner loop) and $K_2/s$ (outer loop) for a $2 \times 2$ plant: poles at $-2, -2, -3, -3$, step tracking and disturbance rejection | 20 | 9, 10 |

Source misprints are kept and flagged with `<!-- sic: ... -->` in the transcriptions ("transition" for "transfer function", the abbreviation printed both as "CRFPD" and "CRPFD", "an 2 x 2", and "TRANSOFRM" in every Laplace table).
