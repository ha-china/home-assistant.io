---
description: 将 Smart Meter Texas 集成到 Home Assistant 的说明。
ha_release: 0.115
ha_domain: smart_meter_texas
---

[Smart Meter Texas](https://www.smartmetertexas.com/) {% term integration %} 允许德克萨斯州居民将其电表集成到 Home Assistant 中。此集成将为每个电表创建一个显示当前读数的传感器。

这个传感器本身并不特别有用。但是，结合 [`utility_meter`](/home-assistant/integrations/utility_meter/) 传感器，您可以获取例如一个月内的用电量。

## 设置

任何德克萨斯州的电力用户都可以注册账户。

1. 访问 [Smart Meter Texas](https://www.smartmetertexas.com/)
2. 选择 _Sign Up_
3. 选择 _residential_ 作为您的账户类型
4. 您需要以下详细信息，这些信息可以在您的电费账单上找到。
    - 您的零售电力供应商的名称
    - 您的电表编号
    - 您的 ESIID（电力服务标识符）

{% note %}
由于 API 限制，此传感器每小时刷新一次。限制为每个日历日 24 次电表读数。
{% endnote %}

{% include integrations/config_flow.md %}
