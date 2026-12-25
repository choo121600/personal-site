---
title: 'Preparing Open Source for the AI Agent Era: How Apache Magpie Was Born'
description: >-
  Opening issues and PRs now costs almost nothing, while maintainers still have the same 24 hours.
  One year from a skeptical Airflow committer to an Apache Magpie PMC member.
date: '2026-12-20'
thumbnail: /images/2026/12/apache-magpie-og.png
category: dev
---

![Official Apache Magpie artwork](/images/2026/12/apache-magpie-og.png)

It was December 2025, exactly a year ago. After spending my spare time reviewing PRs and building the community, I was fortunate enough to become the first Apache Airflow committer from Korea.

In [my retrospective post](/blog/apache-airflow-first-korean-committer-journey) back then, I wrote:

> My goal was clear: save reviewers' time.

One year later, I am a PMC member of Apache Magpie, a new Top-Level Project that grew out of Apache Airflow. Honestly, if someone had told me a year ago, "Next year you'll be on the PMC of an AI agent project," I probably would have laughed it off.

## I didn't like AI at first

I build AI agent skills now, but when AI tools first showed up, I wasn't really a fan. If anything, reviewing PRs in Airflow only made me more skeptical.

So-called "vibe-coding" PRs with no context, no intent, and no verification kept showing up almost every day. I even saw nearly 20 PRs from a single person get closed as meaningless changes in just two weeks.

Opening each of those PRs, checking the context, and writing a polite rejection comment took real reviewer time. To be honest, there were plenty of times I wasn't even polite and left pretty sharp comments.

Then one question crossed my mind:

> With so many people using these tools, is the tool the problem, or the person using it?

During a long break at the end of 2025, I spent serious time using Codex and Claude Code. That shifted my thinking a bit. Like it or not, the wave was already here.

In the AI agent era, a huge number of people have started using agents. Not just to solve hard engineering problems, but for fun, to bring ideas to life they couldn't build before, for entertainment, or simply to work through a question in their head. People now interact with agents in all kinds of ways.

That wave hit open source directly. The cost of writing an issue, opening a PR, or even filing a security report dropped close to zero. Meanwhile, the time reviewers and maintainers have to read, verify, and judge all of it stayed exactly the same.

Open source already had a sustainability problem, with too much weight resting on a small number of unpaid maintainers. AI magnified that pressure all at once.

## If we can't stop the wave, what do we do?

Do we sit back and watch, or do we try to build an answer? Banning AI isn't going to stop it. Filtering a flood of contributions by hand isn't sustainable either.

So our answer was straightforward: put the same level of tooling in maintainers' hands.

Airflow PMC member Jarek Potiuk calls this approach "fighting fire with fire." Back in early 2025, when mysterious AI-generated issues started showing up in Airflow, he wrote "[Let the AI fight with each other :)](https://lists.apache.org/thread/46g6ws41kss6pt0t16kjmrkgj5ng0brh)" and pointed out the need for open-source-friendly AI tools.

We didn't start with a grand solution. Instead of giving up or blindly accepting the flood, we started solving the problems right in front of us. In March 2026, I joined in with small pieces inside Airflow, like maintaining agent instruction files and automating PR triage.

Then came a big shift in April. Taking the pattern refined for security-report handling, we rebuilt the triage tool with no custom code, using only English Markdown skills.

It worked surprisingly well. Humans can read it easily, it serves as its own documentation, and it's easy to tweak by talking to the agent. That's when it clicked for me:

> Wait, this isn't just an Airflow problem.

The entire open-source ecosystem was facing the same wave.

## A late-night DM on May 5, and Apache Magpie

By late April, the Airflow PMC agreed to split these tools into a separate project, starting under the temporary name `apache/airflow-steward`.

On the night of May 5, 2026, I got a Slack DM from Jarek. He remembered how excited I had been about the early versions in Airflow and asked if I wanted to join as an early collaborator, before the proposal even went to the ASF Board.

