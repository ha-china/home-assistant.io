---
description: 将最小/最大值（min/max）传感器集成到 Home Assistant 的说明。
ha_release: 0.31
ha_domain: min_max
---

**Min/Max** {% term integration %} 集成会读取其他传感器的状态，以确定所收集状态的最小值、最大值、最新值（last）、平均值、中位数、范围和总和。

此集成提供的传感器将始终显示从所有受监控传感器接收到的最低/最高/最新值。如果您的数值中存在尖峰，建议先使用[统计传感器](/home-assistant/integrations/statistics)对数值进行过滤/均衡。

如果源传感器提供未知状态，则在计算中将被忽略，但求和（sum）除外，此时传感器状态将被设置为未知。如果各传感器的测量单位不同，Min/Max 传感器将进入错误状态，其值为 `UNKNOWN`，测量单位为 `ERR`。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Name:
  description: 传感器应使用的名称。您以后可以再次更改。
Input entities:
  description: 至少两个要监控的实体。所有实体必须使用相同的测量单位。
Type:
  description: 传感器的类型，可以是 "min"、"max"、"last"、"mean"、"median"、"range" 或 "sum"。
Precision:
  description: 将计算出的平均值、中位数或总和值四舍五入到最多 N 位小数。
{% endconfiguration_basic %}

## YAML 配置

或者，也可以通过 YAML 手动配置和设置此集成。要在您的安装中启用该集成传感器，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: min_max
    entity_ids:
      - sensor.kitchen_temperature
      - sensor.living_room_temperature
      - sensor.office_temperature
```

{% configuration %}
entity_ids:
  description: 至少两个要监控的实体。将使用第一个条目的测量单位。所有实体必须使用相同的测量单位。
  required: true
  type: [list, string]
type:
  description: "传感器的类型：`min`、`max`、`last`、`mean`、`median`、`range` 或 `sum`。"
  required: false
  default: max
  type: string
name:
  description: 在前端使用的传感器名称。
  required: false
  type: string
round_digits:
  description: 将平均值或中位数值四舍五入到指定的小数位数。
  required: false
  type: integer
  default: 2
unique_id:
  description: 用于在 UI 中配置实体的唯一 ID。
  required: false
  type: string
{% endconfiguration %}

{% include integrations/actions.md %}
