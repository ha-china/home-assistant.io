---
title: "PocketCHIP 运行 Home Assistant"
description: "在 PocketCHIP 上体验 Home Assistant。"
date: 2016-07-06 05:00:00 +0000
date_formatted: "July 06, 2016"
author: Fabian Affolter
author_twitter: fabaff
categories: How-To
og_image: /images/blog/2016-07-pocketchip/social.png
---

<img src='/home-assistant/images/blog/2016-07-pocketchip/pocketchip-logo.png' style='clear: right; border:none; box-shadow: none; float: right; margin-bottom: 12px;' width='200' />
一年多以前，我参与了 [Next Thing Co.](https://www.nextthing.co/) 的"CHIP - 世界上第一台九美元电脑"的 [kickstarter 众筹活动](https://www.kickstarter.com/projects/1598272670/chip-the-worlds-first-9-computer/description)。出于这个创意，我选择了 PocketCHIP。显示屏、内置存储（因此不需要 SD 卡）、电池供电以及键盘都是非常不错的特性。上周，一个包裹到了……

<!--more-->

得益于 [Next Thing Co.](https://www.nextthing.co/) 及其售价确实只有 9 美元的 CHIP，单板计算机所需的空间变小了。没有以太网和 HDMI 输出也帮助实现了这一点。不过我猜下一轮开发周期会让我们能够把这些板子连同有线网络和 SATA 接口一起塞进一个火柴盒里。

<p class='img'>
  <img src='/home-assistant/images/blog/2016-07-pocketchip/size.png' />
  Cubieboard、OrangePi One 和 CHIP 的大小对比。
</p>

如果你开始使用 PocketCHIP，你看起来肯定会像一个黑莓（Blackberry）或 Game Boy 用户。打字全靠两个拇指 :-)

首先做一些调整，比如设置 `sudo`、升级现有安装、修改密码、启用 ssh，以及删除那些烦人的东西，然后安装 Home Assistant。没什么好说的……过程很直接。为了完整起见，下面是我所做操作的记录。

默认提供的是 Debian 安装。这意味着 Home Assistant 的一些依赖项是缺失的。我没有检查 PocketCHIP 的新版本构建是否会包含它们。所以，在执行 `$ sudo apt-get update` 之后，安装这些依赖项需要一两分钟。

```bash
sudo apt-get install python3-dev python3-pip python3-venv
```

和往常一样，我在 [venv](https://docs.python.org/3/library/venv.html) 中运行 Python 应用程序。

```bash
pvenv ha
```

让我们激活刚创建的环境。

```bash
cd ha
source bin/activate
```

如果你还没见过接下来的两条命令，那你应该访问我们的[首页](/home-assistant/)。

```bash
pip3 install homeassistant
hass --open-ui
```

在低分辨率屏幕上使用 `surf` 的浏览体验并不太好。大多数智能手机，即使是非常便宜的，其触摸屏分辨率也更高。不过没关系，[`midori`](https://twitter.com/fabaff/status/748852317047418880) 也不怎么样。

<p class='img'>
  <img src='/home-assistant/images/blog/2016-07-pocketchip/pocketchip.png' />
  运行 Home Assistant 前端的 PocketCHIP
</p>

有了 PocketCHIP 和 Home Assistant，你就可以在一台 49 美元、带触摸屏、内置 UPS 和键盘的设备上运行你的家庭自动化。借助显示屏上方提供的 GPIO，你甚至可以把 PocketCHIP 直接连接到传感器和执行器上。
