---
description: 如何将 Epic Games Store 服务集成到 Home Assistant 的说明。
ha_release: 2024.5
ha_domain: epic_games_store
---

**Epic Games Store** {% term integration %} 将 [Epic Games Store](https://store.epicgames.com/) 服务集成到 Home Assistant 中。

该集成会添加 {% term calendars %}，用于关注[折扣与免费游戏](https://store.epicgames.com/free-games)。

{% include integrations/config_flow.md %}


## 日历

将会创建以下 {% term calendars %}：

|实体|描述|
|------|-----------|
|`epic_games_store_discount_games`|当前及即将到来的游戏折扣，每个游戏一个日历事件|
|`epic_games_store_free_games`|本周及下周的免费游戏，每个游戏一个日历事件|

### 视频教程

本视频教程讲解了如何使用自定义模板传感器在您的仪表盘上显示 Epic Games Store 的两款免费游戏。

<lite-youtube videoid="fwpdi-Ua46A" videotitle="Get FREE GAMES with Home Assistant!" posterquality="maxresdefault"></lite-youtube>
