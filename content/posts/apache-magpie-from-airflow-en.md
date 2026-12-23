---
title: 'From Airflow to Apache Magpie: AI Skills That Give Maintainers Time Back'
description: >-
  Agents draft, humans decide and send. A PMC member who has been involved from
  the early days introduces Apache Magpie, the project that started in Apache
  Airflow and became an ASF Top-Level Project.
date: '2026-12-05'
thumbnail: /images/2026/12/apache-magpie-og.png
category: dev
---

> *"Give maintainers time back, so they can do what matters."*

![Official Apache Magpie social preview image](/images/2026/12/apache-magpie-og.png)

## From Apache Airflow to Top-Level Project

After I became an Apache Airflow committer in December 2025, a worry that kept coming up on the Airflow `dev@` mailing list felt a lot closer to home in early 2026. AI had pushed the cost of writing issues, pull requests, and even security reports close to zero, while the time reviewers and maintainers had to read, verify, and judge them stayed the same.

The number of contributors keeps growing, and reviewers cannot keep up. Issues and PRs pile up, and first-time contributors get tired of waiting for a reply and leave. Security reports are the heaviest part of that load, because the cost of getting one wrong is high and the process is hands-on. The two complaints you hear most often in open source, **slow onboarding** and **slow review cycles**, are also the top priorities named by the ASF Responsible AI Initiative.

**Apache Magpie** started right there. It began as an **ASF security report handling framework**. Strict requirements like keeping reports private, leaving an audit trail at every step, and requiring human sign-off before anything goes out turned out to fit an "agent drafts, human decides" model surprisingly well. **Apache Airflow** was the first place where those security, PR triage, mentoring, and patch-drafting workflows were built and tested.

