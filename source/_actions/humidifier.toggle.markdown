---
title: "切换加湿器"
action: humidifier.toggle
domain: humidifier
description: "开启或关闭加湿器。"
related_actions:
  - humidifier.turn_on
  - humidifier.turn_off
  - humidifier.set_mode
  - humidifier.set_humidity
---

使用此动作可切换加湿器、除湿器或湿度调节器：若其处于关闭状态则开启，若其处于开启状态则关闭。

{% include actions/ui_header.md %}

要从自动化或脚本中切换加湿器：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你想要切换的加湿器。
6. 从该目标显示的动作中，选择 **切换加湿器**。
7. 选择 **保存**。

### 界面中的选项

此动作除目标外没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `humidifier.toggle`。一个基本示例如下所示：

{% example %}
action: |
  action: humidifier.toggle
  target:
    entity_id: humidifier.bedroom
{% endexample %}

这会在开启和关闭之间切换 `humidifier.bedroom`。

### YAML 中的选项

此动作除目标外没有其他 YAML 选项。

{% include actions/targets.md %}

## 须知

- 此动作仅适用于加湿器实体。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：使用按钮切换加湿器

每次按下按钮时切换加湿器。

- **触发器**：状态改变
  - **实体**：加湿器切换辅助元素
- **动作**：切换加湿器
  - **目标**：卧室加湿器

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Toggle the bedroom humidifier with a button"
    triggers:
      - trigger: state
        entity_id: input_button.humidifier_toggle
    actions:
      - action: humidifier.toggle
        target:
          entity_id: humidifier.bedroom
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
