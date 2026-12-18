---
title: "Advent of Cyber 2026: Day 3 — Gone Phishing"
date: 2026-12-03
platform: TryHackMe
series: Advent of Cyber 2026
order: 3
icon: /assets/img/aoc-2026/day-3-icon.png
category: Misc
summary: "Day 3 of AoC: why phishing works, how to read the red flags, and sorting real emails from phishing in the inbox challenge."
tags: [phishing, social-engineering, email]
---

# Advent of Cyber TryHackMe (Day 3) - Gone Phishing Writeup by christmascode

***Link to room**: [https://tryhackme.com/room/phishing-aoc2026-o2380uhfet?vccr=1](https://tryhackme.com/room/phishing-aoc2026-o2380uhfet?vccr=1)*

## Task 1 : The Story

McSkidy wakes up on December 1st, pours her coffee, and looks out of the window. Something is wrong. The street outside her house is empty. Not quiet-morning empty, but nobody-anywhere empty. No cars, no neighbors scraping frost off windshields, no lights in the houses across the road. The whole of Wareville looks like everyone packed up and left in the night.

Then her SOC hall starts screaming.

![A large brick house at night in a snowy neighbourhood, with a wreath with a red bow on the front door. A figure is silhouetted in one lit upstairs window, and the surrounding houses are dark and quiet.](https://cdn-images.tryhackme.com/user-uploads/62ff64c3c859dc0042b2b9f6/room-content/62ff64c3c859dc0042b2b9f6-1795519523606.svg)

### A Deserted Town

McSkidy runs the security operations center for **TBFC**, whose headquarters sit on `wareville.thm`. She is, on most days, the town's one-woman defense team. This morning she is something else entirely: the only person left. Every monitor on her wall is lit up with the same alert, malicious traffic hammering the town's systems, and there is nobody around to help her deal with it.

So where did everyone go? The answer sat in every inbox in town the day before. An email, personalized to each recipient, offering something no one wanted to refuse: a fully paid December off, courtesy of your employer. Take the whole holiday season. Enjoy it. You have earned it.

Every resident of Wareville read that email. Every resident believed it. And every resident, from the bank tellers to the hospital staff to the local police, packed a bag and left town. Everyone did exactly what the email asked.

Everyone except McSkidy.

### One Email, One Empty Town

Here is the part worth sitting with for a moment. This was not a break-in. Nobody smashed a firewall or cracked a password to empty Wareville. There was no clever piece of code that forced anyone out of their home. There was just a message, and a town full of ordinary people who trusted it.

That message was a **phishing** email, and phishing is the reason we are here. It is not a problem that only lands on giant corporations or important people. It arrives in the inboxes of regular people going about a normal day, and it works precisely because those people are busy, trusting, and human.

### Learning Objectives

Over the next few tasks, we will learn what phishing actually is, why it fools almost everyone it reaches, and how to spot it with nothing more than your own eyes. By the end, you will sit in McSkidy's chair and work the very inbox that emptied the town.

But first, one question. How could a single email convince an entire town, every last resident, to pack up and leave? That is exactly where we begin in the next task.

Click the **You've won a prize!** button at the top of this task. Does this email appear legitimate?

## Task 2 : Why Phishing Works

In this task we are provided with some course content on Phishing and why it works. We have to read this content so we can answer the questions for this task

**Question:** *Phishing tricks a person into acting rather than breaking into software. What is the general category of attack this makes it?*

<details markdown="1">
<summary>Show answer</summary>

Social Engineering

</details>

**Question :** *The Wareville email pushes readers to act before the offer disappears. Which persuasion lever does that time pressure create?*

<details markdown="1">
<summary>Show answer</summary>

Urgency

</details>

**Question :** *The Google and Facebook fraud reached the staff who paid the invoices, never the security teams. Phishing therefore targets ______ rather than machines?*

<details markdown="1">
<summary>Show answer</summary>

Humans

</details>

## Task 3 : Reading the Red Flags

Here, We have been given some course content, so we can answer the questions that follows;

**Question:** *On a desktop, what action lets you preview a link's true destination without clicking it?*

<details markdown="1">
<summary>Show answer</summary>

Hover

</details>

**Question:** *An email's display name reads TBFC HR, but the real address ends in @wareviIle.thm with a capital I (`I`) where the lowercase l (`l`) should be used instead. What kind of deceptive domain is this?*

<details markdown="1">
<summary>Show answer</summary>

Lookalike Domain

</details>

**Question:** *You get an unexpected, urgent request that claims to be from your employer. Before acting, you should confirm it through a separate, known-good route. What is this route called?*

<details markdown="1">
<summary>Show answer</summary>

Second Channel

</details>

## Task 4 : The Verdict

In this task we are given a challenge, to spot the phishing emails, this challenge shouldn’t be hard if we went through the course content.  

After solving the challenge by picking out the phishing mails we get the flag. 

![image.png]({{ '/assets/img/aoc-2026/day-3/held-the-line.png' | relative_url }})

***Thanks for reading!!***

***</🎄>***