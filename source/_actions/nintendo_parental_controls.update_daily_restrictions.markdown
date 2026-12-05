---
title: "更新每日限制"
action: nintendo_parental_controls.update_daily_restrictions
domain: nintendo_parental_controls
description: "更新所选 Nintendo Switch 上一周中特定日期的限制。"
---

**更新每日限制**动作会更新指定设备上一周中特定日期的游戏时间和就寝限制。

## 前提条件

- 您已使用管理员账户登录。只有管理员才能运行此动作。
- 设备的限制模式已设置为**每天不同**。只有在此模式下才能更新每日限制。


{% important %}

调用此动作会覆盖指定日期现有的每日配置：

- 任何省略的限制设置（`max_play_time` 或 `bedtime_start`/`bedtime_end`）在该日期将被禁用。例如，要调整 `max_play_time` 同时保留现有的就寝时间安排，您必须在同一次调用中同时提供 `bedtime_start` 和 `bedtime_end`。
- 要禁用特定日期的所有限制，只需提供 `device_id` 和 `day_of_week`。
{% endimportant %}

此动作不支持目标。在用户界面中，系统不会提示您选择区域、实体或标签。而是通过**设备**选项选择要更新限制的 Nintendo Switch。

{% include actions/ui_header.md %}

要从自动化或脚本中更新每日限制：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Nintendo Switch parental controls: Update daily restrictions**。
6. 选择**设备**，选择**星期几**，并根据需要配置游戏时间或就寝限制。
7. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要更新每日限制的 Nintendo Switch。
Day of the week:
  description: 要更新限制的星期几（`monday`、`tuesday`、`wednesday`、`thursday`、`friday`、`saturday` 或 `sunday`）。
Max playtime:
  description: 此日期允许的最大游戏时间（分钟）（介于 0 和 360 之间）。省略则禁用此日期的游戏时间限制。
Bedtime start:
  description: 就寝限制开始的时间（必须介于 16:00 和 23:00 之间，或 00:00）。必须同时提供就寝开始和就寝结束时间才能启用就寝限制。
Bedtime end:
  description: 允许开始游戏的时间（必须介于 05:00 和 09:00 之间）。必须同时提供就寝开始和就寝结束时间才能启用就寝限制。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `nintendo_parental_controls.update_daily_restrictions`。一个基本示例如下：

{% example %}
action: |
  action: nintendo_parental_controls.update_daily_restrictions
  data:
    device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
    day_of_week: "friday"
    max_play_time: 120
    bedtime_start: "21:00:00"
    bedtime_end: "07:00:00"
{% endexample %}

这会更新所选 Nintendo Switch 上周五的限制。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要更新每日限制的设备的 ID。
  required: true
  type: string
day_of_week:
  description: >
    要更新限制的星期几（`monday`、`tuesday`、`wednesday`、`thursday`、`friday`、`saturday` 或 `sunday`）。
  required: true
  type: string
max_play_time:
  description: >
    此日期允许的最大游戏时间（分钟）（介于 0 和 360 之间）。省略则禁用此日期的游戏时间限制。
  required: false
  type: integer
bedtime_start:
  description: >
    就寝限制开始的时间（必须介于 16:00 和 23:00 之间，或 00:00）。必须同时提供 `bedtime_start` 和 `bedtime_end` 才能启用就寝限制。
  required: false
  type: time
bedtime_end:
  description: >
    允许开始游戏的时间（必须介于 05:00 和 09:00 之间）。必须同时提供 `bedtime_start` 和 `bedtime_end` 才能启用就寝限制。
  required: false
  type: time
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：调整周末的游戏时间和就寝时间

此自动化在周五更新每日限制，以允许周末有更多游戏时间和更晚的就寝时间。

- 触发器：周五早上 06:00
- 动作：更新 Nintendo Switch 上的每日限制
  - 设备：孩子的 Nintendo Switch
  - 星期几：`saturday`
  - 最大游戏时间：`180`
  - 就寝开始：`22:00:00`
  - 就寝结束：`08:00:00`
- 动作：更新 Nintendo Switch 上的每日限制
  - 设备：孩子的 Nintendo Switch
  - 星期几：`sunday`
  - 最大游戏时间：`180`
  - 就寝开始：`22:00:00`
  - 就寝结束：`08:00:00`

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Set weekend playtime on Friday"
  triggers:
    - trigger: time
      at: "06:00:00"
  conditions:
    - condition: time
      weekday:
        - fri
  actions:
    - action: nintendo_parental_controls.update_daily_restrictions
      data:
        device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
        day_of_week: "saturday"
        max_play_time: 180
        bedtime_start: "22:00:00"
        bedtime_end: "08:00:00"
    - action: nintendo_parental_controls.update_daily_restrictions
      data:
        device_id: 1b4a46c6d0f3406c80d275f5b0c6483b
        day_of_week: "sunday"
        max_play_time: 180
        bedtime_start: "22:00:00"
        bedtime_end: "08:00:00"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
