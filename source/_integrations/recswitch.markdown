---
description: 将 Ankuoo REC Switch 集成到 Home Assistant 的说明。
ha_release: 0.81
ha_domain: recswitch
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Ankuoo REC Switch** {% term integration %} 允许您控制 Ankuoo REC Switch 设备。

支持的设备（已测试）：

- Ankuoo RecSwitch MS6126
- Lumitek CSW201 NEO WiFi
- MALMBERGS CSW201

## 配置

要启用此开关，请将以下行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
switch:
  - platform: recswitch
    host: "IP_ADDRESS"
    mac: "MAC_ADDRESS"
```

{% configuration %}
host:
  description: 设备的 IP 地址或主机名。
  required: true
  type: string
mac:
  description: 设备的 MAC 地址。
  required: true
  type: string
name:
  description: 在前端中使用的名称。
  required: false
  type: string
{% endconfiguration %}
