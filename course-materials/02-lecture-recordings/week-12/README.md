# Week 12 (3 November 2026): Chapter 10, compensator design and the servomechanism problem

Course part: Part II, lecturer Prof. Su Rong (School of EEE).

Recording: Media Gallery entry "26S1-EE7204-Week 12" (3:00:00). Processed for the lecture part, 0:00 to 1:40; Quiz 2 follows. The captions have no words from about 0:14:37 to 1:01:03 although the lecture continued on the slides; the extraction ran with the player muted, so whether the audio itself is missing was not checked. For that stretch only the screen record shows what was covered: listen to it if possible, since it is Theorem 10.3 and the internal model principle. Files: [week-12-transcript.md](week-12-transcript.md) (as spoken), [week-12-screen.md](week-12-screen.md) (slides shown and the handwritten MIMO derivation), and the caption attachments [week-12-captions.txt](week-12-captions.txt) and [week-12-captions.json](week-12-captions.json). Deck: [lecture-10-pole-placement-and-robust-tracking.md](../../01-lecture-notes/10-pole-placement-and-robust-tracking/lecture-10-pole-placement-and-robust-tracking.md) ("p. N").

## Coverage

| Time | Notes pages | What happened |
| --- | --- | --- |
| 0:02 to 0:14 | p. 1 to 7 | Control configurations; the compensator (Diophantine) equation $A(s)D(s)+B(s)N(s)=F(s)$, solvable for any $F$ when $D$ and $N$ are coprime; the degree choice that keeps $C=B/A$ proper; the Sylvester matrix $S_m$ and its block structure |
| 0:14 to 1:01 (no captions) | p. 9 to 20 | Tracking with a pre-gain, robust tracking and disturbance rejection, Theorem 10.3 and the internal model principle (slides only; the spoken explanation is not in the captions) |
| 0:49 to 1:17 | not in notes (handwritten) | MIMO compensator with an internal model, $C(s)$ followed by $\phi(s)^{-1}I$: derivation of $G_{YR}(s)$, a coprime right fraction $G=ND^{-1}$, and a matrix Diophantine equation $\bar A D\phi+\bar BN=\hat D$ solved by matching matrix coefficients $F_0,\dots,F_{m+n}$ |
| 1:19 to 1:40 | p. 21 to 28 | The servomechanism problem in state space: output feedback, an observer for the state and the disturbance, Theorem 10.4 |

## Exam relevance

- 1:16 to 1:18: on the MIMO compensator by matrix coefficients: "when the degree of those polynomials, matrix polynomials, actually is not too high, [I?] still can be manually calculated, but just be patient ... in case, if they actually have some questions in the final [exam?] coming out, you know actually how to deal with that". This is the method behind 2025-2026 Q5 (see [Week 13](../week-13/README.md)).
- 1:27:57 (slide p. 26, step reference and disturbance in the servomechanism) and 1:39:51 (slide p. 28, Theorem 10.4): "This [part?] will not be tested" and "This part will not be tested, so don't worry too much". Together with the Week 13 scope remark, the state-space servomechanism of p. 21 to 28 is out of the final; the polynomial (transfer-function) designs are in.
- The Diophantine degree rule stated at 0:08 to 0:12 (choose $\deg A$, then $\deg F=\deg D+\deg A$, keep $\deg B\le\deg A$) is the bookkeeping that the Week 13 "twist" (only some poles given) tests.

## After this week

- [Chapter 10 study guide](../../06-study-guides/chapters/chapter-10-pole-placement-and-robust-tracking.html): Types 2 to 4 (Diophantine, tracking with $p$, internal model) are examinable; Type 6 (servomechanism in state space) can be skimmed.
- Practise the MIMO compensator variant that Prof. Su left as homework in Week 13: 2025-2026 Q5 with $C(s)$ in place of $K_1$ and $K_2$.
