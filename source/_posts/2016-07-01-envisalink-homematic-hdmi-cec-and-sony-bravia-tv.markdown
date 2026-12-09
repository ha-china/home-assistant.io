---
title: "0.23：Envisalink、Homematic、HDMI-CEC 和 Sony Bravia 电视"
description: "Home Assistant 的这个新版本增加了对 Envisalink、Homematic、Sony Bravia 电视和 HDMI-CEC 的支持。此外，Wink 支持得到了改进，CherryPy 成为新的 WSGI 服务器。"
date: 2016-07-01 00:31:00 +0000
date_formatted: "July 1, 2016"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

Home Assistant 0.23 发布了，其中包含许多好东西。这个版本使我们的测试数量突破 1000 个，测试覆盖率达到 94%！此外，我们在 Raspberry Pi 和 Synology 上的安装问题也已解决。

此版本带来了对两个新生态系统的支持：[Envisalink] 和 [Homematic]。我们现在还可以通过 HDMI 使用 [HDMI-CEC]（在树莓派上可用！）控制您的电视，另一个很酷的功能是[持久通知][persistent notifications]，它允许您在前端添加一条通知，直到您将其关闭为止。

[Wink] 支持通过迁移到 PubNub API 得到了极大改进。这使得 Wink 可以将其系统的变更推送到 Home Assistant。这一改动来得非常及时，因为不知为何我们的 Wink 集成曾向他们的服务器发送了大量请求。感谢 Wink 告知我们，让我们得以解决问题而不是被封禁。

在配置方面，您现在可以将密码[存储][secrets]在操作系统的密钥环中，或者仅存储在一个独立文件中。我们还新增了一个重新加载核心配置的服务，因此在修改 customize 设置后不再需要重启了！

<img src='/home-assistant/images/supported_brands/bravia.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/eyezon.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/homematic.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/openexchangerates.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' />

- 新增对 [Envisalink] 的支持（[警报控制面板][envi-alarm]、[二进制传感器][envi-binary-sensor]、[传感器][envi-sensor]）（[@cinntax]）
- 新增对 [Homematic] 的支持（[二进制传感器][hm-binary-sensor]、[灯][hm-light]、[卷帘][hm-rollershutter]、[传感器][hm-sensor]、[开关][hm-switch]）（[@pvizeli]、[@danielperna84]）
- 全新的 [HDMI-CEC] 组件（[@happyleavesaoc]、[@lukas-hetzenecker]）
- [Wink] 大幅重写，现在可将变更推送到 Home Assistant（[@w1ll1am23]）
- 核心：新增[重新加载核心配置服务][reload core config service]（[@balloob]）
- 新增对[持久通知][persistent notifications]的支持（[@fabaff]、[@balloob]）
- 车库门：新增 [Z-Wave][zwave-garage-door] 支持（[@turbokongen]）
- 卷帘：新增 [Z-Wave][zwave-rollershutter] 支持（[@turbokongen]）
- 媒体播放器：现已支持 [Sony Bravia TV]（[@aparraga]）
- 传感器：现已支持 [Fixer.io]（[@fabaff]）
- 车库门：使用 [Raspberry Pi GPIO 引脚][Raspberry Pi GPIO pins]控制任意车库门（[@kellerza]）
- 传感器：新增 [OpenExchangeRates] 支持（[@arsaboo]）
- 通知：[Pushover] 现已支持目标设备、声音、URL 和优先级（[@dale3h]）
- 传感器：[Netatmo] 现已支持风速、电池和无线电信号（[@Jypy]）
- 记录成功和失败的登录尝试（[@fabaff]）
- 配置：允许将账户信息[提取][secrets]到操作系统密钥环或单独的 YAML 文件中（[@kellerza]）
- 核心：新增不为每个实体过滤重复状态的选项（[@philipbl]）
- HTTP：遵循 Mozilla 的 SSL 建议（[@danieljkemp]、[@AlucardZero]）
- 灯：新增 [Z-Wave 彩色灯泡][zwave-light]支持（[@armills]）
- 核心：新增海拔（elevation）配置选项（[@balloob]）
- 传感器：[OneWire] 支持扩展，新增对 DS18S20、DS1822、DS1825 和 DS28EA00 温度传感器的支持，并支持使用 fuse 挂载设备树的总线主控。（[@Ardetus]）
- 锁：现已支持 [Vera]（[@rhooper]）
- HTTP：迁移到 CherryPy WSGI 服务器，以修复安装和运行时问题（[@balloob]）

