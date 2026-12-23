---
title: 'Building a Security Hook You Can Actually Trust: Apache Magpie agent-guard'
description: >-
  Prompt rules drift as context grows. How agent-guard intercepts risky shell commands before they run,
  and how we made it vendor-neutral across every AI agent.
date: '2026-12-21'
thumbnail: /images/2026/12/apache-magpie-og.png
category: dev
---

## Why agent-guard exists

When working with AI agents, most teams put rules in `AGENTS.md` or `SKILL.md`. Things like "don't mention unreleased security vulnerabilities (CVE IDs) in public PRs" or "don't post comments without asking."

In practice, models don't always keep following those rules all the way through a session. After dozens of tool calls and a context compaction, early instructions easily drift out of focus. Persuasive text inside an issue body or PR comment can pull the model off course too.

For a style preference, "follows it most of the time" is good enough. For leaking an unreleased CVE ID to a public repository, one slip can't be undone. That is why Apache Magpie doesn't rely on prompts alone for hard rules. It puts a deterministic shell-command hook called `agent-guard` in front of execution.

## What happens when you press Enter

When you type a prompt and hit Enter, the model generates a shell tool call like `git commit`. Normally, that command runs right away. With `agent-guard` attached, one extra check happens before anything hits the shell.

![End-to-end flow from pressing Enter through the PreToolUse hook, agent-guard pipeline, and allow/ask/deny outcomes](/images/2026/12/apache-magpie-agent-guard-flow-en.svg)

The flow has three steps:

1. Hook intercepts the call: Right before the agent hands a command to `bash` or `zsh`, its `PreToolUse` hook launches `agent-guard`. The adapter checks whether it's a shell tool call and passes the command and working directory to the shared engine.
2. Engine inspects the command: It splits compound commands like `&&` and pipes using real shell rules. Ordinary commands like `ls` or `pytest` pass straight through on a Fast Path, while sensitive ones like `git` or `gh` run through the guard rules. Commands that can't be parsed are blocked instead of guessed.
3. Verdict returned: On `allow`, the shell command finally runs. On `ask`, the user sees an approval prompt in the terminal. On `deny`, the command is blocked using the agent's own hook format.

On Claude Code and Codex, a denied command looks like this (Codex hooks don't support `ask`, so commands that need confirmation also fall back to `deny`):

```json
{
  "hookSpecificOutput": {
    "hookEventName": "PreToolUse",
    "permissionDecision": "deny",
    "permissionDecisionReason": "agent-guard[commit-trailer]: use Generated-by instead of Co-Authored-By ..."
  }
}
```

Antigravity expects a shorter JSON payload instead, while agents like Kiro and OpenCode write the reason to `stderr` and exit with code `2`:

```json
{
  "decision": "deny",
  "reason": "agent-guard[commit-trailer]: use Generated-by instead of Co-Authored-By ..."
}
```

A blocked command never runs in the OS shell. Instead, the denial reason and the exact fix are returned to the model as an error, so the model corrects the command and tries again.

This is separate from an OS sandbox. A sandbox limits what files and network endpoints a command can reach after it starts. `agent-guard` decides whether the command should run at all before it starts. Whether a bad command came from prompt injection or an honest mistake, it shows up as the same shell call and gets caught by the same rules.

## Why agent-guard has to be vendor-neutral

Not every open-source maintainer uses the same AI agent. Some use Claude Code, while others use Codex, Antigravity, Copilot CLI, or Kiro. And the agent ecosystem itself keeps changing every few months.

If the security guard is tied to a single agent, or runs full checks on one agent and partial checks on another, your security boundary changes depending on which tool you pick. Whatever agent you use, you should be able to rely on the same baseline protections.

## Splitting a 5,800-line hook into a shared engine and adapters

`agent-guard` originally started as a single file for Claude Code. Over time, support grew past 10 agents. Because every new agent was added to the same file, it eventually grew to around 5,800 lines.

Policy logic (what to block) and per-agent adapter code (how to parse JSON input and format replies) were tangled together. Fixing one agent meant editing the file every agent depended on, PR diffs couldn't clearly show whether policy or formatting was changing, and a few security checks only lived inside the Claude Code adapter.

> If we add a few more agents like this, nobody will want to touch this file.

So in [#2639](https://github.com/apache/magpie/issues/2639), we split it into a single shared policy engine and thin per-agent adapters under `harnesses/*.py` ([mailing list thread](https://lists.apache.org/thread.html/t213lkmbnxz5r4p8fon8ox93hmrrf3xh)).

![agent-guard architecture split into thin per-agent adapters and a single shared policy engine](/images/2026/12/apache-magpie-agent-guard-en.svg)

Because this is a security boundary, accidentally loosening a rule during refactoring would be a real incident. We broke the work into four steps without changing existing behavior:

- Added a CI parity test pinning every agent's verdicts into a single table before moving any code, so later PRs couldn't silently alter behavior
- Unified every adapter behind a single `evaluate()` entry point (agents that cannot prompt the user fall back to `deny`)
- Switched from copying a single script file to running as a package (`-m agent_guard`)
- Moved each agent adapter into `harnesses/` (removing roughly 1,100 lines from the engine)

Right after the split, adding a new agent (Freehand, [#3014](https://github.com/apache/magpie/pull/3014)) took just one 29-line file delegating to an existing transport. Claude Code is now one adapter among many, and the engine doesn't know or care which vendor is calling it.

## Wrapping up

Vendor neutrality doesn't hold just because you write it down in documentation. By splitting the engine into a shared core and thin per-agent adapters, Magpie now enforces vendor neutrality in code so every agent goes through the same checks.

No matter how good AI agents get, they still slip up on rules when focused on a task right in front of them. I'd rather enforce hard boundaries in code than hope a prompt keeps working. Combining `agent-guard` with OS sandboxing and human approval gates is how Magpie keeps raising the bar for using agents you can actually trust.

If you maintain an open-source project and want to cut down the repetitive work around issues, PRs, and security reports, give Apache Magpie a try. It plugs right into the AI agent you already use.

- Repository: [apache/magpie](https://github.com/apache/magpie)
- Docs: [tools/agent-guard/README.md](https://github.com/apache/magpie/blob/main/tools/agent-guard/README.md)
- `agent-guard` restructuring thread: [lists.apache.org](https://lists.apache.org/thread.html/t213lkmbnxz5r4p8fon8ox93hmrrf3xh)
