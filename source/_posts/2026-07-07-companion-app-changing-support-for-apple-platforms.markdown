---
layout: post
title: "Companion app: Changing support for Apple platforms"
description: "To build a stronger Companion app for everyone, we’re discontinuing support for iOS 15, watchOS 8, and macOS 11. Read on for all the details."
date: 2026-07-07 00:00:00
date_formatted: "July 7, 2026"
author: Bruno Pantaleão
categories: Announcements
og_image: /images/blog/2026-07-companion-app-changing-support-for-apple-platforms/art.webp
---
<img src="/images/blog/2026-07-companion-app-changing-support-for-apple-platforms/art.webp" alt="Companion app: Changing support for Apple platforms" style="border: 0;box-shadow: none;">

我们正在更新 <a href="https://apps.apple.com/us/app/home-assistant/id1099568401" target="_blank" rel="noopener noreferrer">Home Assistant Companion app</a> 所支持的 Apple 平台，并且由于透明是我们工作的核心，我们希望坦诚地说明即将发生的变化。

从 Companion app 2026.8.0 版本开始，我们将不再支持 iOS 15、watchOS 8 和 macOS 11。这些平台最后支持的版本将是 2026.7.1。

<!--more-->

以下是您需要了解的全部信息：

## 我们为什么要做出这一改变

在 Home Assistant，我们致力于帮助您长期使用您的设备。我们知道您的硬件是您每天依赖的东西，这也是我们尽可能让 Companion app 在旧设备上持续运行的原因。然而，无限期地支持旧版操作系统是有代价的，它会限制我们采用现代技术的能力。

从今年九月起，<a href="https://developer.apple.com/xcode/system-requirements/" target="_blank" rel="noopener noreferrer">Apple 的开发者工具</a> 将正式停止支持 watchOS 8 和 macOS 11，这使得我们在技术上难以继续为它们构建应用。由于目前只有不到 1% 的用户仍在运行这些旧版操作系统，此次更新让我们能够为社区中的绝大多数用户打造面向未来的 Companion app。

通过将精力集中在当前的操作系统版本上，我们可以长期保持代码库的可维护性。这一转变消除了一些长期存在的限制，因为旧版操作系统一直限制着我们改进用户体验、稳定性和性能的能力，包括添加 Apple Watch 复杂功能和更高级的小组件等功能。

## 这对您意味着什么

变化概要：

- 这些平台的最后一次 Companion app 更新将是 2026.7.1 版本。
- 在 2026.7.1 版本之后，Companion app 的最低支持版本将为 iOS 16.4、watchOS 9 和 macOS 12。

重要的是，这 _并不意味着_ 您的旧 iOS 设备将无法使用。您仍然可以通过设备网页浏览器中的 Home Assistant 前端来控制您的家，该前端仍然得到完全支持，并每月定期更新。

最后一个兼容的 Companion app 版本（2026.7.1）也将继续在 App Store 上提供，<a href="https://github.com/home-assistant/iOS" target="_blank" rel="noopener noreferrer">源代码</a> 也将继续在 GitHub 上开放，供任何想要自行编译应用的用户使用。

## 展望未来

此次更新意味着未来每个人都能拥有一个更强大、更出色的 Companion app，这也是我们让 Home Assistant 不断演进的一部分。我们感谢您对这一变化的理解与支持，并期待构建下一个精彩。
