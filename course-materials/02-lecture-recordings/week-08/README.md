# Week 8 (6 October 2026): Chapter 7, polynomial fraction description

Course part: Part II, lecturer Prof. Su Rong (School of EEE).

Recording: Media Gallery entry "26S1-EE7204-Week 8" (3:00:00; speech from 0:07:35 to 2:40:22, breaks at about 0:56:24 to 1:03:52 and 1:52:14 to 2:00:43). Files: [week-08-transcript.md](week-08-transcript.md) (as spoken), [week-08-screen.md](week-08-screen.md) (165 frames: the Chapter 7 PDF on his laptop, and his handwriting on the document camera), and the caption attachments [week-08-captions.txt](week-08-captions.txt) and [week-08-captions.json](week-08-captions.json). Deck: [lecture-07-polynomial-fraction-description.md](../../01-lecture-notes/07-polynomial-fraction-description/lecture-07-polynomial-fraction-description.md) ("p. N"; the Acrobat page number equals the notes page).

## Coverage

He reads the deck page by page in Acrobat with no ink. What the recording adds to the notes is his commentary and five short handwritten examples on the document camera (about 25 of the 165 frames).

| Time | Notes pages | What happened |
| --- | --- | --- |
| 0:07 to 0:26 | p. 1 to 4 | Polynomial matrices, unimodular matrices (determinant a nonzero constant), rank of a polynomial matrix, right polynomial fraction (Definitions 7.2 to 7.4) |
| 0:26 to 0:37 | p. 5 to 7 | Examples 7.3 and 7.4, the elementary fraction $D(s)=d(s)I$; handwritten: two ways to write a fraction for one $G(s)$ |
| 0:38 to 0:56 | p. 8 to 12 | Right divisors (Example 7.5), GCRD, why removing a common divisor lowers the degree, coprime fractions |
| 1:04 to 1:08 | p. 12 | Handwritten: the GCRD setup $U(s)\begin{bmatrix}D\\N\end{bmatrix}=\begin{bmatrix}R\\0\end{bmatrix}$ and the Bezout identity that follows from it |
| 1:08 to 1:30 | p. 13 to 19 | Elementary row operations, Theorem 7.2, the row Hermite form, Examples 7.6 and 7.7; handwritten: elementary matrices and their inverses |
| 1:30 to 1:50 | p. 21 to 26 | Two tests of right coprimeness (rank at the roots of $\det D$; the Bezout identity), Example 7.8, a coprime fraction of $G(s)$ (Example 7.9) |
| 2:01 to 2:15 | p. 26 to 33 | Left fractions and left divisors (Example 7.10, Theorems 7.5 to 7.8); handwritten: a $P(s)$, $L(s)$ example and the transposed form of the GCRD setup |
| 2:15 to 2:40 | p. 39 to 50 | Column degrees, $D_{hc}$, column reduced (Theorem 7.10), reducing column degrees with a unimodular matrix, Example 7.12, Theorem 7.11 (properness), left versions skipped |

## The handwritten examples

- 0:31 to 0:36, a $2\times2$ $G(s)$ with entries $\frac{s+1}{(s+1)(s+2)}$, $\frac{1}{s+2}$, $\frac{1}{s+3}$, $\frac{1}{s+4}$:
  - First with $D(s)=d(s)I$, $d(s)=(s+1)(s+2)(s+3)(s+4)$ and $N(s)=G(s)D(s)$.
  - Then column by column, with $d_1(s)=(s+1)(s+2)(s+3)$, $d_2(s)=(s+2)(s+4)$, $D=\mathrm{diag}(d_1,d_2)$ and $N(s)=\begin{bmatrix}(s+1)(s+3)&s+4\\(s+1)(s+2)&s+2\end{bmatrix}$.
  - This is the "guess $N$ and $D$" step behind the past Q4s (2023-2024 gives $N(s)$, 2024-2025 gives $D(s)$). Two checks:
    - In the first version the $(2,1)$ entry should be $d(s)/(s+3)=(s+1)(s+2)(s+4)$; the paper appears to read $(s+1)(s+2)(s+3)$.
    - In the column version, the factor $s+1$ left uncancelled in $G_{11}$ makes $N$ and $D$ share the factor $s+1$ in column 1. That is the reason he goes on to the GCRD at 1:05.
