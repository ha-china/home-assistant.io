---
layout: post
title: "R.I.P Hassbian"
description: "The end of Hassbian"
date: 2019-10-26 06:00:00
date_formatted: "October 26, 2019"
author: Fredrik Lindqvist
author_twitter: Landrash
comments: true
categories: Announcements
---
曾经是最简单的 Home Assistant 安装方式，如今到了该退役的时候了。

## R.I.P Hassbian

你们中的一些人可能会好奇为什么 Hassbian 要退役，我会尽量给出一个合理的理由。
首先是那个由来已久的因素：**时间**。作为 Hassbian 的主要开发者，我一直无法给予它所需的时间和关注，也几乎没有其他人推动这个项目继续前进。唯一的例外是 [@ludeeus]，在镜像被改造为使用正规的 apt 软件包和软件仓库时，大部分繁重的工作都是由他完成的。
其次，作为一种安装方式，它对大多数人来说已不再是最佳选择。Hass.io 在我能想到的几乎所有方面都已经超越了 Hassbian。

## Hassbian 的下一步

由于 Hassbian 已经存在了相当长的一段时间，有不少用户不希望 Hassbian 消失。为了让这些用户尽可能轻松地过渡，以下是计划。

- 托管 Hassbian 项目文件的 [pi-gen] 和 [hassbian-scripts] 仓库将被迁移到一个新的组织下。
- 我将在 2019 年第四季度中期进行最后一次发布。该镜像将托管在 [pi-gen] 仓库中。
- [pi-gen] 仓库将被重构，以便配合标准的 [raspbian] 镜像使用，只需少量修改，任何想要创建自己"类似 Hassbian"镜像的人都可以使用。这一直都是可行的，只是当前的仓库相对于 Raspbian 镜像目前的布局来说有些过时。
- [hassbian-scripts] 软件包将进行最后一次发布，并继续托管在 Gitlab 上。我们将做一些小的修改，以反映项目的变更。

## Hassbian 用户的下一步

Hassbian 镜像一直力求等同于手动安装 Raspbian Lite 再添加一些软件包。
对于所有 Hassbian 用户来说，实际上不会有任何重大变化；至于文档，请参考[在 Raspberry Pi 上手动安装]方法。

## 替代方案

如果你想继续使用类似的方式，可以看看[在 Raspberry Pi 上手动安装]，因为 Hassbian 正是在它的基础上创建的。
对于其他人，我衷心推荐 Hass.io，因为这就是我个人现在在使用的（它正是我曾希望 Hassbian 能成为的样子，但更好）。

## 最后但同样重要的是

最后但同样重要的是，感谢所有以任何方式为 Hassbian 项目和镜像做出贡献的人。

[@ludeeus]: https://github.com/ludeeus
[pi-gen]: https://github.com/Hassbian/pi-gen
[hassbian-scripts]: https://github.com/Hassbian/hassbian-scripts
[在 Raspberry Pi 上手动安装]: /docs/installation/raspberry-pi/
[raspbian]: https://www.raspberrypi.org/downloads/raspbian/
