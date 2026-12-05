---
description: 显示挪威空气质量的当前状态。
ha_release: 0.88
ha_domain: norway_air
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Norway Air** {% term integration %} 会[查询](https://luftkvalitet.miljostatus.no/)由挪威气象研究所提供的挪威空气质量[数据源](https://api.met.no/weatherapi/airqualityforecast/0.1/documentation)。

要将空气质量 {% term integration %} 添加到您的安装中，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
air_quality:
  - platform: norway_air
```

{% configuration %}
name:
  description: 传感器的附加名称。
  required: false
  type: string
  default: Air quality
forecast:
  description: 如果您想获取预报数据而不是当前数据，请将此项设置为您想要展望未来的小时数。
  required: false
  type: integer
latitude:
  description: 手动指定纬度。
  required: false
  type: float
  default: Provided by Home Assistant configuration
longitude:
  description: 手动指定经度。
  required: false
  type: float
  default: Provided by Home Assistant configuration
{% endconfiguration %}
