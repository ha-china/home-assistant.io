---
title: "30 分钟在 Pi Zero W 上运行 Home Assistant"
description: "在 Pi Zero W 上安装 Home Assistant（Hassbian）"
date: 2017-05-01 09:00:00
date_formatted: "May 1, 2017"
author: Avraham David Gelbfish
author_twitter: adgelbfish
categories: How-To
og_image: /images/blog/2017-05-hassbian-pi-zero/home_assistant_plus_rpi_600x315.png
---

<p class="img">
  <img src="/home-assistant/images/blog/2017-05-hassbian-pi-zero/home_assistant_plus_rpi_600x315.png" />
</p>

{% warning %}

  ***本文是一篇非常过时的***指南。如果你按照本文操作，你将安装一个非常过时的 Hassbian 版本，而且所用的硬件平台也只适合测试。***我们强烈建议你不要按照本文操作***。

{% endwarning %}

昨天看到 [HASSbian 1.21 的发布公告](/home-assistant/blog/2017/04/30/hassbian-1.21-its-about-time/)，是不是超级兴奋？

今天我们将把最新的 HASSbian 刷写到 [Raspberry Pi Zero W](https://www.raspberrypi.org/products/raspberry-pi-zero/) 上。
**还有一个额外的好处**：除了一根用于供电的 USB 线之外，不需要任何其他线缆！

你需要准备：
- 一块 Raspberry Pi Zero W（一台内置 WiFi 的超棒微型电脑）
- 一张 microSD 卡
- 一个 USB 电源
- WiFi
- 一台台式机或笔记本电脑

让我们开始吧！

首先，从[这里](https://github.com/home-assistant/pi-gen/releases/tag/v1.21)下载 HASSbian 1.21 镜像。

解压它。

将其刷写到 microSD 卡上。如果你需要刷写工具，可以试试 [balenaEtcher](https://www.balena.io/etcher)。

刷写完成后，拔出再重新插入。你应该会看到一个名为 "boot" 的驱动器。

就在这个驱动器的根目录下（不要放进任何文件夹），创建一个名为 `wpa_supplicant.conf` 的文件。

配置文件的内容应该类似于这样：
（你可能需要根据自己的配置进行调整，提示请见[这里](https://www.raspberrypi.org/documentation/configuration/wireless/wireless-cli.md)）

```txt
network={
    ssid="YOUR_WIFI_NETWORK_NAME_HERE"
    psk="YOUR_WIFI_PASSWORD_HERE"
    key_mgmt=WPA-PSK
}
```

接下来，把 SD 卡插入 Raspberry Pi Zero W，然后接通电源。

大约一分钟后，使用你的 SSH 客户端连接到 HASSbian（在 Mac 上是 `hassbian.local`），用户名为 `pi`。默认密码是 `raspberry`。

建议修改密码。为此，请使用 `passwd` 命令。

接下来，在 SSH 控制台中输入以下两条命令：

```bash
sudo systemctl enable install_homeassistant.service
sudo systemctl start install_homeassistant.service
```

等待大约 15-20 分钟，瞧！你就已经在 30 分钟内让 Home Assistant 运行在你的 Raspberry Pi Zero W 上了。

要试用它，请访问 `http://hassbian:8123`，如果你使用的是 Mac，则访问 `http://hassbian.local:8123`。

有关 HASSbian 的更多详细信息，请查看相关文档。
