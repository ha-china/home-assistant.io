---
title: "计时器恢复"
trigger: timer_list.timer_unpaused
domain: timer_list
description: "当暂停的计时器恢复时触发。"
---

使用此触发器在暂停的计时器重新开始倒计时时作出反应。

{% include triggers/ui_header.md %}

前提条件：必须有一个集成提供[计时器列表实体](/home-assistant/integrations/timer_list/)。

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择要监控的对象。在 **By target** 下（参见[目标](#targets)），选择要监视的计时器列表。
5. 从该目标显示的触发器中，选择 **Timer resumed**。
6. 选择 **Save**。

### 界面中的选项

除目标外，此触发器没有其他选项。

{% include triggers/yaml_header.md %}

使用 `timer_list.timer_unpaused` 作为 `trigger` 值。将 `target` 设置为要监控的计时器列表实体、设备、区域、楼层或标签。

{% example %}
trigger: |
  trigger: timer_list.timer_unpaused
  target:
    entity_id: timer_list.kitchen
{% endexample %}

将 `timer_list.kitchen` 替换为你的集成提供的列表。

### YAML 中的选项

除目标外，此触发器没有其他 YAML 选项。

{% include triggers/targets.md entity_type="timer list" custom_trigger_variables="true" %}

### 触发器变量

当触发器触发时，它会提供：

- `trigger.entity_id`：计时器列表的实体 ID。
- `trigger.timer`：发生变化的项目的完整[计时器详情](/home-assistant/integrations/timer_list/#timer-details)。

有关所有触发器共享的数据，请参阅[模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#properties-of-all-triggers)。

## 了解更多

- 恢复计时器会将其加入活动计数，并设置新的结束时间。
- 此触发器会对目标列表中的每个匹配计时器作出响应。它没有计时器 ID 或名称过滤器。使用带有 `trigger.timer.timer_id` 或 `trigger.timer.name` 的模板条件将自动化限制为单个计时器。
- 实体的 `unavailable` 或 `unknown` 状态变化不会触发此项目触发器。

{% include triggers/try_it.md %}

对于此触发器，请在所选列表上执行相应的计时器操作。仅更改列表的状态不会产生计时器事件。

{% include triggers/more_examples.md %}

这些示例需要由其他集成提供的计时器列表。请将实体 ID 替换为你自己的。

### 自动化：厨房计时器恢复时通知

为每个匹配的计时器事件向你的通知实体发送消息。将 `notify.my_device` 替换为你的通知实体。

- **触发器**：Timer resumed
  - **目标**：厨房计时器（`timer_list.kitchen`）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML for this automation" %}

{% example %}
automation: |
  alias: "Notify when a kitchen timer resumes"
  triggers:
    - trigger: timer_list.timer_unpaused
      target:
        entity_id: timer_list.kitchen
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "{{ trigger.timer.name or trigger.timer.timer_id }} resumes."
{% endexample %}

{% enddetails %}

### 自动化：打开工作时段指示灯

当名为 Work session 的计时器恢复时，打开桌面指示灯。这需要一个用作指示灯的灯光实体。

- **触发器**：Timer resumed
  - **目标**：办公室计时器（`timer_list.office`）
- **条件**：模板，计时器名称等于 `Work session`
- **动作**：打开灯光
  - **目标**：桌面指示灯（`light.desk_indicator`）

{% details "YAML for this automation" %}

{% example %}
automation: |
  alias: "Turn on a work-session indicator"
  triggers:
    - trigger: timer_list.timer_unpaused
      target:
        entity_id: timer_list.office
  conditions:
    - "{{ trigger.timer.name == 'Work session' }}"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.desk_indicator
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
