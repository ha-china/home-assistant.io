---
title: "切换警报器"
action: siren.toggle
domain: siren
description: "切换警报器的开或关状态。"
related_actions:
  - siren.turn_on
  - siren.turn_off
---

使用此动作来切换警报器。如果警报器处于开启状态，则将其关闭。如果处于关闭状态，则将其开启。

{% include actions/ui_header.md %}

要在自动化或脚本中切换警报器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要切换的警报器。
6. 在该目标显示的动作中，选择 **Toggle siren**。
7. 选择 **Save**。

### 用户界面中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `siren.toggle`。一个基本示例如下：

{% example %}
action: |
  action: siren.toggle
  target:
    entity_id: siren.entry
{% endexample %}

这会在开和关之间切换 `siren.entry`。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 谨记

- 此动作仅适用于同时支持开启和关闭的警报器。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：通过按钮切换警报器

每当您按下物理按钮或仪表盘按钮时，切换警报器。

- **触发器**：状态已改变
  - **实体**：入口警报器辅助元素
- **动作**：切换警报器
  - **目标**：入口警报器

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Toggle the entry siren with a button"
    triggers:
      - trigger: state
        entity_id: input_button.entry_siren
    actions:
      - action: siren.toggle
        target:
          entity_id: siren.entry
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
