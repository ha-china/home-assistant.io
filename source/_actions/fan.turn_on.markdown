---
title: "打开风扇"
action: fan.turn_on
domain: fan
description: "打开风扇。可以同时设置风速或预设模式。"
related_actions:
  - fan.turn_off
  - fan.toggle
---

当你想立即启动空气流通时，**打开风扇**动作非常有用。你可以直接打开风扇，也可以在同一步骤中以特定风速或预设模式打开它。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你在创建自动化，请在 **当** 部分添加触发器。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 选择你要控制的设备。在 **按目标** 下（参见[目标](#targets)），选择你要控制的风扇。你也可以选择一个区域、楼层、设备或标签。
6. 在该目标显示的动作中，选择 **打开风扇**。
7. 可选：在 **百分比** 下，设置你想要的风速。
8. 可选：在 **预设模式** 下，选择你想要的模式。
9. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Percentage:
  description: 风扇打开时设置的风速。
  required: false
Preset mode:
  description: 风扇打开时应用的预设模式。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `fan.turn_on`。一个基本示例如下：

{% example %}
action: |
  action: fan.turn_on
  target:
    entity_id: fan.bedroom
{% endexample %}

这会打开 `fan.bedroom`。

### YAML 中的选项

{% options_yaml %}
percentage:
  description: 风扇打开时设置的风速。
  required: false
  type: integer
preset_mode:
  description: 风扇打开时应用的预设模式。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持打开操作的风扇。
- `percentage` 字段仅适用于支持风速控制的风扇。
- `preset_mode` 字段仅适用于支持预设模式的风扇。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：就寝时打开卧室风扇

在你通常就寝的时间自动启动风扇。

- **触发器**：时间：22:00
- **动作**：打开风扇
  - **目标**：卧室风扇

{% details "就寝风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on bedroom fan at bedtime"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.bedroom
{% endexample %}

{% enddetails %}

### 自动化：下午以 60% 风速打开办公室风扇

如果你的办公室在一天中较晚的时候变热，你可以自动以中等风速启动风扇。

- **触发器**：时间：14:00
- **动作**：打开风扇
  - **目标**：办公室风扇
  - **百分比**：`60`%

{% details "下午办公室风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on office fan in the afternoon"
  triggers:
    - trigger: time
      at: "14:00:00"
  actions:
    - action: fan.turn_on
      target:
        entity_id: fan.office
      data:
        percentage: 60
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
