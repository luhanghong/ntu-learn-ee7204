# Week 10 (20 October 2026): Chapter 9, state feedback, tracking and state estimation

Course part: Part II, lecturer Prof. Su Rong (School of EEE).

Recording: Media Gallery entry "26S1-EE7204-Week 10" (3:00:00; speech from 0:01:27 to 2:57:06, breaks at about 0:52:18 to 1:00:21 and 2:05:51 to 2:15:13). Files: [week-10-transcript.md](week-10-transcript.md) (as spoken), [week-10-screen.md](week-10-screen.md) (65 frames, one every 150 s), and the caption attachments [week-10-captions.txt](week-10-captions.txt) and [week-10-captions.json](week-10-captions.json). Deck: [lecture-09-state-feedback-and-state-estimation.md](../../01-lecture-notes/09-state-feedback-and-state-estimation/lecture-09-state-feedback-and-state-estimation.md) ("p. N"; the Acrobat page number equals the notes page).

The screen was captured in the sparse mode of [docs/lecture-recordings.md](../../../docs/lecture-recordings.md), as for Week 9. The deck is shown in Acrobat with no ink. The document camera appears only on a small projector screen inside the room camera, at 0:41 to 0:48 and about 1:59, and cannot be read; there is no dense pass.

## Coverage

| Time | Notes pages | What happened |
| --- | --- | --- |
| 0:01 to 0:13 | p. 1 to 5 | State feedback $u=r-Kx$; controllability is kept under state feedback; Example 9.2, choosing $k_1$, $k_2$ for poles $-1\pm j2$ |
| 0:13 to 0:36 | p. 6 to 11 | Systematic design through the controllable canonical form ($\bar K$, $\bar C^{-1}$), Ackermann's formula |
| 0:36 to 0:52 | p. 12 to 13 | Transfer functions before and after feedback (zeros unchanged), the diagonal canonical form formula; handwritten work on the document camera (unreadable) |
| 1:00 to 1:31 | p. 17 to 21, p. 40 | The Lyapunov-equation method: equations of the form $AM+MB=C$ (p. 18), when the solution is unique and nonsingular, and how it gives the feedback gain; its MIMO version (p. 40) |
| 1:33 to 2:05 | p. 22 to 29 | Regulation and tracking: the augmented system with an integrator, Theorem 9.5, robust tracking of a step and rejection of a step disturbance, the final value theorem, the internal model principle |
| 2:16 to 2:33 | p. 29 to 33 | The worked example $G(s)=\frac{s-1}{s^2+8s+15}$ (p. 31 to 32) by brute-force coefficient matching; stabilization and stabilizability |
| 2:33 to 2:46 | p. 34 to 39 | State estimator (Theorem 9.6, by duality), feedback from estimated states, the separation of controller and estimator |
| 2:46 to 2:57 | p. 43, 45 | Multivariable estimators and feedback from estimated states, briefly; then the remarks on the exam, the quiz and the assignment |

## Exam relevance

Already on the [exam focus](../../06-study-guides/exam-prep/exam-focus.html#hints) page from the caption scan: robust tracking "appears almost every time in a final exam" (2:00:52), and no specific pole-assignment method has to be memorized, but perfect tracking does (2:55:04). The full transcript adds:

- 0:52:02, after Ackermann's formula and the diagonal canonical form formula: "the exam, I probably will not ask you to memorize all this kind of a formula ... Later on, in a week [13,?] I'll give you a summary."
- 2:20 to 2:24, on the worked tracking example (p. 31 to 32):
  - "[In?] the exam, if I ask [the?] design, [You're?] [going?] [to?] [first?] [actually?] need to check, well, whether or not my [open?] [loop?] system actually is stable." From the next sentence ("If yes, then I can certainly design state feedback control to move my poles to any location") the check he means is probably controllability of the augmented system; listen at about 2:21:50 to confirm.
  - Then the design by "the brute force method": write $\det(sI-A_c)$, choose the desired poles ("in the exam, you can do arbitrary [law.?] You can choose one guy as [negative?] two, the other one [negative?] three, [negative?] four"), and match coefficients term by term. "I never really recommend using the [APL?] method because it's too complex."
  - Coefficient matching is also how the past Q5s and Prof. Su's Week 13 review exercises are solved (the 2025-2026 Q5 with gains $K_1$, $K_2$; the 2023-2024 and 2024-2025 Q5s with a compensator).
- 2:56: the quiz in Week 11, "half an hour", "most likely will test up to today"; the assignment "will be given next week. You need to submit it within two weeks, by the end of the week" (the captions stop there). Quiz 2 was in fact held in Week 12 (see [key information](../../00-index/key-information.md#quiz-2)).

## After this week

- Redo Example 9.2 and the p. 31 to 32 tracking example by coefficient matching, starting with the controllability check of the augmented pair.
- Skim Ackermann's formula and the Lyapunov-equation method; he said neither has to be memorized.
- [Chapter 9 study guide](../../06-study-guides/chapters/chapter-09-state-feedback-and-state-estimation.html).
