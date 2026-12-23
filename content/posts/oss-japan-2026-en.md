---
title: 'Airflow Korea User Group: Open Source Summit Japan 2026 Trip Report'
description: >-
  Three nights and four days in Tokyo, kicking off with a wrong-way subway ride
  and a missing Suica card, packed with key AI agent sessions, yellowtail
  shabu-shabu with Wei, and monjayaki in Tsukishima.
date: '2026-12-10'
thumbnail: /images/2026/12/ossj2026-day3-01.jpg
category: travel
---

I went to **Open Source Summit Japan 2026** in Tokyo with Noeun and Junwon, my fellow organizers from the Airflow Korea User Group. After PyCon Taiwan, this is our second overseas trip together.

The conference ran from December 7 to 9 at **Toranomon Hills Forum** in Tokyo, co-located with Automotive Linux Summit and Embedded Linux Conference Asia. With everything I've been doing lately on Airflow and Apache Magpie, I definitely needed to catch the AI agent sessions, though there was no way I was going all the way to Tokyo just to study. Here is the log of our three nights and four days of sessions by day and eating our way around Tokyo by night.

---

## Day 0: Wrong-Way Subway, the Missing Suica Scare, and Wagyu Ramen

![Boarding gate 34 at Gimpo Airport for Haneda](/images/2026/12/ossj2026-day0-01.jpg)

It all started with the 9 a.m. KE2101 flight out of Gimpo Airport. Getting to the airport first thing in the morning is rough every single time.

![Photo taken right after arriving at Haneda Airport, with Noeun visible in the distance](/images/2026/12/ossj2026-day0-12.jpg)

Right after landing at Haneda, I snapped a quick photo to show where I was before heading to the restroom. Only later did I realize Noeun was right there in the background. haha

![Noeun buying a Suica card at Haneda Airport](/images/2026/12/ossj2026-day0-02.jpg)

Anyway, I met up with Noeun, who had arrived earlier. She picked up a fresh Suica card at the airport, and I decided to get through the trip using an ICOCA card borrowed from a friend.

That's when a weird jinx kicked in. During PyCon Taiwan, Noeun and I got on the subway going the wrong direction on our way from the airport to the hotel. And sure enough, in Tokyo, the two of us hopped onto a wrong-way train again. haha

![Inside the Tokyo subway car we boarded going the wrong direction](/images/2026/12/ossj2026-day0-04.jpg)

Thankfully we realized after just one stop, scrambled off, and transferred. That wasn't the end of it, though. Right in front of the ticket gate, Noeun suddenly froze and started opening her suitcase. Somehow, in the span of one stop, she had lost the brand-new Suica card she just bought.

![Noeun rummaging through her suitcase at the ticket gate looking for her Suica card](/images/2026/12/ossj2026-day0-03.jpg)

After digging through her bags for a while, it turned out to be tucked neatly inside her back pocket. Oh well.
Even our second overseas trip got off to a rocky start, so at this point I guess this is just our style.

We somehow dropped our bags at the hotel and headed out around 2:30 p.m. for a late lunch.

![Tojinai katsudon for late lunch](/images/2026/12/ossj2026-day0-05.jpg)

Our first meal was **tojinai katsudon**, where the pork cutlet isn't smothered in egg so the crunch stays intact.
Just like the line printed inside the bowl ("Katsudon makes people happy"), biting into that thick, crispy cutlet while starving hit so good.
That was the moment it finally felt real that we were in Tokyo.

![Dragon Quest slime steamed bun spotted at a convenience store](/images/2026/12/ossj2026-day0-06.jpg)

On the walk back, I snapped a photo of a slime steamed bun staring pitifully out from a convenience store steamer.

![Harry Potter owl statue on the streets of Akasaka](/images/2026/12/ossj2026-day0-11.jpg)

We passed a Harry Potter owl statue walking through Akasaka, got back to the hotel, and I figured I'd close my eyes for a bit before Junwon arrived. When I woke up, it was 8 p.m. That wasn't a nap; I just passed out cold.

