---
description: 在 Home Assistant 中设置 AfterShip 传感器的说明。
ha_release: 0.85
ha_domain: aftership
---

**AfterShip** {% term integration %} 集成允许您通过 [AfterShip](https://www.aftership.com) 追踪包裹递送，该服务支持全球 490 多家快递公司。要使用追踪 API 功能，需要 Pro 套餐。

传感器数值显示不处于 `Delivered` 状态的包裹数量。属性中则显示每种状态的包裹数量。

## 设置

要使用此传感器，您需要一个 [AfterShip 账户](https://accounts.aftership.com/register) 并设置 API 密钥。要设置 API 密钥，请前往 [AfterShip API](https://admin.aftership.com/settings/api-keys) 页面，复制现有密钥或生成新密钥。

{% important %}
AfterShip 已从 Forever Free 套餐中移除追踪 API 功能，并且也不再在 Essentials 套餐中提供该功能。现在使用此集成至少需要 [Pro](https://www.aftership.com/pricing/tracking) 套餐。
{% endimportant %}

{% include integrations/config_flow.md %}

{% include integrations/actions.md %}

{% note %}
此集成从 AfterShip 公共 REST API 获取数据，但该集成与 AfterShip 无任何隶属关系。
{% endnote %}
