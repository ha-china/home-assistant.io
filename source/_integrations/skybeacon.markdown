---
description: 将 MiFlora BLE 植物传感器与 Home Assistant 集成的说明。
ha_release: 0.37
ha_domain: skybeacon
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Skybeacon** {% term integration %} 支持由 [CR2477](https://cnsky9.en.alibaba.com/) 供电、带有温度/传感器模块的 [iBeacon](https://en.wikipedia.org/wiki/IBeacon)/eddystone 传感器。

## 配置

要在您的安装中使用 Skybeacon {% term integration %}，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: skybeacon
    mac: "xx:xx:xx:xx:xx:xx"
    monitored_conditions:
      - temperature
      - humidity
```

{% configuration %}
mac:
  description: "传感器的 MAC 地址。您可以通过在命令行运行 `hcitool lescan` 来找到它。"
  required: true
  type: string
name:
  description: Skybeacon 传感器的名称。
  required: false
  type: string
  default: Skybeacon
monitored_conditions:
  description: 需要监测的参数。
  required: false
  type: list
  keys:
    temperature:
      description: 传感器所在位置的温度。
    humidity:
      description: 传感器所在位置的湿度。
{% endconfiguration %}