Noeun had a bit of a cold coming on and stayed back to rest, so Junwon and I headed out for ramen.

![Exterior of Ramen Mozu in Akasaka](/images/2026/12/ossj2026-day0-07.jpg)

We went to **Ramen Mozu** (RAMEN 百舌鳥 MOZU) in Akasaka.

![Wagyu ramen ordered at Ramen Mozu in Akasaka](/images/2026/12/ossj2026-day0-08.jpg)

It was our first night in Japan, so no reason to hold back. I ordered the most expensive thing on the menu: the **wagyu ramen**. Rich soy sauce broth, tender wagyu, and a soft-boiled egg made for a super satisfying bowl.

![Jersey milk pudding picked up on the way back to the hotel](/images/2026/12/ossj2026-day0-10.jpg)

On the way back, I grabbed some yuzu juice for Noeun and a Jersey milk pudding from the convenience store for myself to wrap up Day 0.

---

## Day 1: Code Is Cheap Now, Afternoon Sessions, and Yellowtail Shabu-Shabu

![Main keynote hall at Open Source Summit Japan 2026](/images/2026/12/ossj2026-day1-01.jpg)

First full day of the conference. We clocked in at Toranomon Hills Forum in the morning. Probably because the automotive Linux and embedded summits were running alongside it, the main hall was huge and packed.

### Morning Keynotes: What AI Can't Generate, and the Harness Game

![Linux Foundation Jim Zemlin keynote - Code is cheap. Consensus and trust are expensive.](/images/2026/12/ossj2026-day1-02.jpg)

Opening keynote was **Jim Zemlin** from the Linux Foundation. One line on the screen hit pretty hard:

> "Code is cheap. Consensus and trust are expensive."

(Coming from the Linux crowd that gave us "Talk is cheap. Show me the code.", hearing "Code is cheap" now is wild.)

AI has driven the cost of churning out code straight to the floor, yet getting people with competing interests to agree on a shared standard and stand behind it is still squarely a human job.

![Slide listing six things AI cannot generate](/images/2026/12/ossj2026-day1-03.jpg)

The stat that stung most on the following "Six things AI cannot generate" slide was that **1 in every 4 incoming PRs these days is low-quality AI output**. Since I spend my days triaging PRs and trying to ease review load on Airflow and Apache Magpie, that hit way too close to home. It laid out clearly why humans still need to own consensus, neutral governance, reviews, and signed-off accountability.

![Google Cloud Kaz Sato keynote - The Open Agent Stack](/images/2026/12/ossj2026-day1-04.jpg)

Next up, Google Cloud's **Kaz Sato** talked about *The Open Agent Stack* and made the point that agents are really a **harness** game rather than just a model game. Laying out the overall flow as a deterministic graph like **ADK 2.0** and only calling the LLM where reasoning is actually needed helps both block prompt injection and save tokens. He even pulled off a clean live demo of agents from different frameworks collaborating via MCP, A2A, and Agent Skills.

### Booth Walks and Favorite Sessions

![Fruit cups and snacks served during the conference break](/images/2026/12/ossj2026-day1-16.jpg)

![Panasonic Automotive Trout SDV demo board at the Automotive Grade Linux booth](/images/2026/12/ossj2026-day1-05.jpg)

During the break after the keynotes, we grabbed some fruit cups and snacks and wandered the booths. With Automotive Linux Summit co-located, there were plenty of fun hardware demos like Panasonic Automotive showing the AGL stack running on actual in-car displays.

![Tracetoon session - Your PR Says the Tests Passed. Prove It.](/images/2026/12/ossj2026-day1-06.jpg)

The first afternoon talk that hooked me was *Your PR Says the Tests Passed. Prove It.* by Neo4j's **Stephen Chin** and AIE Kids Day's **Cassandra Chin**. Coding agents love writing "tests passed" in a PR even when they're citing a stale run or ran the wrong tests because `cwd` got messed up. Their setup uses **Relate**, an embedded graph DB, to verify the chain from request to diff to latest test run as a single evidence graph, while **Tracetoon** reads the trace to generate PR descriptions and even a **comic**. Funny enough, adding verification cut down wasted retries, so PR quality went up and costs dropped by nearly half. Presenting the talk in a cartoon style made it even more fun to watch.

