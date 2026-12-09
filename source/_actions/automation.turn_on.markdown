---
title: "开启自动化"
action: automation.turn_on
domain: automation
description: "启用一个自动化。"
related_actions:
  - automation.turn_off
  - automation.toggle
  - automation.trigger
---

使用此动作可启用一个自动化。开启后，该自动化会重新监听其{% term triggers %}，并在触发器触发时运行。

当你希望让一个自动化开启另一个自动化时，这会很方便，例如在你出发旅行时启用你的离家例程。

{% include actions/ui_header.md %}

要从自动化或脚本中启用一个自动化：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你想要启用的自动化。
6. 从为该目标显示的动作中，选择 **开启自动化**。
7. 选择 **保存**。

{% include actions/yaml_header.md %}

在 YAML 中，请将此动作称为 `automation.turn_on`。一个基本示例如下：

{% example %}
action: |
  action: automation.turn_on
  target:
    entity_id: automation.away_lighting
{% endexample %}

这会启用 `automation.away_lighting` 自动化。

{% include actions/targets.md %}

## 须知

- 启用自动化并不会运行它。它只会让自动化重新监听其触发器。若要立即运行它，请使用[触发自动化](/home-assistant/actions/automation.trigger/)。
- 处于关闭状态的自动化会保留其自身状态。它之前正在跟踪的任何内容（例如上次运行的时间）都会被保留。
- 你也可以在 {% my automations title="**设置** > **自动化与场景**" %} 中的自动化列表里启用和停用自动化。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：离家时启用离家照明例程

开启第二个自动化，在无人在家时模拟有人在家。

- **触发器**：离开区域
  - **目标**：Paulus
  - **区域**：家
- **动作**：自动化：开启自动化
  - **目标**：离家照明

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Enable the away lighting routine"
    triggers:
      - trigger: zone.left
        target:
          entity_id: person.paulus
        options:
          zone: zone.home
    actions:
      - action: automation.turn_on
        target:
          entity_id: automation.away_lighting
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
