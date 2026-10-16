---
course: 26S1 EE7204 Linear Systems
course_part: "Part I (Prof. Xie Lihua, School of EEE)"
content_item: System Modelling Lecture 3: Modelling of Physical Systems
source_pdf: system-modelling-lecture-03-modelling-of-physical-systems.pdf
source_pages: 24
conversion: manual transcription from rendered page images, verified page by page
---

# System Modelling Lecture 3: Modelling of Physical Systems

> Structured transcription of `system-modelling-lecture-03-modelling-of-physical-systems.pdf`. The PDF remains the authoritative source for figures and layout. Figures are described in text; equations are typeset in LaTeX.

## Page 1

### Lecture 3: System Modelling - Modelling of Physical Systems

a) Electrical Systems
   - Series RLC Circuit
   - Parallel RLC Circuits

b) Mechanical and Electromechanical Systems
   - Translational Systems

## Page 2

### a) Electrical Systems

Resistors, inductors and capacitors are the 3 basic electrical elements. The electrical circuits are analyzed by the application of Kirchhoff's voltage and current laws.

Consider the RLC <u>series</u> circuit as shown below:

> **Figure:** Series RLC circuit. Two open input terminals on the left with the input voltage $e$ (arrow pointing up between the terminals). From the top terminal, resistor $R$ and inductor $L$ in series along the top wire, then capacitor $C$ connected down to the bottom wire, which returns to the bottom terminal. A curved arrow inside the loop is labelled $i$ (loop current). The output voltage $v_o$ is marked across the capacitor with an upward arrow on the right.

If we define the voltage $e$ as the input and the charge $q$ ( $= \int i dt$ ) across the capacitor as the output, then the system is described by

$$
L\frac{d^2q}{dt^2} + R\frac{dq}{dt} + \frac{q}{C} = e \tag{1}
$$

## Page 3

Eqn (1) is a 2<sup>nd</sup>-order ODE. Applying Laplace transform, with zero initial conditions, we get

$$
(s^2L + sR + \tfrac{1}{C})Q(s) = E(s)
$$

or

$$
Q(s) = \frac{1}{s^2L + sR + \frac{1}{C}} E(s)
$$

i.e. we have a 2<sup>nd</sup>-order dynamic system.

> **Figure:** Block diagram: $E(s)$ -> block $\frac{1}{s^2L + sR + \frac{1}{C}}$ -> $Q(s)$.

*<u>Exercise</u>: If we define e as the input and i the output, then the 2<sup>nd</sup> order ODE is given by*

$$
L\frac{d^2i}{dt^2} + R\frac{di}{dt} + \frac{i}{C} = \frac{de}{dt}
$$

*Derive the transfer function. (See Appendix 3.1.)*

## Page 4

> **Figure:** Parallel RLC circuit. Two open input terminals on the left with voltage $e$ (arrow pointing up between the terminals). The input current $i$ flows along the top wire (arrow pointing right). Resistor $R$, inductor $L$ and capacitor $C$ are each connected between the top wire and the bottom wire, in parallel. The output voltage $v_o$ is marked with an upward arrow on the right, across the parallel elements.

For a parallel RLC circuit, let $i$ be the input and the magnetic flux in the inductor $\phi$ $(= \int v dt)$ be the output, then the 2<sup>nd</sup> order ODE is

$$
C\frac{d^2\phi}{dt^2} + \frac{1}{R}\frac{d\phi}{dt} + \frac{\phi}{L} = i \tag{2}
$$

In $s$-domain, we have $(s^2C + s\frac{1}{R} + \frac{1}{L})\Phi(s) = I(s)$

$$
\Rightarrow \ \Phi(s) = \frac{1}{(s^2C + s\frac{1}{R} + \frac{1}{L})} I(s)
$$

> **Figure:** Block diagram: $I(s)$ -> block $\frac{1}{s^2C + s\frac{1}{R} + \frac{1}{L}}$ -> $\Phi(s)$.

*<u>Exercise</u>: Derive the transfer function if we define i as the input and $v_o$ the output. The 2<sup>nd</sup> order ODE is given by*

$$
C\frac{d^2v_0}{dt^2} + \frac{1}{R}\frac{dv_o}{dt} + \frac{v_0}{L} = \frac{di}{dt}
$$
<!-- sic: the source mixes the subscripts v_0 and v_o in this equation -->

## Page 5

**<u>Example</u>**: Derive a block diagram representation of the electric circuit given below and obtain the transfer function $V_o(s)/V_i(s)$.

