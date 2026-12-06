---
title: The month of 'What the Heck?!' 2022
description: "Ever felt that 'What the heck Home Assistant?!' moment? This month, we would like to learn about your 'what the heck?!' moments..."
date: 2022-09-30 00:00:00
date_formatted: "September 30, 2022"
author: Franck Nijhof
author_twitter: frenck
categories: Announcements
og_image: /images/blog/2022-09-30-the-month-of-what-the-heck/social.png
---
<a href='https://community.home-assistant.io/c/what-the-heck/56'><img src='/images/blog/2022-09-30-the-month-of-what-the-heck/social.png' style='border: 0;box-shadow: none;'></a>

**TL;DR**：整个十月，我们欢迎大家[在论坛上][forum]报告你对 Home Assistant 的任何问题、建议或不满。

## 欢迎来到 2022 年"What the heck?!"之月！🎉

[两年前]，我们举办了第一届"What the heck?!"之月，[效果非常棒]！所以今年，在整个十月，我们要再来一次！

Home Assistant 发展迅速，开发节奏也很快！每个月的发布几乎都像是一份生日礼物，充满了新功能和改进。但一切都如预期般顺利吗？有没有缺失的东西？能否更加[流畅]？或者更糟的是，也许有什么东西开始让你感到烦恼了？

这正是这个月的意义所在！

## 降低分享 WTH?! 时刻的门槛

我们意识到，在我们的 [GitHub][github-issues] 上报告 bug 可能门槛较高，对某些人来说甚至有点吓人（虽然大可不必）。你需要一个 GitHub 账号，按照 issue 模板和表单来报告问题，而且报告本身还需要以开发者能够处理的方式来撰写。最重要的是，我们的 issue 跟踪器用于跟踪实际的问题和 bug，而不是小的功能请求或不满。

虽然这是收集、跟踪和处理 bug 的常见且合理的流程，但我们的 issue 跟踪流程可能并不是了解你的 _"What the heck?!"_ 时刻、小调整以及能让我们所有人更加享受 Home Assistant 的改进的理想方式。

今天，我们开设了一个[社区论坛分类][forum]，作为一个安全、门槛更低的场所，让你分享你在使用 Home Assistant 时的"What the heck?!"时刻。更重要的是：可以讨论并对其他家庭自动化爱好者提出的话题进行投票。

## 我们在寻找什么？

上周我[发了一条 Twitter 消息][tweet]问道：

> 请启发我 💡 如果只是把这么一个小小的东西添加到 Home Assistant，整个社区都会欢欣鼓舞、喜极而泣……

这个问题的目标是：找出那些小的补充、不满、不一致之处等等。这些东西如果得到解决，可能会带来巨大的改变或提供更流畅的体验，让 Home Assistant 更加令人愉悦。

那条 [tweet] 收到了超过 200 条回复，而事实是：其中大部分正是这个月所关注的内容！我挑选了几个来展示我的意思：

