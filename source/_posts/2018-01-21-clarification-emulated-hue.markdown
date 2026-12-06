---
title: "关于 Emulated Hue 的澄清说明"
description: "Emulated Hue 组件不会被移除，我们也绝不会从 Home Assistant 中移除任何功能来迫使你订阅 Community Support Package。"
date: 2018-01-21 01:00:00
date_formatted: "January 21, 2018"
author: Paulus Schoutsen
author_twitter: balloob
categories: Public-Service-Announcement
---

关于 Emulated Hue 组件的未来，目前流传着一些误解，我想在此澄清事实。**Emulated Hue 组件不会被移除，我们也绝不会从 Home Assistant 中移除任何功能来迫使你通过订阅 Community Support Package 来支持 Home Assistant 项目。**

人们之所以担心 Emulated Hue 组件的未来，是因为一条弃用消息中的措辞不当。这条消息是[一年前引入的][pr2]，当时我们弃用了 Emulated Hue 组件的配置选项 `type: alexa`：

> Alexa type is deprecated and will be removed in a future version

那个配置选项本不应该叫 `type: alexa`，而应该叫 `mode: legacy`。仔细想想，模拟某个东西为什么会根据使用者而具有不同的模拟模式呢？这意味着两种模拟模式中必有一种是错误的。

旧的实现并非 100% 正确。它与 Alexa（最初的目标）配合使用已经足够正确，但与 Google Home 却不行。在修复 Emulated Hue 时，我们添加了 `type: alexa` 以重新启用旧的实现，这样人们就不必费心重新添加他们的 Alexa 设备。该选项被弃用是为了表明我们将来会移除这种不正确的模拟。然而，我们忘记了真正去落实这一点。

我们犯的错误是把正确的模式命名为 `google_home`，尽管它与 Google Home 毫无关系。这让人们感到困惑，他们不断在配置中添加 `type: alexa`，从而触发了弃用警告。

从 Home Assistant 0.62 开始，该警告将被更新，并且还会包含指向这篇博客文章的链接。

更多信息：

- 要了解 Emulated Hue 第一版中哪些地方不正确，请查看修复它的 PR：[Re-org emulated_hue and fix google home][pr1]。
- 阅读[关于如何配置 Emulated Hue 的文档][eh-conf]

[pr1]: https://github.com/home-assistant/home-assistant/pull/4708
[pr2]: https://github.com/home-assistant/home-assistant/pull/5549
[eh-conf]: /integrations/emulated_hue/#configuration
