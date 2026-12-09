---
title: "MQTT 设备触发器"
description: "关于如何在 Home Assistant 中集成 MQTT 设备触发器的说明。"
ha_release: 0.106
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 设备触发器** {% term integration %} 使用 MQTT 消息负载来生成设备触发器事件。

对于按钮和遥控器而言，MQTT 设备触发器是比[二进制传感器](/home-assistant/integrations/binary_sensor.mqtt/)更好的选择。

## 配置

{% include integrations/mqtt_config_methods.md item="device trigger" platform="device_automation" yaml=false %}

不支持通过 {% term "`configuration.yaml`" %} 手动设置。请注意，每个唯一的发现主题只能定义一个触发器。另请注意，`type` 和 `subtype` 的组合对于设备来说应当是唯一的。

{% configuration %}
automation_type:
  description: 自动化类型，必须为 'trigger'。
  required: true
  type: string
payload:
  description: 可选负载，用于匹配通过该主题发送的负载。
  required: false
  type: string
platform:
  description: 必须为 `device_automation`。仅在 [MQTT 自动发现设备消息](/home-assistant/integrations/mqtt/#device-discovery-payload)中允许且必需。
  required: true
  type: string
qos:
  description: 接收和发布消息时使用的最大 QoS 级别。
  required: false
  type: integer
  default: 0
topic:
  description: 订阅以接收触发器事件的 MQTT 主题。
  required: true
  type: string
type:
  description: "触发器的类型，例如 `button_short_press`。前端支持的条目：`button_short_press`、`button_short_release`、`button_long_press`、`button_long_release`、`button_double_press`、`button_triple_press`、`button_quadruple_press`、`button_quintuple_press`。如果设置为不支持的值，将渲染为 `subtype type`，例如当 `type` 设置为 `spammed`、`subtype` 设置为 `button_1` 时，渲染为 `button_1 spammed`"
  required: true
  type: string
subtype:
  description: "触发器的子类型，例如 `button_1`。前端支持的条目：`turn_on`、`turn_off`、`button_1`、`button_2`、`button_3`、`button_4`、`button_5`、`button_6`。如果设置为不支持的值，将渲染为 `subtype type`，例如当 `type` 设置为 `button_short_press`、`subtype` 设置为 `left_button` 时，渲染为 `left_button pressed`"
  required: true
  type: string
{% include integrations/mqtt_device.md item="device trigger" required=true unique_id=false %}
value_template:
  description: "定义一个[模板](/home-assistant/docs/templating/where-to-use/#mqtt)来提取值。"
  required: false
  type: template
{% endconfiguration %}

### 示例

以下展示了定义具有两个触发器的遥控器类型设备的完整示例：“左箭头单击”和“右箭头单击”。

请注意，不必在每条消息中提供完整的设备信息，但用于标识的信息（示例中的 `identifier`）必须相同。

#### 左箭头单击配置

- 发现主题：`homeassistant/device_automation/0x90fd9ffffedf1266/action_arrow_left_click/config`
- 发现负载：

  ```json
  {
      "automation_type": "trigger",
      "type": "action",
      "subtype": "arrow_left_click",
      "payload": "arrow_left_click",
      "topic": "zigbee2mqtt/0x90fd9ffffedf1266/action",
      "device": {
          "identifiers": [
              "zigbee2mqtt_0x90fd9ffffedf1266"
          ],
          "name": "0x90fd9ffffedf1266",
          "sw_version": "Zigbee2MQTT 1.14.0",
          "model": "TRADFRI remote control (E1524/E1810)",
          "manufacturer": "IKEA"
      }
  }
  ```

- 触发器主题：`zigbee2mqtt/0x90fd9ffffedf1266/action`
- 触发器负载：`arrow_left_click`

#### 右箭头单击配置

- 发现主题：`homeassistant/device_automation/0x90fd9ffffedf1266/action_arrow_right_click/config`
- 发现负载：

  ```json
  {
      "automation_type": "trigger",
      "type": "action",
      "subtype": "arrow_right_click",
      "payload": "arrow_right_click",
      "topic": "zigbee2mqtt/0x90fd9ffffedf1266/action",
      "device": {
          "identifiers": [
              "zigbee2mqtt_0x90fd9ffffedf1266"
          ]
      }
  }   
  ```

- 触发器主题：`zigbee2mqtt/0x90fd9ffffedf1266/action`
- 触发器负载：`arrow_right_click`
