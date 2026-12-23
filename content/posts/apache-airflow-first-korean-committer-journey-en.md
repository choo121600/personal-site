---
title: My Journey from Newbie to the First Apache Airflow Committer in Korea
description: My journey as a newbie to becoming a committer on the Apache Airflow project.
date: '2025-12-25'
thumbnail: /images/2026/01/1767508367-1767508401956-6cfat1.jpg
category: dev
---
I became the first Apache Airflow committer from Korea.

![image.png](/images/2026/01/image-1767506749542-kt0bba.png)


[https://lists.apache.org/thread/r26yrozgnqny2dt82ptx05bxrdjoq3hp](https://lists.apache.org/thread/r26yrozgnqny2dt82ptx05bxrdjoq3hp)

## How I Found Airflow
I don't really believe in fate, but my connection with Apache Airflow started pretty randomly.  

In 2022, I first heard the name Apache Airflow at a DEVOCEAN tech seminar  
that I had to watch as a mission for DEVOCEAN YOUNG, a program run by SK Telecom.

https://youtu.be/q7iYkGk2hFk

To be honest, my first impression was, "What is this?"  

I remember struggling to summarize it just because it was a mission, even though I didn't really get it.  
Back then, Airflow was just "a keyword I'd heard once" to me.  

The second time was when I stumbled across an old video from the Ubuntu Korea Community,  
a talk from the 2018 Seoul seminar where Junhyeon introduced Apache Airflow.

![image.png](/images/2026/01/image-1767507056983-7wrp2z.png)


Even then, my impression of Airflow was still about this level:

![image.png](/images/2026/01/image-1767507077632-n3izb2.png)


"Well, it must do something useful. It's a famous tool, after all." That was about it.

Then the turning point came over coffee with Junwon and Sanggon in Busan.  
Sanggon said:  

> Apache Airflow is the future that has already arrived.

When three people who are way better than me all say the same thing,  
I figured, "Maybe I should actually take a proper look at it?"

![image.png](/images/2026/01/image-1767507144109-tj921n.png)

So in 2023, I started using Apache Airflow in earnest.

## Questions That Come Up While Using Airflow

Moving jobs from cron to Airflow is definitely nice, but...  
when you use Airflow on your own, you naturally start wondering:

> Wait... am I actually using this right?

You get curious about how other people use it.  
When I learned about dataset-based event-driven patterns, the way I had been doing things suddenly felt like this:

![image.png](/images/2026/01/image-1767507624660-0p3d9z.png)

## The Community I Started Just to Ask Questions

Naturally, I felt like we needed a space to share real-world cases, ask questions, and discuss things.

It would sound much cooler if this were some noble decision made by a veteran for the public good,  
but honestly, it was more like a newbie starting a community because I needed a place to ask questions.  
Not very cool, I know haha.  

In the beginning, I had zero permissions, so I remember firing off emails and DMs all over the place trying to figure out who I needed to ask for permission.  
(Thinking back on it now makes me cringe a little haha.)

That led to Kaxil creating the user-korea channel on Airflow Slack,  
and connecting me with Astronomer so we could get swag support too.  
It's a funny story now.

And so, at the end of 2023, the Apache Airflow Korea User Group was born.


![image.png](/images/2026/01/image-1767507611483-nl6ogb.png)

(I'm not sure if it was because of me, but this line got added to the website.)  

Even though I created the community so I could ask questions, back when it was just Slack, questions kept coming in with nobody answering them.


![image.png](/images/2026/01/image-1767507601450-dfm1ol.png)

So instead, I remember struggling to study just to answer everyone else's questions.  
On the bright side, I grew a lot through that process.  
I still remember spinning up multiple VMs by myself just to experiment with RBAC permissions.

# Running the Community, Another Turning Point

In 2024, Soo from Snowflake offered us a community booth at Snowflake World Tour Seoul.  

It was a huge opportunity for the community, but I had almost no bandwidth personally at the time and realized I couldn't handle it alone,  
so I scrambled to recruit organizers.


![image.png](/images/2026/01/image-1767507591784-5jkny9.png)


![image.png](/images/2026/01/image-1767507584911-n86t1s.png)


By pure luck, so many great people joined us then.  
In particular, quite a few of them said, "I want to contribute code to Airflow."  
Now they've all achieved that goal and actually had PRs merged into Airflow.  

As for me, I strongly believed "using it well comes first," so embarrassing as it is to admit, I didn't have much interest in contributing code back then haha.

# Getting Started with Code Contributions

At the end of 2024, during our organizers' year-end dinner, Geonwoo suddenly suggested, "Let's do code contribution activities in 2025."  

Geonwoo is someone who actually gets things done, so he created and ran a contribution group himself.  
I'm a bit of a yes-man, so I naturally got swept up in it and joined.  

![image.png](/images/2026/01/image-1767507572147-niy7bo.png)

Honestly, the beginning was pretty rough.  
Without anyone who had already walked this path, I spent a lot of time digging in all the wrong places.  

Apache Airflow has around 3,600 contributors.  
That's a huge strength of the project, since issues tend to get resolved relatively quickly.  

At the same time, it also means that if you just wait for issues to pop up and try to pick them up,  
it's hard to get assigned the ones you want.  

![image.png](/images/2026/01/image-1767507560021-tyt4fs.png)

There was actually a day when we waited endlessly, not a single one of us got assigned an issue,  
and we just ended up eating tendon together and going home.  

That left me feeling pretty helpless, and honestly, it hurt my pride a bit.  
So I changed my strategy.  

> *Don't chase issues.  
> Understand where Airflow is headed first.*

I started reading AIPs to understand the project's blueprint,  
following discussions on the mailing list,  
and looking through PRs while asking myself, "What's going to be needed next?"  

After a while, I started thinking like this:

> *"Airflow 3 will probably need something like this."  
> "This kind of issue could come up with the current architecture."*

Naturally, I started spotting places where I could contribute.

After that, I got assigned issues more often,  
and I started gaining experience defining and solving issues on my own.

# Stepping In as a Reviewer

As you look through PRs, it really hits you that a project this big is effectively kept running by the dedication of a small group of core people.  

So I started doing small reviews during my commute and spare moments.  
My goal was simple: save the reviewers' time.  
I was excited to see how much faster Airflow could move if we could free up the core maintainers' time.  

![image.png](/images/2026/01/image-1767507546767-vz5r16.png)


That's why I started with airflow-site.  
Its structure is more complex than you'd expect, and there's a lot of AI-generated noise, so it needs steady maintenance.  
It's not a direct code contribution to the main repo, so it might go unnoticed, but I think it's genuinely meaningful because it saves core maintainers' time, so I still keep helping maintain it.

Of course, in Airflow core as well, whenever PRs come up in areas I'm familiar with (webserver, testing, bundle, breeze, etc.), I try to review them as much as I can.

# Non-Code Contributions

I think these non-code contributions probably played a pretty big part in me being selected as a committer.

At the Apache Software Foundation, people often say "Community over code."  
Of course, since committers have direct write access to the project, having ownership over some area matters,  
but in an Apache project, contributing isn't limited to just writing code.

Improving docs, answering questions, giving talks,  
and building and maintaining a user community are all considered contributions that keep the project sustainable.  

When it comes to code contributions, there are plenty of people who have done way more than I have  
and still aren't committers yet.

I'd like to think that starting the Apache Airflow Korea User Group, running meetups and workshops,  
and gathering real-world use cases and questions from Korean users were viewed positively.

![image.png](/images/2026/01/image-1767507529778-ndhe01.png)


Of course, none of this was done alone. It's the result of building it together with the other organizers.

# After Becoming a Committer

Since I was already doing most of this anyway, not much really feels different. Maybe I just feel a bit nicer about it...?

![image.png](/images/2026/01/image-1767507370605-04x5ms.png)

Ironically, the more I learn, the more I realize how much I don't know.

I still don't have a clear answer to what "using it well" means.  
Mostly, it feels like I'm just doing my best within my circumstances and what I know.  
And there's still way more of the codebase that I don't know than what I do.  

Still, one thing is clear: the more I learn, the more fun it gets.  

Apache Airflow is a long-running project that's been around since 2015.  
Every piece of code and every decision has a backstory and a reason behind it,  
and understanding that context while helping shape its future is getting more and more exciting.

# Wrapping Up

Looking back, I got really lucky.  
That said, I don't think that luck was purely accidental.  
(Though quite a bit of it definitely just fell into my lap.)

I think being part of a community is a fun way to widen the surface area for all kinds of opportunities.  
And the deeper you get involved, that surface area seems to double, exaggerating only slightly.  

Even if it's not our community, if you've never joined one before, I'd recommend just showing up first, even if you don't know much yet.  

Just showing up might take you a lot further than you expect, like it did for me.

![image.png](/images/2026/01/image-1767507354174-iw8k3d.png)

PS: If you're interested in contributing to the Airflow project, feel free to find me in the Apache Airflow Korea User Group.  
I'll help out however I can.

Website: [https://www.airflow-kr.org/](https://www.airflow-kr.org/)  
Forum: [https://discourse.airflow-kr.org/](https://discourse.airflow-kr.org/)  
Open KakaoTalk: [https://open.kakao.com/o/gM4hR8Pg](https://open.kakao.com/o/gM4hR8Pg)

