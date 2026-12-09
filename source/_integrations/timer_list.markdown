---
title: 计时器列表
description: 在一个计时器列表实体中管理多个倒计时计时器。
ha_release: "2026.12"
ha_domain: timer_list
ha_integration_type: entity
ha_quality_scale: internal
ha_codeowners:
  - '@home-assistant/core'
  - '@synesthesiam'
related:
  - docs: /integrations/timer/
    title: 计时器辅助元素
  - docs: /dashboards/timer-list/
    title: 计时器列表卡片
---

**计时器列表**（Timer list）{% term integration %} 允许其他集成在一个 {% term entity %} 中提供多个倒计时计时器。每个计时器都有自己的 ID、可选名称、时长和状态。您可以通过动作管理单个计时器，并通过自动化触发器对变化做出响应。

{% include integrations/building_block_integration.md %}

计时器列表本身不会创建列表。提供该功能的集成负责提供列表并管理计时器何时结束。现有的[计时器辅助元素](/home-assistant/integrations/timer/)保持独立。受支持的语音卫星设备，例如 [ESPHome](/home-assistant/integrations/esphome/) 语音卫星（包括 [Home Assistant Voice Preview Edition](/home-assistant/voice-pe/)），会通过计时器列表实体公开其语音计时器。

## 计时器列表状态

计时器列表实体的 {% term state %} 是列表中活动计时器的数量。已暂停、已完成和已取消的计时器不计入该数量。仅包含已暂停或已归档计时器的列表状态为 `0`。

列表还可以具有以下状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚未可知。

## 计时器状态

每个计时器具有以下状态之一：

<!-- textlint-disable terminology -->

- **活动**（`active`）：计时器正在倒计时。
- **已暂停**（`paused`）：计时器已停止倒计时，并保留其剩余时间。
- **已完成**（`finished`）：计时器已结束，原因可能是时间已到，也可能是被提前结束。
- **已取消**（`cancelled`）：计时器在没有完成事件的情况下结束。

<!-- textlint-enable terminology -->

新计时器会立即开始。已完成和已取消的计时器会作为已归档项目保留在列表中。提供该功能的集成可以移除较旧的已归档项目。您也可以显式移除某个计时器，无论其状态如何。

## 计时器详情

使用[获取计时器](/home-assistant/actions/timer_list.get_timers/)动作来读取列表中的项目。自动化触发器会为发生变化的计时器提供相同的详细信息。计时器是列表中的项目，而不是独立的实体或实体属性。

返回的字段包括：

- `timer_id`：用于在动作中选择计时器的唯一 ID。
- `name`：可选名称，未设置名称时为 `null`。
- `status`：`active`、`paused`、`finished` 或 `cancelled` 之一。
- `created_duration`：原始时长（秒）。添加或减少时间时该值不会改变。
- `total_duration`：该计时器曾拥有的最大剩余时长（秒）。它从不减少，也从不小于 `created_duration`。可用作进度显示的总时长。
- `created_at`：计时器创建的时间。
- `finishes_at`：活动计时器将结束的时间，其他状态为 `null`。
- `paused_remaining`：暂停时的剩余时间（秒），其他状态为 `null`。
- `ended_at`：计时器完成或被取消的时间，结束之前为 `null`。
- `remaining`：生成响应或触发器时的剩余时间（秒）。该值不会持续更新。已完成和已取消的计时器该值为 `0`。

时间戳使用 UTC 的 ISO 8601 格式。

## 在仪表盘上显示计时器

要在仪表盘上查看和控制列表中的计时器，请添加[计时器列表卡片](/home-assistant/dashboards/timer-list/)。该卡片会为每个计时器显示实时倒计时，并允许您启动、暂停、延长和取消计时器。当您选择一个计时器列表实体时，其对话框会显示相同的列表。

{% include integrations/triggers.md %}

{% include integrations/actions.md %}

## 计时器列表自动化示例

这些自动化协同工作：一个启动命名计时器，另一个在该计时器完成时发送通知。它们需要一个由集成提供的计时器列表、一个水壶开关和一个通知实体。请将实体 ID 替换为您自己的。

{% include docs/paste_yaml_tip.md %}

### 自动化：水壶停止时启动泡茶计时器

当水壶关闭时，启动一个名为 Tea 的三分钟计时器。这需要一个提供开关的水壶集成。

- **触发器**：状态从 `on` 变为 `off`
  - **目标**：水壶（`switch.kettle`）
- **动作**：创建计时器
  - **目标**：厨房计时器（`timer_list.kitchen`）
  - **时长**：三分钟
  - **名称**：Tea

{% details "YAML for this automation" %}

{% example %}
automation: |
  alias: "Start a tea timer when the kettle stops"
  triggers:
    - trigger: state
      entity_id: switch.kettle
      from: "on"
      to: "off"
  actions:
    - action: timer_list.create_timer
      target:
        entity_id: timer_list.kitchen
      data:
        duration: "00:03:00"
        name: "Tea"
{% endexample %}

{% enddetails %}

### 自动化：泡茶计时器完成时发送通知

对前一个自动化创建的 Tea 计时器做出响应。厨房列表上的其他计时器不会匹配该名称条件。

- **触发器**：计时器完成
  - **目标**：厨房计时器（`timer_list.kitchen`）
- **条件**：模板，计时器名称等于 `Tea`
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML for this automation" %}

{% example %}
automation: |
  alias: "Notify when tea is ready"
  triggers:
    - trigger: timer_list.timer_finished
      target:
        entity_id: timer_list.kitchen
  conditions:
    - "{{ trigger.timer.name == 'Tea' }}"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Your tea timer has finished."
{% endexample %}

{% enddetails %}
