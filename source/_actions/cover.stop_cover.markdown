---
title: "停止卷帘"
action: cover.stop_cover
domain: cover
description: "停止卷帘（cover）的移动。"
related_actions:
  - cover.open_cover
  - cover.close_cover
  - cover.toggle
  - cover.set_cover_position
---

使用此动作在卷帘移动过程中将其停止，例如让百叶窗保持半开状态。

{% include actions/ui_header.md %}

要从自动化或脚本中停止卷帘：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要停止的卷帘。
6. 在该目标显示的动作中，选择 **停止卷帘**。
7. 选择 **保存**。

### 用户界面中的选项

除目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `cover.stop_cover`。一个基本示例如下：

{% example %}
action: |
  action: cover.stop_cover
  target:
    entity_id: cover.living_room_blind
{% endexample %}

这将停止 `cover.living_room_blind`。

### YAML 中的选项

除目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 相关信息

- 此动作仅适用于支持停止功能的卷帘实体。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：通过按钮停止卷帘

每次按下按钮时停止卷帘，例如可以在任意时刻使其停下。

- **触发器**：状态改变
  - **实体**：停止百叶窗辅助元素
- **动作**：停止卷帘
  - **目标**：客厅百叶窗

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Stop the living room blind with a button"
    triggers:
      - trigger: state
        entity_id: input_button.stop_blind
    actions:
      - action: cover.stop_cover
        target:
          entity_id: cover.living_room_blind
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
