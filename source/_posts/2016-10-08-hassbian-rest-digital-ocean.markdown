---
title: "0.30：更多异步、HASSbian、Digital Ocean、统计、REST"
description: "更多异步化、HASSbian 镜像、Digital Ocean 支持、统计、Västtrafik 公共交通，以及 Hacktoberfest。"
date: 2016-10-08 03:04:05 +0000
date_formatted: "October 08, 2016"
author: Fabian Affolter
author_twitter: fabaff
categories:
- Release-Notes
- Core
---

是的，仅仅九天之后就迎来了 0.30。别担心，我们会尽量保持惯常的发布周期，不会开始每天发布。

我们猜您已经知道了：[Raspberry Pi 镜像][pi-image] 现已可用。对于 Hassbian，[@Landrash] 将 Home Assistant 设置中最核心的部分整合到了一个易于使用的镜像中，适用于 Raspberry Pi 设备系列。Hassbian 还很年轻，因此我们期待收到[反馈][hassbian-forum]、[问题报告][hassbian-forum]和[建议][hassbian-forum]来改进它。

开发的很大一部分资源仍然集中在将 Home Assistant 进一步推向异步编程的工作上。这是一项劳动密集型任务，会带来段错误，以及在某些传感器组合使用时的不稳定实例。其好处是在不久的将来会带来更快的速度。

为了缩短您测试的运行时间，[@balloob] 做了大量调整。目前 RFXtrx 测试已被排除，这将您在 Pull Request 上运行测试所需的时间缩短了一半。

### 文档

所有配置示例条目现在都已精简。这应该有助于避免初学者和新手遇到问题，因为他们只会得到所需的内容，而不是包含所有可选条目的完整示例。如果您的 `configuration.yaml` 文件中的某个条目有问题，错误消息会提供一个指向文档的 URL。

<p class='img'>
  <img src='/home-assistant/images/screenshots/config-validation-url.png' />
</p>

[Hacktoberfest] 一开始，就有大量针对文档的 Pull Request 涌入。向所有参与者致以巨大的"感谢"。特别地，我们想给 [@hillaryfraley] 一块饼干。她迄今为止创建了大约十几个 Pull Request，不仅修复了拼写错误，还完善了完整的章节。[Hacktoberfest] 仍在进行中，我们期待收到更多 Pull Request。

### 统计

通过[统计传感器][stats-sensor]，我们想介绍一种类似于[模板传感器][template-sensor]或[趋势传感器][trend-sensor]的新传感器。该传感器从另一个传感器获取数值，并对数据进行一些统计分析。它会在一组样本上计算平均值/均值、最小值/最大值、总和、标准差和方差，这些可以在您的自动化规则中使用。如果源是二进制传感器（binary sensor），则会统计状态变化次数。

由于结果是即时处理的，您仍需要使用数据库中的数据来对存储的信息进行深入分析。请查看最新的[笔记本][notebook]，了解如何使用您的 Home Assistant 数据库进行统计。

### REST！我们不……

我们在处理 RESTful API 的实现上做了大量工作。[@w1ll1am23] 扩展了 [aREST] 平台，以显示 aREST 单元是否可用。aREST 实现现在也包含在配置检查中。更多详情请查看"不向后兼容的变更"部分。

[REST 传感器][rest-sensor]现在支持 HTTP 认证（basic 和 digest）以及自定义请求头。这将允许您访问受保护的资源。这个示例传感器将访问 GitHub 并获取最新的发布版本号，同时绕过未认证请求的速率限制。

{% raw %}

```yaml
sensor
  - platform: rest
    resource: https://api.github.com/repos/home-assistant/home-assistant/releases/latest
    username: YOUR_GITHUB_USERNAME
    password: YOUR_GITHUB_ACCESS_TOKEN
    authentication: basic
    value_template: "{{ value_json.tag_name }}"
    headers:
      Accept: application/vnd.github.v3+json
      Content-Type: application/json
      User-Agent: Home Assistant REST sensor
```

{% endraw %}

### 其他

