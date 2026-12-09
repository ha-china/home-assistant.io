---
title: "2015年3月11日发布说明"
description: "2015年3月11日的发布说明"
date: 2015-03-11 18:36 0000
date_formatted: "March 11, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

距离 Theodor 为 Home Assistant 引入 YAML 支持才过去一个多星期，但已经发生了如此多的变化，是时候总结一下近期的更新了。在介绍亮点之前，我要感谢 [andythigpen](https://github.com/andythigpen)、[jamespcole](https://github.com/jamespcole) 和 [theolind](https://github.com/theolind) 的大量错误修复、功能增强和新的贡献。谢谢！

__监控本地资源。__<br>
Theodor 贡献了一个新的传感器平台，让你可以监控磁盘使用率、内存使用率、CPU 使用率和正在运行的进程。该平台已取代了 process 组件，后者现在已被视为弃用。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: systemmonitor
    resources:
      - type: disk_use_percent
        arg: /home
      - type: memory_free
      - type: process
        arg: kodi
```

__实验性 Z-Wave 支持__<br>
现在有了使用 Z-Wave USB 棒连接 Z-Wave 网络的实验性支持。目前它只能将 Z-Wave 传感器集成到 Home Assistant 中。我们的目标是在添加对其他 Z-Wave 设备的支持之前，让更多人进行测试。

这个新组件构建在 [python-openzwave](https://code.google.com/p/python-openzwave/) 之上。该软件包目前没有在 PyPi 上分发，因此我们添加了一个脚本 `scripts/build_python_openzwave` 来在你的机器上安装它。或者，你也可以使用开箱即用的 Docker 镜像。

开发过程使用的是 AEON Z-Wave USB 棒和 AEON Z-Wave MultiSensor。

```yaml
# Example configuration.yaml entry
zwave:
  usb_path: /dev/ttyUSB0
```

__语音控制__<br>
Home Assistant 的语音控制初始版本已经发布。当前的实现由两部分组成。

第一部分是一个名为 `conversation` 的组件，它暴露了 `conversation/process` 服务。该服务能够处理文本并将其转换为设备命令。目前它仅支持 `Turn <Friendly Name> <on/off>` 格式的命令。

第二部分是对前端的升级，使用 Chrome 中的语音转文字功能，让用户可以通过语音发出命令。如果你使用的是 Chrome，可以在[演示页面](/home-assistant/demo/)中试用。

```yaml
# Example configuration.yaml entry
conversation:
```
