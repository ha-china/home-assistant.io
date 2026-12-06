---
layout: post
title: "2022.5.3: Ukraine Alarm integration, get alerted for attacks by air or artillery"
description: "A special release of Home Assistant to make the new Ukraine Alarm integration available."
date: 2022-05-08 00:00:00
date_formatted: "May 08, 2022"
author: Paulus Schoutsen
author_twitter: balloob
comments: true
categories:
- Release-Notes
og_image: /images/blog/2022-05-ukraine-alarm/integration.png
---
2022 年 2 月，[俄罗斯入侵乌克兰](https://en.wikipedia.org/wiki/2022_Russian_invasion_of_Ukraine)。两国自此一直处于战争状态。乌克兰公民随时可能被卷入交火，或成为俄罗斯军队蓄意攻击的目标。乌克兰推出了 [Ukraine Alarm](https://www.ukrainealarm.com/) 服务，帮助公民在附近发生战斗时收到通知。

今天我们发布一个特别版本的 Home Assistant，让所有人都能使用全新的 Ukraine Alarm 集成。该集成由 [Paul Annekov](https://github.com/PaulAnnekov) 贡献。它会跟踪用户所在地区的警报，并以安全二进制传感器的形式呈现。这些传感器可用于自动化中，从而通知家中的成员存在危险。

使用此 My 按钮将 Ukraine Alarm 添加到你的 Home Assistant：

{% my config_flow_start badge domain="ukraine_alarm" %}

Бережіть себе,<br>
Paulus

_（乌克兰语截图之后的英文截图）_

<img src="/images/blog/2022-05-ukraine-alarm/integration_uk.png" class='no-shadow' alt="Screenshot in Ukranian of safety sensors provided by the Ukraine Alarm in integration in Home Assistant">

<!--more-->

<img src="/images/blog/2022-05-ukraine-alarm/automation_uk.png" class='no-shadow' alt="Screenshot in Ukranian of possible automations based on the safety sensors.">

<img src="/images/blog/2022-05-ukraine-alarm/integration.png" class='no-shadow' alt="Screenshot of safety sensors provided by the Ukraine Alarm in integration in Home Assistant">

<img src="/images/blog/2022-05-ukraine-alarm/automation.png" class='no-shadow' alt="Screenshot of possible automations based on the safety sensors.">
