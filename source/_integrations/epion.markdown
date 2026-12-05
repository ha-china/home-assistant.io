---
description: 将 Epion Air CO2 传感器与 Home Assistant 集成的说明
ha_release: '2024.2'
ha_domain: epion
---

将 Epion Air 传感器集成到 Home Assistant 中。

[Epion](https://www.epion.nl/) 帮助您了解空气质量，人人都能轻松使用。

需要已配置的 Epion Air 设备，以及一个有权访问该设备的 Epion 账户。

## 前提条件

Epion API 令牌（token）设置。

1. 登录 [Epion](https://www.epion.nl/)。
2. 在左侧菜单中选择 [Integrations](https://epion.nl/dashboard/integrations)。
3. 如果尚未看到令牌，请选择 **Generate new Token** 以创建新令牌。
4. 复制生成的令牌。该令牌是由连字符分隔的一组字母数字字符，以 "a/" 开头。

现在可以使用此 API 令牌激活 Epion 集成。

所有已连接的设备都将显示二氧化碳（CO2）浓度、温度、相对湿度和气压的实体（entity）。

{% include integrations/config_flow.md %}
