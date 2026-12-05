---
title: "设置开关电源跟踪状态"
action: bond.set_switch_power_tracked_state
domain: bond
description: "更新 Home Assistant 所认为的 Bond 开关电源状态。"
related_actions:
  - bond.set_fan_speed_tracked_state
  - bond.set_light_power_tracked_state
  - bond.set_light_brightness_tracked_state
---

使用此动作告诉 Home Assistant 某个 Bond 开关实际是开还是关，而不会向开关发送任何信号。Bond 通过单向无线电控制许多设备，因此它无法总是感知设备的真实状态。如果跟踪的电源状态与开关不同步，此动作可以纠正它。

{% include actions/ui_header.md %}

要从自动化或脚本中设置跟踪的开关电源状态：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Bond: Set switch power tracked state**。
6. 在 **Entity** 中，选择您想要控制的开关。
7. 将 **Power state** 打开或关闭，以匹配开关的实际状态。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Power state:
  description: "如果开关实际处于开启状态则打开，如果实际处于关闭状态则关闭。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `bond.set_switch_power_tracked_state`。一个基本示例如下：

{% example %}
action: |
  action: bond.set_switch_power_tracked_state
  target:
    entity_id: switch.patio_heater
  data:
    power_state: true
{% endexample %}

这告诉 Home Assistant `switch.patio_heater` 处于开启状态。

### YAML 中的选项

{% options_yaml %}
power_state:
  description: "开关实际是开启（true）还是关闭（false）。"
  required: true
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/targets.md domain="switch" entity_type="Bond switch" %}

在 UI 中，此动作使用 **Entity** 字段而不是目标。在那里，您可以选择一个开关。要使用设备、区域、楼层或标签作为目标，请选择动作上的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **Edit in YAML**。

## 了解更多

- 此动作仅更新跟踪的状态。它不会向开关发送信号，因此设备保持原样。
- 当开关被原装遥控器更改后，可以使用它来重新同步 Home Assistant。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：使用遥控器后重新同步开关状态

当物理遥控器告诉 Home Assistant 开关已被打开时，使用此自动化，使跟踪的状态与现实一致。

- **Trigger**: State changed
  - **Entity**: Heater remote button sensor
  - **To**: On
- **Action**: Bond: Set switch power tracked state
  - **Entity**: Patio heater switch
  - **Power state**: On

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Resync the patio heater switch state"
    triggers:
      - trigger: state
        entity_id: sensor.heater_remote_button
        to: "on"
    actions:
      - action: bond.set_switch_power_tracked_state
        target:
          entity_id: switch.patio_heater
        data:
          power_state: true
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
