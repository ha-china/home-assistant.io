---
title: "HASSbian 1.1 - 玩具箱"
description: "面向 Home Assistant 的 HASSbian Raspberry Pi 镜像新版本发布"
date: 2017-02-04 05:00:00 -0400
date_formatted: "February 4, 2017"
author: Fredrik Lindqvist
categories: Technology
---

今晚我很高兴地宣布我们的 Raspberry Pi 镜像 **HASSbian 1.1 - The Toy-box** 发布新版本。  
你可能会问为什么叫 Toy-box（玩具箱）？因为它很好地概括了这些变化。

相比之前的镜像，变化有大有小，让我们先从有趣的部分开始。

### Hassbian-scripts
这是一组为你的 Raspberry Pi 安装添加额外功能的脚本。
这些脚本以 `pi` 用户身份运行，并安装一组工具或软件包。
目前包括：
 - 安装 Libcec。添加本地 [HDMI-CEC 支持][cec]。
 - 安装 Mosquitto。从 Mosquitto 项目的官方仓库安装最新的 Mosquitto 软件包和客户端工具。现在包含 websocket 支持。
 - 安装 OpenZWave。安装 OpenZWave 并为使用 USB 或 GPIO ZWave 控制器做好准备。
 - 安装 Samba。安装 Samba 软件包并通过 smb 共享你的配置，使其可以在任何计算机上编辑，无需单独的文件传输软件。此共享未加密，如果你的安装可公开访问，则不建议使用。

所有这些脚本都位于 `/home/pi/hassbian-scripts/` 目录中。该目录实际上是一个在首次启动时克隆的 git 仓库，之后可以轻松更新到最新版本。
要以 `pi` 用户身份更新 hassbian-scripts 目录，请执行以下命令。
```bash
cd hassbian-scripts
git pull
```
要使用任何 hassbian-scripts，请以 `pi` 用户身份执行以下命令。这里以 libcec 脚本为例。
```bash
sudo ./hassbian-scripts/install_libcec.sh
```

有关这些脚本的更多信息，请查看 [hassbian-scripts 仓库][hassbian-repo]。

### 春季大扫除
在这个镜像中，还对基础系统以及生成我们 Raspberry Pi 镜像的脚本进行了不少清理。
 - 更新 pi-gen。我们的构建脚本已升级，以更贴近 Raspbian 镜像。这个镜像基本上是一个 Raspbian lite 镜像，加上 Home Assistant、依赖项以及对基础系统的一小部分更改。
 - 移除了 Mosquitto。没有听起来那么糟糕，因为它的安装已被移至我们新的 hassbian-scripts 之一。
 - 添加了 rng-tools。让你的 HASSbian 安装使用 Raspberry Pi 的硬件熵生成支持。
 - 添加了 avahi-daemon 软件包。你的 Raspberry Pi 现在应该可以通过 [hassbian.local][hassbian-avahi] 访问。
 - 添加了 htop。用户友好的交互式进程监视器。
 - 添加了 tmux。一个出色的终端复用器，让通过 ssh 使用命令行更加轻松。
 - 将 `homeassistant` 用户添加到 `dialout` 组。简化了对需要此权限的硬件（如 ZWave USB 控制器）的使用。

### 未来展望
当然，未来还有更多计划，对于这个镜像将来如何运作，还有更多的计划和期望。
在不久的将来，[@Landrash][landrash-github] 还在开发更多脚本，包括 tellstick、emulated_hue 以及控制 Home Assistant 的脚本。

要参与有关 HASSbian 镜像开发的讨论或做出贡献，请加入我们的 [Discord 聊天服务器][discord]。

要开始使用新镜像，请查看入门部分中的安装说明。

[cec]: /integrations/hdmi_cec/
[hassbian-repo]: https://github.com/home-assistant/hassbian-scripts
[hassbian-avahi]: https://hassbian.local
[landrash-github]: https://github.com/Landrash
[discord]: https://discord.gg/8X8DTH4