> **Figure:** Two-stage RLC ladder circuit. Open input terminals on the left with input voltage $v_i$ (upward arrow). Top wire: resistor $R_1$ and inductor $L_1$ in series, carrying current $i_1$ (arrow pointing right under $R_1$). Then capacitor $C_1$ from the top wire to the bottom wire; the voltage across $C_1$ is $u$ (upward arrow). Then resistor $R_2$ and inductor $L_2$ in series along the top wire, carrying current $i_2$ (arrow pointing right). Then capacitor $C_2$ from the top wire to the bottom wire. The output voltage $v_o$ is marked with an upward arrow on the right, across $C_2$.

In the $s$-domain, using KVL and KCL, we have:

$$
\begin{aligned}
&V_i(s) = I_1(s)(R_1 + sL_1) + U(s) &&\Rightarrow\quad I_1(s) = \frac{1}{R_1 + sL_1}(V_i(s) - U(s)) \\
&sC_1U(s) = I_1(s) - I_2(s) &&\Rightarrow\quad U(s) = \frac{1}{sC_1}(I_1(s) - I_2(s)) \\
&U(s) = I_2(s)(R_2 + sL_2) + V_o(s) &&\Rightarrow\quad I_2(s) = \frac{1}{R_2 + sL_2}(U(s) - V_o(s)) \\
&sC_2V_o(s) = I_2(s) &&\Rightarrow\quad V_o(s) = \frac{1}{sC_2}I_2(s)
\end{aligned}
$$

<!-- A green right-arrow navigation icon appears at the bottom right of the slide. -->

## Page 6

Thus, a block diagram representation is:

> **Figure:** Block diagram with three summing junctions in cascade. $V_i(s)$ -> summing junction 1 (+) -> block $\frac{1}{sL_1 + R_1}$ -> signal $I_1(s)$ -> summing junction 2 (+) -> block $\frac{1}{sC_1}$ -> signal $U(s)$ -> summing junction 3 (+) -> block $\frac{1}{sL_2 + R_2}$ -> signal $I_2(s)$ -> block $\frac{1}{sC_2}$ -> $V_o(s)$. Feedback connections: from $U(s)$ back to summing junction 1 (-); from $I_2(s)$ over the top back to summing junction 2 (-); from $V_o(s)$ back to summing junction 3 (-). A red dashed box encloses summing junction 3, the blocks $\frac{1}{sL_2 + R_2}$ and $\frac{1}{sC_2}$, and the inner feedback loop from $V_o(s)$.

Simplifying (move take-off point and simplify):

> **Figure:** Simplified block diagram. $V_i(s)$ -> summing junction 1 (+) -> block $\frac{1}{sL_1 + R_1}$ -> signal $I_1(s)$ -> summing junction 2 (+) -> block $\frac{1}{sC_1}$ -> signal $U(s)$ -> block $\frac{1}{sC_2(sL_2 + R_2) + 1}$ -> $V_o(s)$. Feedback connections: from $V_o(s)$ through block $sC_2$ back to summing junction 2 (-); from $U(s)$ back to summing junction 1 (-). A red dashed box encloses summing junction 2, the blocks $\frac{1}{sC_1}$, $\frac{1}{sC_2(sL_2 + R_2) + 1}$ and $sC_2$.

## Page 7

> **Figure:** Block diagram (take-off point moved). $V_i(s)$ -> summing junction 1 (+) -> block $\frac{1}{sL_1 + R_1}$ -> signal $I_1(s)$ -> summing junction 2 (+) -> block $\frac{1}{sC_1}$ -> signal $U(s)$ -> block $\frac{1}{sC_2(sL_2 + R_2) + 1}$ -> $V_o(s)$. Feedback connections: from $V_o(s)$ through block $sC_2$ back to summing junction 2 (-); from $V_o(s)$ through block $sC_2(sL_2 + R_2) + 1$ back to summing junction 1 (-). A red dashed box encloses summing junction 2, the blocks $\frac{1}{sC_1}$, $\frac{1}{sC_2(sL_2 + R_2) + 1}$ and $sC_2$.

> **Figure:** Reduced block diagram. $V_i(s)$ -> summing junction (+) -> block $\frac{1}{sL_1 + R_1}$ -> block $\frac{1}{s^2C_1C_2(sL_2 + R_2) + s(C_1 + C_2)}$ -> $V_o(s)$; feedback from $V_o(s)$ through block $sC_2(sL_2 + R_2) + 1$ back to the summing junction (-).

Thus,

