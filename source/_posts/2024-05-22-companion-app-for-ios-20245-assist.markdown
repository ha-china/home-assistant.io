---
layout: post
title: "iOS 伴侣应用 2024.5：让 Assist 来帮你 🍎"
description: "迄今为止 Assist 在 iOS 和伴侣应用方面的进展。"
date: 2024-05-22 00:00:02
date_formatted: "May 22, 2024"
author: Bruno Pantaleão
comments: true
categories: iOS Release-Notes
og_image: /images/blog/2024-05-ios-assist/ios-og.jpg
---
大家好，我是 Bruno。加入 Nabu Casa 全职从事 Home Assistant iOS 应用开发已经过去了几个月，再次感谢 Home Assistant Link（前身为 Home Assistant Cloud）订阅者让这一切成为可能。今天，我想回顾一下自[版本 2024.1 的上一篇博客文章](/home-assistant/blog/2024/01/29/companion-app-for-ios-20241-carplay/)以来引入的功能，并进一步讨论 Assist 如何集成到 Apple 生态系统中，同时介绍应用的其他一些改进。

![Companion App for iOS 2024.5](/home-assistant/images/blog/2024-05-ios-assist/ios-og.jpg)

<!--more-->

## iOS 上的 Assist

我非常高兴能为 iOS 带来 Assist，它拥有全新的原生界面，并与 iOS 快捷指令和小部件集成，让我们先看一个快速演示：

<lite-youtube videoid="AW_eslcO6AU" videotitle="Assist in Companion App for iOS"></lite-youtube>

在这个演示中，你可以看到 Assist 是通过 iPhone 15 Pro 的"操作按钮"和锁定屏幕小部件触发的。这些只是与 Assist 交互的几种方式，由于它是一个 iOS 快捷指令，你可以用各种有创意的方式触发它。你可以创建一个由扫描 NFC 标签触发的自动化来启动 Assist，甚至可以把它添加到你已经在使用的现有快捷指令中。

### "如果我没有 iPhone 15 Pro 来使用操作按钮怎么办？"

如果能在长按电源键时用 Assist 替代 Siri 那就再理想不过了，但 Apple 不允许这样做。次优选择就是操作按钮。对于没有操作按钮的 iPhone，还有第三种选择，即名为"轻点背面"的辅助功能。请按照 [Apple 页面上的这份指南](https://support.apple.com/en-gb/guide/shortcuts/apd897693606/ios)了解如何配置。

### 小部件

如果轻点背面不适合你，还可以通过主屏幕上的小部件或我们首个 iOS 锁定屏幕小部件来激活 Assist，效果非常棒：

![Assist Widgets](/home-assistant/images/blog/2024-05-ios-assist/widgets.png)

### 辅助功能替代方案

还有"另外一件事"可以用来启动 Assist：iOS 有一个名为"语音控制"的辅助功能，它允许用户基本上完全通过语音命令来操作 iPhone。除此之外，它还允许你添加"自定义命令"，所以……没错！你只需添加"Ok Nabu"，然后选择**运行快捷指令**选项，让它触发"Assist In App"。

有几点需要考虑。我上周末试了一下，虽然很酷，但不如调用 Siri 快。你还需要启用完整的语音控制，因此偶尔会误触发其他命令。

<lite-youtube videoid="ovFqaIiefuo" videotitle="Assist in iOS using accessibility voice control"></lite-youtube>

## 其他亮点

- 我们引入了在后台运行操作小部件的功能，因此你可以快速触发它们，而不必等待应用启动才能看到结果。

- 此版本引入了一种为 iOS 操作创建自动化的简单方法：只需点击"创建自动化"按钮。

- 我们开始改进小部件的性能和功能。我知道大家都有很多好点子，我目前正在为此打好基础，但请继续向我们的 Home Assistant 社区提交功能请求。

- 我们首次发布 CarPlay 集成时，由于列表允许的项目数量限制，未能显示所有区域。自 2024.2 起，我们通过将区域列表的第一行和最后一行用作分页箭头解决了这个问题，因此你现在可以看到所有房间。

- CarPlay 中的操作界面已调整为与 Apple Watch 显示相同的信息，之前我们显示的是"标识符"和"文本"，现在只显示"文本"，以保持各平台之间的一致性。

- 我们还添加了一个重新加载小部件的按钮，因为有时部分用户在更新后小部件可能会变成空白。对于操作，我们添加了一个手动更新服务器创建的操作的按钮，这样你就不需要为此重新打开应用（但请记住，在通过 YAML 添加或删除操作后要重启 HA）。

- 我们 macOS 客户端的内存占用和性能问题是目前 GitHub 上的热门话题，我们已经意识到这些问题，并正在努力改进。由于此版本是朝这个方向迈出的第一步，我们希望得到你的反馈，因为这个问题并非在所有情况下都容易复现。

在结束之前，我想说，在 GitHub 上报告问题对这些伴侣应用的开发非常重要。我们会尽快处理这些问题，并给予必要的关注，以确保你的问题得到解决。我也想借此机会邀请希望参与贡献的 iOS 开发者（无论新手还是资深人士）加入我们。给我发个消息，我们可以一起合作、加快进度，我很乐意帮助你入门。
