---
title: "减少时间"
action: timer_list.subtract_time
domain: timer_list
description: "从处于活动或暂停状态的计时器中减去时间。"
---

使用此动作来缩短倒计时。暂停的计时器保持暂停状态，除非调整操作使其完成。

{% include actions/ui_header.md %}

前提条件：必须有一个集成提供支持此动作的[计时器列表实体](/home-assistant/integrations/timer_list/)。

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 对于新自动化，在**当**部分添加一个触发器。脚本不需要触发器。
4. 在自动化的**然后执行**部分，或脚本的**序列**部分，选择**添加动作**。
5. 选择要控制的对象。在**按目标**下（参见[目标](#targets)），选择计时器列表。
6. 从该目标显示的动作中，选择**减少时间**。
7. 输入**计时器 ID** 并设置**时长**。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Timer ID:
  description: 目标列表中计时器的 ID。可从 Create timer、Get timers 或计时器触发器获取。
  required: true
Duration:
  description: 要减去的时间量。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

使用 `timer_list.subtract_time` 作为 `action` 的值。将列表选择放在 `target` 下，将以下字段放在 `data` 下。

将 `timer_list.kitchen` 替换为你的集成提供的列表。将 `REPLACE_WITH_TIMER_ID` 替换为[获取计时器](/home-assistant/actions/timer_list.get_timers/)返回的 ID。

{% example %}
action: |
  action: timer_list.subtract_time
  target:
    entity_id: timer_list.kitchen
  data:
    timer_id: "REPLACE_WITH_TIMER_ID"
    duration: "00:05:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
timer_id:
  description: 目标列表中计时器的 ID。可从 Create timer、Get timers 或计时器触发器获取。
  required: true
  type: string
duration:
  description: 要减去的时间量。关于可接受的格式，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: true
  type: [string, integer, map]
{% endoptions_yaml %}

{% include actions/targets.md entity_type="timer list" %}

## 了解更多

- 减去全部剩余时间或更多将完成计时器并触发[计时器完成](/home-assistant/triggers/timer_list.timer_finished/)。否则，调整操作会触发[计时器时间改变](/home-assistant/triggers/timer_list.timer_time_changed/)。减去零不会产生任何变化。
- 可用的动作取决于提供计时器列表的集成。
- 计时器 ID 必须存在于每个目标列表中。未知的 ID 会导致错误。已完成或已取消的计时器不会发生变化。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

这些示例需要由其他集成提供的计时器列表。请将实体 ID 替换为你自己的。计时器名称必须完全匹配；如果没有匹配的计时器，则跳过该项操作。

### 自动化：在一天结束前缩短工作会话

在 17:45，从名为 Work session 的活动或暂停计时器中减去五分钟。剩余时间不超过五分钟的计时器会立即完成。YAML 会从响应中选择当前的计时器 ID，因此你无需提前保存它们。

- **触发器**：时间，在 17:45
- **动作**：Get timers
  - **目标**：`timer_list.office`
  - **状态**：活动、暂停
- 对于每个返回的名为 `Work session` 的计时器，使用该项的计时器 ID 执行**减少时间**。
  - **时长**：`00:05:00`

{% details "此自动化的 YAML" %}

{% example %}
automation: |
  alias: "Shorten a work session before the end of the day"
  triggers:
    - trigger: time
      at: "17:45:00"
  actions:
    - action: timer_list.get_timers
      target:
        entity_id: timer_list.office
      data:
        status:
          - active
          - paused
      response_variable: timers
    - repeat:
        for_each: >
          {{ timers['timer_list.office']['timers']
             | selectattr('name', 'eq', 'Work session') | list }}
        sequence:
          - action: timer_list.subtract_time
            target:
              entity_id: timer_list.office
            data:
              timer_id: "{{ repeat.item.timer_id }}"
              duration: "00:05:00"
{% endexample %}

{% enddetails %}

### 自动化：当窗户关闭时缩短通风

当厨房窗户关闭时，从名为 Ventilation 的活动或暂停计时器中减去两分钟。如果调整操作用尽了计时器的全部剩余时间，计时器将完成。YAML 会从响应中选择当前的计时器 ID，因此你无需提前保存它们。

- **触发器**：厨房窗户从 `on` 变为 `off`
- **动作**：Get timers
  - **目标**：`timer_list.kitchen`
  - **状态**：活动、暂停
- 对于每个返回的名为 `Ventilation` 的计时器，使用该项的计时器 ID 执行**减少时间**。
  - **时长**：`00:02:00`

{% details "此自动化的 YAML" %}

{% example %}
automation: |
  alias: "Shorten ventilation when a window closes"
  triggers:
    - trigger: state
      entity_id: binary_sensor.kitchen_window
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
             | selectattr('name', 'eq', 'Ventilation') | list }}
        sequence:
          - action: timer_list.subtract_time
            target:
              entity_id: timer_list.kitchen
            data:
              timer_id: "{{ repeat.item.timer_id }}"
              duration: "00:02:00"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
