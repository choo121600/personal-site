---
title: 'How I Modernized Airflow E2E Tests... and Broke CI'
description: 'How I went straight from learning Playwright E2E testing to babysitting CI'
date: '2026-03-23'
thumbnail: /images/2026/03/16911eff5b8305cbd-1774309308434-mxz14m.gif
category: dev
---
## It definitely started out light...

UI E2E tests had only recently been introduced to Airflow.
When I first saw the meta issue Rahul put together, my honest reaction was:
> What even is this?


![image.png](/images/2026/03/image-1774306798171-4pmj2l.png)


I had never used Playwright before and didn't have much E2E testing experience either,
so I grabbed a related issue thinking it would be a casual way to learn.


![image.png](/images/2026/03/image-1774306818059-12pmr2.png)



## Starting light, then going a bit deeper

At first I just meant to knock out a single issue, but as I poked around, I noticed hardly anyone was looking after this area.

Rahul was basically the only maintainer handling it,
so I thought, "I should really lend a hand here," and started joining in on reviews now and then.
Honestly, it was pretty fun, lol.


![image.png](/images/2026/03/image-1774306831979-sh3ksu.png)


Naturally, I kept spending more time in the E2E tests, and then...

## Wait a second... something feels off...


![image.png](/images/2026/03/image-1774306838754-by9rgj.png)


As I dug in, a few strange things started jumping out at me:

* Tests pass in CI, fail locally
* Run multiple browsers at the same time and everything fails
* Every test is written in a completely different style
* Lots of patterns that Playwright explicitly discourages

That's when I started getting a bad feeling.

> Uh oh... this isn't right.

## Better fix it now than later!

They say the best time to start is when you think it's already too late.

I had a gut feeling that leaving things like this would blow up into a much bigger mess down the road,
so I opened a Meta issue to standardize our test patterns and shared it on the mailing list as a contribution opportunity.


![image.png](/images/2026/03/image-1774306854325-zsa3zq.png)


https://github.com/apache/airflow/issues/59028

Luckily, a ton of people pitched in,
and I got to meet a lot of new contributors along the way.

Things went more smoothly than I expected.

![image.png](/images/2026/03/image-1774306862814-tne5qe.png)


Once I got the hang of it, skimming and reviewing PRs on my phone on the commute home was actually really enjoyable.

## Suddenly, everything blew up in CI!

One day, when everything seemed to be going great, all the E2E tests in CI suddenly exploded.


Not just one or two.
**Mysterious failures started popping up all over the test suite.**
A full-blown tsunami of CI failures was rolling in.

![image.png](/images/2026/03/image-1774306883712-oryepw.png)

Failure logs started flooding the internal-airflow-ci-cd channel,
and the mentions just wouldn't stop.

![image.png](/images/2026/03/image-1774306892489-81nbnp.png)

I was out grabbing dinner at the time.
Slack kept buzzing, so I opened it thinking "what's going on?" and saw the carnage.

![image.png](/images/2026/03/image-1774306927553-9dply5.png)


> Oh...
> I'm screwed. The day has finally come.

Looking back, stripping out `networkidle`
exposed every problem that had been hiding underneath, all at once.

This wasn't just a handful of broken tests.
**The entire test infrastructure was wobbling.**

## Stop the bleeding with emergency patches...

![image.png](/images/2026/03/image-1774306909758-yb34uv.png)

Rahul and I fired off emergency patches...
and even Jarek jumped in to help patch things up.

Problem was, every time we plugged one hole, another leak burst open somewhere else.
More and more CI runs just kept failing..

![image.png](/images/2026/03/image-1774306949737-t1hp4h.png)

In the end, we made the pragmatic call.

> Disable the failing tests for now

We had to get CI breathing again first.
It was a bit of a band-aid, sure, but at that moment it was the best move we had.


## Hunting down the real root cause

Over the weekend, I sat down and calmly tore the whole thing apart.

![FJA6KrOr7fxh486vVcTUoMP0W-J1zVsrJdqAtbZvHG4wE7O7eBiM7tXpGm2C6x6_8wc9_6kmSbKinEx3cWAuyQ.gif](/images/2026/03/FJA6KrOr7fxh486vVcTUoMP0W-J1zVsrJdqAtbZvHG4wE7O7eBiM7tXpGm2C6x6_8wc9_6kmSbKinEx3cWAuyQ-1774309234501-h662wk.gif)

Short version:
it wasn't a single bug.

Multiple structural problems had been piled on top of each other, merely hidden behind `networkidle`.
The moment we pulled that cover off, everything blew up together.

![16911eff5b8305cbd.gif](/images/2026/03/16911eff5b8305cbd-1774309308434-mxz14m.gif)

There were four main culprits.

### 1. Shared State (the nastiest one)

Multiple tests were sharing state on the same Dag.

When tests run in parallel,
they overwrite each other's state and collide.

When creating test data, the code actually looked like this:

```typescript
`e2e_var_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 8)}`
`delete_test_${Date.now()}`
`test_pool_${Date.now()}`
```

