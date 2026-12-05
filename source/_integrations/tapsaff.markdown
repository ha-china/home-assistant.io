---
description: 在 Home Assistant 中使用 Taps Aff 二进制传感器的说明。
ha_release: 0.47
ha_domain: tapsaff
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Taps Aff** {% term integration %} 通过 [Taps Aff](https://www.taps-aff.co.uk/) 为英国境内指定位置提供“Taps Aff”状态。

## 配置

要启用此 {% term integration %}，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: tapsaff
    location: glasgow
```

{% configuration %}
location:
  description: Taps Aff 的位置。必须配置为英国邮编或城市才能正常工作。
  required: true
  type: string
name:
  description: 显示此传感器时使用的名称。
  required: false
  type: string
  default: Taps Aff
{% endconfiguration %}
