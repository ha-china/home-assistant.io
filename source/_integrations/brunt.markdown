---
description: 在 Home Assistant 中设置 Brunt Blind Engine 的说明。
ha_release: 0.75
ha_domain: brunt
---

**Brunt Blind Engine** {% term integration %} 集成允许您控制 [Brunt](https://www.brunt.co) 的 Blind Engine。要使用它，您需要一个 Brunt App 账户。所有注册到您账户的 Brunt Blind 设备都会自动添加到您的 Home Assistant 中，并使用通过 Brunt 应用为其设置的名称。

{% warning %}
此集成与 Brunt 无关联，它从移动应用的端点获取数据。使用风险自负。
{% endwarning %}

{% include integrations/config_flow.md %}