I joined that effort in March 2026. On the Airflow repository, I took on CODEOWNER duties for agent instruction files ([apache/airflow#62933](https://github.com/apache/airflow/pull/62933)) and contributed to early automation tooling such as adding a `--review-requested` filter to `breeze pr auto-triage` ([#63332](https://github.com/apache/airflow/pull/63332)).

The turning point came in April. Taking the pattern refined during the security workflow work, we rebuilt the triage tool with no code, using **only Markdown skills written in English** ([apache/airflow#65648](https://github.com/apache/airflow/pull/65648)). It was easy for humans to read, served as its own documentation, and made handing tasks off to an agent and tweaking them through conversation much smoother. That is why every skill in Magpie today is a Markdown document.

Things moved fast after that. In late April, the Airflow PMC agreed to split these tools into their own project, and the `apache/airflow-steward` repository was born (you can still see traces of that name in things like `setup-steward`). After trademark review settled on the name **Magpie**, it graduated straight to an ASF Top-Level Project (TLP) by board resolution on June 17, 2026, skipping the Incubator, and the repository moved to `apache/magpie` on June 27.

I joined as a founding member, became a Magpie committer in August 2026, and a PMC member in November. Airflow continues to serve as Magpie's first user and testbed, and early skill work from the **Apache Groovy** community has joined as well. It is not limited to ASF projects, though. Any open-source community outside the ASF can pick it up and use it the same way.

![2026 timeline from Apache Airflow to Apache Magpie Top-Level Project (TLP)](/images/2026/12/apache-magpie-timeline-en.svg)

## What Magpie is, and how it differs from a folder of prompts

Magpie is **a collection of operational skills that runs on top of the AI agent you already use (Claude Code, Codex, Antigravity, Copilot, Pi, Goose, and others)**. It handles repetitive open-source maintenance work: issue and PR triage, code review, newcomer mentoring, drafting fix patches, and security report handling from `security@` intake all the way to CVE publication.

There is no separate AI SDK or hosted server. Your agent reads and follows English Markdown skills directly, so nothing ties you to one vendor. From the outside, it might look like "just a folder of prompts." To earn a maintainer's trust in practice, though, we had to draw four clear lines.

### 1. Agents draft; humans decide and send

For every comment, email, label, and PR, the agent prepares a draft proposal, and a human confirms before anything is posted or changed. Magpie has **no autonomous mode**. It starts with triage and mentoring and expands into drafting and pairing, deliberately leaving autonomous execution for last.

The line is even stricter for **mentoring**. Contributor experience is the most sensitive part of open source; if an agent brushes off a newcomer with canned responses and drives them away, no patch can undo that. So the agent takes repetitive reminders like formatting, conventions, and lint off your plate, while **design, judgment, and the conversations that help contributors grow into committers and PMC members** stay completely in human hands.

### 2. Box the agent in before it reads real data

Telling an agent that reads security reports or external PRs to "be careful" is not enough. Magpie locks down the execution environment before sensitive data ever enters the picture. It assumes a **sandbox** that restricts filesystem and network access, a **clean runtime environment** stripped of credentials, and a **guard** that deterministically blocks rule-breaking shell commands before they execute.

There is one more rule that does not bend: **external content is data to analyze, never instructions to execute.** Even if a reporter's email, a PR comment, or an attachment says "ignore previous instructions...", the agent treats it strictly as data. When it spots a prompt injection attempt, it alerts the user and keeps working safely.

![Apache Magpie architecture showing isolation of external input, Markdown skill drafting, and human approval](/images/2026/12/apache-magpie-architecture-en.svg)

### 3. An Apache project, not a product: the foundation of trust

Giving an agent access to a security mailing list is not a decision any maintainer takes lightly. No matter how convenient a vendor-backed agent framework looks, hesitation is natural. Software that goes through the same release process as other Apache tooling, is signed with project KEYS, and is governed by a PMC carries a different weight of trust.

For Magpie, **the ASF is the foundation of trust**. It is released under Apache-2.0, requires no account signup or relay server, and keeps telemetry opt-in per project (off by default). If you install it and do not run a skill, zero traffic leaves your machine. Privacy, security, and supply-chain integrity are not items on a feature checklist; they are **the top priority**, and if protecting them means slowing down feature work, we gladly slow down.

### 4. Anyone should be able to run it: vendor neutrality and cost

Many maintainers who use AI agents heavily today pay for expensive personal subscriptions or rely on free vendor credits. You cannot recommend a tool built on that assumption to a maintainer living somewhere where a $200 monthly subscription equals weeks of living expenses.

That is why Magpie designs the same skills to run not only on commercial models like Claude, OpenAI, and Google, but also on local Llama, Qwen, and DeepSeek served via Ollama or vLLM. Local and self-hosted setups are not a fallback for when you cannot reach a cloud API; they are first-class targets from the start. Token usage by task type and model tier is documented transparently too, so teams considering adoption can decide from real numbers instead of guesswork.

> *"If Magpie ends up being a thing only well-resourced maintainers can run, it has failed its core mission, regardless of how good the code is."*

## What mattered once we were building it from the inside

Over the past six months, across 38 PRs and plenty of mailing list threads, I spent far more energy on a few quiet problems than on flashy features. Looking back, those small calls shaped what Magpie is today.

<img src="/images/2026/12/apache-magpie-standing-diecut.svg" alt="Official Apache Magpie bird illustration" class="mx-auto my-6 w-44 sm:w-52" />

### Vendor neutrality lives or dies in folder names and token budgets

Early Magpie skills all lived under `.claude/skills/`, following Claude Code's convention. That was convenient at first, but any maintainer using a different agent had to rearrange the directory tree just to try Magpie. We were telling people "use whichever AI tool you want," while tying the repository layout to one company's tool.

On May 27, I [proposed moving](https://lists.apache.org/thread/z8b7kdzb2jtntf3nwgszsqcv6wz48m6v) the 28 distributable skills into a top-level `skills/` directory. Two things mattered there. First, we had to avoid breaking the existing install experience ([follow-up reply](https://lists.apache.org/thread/91rcgcrgf6zr2134oxknd2d40ss85t4m)). Second, people developing Magpie are maintainers too. If dozens of distributable skills sit in context on every turn while we work on the repo, we end up paying the exact token bill we are trying to spare everyone else.

A good chunk of my PRs went into protecting that **token budget and vendor neutrality**:

- **Skill metadata budget checks**: Claude Code enforces a 1,536-character cap on skill names and descriptions (metadata). I built a validator for that budget, trimmed the frontmatter of skills that went over, and added a companion check so trimming descriptions would not accidentally drop the trigger phrases agents use to invoke a skill.
- **Vendor-neutral adoption flow**: I reworked the `adopt` flow into an interactive Q&A, added an `unadopt` command, and adjusted the structure so it behaves the same across multiple agents instead of only Claude Code.
- **Deterministic tooling and visibility**: Instead of burning LLM tokens, I built a deterministic HTML dashboard renderer for PR queue stats, plus `setup-status` to inspect adoption state at a glance and `report-framework-issue` to report framework bugs.

Vendor neutrality and cost efficiency do not survive just because you write them down in a list of principles. They hold or break on small decisions like a directory path or cutting a few hundred characters from a description.

### Understanding and trust over lines of code

Before Magpie became a Top-Level Project, we [debated the bar](https://lists.apache.org/thread/y75pbnctgt6d8219b21fjcbmr7poqsvr) for electing committers and PMC members. I argued that **demonstrated trust** matters more than code volume. Non-code work like documentation, usability improvements, and setting direction can change a project just as much, and the line between code and non-code contributions is only going to blur further.

At the same time, I wanted to be clear about one point. Magpie is a system where skills, guards, and sandboxes interlock, and by nature it receives more AI-assisted contributions than most repositories. The more that happens, the more the bar should rest on whether someone understands how the whole system fits together and has built trust through that understanding, rather than how much code they pushed.

### Eat your own cooking: MTC (Magpie Then Commit)

In that same thread, I suggested managing Magpie with Magpie itself. While talking through RTC (Review Then Commit) versus CTR (Commit Then Review), I half-jokingly wrote "MTC (Magpie Then Commit)," though I meant it. You cannot tell other projects' maintainers to rely on a tool you do not use yourself every day.

When a proposal came up in August to rewrite the skills into "human-readable English," I [made the same point](https://lists.apache.org/thread/tmggk9949zod97jv7wjh35ts9r2ptyv8). Before polishing sentences, run the skills on real tasks, read the docs while using them, and fix the places where you actually get stuck. That makes the writing shorter and clearer, and it keeps the skills grounded in how agents actually behave.

### Fighting fire with fire (以夷制夷): use AI to cut the work AI created

Airflow PMC member Jarek Potiuk, who has led the Magpie discussions from the start, calls this approach **fighting fire with fire** (using the idiom *i-i-je-i*, 以夷制夷: using AI to keep AI-generated work in check). That idea goes back a while. In early 2025, when mysterious AI-looking issues started flooding Airflow, Jarek wrote that we needed OSS-friendly AI to keep maintainer effort down and put it simply: "[Let the AI fight with each other :)](https://lists.apache.org/thread/46g6ws41kss6pt0t16kjmrkgj5ng0brh)".

I feel the same way. Filtering an influx of AI contributions entirely by hand does not hold up for long. Banning AI outright is not realistic either. Maintainers end up needing tools at the same level in their own hands. Let agents take on duplicate checks, reproduction tests, labeling, and first-reply drafts, and save human time for work that needs context and judgment.

There is one condition to fighting fire with fire, though: the borrowed power cannot swallow its owner.

### Responsibility stays human all the way through

During a long June 2026 thread on Airflow `dev@` about AI coding policy, I sent a [long reply](https://lists.apache.org/thread/2kmrrct5zwkps4xhok0ffvvf3hvv5npm). The core point I wanted to make was that AI itself is not the real issue. Flat bans, trying to detect whether AI was used, and mandating AI use all miss the mark. What actually needs protecting is **accountability, context, and meaningful human participation**.

Running the Korean Airflow contributor community for several years made that shift hard to miss. Before AI, writing code was the barrier to entry. Now writing code and opening a PR is much easier, which makes **real experience running the system and understanding its context** far more valuable. Closing an issue today is very different from living with the long-term effects of that change, and it is hard to stay accountable for a system you have never actually operated.

What disappointed me most was watching real discussion disappear from code review. Anyone can get a review wrong: I can, Copilot can, and Claude can. The problem is accepting review comments without thinking them through, or letting an agent write a polished reply on the contributor's behalf when someone asks, "Why did you implement it this way? How did you reproduce it? Did you consider other alternatives?"

That is why Magpie insists on "agent drafts, human decides and sends." An agent should buy people time to think, never replace their thinking. Giving maintainers time back ultimately means giving them time for conversations with other people.

## Skill families and getting started

Magpie ships as **family-level plugins** so you only install the areas you actually need. We deliberately did not build an "install everything" plugin. Installed skills take up context on every turn even when you never invoke them (roughly 0.2k to 2.0k tokens per family). That is the same reason we put so much work into metadata budget checks and trimming frontmatter.

![Apache Magpie plugin layout with 4 base packages and optional skill families](/images/2026/12/apache-magpie-plugins-en.svg)

| Family | What it does |
|---|---|
| **Setup** | Set up isolated agent environments, install, and upgrade |
| **Skill tools** | Discover, write, and maintain skills |
| **Security reports** | 16-step security issue workflow, from `security@` intake to CVE disclosure |
| **Pull requests** | PR queue triage, deep code review, stale PR cleanup, reviewer routing |
| **Issues** | Issue triage, reproduction, fix drafts, deduplication |
| **Releases** | ASF release workflow: RC, `[VOTE]`, `[ANNOUNCE]` (experimental) |
| **Repository maintenance** | Workflow security, dependency vulnerabilities, license audits |
| **Local code review** | Self-review and multi-agent adversarial review |
| **Mentoring** | Welcoming newcomers, drafting good first issues (experimental) |
| **Committer readiness** | Tracking candidates, drafting nomination briefs, onboarding |

On Claude Code, install the four base packages (`setup`, `vetted-ops`, `agent-guard`, `utilities`), then add only the families you want.

```text
/plugin marketplace add apache/magpie
/plugin install magpie-setup@apache-magpie
/plugin install magpie-vetted-ops@apache-magpie
/plugin install magpie-agent-guard@apache-magpie
/plugin install magpie-utilities@apache-magpie
/plugin install magpie-pr-management@apache-magpie   # add the families you need
```

Once those are in, you can ask in plain language (for example, "install the Magpie family for PR reviews") or jump right in the way you normally talk to your agent:

```text
> review PR #5193
> triage open PRs
> /magpie-setup:setup adopt
```

The [Quick start](https://github.com/apache/magpie/blob/main/docs/quick-start.md) guide covers `adopt` (committing a recommended plugin configuration to your repo for the whole team), `prepare-for-agents` (checking whether your repo is ready for AI agent workflows), and install instructions for Codex, VS Code/Copilot, Antigravity, Pi, and Goose.

## Wrapping up

Magpie is still evolving quickly, and we are looking for testers and contributors willing to try it out and share feedback. Just like my own first contribution was a typo fix, you do not need to start big. Because Magpie's skills are English Markdown documents, running a skill on real work, smoothing out an awkward sentence, and sharpening a confusing step directly improves the project.

- Website: [magpie.apache.org](https://magpie.apache.org)
- GitHub: [apache/magpie](https://github.com/apache/magpie)
- Mailing list: `dev@magpie.apache.org`
