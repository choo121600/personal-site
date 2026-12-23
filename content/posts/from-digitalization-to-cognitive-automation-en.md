---
title: We Are Already at the Threshold of the Fifth Industrial Revolution
description: 'On Agents, Harnesses, and the automation of cognitive loops.'
date: '2026-02-24'
thumbnail: /images/2026/02/thumbnail-1771915957412-tpdiom.jpeg
category: essay
---

The term "Fourth Industrial Revolution" has been around for a long time, yet people still define it differently.  
Some talk about IoT and the cloud; others talk about AI and big data.

I think the next stage has already started.

## The Fourth Industrial Revolution Was About Convergence

Klaus Schwab defined the Fourth Industrial Revolution as the convergence of the physical, digital, and biological domains.

From genome sequencing to nanotechnology,  
from renewable energy to quantum computing,  
it was a massive wave where the physical world, digital systems, and biological domains intersected,  
reshaping industrial structures themselves.

It was an era of "convergence."  
And within that convergence, what got automated was mostly physical labor and repetitive work.

But the shift we are facing right now is not convergence.  
The target of automation itself is moving.

## The Target of Automation Has Changed

"Isn't that just an extension of the Fourth?"  
"Isn't this just more advanced AI?"

Maybe.  
But the point is the shift in what's being automated.

The Fourth Industrial Revolution digitized and automated the physical world.  
The Fifth is different.

The target of automation is shifting to cognitive labor.  
The thinking process itself has started to be externalized, broken down, and delegated.

If the Fourth was digital transformation,  
the Fifth is the automation of cognitive loops.

Whether "Fifth" is the right label doesn't really matter.  
What matters is the fact that automation is moving into cognition.

## Software 3.0: A Shift in the Interface of Thought

In June 2025, at Y Combinator's AI Startup School, Andrej Karpathy divided the evolution of software into three stages:

* Software 1.0 — humans write the code
* Software 2.0 — humans design the model and train weights on data
* Software 3.0 — humans describe the system in natural language

![image.png](/images/2026/02/image-1771907970477-erlw0r.png)

Put simply, Software 3.0 is the era of building systems by saying "do this for me."

Code keeps shrinking,  
weights became software,  
and now prompts are becoming software.

But the essence of Software 3.0 isn't a change in how we code.  
It's a change in the interface of thought.

We are no longer writing instructions for computers;  
we are describing thought processes.

Software is already the foundation of every industry.  
When the way you build that foundation changes, everything stacked on top of it shakes.  
Software 3.0 isn't just a story about developers.

Karpathy says Software 3.0 will eventually absorb both 1.0 and 2.0.

Will it really?

## Reality Isn't That Simple

Optimism from famous people always sounds exaggerated and makes an easy target.  
We've all seen that classic chart with the "Peak of Mount Stupid." People try something briefly, have a bad experience, and start dunking on whoever said it was great.

![image.png](/images/2026/02/image-1771908082030-n9t28z.png)

Why am I defending it like this? Because I used to be the one dunking on it too.

![image.png](/images/2026/02/image-1771910842499-nlbtnn.png)

Because I went through that exact phase myself...

Haven't we all just told ChatGPT "do this for me"?  
If you get lucky, you get a surprisingly accurate answer.  
Most of the time, though, something feels off.  
Leaps in logic, misunderstood context, answers that sound plausible but are wrong.

So people say:  
"It still has a long way to go."

Right. I still had a long way to go.  
Me.

The problem isn't the model.  
The problem is how you handle it.

## Agents Are the Generation of Procedures

A lot of people think of an Agent as basically a chatbot that can automate things.  
But the real difference is this.

Traditional automation looks like:

Input → Fixed logic → Output  
If it fails, it stops.  
Humans design the branching structure.

An Agentic Workflow is different.

Goal → Plan → Execute → Evaluate → Revise → Re-execute

There is a loop here.

Automation is "executing a fixed procedure."  
An Agent is "automating the generation of procedures."

That difference is the core of the Fifth Industrial Revolution.

## Harness: Why Agents Without Structure Fail

One-shot prompts are unstable.  
Riding an uncontrolled horse at full speed is very dangerous.

![e6df6aab65298d8117be2745f0796e9f70d6f3ac.gif](/images/2026/02/e6df6aab65298d8117be2745f0796e9f70d6f3ac-1771910291633-cg8neh.gif)