$$
\frac{V_0(s)}{V_i(s)} = \frac{1}{(sL_1 + R_1)(s^2C_1C_2(sL_2 + R_2) + s(C_1 + C_2)) + sC_2(sL_2 + R_2) + 1}
$$
<!-- sic: the numerator is printed as V_0(s) (subscript zero) while the diagrams use V_o(s) -->

## Page 8

### b) Mechanical and Electromechanical Systems

#### (i) *Translational Systems*

**<u>Example</u>**: Consider the mechanical system shown below. It models a car's suspension system. The output of interest is the displacement $x(t)$.

> **Figure:** Mass-spring-damper system. A fixed ceiling (hatched line) at the top. A damper $B$ (dashpot) and a spring $K$ hang side by side from the ceiling and both attach to the top of a mass block labelled M. An external force $F(t)$ acts upward on the bottom of the mass (arrow pointing up). The displacement $x(t)$ is indicated to the right of the mass by an upward arrow from a reference line.

<!-- A green right-arrow navigation icon appears at the right of the slide. -->

The *free-body diagram* of the system given below. (See Appendix 3.2)
(*Q: What about the gravitational force*?)

> **Figure:** Free-body diagram. Mass block labelled M. Two downward force arrows act on its top: $B\frac{dx}{dt}$ (left) and $Kx$ (right). The force $F(t)$ acts upward on its bottom. The displacement $x(t)$ is indicated to the right by an upward arrow from a reference line.

## Page 9

Applying Newton's law, the equation of motion is given by:

$$
M\frac{d^2x}{dt^2} + B\frac{dx}{dt} + Kx = F
$$

We have a 2<sup>nd</sup>-order ODE. In $s$-domain, we have

$$
(s^2M + sB + K)X(s) = F(s)
$$

i.e.

$$
X(s) = \frac{1}{s^2M + sB + K}F(s)
$$

> **Figure:** Block diagram: $F(s)$ -> block $\frac{1}{s^2M + sB + K}$ -> $X(s)$. A green smiley-face icon appears at the bottom right of the slide.

## Page 10

In an electromechanical system, electric current or voltage will be used to effect the actuation of the system to produce the motion.

The first important electromechanical relationship is the effect of electric current on the mechanical motion:

If a current of $i$ amp in a conductor of length $l$ meters is arranged at right angles in a magnetic field of $B_\phi$ tesla, then there is a force on the conductor at right angles to the plane of $i$ and $B_\phi$, with magnitude

$$
F = B_\phi li \quad \text{newtons}
$$

The force $F$ will then produce a motion. The equation is the basis of conversion of electric energy to mechanical work and is called the **law of motors**.

## Page 11

**<u>Example</u>** (Modelling a Loudspeaker): In the following figure, the force on the conductor wound on the bobbin causes the voice coil to move, producing sound. The effects of the air can be modeled as if the cone had equivalent mass $M$ and viscous friction coefficient $B$.

> **Figure:** Two-part loudspeaker drawing. (a) Side view of a loudspeaker in an enclosure: a cone attached to the enclosure through springs labelled "Low force suspension"; at the apex of the cone an E-shaped magnet inside a dashed circle labelled "Electromagnet"; curved sound-wave arcs radiate from the cone; label "Cone". A curved arrow points from the dashed circle to part (b). (b) Enlarged view of the magnet: an E-shaped "Permanent magnet" with pole faces S (top), N (middle) and S (bottom); rows of dots in the gaps between the N pole and the S poles are labelled "Coil"; the coil former around the N pole is labelled "Bobbin"; the cone lines leave from the bobbin, label "Cone". Captions: (a), (b).

If the bobbin has $N$ turns at a radius of $r$ meters, then

$$
l = 2N\pi r
$$

## Page 12

The mechanical equation follows from Newton's laws (assuming spring effect is negligible):

$$
M\ddot{x} + B\dot{x} = F
$$

But $F = B_\phi li.$

In $s$-domain, we have

$$
(s^2M + sB)X(s) = F(s) \ \Rightarrow X(s) = \tfrac{1}{s^2M + sB}F(s)
$$

and

$$
F(s) = (B_\phi l)I(s)
$$

Each of the above represents a subsystem (see Appendix 3.3). They are interconnected to give

> **Figure:** Block diagram: $I(s)$ -> block $B_\phi l$ -> $F(s)$ -> block $\frac{1}{s^2M + sB}$ -> $X(s)$.

$$
\frac{X(s)}{I(s)} = \frac{B_\phi l}{s(sM + B)}
$$

