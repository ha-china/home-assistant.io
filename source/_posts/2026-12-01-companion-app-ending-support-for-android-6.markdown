---
layout: post
title: "Companion app: Ending support for Android 6.0"
description: "To keep building a stronger Companion app for Android, we’re ending support for Android 6.0. Read on for all the details."
date: 2026-12-01 00:00:00
date_formatted: "December 1, 2026"
author: Timothy Nibeaudeau
categories:
  - Announcements
og_image: /images/blog/2026-12-companion-app-ending-support-for-android-6/art.webp
---
<img src="/images/blog/2026-12-companion-app-ending-support-for-android-6/art.webp" alt="Companion app: Ending support for Android 6.0" style="border: 0;box-shadow: none;">

为了给所有人打造更好的 <a href="https://play.google.com/store/apps/details?id=io.homeassistant.companion.android" target="_blank" rel="noopener">Home Assistant Companion app</a>，我们正在更新该应用所支持的 Android 版本。开放是我们运营的核心理念，因此我们希望清楚地说明有哪些变化，以及这对用户意味着什么。<!--more-->

从 Companion 应用的 2026.11.2 版本开始，我们将不再支持 Android 6.0。Android 6.0 支持的最后一个版本将是 2026.11.1。

以下是您需要了解的全部内容。

## 我们为什么要做出这一改变

帮助您长期使用自己的设备是我们认真对待的承诺。您不应该仅仅为了继续使用 Companion 应用而需要一部新的手机或平板电脑。这就是为什么我们尽可能长时间地支持较旧的 Android 版本。但有时，我们所使用的构建工具会改变其要求，我们也必须随之改变。

Companion 应用基于 <a href="https://developer.android.com/jetpack" target="_blank" rel="noopener">Jetpack</a> 构建，这是 Google 的 Android 核心库集合。Google 正在将其中许多库的最低要求从 Android 6.0（API 23，2015 年发布）提升到 Android 7.0（API 24，2016 年发布）。我们对 Jetpack 库有很深的依赖，继续支持 Android 6.0 将意味着不得不使用这些库的旧版本，并错过新版本中的修复、功能和安全更新。这与我们去年[结束对 Android 5.0 和 5.1 的支持](/blog/2025/07/23/companion-app-for-android/)的原因相同。

根据 Google 的设备分布数据，将 Android 7.0 作为最低要求意味着我们仍然可以覆盖全球 99.2% 的活跃 Android 设备。在 Companion 应用每月 160 万活跃设备中，大约有 650 台（0.04%）运行 Android 6.0。做出这一改变使我们能够为绝大多数用户群体保持应用的最新状态。

## 这对您意味着什么

以下是变化的概览：

- Android 6.0 的最后一次 Companion 应用更新将是 2026.11.1 版本。
- 从 2026.11.2 版本开始，最低支持版本将为 Android 7.0。

这_并不意味着_您的 Android 6.0 设备将停止工作。Companion 应用将保持安装并继续正常运行——只是不会再收到新的更新。

最后一个兼容版本（2026.11.1）将仍然可以在 Play 商店获取，也可以在 GitHub 上以 <a href="https://github.com/home-assistant/android/releases/tag/2026.11.1" target="_blank" rel="noopener">APK 文件</a> 的形式获取。<a href="https://github.com/home-assistant/android" target="_blank" rel="noopener">源代码</a> 也将继续在 GitHub 上开放，供任何想要自行构建该应用的人使用。

## 展望未来

这样的改变确保了 Companion 应用在未来对每个人都能保持快速和强大。没有您的支持，这些工作都不可能实现，我们感谢您的理解，让我们继续共同发展 Home Assistant。我们期待未来的发展。