- GitHub 在最近的一次更新中发布了评审功能。这将在您评审一个打开的 Pull Request 时，让您对自己的评论有更多控制。
- 感谢 [@robbiet480]，我们现在运行着 [mention-bot]。当您创建新的 Pull Request 时，它会帮助您识别潜在的评审者。
- [Home Assistant 社区论坛][forum]现在增加了一个名为"Installation"的板块。

### 所有变更

<img src='/home-assistant/images/supported_brands/digital_ocean.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/volvo.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/dark_sky.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' /><img src='/home-assistant/images/supported_brands/vasttrafik.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='100' />

- Core：很多东西现在都是异步的了（[@balloob]）
- Nest：支持运行模式（[@jawilson]）
- Z-Wave：对命令类和设备类的大规模更新（[@turbokongen]）
- Digital Ocean：新增用于控制 droplet 的[开关][do-switch]和用于监控 droplet 的[二进制传感器][do-bin-sensor]（[@fabaff]）
- Cover：支持 [MySensors 窗帘][mysensors-cover]（[@OttoWinter]）
- Wink：支持 oAuth2 和中继传感器（[@w1ll1am23]）
- Sensor：[Forecast][darksky] 的更新间隔现在可配置（[@KlaasH]）
- Core：失败的登录尝试现在会作为持久通知报告（[@fabaff]）
- Climate：温度转换现在在 Climate 对象中可用（[@pvizeli]）
- Notify：更新为接受列表（[@robbiet480]）
- Device tracker：支持追踪您的 [Volvo]（[@molobrakos]）
- Switch：Flux 改进（[@jawilson]）
- InfluxDB：连接超时（[@simonszu]）
- Sensor：新增可用的 MySensors 类型（[@MartinHjelmare]）
- Switch：现在支持 [ANEL PwrCtrl][pwrctrl-switch] 设备（[@mweinelt]）
- Frontend：配置文件的路径现在在前端可见（[@justweb1]）
- Homematic：扩展的设备支持（RF、IP 和有线设备）（[@pvizeli]、[@danielperna84]）
- Sensor：用于[统计分析][stats-sensor]的新传感器（[@fabaff]）
- Sensor：[REST 传感器][rest-sensor]支持请求头和 HTTP 认证（[@fabaff]）
- Device tracker：支持加密的 Owntracks 负载（[@molobrakos]）
- Tests：改进 HTML5 通知测试（[@capellini]）
- Wink：支持 Wink 烟雾和一氧化碳探测器（[@w1ll1am23]）
- Sensor：加入了 [TED5000][ted5000] 传感器（[@gwendalg]）
- Sensor：支持 [Västtrafik][vasttrafik] 公共交通（[@persandstrom]）
- Notify：Pushetta 不再在启动时发送消息（[@Danielhiversen]）
- Sensor：[Forecast.io][forecast] 传感器被 [Dark Sky][darksky] 取代（[@fabaff]）
- Device Tracker：`known_device.yaml` 文件现在会被验证（[@kellerza]）
- 次要功能和错误修复由 [@tchellomello]、[@pavoni]、[@fabaff]、[@pvizeli]、[@lwis]、[@turbokongen]、[@Danielhiversen]、[@persandstrom]、[@balloob]、[@robbiet480]、[@sam-io]、[@bbangert] 以及您——如果您在这里被遗漏了——完成。

### 0.30.1 版本 - 10 月 8 日

 - Device Tracker `known_devices.yaml` 验证现在更加宽容（[@kellerza]）
 - 处理大于 9 的 X10 灯编号（[@mtl010957]）
 - 修复没有模板的命令行窗帘（[@roidayan]）

### 0.30.2 版本 - 10 月 12 日

- 处理名称中带连字符的 Volvo（[@molobrakos]）
- 修复某些 html5 推送通知配置选项在首次使用后被丢弃的问题（[@T3m3z]）
- 修复使用自动发现时的 Homematic 设备名称（[@pvizeli]）
- 使 zigbee 设备配置中的 'pin' 变为可选（[@flyte]）
- 修复向附加了目标的服务发送通知时（例如 `notify.html5_unnamed_device_2`），目标未作为列表提交给平台，导致对字符串中的每个字符进行迭代的问题。（[@robbiet480]）
- 修复 Slack 目标（[@fabaff]）
- 修复 Pushover 目标（[@Nixon506E]）

