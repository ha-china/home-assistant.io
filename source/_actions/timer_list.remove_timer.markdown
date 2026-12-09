---
title: "移除计时器"
action: timer_list.remove_timer
domain: timer_list
description: "从列表中移除一个计时器。"
---

使用此动作从其列表中删除一个计时器，包括不再需要的已归档计时器。

{% include actions/ui_header.md %}

前提条件：必须有一个集成提供支持此动作的[计时器列表实体（entity）](/home-assistant/integrations/timer_list/)。

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 对于新的自动化，在 **When** 部分添加一个触发器。脚本不需要触发器。
4. 在自动化的 **Then do** 部分或脚本的 **Sequence** 部分，选择 **Add action**。
5. 选择要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择计时器列表。
6. 在该目标显示的动作中，选择 **Remove timer**。
7. 输入 **Timer ID**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Timer ID:
  description: 目标列表中计时器的 ID。可从 Create timer、Get timers 或计时器触发器获取。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

使用 `timer_list.remove_timer` 作为 `action` 的值。将列表选择放在 `target` 下，将以下字段放在 `data` 下。

将 `timer_list.kitchen` 替换为你的集成提供的列表。将 `REPLACE_WITH_TIMER_ID` 替换为[获取计时器（Get timers）](/home-assistant/actions/timer_list.get_timers/)返回的 ID。

{% example %}
action: |
  action: timer_list.remove_timer
  target:
    entity_id: timer_list.kitchen
  data:
    timer_id: "REPLACE_WITH_TIMER_ID"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
timer_id:
  description: 目标列表中计时器的 ID。可从 Create timer、Get timers 或计时器触发器获取。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md entity_type="timer list" %}

## 了解更多

- 你可以移除处于任何状态的计时器。移除活动中的计时器不会完成或取消它，因此它既不会触发完成触发器，也不会触发取消触发器。
- 可用的动作取决于提供计时器列表的集成。
- 计时器 ID 必须存在于每个目标列表中。未知的 ID 会导致错误。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

这些示例需要由其他集成提供的计时器列表。请将实体 ID 替换为你自己的。计时器名称必须完全匹配；如果没有匹配的计时器，则跳过该项动作。

### 自动化：茶计时器完成后将其移除

立即移除名为 Tea 的已完成计时器。其他计时器保持归档状态。仅当你不需要保留茶计时器的历史记录时才使用此方法。

- **触发器**：计时器完成
  - **目标**：厨房计时器（`timer_list.kitchen`）
- **条件**：模板，计时器名称等于 `Tea`
- **动作**：移除计时器
  - **目标**：厨房计时器（`timer_list.kitchen`）
  - **Timer ID**：来自触发器的 ID

{% details "此自动化的 YAML" %}

{% example %}
automation: |
  alias: "Remove finished tea timers"
  triggers:
    - trigger: timer_list.timer_finished
      target:
        entity_id: timer_list.kitchen
  conditions:
    - "{{ trigger.timer.name == 'Tea' }}"
  actions:
    - action: timer_list.remove_timer
      target:
        entity_id: timer_list.kitchen
      data:
        timer_id: "{{ trigger.timer.timer_id }}"
{% endexample %}

{% enddetails %}

<!-- textlint-disable terminology -->

### 自动化：每晚清除已归档的计时器

在 23:00，从厨房列表中移除所有已完成和已取消的计时器。活动中和已暂停的计时器保留在列表中。

- **触发器**：时间，在 23:00
- **动作**：获取计时器
  - **目标**：厨房计时器（`timer_list.kitchen`）
  - **状态**：已完成和已取消
- 对于每个返回的计时器，使用其计时器 ID 执行 **Remove timer**。

{% details "此自动化的 YAML" %}

{% example %}
automation: |
  alias: "Clear archived kitchen timers"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: timer_list.get_timers
      target:
        entity_id: timer_list.kitchen
      data:
        status:
          - finished
          - cancelled
      response_variable: timers
    - repeat:
        for_each: "{{ timers['timer_list.kitchen']['timers'] }}"
        sequence:
          - action: timer_list.remove_timer
            target:
              entity_id: timer_list.kitchen
            data:
              timer_id: "{{ repeat.item.timer_id }}"
{% endexample %}

{% enddetails %}

<!-- textlint-enable terminology -->

{% include actions/stuck.md %}

{% include actions/related.md %}