![IBM session - Scaling Enterprise RAG Without the Complexity](/images/2026/12/ossj2026-day1-07.jpg)

On the data infra side, **Kalpesh Pandya** from IBM caught my eye with **S3 Vectors**: running LanceDB directly on top of Ceph S3-compatible storage so you don't have to operate a separate vector DB cluster. Looked pretty practical for real-world setups.

![Title slide for The Observability Gambit session](/images/2026/12/ossj2026-day1-08.jpg)

![Chart analyzing blunder rates across 2,200 chess games played by 7 AI models](/images/2026/12/ossj2026-day1-09.jpg)

My personal #1 pick of Day 1 was easily *The Observability Gambit* by Grafana Labs' **Nicole van der Hoeven** and Accenture's **Sonal Gaud**. They had 7 AI models play 2,200 games of chess against Stockfish while inspecting OpenTelemetry traces. Even top models would blunder their queen for free and then calmly write in their reasoning summary that they had "traded favorably without losing anything." Latency and token counts won't catch mistakes like that ahead of time, so you need an independent domain-specific evaluator. The takeaway stuck with me: "**Your agent needs a Stockfish**."

![Chatting with an overseas attendee over a laptop at the venue](/images/2026/12/ossj2026-day1-10.jpg)

![Sitting around chatting with fellow attendees in the conference lounge](/images/2026/12/ossj2026-day1-17.jpg)

Between sessions, I spent a long time in the hallway and lounge chatting over a laptop with **Johannes**, who helped drive open source adoption at SAP, talking community and dev setups. Not pictured, but I also caught up briefly with **Ohta**-san, **Singing**, and **Hoon**. Spur-of-the-moment hallway chats really are the best part of in-person conferences.

### Day 1 Night: Reuniting with Wei in Tokyo and Yellowtail Shabu-Shabu

Dinner that night was the plan I'd been looking forward to most on this trip: catching up with **Wei**, an Apache Airflow PMC member. He used to live in Taiwan and recently moved to Japan, and the timing lined up perfectly with our visit.

![Packed Tokyo rush-hour subway](/images/2026/12/ossj2026-day1-18.jpg)

We fought our way through a packed rush-hour train to get over to Nakano-shimbashi.

![Exterior of Taruzakana restaurant](/images/2026/12/ossj2026-day1-11.jpg)

We met at **Taruzakana** in Nakano-shimbashi, a cozy izakaya with a great vibe.


![Yellowtail shabu-shabu dinner with Wei](/images/2026/12/ossj2026-day1-12.jpg)

Tonight's menu was **yellowtail shabu-shabu**. Halfway through eating, I randomly got curious and looked it up: turns out shabu-shabu, which I always ate without thinking twice, originated in Japan and the name is Japanese too. I had a brief moment wondering why I spent my whole life thinking it was Korean food. haha

![Group photo at dinner with Apache Airflow PMC member Wei](/images/2026/12/ossj2026-day1-13.jpg)

A great meal catching up since PyCon Taiwan and hearing about Wei's new life in Japan.

![Selfie of the three organizers at Nakano-shimbashi Station](/images/2026/12/ossj2026-day1-14.jpg)

On the way home, we got on the wrong subway again. haha
Since we were lost anyway, we snapped a three-person selfie at Nakano-shimbashi Station...

![Excitedly holding herring roe at the supermarket thinking it was fruit](/images/2026/12/ossj2026-day2-01.jpg)

![Supermarket display full of fish next to the herring roe](/images/2026/12/ossj2026-day2-30.jpg)

I dragged everyone over to a supermarket, insisting I'd spotted some massive fruit. I even posed excitedly holding up the box before realizing it wasn't fruit at all, it was **herring roe** (kazunoko). Looking around, the whole aisle was nothing but salmon, eel, and fish. haha
I genuinely thought Japan just sold giant fruit shaped like that...

