---
description: 关于如何将输入数字集成集成到 Home Assistant 的说明。
ha_release: 0.55
ha_domain: input_number
---

**输入数字** {% term integration %} 允许你创建一个数字 {% term helper %}：一个存储你可自行设置的数值的实体。由于该数值不与任何物理设备绑定，你可以将其用作自动化、脚本和仪表盘的可调设置。例如，你可以为目标温度、亮度级别或分钟级延迟创建一个数字辅助元素，然后在 Home Assistant 中的任何位置读取或更改该值。

在仪表盘上，数字辅助元素显示为滑块或数字输入框，因此你可以直接调整该值。每次数值变化时，Home Assistant 都会记录一个新的 {% term state %}，你可以在自动化中将其用作触发器或条件。你的自动化和脚本也可以更改该值，这使得数字辅助元素成为在 UI 与自动化之间共享设置的便捷方式。

## 创建数字辅助元素

1. 前往 {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}，然后选择 **创建辅助元素**。
2. 选择 **{% my config_flow_start domain="input_number" title="Number" %}**。

## YAML 配置

输入数字也可以通过 {% term "`configuration.yaml`" %} 进行配置：

```yaml
# Example configuration.yaml entry
input_number:
  slider1:
    name: Slider
    initial: 30
    min: -20
    max: 35
    step: 1
  box1:
    name: Numeric Input Box
    initial: 30
    min: -20
    max: 35
    step: 1
    mode: box
```

