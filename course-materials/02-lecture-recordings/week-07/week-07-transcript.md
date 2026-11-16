---
course: 26S1 EE7204 Linear Systems
course_part: "Part I (Prof. Xie Lihua, School of EEE)"
content_item: "Week 7 lecture recording (22 September 2026), 0:54 to 1:04: cleaned transcript"
source: week-07-captions.json (Media Gallery caption attachment of "26S1-EE7204-Week 7")
conversion: automatic captions cleaned block by block by an extraction pass; the main session then compared every block with the raw captions and returned to the raw words the changes they do not support (low-confidence marks restored in the remarks at 0:58, 1:01:40 and 1:02:17, and spoken symbols rebuilt in blocks 2 and 4 removed); no independent audit of the transcript
---

# Week 7 lecture recording (0:54 to 1:04): cleaned transcript

> Prof. Xie's summary of Part I, the assignment notice and the start of Quiz 1, as spoken, from the automatic captions in [week-07-captions.json](week-07-captions.json), in 2-minute blocks with the recording time. Clear misrecognitions are corrected using the course vocabulary; doubtful words are marked `[word?]`, and in statements about the exam, the quiz and the assignment every low-confidence word keeps its mark. Mean caption confidence in this range is 59, with 30% of the words below 50, so check a line against the recording before relying on its exact wording. The slides on screen are listed in [week-07-screen.md](week-07-screen.md).

## [0:54:00 - 0:56:00]

And then observability will enable you to design a [Kalman?] filter to estimate the state, you always needed in practical system, practical system here. Okay. That is about all for my first part here.

Now let me just summarize the key point, which I require you to have a good understanding and to be able to handle, this will be covered in exam, [right?]

First of all, we talk about the representation of a linear system here. I focus here on linear system. We know system here can be represented by differential equation, right. Of course, for linear time [n?] will be ODE, and can also be represented by the [impulse?] response, [impulse?] response. And it can be represented by transfer function. Then can be represented by state space representation.

Basically what you can see here is [two?] here. If you want to only see system from [input-output?] point of view, I don't want to know what the inside is, the impulse response function, this representation. If you want to see the internal property then in this case, you'll come to the state space representation here. Okay.

Then from ODE, from transfer function, how to obtain a state space representation, reversely if you are given a state space here, how do I calculate the transfer function. Then we have linearization. Most systems here are nonlinear, and we want to

## [0:56:01 - 0:58:00]

analyze and design the system, but nonlinear system typically involved, but we have a lot of tool for linear system. We have [work?] [out?] [with?] [we?] [do?] [iniz?] certain operating point. So basically, in this case, A here, basically you take a partial derivative of, and you set x and u here to be the [operating?] point, right. Let's say operating point $x_0$, $u_0$, right. Then B here, you will be the partial, partial $u$, and then you set x and u to be at operating point. You do linearization, right.

If we don't have a [input?], which we call autonomous system, right. So in this case, we have state equation, then you need to know what the concept about the equilibrium point, right. Equilibrium point basically means [stationary?] point, so that x equal to zero, [B?] [F?] x equal to zero means [X?] equal to zero, system [will?] stop here. You will not change [by?] [e?]. You need to know how to work out the equilibrium point. Equilibrium point basically, you set this equal to zero, you work out equilibrium point, right. Okay.

Given the equilibrium point, how to do the linearization, which is simple. You just work out the equilibrium point and then you work out the partial derivative of $f$ with respect to $x$. This is linearization.

Then we talk about state space solution. Again, I just focus on the linear time invariant system. Given the linear time invariant system, we know the solution of the state is equal to zero input response, this part here is totally due to the initial state. And then this part here,

## [0:58:00 - 0:59:59]

we call zero state response, right? So it's totally due to the input, right, input. Okay. So the key is to find the state transition matrix $e^{At}$, right. And we have a three method here to find the $e^{At}$. I need to emphasize here. If you ask to find a linear transformation to transform A into diagonal [Jordan?] form, then in this case, you need to work out the eigenvalue and eigenvector and generalized eigenvector, to form the transformation matrix T, and then from there, you work out what the $e^{At}$, which give $e^{At}$ here is equal to t [inverse?] A T and E, [s?] t here. You need to work out that.

If you I mean, if I did not specify to use linear [transformation?], you may use [a?] [Laplace?] [inversion?] form, [et?] [on?] if [you?] [quiz?], if I did not specify, you just use the [Laplace?] [inversion?] form to do it, which sometimes can be easier.

Then we talk about stability, and there are two concepts here, one is the bounded input bounded output stability. Basically because it means that given the bounded input, the output will be bounded, and the other is internal stability. We say internal stability implies bounded input bounded output stability. But the reverse may not be true. You can see that. If you have a zero pole cancellation here, if the pole happened to be unstable, then you will not be

## [1:00:00 - 1:02:00]

stable [in.?] But [it?] will be.

Then we talk about the Lyapunov stability. The key here is to [construct?] the [cont?] energy function here. And you [along?] [the?] [star?] we show [that?] [derivative?] [of?] [here?] [is?] negative. Then in this case, we can have the stability. For linear time [invariant?] system here, for this system here to determine the stability, we can just check the eigenvalue. Or we can use the [Lyapunov?] equation here which says, given any positive [definite?] [matrix?], this [p?] equation must have a positive definite solution P, if A is stable. Okay. This is a Lyapunov stability.

Then we talk about stability of nonlinear system in terms of linearized system. Remember, for this nonlinear system, if I do the linearization to get that linearized system. Linearized system at the equilibrium point, we get linearized system here is [le?] one here. If the linearized system is stable, then the original system is locally exponentially stable. If the linearized system is unstable, the original nonlinear system is unstable. But if the system here has eigenvalue with the imaginary axis, real part equal to zero, then, we cannot determine. Cannot determine. Okay.

We also talk about domain of attraction, global stability, which [you?] take a look [at?] the example.

Of course, the key concept here is the controllability and observability. You need to be able to determine whether the system is controllable and observable and then understand the concept of stabilizability and detectability. If the system is not controllable,

## [1:02:00 - 1:04:00]

you are able to find [linear?] transformation to transform into decompose into controllable part and uncontrollable part. If the system is not observable, you're able to find the transformation to decompose into [observable?] part and [unobservable?] part. Okay.

And last part [is?] [just?] take [a?] [look.?] [Okay.?] [Just?] take [a?] [look.?] [Okay.?] Any question [for?] [this?]

The assignment [I?] [already?] posed in the [line?] [already,?] you can take a look. I'll give you one month. I should be [born?] [out?] to complete the assignment. I [don't?] I don't want the [sort?] [covey.?] You need to [hand?] in hand in the [heart?] [covey,?] [right?] Okay [to?] my office, [right?] [20th?] of October.

Any question do you have? If not, I I okay. I need you to leave them space between [US.?] Okay. And this is a [co?] [close?] [boot?] [quiz.?] Okay. So you take everything, put everything out [of?] the node and into your bag. [Pan?] and if you need a calculator, calculator you don't really need, but you just [leave?] a calculator. Okay. Yeah. Yeah.

If you want to go to the [rest?] room I [will?] start at [seven?] [I?] [74740.?] Okay. You're going to take a break, take a break, come back. [745.?] Okay. [745.?] 30 [minutes?]

## [1:04:01 - 1:04:14]

8815. Maybe you all go out, [then?] I can distribute the paper, [then?] you come back. Okay. You can go go out, come back later.