![Late-night convenience store haul laid out back at the hotel](/images/2026/12/ossj2026-day1-15.jpg)

![Mango ice cream bar won from a rock-paper-scissors bet](/images/2026/12/ossj2026-day2-33.jpg)

Back at the hotel, we spread out a late-night convenience store feast and played rock-paper-scissors to see who had to run out for a plastic bag. Noeun lost, so we got real fruit ice cream (mango bars) out of the deal to wrap up Day 1.

---

## Day 2: Half-Day Tokyo Food Tour, Fox Ears, and Tsukishima Monjayaki

![Napping on the sofa wearing an HPE NVIDIA sauna hat while waiting for the drain](/images/2026/12/ossj2026-day2-34.jpg)

Day 2 morning kicked off with a clogged drain at our place. While waiting for the water to go down, I pulled the **HPE × NVIDIA** sauna hat we picked up at the booth over my face and napped on the sofa. haha
On a four-day conference trip, taking half a day off to actually see Tokyo keeps things balanced. First stop: lunch around Shibuya and Harajuku.

![Assorted wagyu plate at Yakiniku ZENIBA](/images/2026/12/ossj2026-day2-02.jpg)

![Beef grilling on a Mount Fuji lava stone plate](/images/2026/12/ossj2026-day2-03.jpg)

![View of Shibuya from the 10th-floor window at Yakiniku ZENIBA](/images/2026/12/ossj2026-day2-20.jpg)


Lunch was at **Yakiniku ZENIBA** near Shibuya and Harajuku. Grilling wagyu on a Mount Fuji lava stone plate while looking down over Shibuya from the 10th floor, the meat quality was legitimately good.

![Crème brûlée dessert at Yakiniku ZENIBA](/images/2026/12/ossj2026-day2-04.jpg)

The crème brûlée at the end wrapped it up cleanly.

![Organic matcha soft-serve ice cream from THE MATCHA TOKYO](/images/2026/12/ossj2026-day2-05.jpg)

After yakiniku, the only right palate cleanser is matcha ice cream from **THE MATCHA TOKYO**.

![Large torii gate at Meiji Jingu](/images/2026/12/ossj2026-day2-06.jpg)

![Photo in front of the torii gate at Meiji Jingu](/images/2026/12/ossj2026-day2-21.jpg)

![Courtyard in front of the main hall at Meiji Jingu](/images/2026/12/ossj2026-day2-22.jpg)

![Selfie of the three organizers in front of Meiji Jingu](/images/2026/12/ossj2026-day2-31.jpg)

Full and happy, we wandered right next door to **Meiji Jingu**. The forest path right in the middle of the city is surprisingly deep and peaceful, and the three of us grabbed a selfie in front of the main hall.

![Omikuji fortune slips at Meiji Jingu](/images/2026/12/ossj2026-day2-07.jpg)

![Shaking the omikuji cylinder at Meiji Jingu](/images/2026/12/ossj2026-day2-32.jpg)

![The omikuji fortune drawn at Meiji Jingu](/images/2026/12/ossj2026-day2-23.jpg)

I drew an omikuji fortune too. It said something along the lines of "not getting hung up on small things and living without worry is the secret to a long, healthy life."

![Wall of sake barrels at Meiji Jingu](/images/2026/12/ossj2026-day2-24.jpg)

Snapped a quick shot of the wall lined with sake barrels.

![Entrance to Chiikawa Land at Harajuku Kiddy Land](/images/2026/12/ossj2026-day2-08.jpg)

![Character figures inside Chiikawa Land in Harajuku](/images/2026/12/ossj2026-day2-25.jpg)

On the way back down, we browsed Harajuku Kiddy Land (Chiikawa Land), then headed back to Toranomon Hills for the afternoon.

![Fox-ear headband and plushie photo at the LPI Japan booth](/images/2026/12/ossj2026-day2-09.jpg)

Back at the venue, I swung by the LPI Japan booth and tried on a fox-ear headband.

![Organizers posing in front of the sponsor board holding LinuC plushies](/images/2026/12/ossj2026-day2-10.jpg)

