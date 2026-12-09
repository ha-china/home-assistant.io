---
description: 如何在 Home Assistant 中集成 Emulated Kasa 的说明。
ha_release: 0.115
ha_domain: emulated_kasa
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Emulated Kasa** {% term integration %} 集成会模拟一个 TP-Link Kasa 智能插座，并向本地网络中任何可能请求的设备公布已配置设备的用电量。

例如，[Sense Energy Monitor](/home-assistant/integrations/sense) 可以使用它来识别用电量。

配置中包含一个要公开的实体（entity）列表，并带有用于发布名称和当前用电量的属性。
如果该实体是传感器，除非定义了 power 字段，否则其值将作为当前用电量上报。
power 字段可以包含硬编码的值、传感器或模板（参见配置示例）。

{% note %}
提供的功率单位必须是以瓦特为单位的当前用电量。`kW` 的值可以转换，但 `kWh` 的值无法使用。
{% endnote %}

## 配置

此 {% term integration %} 集成要求在您的 {% term "`configuration.yaml`" %} 文件中列出要公开的实体。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
emulated_kasa:
  entities:
    light.dining_room:
      power: 40.2
```

{% configuration %}
entities:
  description: 要公开的实体列表。
  required: true
  type: map
  keys:
    name:
      description: 对外部设备可见的名称。
      required: false
      type: string
    power:
      description: 以瓦特为单位的当前用电量。可以设置为静态值或模板。
      required: false
      type: [integer,float,template]
    power_entity:
      description: 以瓦特为单位测量当前用电量的传感器。
      required: false
      type: string
{% endconfiguration %}

完整的配置示例如下所示。

```yaml
# Example configuration.yaml entry
emulated_kasa:
  entities:
    # uses the sensor state value
    sensor.power_meter:
      name: "Power Meter"
    # uses static value
    light.dining_room:
      name: "Dining Room Lights"
      power: 40.2
    # uses template based on state of device
    fan.ceiling_fan:
      power: >-
                {% if is_state_attr('fan.ceiling_fan','speed', 'low') %} 2
                {% elif is_state_attr('fan.ceiling_fan','speed', 'medium') %} 12
                {% elif is_state_attr('fan.ceiling_fan','speed', 'high') %} 48
                {% endif %}
    # uses value from 3rd party sensor
    light.wled:
      name: "Strip Lights"
      power_entity: sensor.light_power_w
    # uses template to convert device state into watts
    sensor.ups_kw:
      name: UPS Power
      power: "{{ float(states('sensor.ups_kw')) * 1000 }}"
```
