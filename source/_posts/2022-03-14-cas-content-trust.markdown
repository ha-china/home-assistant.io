---
layout: post
title: "Content Trust with Home Assistant & Codenotary CAS"
description: "Ability to verify that the updates which we deliver are the same as the update that you have fetched."
date: 2022-03-14 00:00:00
date_formatted: "March 14, 2022"
author: Pascal Vizeli
author_twitter: pvizeli
comments: true
categories:
- Announcements
---
我们开始使用 [Codenotary CAS](https://cas.codenotary.com/) 更新 Home Assistant 的内容信任机制。

借助内容信任，我们可以确保你的系统只运行由原作者发布的容器/软件。这里的作者可以是 Home Assistant 项目本身，也可以是例如附加组件开发者。这是一个重要的安全方面，因为它可以保护你的实例免于运行可能带有恶意性质的软件。内容信任会验证你下载、安装或升级的软件与其创建者发布的版本完全一致，并确保没有任何人在过程中篡改它。

Codenotary CAS 构建在一种去中心化、密码学一致且可验证的数据库技术 [immudb](https://github.com/codenotary/immudb) 之上。它被用来存储所有这些受信任内容的签名。

借助 immudb，我们将能够自行托管部分受信任内容签名数据（我们目前还没有这样做）。它甚至可以作为 Home Assistant 附加组件提供，供用户在本地安装。需要了解的重要一点是，CAS 不会上传任何用户数据进行验证，所有操作都在本地完成，这正是我们喜欢的方式。
当你安装或更新系统中已签名的部分时，它会检查 CAS 数据库，确保该镜像未被撤销（类似于 SSL 的 CRL），并验证下载内容（我们通过多个公共端点提供）与你系统刚刚下载的更新完全一致。

在推出新系统的过程中，我们遇到了一些问题，导致用户在 3 月 11 日约 12 小时内无法安装更新，对此我们深表歉意。多亏 Codenotary 工程师的帮助，我们得以快速、有序地解决了问题。

Pascal
