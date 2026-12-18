---
title: "Advent of Cyber 2026: Day 2 — Key Under the Mat"
date: 2026-12-02
platform: TryHackMe
series: Advent of Cyber 2026
order: 2
icon: /assets/img/aoc-2026/day-2-icon.png
category: Misc
summary: "Day 2 of AoC: why the elves' passwords failed, what makes a password strong, and the PassSec mini challenges."
tags: [passwords, authentication, mfa]
---

# Advent of Cyber TryHackMe (Day 2) - Key Under the Mat Writeup by christmascode

## Task 1 : The Story

McSkidy's SOC dashboard had been blinking non-stop since dawn. Dozens of alerts poured in overnight, but one alert made her stomach drop: **unauthorised access confirmed** on **SleighTrack**, the town's mission-critical gift-tracking system. Someone had walked straight into multiple elf accounts and tampered with shipment routes for three entire regions. If this was not contained fast, Christmas deliveries would be thrown into chaos.

![McSkidy reacts in shock to her SOC monitors showing compromised elf accounts, a hooded attacker unlocking a gift, and alerts across a world map.](https://cdn-images.tryhackme.com/user-uploads/68dac5d6d4d4f23175b3296f/room-content/68dac5d6d4d4f23175b3296f-1795439252318.svg)

McSkidy started investigating and the picture became painfully clear. The compromised accounts all shared one thing in common: truly terrible passwords. Elf Frosty's password was `snowflake123`. Elf Jingle had gone with `santa`. Elf Tinsel, perhaps the most creative of the bunch, chose `wareville1`. Not a single one of these passwords would have slowed down even the most amateur attacker.

With the immediate incident contained, McSkidy turns to you. Before the team can draft training materials to teach stronger password policies for every elf in Wareville, you need to understand exactly why those passwords failed and what makes a password truly strong.

## Task 2 : What Makes a Password Weak

In these there is some study material given which we can read and answer the question 

Question 1: Which attacker technique reusese the same leaked password across multiple services? 

<details markdown="1">
<summary>Show answer</summary>

Credential Stuffing

</details>

Question 2: What is the name of the error users make when they create passwords such as : qwerty, tyuiop

<details markdown="1">
<summary>Show answer</summary>

Keyboard walk pattern

</details>

## Task 3: A password Nobody Can Guess

In this task, same as the last one we going to be given some study material on how to make your password complicated and strong

Question :  What is the most importang best practice you should use in a password?

<details markdown="1">
<summary>Show answer</summary>

Length

</details>

## Task 4: Managing and Protecting Passwords

In this task we will be given study material on password managers and the reuse problem.

Question : What is the name of the password you can’t forget when you are using a password  manager?

<details markdown="1">
<summary>Show answer</summary>

Master password

</details>

## Task 5: Save Wareville Password

Now that you know what password security is, McSkidy asked Elf Robin, a friendly hacker from Wareville, to help you spot the problems in the elves' passwords.

Elf Robin created PassSec, a game that walks you through how attackers exploit weak passwords and how defenders stop them. After completing each mini challenge, you will receive a flag to answer the questions.

![Screenshot of PassSec game.](https://cdn-images.tryhackme.com/user-uploads/68dac5d6d4d4f23175b3296f/room-content/68dac5d6d4d4f23175b3296f-1785507123867.png)

So now we have to solve this mini challenges to get our flag, lets begin!!

### The Break In

After solving the mini challenge we get the flag 

![image.png]({{ '/assets/img/aoc-2026/day-2/break-in.png' | relative_url }})

### The Stalker’s Notebook

After solving this challenge we get a flag

![image.png]({{ '/assets/img/aoc-2026/day-2/stalkers-notebook.png' | relative_url }})

### The Spare Key

After finishing the challenge we get a flag

![image.png]({{ '/assets/img/aoc-2026/day-2/spare-key.png' | relative_url }})

***Thanks for reading!!***

**</🎄>**