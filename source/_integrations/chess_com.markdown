---
description: 如何将 Chess.com 集成到 Home Assistant 的说明。
ha_release: 2026.4
ha_domain: chess_com
---

**Chess.com** {% term integration %} 允许你在 Home Assistant 中监控你的 [Chess.com](https://chess.com/) 统计数据。


{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
    description: "你的 Chess.com 账号的用户名"
{% endconfiguration_basic %}

## 支持的功能

### 实体

**Chess.com** 集成提供以下实体。

#### 传感器

- **关注者**：你的 Chess.com 账号的关注者数量。

对于你玩过的每种游戏模式（每日、快棋、子弹棋、闪电棋和每日 Chess960），提供以下传感器：

- **等级分**：该游戏模式的当前等级分。
- **获胜局数**：该游戏模式中获胜的总局数。
- **失败局数**：该游戏模式中失败的总局数。
- **和棋局数**：该游戏模式中和棋的总局数。

尚未玩过的游戏模式不会创建传感器。

## 数据更新

该集成每隔一小时 {% term polling polls %} Chess.com API 以更新传感器数据。

## 移除集成

该集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