### 不向后兼容的变更

- `automation` 中所有已弃用的条件选项都已被移除（自 5 月起已弃用，并已向您的控制台打印警告）：
  - `use_trigger_values` 已移除。您必须将触发器复制到条件中，并调整为正确的配置。
  - `condition_type` 已移除。请改用 `condition: or`。
  - 要指定条件的类型，请使用 `condition:` 而不是 `platform:`。
- [Forecast.io][forecast] 已更名为 [Dark Sky][darksky]。请将您的 `- platform: forecast` 替换为 `- platform: darksky`。
- [传感器][arest-sensor]和[开关][arest-switch]平台之间的 [aREST][arest] 配置已对齐。

### 如果您需要帮助……
……请毫不犹豫地使用我们的[论坛](https://community.home-assistant.io/)，或加入我们的[聊天](https://discord.gg/home-assistant)。发布说明已启用评论，但更建议您使用前述的沟通渠道。谢谢。

[@balloob]: https://github.com/balloob
[@bbangert]: https://github.com/bbangert
[@capellini]: https://github.com/capellini
[@Danielhiversen]: https://github.com/Danielhiversen
[@danielperna84]: https://github.com/danielperna84
[@fabaff]: https://github.com/fabaff
[@gwendalg]: https://github.com/gwendalg
[@hillaryfraley]: https://github.com/hillaryfraley
[@jawilson]: https://github.com/jawilson
[@justweb1]: https://github.com/justweb1
[@kellerza]: https://github.com/kellerza
[@KlaasH]: https://github.com/KlaasH
[@Landrash]: https://github.com/Landrash
[@lwis]: https://github.com/lwis
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@molobrakos]: https://github.com/molobrakos
[@mweinelt]: https://github.com/mweinelt
[@OttoWinter]: https://github.com/OttoWinter
[@pavoni]: https://github.com/pavoni
[@persandstrom]: https://github.com/persandstrom
[@pvizeli]: https://github.com/pvizeli
[@robbiet480]: https://github.com/robbiet480
[@sam-io]: https://github.com/sam-io
[@simonszu]: https://github.com/simonszu
[@tchellomello]: https://github.com/tchellomello
[@turbokongen]: https://github.com/turbokongen
[@w1ll1am23]: https://github.com/w1ll1am23
[@mtl010957]: https://github.com/mtl010957
[@roidayan]: https://github.com/roidayan
[@T3m3z]: https://github.com/T3m3z
[@flyte]: https://github.com/flyte
[@Nixon506E]: https://github.com/Nixon506E

[arest]: https://arest.io/
[arest-sensor]: /integrations/arest#sensor
[arest-switch]: /integrations/arest#switch
[darksky]: /integrations/darksky
[do-bin-sensor]: /integrations/digital_ocean#binary-sensor
[do-switch]: /integrations/digital_ocean#switch
[forecast]: /integrations/darksky
[forum]: https://community.home-assistant.io/
[Hacktoberfest]: /blog/2016/10/02/hacktoberfest/
[hassbian-forum]: https://community.home-assistant.io/c/installation/hassbian
[mention-bot]: https://github.com/mention-bot
[mysensors-cover]: /integrations/cover.mysensors/
[notebook]: https://nbviewer.jupyter.org/github/home-assistant/home-assistant-notebooks/blob/master/other/database-statistics.ipynb
[pi-image]: /blog/2016/10/01/we-have-raspberry-image-now/
[pwrctrl-switch]: /integrations/anel_pwrctrl
[rest-sensor]: /integrations/rest
[stats-sensor]: /integrations/statistics
[ted5000]: /integrations/ted5000
[template-sensor]: /integrations/template
[trend-sensor]: /integrations/trend
[vasttrafik]: /integrations/vasttrafik
[Volvo]: /integrations/volvooncall
