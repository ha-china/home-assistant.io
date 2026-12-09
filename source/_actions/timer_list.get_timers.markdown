---
title: "获取定时器"
action: timer_list.get_timers
domain: timer_list
description: "返回列表中的定时器，可按状态筛选。"
response: required
---

使用此动作读取列表中的定时器。结果包括定时器 ID、名称、状态和计时详情。您可以在后续的定时器动作中使用这些 ID。

{% include actions/ui_header.md %}

前提条件：必须有一个集成提供支持此动作的[定时器列表实体（entity）](/home-assistant/integrations/timer_list/)。

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 对于新的自动化，在 **当** 部分添加一个触发器。脚本不需要触发器。
4. 在自动化的 **然后执行** 部分，或脚本的 **序列** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择定时器列表。
6. 从该目标显示的动作中，选择 **获取定时器**。
7. 可选择要返回的 **状态** 值。
8. 设置一个响应变量来存储返回的数据。
9. 选择 **保存**。

### UI 中的选项

<!-- textlint-disable terminology -->
{% options_ui %}
Status:
  description: 选择 Active（活动）、Paused（已暂停）、Finished（已完成）或 Cancelled（已取消）。您可以选择多个状态。默认情况下，包含所有状态。
  required: false
{% endoptions_ui %}
<!-- textlint-enable terminology -->

{% include actions/yaml_header.md %}

使用 `timer_list.get_timers` 作为 `action` 值。将列表选择放在 `target` 下，将以下字段放在 `data` 下。

将 `timer_list.kitchen` 替换为您的集成提供的列表。

{% example %}
action: |
  action: timer_list.get_timers
  target:
    entity_id: timer_list.kitchen
  data:
    status: active
  response_variable: timers
{% endexample %}

### YAML 中的选项

{% options_yaml %}
status:
  description: 使用 `active`、`paused`、`finished` 或 `cancelled`。列表可以包含多个状态。默认情况下，包含所有状态。
  required: false
  type: [string, list]
{% endoptions_yaml %}

{% include actions/targets.md entity_type="timer list" %}

## 动作响应数据

{% include actions/response.md %}

响应是一个以目标实体 ID 为键的映射。每个条目包含一个 `timers` 列表，其中包含匹配的[定时器详情](/home-assistant/integrations/timer_list/#timer-details)。

## 相关信息

- 如果没有状态筛选，此动作将返回所有定时器，包括已归档的项目。空筛选也会返回所有定时器。
- 可用的动作取决于提供定时器列表的集成。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

这些示例需要由另一个集成提供的定时器列表。请将实体 ID 替换为您自己的。

### 自动化：早上检查活动的厨房定时器

在 08:00，发送一条包含活动厨房定时器数量的通知。需要一个通知实体；请将 `notify.my_device` 替换为您自己的。

- **触发器**：时间，在 08:00
- **动作**：获取定时器
  - **目标**：厨房定时器（`timer_list.kitchen`）
  - **状态**：Active（活动）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "此自动化的 YAML" %}

{% example %}
automation: |
  alias: "Check active kitchen timers in the morning"
  triggers:
    - trigger: time
      at: "08:00:00"
  actions:
    - action: timer_list.get_timers
      target:
        entity_id: timer_list.kitchen
      data:
        status: active
      response_variable: timers
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {{ timers['timer_list.kitchen']['timers'] | count }}
          active kitchen timers.
{% endexample %}

{% enddetails %}

### 自动化：晚上检查已暂停的厨房定时器

在 21:00，仅当至少有一个厨房定时器仍处于暂停状态时，才发送通知。需要一个通知实体；请将 `notify.my_device` 替换为您自己的。

- **触发器**：时间，在 21:00
- **动作**：获取定时器
  - **目标**：厨房定时器（`timer_list.kitchen`）
  - **状态**：Paused（已暂停）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "此自动化的 YAML" %}

{% example %}
automation: |
  alias: "Check paused kitchen timers in the evening"
  triggers:
    - trigger: time
      at: "21:00:00"
  actions:
    - action: timer_list.get_timers
      target:
        entity_id: timer_list.kitchen
      data:
        status: paused
      response_variable: timers
    - condition: template
      value_template: "{{ timers['timer_list.kitchen']['timers'] | count > 0 }}"
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          {{ timers['timer_list.kitchen']['timers'] | count }}
          paused kitchen timers.
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
