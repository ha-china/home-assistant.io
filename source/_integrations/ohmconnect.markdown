---
description: 关于 OhmConnect 传感器的文档。
ha_release: 0.26
ha_domain: ohmconnect
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**OhmConnect** {% term integration %} 集成将显示给定 OhmConnect ID 的当前 [OhmConnect](https://www.ohmconnect.com/) 状态。

OhmConnect 监控电网的实时状况。当污染严重且不可持续发电厂启动时，我们的用户会收到节能通知。通过在那个时间节约能源，加州就不必启动额外的发电厂，加州的能源管理部门会为此向您支付报酬。

## 配置

您可以在 [OhmConnect API 设置页面](https://login.ohmconnect.com/api/v2/settings) 找到您的 OhmConnect ID。它是 URL 中最后一个 `/` 之后的字符串，例如，对于 URL `https://login.ohmconnect.com/verify-ohm-hour/AbCd1e`，您的 ID 是 `AbCd1e`。

要启用 OhMConnect {% term integration %} 集成，请将以下行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: ohmconnect
    id: YOUR_OHMCONNECT_ID
```

{% configuration %}
id:
  description: 您的 OhmConnect ID。
  required: true
  type: string
name:
  description: 在传感器上显示的名称。
  required: false
  default: OhmConnect Status
  type: string
{% endconfiguration %}
