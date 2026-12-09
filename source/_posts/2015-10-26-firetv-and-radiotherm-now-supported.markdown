---
title: "0.7.6：Amazon FireTV、Radiotherm 恒温器"
description: "Home Assistant 0.7.6 已发布，修复了大量缺陷，并新增对 Amazon FireTV 和 Radiotherm 恒温器的支持。"
date: 2015-10-26 18:10:00 0000
date_formatted: "October 26, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

经过两周的辛勤工作，我很自豪地宣布 Home Assistant v0.7.6 正式发布。本次发布的主要重点是缺陷、测试覆盖率和文档。我们在这三个方面都超出了预期。缺陷已被修复，[测试覆盖率提升至 85%](https://coveralls.io/builds/3946399)，并且得益于 [@fabaff](https://github.com/fabaff) 和我本人的辛勤工作，网站上的[组件部分](/home-assistant/integrations/)已全面改版。

#### 变更

<img src='/home-assistant/images/supported_brands/radiotherm.png' style='border:none; box-shadow: none; float: right; margin-bottom: 16px;' height='50' /><img src='/home-assistant/images/supported_brands/firetv.png' style='border:none; box-shadow: none; float: right; margin-bottom: 16px; clear: right;' height='50' /><img src='/home-assistant/images/supported_brands/locative.png' style='border:none; box-shadow: none; float: right; margin-bottom: 16px; clear: right;' height='50' />

 - 设备追踪器：现已支持较新的 [TP-Link 路由器](/home-assistant/integrations/tplink)（[@mKeRix](https://github.com/mKeRix)）
 - 警报控制面板：新增[手动警报](/home-assistant/integrations/manual)（[@sfam](https://github.com/sfam)）
 - 恒温器：现已支持 [Radiotherm](/home-assistant/integrations/radiotherm/)（[@toddeye](https://github.com/toddeye)）
 - 媒体播放器：现已支持 [Amazon FireTV](/home-assistant/integrations/androidtv)（[@happyleavesaoc](https://github.com/happyleavesaoc)）
 - 设备追踪器：现已支持 [Geofancy](/home-assistant/integrations/locative)（@wind-rider）
 - 新组件 [Shell Command](/home-assistant/integrations/shell_command/) 可以将 shell 命令暴露为服务（[@balloob](https://github.com/balloob)）
 - [脚本](/home-assistant/integrations/script/) 现在可以使用 `configuration.yaml` 中的 `customize` 键进行自定义（[@balloob](https://github.com/balloob)）
 - 灯光：现已支持 [Hyperion](/home-assistant/integrations/hyperion)（@MakeMeASandwich）
 - 传感器：[aRest](/home-assistant/integrations/arest#sensor) 现在也可以读取引脚（[@balloob](https://github.com/balloob)）
 - 传感器：[Forecast.io](/home-assistant/integrations/darksky) 现在支持在 `configuration.yaml` 中指定单位（[@balloob](https://github.com/balloob)）
 - 恒温器：Heat Control 已完全重写（[@balloob](https://github.com/balloob)）
 - 开关：现已支持 [Rest](/home-assistant/integrations/switch.rest/)（[@bachp](https://github.com/bachp)）
 - 媒体播放器：[Plex](/home-assistant/integrations/plex#media-player) 现在可以被自动发现并自行配置（[@tomduijf](https://github.com/tomduijf)）
 - [Downloader](/home-assistant/integrations/downloader/) 现在会基于配置目录处理相对路径（[@tomduijf](https://github.com/tomduijf)）
 - 折线图将对传感器数据使用插值，并显示恒温器的当前温度和目标温度（[@balloob](https://github.com/balloob)）
 - 设备追踪器：现已支持[通过 ubus 的 OpenWRT](/home-assistant/integrations/ubus)（[@krzynio](https://github.com/krzynio)）

<!--more-->

#### 向后不兼容的变更

作为本次发布的一部分，我们进行了一些清理，这引入了向后不兼容的变更：

**Heat Control 恒温器不再包含调度功能。**
此功能已被完全移除。请改用[自动化组件](/home-assistant/getting-started/automation/)来控制目标温度。

**从脚本调用服务的配置已变更。**
`execute_service:` 已替换为 `service:`。示例请参阅[组件页面](/home-assistant/integrations/script/)。旧方法在一段时间内仍可继续使用。

**场景不再能被关闭。**
场景激活后，不再可以将其关闭。其工作方式不可预测，并会造成大量困惑。

**Downloader 现在将相对路径视为相对于配置目录，而不是当前工作目录。**
这更合理，因为大多数人将 Home Assistant 作为守护进程运行
