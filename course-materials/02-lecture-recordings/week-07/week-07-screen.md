---
course: 26S1 EE7204 Linear Systems
course_part: "Part I (Prof. Xie Lihua, School of EEE)"
content_item: "Week 7 lecture recording (22 September 2026), 0:54 to 1:04: screen record"
source: NTULearn Media Gallery entry "26S1-EE7204-Week 7" (video, not archived)
frames: 14
conversion: screen captures at the planned times (every 50 s plus one by hand at 1:02:00), transcribed per frame by an extraction pass; an independent audit re-captured the 3 handwriting frames marked partial and 3 others, plus 1:02:40 and 1:03:50, and its 2 corrections (subscripts in F004 and F005) were applied
---

# Week 7 lecture recording (0:54 to 1:04): screen record

> What the screen showed while Prof. Xie summarized Part I before Quiz 1, sampled about every 50 s. The slides are the last three pages of the Chapter 6 deck, [lecture-07-time-domain-synthesis-of-linear-feedback-systems.md](../../01-lecture-notes/06-time-domain-synthesis/lecture-07-time-domain-synthesis-of-linear-feedback-systems.md) ("lecture-07 Page N"): the separation principle (Page 23), "Overview of Part I" (Page 24) and its continuation (Page 25). The slide text is in the notes; what each frame adds is the red pen ink. No slide number is visible. Unreadable parts are marked `<!-- uncertain: ... -->`.

### F001 target 0:54:00, player 0:54:00
- view: slides
- slide title: none (untitled slide)
- notes page: lecture-07 Page 23
- added content: none
- legibility: clear
- slide text: "The closed-loop matrix is" $A_c = \begin{bmatrix} A - BK & BK \\ 0 & A - LC \end{bmatrix}$ "Thus, the closed-loop poles will be the eigenvalues of $A - BK$ and $A - LC$. That is, we can design the state feedback gain $K$ and the observer gain $L$ separately. This is the so-called *separation principle*."
- left half [324,218,620,388]: lecture hall camera. Two projector screens both showing this same slide (separation principle). Lecturer (Prof. Xie) stands at the left, gesturing with both hands; lectern with monitor and document camera at the right. No whiteboard writing.

### F002 target 0:54:50, player 0:54:50
- view: slides with ink
- slide title: "Overview of Part I"
- notes page: lecture-07 Page 24
- added content: red pen underline under "Description of linear systems: ODE, impulse response, transfer function," and "state-space representation" (the line passes under "state-space representation").
- legibility: clear
- slide text (verbatim): bullet "Description of linear systems: ODE, impulse response, transfer function, state-space representation"; bullet "From ODE, transfer function to state-space representation"; bullet "Linearization"; sub-bullet "Linearization around operating point: $\dot{x} = f(x,u) \Longrightarrow \dot{\bar{x}} = A\bar{x} + B\bar{u}$"; sub-bullet "Linearization for autonomous systems $\dot{x} = f(x)$: equilibrium point $f(x_e) = 0$, linearization at equilibrium"; bullet "Solution of state-space equation:" $x(t) = e^{A(t-t_0)}x(t_0) + \int_{t_0}^{t} e^{A(t-\tau)}Bu(\tau)d\tau$ ; "Key: find $e^{At}$".

### F003 target 0:55:40, player 0:55:40
- view: slides with ink
- slide title: "Overview of Part I"
- notes page: lecture-07 Page 24
- added content: previous underline kept; new red ellipse circling "impulse response, transfer function,"; red underline under "ODE," in the second bullet (small stroke under "ODE"); a small dash mark right of "Linearization".
- legibility: clear

### F004 target 0:56:30, player 0:56:30
- view: slides with ink
- slide title: "Overview of Part I"
- notes page: lecture-07 Page 24
- added content: previous ink kept; new red underline under "transfer function to" in the second bullet; red underline under "around operating point:" and under "$f(x,u)$" (second line of arrow end) in the linearization sub-bullet; handwriting right of the linearization lines: $A = \frac{\partial f}{\partial x}\Big|_{(x,u)}$ and after $B\bar{u}$ a small annotation "$=(\bar{x}_e,$", cut off at the slide edge, the second component not yet written <!-- uncertain: small; the audit reading -->.
- legibility: partial

### F005 target 0:57:20, player 0:57:20
- view: slides with ink
- slide title: "Overview of Part I"
- notes page: lecture-07 Page 24
- added content: all ink of F004 kept; new handwriting at the top right: $B = \frac{\partial f}{\partial u}\Big|_{(x,u)}$ with a small "$= x_e, u_e$" under its subscript <!-- uncertain: small, least certain reading -->; the annotation after $B\bar{u}$ now reads $=(\bar{x}_e,\ \bar{u}_e)$, with $\bar{u}_e$ on a second line <!-- uncertain: small; the audit reading -->.
- legibility: partial

### F006 target 0:58:10, player 0:58:10
- view: slides with ink
- slide title: "Overview of Part I"
- same as F005

### F007 target 0:59:00, player 0:59:00
- view: slides with ink
- slide title: "Overview of Part I"
- notes page: lecture-07 Page 24
- added content: all ink of F005 kept; new red arrow pointing right from "Key: find $e^{At}$"; new handwriting bottom right: $A \to \hat{A}$ and $e^{At} = T^{-1} e^{\hat{A}t} T$ (the final $T$ heavily scribbled; confirmed by the audit).
- legibility: partial

### F008 target 0:59:50, player 0:59:50
- view: slides
- slide title: none (untitled bullet slide)
- notes page: lecture-07 Page 25
- added content: none
- legibility: clear
- slide text (verbatim): bullet "Stability"; sub-bullets "BIBO and internal stability"; "Lyapunov stability"; "Stability of LTI system $\dot{x} = Ax$: check $\lambda(A)$; Lyapunov equation $A^T P + PA = -M$"; "Stability of nonlinear system $\dot{x} = f(x)$ in relation to that of linearzied [sic] system at equilibrium"; "Domain of attraction"; "Global stability"; bullet "Controllability and observability; stabilizability and detectability"; bullet "Kalman decomposition"; bullet "Feedback system design: Pole-placement".

### F009 target 1:00:40, player 1:00:40
- view: slides with ink
- slide title: none (same slide as F008)
- notes page: lecture-07 Page 25
- added content: handwriting at the top: $V(x) = x^T P x$ and $\dot{V} < 0$; a red arrow from near "Lyapunov stability" pointing up and right toward that handwriting; red underline under "$Ax$" (short), red underline under "$\lambda(A)$" (with a mark), red underline under "$A^T P + PA = -M$".
- legibility: clear

### F010 target 1:01:30, player 1:01:30
- view: slides with ink
- slide title: none (same slide as F008)
- notes page: lecture-07 Page 25
- added content: all ink of F009 kept; new handwriting under the nonlinear sub-bullet, right side: $\dot{x} = Ax$ (with bars over $x$ marks, reads "$\dot{\bar{x}} = A\bar{x}$").
- legibility: clear

### F011 target 1:02:00, player 1:02:00
- same as F010

### F012 target 1:02:20, player 1:02:20
- same as F010

### F013 target 1:03:10, player 1:03:10
- same as F010

### F014 target 1:04:00, player 1:04:00
- view: other (recorded screen is blank: right half of the video is solid black, no slide shown)
- slide title: none visible
- notes page: unknown
- added content: none on screen. Left half [324,218,620,388] (camera): both projector screens are blank white; Prof. Xie stands at the lectern, speaking to a student in a green shirt who stands in front of the lectern (student speaking to him, back to camera). Re-checked 2 s later, right half still black.
- legibility: clear
