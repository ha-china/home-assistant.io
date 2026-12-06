---
title: "UTC 与时区感知"
description: "Home Assistant 核心现在使用 UTC 作为内部日期时间。"
date: 2015-05-09 23:08 0000
date_formatted: "May 9, 2015"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
---

我最近合并了将 Home Assistant 重构为内部仅使用 UTC 时间的代码。这是一次非常必要的重构。我还为时间敏感的部分增加了一些额外的测试覆盖，以确保稳定性。这些代码已经在 dev 分支中运行了 9 天，很快将发布到 master 分支。

从现在起，所有内部通信都将使用 UTC 进行：时间变化事件、状态的 datetime 属性等。要获取当前的 UTC 时间，可以调用 `homeassistant.util.dt.utcnow()`。这是一个带时区信息的 UTC datetime 对象。[ `homeassistant.util.dt`](https://github.com/home-assistant/home-assistant/blob/dev/homeassistant/util/dt.py) 是一个新的日期辅助工具包。

本地时间也是存在的。本地时间基于你在 `configuration.yaml` 中设置的时区。本地时间只应用于面向用户的信息：日志、前端以及 `configuration.yaml` 中的自动化设置。

### 设置你的时区
时区的设置在 `configuration.yaml` 中进行。如果你没有设置时区，系统将使用现有的检测代码通过 [freegeoip.net](https://freegeoip.net) 自动检测。你可以在 [Wikipedia](http://en.wikipedia.org/wiki/List_of_tz_database_time_zones) 上找到兼容时区的列表。

```yaml
homeassistant:
  time_zone: America/Los_Angeles
```

### 兼容性
这些代码改动基本上是向后兼容的。旧的 `hass.track_time_change` 和 `hass.track_point_in_time` 现在内部使用两个新方法：`hass.track_utc_time_change` 和 `hass.track_point_in_utc_time`。旧方法的用法没有改变，应该向后兼容。

这次重构为数据库添加了一个新的迁移，为事件和状态增加了一个 `utc_offset` 列。此信息目前尚未使用，但当我们开始分析历史数据时，将来可能会证明其有用。

### 向后不兼容的内容

所有内置组件都已升级。以下列表仅针对运行自定义组件的用户：

- `hass.track_time_change` 和 `hass.track_point_in_time` 现在将返回一个带时区信息的 datetime 对象。Python 不允许将 naive datetime 对象与 aware datetime 对象进行比较。
- 日出和日落的太阳属性现在使用 UTC。`sun.next_rising(hass)` 和 `sun.next_setting(hass)` 方法是向后兼容的，只是如果你以前直接读取原始属性，请务必小心。
- API 以 UTC 发送所有时间。如果你使用前端以外的任何方式与 HA 通信，请确保它以不同的方式处理。