Let's take an example.

Goal: "Automatically verify the quality of this Pull Request."

A one-shot prompt ends up like this:

> How does this code look?

In a structured system, it looks different:

1. Analyze the PR diff
2. Classify the changed files
3. Run rule-based checks on each file
4. Detect logical flaws with an LLM
5. Check for missing tests
6. Calculate a risk score
7. Re-run the analysis loop if it falls below threshold

What matters here isn't the LLM's intelligence, it's **the verification loop and failure definitions**.

This kind of structure is called a Harness.

A Harness isn't just prompt engineering.  
It's boxing the model inside a structure like this:

* Clear goal definition
* Task decomposition
* Verification of execution results
* Retry strategies on failure
* Tool use
* Context management
* Memory structure
* Sandboxed environment

LLMs are fundamentally stateless.  
A Harness is a structure that artificially gives them state.

You don't trust the model.  
You put the model inside a state machine.

Agents don't fail because they lack intelligence. They fail because they lack structure.  
Agents are probabilistic. Without iteration and verification baked in, they become toys that rely on luck.

A Harness is the craft of placing deterministic structure on top of a probabilistic model.  
Once that structure compounds, quality is driven less by model capability and more by system design.

From that moment on, AI stops being a toy and becomes a system.

## What Gets Cheaper, What Gets More Expensive

Models are increasingly becoming a commodity.  
The major models keep trading the lead, and performance is rapidly leveling up across the board.  
Honestly, I don't care that much about the models themselves. If one falls behind, the market will weed it out.


![image.png](/images/2026/02/image-1771920068977-6qntql.png)


Models becoming a commodity means value shifts somewhere else.

Code and mediocre technical skill are already cheap.  
Even ideas have gotten cheap.

Whenever a new product comes out,  
you can have a model analyze its architecture,  
clone the UI,  
design the API,  
and spin up a lookalike quickly.

Ideas are no longer a durable scarce asset.

So what gets more expensive?

Data and people.

* Real user behavior data
* Failure log data
* Repeated execution histories
* Domain-specific knowledge
* Human verification feedback

That data strengthens the Harness.  
That's where the moat comes from.

In the Fifth Industrial Revolution, competitive advantage isn't about  
"who uses the better model."

It comes down to who ran more executions,  
who accumulated more failures,  
and who designed a tighter verification loop **at a lower cost (in tokens)**.

And one more thing: people.

AI outsources thinking,  
but pointing out blind spots, setting direction,  
and building lasting value  
are still human work.

Alone, you might move faster.  
Together, you are more reliable and go further.

## Illusion and Reality

The news loves sensational framing.  
Headlines claiming engineers at some Big Tech company used LLMs and didn't write a single line of code.


![image.png](/images/2026/02/image-1771915413033-bl2d4n.png)


That kind of doomsday framing distorts the picture.  
Writing code didn't disappear. The job shifted to getting code written.  
If you don't understand code, you can't fully trust the code AI produces.


![i015431885126.gif](/images/2026/02/i015431885126-1771915575608-8h4ksv.gif)


The Fifth Industrial Revolution isn't a revolution that eliminates developers.  
It's a revolution that lifts the developer's role to the meta level.

## So Is It All Positive?

I don't know yet.

Looking at myself right now, having bought both Claude Code 20x and 5x to rotate between them every session window,  
while also paying for Gemini and Codex, the fixed costs are huge.

![image.png](/images/2026/02/image-1771912762600-0gjetl.png)

It feels like I'm living through "Common People" from Black Mirror Season 7.  
A situation where you have to keep subscribing endlessly just to maintain the baseline.  
Somewhere along the way, I ended up stuck on a 5-hour session-reset hamster wheel.  
The stress that comes from that is no joke either.

If automating cognitive labor assumes hundreds of thousands of won a month in subscription fees,  
the gap between people who can afford it and people who can't is bound to widen.  
Access to cognitive tools could become the new dividing line.

## Where Do We Stand?

Right now,  
we are moving from an era of writing code ourselves,  
to an era of getting code written,  
and further still into an era of designing thought.

Maybe this shift is overhyped.

But if it turns out to be right,  
we aren't simply entering an era of automation;  
we are entering an era of designing cognitive systems.

It's time to let go, at least a little,  
of the comforting naivety of saying "it still has a long way to go."