- _需要一个辅助元素实体来对多个传感器的数值进行相加/求和，比如多个电能计量传感器。_
  （[@NoahM_M](https://twitter.com/NoahM_M/status/1572216035452899331)）
- _可能更多是应用层面的事情，但在手机上把顶部的仪表盘视图菜单移到底部。
  （[@teachingbirds](https://twitter.com/teachingbirds/status/1572105538288373761)）_
- _如果自动化能够感知到另一个进程/交互/人为操作改变了某个设置，那就太好了。例如，如果我把灯光重新调亮，我不希望自动调光器继续自动调暗。
  "如果状态被修改则放弃自动化"，诸如此类。
  （[@jameswood](https://twitter.com/jameswood/status/1571973440567123968)）_
- _如果能够（用鼠标）在图表上选择我想要的时间段，而不是从下拉菜单中手动选择小时/天，在我看来将是一个巨大的改进！
  （[@WouterSchoot](https://twitter.com/WouterSchoot/status/1572505967023226888)）_
- _切换两个灯应该让它们都处于相同的状态。所以如果一个灯开着、一个关着，一起切换应该让它们都打开，下次切换再都关闭。
  （[@balloob](https://twitter.com/balloob/status/1572406925844946946)）_
- _重命名实体 ID 时保留关联历史记录的选项
  （[@SadGamerGeek](https://twitter.com/SadGamerGeek/status/1571964442237337600)）_

这些都是我们所寻找的东西的绝佳例子，正是这个月我们应该分享的内容。

我们期待着所有将被提出来的问题！并希望这次活动能像[上一届一样成功][fixed]。

**[来论坛加入我们吧！][forum]**，或者阅读下面的**[FAQ](#faq)**。

<p class='img'>
<img src='/images/blog/2020-08-18-the-month-of-what-the-heck/jackie-chan-what-the-heck.jpg' alt='Image of a person expressing a what the heck moment'></a>
那么，Home Assistant 什么时候会让你产生这样的时刻呢？
</p>

## Hacktoberfest 2022

这不仅仅是"What the heck?!"之月，也是"[Hacktoberfest]"之月！🎉

[Hacktoberfest] 是一项为期一个月的全球性开源庆祝活动。活动对所有人开放。无论你是开发者、正在学习编程的学生、文档撰写者还是设计师，你都可以帮助推动像 Home Assistant 这样的开源项目。

其理念是，开源项目会收集入门级的 bug、功能和小改进，供现在或未来的贡献者认领并解决；而"What the heck?!"之月正是提供这些内容的好方式！

通过参与 Hacktoberfest 并提交四个 GitHub pull request，你将完成挑战，并获得一件免费 T 恤，或者种下一棵树。

今年，和往年一样，Home Assistant 对 Hacktoberfest 的参与者持开放态度并表示欢迎 ❤️

## FAQ

- **_"我有很多想法！我应该把所有内容都放在一个话题里吗？！"_**

  **不要**，请创建**多个**、**较小的**话题。对于 WTH，每个人可以创建的论坛话题数量没有限制。每个话题都可以被投票、认领和解决。把多个内容堆在一个论坛话题里，会让解决、讨论和投票变得困难。

- **_"所有被报告的问题都会被修复/处理吗？"_**

  无法保证一定会这样。目标是在一个月内降低报告问题的门槛。Home Assistant 主要依靠贡献者来解决或改进项目。不过，我们认为以这种方式收集反馈，在 [Hacktoberfest] 期间会有极大帮助。

- **_"我非常希望实现这个新的集成或附加组件，这样我就能使用我的设备了。这里是提这个需求的合适地方吗？"_**

  **不是**，本次活动**不**用于请求新的附加组件或设备/服务集成。请改用["功能请求"][fr]论坛分类。

- **_"我的 WTH 话题是票数最高的之一，所以它会被修复/处理，对吧？"_**

  这**不是**一场比赛。投票有助于提高可见度，并了解该建议可能产生的影响。然而，实现起来可能很困难或规模太大。Home Assistant 主要依靠贡献者来解决或改进项目。票数多的话题更容易被贡献者注意到，但不保证一定会被认领。

- **_"我发现了一个 bug，而且我很熟悉 GitHub。现在我该在哪里报告我的问题？"_**

  如果你能熟练使用 GitHub，那么请务必[在 GitHub 上提交 issue 报告][github-issues]。

[fixed]: /blog/2020/09/19/summing-up-the-month-of-what-the-heck/#so-what-was-fixed
[forum]: https://community.home-assistant.io/c/what-the-heck/56
[fr]: https://community.home-assistant.io/c/feature-requests/13
[github-issues]: https://github.com/home-assistant/core/issues/new/choose
[Hacktoberfest]: https://hacktoberfest.com/
[streamlined]: /blog/2022/01/19/streamlining-experiences/
[tweet]:https://twitter.com/Frenck/status/1571961147305218055
[Two years ago]: /blog/2020/08/18/the-month-of-what-the-heck/
[it was great]: /blog/2020/09/19/summing-up-the-month-of-what-the-heck/
