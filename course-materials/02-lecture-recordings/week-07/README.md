# Week 7 (22 September 2026): Chapter 6, the Part I summary and Quiz 1

Course part: Part I, lecturer Prof. Xie Lihua (School of EEE).

Recording: Media Gallery entry "26S1-EE7204-Week 7" (3:00:00). Processed for 0:54 to 1:04 only: the summary of Part I that Prof. Xie gave as the exam scope, the assignment notice and the start of Quiz 1. The rest of the lecture (Chapter 6 before 0:54, the quiz from about 1:04 to 1:45) is covered by the captions alone. Files: [week-07-transcript.md](week-07-transcript.md) (0:54 to 1:04, as spoken), [week-07-screen.md](week-07-screen.md) (14 frames), and the caption attachments [week-07-captions.txt](week-07-captions.txt) and [week-07-captions.json](week-07-captions.json) (whole lecture). Deck: [lecture-07-time-domain-synthesis-of-linear-feedback-systems.md](../../01-lecture-notes/06-time-domain-synthesis/lecture-07-time-domain-synthesis-of-linear-feedback-systems.md) ("p. N").

## The exam scope is the deck's own "Overview of Part I"

He introduced the summary as "the key point, which I require you to have a good understanding and to be able to handle, this will be covered in exam, [right?]" (0:54:20), and then read it off the last two slides of the Chapter 6 deck, p. 24 ("Overview of Part I") and p. 25, writing on them in red. So the Part I scope is written down in the notes; the recording adds the order, the ink and a few spoken rules.

| Time | Slide bullet | Ink and spoken detail | Past papers |
| --- | --- | --- | --- |
| 0:54:50 to 0:55:40 | p. 24: descriptions (ODE, impulse response, transfer function, state space); ODE or transfer function to state space | underlines and a circle; "reversely ... how do I calculate the transfer function" | Q2 of 2024-2025 (transfer function) and 2025-2026 (controllable canonical form of a transfer function) |
| 0:56:30 to 0:57:20 | p. 24: linearization at an operating point; autonomous systems, equilibria | written $A=\frac{\partial f}{\partial x}$, $B=\frac{\partial f}{\partial u}$ evaluated at the operating point | Q3(a) of 2025-2026 (linearization); 2024-2025 Q3(a) asks only for the equilibrium |
| 0:58:10 to 0:59:00 | p. 24: solution of the state equation, "Key: find $e^{At}$" | arrow to the key line; written $A\to\hat A$, $e^{At}=T^{-1}e^{\hat At}T$; spoken rule below | Q1 of all three |
| 0:59:50 to 1:01:30 | p. 25: BIBO and internal stability; Lyapunov; LTI by $\lambda(A)$ or $A^TP+PA=-M$; nonlinear via linearization; domain of attraction; global stability | written $V(x)=x^TPx$, $\dot V<0$; on domain of attraction and global stability, "which [you?] take a look [at?] the example" (1:01:40); the Lyapunov equation and $\lambda(A)$ underlined; $\dot{\bar x}=A\bar x$ under the nonlinear line | Q3(a) of 2023-2024 (internal and BIBO stability), Q1 of 2024-2025 (Lyapunov stability of a matrix), Q3(a) of 2024-2025 and 2025-2026 (global asymptotic stability with a given Lyapunov function) |
| 1:01:44 to 1:02:12 | p. 25: controllability, observability, stabilizability, detectability; Kalman decomposition | spoken only: decompose into controllable and uncontrollable parts, observable and unobservable parts | Q2 of all three |
| 1:02:17 | p. 25: "Feedback system design: Pole-placement" (the last bullet) | no ink; "And last part [is?] [just?] take [a?] [look.?]" | none of the three papers |

## What "last part, just take a look" refers to

The caption words are all low-confidence, so the wording needs the recording. The screen supports one reading, though nothing on it points at a bullet (no ink, no pointer): p. 25 stays up from 0:59:50 until the quiz break, he had just finished the decomposition bullet, and the only bullet left is "Feedback system design: Pole-placement". That bullet is Chapter 6 (state feedback and pole placement); observers are not on the overview at all. So the link to Chapter 6 is still an inference, but a stronger one than the order of the speech alone. Pole placement is still examinable in principle, but it is the lowest priority in Part I, which matches the three past papers (no Chapter 6 question).

## Two spoken rules worth knowing

- $e^{At}$ (0:58:23 to 0:59:20): if the question asks for a linear transformation to diagonal or Jordan form, find the eigenvectors and generalized eigenvectors, form $T$ and get $e^{At}$ from $e^{\hat At}$; "if I did not specify", the [Laplace?] [inversion?] method "sometimes can be easier". Mind the convention: the notes define $\hat A=T^{-1}AT$ ([lecture-03](../../01-lecture-notes/02-basics-of-linear-algebra/lecture-03-basics-of-linear-algebra.md) Page 23, [lecture-04a](../../01-lecture-notes/03-solution-of-state-space-equations/lecture-04a-solution-of-state-space-equations.md) Page 4), which gives $e^{At}=Te^{\hat At}T^{-1}$. The ink as read in the recording, $T^{-1}e^{\hat At}T$, holds for the other convention $\hat A=TAT^{-1}$. In an answer, state which one you use.
- Nonlinear stability (1:00:59 to 1:01:35): linearized system stable means locally exponentially stable; unstable means unstable; an eigenvalue with zero real part means "we cannot determine".

## Assignment and quiz

- 1:02:26 to 1:02:43: Assignment 1 is posted online, one month to complete, hard copy to his office by the [20th?] of October (caption words "[heart?] [covey,?]" for hard copy; the printed deadline is discussed in [key information](../../00-index/key-information.md#assignment-1)).
- 1:03:05 to 1:04:14: Quiz 1 is closed book; a calculator is allowed but "you don't really need" one; the paper is distributed after the break.

## After this week

- Use p. 24 and p. 25 of the Chapter 6 deck as the Part I revision checklist; each bullet above has a matching past-paper question.
- Do the past papers' Q1, Q2 and Q3(a) first; skim Chapter 6 pole placement last.
