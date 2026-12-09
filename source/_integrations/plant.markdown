---
description: 关于如何在 Home Assistant 中设置植物监测的说明。
ha_release: 0.44
ha_domain: plant
related:
  - docs: /docs/configuration/
    title: 配置文件
---

这款**植物监测器**（Plant Monitor）{% term integration %} 可将植物的湿度、电导率、光照强度、温度和电池电量合并到一个 UI 元素中。它还支持为每项测量设置最小值和最大值，如果测量值不在这些限制范围内，其状态将变为“problem”（问题）。

## 配置

要在你的安装中使用 `plant` 传感器，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
plant:
  name_of_your_plant:
    sensors:
      moisture: sensor.my_sensor_moisture
      battery: sensor.my_sensor_battery
      temperature: sensor.my_sensor_temperature
      conductivity: sensor.my_sensor_conductivity
      brightness: sensor.my_sensor_brightness
    min_moisture: 20
```

{% configuration %}
entity_id:
  description: 由你设置，并被该集成用作 `entity_id`。
  required: true
  type: list
  keys:
    sensors:
      description: 传感器测量实体列表。
      required: true
      type: list
      keys:
        moisture:
          description: 植物的湿度。以 % 为单位。可以选择设置最小值和最大值。
          required: false
          type: string
        battery:
          description: 植物传感器的电池电量。以 % 为单位。只能选择设置最小值。
          required: false
          type: string
        temperature:
          description: 植物的温度。以摄氏度为单位。可以选择设置最小值和最大值。
          required: false
          type: string
        conductivity:
          description: 植物的电导率。以 µS/cm 为单位。可以选择设置最小值和最大值。
          required: false
          type: string
        brightness:
          description: 植物的光照强度。以勒克斯（Lux）为单位。可以选择设置最小值和最大值。
          required: false
          type: string
    min_moisture:
      description: 触发问题之前的最低湿度水平。
      required: false
      default: 20
      type: integer
    max_moisture:
      description: 触发问题之前的最高湿度水平。
      required: false
      default: 60
      type: integer
    min_battery:
      description: 触发问题之前的最低电池电量。
      required: false
      default: 20
      type: integer
    min_conductivity:
      description: 触发问题之前的最低电导率。
      required: false
      default: 500
      type: integer
    max_conductivity:
      description: 触发问题之前的最高电导率。
      required: false
      default: 3000
      type: integer
    min_temperature:
      description: 触发问题之前的最低温度。
      required: false
      type: float
    max_temperature:
      description: 触发问题之前的最高温度。
      required: false
      type: float
    min_brightness:
      description: 触发问题之前的最低亮度。与其他值不同，此检查*不是*查看当前情况，而是查看最近几天的情况。只有当最近几天的最大亮度低于 `min_brightness` 时才会报告问题。你可以用它来检查植物在一天中是否获得了足够的光照。
      required: false
      type: integer
    max_brightness:
      description: 触发问题之前的最高亮度。
      required: false
      type: integer
    check_days:
      description: 检查 `min_brightness` 时使用的时间间隔（以天为单位）。
      required: false
      default: 3
      type: integer
{% endconfiguration %}

## 示例
### 使用普通 MQTT 传感器获取数据
这是一个实用示例，使用多个 `MQTT sensors` 来提供 `plant` 传感器所需的读数。
另一个很好的数据来源是 [Mi Flora](/home-assistant/integrations/miflora) 集成。

如果传感器数据在最小值/最大值范围内，状态将为 `ok`，否则状态将为 `problem`。你可以利用这一点在植物出现问题时触发通知。当然，你只能监测已配置传感器并提供数据的植物属性。

## 数据来源

数据的主要来源通常是 [MiFlora 传感器](/home-assistant/integrations/miflora) 或从 [PlantGateway](https://github.com/ChristianKuehnel/plantgateway) 接收数据的 [MQTT 传感器](/home-assistant/integrations/sensor.mqtt/)。

如果你想通过 PlantGateway 获取数据，以下是 MQTT 传感器的典型配置：

```yaml
# Example configuration.yaml entry
plant:
  simulated_plant:
    sensors:
      moisture: sensor.mqtt_plant_moisture
      battery: sensor.mqtt_plant_battery
      temperature: sensor.mqtt_plant_temperature
      conductivity: sensor.mqtt_plant_conductivity
      brightness: sensor.mqtt_plant_brightness
    min_moisture: 20
    max_moisture: 60
    min_battery: 17
    min_conductivity: 500
    min_temperature: 15

sensor:
  - platform: mqtt
    name: my_plant_moisture
    state_topic: my_plant_topic
    value_template: "{{ value_json.moisture | int }}"
    unit_of_measurement: "%"
  - platform: mqtt
    name: my_plant_battery
    state_topic: my_plant_topic
    value_template: "{{ value_json.battery | int }}"
    unit_of_measurement: "%"
  - platform: mqtt
    name: my_plant_temperature
    state_topic: my_plant_topic
    value_template: "{{ value_json.temperature | float }}"
    unit_of_measurement: "°C"
  - platform: mqtt
    name: my_plant_conductivity
    state_topic: my_plant_topic
    value_template: "{{ value_json.conductivity | int }}"
    unit_of_measurement: "µS/cm"
  - platform: mqtt
    name: my_plant_brightness
    state_topic: my_plant_topic
    value_template: "{{ value_json.brightness | int }}"
    unit_of_measurement: "Lux"
```

你必须将 `state_topic` 替换为你在 PlantGateway 中配置的值。这也取决于你的 MQTT 服务器的全局配置。
