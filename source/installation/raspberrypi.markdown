---
title: "Raspberry Pi"
description: "在 Raspberry Pi 上安装 Home Assistant"
installation_type: raspberrypi
---
{% comment %}
Included section for this page is located under source/_includes/installation
{% endcomment %}

{% assign board = "Raspberry Pi" %}
{% assign installation_media = "SD card" %}

## 建议的硬件

我们需要准备一些东西来开始安装 Home Assistant。

- [Raspberry Pi 5](https://www.amazon.com/dp/B0CRSPKPNG) 或 [Raspberry Pi 4](https://www.amazon.com/dp/B07TC2BK1X)，以及[电源适配器](https://www.amazon.com/dp/B07TYQRXTK)（请确保选择至少有 2&nbsp;GB 内存的型号）。
- [Micro SD 卡](https://www.amazon.com/dp/B07G3GMRYF)。
  - 理想情况下，请选择 [Application Class 2](https://www.sdcard.org/developers/overview/application/index.html) 的卡。查看卡上的 **A2** 标签。Application Class 2 的卡在小读写操作方面表现更好，更适合承载应用程序。
  - 请确保使用至少 32&nbsp;GB 的卡。
- SD 卡读卡器。大多数笔记本电脑已内置，但如果没有，可以购买一个[独立的 USB 适配器](https://www.amazon.com/dp/B0B9QZ4W4Y)。品牌无所谓，选最便宜的即可。
- [以太网线](https://www.amazon.com/dp/B00N2VISLW)。安装时必需。安装完成后，Home Assistant 可以通过 Wi-Fi 工作，但以太网连接更可靠，强烈推荐使用。

{% note %}
请记住确保为您的 Raspberry Pi 使用[合适的电源适配器](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html#power-supply)。手机充电器可能不适用，因为有些充电器只设计为对该厂商的手机提供满功率。电脑上的 USB 端口也无法提供足够的电力，切勿使用。
{% endnote %}

## 安装 Home Assistant Operating System

本指南介绍如何使用 Raspberry Pi Imager 将 {% term "Home Assistant Operating System" %} 安装到您的 Raspberry Pi 上。

### 将镜像写入 SD 卡

1. 按照 [https://www.raspberrypi.com/software/](https://www.raspberrypi.com/software/) 上的说明，在您的电脑上下载并安装 Raspberry Pi Imager。
   - 故障排除：如果您的平台不支持 Raspberry Pi Imager，您可以[下载 Home Assistant 镜像](#downloading-the-home-assistant-image)，并使用其他镜像烧录工具，例如 Balena Etcher。
2. 打开 Raspberry Pi Imager 并选择 **OS**。
    ![Open Raspberry Pi Imager](/home-assistant/images/installation/rpi_imager_start.png)
3. 选择操作系统类型：
   - 依次选择 **Other specific-purpose OS** > **Home automation** > **Home Assistant**。
    ![Choose the operating system type: Other specific-purpose OS](/home-assistant/images/installation/rpi-ha-1.webp)
4. 选择与您的硬件匹配的 Home Assistant OS（RPi&nbsp;4 或 RPi&nbsp;5）。
    ![Choose the Home Assistant OS](/home-assistant/images/installation/rpi-ha-2.webp)
5. 选择存储设备：
   1. 将 SD 卡插入电脑。注意：卡上的内容将被覆盖。
   2. 选择您的 SD 卡。
    ![Select the storage](/home-assistant/images/installation/rpi-select-sd-card.png)
6. 将安装程序写入 SD 卡：
   1. 要开始该过程，请选择 **Next**，然后选择 **Write**。
   2. 等待 Home Assistant OS 写入 SD 卡。
    ![Select write](/home-assistant/images/installation/rpi_choose_write.png)
7. 选择 **Finish** 并弹出 SD 卡。

### 启动您的 Raspberry Pi

您无需先在 Raspberry Pi 上安装或配置其他操作系统。

1. 将 SD 卡插入您的 Raspberry Pi。
2. 将以太网线的一端连接到 Raspberry Pi，另一端连接到路由器或网络交换机。使用与您的电脑相同的网络，并确保该网络可以访问互联网。
3. 连接电源以启动设备。

### 访问 Home Assistant

在连接 Raspberry Pi 后的几分钟内，您就可以访问您的新 Home Assistant。

- 在桌面系统的浏览器中，输入 <a href="http://homeassistant.local" target="_blank">homeassistant.local</a>。

{% note %}
如果您运行的是较旧版本的 Windows，或者网络配置较为严格，您可能需要通过 <a href="http://homeassistant" target="_blank">homeassistant</a> 或 `http://X.X.X.X`（将 X.X.X.X 替换为您的 Raspberry Pi 的 IP 地址）来访问 Home Assistant。

如果 Home Assistant 在不带端口号的情况下无法打开，请尝试 <a href="http://homeassistant.local:8123" target="_blank">homeassistant.local:8123</a>、<a href="http://homeassistant:8123" target="_blank">homeassistant:8123</a> 或 `http://X.X.X.X:8123`。
如果端口 `80` 已被占用（例如您使用了反向代理），Home Assistant 会使用端口 `8123`。
{% endnote %}

- 此页面变为可用所需的时间取决于您的硬件。在 Raspberry Pi 4 或 5 上，此页面应在一分钟内可用。
  - 如果在 Pi 4 或 5 上 5 分钟后仍未显示，可能是镜像未正确写入。
    - 请尝试重新烧录 SD 卡，甚至可以尝试更换一张 SD 卡。
  - 如果仍然无效，请查看 Raspberry Pi 上的控制台输出。
    - 为此，请通过 HDMI 连接一台显示器。

恭喜！您已完成 Raspberry Pi 的设置！

### 下载 Home Assistant 镜像

如果您的平台不支持 Raspberry Pi Imager，您可以下载 Home Assistant 镜像并使用其他镜像烧录工具，例如 Balena Etcher。

要将镜像下载到您的电脑，请复制适用于 Raspberry Pi 4 或 5 的正确 URL（注意：下面有两个不同的链接！）：

{% tabbed_block %}
{% for variant in site.installation.types[page.installation_type].variants %}

- title: {{ variant.name }}
  content: |

    {% raw %}```{% endraw %}text
    https://github.com/home-assistant/operating-system/releases/download/{{site.data.version_data.hassos[variant.key]}}/haos_{{ variant.key }}-{{site.data.version_data.hassos[variant.key]}}.img.xz
    {% raw %}```{% endraw %}

{% endfor %}
{% endtabbed_block %}

在 Home Assistant Operating System 安装完成并可访问后，您现在可以继续进行入门引导（onboarding）。

{% include getting-started/next_step.html step="Onboarding" link="/getting-started/onboarding/" %}

<div style="margin-top:50px">
<p>
    <i>我们可能会从本文中链接的购买中获得佣金。</i></p>
</div>

## 安装 Home Assistant Container

虽然我们推荐使用 {% term "Home Assistant Operating System" %}，但您也可以使用 {% term "Home Assistant Container" %} 方法来安装 Home Assistant。要了解其限制和安装说明，请参阅 [Home Assistant Container on Raspberry Pi](/home-assistant/installation/raspberrypi-other/)。