Because the plan was to propose a direct-to-TLP project without going through the Incubator, it had to start with ASF Members first. Even so, Jarek was looking for people from day one to help shape the project's name and mission, whether they were ASF Members or not.

I had no reason to hesitate. It looked fun, and I was confident this was the direction things needed to go.

After that, everything moved fast. Following trademark review, we landed on the name Magpie. On June 17, 2026, the ASF Board resolved to make it a Top-Level Project directly. On June 27, the repository moved to `apache/magpie`.

![Timeline from Apache Airflow to Apache Magpie Top-Level Project in 2026](/images/2026/12/apache-magpie-timeline-en.png)

Seeing how quickly it moved told me the ASF also saw maintainer burnout and review bottlenecks in the AI era as urgent problems. And just as we discussed from the very beginning, this isn't meant to stay inside Apache. It's built for the wider open-source ecosystem too.

## What Magpie is, and the principles behind it

In short, Magpie is a collection of operational skills that runs on top of the AI agent you already use (Claude Code, Codex, Antigravity, Copilot, Pi, Goose, and more). It helps with the recurring work of running an open-source project: issue and PR triage, code review, mentoring new contributors, drafting patches, and handling security reports from `security@` intake to CVE disclosure.

There is no separate AI SDK or hosted server. Agents read and follow plain English Markdown skills directly, so you can install only the skill families you need. It treats local models on Ollama or vLLM as first-class citizens alongside commercial models from Anthropic, OpenAI, and Google. Most importantly, it is an Apache project under Apache-2.0, signed with project KEYS, and backed by a PMC. Opening up a security mailing list or repository workflow to an agent is not a decision anyone should take lightly.

Looking back, not trusting AI from the start actually helped shape this tool. After getting burned by sloppy AI PRs, handing a repository over to an autonomous agent was never an option. I didn't want a black box that does its own thing and asks humans to accept the output. It had to be controllable, observable, and reversible.

That is why Magpie has no autonomous mode. Agents draft comments, emails, labels, and PRs, and a human always reviews and approves before anything gets posted or changed. It is the same reason we confine agents inside a sandbox, a clean environment, and command guards before they read sensitive data.

