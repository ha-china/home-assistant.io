---
title: "设置风扇跟踪状态的速度"
action: bond.set_fan_speed_tracked_state
domain: bond
description: "更新 Home Assistant 所认为的 Bond 风扇当前运行速度。"
related_actions:
  - bond.set_switch_power_tracked_state
  - bond.set_light_power_tracked_state
  - bond.set_light_brightness_tracked_state
---

使用此动作告诉 Home Assistant Bond 风扇实际正在以什么速度运行，而不会向风扇发送任何信号。Bond 通过单向无线电控制许多设备，因此它无法总是感知设备的真实状态。如果跟踪的速度与风扇不同步，此动作可以纠正它。

{% include actions/ui_header.md %}

要在自动化或脚本中设置跟踪的风扇速度：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Bond: 设置风扇跟踪状态的速度**。
6. 在 **实体** 中，选择您要控制的风扇。
7. 将 **风扇速度** 设置为风扇实际运行的百分比。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Fan speed:
  description: "风扇实际运行的速度，以 0 到 100 的百分比表示。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `bond.set_fan_speed_tracked_state`。一个基本示例如下：

{% example %}
action: |
  action: bond.set_fan_speed_tracked_state
  target:
    entity_id: fan.living_room_fan
  data:
    speed: 50
{% endexample %}

这告诉 Home Assistant `fan.living_room_fan` 正以 50% 的速度运行。

### YAML 中的选项

{% options_yaml %}
speed:
  description: "风扇实际运行的速度，以 0 到 100 的百分比表示。"
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="fan" entity_type="Bond fan" %}

在 UI 中，此动作使用 **实体** 字段而不是目标。在那里，您可以选择一个风扇。要使用设备、区域、楼层或标签作为目标，请选择动作上的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **在 YAML 中编辑**。

## 了解更多

- 此动作仅更新跟踪状态。它不会向风扇发送信号，因此风扇将继续按原样运行。
- 在使用原装遥控器更改风扇后，使用它来重新同步 Home Assistant。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：使用遥控器后重新同步风扇速度

当物理遥控器按钮告诉 Home Assistant 风扇被设置为高速时，使用此自动化，使跟踪的速度与现实相符。

- **触发器**：状态改变
  - **实体**：风扇遥控器按钮传感器
  - **到**：High
- **动作**：Bond: 设置风扇跟踪状态的速度
  - **实体**：客厅风扇
  - **风扇速度**：`100`

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Resync the living room fan speed"
    triggers:
      - trigger: state
        entity_id: sensor.fan_remote_button
        to: "high"
    actions:
      - action: bond.set_fan_speed_tracked_state
        target:
          entity_id: fan.living_room_fan
        data:
          speed: 100
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
