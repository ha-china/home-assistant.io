---
title: "Logitech's stance on local APIs"
description: "Change of mind, Logitech is now committed to maintaining their local XMPP API for the Harmony Hub."
date: 2018-12-19 00:01:00
date_formatted: "December 19, 2018"
author: Paulus Schoutsen
author_twitter: balloob
categories: Public-Service-Announcement
---
#### 本文最初谈到的是，Logitech 在移除其私有但被广泛使用的本地 API 之后，不愿再支持本地 API。这一决定已被撤销，本篇博文已不再适用于 Logitech。有关这些事件的更多信息，请参阅[这篇博文][blog-remove-api]。

Logitech 决定移除其 Logitech Harmony 集线器上一个被广泛使用的本地 API。我们一直在[这里][blog-remove-api]跟踪这一事件。这在我们的用户以及其他智能家居解决方案的用户中引起了很大的骚动，这些用户集成了 Logitech Harmony 集线器，却突然惊觉自己的智能家居瘫痪了。对于本就忙碌的假日季来说，这可不是个好的开始！

都 2018 年了，很多这样的讨论都在 Twitter 上展开。在浏览这些讨论时，我们看到了 Logitech 智能家居产品营销高级经理 [Todd Walker] 的这样一番表态：

<blockquote class="twitter-tweet" data-lang="en"><p lang="en" dir="ltr">目前，我们暂无计划增加对本地控制的支持。</p>&mdash; Todd Walker (@ToddW_Logitech) <a href="https://twitter.com/ToddW_Logitech/status/1075222154726100993?ref_src=twsrc%5Etfw">2018年12月19日</a>
</blockquote>

我们对此有很多看法，但觉得 Twitter 用户、同时也是 Home Assistant 贡献者的 [Jon Maddox] 已经恰如其分地表达了这些观点：

<blockquote class="twitter-tweet" data-conversation="none" data-lang="en"><p lang="en" dir="ltr">你应该明白，任何这类……仅支持云端控制的……设备，体验都是比较差的，对吧？<br><br>为什么要强制用户承受云端请求往返所带来的延迟？请更加努力地把产品做得更好，而不是进一步夺取用户对它的控制权。</p>&mdash; Jon Maddox (@maddox) <a href="https://twitter.com/maddox/status/1075275432243666945?ref_src=twsrc%5Etfw">2018年12月19日</a>
</blockquote>

<blockquote class="twitter-tweet" data-conversation="none" data-lang="en"><p lang="en" dir="ltr">Harmony 智能助手的技能仅限于 1 个集线器。你们会解决这个问题吗？ <br><br>对于我们靠自己已经实现的功能，你们的官方实现其实反而更差。<br><br>我觉得如果情况不是这样，人们的怨气会小一些。</p>&mdash; Jon Maddox (@maddox) <a href="https://twitter.com/maddox/status/1075275973086625792?ref_src=twsrc%5Etfw">2018年12月19日</a>
</blockquote>

<blockquote class="twitter-tweet" data-conversation="none" data-lang="en"><p lang="en" dir="ltr">如果其中只有一个能与 Alexa 配合使用，我们为什么要购买不止一个 Harmony 集线器？我们利用本地 API 打造了自己的受支持体验，做到私密、安全、更快速，而且支持不止 1 个集线器。<br><br>这就意味着我们会掏钱购买不止 1 个集线器。这真的是一件很棒的事情。</p>&mdash; Jon Maddox (@maddox) <a href="https://twitter.com/maddox/status/1075276431985467392?ref_src=twsrc%5Etfw">2018年12月19日</a>
</blockquote>

<blockquote class="twitter-tweet" data-conversation="none" data-lang="en"><p lang="en" dir="ltr">最后，（一吐为快 😄），封锁本地 API 并强迫用户转向纯云端方案并不会更安全。 <br><br>家庭网络是可信区域。企业云则已被一次又一次地证明并不那么安全。</p>&mdash; Jon Maddox (@maddox) <a href="https://twitter.com/maddox/status/1075276977022689282?ref_src=twsrc%5Etfw">2018年12月19日</a>
</blockquote>

<blockquote class="twitter-tweet" data-conversation="none" data-lang="en"><p lang="en" dir="ltr">我可以对我自己的家庭网络负责。但我无法确定你的网络是否也可信。 <br><br>请考虑接纳这些用户。创建一个经过身份验证的本地 API。本地控制才是唯一能够保证私密、安全且可靠地掌控未来家中设备的方式。</p>&mdash; Jon Maddox (@maddox) <a href="https://twitter.com/maddox/status/1075277380267229184?ref_src=twsrc%5Etfw">2018年12月19日</a>
</blockquote>

[blog-remove-api]: /blog/2018/12/17/logitech-harmony-removes-local-api/
[Todd Walker]: https://twitter.com/ToddW_Logitech
[Jon Maddox]: https://twitter.com/maddox