## Page 13

The second important electromechanical relationship is the effect of mechanical motion on electric voltage:

If a conductor of length $l$ meters is moving in a magnetic field of $B_\phi$ tesla at a velocity of $v$ m/s at mutually right angles, an electric voltage is established across the conductor:

$$
e = B_\phi lv \quad \text{volts}
$$

The above expression is called the **law of generators.**

**<u>Example</u>**: The loudspeaker considered earlier is now connected to a driving circuit as shown in the figure below.

> **Figure:** Loudspeaker driving circuit. A single loop: an AC voltage source $v_a$ (+ at top, - at bottom) on the left; resistor $R$ along the top wire, with the loop current $i$ (arrow pointing right); on the right side, the coil inductance $L$ (drawn as an inductor with an iron-core double line) in series with a second AC source $e_{\text{coil}}$ (+ at top, - at bottom), returning along the bottom wire to $v_a$. To the right of the coil, a loudspeaker cone attached through springs to fixed supports at top and bottom; the displacement $x$ of the cone is shown by an arrow pointing right.

## Page 14

We want to derive the differential equations relating the input voltage $v_a$ to the output displacement $x$.

As before, the motion equation is given by

$$
M\ddot{x} + B\dot{x} = F \tag{E1}
$$

with

$$
F = B_\phi li \tag{E2}
$$

The motion with velocity $\dot{x}$ results in a voltage across the coil given by

$$
e_{coil} = B_\phi l\dot{x} \tag{E3}
$$

The equation for the electric circuit is

$$
L\frac{di}{dt} + Ri = v_a - e_{coil} \tag{E4}
$$

## Page 15

Applying Laplace transform to Eqns (E1)-(E4), we have

$$
\begin{aligned}
&(s^2M + sB)X(s) = F(s) \ \Rightarrow \ X(s) = \frac{1}{s^2M + sB}F(s) \\
&F(s) = (B_\phi l)\, I(s) \\
&E_{coil}(s) = (sB_\phi l)X(s) \\
&(sL + R)I(s) = V_a(s) - E_{coil}(s) \ \Rightarrow \ I(s) = \frac{1}{sL + R}(V_a(s) - E_{coil}(s))
\end{aligned}
$$

Each of the above equation represents a sub-system. The required block diagram representation of the system can be obtained by interconnecting these subsystems appropriately. (See Appendix 3.4).

<!-- Two green right-arrow navigation icons appear at the right of the slide. -->

## Page 16

The block diagram representation of the system is given by:

> **Figure:** Block diagram: $V_a(s)$ -> summing junction (+) -> block $\frac{1}{sL + R}$ -> $I(s)$ -> block $B_\phi l$ -> $F(s)$ -> block $\frac{1}{s^2M + sB}$ -> $X(s)$; feedback from $X(s)$ through block $sB_\phi l$, giving $E_{coil}(s)$, back to the summing junction (-).

So, the transfer function between the applied voltage and the loudspeaker displacement is

$$
\frac{X(s)}{V_a(s)} = \frac{B_\phi l}{s[(Ms + B)(Ls + R) + (B_\phi l)^2]}
$$

## Page 17

### <u>Appendix 3.1</u>

Applying Laplace transform on the ODE,

$$
L\frac{d^2i}{dt^2} + R\frac{di}{dt} + \frac{i}{C} = \frac{de}{dt}
$$

Assuming zero initial conditions, we get

$$
(s^2L + sR + \tfrac{1}{C})I(s) = sE(s)
$$

or

$$
\frac{I(s)}{E(s)} = \frac{s}{s^2L + sR + \frac{1}{C}}
$$

i.e. we have

> **Figure:** Block diagram: $E(s)$ -> block $\frac{s}{s^2L + sR + \frac{1}{C}}$ -> $I(s)$.

## Page 18

### <u>Appendix 3.2: Basic Force Components</u>

*Translational systems*

Mass, friction and spring are 3 idealized parameters used in the analysis of mechanical systems.

The symbols and units used are : $x$ [$m$], $M$ [$Kg$], $F$ [$N$], $t$ [$sec$], $B$ [$N/m/sec$], $K$ [$N/m$]

<u>Mass</u>

> **Figure:** A block labelled M pushed from the left by a force $F(t)$ (arrow pointing right into the block). The displacement $x(t)$ is shown above the block by an arrow pointing right from a vertical dotted reference line that rises from the block.

$$
\begin{aligned}
&Force = mass \times acceleration \\
&F = M\frac{d^2x}{dt^2}
\end{aligned}
$$

