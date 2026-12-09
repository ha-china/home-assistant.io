---
title: "esphomelib - 在 Home Assistant 中使用 ESP 的全面解决方案"
description: "使用 esphomelib 套件，让 ESP 的使用变得非常简单。"
date: 2018-06-05 06:24:55 +0000
date_formatted: "June 5, 2018"
author: Otto Winter
author_twitter: OttoWinter_
categories: How-To ESP8266
og_image: /images/blog/2018-06-esphomelib/social.png
---

[ESP8266](https://www.espressif.com/products/socs/esp8266) 和 [ESP32](https://www.espressif.com/products/socs/esp32) 是价格极其低廉、支持 WiFi 的微控制器，它们已经成为许多 DIY 家庭自动化项目的基础。甚至不少制造商，例如 iTead 及其 Sonoff 设备，也因其极具竞争力的价格而选择了这些控制器。

多年来，借助 ESPEasy 或 Sonoff-Tasmota 等热门项目，为这些微控制器设置一些基本功能也变得非常简单：你只需下载它们的固件并将其烧录到芯片上。但如果你曾尝试超越这些框架的基本功能集，进行一些自定义，你可能会发现这并不容易。很多时候，你最终不得不从网上下载某个 Arduino 代码项目，并根据自己的需求进行修改。

这正是 esphomelib 的用武之地：[esphomelib 套件](https://esphome.io/)是一套工具，其设计目标就是实现最佳的用户体验。esphomelib a) 无需改动*任何一行*代码即可实现大量自定义，b) 拥有完整的 Home Assistant 集成。在 esphomelib 生态系统中，你基本上只需编写一个简单的 YAML 配置文件。其余的工作，如编译、烧录、上传等，都会自动完成。

<!--more-->

## 安装

举个例子可能最能说明问题。要使用 esphomeyaml，主要有两种方式：通过 [HassIO 加载项](https://esphome.io/guides/getting_started_hassio.html)，或通过[命令行](https://esphome.io/guides/getting_started_command_line.html)。对于 esphomeyaml 加载项，你只需将 "[https://github.com/esphome/esphome](https://github.com/esphome/esphome)" 添加为加载项仓库（参见[安装第三方加载项](/home-assistant/hassio/installing_third_party_addons/)）。然后选择并安装"esphomeyaml"，等待安装完成。之后，你就可以启动该加载项并查看网页界面。

在命令行中，你只需使用下面所示的 pip 命令安装 **Python 2** 软件包。然后访问 `localhost:6052` 查看仪表盘。

```bash
pip2 install esphomeyaml
esphomeyaml config/ dashboard
# Alternative for docker users:
docker run --rm -p 6052:6052 -p 6123:6123 -v "$PWD":/config ottowinter/esphomeyaml /config dashboard
```

<div class="videoWrapper">
  <iframe width="853" height="480" src="https://www.youtube-nocookie.com/embed/uWZmc_MjSWs?rel=0&amp;showinfo=0loop=1&amp;autoplay=1" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
</div>

进入仪表盘界面后，你会看到一个简短的设置向导，它会帮助你开始使用 esphomeyaml 并创建一个基本配置。你最终会得到一个类似这样的配置文件。

```yaml
esphomeyaml:
  name: livingroom
  platform: ESP8266
  board: nodemcuv2

wifi:
  ssid: "MySSID"
  password: "MyPassword"

mqtt:
  broker: "192.168.178.83"
  username: ""
  password: ""

logger:
ota:
```

此时，你就可以烧录固件了。为此，首先将 ESP 的 USB 线插入运行 esphomeyaml 的设备的 USB 端口，并等待看到"Discovered new serial port"（发现新串口）消息（某些情况下你需要重启加载项）。在顶部导航栏中选择上传端口，然后按下大大的 "UPLOAD" 按钮。如果一切顺利，你现在应该拥有一个正常工作的 esphomelib 节点，并能看到调试日志 🎉

## 添加一些基本功能

说实话，上面的配置相当乏味。它只是连接到 WiFi 和 MQTT，然后闲置着。那么让我们添加一个基本的 [GPIO 开关](https://esphome.io/components/switch/gpio.html)吧！esphomelib 中的 GPIO 开关组件允许你控制 ESP 上任意引脚的 ON/OFF 状态。例如，如果你将此配置添加到 YAML 文件的底部，就是将引脚 `GPIO5` 设置为一个名为 "Living Room Dehumidifer" 的开关。

```yaml
switch:
  - platform: gpio
    name: "Living Room Dehumidifer"
    pin: GPIO5
```
如果你现在再次按下上传（这次 ESP 不需要通过 USB 连接，因为更新[可以通过 WiFi 完成](https://esphome.io/components/ota.html)），你会看到一个开关通过 [MQTT 发现](/home-assistant/docs/mqtt/discovery/)自动出现在 Home Assistant 中。

<p class='img'>
  <img
    src='/home-assistant/images/blog/2018-06-esphomelib/switch.png'
    alt='esphomeyamls setup wizard.'>
  如果启用了 <a href='/home-assistant/docs/mqtt/discovery/'>MQTT
  发现</a>并使用了<a href='/home-assistant/integrations/group/'>默认视图</a>，新配置的开关在 Home Assistant 中的显示效果。
</p>

诚然，使用其他项目也能相当简单地实现这个功能。但一旦你开始添加[灯光](https://esphome.io/index.html#light-components)、[卷帘](https://esphome.io/index.html#cover-components)和[其他传感器](https://esphome.io/index.html#sensor-components)，esphomelib 的模块化设计就真正开始大放异彩了。

## 另请参阅

- [查看完整的入门指南（包括如何从其他项目迁移）](https://esphome.io/guides/)
- [特定设备的设置指南](https://esphome.io/#devices)
- [支持的传感器/执行器列表](https://esphome.io/)
- 如果需要帮助，请加入 [discord 服务器](https://discord.gg/KhAMKrd)。
