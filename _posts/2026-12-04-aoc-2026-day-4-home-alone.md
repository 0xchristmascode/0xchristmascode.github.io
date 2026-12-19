---
title: "Advent of Cyber 2026: Day 4 — /home alone"
date: 2026-12-04
platform: TryHackMe
series: Advent of Cyber 2026
order: 4
icon: /assets/img/aoc-2026/day-4-icon.png
category: Linux
summary: "Day 4 of AoC: move around a Linux system, read a script from the terminal and pull out a hidden flag with grep."
tags: [linux, terminal, grep]
---

# Advent of Cyber TryHackMe - /home alone Writeup by christmascode

***Link to Room:** [https://tryhackme.com/room/linuxcli-aoc2026-h0bct7wopg](https://tryhackme.com/room/linuxcli-aoc2026-h0bct7wopg)*

## Task 1 : The Story

*With Wareville deserted, McSkidy has spent the last few hours doing the least glamorous job in cybersecurity: an inventory. If she's going to defend this town alone, she needs to know exactly what's plugged in, what's running, and what can be weaponized. One machine at a time, she's been walking the Wareville Data Centre, cataloguing everything into her SOC inventory.*

*Most of it was exactly what she'd expect. But then she spots something tucked in the back corner: an old test machine, dusty, quiet, clearly not touched in a long time. She still has the login for it, from... whenever this was. She can't quite remember.*

### Learning Objectives

- Move around a Linuxfile system
- Read the contents of a file from the terminal
- Check basic system information
- Investigate a running service

## Task 2 : Old Ghosts

Here, We are given some some course content to follow. Clicking on the start machine button pops up a terminal. 

We have a question we have to answer.

**Question:** *What is the secret revealed in the script file?*

 If we are following the course content to do this task, we know the script is found in `/var/www/ecto1/` and the name of the script is `[call-ecto1.sh](http://call-ecto1.sh).` Now we could either do `cat call-ecto1.sh` command and read through the ouput or we could just simply look for the line which contains the flag since we know the flag format which is`THM{……}.`

Now using the command `cat [call-ecto1.sh](http://call-ecto1.sh) | grep -i thm` command we get the flag;

![image.png]({{ '/assets/img/aoc-2026/day-4/terminal-flag.png' | relative_url }})

where `cat [call-ecto1.sh](http://call-ecto1.sh)` commands will output all of the contents in the script, the `pipe (|)` which makes the output of the previous command as input to the next command, and lastly `grep -i thm` command looks through all the output from the first command for `thm` in both uppercase or lowercase that what the `-i` option is for.

## Task 3 : Epilogue

As McSkidy finished filling out the machine details, she could not help but feel a sense of sadness.

"*I hope no other ghosts come and haunt me,*" she told herself.

![McSkidy is sitting at her laptop, ready for the next challenge.](https://cdn-images.tryhackme.com/user-uploads/68baea2454c82afe90fd7020/room-content/68baea2454c82afe90fd7020-1795185779256.png)

She quickly shrugs it off.

"*No time for this, there are things to do and defenses to set up. Let's get to work.*"

***Thanks for reading!!***

***</🎄>***