If multiple Playwright workers run at the same time, they can fire in the same millisecond and collide on IDs.
→ If you got lucky and tests happened to run sequentially, they might pass. Otherwise, they failed.

### 2. Setting up test data through the UI

In `beforeAll`, tests were creating data directly through the UI.

```typescript
await variablesPage.addButton.click();
await page.getByLabel(/key/i).fill(variable.key);
await page.getByRole("button", { name: /save/i }).click();
```

It's slow, sensitive to loading timing, and breaks easily in CI.

The fact that `test.setTimeout(420_000)` — a 7-minute timeout — was sitting there
was a battle scar from trying to defend against that flakiness.

At that point, it was less "testing" and more "praying" 🥲

## 3. The waitForResponse / networkidle pattern

```typescript
const responsePromise = this.page.waitForResponse(
  (resp) => resp.url().includes("/api/v2/dags") && resp.status() === 200
);

await this.navigateTo(url);
await responsePromise;
```

The Airflow UI is an SPA that polls periodically using React Query's `refetchInterval`.
Waiting for "one specific API response" in that kind of environment is inherently flaky.

- You can miss a response that already fired
- You can accidentally catch the wrong polling response
- Or you can just time out

### 4. No isolation between tests

- Tests didn't clean up the data they created
- Leftover data from earlier runs bled into later tests

As a result, things like row count assertions failed at random.

## How I fixed it

This wasn't a simple bug fix; it was a redesign of the test infrastructure.
In total, I refactored 41 files and roughly 4,000 lines of code.

One extra thing I had to be careful about was not stepping on the scope of folks who were already working on items from the Meta issue.
That was a pretty tricky tightrope to walk.

### 1. uniqueRunId() — Worker-safe ID generation

```typescript
import { randomUUID } from "node:crypto";

export function uniqueRunId(prefix: string): string {
  return `${prefix}_${randomUUID().slice(0, 8)}`;
}
```

Switching to `crypto.randomUUID()` eliminates collision risk.
Unlike the old `Date.now()` + `Math.random()` combo, it stays safe under parallel execution.

### 2. API-based setup (UI is only for verification)


```typescript
await apiCreateVariable(authenticatedRequest, {
  key: variable.key,
  value: variable.value,
});
```

I split responsibilities so data creation goes through the API and the UI only handles verification.
→ Faster and way more stable.

### 3. Custom Playwright Fixture

```typescript
authenticatedRequest: [
  async ({ playwright }, use) => {
    const ctx = await playwright.request.newContext({
      baseURL: testConfig.connection.baseUrl,
      storageState: AUTH_FILE,
    });

    await use(ctx);
    await ctx.dispose();
  },
  { scope: "worker" },
];
```

This provides a per-worker authenticated context and disposes of it automatically when tests finish.

### 4. Removing most waitForResponse calls → retry-based waiting

I replaced the pattern of betting on a single response with a `toPass` pattern that retries until it succeeds.

```typescript
await expect(async () => {
  const response = await request.post(
    `${baseUrl}/api/v2/dags/${dagId}/dagRuns`,
    {
      data: {
        dag_run_id: dagRunId,
        logical_date: logicalDate,
        note: "e2e test",
      },
      headers: { "Content-Type": "application/json" },
      timeout: 30_000,
    },
  );

  if (response.status() !== 409 && !response.ok()) {
    throw new Error(`DAG run trigger failed (${response.status()})`);
  }
}).toPass({ intervals: [2000, 3000, 5000], timeout: 60_000 });
```

Not "one response," but "until it succeeds." That difference is what brought the stability.

### 5. Cleaning up data after tests

```typescript
test.afterAll(async ({ authenticatedRequest }) => {
  for (const runId of createdRunIds) {
    await apiDeleteDagRun(authenticatedRequest, testDagId, runId)
      .catch(() => undefined);
  }
});
```

Each test cleans up its own data, giving us full isolation between tests.

## Results

The biggest difference I felt day to day was this:

> Now, when something fails, I actually know why.

Before:
- Random failures
- Impossible to reproduce
- Defensive code like 7-minute timeouts

After:
- Clear reasons when a test fails
- Stable under parallel execution
- Faster setup

![image.png](/images/2026/03/image-1774310501859-eihoy4.png)

Tests that used to need multiple reruns just to pass now go green on the first try.
And we were able to turn every single disabled test back on.


![image.png](/images/2026/05/image-1778477129789-nag4o4.png)


Best of all,
we actually managed to wrap up the Meta issue that so many contributors had worked on together.

## Wrapping up

It started with a simple "what even is this?"
and turned into a great chance to tear down and rebuild a real test infrastructure from the ground up.

Was it stressful at times? Sure. Was it fun? Oh yeah, lol.
I guess the real joy of software engineering is yelling "code red!" and figuring it out on the fly.

With how fast AI has been moving lately, I've sometimes wondered if software development itself will lose some of its fun and push me toward a different hobby. At least for now, moments like this prove the fun is still very much there.
