---
description: 设置 Switchmate 开关的说明。
ha_release: 0.78
ha_domain: switchmate
---

**Switchmate SimplySmart Home** {% term integration %} 允许您控制 Switchmate [设备](https://www.mysimplysmarthome.com/products/switchmate-switches/)。

## 配置

要启用它，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 中：

```yaml
switch:
  - platform: switchmate
    mac: "cb:25:0b......"
```

{% configuration %}
mac:
  description: 设备 MAC 地址。
  required: true
  type: string
name:
  description: 用于在前端显示该开关的名称。
  required: false
  type: string
flip_on_off:
  description: 用于翻转开/关状态的选项。
  required: false
  type: boolean
  default: false
{% endconfiguration %}

该集成已通过 SwitchMate Lighting Control Rocker 和 SwitchMate Lighting Control Toggle 测试。