When a long discussion about AI coding policy came up on the Apache Airflow `dev@` mailing list in June 2026, I shared a [similar point](https://lists.apache.org/thread/2kmrrct5zwkps4xhok0ffvvf3hvv5npm): flat bans, trying to detect AI usage, and mandating AI all miss the point. What actually needs protecting is accountability, context, and meaningful human participation. That is the exact same reason Magpie holds the line on "agents draft, humans decide and publish."

![Apache Magpie architecture with isolated input, Markdown skill drafts, and human approval gate](/images/2026/12/apache-magpie-architecture-en.png)

### Enforcing boundaries in structure

Good principles written in a doc don't enforce themselves. So we have been cleaning up tool-specific skill paths, tightening token budgets, and refactoring our core security hook (`agent-guard`).

`agent-guard` originally started as a single file for Claude Code. Over time, it grew to roughly 5,800 lines across 10+ agents, mixing policy logic with per-agent input/output formatting. We split it into a single shared policy engine and thin per-agent adapters under `harnesses/*.py`, pinning every agent's verdicts with CI parity tests so behavior cannot silently drift. Right after the split, adding a new agent took just one 29-line file. ([I wrote a separate deep dive on how agent-guard works and how we split it](/blog/apache-magpie-agent-guard-architecture).)

![agent-guard architecture split into thin per-agent adapters and a single shared policy engine](/images/2026/12/apache-magpie-agent-guard-en.png)

Even smart coding agents miss overall boundaries when they focus on fixing one issue in front of them. Working on Magpie made it clear to me how much software engineering is shifting toward designing deterministic checks that keep agents inside safe boundaries.

Whenever a change touches security boundaries or workflows, we don't quietly merge it inside a PR. We take it to the `dev@` mailing list, gather real-world feedback, and reach consensus first. Keeping humans in the loop applies to how we collaborate, not just to the code.

### Code is cheap. Consensus and trust are expensive.

A recent mailing list discussion with contributors who use other agents really stuck with me. Each agent requires its own paid plan and changes every week, so it is hard for one person to test every harness every day. Real vendor neutrality only holds when people who use each tool daily step in and fix the gaps. Right now, Anthropic is the only AI provider directly sponsoring agent credits for ASF maintainers, so early design naturally leaned toward Claude Code.

In that thread, I quoted a line from an Open Source Summit Japan keynote that stayed with me:

> "Code is cheap. Consensus and trust are expensive."

![Jim Zemlin's keynote at Open Source Summit Japan 2026: "Code is cheap. Consensus and trust are expensive."](/images/2026/12/ossj2026-day1-02.jpg)

As opening a small draft PR gets cheaper, the value of a community that reviews real diffs, builds consensus, and earns trust only grows. In a world flooded with thousands of marketplace skills, Jarek made the same point: the real value of Magpie is 'Apache' Magpie, living up to "Community over code."

### ASF RAI and a wish for real vendor neutrality

There is one more effort worth mentioning here. In April 2026, the Apache Software Foundation officially launched the Responsible AI Initiative (RAI). Its goal is to protect the open-source infrastructure modern AI relies on and help Apache projects use AI transparently and in a vendor-neutral way. That includes helping committers access diverse models and tools, setting security and licensing guidance, and supporting new open-source AI projects like Apache Magpie.

Working on the ground, it's clear that vendor neutrality can't survive on good architecture and maintainer willpower alone. Every model and agent costs money for plans and API usage. If support comes from only one or two providers, open-source workflows naturally tilt in that direction.

Today's AI ecosystem runs on top of countless open-source projects. If we want a genuinely vendor-neutral open-source AI ecosystem, I hope more AI providers actively support neutral initiatives like ASF RAI with funding and model access.

## Committer, and then PMC

Staying involved from the initial proposal through the 0.1.0 release in August 2026, I became a Magpie committer, and in November I joined the PMC.

Everyone has a very different philosophy around AI agents. How you use them and what you value opens up a huge amount of freedom, which brings a strange mix of fear and excitement at the same time.

That is why I genuinely enjoy helping steer a project preparing open source for this wave. There is no textbook for this yet, and figuring out the direction alongside people with different philosophies is just fun.

A year ago, I was just trying to review PRs in my spare time to save reviewers a few minutes. Somehow, I ended up helping build a tool that gives time back to open-source maintainers across the ecosystem.

## Closing thoughts

When AI first appeared, I wasn't a big fan of it. Now I use it a lot, and I'm genuinely excited about where it might go. Still, if I'm being honest, I don't completely trust AI even now.

Even so, when a change is already here, I think it makes more sense to step inside and help steer it rather than avoid it. It may not be the only answer, but because it is being built by people dealing with the problem firsthand, I think it's a pretty meaningful one.

I'm curious to see how far this effort will go by this time next year.

---

## Try Apache Magpie

Magpie ships as modular skill families rather than an "install everything" bundle. That way, unused skills don't sit in context on every turn and burn tokens you don't need to spend.

On Claude Code, install the four base packages and add only the families you want:

```text
/plugin marketplace add apache/magpie
/plugin install magpie-setup@apache-magpie
/plugin install magpie-vetted-ops@apache-magpie
/plugin install magpie-agent-guard@apache-magpie
/plugin install magpie-utilities@apache-magpie
/plugin install magpie-pr-management@apache-magpie   # add only the families you need
```

Once installed, talk to your agent the way you normally do:

```text
> review PR #5193
> triage open PRs
> /magpie-setup:setup adopt
```

Install guides for Codex, VS Code/Copilot, Antigravity, Pi, and Goose are in the [Quick start](https://github.com/apache/magpie/blob/main/docs/quick-start.md) guide.

- Website: [magpie.apache.org](https://magpie.apache.org)
- GitHub: [apache/magpie](https://github.com/apache/magpie)
- Mailing list: `dev@magpie.apache.org`