![Close-up of the penguin plushie from the LinuC booth](/images/2026/12/ossj2026-day2-26.jpg)

In front of the main hall sponsor board, Noeun, Junwon, and I took a group photo holding cute penguin plushies from the LinuC booth. After seeing this photo, **Singing** from Taiwan's Open Culture Foundation actually DM'd me asking where we got them. haha

![Toranomon Hills sculpture lit up at dusk](/images/2026/12/ossj2026-day2-27.jpg)

![Tokyo riverside night view on the way to Tsukishima](/images/2026/12/ossj2026-day2-11.jpg)

![Junwon and Noeun walking down Tsukishima Monja Street](/images/2026/12/ossj2026-day2-28.jpg)

Past the dusk-lit sculpture at Toranomon Hills and along the riverside night views, we headed over to **Tsukishima** (月島). Walking along the river at night into Monja Street was way nicer than expected.

![Tsukishima Monja Koboreya](/images/2026/12/ossj2026-day2-12.jpg)

![Building a cabbage wall on the griddle for mentaiko monjayaki](/images/2026/12/ossj2026-day2-29.jpg)

![Mentaiko monjayaki sizzling on the griddle](/images/2026/12/ossj2026-day2-13.jpg)

Dinner was mentaiko monjayaki at **Tsukishima Monja Koboreya** (月島もんじゃ こぼれや)!

![Selfie of the three organizers in front of the monjayaki](/images/2026/12/ossj2026-day2-14.jpg)

![Okonomiyaki topped with bonito flakes](/images/2026/12/ossj2026-day2-15.jpg)

The staff cooked it right in front of us with serious flair, which was fun to watch. Ordering okonomiyaki alongside it with a cold beer hit that salty, savory sweet spot.

![Night view of Tokyo Skytree across the Sumida River](/images/2026/12/ossj2026-day2-16.jpg)

![Car-shaped Kirby cake at Kirby Cafe Petit in Tokyo Station](/images/2026/12/ossj2026-day2-17.jpg)

![Godiva roll cake eaten as a late-night snack at the hotel](/images/2026/12/ossj2026-day2-18.jpg)

After dinner we took in the night view of Tokyo Skytree across the Sumida River, swung by Kirby Cafe Petit on Tokyo Station Character Street, and capped off Day 2 with a Godiva roll cake back at the hotel.

---

## Day 3: Full Work-Mode Session Relay and Charcoal-Grilled Butadon in Shimbashi

![Group photo at the venue with the Airflow Korea User Group organizers](/images/2026/12/ossj2026-day3-01.jpg)

For the final day, we suited up in our Apache Airflow and Apache Magpie hoodies and kicked off with a proper three-person shot at the venue.

![Medicinal herb curry with sausage topping for lunch](/images/2026/12/ossj2026-day3-02.jpg)

![Group photo of the three organizers at the curry shop](/images/2026/12/ossj2026-day3-12.jpg)

Lunch was a hearty two-curry combo with sausage topping nearby.

![Conference bento boxes on Day 3](/images/2026/12/ossj2026-day3-13.jpg)

We walked back stuffed with curry only to find piles of conference bento boxes waiting. The afternoon was stacked with AI agent workflow talks right in my wheelhouse, so I switched fully into work mode.

![Google session - JJ Server and beyond](/images/2026/12/ossj2026-day3-03.jpg)

![JJ Server - No push, no lock, no blocked merge slide](/images/2026/12/ossj2026-day3-04.jpg)

![Google Agentic Resource Discovery (ARD) - /.well-known/ard.json slide](/images/2026/12/ossj2026-day3-05.jpg)

First, Google's *Jj and Beyond* session tackled the fact that when hundreds of agents work at once, Git quickly chokes on pushes and locks. They introduced **Cloud Jujutsu** (`jj`), giving each agent its own repository and even recording conflicts as commits under a **"No push, no lock, no blocked merge"** model. They also covered **ARD** (`/.well-known/ard.json`), which lets agents verify signatures/hashes and discover only the MCP servers or skills they need instead of dumping everything into context. Since we've already been looking into JJ for Apache Magpie, I paid extra close attention to this one.

