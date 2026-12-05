---
description: 有关如何配置 Ondilo ICO 集成的说明。
ha_release: 2021.2
ha_domain: ondilo_ico
---

[Ondilo](https://ondilo.com/en/) 的 ICO 是一个小型联网设备，只需将其放入泳池或水疗池中即可。ICO 会持续分析您泳池/水疗池的水质，并通过其应用程序通知您。ICO 提供个性化建议，让您在合适的时间以合适的比例使用合适的产品。

目前 Home Assistant 支持以下信息：

- 水温
- 氧化还原电位（ORP/Redox）
- pH
- TDS（总溶解固体）或盐度
- 电池
- RSSI

系统将为上述所有数据创建传感器实体。

## 前提条件

- **Ondilo 移动应用**的密码。
   - 用于登录 Ondilo 网站的密码通常无法用于 Home Assistant/API 身份验证，因为它未与 API 关联。
{% include integrations/config_flow.md %}

## 已知限制

- 尚不支持建议功能。