- 1:05 to 1:07: $U(s)\begin{bmatrix}D\\N\end{bmatrix}=\begin{bmatrix}R\\0\end{bmatrix}$ gives $U_{11}D+U_{12}N=R$, then $R^{-1}U_{11}D+R^{-1}U_{12}N=I$: the Bezout identity, which is exactly 2025-2026 Q3(b) ($X(s)P(s)+Y(s)Q(s)=I$).
- 1:26 to 1:29: $E_{12}$ as a permutation matrix, $E_{ij}^{-1}=E_{ij}$, $E_{ij}^{-1}(\alpha(s))=E_{ij}(-\alpha(s))$, $E_i^{-1}(\alpha)=E_i(1/\alpha)$ (argument readings uncertain).
- 2:05 to 2:14: a $P(s)$ with first row $(s+1)(s+2)$, $(s+1)^2$ and a left divisor $L(s)=\mathrm{diag}(s+1,1)$ (second row of $P$ not fully legible); then the left problem done by transposing: $[D^T\ N^T]\,U^T=[R^T\ 0]$, and $X(s)N(s)+Y(s)D(s)=I$ (transpose marks uncertain).
- 2:20 to 2:21, Example 7.11 (p. 40): $D(s)=\begin{bmatrix}0&s+1\\s-1&1\end{bmatrix}$, $c_1[D]=c_2[D]=1$. He then alters the entries to show a $D_{hc}$ (the overwritten values are uncertain).

## Exam relevance

The remarks already found by the caption scan are on the [exam focus](../../06-study-guides/exam-prep/exam-focus.html#hints) page: GCRD by elementary row operations "frequently appear in the final exam" (1:20), first check rank at the roots and use elementary operations only when that fails (1:34 to 1:36, 1:50), an advanced calculator is allowed (1:38), and left fractions are not tested (2:39). The full transcript adds:

- 1:14:23 to 1:14:32: "if you're not aiming for the row Hermite form, and then the final R(s) may not be unique. For me, if I want you to find a solution, I typically ask you to get the row Hermite form, then the solution is unique. Easy for me to mark." When a question asks for $R(s)$ or $U(s)$, end at the row Hermite form.
- 1:38: the calculator "will not allow you [to?] directly calculate the [row?] [hermit?] [form.?]", so the reduction steps must be shown.
- 2:36 to 2:39 (Theorem 7.11, p. 47): "This is actually very, very important". $c_j[N]<c_j[D]$ for every column is necessary for $ND^{-1}$ to be strictly proper but not sufficient; with $D$ column reduced it is sufficient. He first says it the wrong way round and corrects himself at 2:38 ("Actually, no, it's not sufficient ... necessary but not sufficient"). This is why the 2023-2024 and 2024-2025 Q4s ask whether $D(s)$ is column reduced.
- 1:03:54 to 1:04:33 and 2:40:04 to 2:40:14: the quiz was announced for Week 11 and "will not be too [challenge.?] But [it?] does not mean that the final exam is not challenging"; assignment two "will also be given in Week 11", to be handed in "by the end of the week 14 before your exam start". Quiz 2 was in fact held in Week 12 (see [key information](../../00-index/key-information.md#quiz-2)).

## After this week

- Practise building a fraction both ways (with $d(s)I$ and column by column) for the $G(s)$ of the past Q4s, then test coprimeness by the rank at each root of $\det D$ before any row reduction.
- Learn the row Hermite form well enough to stop at it: a triangular $R(s)$ that is not in row Hermite form is not unique, so it is not the expected final answer.
- [Chapter 7 study guide](../../06-study-guides/chapters/chapter-07-polynomial-fraction-description.html).
