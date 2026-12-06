---
layout: post
title: "Disabling new login page functionality"
description: "Why we are removing the redesigned login page introduced in release 2023.12 in patch 2023.12.3."
date: 2023-12-14 00:00:00
date_formatted: "December 14, 2023"
author: Paulus Schoutsen
author_twitter: balloob
comments: true
categories: Public-Service-Announcement
---
在[2023.12 版本](https://www.home-assistant.io/blog/2023/12/06/release-202312/)中，我们为 Home Assistant 添加了重新设计的登录页面。它会检测您是否通过本地家庭网络访问 Home Assistant，如果是，则会呈现一个重新设计的登录体验，显示您的用户资料。如果您从家庭网络之外访问 Home Assistant，登录页面仍会像以前一样要求输入用户名和密码。

我们听到了社区的担忧，即此功能可能会使您的 Home Assistant 实例面临来自本地网络内的用户枚举攻击。能够访问您本地网络的恶意行为者可以获取所有 Home Assistant 用户的名称和头像，并利用这些信息使攻击您的 Home Assistant 实例变得更容易。

12 月 10 日有人就此提交了安全问题报告，我们已接受并发布了相应的 [GitHub 安全公告](https://github.com/home-assistant/core/security/advisories/GHSA-jqpc-rc7g-vf83)，并在 12 月 14 日发布的 2023.12.3 补丁版本中禁用了重新设计的登录页面功能。

在研究我们收到的反馈时，我们不安地发现，遇到新登录页面问题的用户往往使用了配置不当的反向代理。当反向代理配置不正确时，Home Assistant 将无法再区分来自本地家庭网络的流量和来自公共网络的流量。这些用户在从家庭网络之外访问 Home Assistant 时会看到重新设计的登录页面。

为了提高这些用户的网络安全，我们正在研究如何利用 Home Assistant 检测更多配置不当的代理变体，并向用户告知相关情况。

我们重新设计登录页面，是因为我们认为本地家庭网络属于您家中的隐私范围，是一个可以展示其中成员的可信环境。我们假设在本地网络上尝试登录的用户也是可信的，并允许查看其他用户资料，这与 Microsoft、Apple、Netflix 及其他公司在其产品中的假设类似。

话虽如此，我们确实听到了您的声音，并认真对待您的反馈，以及配置不当的反向代理给用户带来的潜在安全风险。感谢您让我们注意到这个问题，并坦诚地表达您的担忧。
