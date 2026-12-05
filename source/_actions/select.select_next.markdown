---
title: "选择下一个选项"
action: select.select_next
domain: select
description: "选择 select 实体的下一个选项。"
related_actions:
  - select.select_first
  - select.select_last
  - select.select_option
  - select.select_previous
---

使用此操作将 select 实体移动到其列表中的下一个选项，例如逐个遍历预设列表。

{% include actions/ui_header.md %}

在自动化或脚本中选择下一个选项：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要向前步进的 select 实体。
6. 从该目标显示的动作中，选择 **Select next option**。
7. 可选：如果您不希望最后一个选项循环回到第一个选项，请关闭 **Cycle**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Cycle:
  description: 选择是否从最后一个选项循环回到第一个选项。默认启用。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作称为 `select.select_next`。一个基本示例如下：

{% example %}
action: |
  action: select.select_next
  target:
    entity_id: select.washing_machine_program
{% endexample %}

这会将 `select.washing_machine_program` 移动到其下一个选项。

### YAML 中的选项

{% options_yaml %}
cycle:
  description: 选择是否从最后一个选项循环回到第一个选项。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此操作仅适用于 select 实体。
- 如果当前选项未知，则会选择第一个选项。
- 默认情况下，越过最后一个选项后会循环回到第一个选项。将 `cycle` 设置为 `false` 可在最后一个选项处停止。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：通过按钮步进到下一个选项

每次按下按钮时，将 select 实体移动到其下一个选项。

- **触发器**：状态已更改
  - **实体**：Next scene 辅助元素
- **动作**：Select next option
  - **目标**：Light scene preset

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Step to the next light scene preset"
    triggers:
      - trigger: state
        entity_id: input_button.next_scene
    actions:
      - action: select.select_next
        target:
          entity_id: select.light_scene_preset
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
