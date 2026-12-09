---
title: "现已支持 Verisure 设备和现代 TP-Link 路由器"
description: "新增对 Verisure 开关、传感器和湿度计以及现代 TP-Link 路由器的支持"
date: 2015-08-17 20:00 0000
date_formatted: "August 17, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

这是一个修复了自上次发布以来出现的一些问题的次要缺陷修复版本。请尽快在 Home Assistant 目录中运行 `git pull` 进行升级。

本次发布是我们测试覆盖率的一个重大里程碑，因为我们已经突破了 80%！需要说明的是，这主要涵盖核心组件和自动化组件。与 IoT 设备通信的平台已被排除在外。

由于我们不想仅仅推送缺陷修复，本次发布还包含了一些新增内容：

 - 由 [@chrisvis](https://github.com/chrisvis) 贡献了对 ArcherC9 系列等现代 TP-Link 路由器的支持。
 - 由 [@qrtn](https://github.com/qrtn) 贡献了对 MQTT 主题订阅的改进支持

__Verisure 支持__
<img src='/home-assistant/images/supported_brands/verisure.png' style='border:none; box-shadow: none; float: right;' height='50' /> 由 [@persandstrom](https://github.com/persandstrom) 贡献了 Home Assistant 对集成你的 [Verisure](https://www.verisure.com/) 警报器、湿度计、传感器和温度计的支持。

```yaml
# Example configuration.yaml entry
verisure:
  username: user@example.com
  password: password
  alarm: 1
  hygrometers: 0
  smartplugs: 1
  thermometers: 0
```