## Page 19

<u>Damper</u> (viscous friction)

> **Figure:** A damper (dashpot) labelled $B$ with two terminals. The force $F(t)$ is applied to the left terminal (arrow pointing right). The displacement of the left terminal is $x_1(t)$ and of the right terminal is $x_2(t)$, each shown by an arrow pointing right from a reference tick.

$$
\begin{aligned}
&Force = B \times relative\_velocity \\
&F = B\left(\frac{dx_1}{dt} - \frac{dx_2}{dt}\right)
\end{aligned}
$$

where $B$ = viscous friction coefficient.

<u>Spring</u>

> **Figure:** A spring labelled $K$ with two terminals. The force $F(t)$ is applied to the left terminal (arrow pointing right). The displacement of the left terminal is $x_1(t)$ and of the right terminal is $x_2(t)$, each shown by an arrow pointing right from a reference tick.

$$
\begin{aligned}
&Force = K \times elongation\,(compression) \\
&F = K(x_1 - x_2)
\end{aligned}
$$
<!-- sic: "compression" is printed with a gap as "compressio n" -->

where $K$ = spring constant.

## Page 20

### <u>Appendix 3.3</u>

From $X(s) = \frac{1}{s^2M + sB}F(s)$ , we have the following sub-system

> **Figure:** Block diagram: $F(s)$ -> block $\frac{1}{s^2M + sB}$ -> $X(s)$.

From $F(s) = B_\phi lI(s)$, we have

> **Figure:** Block diagram: $I(s)$ -> block $B_\phi l$ -> $F(s)$.

They are inter-connected to give

> **Figure:** Block diagram: $I(s)$ -> block $B_\phi l$ -> $F(s)$ -> block $\frac{1}{s^2M + sB}$ -> $X(s)$.

Hence,

$$
\frac{X(s)}{I(s)} = \frac{B_\phi l}{s(sM + B)}
$$

## Page 21

### <u>Appendix 3.4</u>

From $X(s) = \frac{1}{s^2M + sB}F(s)$ , we have the following sub-system

> **Figure:** Block diagram: $F(s)$ -> block $\frac{1}{s^2M + sB}$ -> $X(s)$.

From $F(s) = B_\phi lI(s)$ , we have

> **Figure:** Block diagram: $I(s)$ -> block $B_\phi l$ -> $F(s)$.

From $E_{coil}(s) = sB_\phi lX(s)$ , we have

> **Figure:** Block diagram drawn right to left: $X(s)$ -> block $sB_\phi l$ -> $E_{coil}(s)$.

## Page 22

From $I(s) = \frac{V_a(s) - E_{coil}(s)}{sL + R}$, we have

> **Figure:** Block diagram: $V_a(s)$ -> summing junction (+) -> block $\frac{1}{sL + R}$ -> $I(s)$; the signal $E_{coil}(s)$ enters the summing junction from below (-).

They are inter-connected to give

> **Figure:** Block diagram: $V_a(s)$ -> summing junction (+) -> block $\frac{1}{sL + R}$ -> $I(s)$ -> block $B_\phi l$ -> $F(s)$ -> block $\frac{1}{s^2M + sB}$ -> $X(s)$; feedback from $X(s)$ through block $sB_\phi l$, giving $E_{coil}(s)$, back to the summing junction (-).

## Page 23

### Summary 3: Modelling of Physical Systems

RL electrical circuit: $L\frac{di}{dt} + Ri = e - e_b$

Translational mechanical system:

$$
M\frac{d^2x}{dt^2} + B\frac{dx}{dt} + Kx = F
$$

Electromechanical systems: Additional coupling between electrical and mechanical systems:

- <u>Law of motor</u>: $F = a_1i$
- <u>Law of generator</u>: $e_b = a_2\dot{x}$

where *F, i, e,* $e_b$, and $\dot{x}$ are force, current, voltage, induced voltage, and velocity, respectively.

## Page 24

### Block Diagram Representation

We can use Laplace transform to transform the equations into $s$-domain. Each equation represents a subsystem.

These subsystems can be connected to form full block diagram representation of the system, e.g.

> **Figure:** Block diagram: $E(s)$ -> summing junction (+) -> block $\frac{1}{sL + R}$ -> $I(s)$ -> block $a_1$ -> $F(s)$ -> block $\frac{1}{s^2M + sB + K}$ -> $X(s)$; feedback from $X(s)$ through block $a_2s$, giving $E_b$, back to the summing junction (-).