![Hoon Jo session - One .md File for Every AI Agent: Gains, Losses, and Costs](/images/2026/12/ossj2026-day3-06.jpg)

![Repository agent configuration checklist slide](/images/2026/12/ossj2026-day3-07.jpg)

The talk where I took the most notes was *One `.md` File for Every AI Agent* by CNCF/AAIF ambassador **Hoon Jo** (`@KubernetesLab`). Since I'm constantly wrangling multi-agent instruction files and skills in Apache Magpie, every single slide was immediately usable. Three quick takeaways: some tools silently skip `AGENTS.md` when `CLAUDE.md` is present, so test actual loading with a `PING → PONG` canary (loved that he used Sakura as an example haha); keep only always-on rules loaded and offload occasional procedures to **Agent Skills** to slash token usage; and when outdated docs conflict with code, agents follow the old docs over 90% of the time, so explicitly add a line saying "if docs and code disagree, trust the code" and keep an eye on Korean token/byte limits.

![NTT Hiroki Ito session - Spec-Driven Development at Scale](/images/2026/12/ossj2026-day3-08.jpg)

Next, NTT's **Hiroki Ito** talked about large-scale multi-repo SDD. Under the rule "**Agents do the work; humans approve**," agents are allowed to add risk labels but prevented from removing them. One line really stuck: "*If the agent stalls, fix the reference doc, not the prompt.*"

![Mitsubishi Electric session - Don't Lock It In](/images/2026/12/ossj2026-day3-09.jpg)

Finally, the Mitsubishi Electric session wrapped things up cleanly with the message that in the age of AI coding, locking knowledge inside private corporate networks hurts you; open-sourcing it is how your tech stays searchable and discoverable across the external and AI ecosystems.

![Charcoal-grilled butadon and Coca-Cola at Butadaigaku in Shimbashi](/images/2026/12/ossj2026-day3-10.jpg)

After the session relay, our final meal was charcoal-grilled butadon at **Butadaigaku** (豚大学) in Shimbashi! Smoky pork over rice with a cold can of Coke melted away three days of fatigue.

![ÉCHIRÉ shop exterior](/images/2026/12/ossj2026-day3-11.jpg)

![Croissants and pain danois at ÉCHIRÉ](/images/2026/12/ossj2026-day3-14.jpg)

![ÉCHIRÉ butter and limited-edition Christmas macarons](/images/2026/12/ossj2026-day3-15.jpg)

We made one last stop at ÉCHIRÉ to pick up croissants, butter, and macarons as souvenirs.

![Massage chairs overlooking the runway at the airport on the way home](/images/2026/12/ossj2026-day3-16.jpg)

![Relaxing in the airport massage chair wearing an OSS Japan T-shirt](/images/2026/12/ossj2026-day3-17.jpg)

At the airport before flying back to Korea, I lay back in a massage chair facing the runway and ran three 10-minute cycles back to back.
That completely wiped out the travel exhaustion.

---

## Wrapping Up

From PyCon Taiwan to Open Source Summit Japan in Tokyo, our organizer crew successfully wrapped up overseas trip number two.

The most reassuring thing throughout the whole event was seeing that the direction I've been thinking about in Airflow and Apache Magpie (letting AI agents handle drafts and repetitive work while humans own consensus, review, and final decisions) is the exact same central conversation happening across the global open source community.

It reminded me of a post I sent to the [Apache Airflow mailing list](https://lists.apache.org/thread/2kmrrct5zwkps4xhok0ffvvf3hvv5npm) back in June during the AI coding policy discussion, where I wrote that what we need to protect isn't code output, it's accountability, context, and the community itself. Seeing those same questions take center stage at a conference like this really drove it home.

It started like a sitcom with wrong-way subways and a Suica card hiding in a back pocket, and ended packed with solid takeaways and amazing Tokyo food. Huge thanks to Noeun and Junwon for running around and laughing nonstop for four days, and to Wei for welcoming us so warmly in Tokyo!
