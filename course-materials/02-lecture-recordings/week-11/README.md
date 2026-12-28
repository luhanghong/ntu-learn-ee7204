# Week 11 (27 October 2026): Part II problem session on past final questions

Course part: Part II, lecturer Prof. Su Rong (School of EEE).

Recording: Media Gallery entry "26S1-EE7204-Week 11" (3:00:00; breaks at about 0:52:30 to 1:04:26 and 2:10:43 to 2:20:04). Files: [week-11-transcript.md](week-11-transcript.md) (as spoken), [week-11-screen.md](week-11-screen.md) (the lecturer's handwritten solutions on the visualizer and the typed problem sheet), and the caption attachments [week-11-captions.txt](week-11-captions.txt) and [week-11-captions.json](week-11-captions.json). Times are recording times.

## The exercise sheet is the Part II half of the last two finals

The right half of the video shows a Word document "EE7204_in class exercises"; the left half is the visualizer with his handwritten working. The problems are past final questions (checked against [05-past-exam-papers](../../05-past-exam-papers/README.md)): the data and tasks are the same and the wording almost identical (Problem 2 adds three parts on the fraction, coprimeness and column reduction before the paper's two, Problem 4 says "a scalar feedback gain matrix" for "feedback gain matrices", and Problem 1 writes the abbreviation once as CRPFD). Week 13 works the rest of the same sheet.

| Sheet | Past paper | Worked here | Handwritten result, compared with the guide |
| --- | --- | --- | --- |
| Problem 5, unimodular $U(s)$ with $U(s)P(s)$ diagonal | 2024-2025 Q3(b) | 0:14 to 0:16 | $U(s)=E_{21}(\frac15)E_{12}(-(s+3))=\begin{bmatrix}\frac{2-s}{5}&\frac15\\-(s+3)&1\end{bmatrix}$: same as the [guide](../../06-study-guides/past-exams/past-exam-ay2024-2025-sem1.html#q3) |
| Problem 6, Bezout $X(s)P(s)+Y(s)Q(s)=I$ | 2025-2026 Q3(b) | 0:17 to 0:27 | Method 1: reduce $\begin{bmatrix}P\\Q\end{bmatrix}$ to $\begin{bmatrix}R\\0\end{bmatrix}$, coprime if $R$ is unimodular; Method 2: the three $2\times2$ minors have no common root, so coprime and $X$, $Y$ exist: same conclusion as the [guide](../../06-study-guides/past-exams/past-exam-ay2025-2026-sem1.html#q3) |
| Problem 1, fraction with a given $D(s)$, coprime, column reduced | 2024-2025 Q4 | 0:28 to 1:16 | $N(s)=G(s)D(s)$; $3\times3$ determinants of $\begin{bmatrix}D\\N\end{bmatrix}$ at each root, for example $12\cdot(-2-6)-6\cdot(-16-7)\neq0$ at $s=-2$; coprime; $c_j[D]=3,2,2$, not column reduced; $\hat D=D\,E_{31}(-s)$, $\hat N=N\,E_{31}(-s)$: same as the [guide](../../06-study-guides/past-exams/past-exam-ay2024-2025-sem1.html#q4) (the guide's value at $s=-2$ is the same, 42) |
| Problem 2, a $2\times3$ $G(s)$: fraction, coprime, column reduced, poles and transmission zeros, minimal realization | 2025-2026 Q4 (the sheet has more parts than the paper) | 1:16 to 1:40 | $c_j[D]=2,3,2$ and $\deg\det D=7$: column reduced; poles at $-1,-2,-3,-4$; "There is no transmission zero": consistent with the [guide](../../06-study-guides/past-exams/past-exam-ay2025-2026-sem1.html#q4) (McMillan degree 7, with $-1,-2,-3$ double) |
| Problem 4, MIMO plant with $K_1$ and $K_2/s$, poles $-2,-2,-3,-3$ | 2025-2026 Q5 | 1:40 to 2:10 | $Y=(sG^{-1}+sK_1+K_2)^{-1}[K_2R+sW]$, $sG^{-1}=sDN^{-1}$, $N^{-1}=\begin{bmatrix}-1&2\\1&-1\end{bmatrix}$, $\det A=(s+2)^2(s+3)^2$: same as the [guide](../../06-study-guides/past-exams/past-exam-ay2025-2026-sem1.html#q5); worked again in Week 13 |
| Problem 3, SISO compensator | 2024-2025 Q5 | not here (Week 13) | |

After the second break (2:20 to 2:38) the lecture starts Chapter 10 on the slides: the compensator equation and unity-feedback pole placement (pages 1 to 5 of the [Chapter 10 notes](../../01-lecture-notes/10-pole-placement-and-robust-tracking/lecture-10-pole-placement-and-robust-tracking.md)).

## Exam relevance

What was said about the exam (quoted with their caption words on the [exam focus](../../06-study-guides/exam-prep/exam-focus.html#hints) page; check a line against the recording before relying on its exact wording):

- 0:09:59: "in a final exam, if this kind of question coming out, if you can write down to this step, you got almost every point": the method line carries the marks.
- 0:23:58 and 0:25:55: for "does there exist $X$, $Y$", the answer must be justified; computing $X$ and $Y$ "take a lot of time. Typically the exam will not ask you to do that".
- 0:28:31: constructing a minimal realization "will never be tested ... even though it may not be tested, you should know the procedure". The past papers ask only for its dimension, which is the McMillan degree.
- 0:50:52: when the root test gets out of hand, "go back using elementary operation".
- 1:15:12: once $\deg\det D=\sum_j c_j[D]$ holds, "you can immediately say ... the D(s) is column reduced".
- 2:38:26: Quiz 2 (next week) covers the polynomial fraction description and pole assignment by feedback gain, not the compensator.

## After this week

- Redo the five worked problems from the guides without looking: [2024-2025](../../06-study-guides/past-exams/past-exam-ay2024-2025-sem1.html) Q3(b) and Q4, [2025-2026](../../06-study-guides/past-exams/past-exam-ay2025-2026-sem1.html) Q3(b), Q4 and Q5. Write the method line first in each.
- For coprimeness, practise both routes he showed: the rank at every root of $\det D$ (or the minors), and row reduction to $\begin{bmatrix}R\\0\end{bmatrix}$.
