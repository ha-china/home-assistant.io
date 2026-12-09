---
title: "完成计时器"
action: timer_list.finish_timer
domain: timer_list
description: "提前结束一个计时器。"
---

使用此动作结束倒计时，就像其剩余时间已经耗尽一样。它也适用于已暂停的计时器。

{% include actions/ui_header.md %}

前提条件：必须有一个集成提供支持此动作的[计时器列表实体（entity）](/home-assistant/integrations/timer_list/)。

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 对于新的自动化，在 **When** 部分添加一个触发器。脚本不需要触发器。
4. 在自动化的 **Then do** 部分，或脚本的 **Sequence** 部分，选择 **Add action**。
5. 选择要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择计时器列表。
6. 在该目标显示的动作中，选择 **Finish timer**。
7. 输入 **Timer ID**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Timer ID:
  description: 目标列表中计时器的 ID。可从 Create timer、Get timers 或计时器触发器获取。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

使用 `timer_list.finish_timer` 作为 `action` 的值。将列表选择放在 `target` 下，将以下字段放在 `data` 下。

将 `timer_list.kitchen` 替换为你的集成提供的列表。将 `REPLACE_WITH_TIMER_ID` 替换为[Get timers](/home-assistant/actions/timer_list.get_timers/) 返回的 ID。

{% example %}
action: |
  action: timer_list.finish_timer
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

- 此动作会触发 [Timer finished](/home-assistant/triggers/timer_list.timer_finished/)，并将该计时器保留为已完成项。基础集成不提供通知声音。
- 可用的动作取决于提供计时器列表的集成。
- 计时器 ID 必须存在于每个目标列表中。未知的 ID 会导致错误。已完成或已取消的计时器不会发生变化。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

这些示例需要由其他集成提供的计时器列表。请将实体 ID 替换为你自己的。计时器名称必须完全匹配；如果没有匹配的计时器，则跳过该项动作。

### 自动化：烘干机停止时完成洗衣计时器

当烘干机报告其运行周期已停止时，完成名为 Laundry 的活动或已暂停的计时器。这需要一个在烘干机运行时处于开启状态的二进制传感器。YAML 会从响应中选取当前的计时器 ID，因此你无需提前保存它们。

- **触发器**：Dryer running 从 `on` 变为 `off`
- **动作**：Get timers
  - **目标**：`timer_list.laundry`
  - **状态**：Active、Paused
- 对于每个返回的名为 `Laundry` 的计时器，使用该项的计时器 ID 执行 **Finish timer**。

{% details "YAML for this automation" %}

{% example %}
automation: |
  alias: "Finish a laundry timer when the dryer stops"
  triggers:
    - trigger: state
      entity_id: binary_sensor.dryer_running
      from: "on"
      to: "off"
  actions:
    - action: timer_list.get_timers
      target:
        entity_id: timer_list.laundry
      data:
        status:
          - active
          - paused
      response_variable: timers
    - repeat:
        for_each: >
          {{ timers['timer_list.laundry']['timers']
             | selectattr('name', 'eq', 'Laundry') | list }}
        sequence:
          - action: timer_list.finish_timer
            target:
              entity_id: timer_list.laundry
            data:
              timer_id: "{{ repeat.item.timer_id }}"
{% endexample %}

{% enddetails %}

### 自动化：工作日结束时完成办公室计时器

在 18:00 完成所有活动及已暂停的办公室计时器。使用 Timer finished 触发器的任何自动化随后都可以对每个计时器做出反应。YAML 会从响应中选取当前的计时器 ID，因此你无需提前保存它们。

- **触发器**：时间，18:00
- **动作**：Get timers
  - **目标**：`timer_list.office`
  - **状态**：Active、Paused
- 对于每个返回的计时器，使用该项的计时器 ID 执行 **Finish timer**。

{% details "YAML for this automation" %}

{% example %}
automation: |
  alias: "Finish office timers at the end of the workday"
  triggers:
    - trigger: time
      at: "18:00:00"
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
        for_each: "{{ timers['timer_list.office']['timers'] }}"
        sequence:
          - action: timer_list.finish_timer
            target:
              entity_id: timer_list.office
            data:
              timer_id: "{{ repeat.item.timer_id }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
