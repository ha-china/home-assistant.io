---
title: "创建度假模式"
action: ecobee.create_vacation
domain: ecobee
description: "在所选的 ecobee 温控器上创建度假模式。"
related_actions:
  - ecobee.delete_vacation
  - ecobee.resume_program
---

**ecobee: 创建度假模式**动作会在所选的 ecobee 温控器上创建一个度假模式。

度假模式会在设定的时间段内将温控器保持在您选择的制冷和制热温度，当您离家一段时间时非常实用。

{% include actions/ui_header.md %}

要从自动化或脚本中创建度假模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **ecobee: 创建度假模式**。
6. 选择要在其上创建度假模式的**实体（entity）**，输入**度假名称**，并设置**制冷温度**和**制热温度**。可选地，设置开始和结束日期与时间、风扇模式以及风扇每小时最短运行时间。
7. 选择**保存**。

### UI 中的选项

{% options_ui %}
Entity:
  description: 要在其上创建度假模式的 ecobee 温控器。
  required: true
Vacation name:
  description: 要创建的度假模式的名称。它在温控器上必须唯一。
  required: true
Cool temperature:
  description: 度假期间的制冷温度。
  required: true
Heat temperature:
  description: 度假期间的制热温度。
  required: true
Start date:
  description: 度假开始的日期，格式为 YYYY-MM-DD。如果省略，度假模式将立即开始。
  required: false
Start time:
  description: 度假开始的时间，使用温控器的本地时间，格式为 24 小时制 HH:MM:SS。
  required: false
End date:
  description: 度假结束的日期，格式为 YYYY-MM-DD。如果省略，度假模式将持续 14 天。
  required: false
End time:
  description: 度假结束的时间，使用温控器的本地时间，格式为 24 小时制 HH:MM:SS。
  required: false
Fan mode:
  description: 度假期间的风扇模式，可以是 `auto` 或 `on`。
  required: false
Fan minimum on time:
  description: 度假期间风扇每小时运行的最短分钟数，范围为 0 到 60。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `ecobee.create_vacation`。一个基本示例如下：

{% example %}
action: |
  action: ecobee.create_vacation
  data:
    entity_id: climate.living_room
    vacation_name: "Skiing"
    cool_temp: 25
    heat_temp: 19
{% endexample %}

这会在 `climate.living_room` 上创建一个名为 `Skiing` 的度假模式，立即开始并持续 14 天。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要在其上创建度假模式的 ecobee 温控器。
  required: true
  type: string
vacation_name:
  description: 要创建的度假模式的名称。它在温控器上必须唯一。
  required: true
  type: string
cool_temp:
  description: 度假期间的制冷温度。
  required: true
  type: float
heat_temp:
  description: 度假期间的制热温度。
  required: true
  type: float
start_date:
  description: >
    度假开始的日期，格式为 YYYY-MM-DD。如果省略，度假模式将
    立即开始。
  required: false
  type: string
start_time:
  description: >
    度假开始的时间，使用温控器的本地时间，格式为 24 小时制
    HH:MM:SS。
  required: false
  type: time
end_date:
  description: >
    度假结束的日期，格式为 YYYY-MM-DD。如果省略，度假模式
    将持续 14 天。
  required: false
  type: string
end_time:
  description: >
    度假结束的时间，使用温控器的本地时间，格式为 24 小时制
    HH:MM:SS。
  required: false
  type: time
fan_mode:
  description: 度假期间的风扇模式，可以是 `auto` 或 `on`。
  required: false
  type: string
  default: auto
fan_min_on_time:
  description: >
    度假期间风扇每小时运行的最短分钟数，范围为
    0 到 60。
  required: false
  type: integer
  default: 0
{% endoptions_yaml %}

## 了解更多

- 开始和结束日期与时间只有在全部一起指定时才会生效。如果省略它们，度假模式将立即开始并持续 14 天，除非您提前删除它。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
