---
title: "设置温控器预设模式"
action: climate.set_preset_mode
domain: climate
description: "设置温控设备（climate device）的预设模式。"
related_actions:
  - climate.set_hvac_mode
  - climate.set_temperature
  - climate.set_fan_mode
---

使用此动作设置温控设备的预设模式，例如将温控器切换到节能或离家预设。

{% include actions/ui_header.md %}

要从自动化或脚本中设置预设模式：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你想控制的内容。在 **按目标** 下（参见[目标](#targets)），选择你想控制的温控设备。
6. 从该目标显示的动作中，选择 **设置温控器预设模式**。
7. 设置你想应用的 **预设模式**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Preset mode:
  description: 要设置的预设模式，例如 eco 或 away。可用的预设取决于温控设备。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `climate.set_preset_mode`。一个基本示例如下所示：

{% example %}
action: |
  action: climate.set_preset_mode
  target:
    entity_id: climate.living_room
  data:
    preset_mode: eco
{% endexample %}

这会将 `climate.living_room` 设置为 eco 预设。

### YAML 中的选项

{% options_yaml %}
preset_mode:
  description: 要设置的预设模式，例如 eco 或 away。可用的预设取决于温控设备。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 须知

- 可用的预设取决于温控设备。例如，away 预设通常会将目标温度设置为节能值，这在度假模式下很方便。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：离家时切换到 away 预设

当无人在家时，将温控设备设置为节能预设。

- **触发器**：状态改变
  - **实体**：房主人员
  - **到**：离家
- **动作**：设置温控器预设模式
  - **目标**：客厅温控器
  - **预设模式**：away

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "离家时将温控器切换到 away 预设"
    triggers:
      - trigger: state
        entity_id: person.home_owner
        to: not_home
    actions:
      - action: climate.set_preset_mode
        target:
          entity_id: climate.living_room
        data:
          preset_mode: away
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
