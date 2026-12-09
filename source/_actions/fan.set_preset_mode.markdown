---
title: "设置风扇预设模式"
action: fan.set_preset_mode
domain: fan
description: "设置风扇的预设模式。"
related_actions:
  - fan.turn_on
  - fan.set_percentage
---

当您的风扇提供诸如低、中、高、睡眠或自动等命名模式时，**设置风扇预设模式**动作（action）非常有用。当您想在这些内置模式之间切换，而不是设置原始的速度百分比时，可以使用它。

可用的预设模式来自提供风扇实体（entity）的集成（integration）。例如，ESPHome 的 [Speed Fan](https://esphome.io/components/fan/speed/) 组件默认提供 **Low**、**Medium** 和 **High** 预设。

{% include actions/ui_header.md %}

要在自动化（automation）或脚本（script）中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建自动化，请在 **当** 部分添加触发器（trigger）。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要控制的风扇。您也可以选择一个区域（area）、楼层、设备（device）或标签。
6. 在该目标显示的动作中，选择 **设置风扇预设模式**。
7. 在 **预设模式** 下，选择您想要使用的模式。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Preset mode:
  description: 要应用于所选风扇的预设模式。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `fan.set_preset_mode`。一个基本示例如下：

{% example %}
action: |
  action: fan.set_preset_mode
  target:
    entity_id: fan.bedroom
  data:
    preset_mode: "sleep"
{% endexample %}

这会将 `fan.bedroom` 设置为 `sleep` 预设模式。

### YAML 中的选项

{% options_yaml %}
preset_mode:
  description: 要应用于所选风扇的预设模式。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 谨记

- 此动作仅适用于支持预设模式的风扇。
- 可用的预设模式来自风扇集成，因此名称因设备而异。
- 要设置百分比而不是命名模式，请使用[设置风扇速度](/home-assistant/actions/fan.set_percentage/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：夜间将卧室风扇设置为低速

如果您的卧室风扇使用 ESPHome Speed Fan 预设，您可以在就寝时自动将其切换为 **Low**，以获得更安静的风量。

- **触发器**：时间：22:30
- **动作**：设置风扇预设模式
  - **目标**：卧室风扇
  - **预设模式**：`low`

{% details "就寝低速预设的 YAML 示例" %}

{% example %}
automation: |
  alias: "Bedroom fan low preset"
  triggers:
    - trigger: time
      at: "22:30:00"
  actions:
    - action: fan.set_preset_mode
      target:
        entity_id: fan.bedroom
      data:
        preset_mode: "low"
{% endexample %}

{% enddetails %}

### 自动化：到家时将客厅风扇设置为高速

在温暖的日子到家时，您可以将 ESPHome Speed Fan 切换为 **High**，立即获得更强的风量。

- **触发器**：进入地理位置区域（zone）
  - **目标**：Alex
  - **地理位置区域**：Home
- **动作**：设置风扇预设模式
  - **目标**：客厅风扇
  - **预设模式**：high

{% details "到家高速预设的 YAML 示例" %}

{% example %}
automation: |
  alias: "Living room fan high preset on arrival"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.alex
      options:
        zone: zone.home
  actions:
    - action: fan.set_preset_mode
      target:
        entity_id: fan.living_room
      data:
        preset_mode: "high"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
