---
layout: post
title: "Companion app for iOS 2023.12: Let’s go!"
description: "Bruno Pantaleão has joined Nabu Casa as an iOS engineer and will work on improving the experience of the Companion App for iOS users. 2023.12 brings us Apple Thread credentials sharing, a new WatchOS icon, a **Select All** scene toggle, and a **What’s New** link."
date: 2023-12-27 00:00:02
date_formatted: "December 27, 2023"
author: Bruno Pantaleão
comments: true
categories: iOS Release-Notes
og_image: /images/blog/2023-12-ios-lets-go/ios-og.png
---
对于期待 iOS 伴侣应用拥有更多功能和更快开发速度的朋友们，我们有好消息要宣布！我，Bruno Pantaleão，已加入 Nabu Casa 担任 iOS 工程师（当然，也会参与 watchOS、iPadOS 和 macOS 应用的开发），并计划延续 Robbie Trencheny、Zac West 以及社区所做出的杰出工作，给予 iOS 应用应有的关注。那么，让我们来聊聊本月 2023.12 版本的应用吧！

![Companion App for iOS 2023.12](/images/blog/2023-12-ios-lets-go/ios-og.png)

<!--more-->

## Apple Thread 网络凭据共享

如果你拥有 HomePod 或 Apple TV，并且在 Home Assistant 中也有一个 Thread 边界路由器，你可能希望利用 Apple 的网络来控制家中的设备。现在，你可以将 Apple 的 Thread 凭据导入 Home Assistant，然后将 Apple 设为首选的 Thread 网络。

![Apple Thread network credentials sharing](/images/blog/2023-12-ios-lets-go/1.png)

## 全新的 watchOS 应用图标

我们使用全新的 Home Assistant 标志更新了 Apple Watch 应用图标。

![New watchOS App Icon](/images/blog/2023-12-ios-lets-go/2.png)

## watchOS 一键切换所有场景

以前，你必须逐个禁用场景才能将它们从 Apple Watch 上隐藏。如果你和我一样拥有 Philips Hue 网桥，你可能会看到许多自动生成的场景（比如下方的"浴室专注"和"浴室北极光" :D），它们并不总是需要在手表上显示。我们在 iOS 伴侣应用中添加了一个按钮，现在可以快速切换所有场景。

![Toggle all scenes for watchOS](/images/blog/2023-12-ios-lets-go/3.png)

## 在应用中随时了解"新功能"

我们在伴侣应用设置中添加了一个**新功能？**链接，方便你快速查看最新的应用发布说明。

![Keep up with Whats new in the App](/images/blog/2023-12-ios-lets-go/4.jpeg)

## 2024.01 将不再支持 iOS 12、13 和 14

在新的一年里，我们将进行一些清理工作，以确保 iOS 伴侣应用为未来做好准备。为此，我们将在伴侣应用的 2024.01 版本中停止支持 iOS 12、13 和 14。我们知道，许多用户将旧手机和平板电脑改造成家庭仪表盘和控制器，这与我们对可持续发展的关注是一致的。这也是我们尽可能让应用在旧设备上长期运行的原因。

目前，只有不到 1% 的用户（根据用户授权与 Apple 共享数据的 App Store 分析数据）仍在使用这三个 iOS 版本。继续支持它们会让代码库难以维护，并阻碍我们使用更新的 iOS 功能。这一改动将让新贡献者更容易放心地为 iOS 代码库做出贡献，这也是我的目标之一。拥有更现代化的代码库后，我们可以投入更多精力处理 PR，并帮助其他贡献者获得所需的一切，让他们能够放心地提交 PR。

这并不意味着你的 iOS 12、13 或 14 设备将无法使用。如果你的设备无法升级到 iOS 12 以上版本，例如 2014 年的 iPhone 6 或 iPad Mini 3，你仍然可以通过浏览器访问你的 Home Assistant。其他目前能够运行 iOS 13 或 14 的设备都可以升级到 iOS 15 或更高版本，并使用新版 iOS 伴侣应用。

## 路线图

想知道我们的 Apple 应用路线图上有哪些内容吗？我们仍在规划中，但可以期待进一步的开发，让 Home Assistant 在 Apple 生态系统中实现更深入的集成，在 iPhone、Apple Watch、iPad 和 Mac 之间带来共享功能——我也很期待上手 Apple Vision Pro，看看它能为开放家居（Open Home）带来哪些可能性。我们还计划改进 Siri 快捷指令小组件，并尽可能支持更多新传感器。另一个我们关注的功能是 Assist；2023 年，我们完成了"语音之年"。Android 用户相比 iOS 用户享受到了一些额外功能，我们希望迎头赶上，将这些功能也带给 iPhone 用户！
