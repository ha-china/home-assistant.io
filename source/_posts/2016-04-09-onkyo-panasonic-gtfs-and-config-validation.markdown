---
title: "0.17：Onkyo、Panasonic、GTFS 和配置校验"
description: "Home Assistant 0.17 已发布。"
date: 2016-04-09 23:10:00 UTC
date_formatted: "April 9, 2016"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

又一个出色的版本即将进入你的家。对初学者和更有经验的自动化用户来说，YAML 可能都很难。因此，为了帮助捕捉那些悄悄潜入你文件中的恼人错误，我们一直在努力引入配置校验！特别感谢 [@jaharkes] 对此付出的辛勤工作。配置校验仍处于早期阶段。已添加更多常见平台和组件，但我们尚未完成所有工作。

当我们遇到无效配置时，现在会向你的日志写入一条警告。你可以通过点击最后一个开发者工具在前端中查看这些警告。我们正在研究如何让它更清晰——这仍在进行中。

另一项重要内容是新增了 GTFS 支持。你可能并不知道，GTFS 是世界各地公共交通公司用来发布时刻表的标准。这意味着你现在可以直接在前端中看到下一班公交车/火车等的发车时间。

<img src='/home-assistant/images/supported_brands/onkyo.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/loop.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' /><img src='/home-assistant/images/supported_brands/panasonic.png' style='clear: right; margin-left: 5px; border:none; box-shadow: none; float: right; margin-bottom: 16px;' width='150' />

 - 配置校验（[@balloob]、[@jaharkes]）
 - 传感器：[GTFS] 支持（公共交通开放标准）（[@robbiet480]）
 - 摄像头：新增 [Raspberry PI] 支持（[@LucaSoldi]）
 - Z-Wave：改进了启动可靠性（[@srcLurker]）
 - 媒体播放器：[Onkyo receiver] 现已支持（[@danieljkemp]）
 - 传感器：[Loop Energy] 现已支持（[@pavoni]）
 - 温控器：[Z-Wave] 现已支持（[@coteyr]、[@turbokongen]、[@luxus]）
 - 传感器：[NZBGet] 现已支持（[@justyns]）
 - 媒体播放器：[Panasonic Viera TV] 现已支持（[@florianholzapfel]）
 - 温控器：如果用户使用华氏度，则使用整数度数（[@JshWright]）
 - 前端：更多 Material 设计元素（[@balloob]）

[@balloob]: https://github.com/balloob/
[@coteyr]: https://github.com/coteyr/
[@danieljkemp]: https://github.com/danieljkemp/
[@florianholzapfel]: https://github.com/florianholzapfel/
[@jaharkes]: https://github.com/jaharkes/
[@JshWright]: https://github.com/JshWright/
[@justyns]: https://github.com/justyns/
[@LucaSoldi]: https://github.com/LucaSoldi/
[@luxus]: https://github.com/luxus/
[@pavoni]: https://github.com/pavoni/
[@robbiet480]: https://github.com/robbiet480/
[@srcLurker]: https://github.com/srcLurker/
[@turbokongen]: https://github.com/turbokongen/
[GTFS]: /integrations/gtfs
[Loop Energy]: /integrations/loopenergy
[NZBGet]: /integrations/nzbget
[Onkyo receiver]: /integrations/onkyo
[Panasonic Viera TV]: /integrations/panasonic_viera
[Raspberry PI]: /integrations/rpi_camera
[Z-Wave]: /integrations/zwave/#climate

### 向后不兼容的变更

截至目前，我们尚未发现任何向后不兼容的变更。不过，由于无效配置，Home Assistant 可能无法为你启动。人们常犯的一个错误是，他们在脚本配置中仍然引用 `execute_service`。这里应改为 `service`。
