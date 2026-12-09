---
description: 将 Lichess 与 Home Assistant 集成的说明。
ha_release: 2026.4
ha_domain: lichess
---

**Lichess** {% term integration %} 集成允许您在 Home Assistant 中监控您的 [Lichess](https://lichess.org) 国际象棋统计数据。

## 前提条件

您需要一个 Lichess 个人 API 令牌才能使用此集成。您可以在 [Lichess API 令牌页面](https://lichess.org/account/oauth/token) 上创建一个。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API Token:
  description: 您的 Lichess 个人 API 令牌。
{% endconfiguration_basic %}

## 生成 API 令牌

API 令牌用于对 Lichess API 的请求进行身份验证。要生成 API 令牌，请执行以下步骤：

1. 访问 [Lichess API 令牌页面](https://lichess.org/account/oauth/token)。
2. 创建令牌时，请确保允许 **Read preferences**（读取偏好设置）。

## 支持的功能

### 传感器

该集成会为您的 Bullet、Blitz、Rapid 和 Classical 等级分创建传感器，同时还会创建在这些模式下已对局数量的传感器。

以下模式的等级分和对局数量实体也可用，但[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)：
- Puzzles（谜题）
- Ultra Bullet（超快棋）
- Correspondence（通信棋）
- Chess960
- Crazyhouse（疯狂变体）
- Antichess（反棋）
- Atomic（原子棋）
- Horde（兵潮棋）
- King of the Hill（占山为王）
- Racing Kings（赛王棋）
- Three-check（三将棋）

## 数据更新

该集成每小时{% term polling polls %}一次 Lichess API 以更新传感器数据。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
