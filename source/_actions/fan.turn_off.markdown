---
title: "关闭风扇"
action: fan.turn_off
domain: fan
description: "关闭风扇。"
related_actions:
  - fan.turn_on
  - fan.toggle
---

当你想在特定时间或在其他事件发生后停止送风时，**关闭风扇**动作非常有用。可以用它来节省能源、降低噪音，或结束制冷流程。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你在创建自动化，请在 **当** 部分添加触发器。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你要控制的风扇。你也可以选择一个区域、楼层、设备或标签。
6. 在该目标显示的动作中，选择 **关闭风扇**。
7. 选择 **保存**。

### 界面中的选项

除目标外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `fan.turn_off`。一个基本示例如下：

{% example %}
action: |
  action: fan.turn_off
  target:
    entity_id: fan.kitchen
{% endexample %}

这会关闭 `fan.kitchen`。

### YAML 中的选项

除目标外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持关闭功能的风扇。
- 如果风扇已经关闭，此动作不会执行任何操作。
- 要用一个动作在开和关之间切换，请使用[切换风扇](/home-assistant/actions/fan.toggle/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：早上关闭卧室风扇

如果你整夜使用风扇，此自动化会在一天开始时将其关闭。

- **触发器**：时间：07:00
- **动作**：关闭风扇
  - **目标**：卧室风扇

{% details "早上关闭风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off bedroom fan in the morning"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.bedroom
{% endexample %}

{% enddetails %}

### 自动化：所有人离开时关闭客厅风扇

这可以避免在无人在家时运行风扇。

- **触发器**：地理区域占用已清除
  - **地理区域**：家（`zone.home`）
- **动作**：关闭风扇
  - **目标**：客厅风扇

{% details "家中无人时关闭风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off living room fan when home is empty"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.living_room
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
