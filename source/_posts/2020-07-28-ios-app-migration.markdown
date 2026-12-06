---
title: "Migrating the iOS Companion App to Nabu Casa"
description: "Overview of why we are changing the app's author and what you need to do"
date: 2020-07-28 00:00:00
date_formatted: "July 28, 2020"
comments: false
author: Robbie Trencheny
author_twitter: robbie
categories: Announcements
og_image: /images/blog/2020-07-28-ios-app-migration/social-update.png
---
大家好，我是你们的朋友和伙伴、iOS 开发者 Robbie，这里有一个关于 Home Assistant iOS 伴侣应用变更的重要更新，以及你们作为用户需要采取的几个步骤。

## 有什么变化？

最近，我将 Home Assistant 应用从我的个人 Apple 开发者账户转移到了 Nabu Casa, Inc. 拥有的新 Apple 开发者账户。为什么？因为 Apple 对个人账户有一些愚蠢的限制，使得在应用的整个生命周期内与他人协作几乎不可能（请不要告诉 Tim 或 Craig 我说他们的限制很愚蠢）。这意味着当我的工作或个人生活非常忙碌时，应用更新的频率远低于我的期望。这些限制还导致，如果我明天被公交车撞了，其他人就无法轻松地在 App Store 上更新这个应用。企业账户没有这些限制。账户上的任何人都可以随时更新应用，而不需要依赖我 Robbie 来按按钮。这将使协作更容易，并确保应用在我离开很久之后也能永远可用。

## 为什么是 Nabu Casa？

为什么我们把它转移给 Nabu Casa, Inc. 而不是 Home Assistant, Inc.？简短的回答是，根本不存在 Home Assistant, Inc.。Apple 要求企业账户必须由……企业拥有。真正的企业。而 Home Assistant 并不是。Nabu Casa 是最佳选择。需要非常明确的是，Nabu Casa 现在并不拥有这个应用。版权和许可证没有改变。它仍然完全开源。我不会停止我在这个应用上的工作，其他人也不会。Nabu Casa 只是发布该应用所用的账户。同样坚如磐石的隐私保证一如既往地适用。对你来说唯一可见的变化将是 App Store 中显示的作者名称（Nabu Casa, Inc 而不是 Robert Trencheny）。

## 这是否意味着应用要收费了？

不。

## 你需要做什么？

目前，我们正在等待 Apple 批准新账户发送[重要通知](https://companion.home-assistant.io/docs/notifications/critical-notifications)的权限。完成后，我们将从新的企业账户发布一个更新（版本 2020.5）。由于 Apple 的限制，更新后你需要重新进行一次身份验证才能继续使用该应用。之后（假设一切正常）你就全部搞定了，应用将照常运行。集成没有任何变化，推送通知没有任何变化，你的动作仍然在那里，等等。请记住，根据你的设备设置，这个更新很可能会自动进行，这就是我们提前告诉你这一切的原因。

## 这会在什么时候发生？

遗憾的是，我们还不确定，目前预计不会早于 8 月 10 日。正如我所提到的，我们正在等待新的企业账户被授予重要通知权限。这个时间框架完全由 Apple 决定，我们无法控制。我们一定会通过 [Twitter](https://twitter.com/home_assistant) 和 [Facebook](https://www.facebook.com/homeassistantio) 向你提供最新消息，所以请务必关注我们！当前版本的应用也会在临近时发送一条推送通知。我们目前正在与我们出色的翻译团队合作为其进行翻译，同时翻译将包含在 2020.5 更新中的应用内说明。

一如既往地感谢你成为 Home Assistant 伴侣应用的用户。如果你喜欢这个应用，请留下评价，这是让火焰继续燃烧的燃料。
