---
title: "弃用 Python 3.4 支持"
description: "从 0.55 版本开始，Python 3.4 支持将被弃用。计划于 2018 年初移除支持。"
date: 2017-10-06 0:36 +0000
date_formatted: "October 6, 2017"
author: Paulus Schoutsen
author_twitter: balloob
categories: Technology
---

**2018 年 2 月 16 日更新**：
Home Assistant 0.64 将是最后一个支持 Python 3.4 的版本。从 0.65 版本开始，Home Assistant 将要求最低版本为 Python 3.5.3。

---

从下一个版本 0.55 开始，我们将弃用 Python 3.4 支持。目前的计划是在 2018 年初移除对 Python 3.4 的支持。

Python 3.5 于 2015 年 9 月 13 日发布。此后，它已成为 Debian、Ubuntu、Raspbian 和 Hassbian 稳定版本上的默认 Python 安装。我们自己的另一个操作系统 Hass.io 更为先进，已经在运行改进巨大的 Python 3.6。

将最低版本提升到 Python 3.5 是由 Home Assistant 核心驱动的，它基于 asyncio。从 Python 3.5 开始，asyncio 在语言层面获得了改进的支持，引入了专用的关键字 `async` 和 `await`。由于这是在 Python 中进行异步编程的正确方式，我们看到许多异步库要么从一开始就只支持新语法，要么放弃对 Python 3.4 方式的支持。如果不随之迁移，将意味着维护负担的增加，因为我们无法使用库的最新版本。此外，这还会阻止我们的用户利用 Python 3.5 带来的错误修复和性能改进。

#### Hass.io
如果您正在运行 Hass.io，则无需执行任何操作。您的系统将始终保持最新。

#### Hassbian
如果您正在运行 Hassbian，建议您备份配置文件，并在全新安装后恢复它们。不建议升级现有安装。

#### Windows
如果您使用的是 Windows，那么您没有问题，因为我们的 Windows 最低版本要求已经有一段时间是 3.5 了。

#### 其他基于 Debian 的系统
如果您正在运行基于 Debian 的系统，请按照[这些说明][dist-upgrade]进行升级。

[dist-upgrade]: https://linuxconfig.org/raspbian-gnu-linux-upgrade-from-jessie-to-raspbian-stretch-9