{% configuration %}
  input_number:
    description: 输入的别名。允许有多个条目。
    required: true
    type: map
    keys:
      min:
        description: 最小值。
        required: true
        type: float
      max:
        description: 最大值。
        required: true
        type: float
      name:
        description: 输入的友好名称。
        required: false
        type: string
      initial:
        description: Home Assistant 启动时的初始值。
        required: false
        type: float
        default: 关闭时的值
      step:
        description: 步长值。最小值为 `0.001`。
        required: false
        type: float
        default: 1
      mode:
        description: 可以指定 `box` 或 `slider`。
        required: false
        type: string
        default: slider
      device_class:
        description: 数字的[类型/类别](/home-assistant/integrations/number/#device-class)，用于在前端选择该数字的措辞和图标。
        required: false
        type: device_class
      unit_of_measurement:
        description: 滑块数值所表示的单位。当设置了 `device_class` 时，单位必须是[该设备类别所列出的单位](/home-assistant/integrations/number/#list-of-available-device-classes)之一。否则会记录一条警告，并且从 Home Assistant 2027.5 开始该配置将无效。
        required: false
        type: string
      icon:
        description: 在前端输入元素前显示的图标。
        required: false
        type: icon
{% endconfiguration %}

{% include integrations/actions.md %}

## 单位换算

当设置了 `device_class` 时，Home Assistant 可以基于你的单位系统或实体设置中选择的单位，以另一单位显示状态。配置的 `unit_of_measurement` 仍是该辅助元素自身的单位：

- `min`、`max`、`step` 和 `initial` 始终以辅助元素自身的单位表示。
- `min` 和 `max` 属性会转换为所显示的单位。`step` 属性不会。
- `input_number.set_value` 动作接受以所显示单位表示的值。
- `input_number.increment` 和 `input_number.decrement` 动作按辅助元素自身单位中的 `step` 更改数值。

## 恢复状态

如果你为 `initial` 设置了有效值，此集成启动时状态将被设置为该值。否则，它将恢复 Home Assistant 停止之前的状态。`initial` 仅在 YAML 配置中可用，无法通过 Home Assistant 用户界面设置。

## 场景

要在[场景](/home-assistant/integrations/scene/)中设置 input_number 的值：

```yaml
# Example configuration.yaml entry
scene:
  - name: Example Scene
    entities:
      input_number.example_number: 13
```

## 自动化示例

以下是 `input_number` 在自动化中用作触发器的示例。

```yaml
# Example configuration.yaml entry using 'input_number' as a trigger in an automation
input_number:
  bedroom_brightness:
    name: Brightness
    initial: 254
    min: 0
    max: 254
    step: 1

automation:
  - alias: "Bedroom Light - Adjust Brightness"
    triggers:
      - trigger: state
        entity_id: input_number.bedroom_brightness
    actions:
      - action: light.turn_on
        target:
          entity_id: light.bedroom
        data:
          brightness: "{{ trigger.to_state.state | int }}"
```

另一个使用 `input_number` 的代码示例，这次它被用于自动化中的动作。

```yaml
# Example configuration.yaml entry using 'input_number' in an action in an automation
input_select:
  scene_bedroom:
    name: Scene
    options:
      - Select
      - Concentrate
      - Energize
      - Reading
      - Relax
      - 'OFF'
    initial: "Select"

input_number:
  bedroom_brightness:
    name: Brightness
    initial: 254
    min: 0
    max: 254
    step: 1

automation:
  - alias: "Bedroom Light - Custom"
    triggers:
      - trigger: state
        entity_id: input_select.scene_bedroom
        to: "CUSTOM"
    actions:
      - action: light.turn_on
        target:
          entity_id: light.bedroom
        data:
          brightness: "{{ states('input_number.bedroom_brightness') | int }}"
```

`input_number` 双向使用的示例：既由自动化中的 MQTT 动作设置，也受其控制。

```yaml
# Example configuration.yaml entry using 'input_number' in an action in an automation
input_number:
  target_temp:
    name: Target Heater Temperature Slider
    min: 1
    max: 30
    step: 1
    unit_of_measurement: step  
    icon: mdi:target

# This automation script runs when a value is received via MQTT on retained topic: setTemperature
# It sets the value slider on the GUI. This slides also had its own automation when the value is changed.
automation:
  - alias: "Set temp slider"
    triggers:
      - trigger: mqtt
        topic: "setTemperature"
    actions:
      - action: input_number.set_value
        target:
          entity_id: input_number.target_temp
        data:
          value: "{{ trigger.payload }}"

# This second automation script runs when the target temperature slider is moved.
# It publishes its value to the same MQTT topic it is also subscribed to.
  - alias: "Temp slider moved"
    triggers:
      - trigger: state
        entity_id: input_number.target_temp
    actions:
      - action: mqtt.publish
        data:
          topic: "setTemperature"
          retain: true
          payload: "{{ states('input_number.target_temp') | int }}"
```

以下是 `input_number` 在自动化中用作延迟的示例。

```yaml
# Example configuration.yaml entry using 'input_number' as a delay in an automation
input_number:
  minutes:
    name: minutes
    icon: mdi:clock-start
    initial: 3
    min: 0
    max: 6
    step: 1
    
  seconds:
    name: seconds
    icon: mdi:clock-start
    initial: 30
    min: 0
    max: 59
    step: 10
    
automation:
  - alias: "turn something off after x time after turning it on"
    triggers:
      - trigger: state
        entity_id: switch.something
        to: "on"
    actions:
      - delay: "00:{{ states('input_number.minutes') | int }}:{{ states('input_number.seconds') | int }}"
      - action: switch.turn_off
        target:
          entity_id: switch.something
```

## 故障排查

### 用户界面中缺少数字辅助元素选项

#### 症状

当你前往 **{% my helpers title="Settings > Devices & services > Helpers" %}** 添加辅助元素时，**数字** 选项未列出。

#### 描述

数字辅助元素通过 [`default_config:`](/home-assistant/integrations/default_config/) 提供，默认情况下它包含在你的 {% term "`configuration.yaml`" %} 中。如果你移除了 `default_config:`，该选项将不再可用。

#### 解决方法

1. 将 `input_number:` 添加到你的 {% term "`configuration.yaml`" %} 中。
2. 重启 Home Assistant。
3. 重启后，从用户界面创建你的数字辅助元素。
