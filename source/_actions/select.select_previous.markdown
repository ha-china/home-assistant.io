---
title: "选择上一个选项"
action: select.select_previous
domain: select
description: "选择 select 实体的上一个选项。"
related_actions:
  - select.select_first
  - select.select_last
  - select.select_next
  - select.select_option
---

使用此操作将 select 实体移动到其列表中的上一个选项，例如逐个回退浏览预设列表。

{% include actions/ui_header.md %}

要在自动化或脚本中选择上一个选项：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要回退的 select 实体。
6. 从该目标显示的动作中，选择 **Select previous option**。
7. 可选：如果您不希望从第一个选项回绕到最后一个选项，请关闭 **Cycle**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Cycle:
  description: 选择是否从第一个选项回绕到最后一个选项。默认启用。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `select.select_previous`。一个基本示例如下：

{% example %}
action: |
  action: select.select_previous
  target:
    entity_id: select.washing_machine_program
{% endexample %}

这会将 `select.washing_machine_program` 移动到其上一个选项。

### YAML 中的选项

{% options_yaml %}
cycle:
  description: 选择是否从第一个选项回绕到最后一个选项。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此操作仅适用于 select 实体。
- 如果当前选项未知，则会选择最后一个选项。
- 默认情况下，越过第一个选项后会回绕到最后一个选项。将 `cycle` 设置为 `false` 可改为在第一个选项处停止。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：通过按钮切换到上一个选项

每次按下按钮时，将 select 实体移动到其上一个选项。

- **触发器**：状态已更改
  - **实体**：Previous scene 辅助元素
- **动作**：Select previous option
  - **目标**：Light scene preset

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Step to the previous light scene preset"
    triggers:
      - trigger: state
        entity_id: input_button.previous_scene
    actions:
      - action: select.select_previous
        target:
          entity_id: select.light_scene_preset
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
