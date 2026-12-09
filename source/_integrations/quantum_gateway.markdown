---
description: 将 Quantum Gateway 集成到 Home Assistant 的说明。
ha_release: 0.81
ha_domain: quantum_gateway
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Quantum Gateway** {% term integration %} 集成通过查看连接到 Verizon Fios 网关的设备来提供设备存在检测。

它已在 Verizon Fios-G1100 和 G3100 Quantum Gateway 上测试过。

## 配置

要在你的安装中使用 Verizon Fios Quantum Gateway，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: quantum_gateway
    host: 192.168.1.1
    password: YOUR_PASSWORD
```

{% configuration %}
host:
  description: 路由器的 IP 地址，例如 `192.168.1.1`。
  required: false
  type: string
  default: myfiosgateway.com
password:
  description: "`admin` 用户的密码。默认密码可能印在网关本身上。"
  required: true
  type: string
ssl:
  description: 连接网关时使用 HTTPS。新固件可能要求使用 HTTPS，而旧固件可能要求将其设为 False。
  required: false
  type: boolean
  default: true
{% endconfiguration %}

有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/)。
