# Week 9 (13 October 2026): Chapter 8, realization, poles and zeros, state feedback

Course part: Part II, lecturer Prof. Su Rong (School of EEE).

Recording: Media Gallery entry "26S1-EE7204-Week 9" (3:00:00; speech from 0:03:48 to 2:34:14, breaks at about 0:51:50 to 1:00:18 and 1:59:21 to 2:09:22). Files: [week-09-transcript.md](week-09-transcript.md) (as spoken), [week-09-screen.md](week-09-screen.md) (56 frames, one every 150 s), and the caption attachments [week-09-captions.txt](week-09-captions.txt) and [week-09-captions.json](week-09-captions.json). Deck: [lecture-08-polynomial-fraction-applications.md](../../01-lecture-notes/08-polynomial-fraction-applications/lecture-08-polynomial-fraction-applications.md) ("p. N").

The screen was captured in the sparse mode of [docs/lecture-recordings.md](../../../docs/lecture-recordings.md): one frame every 150 s, with dense frames planned only where handwriting is legible. There was none. The deck is shown in Acrobat with no ink. The only handwriting, the opening review example (0:09 to 0:26), appears on a small projector screen inside the room camera and cannot be read in the recording. For that example the transcript is the only record.

## Coverage

| Time | Notes pages | What happened |
| --- | --- | --- |
| 0:04 to 0:31 | p. 1 (on screen), handwritten | Review of Week 8 on one $1\times2$ example, $G(s)=\begin{bmatrix}\frac{1}{s+2}&\frac{s}{(s+1)(s+3)}\end{bmatrix}$ as reconstructed from the spoken $D$ and $N$: $D(s)=\mathrm{diag}(s+2,(s+1)(s+3))$ by column denominators, $N(s)=[1\ \ s]$, then coprimeness by row operations on $\begin{bmatrix}D\\N\end{bmatrix}$ ("not necessarily row Hermite form ... as long as ... the bottom block becomes zero"), then column reducedness |
| 0:31 to 0:46 | p. 2 to 4 | McMillan degree (Definition 8.1); the lemma that every realization has dimension at least the McMillan degree; integrator coefficient matrices |
| 0:46 to 1:16 | p. 5 to 10 | Lemma 8.2, Theorem 8.1: a minimal realization built from a coprime, column reduced fraction ($A_0$, $B_0$, $D_{hc}$, $D_L$), with an example giving a $5\times5$ $A$; left versions |
| 1:16 to 1:59 | p. 11 to 19 | Poles and zeros of a MIMO $G(s)$: poles as roots of $\det D$, transmission zeros as the values where $N(s)$ loses rank, Example 8.2 (a pole and a zero at the same point without cancelling) and Example 8.3 (no transmission zeros although entries have zeros), the input that is blocked at a zero |
| 2:09 to 2:34 | p. 20 to 24 | State feedback in fraction form: pseudo-state $\xi(s)$, $D(s)-K\Psi(s)$, the column degree coefficient matrix, choosing $K$ and $M$ for pole assignment; announced for next week: pole assignment and noise rejection |

## Exam relevance

No remark from this lecture was found by the caption scan. The full transcript adds:

- 0:30 to 0:34: "one very important lemma": the dimension of any realization is at least the McMillan degree, and one construction reaches it, "the McMillan degree is the minimum realization degree". This is the step behind the "dimension of a minimal realization" parts of 2023-2024 Q4 and 2025-2026 Q4.
- 1:06: after the construction of Theorem 8.1, "In the exam, of course, I mean, I'm not [going?] [to?] actually, [the?] [go?] [so?] many troubles". This matches his Week 11 remark (0:28:31) that constructing a minimal realization "will never be tested"; you should still know the procedure.
- 1:12: "So [in?] [the?] quiz, I may actually give you the $G(s)$ or give you the [SDS?] ... And then later on, I may actually ask you, how do you construct the A [zero?] [B?] zero" ("SDS" is probably $N(s)$, $D(s)$; the matrices are $A_0$, $B_0$ of Theorem 8.1). That was about Quiz 2, not the final.
- 1:18: "The second one is very important": poles and zeros, "because later on we talk about the pole assignment". 2025-2026 Q4 asks for the poles and transmission zeros of a $2\times3$ $G(s)$; Example 8.3 is the warning that the zeros of the entries are not the transmission zeros.

## After this week

- Practise the McMillan degree as $\deg\det D$ of a coprime fraction, and check it against all the minors of $G(s)$ (the trap noted on the [exam focus](../../06-study-guides/exam-prep/exam-focus.html#traps) page).
- For transmission zeros, test the rank of $N(s)$ of a coprime fraction at each candidate value, as in Example 8.2 (p. 14 to 15).
- [Chapter 8 study guide](../../06-study-guides/chapters/chapter-08-polynomial-fraction-applications.html).
