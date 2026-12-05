---
description: 在 Home Assistant 中集成 Samsung Family Hub 冰箱摄像头的说明。
ha_release: '0.70'
ha_domain: familyhub
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Samsung Family Hub** {% term integration %} 集成允许您在 Home Assistant 中获取 [Samsung Family Hub 冰箱](https://www.samsung.com/us/explore/family-hub-refrigerator/connected-hub/)内部的图像。

## 配置

要在您的安装中启用 Family Hub 摄像头，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
camera:
  - platform: familyhub
    ip_address: "IP_ADDRESS"
```

{% configuration %}
ip_address:
  description: 您冰箱的 IP 地址。
  required: true
  type: string
{% endconfiguration %}
