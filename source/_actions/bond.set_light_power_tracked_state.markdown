---
title: "设置灯光电源跟踪状态"
action: bond.set_light_power_tracked_state
domain: bond
description: "更新 Home Assistant 认为 Bond 灯所处的电源状态。"
related_actions:
  - bond.set_light_brightness_tracked_state
  - bond.set_fan_speed_tracked_state
  - bond.set_switch_power_tracked_state
---

使用此动作可以告知 Home Assistant Bond 灯实际是开还是关，而无需向灯发送任何信号。Bond 通过单向无线电控制许多设备，因此它无法始终感知这些设备的真实状态。如果跟踪的电源状态与灯的实际状态不同步，此动作可以将其纠正。

{% include actions/ui_header.md %}

要从自动化或脚本设置跟踪的灯光电源状态：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中，搜索并选择 **Bond: Set light power tracked state**。
6. 在 **Entity** 中，选择你要控制的灯。
7. 打开或关闭 **Power state**，使其与灯的实际状态一致。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Power state:
  description: "如果灯实际处于开启状态，则打开；如果实际处于关闭状态，则关闭。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `bond.set_light_power_tracked_state`。一个基本示例如下所示：

{% example %}
action: |
  action: bond.set_light_power_tracked_state
  target:
    entity_id: light.living_room_lights
  data:
    power_state: true
{% endexample %}

这会告知 Home Assistant `light.living_room_lights` 处于开启状态。

### YAML 中的选项

{% options_yaml %}
power_state:
  description: "灯实际是开启（true）还是关闭（false）。"
  required: true
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/targets.md domain="light" entity_type="Bond light" %}

在界面中，此动作有一个 **Entity** 字段，而不是目标。你可以在此选择一个灯。要将设备、区域、楼层或标签用作目标，请选择动作上的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **Edit in YAML**。

## 须知

- 此动作仅更新跟踪状态。它不会向灯发送信号，因此灯会保持原样。
- 如需同时纠正跟踪的亮度，请使用 [Set light brightness tracked state](/home-assistant/actions/bond.set_light_brightness_tracked_state/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：使用遥控器后重新同步灯光状态

当物理遥控器告知 Home Assistant 灯已被打开时，使用此自动化，使跟踪状态与实际状态一致。

- **Trigger**：State changed
  - **Entity**：Light remote button sensor
  - **To**：On
- **Action**：Bond: Set light power tracked state
  - **Entity**：Living room lights
  - **Power state**：On

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Resync the living room light state"
    triggers:
      - trigger: state
        entity_id: sensor.light_remote_button
        to: "on"
    actions:
      - action: bond.set_light_power_tracked_state
        target:
          entity_id: light.living_room_lights
        data:
          power_state: true
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
