# Week 13 (10 November 2026): review exercises and the Part II exam scope

Course part: Part II, lecturer Prof. Su Rong (School of EEE).

Recording: Media Gallery entry "26S1-EE7204-Week 13" (3:00:00). Processed in full for 0:00 to 0:42 (the two worked exercises); the rest of the lecture (exam scope, then a make-up quiz) is covered by the captions and quoted on the [exam focus](../../06-study-guides/exam-prep/exam-focus.html#hints) page. Files: [week-13-transcript.md](week-13-transcript.md) (0:00 to 0:42, as spoken), [week-13-screen.md](week-13-screen.md) (what the screen showed), and the caption attachments [week-13-captions.txt](week-13-captions.txt) and [week-13-captions.json](week-13-captions.json) (whole lecture).

## The exercise sheet is made of past final-exam questions

The screen shows a Word document "EE7204_in class exercises". The problems visible in the recording are past final questions (checked against the transcriptions in [05-past-exam-papers](../../05-past-exam-papers/README.md)); Problems 3 and 5 match the papers word for word, and Problem 4 differs only in "a scalar feedback gain matrix" for "feedback gain matrices":

| Sheet | Past paper | Shown at |
| --- | --- | --- |
| Problem 2(e), "Determine the dimension of the minimum realization of $G(s)$" (only this last line is visible) | 2025-2026 Q4 (worked in [Week 11](../week-11/README.md)) | 0:00 |
| Problem 3, $G(s)=\frac{1}{s-1}$, design $C(s)=B(s)/A(s)$ with poles $-1,-1,-2$; can $\deg A(s)$ be lowered? | 2024-2025 Q5 | 0:00 to 0:21 |
| Problem 4, MIMO plant with gains $K_1$ and $K_2/s$, poles $-2,-2,-3,-3$ | 2025-2026 Q5 | 0:21 to 0:42 |
| Problem 5, unimodular $U(s)$ with $U(s)P(s)$ diagonal | 2024-2025 Q3(b) (worked in Week 11) | 0:32 |

## What was worked, and how it compares with the guide solutions

- Problem 3 (0:02 to 0:20): internal model $\phi(s)=s$ combined with $D(s)$, $\deg A=1$, Diophantine equation by matching coefficients, giving $A(s)=s+5$, $B(s)=10s+2$ and $C(s)=\frac{10s+2}{s(s+5)}$ (strictly proper). Part (2): put $\phi$ into $A(s)$ instead, $\hat A(s)=a_0s$, giving $C(s)=\frac{3s+1}{s}$ with closed loop $(s+1)^2$: a lower degree, "but what is the catch? ... the C(s) is not strictly proper anymore" (0:19). Both match the [2024-2025 guide](../../06-study-guides/past-exams/past-exam-ay2024-2025-sem1.html#q5).
- Problem 4 (0:21 to 0:38): write $G=ND^{-1}$ with constant invertible $N$, derive $Y=N\,[s(D+K_1N)+K_2N]^{-1}(K_2R+sW)$, and instead of expanding a fourth-order determinant, match a matrix-coefficient polynomial $s^2I+s(\cdot)+(\cdot)$ to $\mathrm{diag}((s+2)^2,(s+3)^2)$: $K_1N=\mathrm{diag}(7,8)$, $K_2N=\mathrm{diag}(4,9)$. "The actual design of the K1 K2 is not unique" (0:36). This is the method and answer of the [2025-2026 guide](../../06-study-guides/past-exams/past-exam-ay2025-2026-sem1.html#q5). (The captions garble some numbers, for example "2009" for $\mathrm{diag}(4,9)$; the transcript keeps them as recognized.)
- The handwritten working on the visualizer appears on the left projector from about 0:39 but is too small in the recording to read.

## Exam relevance

The lecturer's own warnings about how these questions can change (times are recording times):

- 0:08 and 0:19: "in the exam, there's a several way I can twist things": the desired poles may be given only in part ("I have at least one stable pole, negative one"), and you must add stable poles until the degrees of the Diophantine equation match.
- 0:20: combining $\phi(s)$ with $D(s)$ or with $A(s)$ gives different designs and different degrees of $A(s)$; "be sensitive, whenever the question asks you, you actually know what direction to go".
- 0:11: large systems of equations (forming the Sylvester matrix) are typically not asked in the exam.
- 0:37 to 0:41: for MIMO, do not expand the determinant; match matrix coefficients. Left as homework: replace $K_1$, $K_2$ by a compensator $C(s)$ and ask whether the given four poles are enough.
- From 0:41 the lecturer gives the Part II scope of the final (coprime fractions, poles and transmission zeros as a "very typical" question, robust tracking with reference signals that need not be steps, five questions in 3 hours, partial marks); see the exam focus page for the quoted lines.

## After this week

- Re-solve [2024-2025 Q5](../../06-study-guides/past-exams/past-exam-ay2024-2025-sem1.html#q5) and [2025-2026 Q5](../../06-study-guides/past-exams/past-exam-ay2025-2026-sem1.html#q5) without looking, then the two twists above: only one pole given, and the MIMO problem with a compensator.
- Prepare internal models for ramps ($\phi=s^2$) and sinusoids ($\phi=s^2+\omega_0^2$); see [Chapter 10, Type 4](../../06-study-guides/chapters/chapter-10-pole-placement-and-robust-tracking.html#imp).
