---
title: "暂停计时器"
action: timer_list.pause_timer
domain: timer_list
description: "暂停一个正在运行的计时器。"
---

使用此动作可以让计时器停止倒计时，同时保留剩余时间。

{% include actions/ui_header.md %}

前提条件：集成必须提供一个支持此动作的[计时器列表实体（timer list entity）](/home-assistant/integrations/timer_list/)。

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 对于新的自动化，请在 **当（When）** 部分添加一个触发器。脚本不需要触发器。
4. 在自动化的 **然后执行（Then do）** 部分，或脚本的 **序列（Sequence）** 部分，选择 **添加动作**。
5. 选择要控制的对象。在 **按目标（By target）** 下（参见[目标（Targets）](#targets)），选择计时器列表。
6. 在该目标显示的动作中，选择 **暂停计时器**。
7. 输入 **计时器 ID**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Timer ID:
  description: 目标列表中计时器的 ID。可从创建计时器、获取计时器或计时器触发器中获取。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

使用 `timer_list.pause_timer` 作为 `action` 的值。将列表选择放在 `target` 下，将以下字段放在 `data` 下。

将 `timer_list.kitchen` 替换为你的集成提供的列表。将 `REPLACE_WITH_TIMER_ID` 替换为[获取计时器](/home-assistant/actions/timer_list.get_timers/)返回的 ID。

{% example %}
action: |
  action: timer_list.pause_timer
  target:
    entity_id: timer_list.kitchen
  data:
    timer_id: "REPLACE_WITH_TIMER_ID"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
timer_id:
  description: 目标列表中计时器的 ID。可从创建计时器、获取计时器或计时器触发器中获取。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md entity_type="timer list" %}

## 了解更多

- 此动作仅影响正在运行的计时器。使用[恢复计时器](/home-assistant/actions/timer_list.unpause_timer/)可以继续倒计时。
- 可用的动作取决于提供计时器列表的集成。
- 计时器 ID 必须存在于每个目标列表中。未知的 ID 会导致错误。已完成或已取消的计时器不会受影响。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

这些示例需要由其他集成提供的计时器列表。请将实体 ID 替换为你自己的。计时器名称必须完全匹配；如果没有匹配的计时器，该项动作将被跳过。

### 自动化：办公室门打开时暂停工作计时器

当办公室门打开时，暂停名为 Work session 的正在运行的计时器。YAML 会从响应中选取当前的计时器 ID，因此你无需提前保存它们。

- **触发器**：办公室门从 `off` 变为 `on`
- **动作**：获取计时器
  - **目标**：`timer_list.office`
  - **状态**：Active
- 对于每个返回的名为 `Work session` 的计时器，使用该项的计时器 ID 执行 **暂停计时器**。

{% details "此自动化的 YAML" %}

{% example %}
automation: |
  alias: "Pause a work timer when the office door opens"
  triggers:
    - trigger: state
      entity_id: binary_sensor.office_door
      from: "off"
      to: "on"
  actions:
    - action: timer_list.get_timers
      target:
        entity_id: timer_list.office
      data:
        status: active
      response_variable: timers
    - repeat:
        for_each: >
          {{ timers['timer_list.office']['timers']
             | selectattr('name', 'eq', 'Work session') | list }}
        sequence:
          - action: timer_list.pause_timer
            target:
              entity_id: timer_list.office
            data:
              timer_id: "{{ repeat.item.timer_id }}"
{% endexample %}

{% enddetails %}

### 自动化：夜间暂停计时器

在 22:00 暂停住宅计时器列表上的所有正在运行的计时器。已暂停和已归档的计时器不会受影响。YAML 会从响应中选取当前的计时器 ID，因此你无需提前保存它们。

- **触发器**：时间，在 22:00
- **动作**：获取计时器
  - **目标**：`timer_list.house`
  - **状态**：Active
- 对于每个返回的计时器，使用该项的计时器 ID 执行 **暂停计时器**。

{% details "此自动化的 YAML" %}

{% example %}
automation: |
  alias: "Pause timers for the night"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: timer_list.get_timers
      target:
        entity_id: timer_list.house
      data:
        status: active
      response_variable: timers
    - repeat:
        for_each: "{{ timers['timer_list.house']['timers'] }}"
        sequence:
          - action: timer_list.pause_timer
            target:
              entity_id: timer_list.house
            data:
              timer_id: "{{ repeat.item.timer_id }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
