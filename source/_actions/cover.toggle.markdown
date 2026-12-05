---
title: "切换卷帘"
action: cover.toggle
domain: cover
description: "切换卷帘的打开或关闭状态。"
related_actions:
  - cover.open_cover
  - cover.close_cover
  - cover.stop_cover
  - cover.set_cover_position
---

使用此动作切换卷帘（cover）状态：如果卷帘是关闭的则将其打开，如果是打开的则将其关闭。

{% include actions/ui_header.md %}

要从自动化或脚本中切换卷帘：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要切换的卷帘。
6. 从该目标显示的动作中，选择 **Toggle cover**。
7. 选择 **Save**。

### 界面中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `cover.toggle`。一个基本示例如下：

{% example %}
action: |
  action: cover.toggle
  target:
    entity_id: cover.living_room_blind
{% endexample %}

这会在打开和关闭之间切换 `cover.living_room_blind`。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 谨记

- 此动作仅适用于同时支持打开和关闭的卷帘实体。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：通过按钮切换卷帘

每次按下按钮时切换卷帘。

- **触发器**：状态已改变
  - **实体**：Toggle blind helper
- **动作**：切换卷帘
  - **目标**：客厅卷帘

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Toggle the living room blind with a button"
    triggers:
      - trigger: state
        entity_id: input_button.toggle_blind
    actions:
      - action: cover.toggle
        target:
          entity_id: cover.living_room_blind
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
