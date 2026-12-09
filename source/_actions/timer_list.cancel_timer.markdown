---
title: "取消计时器"
action: timer_list.cancel_timer
domain: timer_list
description: "取消一个计时器，但不将其结束。"
---

使用此动作可以在不触发“计时器已结束”触发器的情况下结束一个计时器。被取消的计时器会作为已归档项目保留在列表中。

{% include actions/ui_header.md %}

前提条件：必须有一个集成提供支持此动作的[计时器列表实体（entity）](/home-assistant/integrations/timer_list/)。

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 对于新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器。
4. 在自动化的 **Then do** 部分或脚本的 **Sequence** 部分，选择 **Add action**。
5. 选择要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择该计时器列表。
6. 在该目标显示的动作中，选择 **Cancel timer**。
7. 输入 **Timer ID**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Timer ID:
  description: 目标列表中该计时器的 ID。可从 Create timer、Get timers 或计时器触发器中获取。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

使用 `timer_list.cancel_timer` 作为 `action` 的值。将列表选择放在 `target` 下，将以下字段放在 `data` 下。

将 `timer_list.kitchen` 替换为你的集成提供的列表。将 `REPLACE_WITH_TIMER_ID` 替换为[获取计时器（Get timers）](/home-assistant/actions/timer_list.get_timers/)返回的 ID。

{% example %}
action: |
  action: timer_list.cancel_timer
  target:
    entity_id: timer_list.kitchen
  data:
    timer_id: "REPLACE_WITH_TIMER_ID"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
timer_id:
  description: 目标列表中该计时器的 ID。可从 Create timer、Get timers 或计时器触发器中获取。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md entity_type="timer list" %}

## 了解更多

- 取消操作会触发[取消触发器](/home-assistant/triggers/timer_list.timer_cancelled/)，而不是“计时器已结束”。要删除该项目，请使用[移除计时器（Remove timer）](/home-assistant/actions/timer_list.remove_timer/)。
- 可用的动作取决于提供计时器列表的集成。
- 计时器 ID 必须存在于每个目标列表中。未知的 ID 会导致错误。已结束或已取消的计时器不会发生变化。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

这些示例需要由其他集成提供的计时器列表。请将实体 ID 替换为你自己的。计时器名称必须完全匹配；如果没有匹配的计时器，则跳过该项目动作。

### 自动化：离开家时取消厨房计时器

当你离开家时，取消所有处于活动状态和暂停状态的厨房计时器。将 `person.me` 替换为你的人员实体。YAML 会从响应中选取当前的计时器 ID，因此你无需提前保存它们。

- **触发器**：离开地理区域（Zone left）
  - **目标**：我（`person.me`）
  - **地理区域（Zone）**：家（`zone.home`）
- **动作**：获取计时器（Get timers）
  - **目标**：`timer_list.kitchen`
  - **状态**：活动（Active）、暂停（Paused）
- 对于返回的每个计时器，使用该项目的计时器 ID 执行 **Cancel timer**。

{% details "YAML for this automation" %}

{% example %}
automation: |
  alias: "Cancel kitchen timers when you leave home"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.me
      options:
        zone: zone.home
  actions:
    - action: timer_list.get_timers
      target:
        entity_id: timer_list.kitchen
      data:
        status:
          - active
          - paused
      response_variable: timers
    - repeat:
        for_each: "{{ timers['timer_list.kitchen']['timers'] }}"
        sequence:
          - action: timer_list.cancel_timer
            target:
              entity_id: timer_list.kitchen
            data:
              timer_id: "{{ repeat.item.timer_id }}"
{% endexample %}

{% enddetails %}

### 自动化：烤箱关闭时取消烹饪计时器

当烤箱关闭时，取消名为 Cooking 的活动状态和暂停状态的计时器。这需要一个暴露开关的烤箱集成。YAML 会从响应中选取当前的计时器 ID，因此你无需提前保存它们。

- **触发器**：烤箱从 `on` 变为 `off`
- **动作**：获取计时器（Get timers）
  - **目标**：`timer_list.kitchen`
  - **状态**：活动（Active）、暂停（Paused）
- 对于返回的每个名为 `Cooking` 的计时器，使用该项目的计时器 ID 执行 **Cancel timer**。

{% details "YAML for this automation" %}

{% example %}
automation: |
  alias: "Cancel cooking timers when the oven turns off"
  triggers:
    - trigger: state
      entity_id: switch.oven
      from: "on"
      to: "off"
  actions:
    - action: timer_list.get_timers
      target:
        entity_id: timer_list.kitchen
      data:
        status:
          - active
          - paused
      response_variable: timers
    - repeat:
        for_each: >
          {{ timers['timer_list.kitchen']['timers']
             | selectattr('name', 'eq', 'Cooking') | list }}
        sequence:
          - action: timer_list.cancel_timer
            target:
              entity_id: timer_list.kitchen
            data:
              timer_id: "{{ repeat.item.timer_id }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
