---
title: "0.24：SQLAlchemy、KNX、Join by Joaoapps 和 SimpliSafe。"
description: "Home Assistant 的这个新版本包含对 KNX、Join by Joaoapps 和 SimpliSafe 的支持。从现在起，我们的新数据库后端是 SQLAlchemy，它为您存储数据提供了更大的灵活性。"
date: 2016-07-16 12:00:00 +0000
date_formatted: "July 16, 2016"
author: Fabian Affolter
author_twitter: fabaff
categories:
- Release-Notes
- Core
---

Home Assistant 0.24 发布了，它为您的家庭带来了大量新集成（integration）。其中包含一些针对历史记录的结构性更改，需要您采取一些操作，所以请继续阅读。

[MapQuest] 已于 2016 年 7 月 11 日（星期一）停止提供免费且直接的瓦片访问。我们找到了一个非常酷且合适的替代方案 [CARTO]。他们允许我们使用他们的瓦片来显示地图。感谢 [CARTO]。

[Roy Hooper][@rhooper] 做了一项非常出色的工作，将历史记录支持从绑定 SQLite 迁移为使用 ORM SQLAlchemy。这意味着您现在可以为历史记录使用**任何** SQL 后端。因此，除了 SQLite 之外，您现在还可以使用 MySQL 或 PostgreSQL 等数据库。不过，这需要您安装 [SQLAlchemy] 并运行一条命令来迁移现有的历史记录。我们通过引入一个新的命令行脚本，尽力让这一过程尽可能无缝：

```bash
pip3 install SQLAlchemy
hass --script db_migrator --config /path/to/config
```

如果您使用默认的配置目录，可以省略 `--config` 选项。运行脚本时加上 `--help` 可以查看更多选项。

<img src='/home-assistant/images/supported_brands/joaoapps_join.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='https://brands.home-assistant.io/knx/logo.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/tp-link.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' />

- 配置：改进了存储[密钥（secrets）][secrets]的支持（[@kellerza]）
- 传感器：支持 Yahoo! Weather（[@pvizeli]）
- 向命令行添加脚本以暴露高级选项（[@balloob]）
- 报警：现已支持 [SimpliSafe][simplisafe]（[@w1ll1am23]）
- 核心：Recorder 组件切换为使用 SQLAlchemy（[@rhooper]）
- 新增对 [Join by Joaoapps][join-joaoapps] 的支持，包括 [Join Notify][join-notify]（[@nkgilley]）
- 媒体播放器：[Plex] 在服务器离线时不再刷屏日志（[@dale3h]）
- 传感器：[APCUPSd Sensor][apcupsd-sensor] 现在支持名称、图标和单位（[@dale3h]）
- 锁：[Verisure] 实体现在将使用名称而不是序列号作为实体（entity）ID（[@turbokongen]）
- [StatsD] 现在也可以导出属性（[@bah2830]）
- 新增对 [KNX] 的支持（[@usul27]）
- 开关：现已支持 [TPLink] HS100/HS110（[@GadgetReactor]）
- [RFXtrx] 的稳定性修复（[@Danielhiversen]）
- 对 [Z-Wave] 的微调（[@turbokongen]）
- 灯：[Brightness] 现在被限制在 0-255 范围内（[@keatontaylor]）
- 温控器：[Radiotherm] 现已支持 HVAC 模式（[@danieljkemp]）
- 传感器：[Google Travel] 时间现在可以为起点/终点使用动态位置（[@bah2830]）
- 通知：允许向 [Telegram] 发送照片（[@pvizeli]）
- 前端：改进加载时间（[@balloob]）
- 前端：修复待机后流媒体不重新连接的问题（[@balloob]）
- 前端：切换状态后，在重置开关之前最多等待两秒以获取新状态（[@balloob]）

### 热修复 0.24.1 - 7 月 21 日

在我们发现迁移器中的一个 bug 之后发布的快速热修复，该 bug 导致其无法处理位于非标准位置的数据库。感谢 [@n8henrie] 和 [@AlucardZero]。

### 不向后兼容的更改

- 迁移现有数据库（见上文）。
- [APCUPSd Sensor][apcupsd-sensor] 已更新。这需要您修改 `configuration.yaml` 文件。
- Verisure 锁的实体 ID 将会改变。这是一次性的更改，但应该能提高可读性。

[@bah2830]: https://github.com/bah2830/
[@balloob]: https://github.com/balloob/
[@dale3h]: https://github.com/dale3h/
[@danieljkemp]: https://github.com/danieljkemp
[@GadgetReactor]: https://github.com/GadgetReactor
[@keatontaylor]: https://github.com/keatontaylor
[@kellerza]: https://github.com/kellerza/
[@nkgilley]: https://github.com/nkgilley
[@pvizeli]: https://github.com/pvizeli/
[@rhooper]: https://github.com/rhooper/
[@turbokongen]: https://github.com/turbokongen/
[@usul27]: https://github.com/usul27
[@w1ll1am23]: https://github.com/w1ll1am23/
[@n8henrie]: https://github.com/n8henrie/
[@AlucardZero]: https://github.com/AlucardZero/
[@Danielhiversen]: https://github.com/danielhiversen


[apcupsd-sensor]: /integrations/apcupsd#sensor
[Brightness]: /integrations/light/
[CARTO]: https://carto.com/
[Google Travel]: /integrations/google_travel_time
[imap-sensor]: /component/sensor.imap/
[join-joaoapps]: /integrations/joaoapps_join/
[join-notify]: /integrations/joaoapps_join
[KNX]: /integrations/knx/
[MapQuest]: https://www.mapquest.com/
[Plex]: /integrations/plex#media-player
[Radiotherm]: /integrations/radiotherm/
[recorder]: /integrations/recorder/
[secrets]: /topics/secrets/
[simplisafe]: /integrations/simplisafe
[SQLAlchemy]: http://www.sqlalchemy.org/
[StatsD]: /integrations/statsd/
[Telegram]: /integrations/telegram
[TPLink]: /integrations/tplink
[Verisure]: /integrations/verisure
[Z-Wave]: /integrations/zwave/
[RFXtrx]: /integrations/rfxtrx/
