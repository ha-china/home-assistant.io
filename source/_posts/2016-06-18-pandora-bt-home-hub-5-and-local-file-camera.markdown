---
title: "0.22：Pandora、BT Home Hub 5 和本地文件摄像头。"
description: "Home Assistant 的这个新版本主要是为了稳定上一个包含大量核心改进的版本。现在一切都很稳定，未来一片光明。"
date: 2016-06-18 18:06:00 +0000
date_formatted: "June 18, 2016"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

0.22 版本发布的时间到了。这是一个相当艰难的发布周期，我们不得不为核心改进发布两个热修复。但现在看来一切正常，很多人反馈说他们的安装比以往更快，偶尔出现的小问题也不再发生了。

我们知道，新的 Web 技术栈导致在基于 ARM 的平台上安装 Home Assistant 时出现问题。遗憾的是，这包括 Raspberry Pi 和 Synology NAS 系统。我们正在努力寻找更好的解决方案。对于 Raspberry Pi，All-in-One 安装程序会为您搞定一切。我们正在更新我们的[独立的 Raspberry Pi 安装指南]。

这个版本中有两个很酷的功能我想重点介绍。第一个是 Pandora 支持。它基于名为 pianobar 的 CLI 播放器。这意味着运行 Home Assistant 的机器可以连接到音箱，为您的家提供音乐。

<p class='img'>
<img src='/home-assistant/images/screenshots/pandora_player.png' />
</p>

另一个很酷的新功能是本地文件摄像头。乍一看这似乎非常基础，但它允许您使用喜欢的第三方绘图工具生成图表，并将其显示在 Home Assistant 仪表盘上。我们期待看到您能用它做些什么！

<img src='/home-assistant/images/supported_brands/pandora.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/bt.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' />

- 媒体播放器：现已支持 [Pandora] 媒体播放器（[@partofthething]）
- 设备追踪器：现已支持 [BT Home Hub 5]（[@lwis]）
- 摄像头：新的 [local file] 平台可将任何图片显示为摄像头（[@Landrash]）
- 添加 [Sonos] 快照和恢复服务（[@dansullivan86]）
- 设备追踪器：现已支持接入点模式的 [AsusWRT]（[@linjef]）
- 设备追踪器：[AsusWRT] 现已支持使用公钥登录（[@mtreinish]）
- 设备追踪器：[AsusWRT] 现在会自动检测要使用的协议（[@persandstrom]）
- 摄像头：现已支持 [Netatmo]（[@jabesq]）
- 新增 [Swagger.yaml 格式]的 API 文档（[@wind-rider]）
- 媒体播放器：[Cast] 设备现在可以停止（[@michaelarnauts]）
- MySensors：现已支持 [IR 开关设备]及相关服务（[@MartinHjelmare]）
- Bloomsky：现已支持[电压传感器]（[@arsaboo]）
- 传感器：新的 [Plex 传感器]可监控好友从您的 Plex 服务器串流的内容（[@nkgilley]）
- [shell command] 组件现在可以使用模板渲染参数（[@partofthething]）
- 卷帘：现已支持 [Wink]（[@philk]）
- Alexa：更新了[文档][alexa]，展示如何调用脚本和场景（@acockburn）
- 传感器：现已支持 [SNMP]（[@fabaff]）
- 传感器：支持瑞士水文数据（[@fabaff]）

### 重大变更

- 新的 Netatmo 支持使我们更改了 Netatmo 的配置方式。现在通过其独立的组件进行配置。

```yaml
netatmo:
    api_key: API_KEY
    secret_key: SECRET_KEY
    username: username
    password: password
```

### 热修复 0.22.1 - 6 月 20 日

- Insteon Hub 灯光将重新加载

[@acockburn]: https://github.com/acockburn/
[@arsaboo]: https://github.com/arsaboo/
[@dansullivan86]: https://github.com/dansullivan86/
[@jabesq]: https://github.com/jabesq/
[@Landrash]: https://github.com/Landrash/
[@linjef]: https://github.com/linjef/
[@lwis]: https://github.com/lwis/
[@MartinHjelmare]: https://github.com/MartinHjelmare/
[@michaelarnauts]: https://github.com/michaelarnauts/
[@mtreinish]: https://github.com/mtreinish/
[@nkgilley]: https://github.com/nkgilley/
[@partofthething]: https://github.com/partofthething/
[@persandstrom]: https://github.com/persandstrom/
[@philk]: https://github.com/philk/
[@wind-rider]: https://github.com/wind/
[@fabaff]: https://github.com/fabaff/
[AsusWRT]: /integrations/asuswrt
[BT Home Hub 5]: /integrations/bt_home_hub_5
[Cast]: /integrations/cast
[IR switch device]: /integrations/mysensors/
[local file]: /integrations/local_file
[Netatmo]: /integrations/netatmo/
[Pandora]: /integrations/pandora
[shell command]: /integrations/shell_command/
[Sonos]: /integrations/sonos
[Wink]: /integrations/wink/#cover
[alexa]: /integrations/alexa/#working-with-scenes
[Plex sensor]: /integrations/plex#sensor
[Swagger.yaml format]: https://github.com/home-assistant/home-assistant/blob/dev/docs/swagger.yaml
[standalone Raspberry Pi installation guide]: /getting-started/installation-raspberry-pi/
[Voltage sensor]: /integrations/bloomsky/#sensor
[SNMP]: /integrations/snmp#sensor
