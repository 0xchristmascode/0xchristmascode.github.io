---
title: "Advent of Cyber 2026: Day 1 — Who's Home"
date: 2026-12-01
platform: TryHackMe
series: Advent of Cyber 2026
icon: /assets/img/aoc-2026/day-1-icon.png
order: 1
category: Forensics
difficulty: Easy
summary: "Day 1 of AoC: find the account that shouldn't be on an ElfOS machine using users, groups, event logs and the notice board."
tags: [forensics, event-logs, windows]
---

# Advent Of Cyber TryHackme (Day 1)  - Who's Home Writeup by christmascode

# Description

*Your job is to find the account that **shouldn't be there**. Follow the steps below.*

*Happy Reading!!*

# The Uninvited Guest

This challenge is a simple forensics challenge for the first day of AOC

In this challenge we spawn a browser based OS called ElfOS surely derived from windows. To solve this challenge we would need to got through some steps as we can see in the challenge 

![image.png]({{ '/assets/img/whos-home/intro.png' | relative_url }})

So we follow the steps given here to answer the questions for this DAY 1 challenge.

## Step 1

Who has access? 

To know who has access, we have to double-click **Local Users and Groups** on the desktop. 

![image.png]({{ '/assets/img/whos-home/step-1.png' | relative_url }})

As we can see, these are the users.

## Step 2

Who are the admins?

To do this we will have to click on the **Groups** folder then we double-click on administrators to see the admins.

![image.png]({{ '/assets/img/whos-home/step-2.png' | relative_url }})

This are the admins we have. 

## Step 3

Who’s new?

To accomplish this, we will have to click on Event viewer on the desktop, go to the security log event though it opens by default and filter for **Event ID 4720 *(a user account was created)***. From here we can see who created which account by clicking through event and looking at the details pane underneath.

![image.png]({{ '/assets/img/whos-home/step-3.png' | relative_url }})

We have 3 events after applying the filter.

<details markdown="1">
<summary>Show answer</summary>

| **User** | **Created by** |
| --- | --- |
| holly | vihari |
| betti_user | administrator |
| Buzz | vihari |

</details>

## Step 4

Who was active last night? 

To accomplish this, we just follow the step as the last but now we will filter **Event ID 4624** *( an account has successfully logged in*) and also will take note of the accounts who logged in from **18:00 on 30 Nov** *( when wareville emptied)* to **8:00 on Dec 1** *( when mcskidy logged in)* and we take note of that.

![image.png]({{ '/assets/img/whos-home/step-4.png' | relative_url }})

The highlighted events are those involved and the user who logged in were; 

<details markdown="1">
<summary>Show answer</summary>

| **Time**  | **User** |
| --- | --- |
| 30/11/2026 22:15:31 | vihari |
| 01/12/2026 02:00:03 | svc_backup |
| 01/12/2026 03:12:47 | betti_user |

</details>

## Step 5

Check for alibis. 

What we will do here is we will open the notice board and mail on the desktop to look for a good reason for the user to be there. If not then the user will no credible explanation or no explanation at all is our unwanted guest.

![image.png]({{ '/assets/img/whos-home/step-5.png' | relative_url }})

From this little investigation found out that only one is not accounted for **betti_user** she not mentioned anywhere, neither the mails nor on the notice board.

From this step we can also answer this DAY 1 challenge’s first two question 

We can see not welcoming the new intern on the Notice Board.

On the mail we can see the announcement for employee of the month

## Step 6

Lock them out.

Here we will have to go to **Local Users and Groups** to block the unwanted user. When we are in **Local Users and groups** we then click on the unwanted user account. Then on the General tab we tick Account is disabled and then click apply and that it. We have done our investigation and blocked the unwanted user. 

After blocking the user we get our flag

![image.png]({{ '/assets/img/whos-home/step-6.png' | relative_url }})

***Merry Christmas and Thanks for Reading***

**</🎄>**