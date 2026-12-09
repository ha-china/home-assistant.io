---
title: "设置灯光亮度跟踪状态"
action: bond.set_light_brightness_tracked_state
domain: bond
description: "更新 Home Assistant 所认为的 Bond 灯光当前亮度。"
related_actions:
  - bond.set_light_power_tracked_state
  - bond.set_fan_speed_tracked_state
  - bond.set_switch_power_tracked_state
---

使用此动作告诉 Home Assistant 一盏 Bond 灯光实际设置的亮度，而不会向灯光发送任何信号。Bond 通过单向无线电控制许多设备，因此它无法总是感知设备的真实状态。如果跟踪的亮度与灯光实际状态不同步，此动作可以纠正它。

{% include actions/ui_header.md %}

要从自动化或脚本中设置跟踪的灯光亮度：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Bond: Set light brightness tracked state**。
6. 在 **Entity** 中，选择您想要控制的灯光。
7. 将 **Brightness** 设置为灯光实际所处的值，范围为 0 到 255。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Brightness:
  description: "灯光实际设置的亮度，从 0（关闭）到 255（全亮度）。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `bond.set_light_brightness_tracked_state`。一个基本示例如下：

{% example %}
action: |
  action: bond.set_light_brightness_tracked_state
  target:
    entity_id: light.living_room_lights
  data:
    brightness: 128
{% endexample %}

这告诉 Home Assistant `light.living_room_lights` 处于半亮度状态。

### YAML 中的选项

{% options_yaml %}
brightness:
  description: "灯光实际设置的亮度，从 0（关闭）到 255（全亮度）。"
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="light" entity_type="Bond light" %}

在界面中，此动作使用 **Entity** 字段而不是目标。在那里，您可以选择一盏灯光。要使用设备、区域、楼层或标签作为目标，请选择动作上的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **Edit in YAML**。

## 了解更多

- 此动作仅更新跟踪状态。它不会向灯光发送信号，因此灯光保持原样。
- 亮度范围为 0 到 255，其中 255 为全亮度。若还要纠正灯光的开或关状态，请使用 [Set light power tracked state](/home-assistant/actions/bond.set_light_power_tracked_state/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：使用遥控器后重新同步灯光亮度

当物理遥控器告诉 Home Assistant 灯光被调暗时，使用此自动化，使跟踪的亮度与实际情况一致。

- **Trigger**: State changed
  - **Entity**: Light remote button sensor
  - **To**: Dim
- **Action**: Bond: Set light brightness tracked state
  - **Entity**: Living room lights
  - **Brightness**: `64`

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Resync the living room light brightness"
    triggers:
      - trigger: state
        entity_id: sensor.light_remote_button
        to: "dim"
    actions:
      - action: bond.set_light_brightness_tracked_state
        target:
          entity_id: light.living_room_lights
        data:
          brightness: 64
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