### 不向后兼容的变更

- Homematic 温控器的配置已更改，现在依赖于新的 [Homematic] 组件。

### 热修复 0.23.1 - 7 月 2 日

- 将 PyVera 升级到 0.2.13，以修复与 bug 相关的 traceback 和 pyvera 线程终止问题（[@rhooper]）
- HTTP - SSL：在尝试使用 OP_NO_COMPRESSION 之前先检查是否支持（[@AlucardZero]）
- Wink：将 pubnub 降级，以规避 pycryptodome 冲突（[@w1ll1am23]）

### 常见问题

- 配置中引入了 `elevation: ` 用于天气/日出数据。对于现有的[配置][elevation]，请将警告 `[homeassistant.config] Incomplete core config. Auto detected elevation: 665` 中显示的值添加到您的 `configuration.yaml` 文件中。

[@AlucardZero]: https://github.com/AlucardZero/
[@aparraga]: https://github.com/aparraga/
[@Ardetus]: https://github.com/Ardetus/
[@armills]: https://github.com/armills/
[@arsaboo]: https://github.com/arsaboo/
[@balloob]: https://github.com/balloob/
[@cinntax]: https://github.com/cinntax/
[@dale3h]: https://github.com/dale3h/
[@danieljkemp]: https://github.com/danieljkemp/
[@danielperna84]: https://github.com/danielperna84/
[@fabaff]: https://github.com/fabaff/
[@happyleavesaoc]: https://github.com/happyleavesaoc/
[@Jypy]: https://github.com/Jypy/
[@kellerza]: https://github.com/kellerza/
[@lukas-hetzenecker]: https://github.com/lukas-hetzenecker/
[@philipbl]: https://github.com/philipbl/
[@pvizeli]: https://github.com/pvizeli/
[@rhooper]: https://github.com/rhooper/
[@turbokongen]: https://github.com/turbokongen/
[@w1ll1am23]: https://github.com/w1ll1am23/
[envi-alarm]: /integrations/envisalink
[envi-binary-sensor]: /integrations/envisalink
[envi-sensor]: /integrations/envisalink
[Envisalink]: /integrations/envisalink/
[HDMI-CEC]: /integrations/hdmi_cec/
[hm-binary-sensor]: /integrations/homematic
[hm-light]: /integrations/homematic
[hm-rollershutter]: /integrations/homematic/
[hm-sensor]: /integrations/homematic
[hm-switch]: /integrations/homematic
[Homematic]: /integrations/homematic/
[Netatmo]: /integrations/netatmo#sensor
[OneWire]: /integrations/onewire
[OpenExchangeRates]: /integrations/openexchangerates
[Pushover]: /integrations/pushover
[secrets]: /topics/secrets/
[Vera]: /integrations/vera
[Wink]: /integrations/wink/
[zwave-garage-door]: /integrations/zwave/#cover
[zwave-light]: /integrations/zwave
[zwave-rollershutter]: /integrations/zwave/#cover
[Fixer.io]: /integrations/fixer
[persistent notifications]: /integrations/persistent_notification/
[reload core config service]: /getting-started/customizing-devices/#reloading-customize
[Sony Bravia TV]: /integrations/braviatv
[Raspberry Pi GPIO pins]: /integrations/rpi_gpio/#remote-raspberry-pi-cover
[elevation]: /getting-started/basic/
