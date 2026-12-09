---
title: "恢复计时器"
action: timer_list.unpause_timer
domain: timer_list
description: "恢复已暂停的计时器。"
---

使用此动作从剩余时间继续已暂停的计时器。

{% include actions/ui_header.md %}

前提条件：必须有一个集成提供支持此动作的[计时器列表实体（entity）](/home-assistant/integrations/timer_list/)。

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 对于新的自动化，在 **当** 部分添加触发器。脚本不需要触发器。
4. 在自动化的 **然后执行** 部分，或脚本的 **序列** 部分，选择 **添加动作**。
5. 选择要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择计时器列表。
6. 从该目标显示的动作中，选择 **恢复计时器**。
7. 输入 **计时器 ID**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Timer ID:
  description: 目标列表中计时器的 ID。可从创建计时器、获取计时器或计时器触发器中获取。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

使用 `timer_list.unpause_timer` 作为 `action` 值。将列表选择放在 `target` 下，将以下字段放在 `data` 下。

将 `timer_list.kitchen` 替换为你的集成提供的列表。将 `REPLACE_WITH_TIMER_ID` 替换为[获取计时器](/home-assistant/actions/timer_list.get_timers/)返回的 ID。

{% example %}
action: |
  action: timer_list.unpause_timer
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

## 请注意

- 此动作仅更改已暂停的计时器。计时器将根据其剩余时长获得新的结束时间。
- 可用的动作取决于提供计时器列表的集成。
- 计时器 ID 必须存在于每个目标列表中。未知的 ID 会导致错误。已完成或已取消的计时器不会更改。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

这些示例需要由其他集成提供的计时器列表。请将实体 ID 替换为你自己的。计时器名称必须完全匹配；如果没有匹配的计时器，则跳过该项动作。

### 自动化：办公室门关闭时恢复工作计时器

当办公室门关闭时，恢复名为 Work session 的已暂停计时器。YAML 会从响应中选择当前的计时器 ID，因此你无需提前保存它们。

- **触发器**：办公室门从 `on` 变为 `off`
- **动作**：获取计时器
  - **目标**：`timer_list.office`
  - **状态**：已暂停
- 对于每个返回的名为 `Work session` 的计时器，使用该项的计时器 ID 执行 **恢复计时器**。

{% details "此自动化的 YAML" %}

{% example %}
automation: |
  alias: "Resume a work timer when the office door closes"
  triggers:
    - trigger: state
      entity_id: binary_sensor.office_door
      from: "on"
      to: "off"
  actions:
    - action: timer_list.get_timers
      target:
        entity_id: timer_list.office
      data:
        status: paused
      response_variable: timers
    - repeat:
        for_each: >
          {{ timers['timer_list.office']['timers']
             | selectattr('name', 'eq', 'Work session') | list }}
        sequence:
          - action: timer_list.unpause_timer
            target:
              entity_id: timer_list.office
            data:
              timer_id: "{{ repeat.item.timer_id }}"
{% endexample %}

{% enddetails %}

### 自动化：早上恢复计时器

在 08:00 恢复住宅计时器列表上的所有已暂停计时器。YAML 会从响应中选择当前的计时器 ID，因此你无需提前保存它们。

- **触发器**：时间，08:00
- **动作**：获取计时器
  - **目标**：`timer_list.house`
  - **状态**：已暂停
- 对于每个返回的计时器，使用该项的计时器 ID 执行 **恢复计时器**。

{% details "此自动化的 YAML" %}

{% example %}
automation: |
  alias: "Resume timers in the morning"
  triggers:
    - trigger: time
      at: "08:00:00"
  actions:
    - action: timer_list.get_timers
      target:
        entity_id: timer_list.house
      data:
        status: paused
      response_variable: timers
    - repeat:
        for_each: "{{ timers['timer_list.house']['timers'] }}"
        sequence:
          - action: timer_list.unpause_timer
            target:
              entity_id: timer_list.house
            data:
              timer_id: "{{ repeat.item.timer_id }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
