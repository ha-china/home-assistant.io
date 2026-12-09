---
title: "日历事件进行中"
condition: calendar.is_event_active
domain: calendar
description: "测试一个或多个日历是否有正在进行的事件。"
---

当某个日历{% term entity %}有正在进行的事件时，**日历事件进行中**（Calendar event is active）条件通过。使用它可以限制自动化，使其仅在特定日历事件已开始且尚未结束时运行。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **日历事件进行中**。
5. 在 **目标** 下，选择一个日历实体、区域、楼层或标签。
6. 如果选择了多个目标，在 **条件通过条件** 下选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，设置事件必须处于活动状态多长时间后条件才通过。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个日历时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标日历有正在进行的事件即通过，选择 **全部** 表示只有所有日历都有正在进行的事件才通过。
For at least:
  description: 事件必须处于活动状态多长时间后条件才通过。默认为 `0` 小时、`00` 分钟和 `00` 秒。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `calendar.is_event_active`。一个基本示例如下：

{% example %}
condition: |
  condition: calendar.is_event_active
  target:
    entity_id: calendar.my_calendar
{% endexample %}

当 `calendar.my_calendar` 的事件正在进行时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个日历时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    事件必须处于活动状态多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：当没有日历事件进行时，发送日落跑步提醒

在日落前半小时，如果日历中没有正在进行的事件，此自动化会向手机发送通知，提醒去进行日落跑步。

- **触发器**：日落
  - **偏移**：之前
  - **时长**：`00:30:00`
- **条件**：日历事件进行中
  - **块**：非
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for sending reminder for sunset run if no calendar event is active" %}

{% example %}
automation: |
  alias: "Send reminder for a sunset run if no calendar event is active"
  triggers:
    - trigger: sun.sunset
      options:
        offset:
          minutes: 30
        offset_type: before
  conditions:
    - condition: not
      conditions:
        - condition: calendar.is_event_active
          target:
            entity_id: calendar.my_calendar
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: Let's go for a sunset run!
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
