---
title: "覆盖计划工作区域"
action: husqvarna_automower.override_schedule_work_area
domain: husqvarna_automower
description: "让割草机在指定的工作区域内按给定持续时间割草，覆盖所有计划。"
related_actions:
  - husqvarna_automower.override_schedule
---

**Husqvarna Automower：覆盖计划工作区域**动作可让你的割草机在设定的持续时间内对特定工作区域进行割草，并在该时间段内覆盖其所有已配置的计划。

当你希望让割草机专注于花园的某一部分时，这会很方便，例如在烧烤前只修剪前院草坪。持续时间可介于 1 分钟到 42 天之间。此动作仅在支持工作区域的割草机上可用。

{% include actions/ui_header.md %}

要从自动化或脚本中覆盖某个工作区域的计划：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器。它们在其他内容调用它们时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择你想要控制的对象。在**按目标**下（参见[目标](#targets)），选择你想要控制的割草机。
6. 从为该目标显示的动作中，在 **Husqvarna Automower** 下，选择**覆盖计划工作区域**。
7. 设置**持续时间**和**工作区域 ID**。
8. 选择**保存**。

你可以在割草机的**工作区域**传感器上找到工作区域 ID。

![工作区域传感器](/home-assistant/images/integrations/husqvarna_automower/work_area_sensor.png)

### 界面中的选项

{% options_ui %}
Duration:
  description: 覆盖应持续多长时间。最短 1 分钟，最长 42 天。
  required: true
Work area ID:
  description: 割草机应割草的工作区域。你可以在**工作区域**传感器上找到它。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `husqvarna_automower.override_schedule_work_area`。一个基本示例如下所示：

{% example %}
action: |
  action: husqvarna_automower.override_schedule_work_area
  target:
    entity_id: lawn_mower.garden
  data:
    duration:
      days: 1
      hours: 12
      minutes: 30
    work_area_id: 123456
{% endexample %}

这会让 `lawn_mower.garden` 在工作区域 `123456` 割草一天、12 小时 30 分钟，并在该时间段内忽略其计划。

### YAML 中的选项

{% options_yaml %}
duration:
  description: >
    覆盖应持续多长时间。接受带有 `days`、`hours`、`minutes` 和 `seconds` 键的
    Home Assistant 持续时间对象，或类似 "00:15:00" 的 ISO 8601 持续时间字符串。
    最短 1 分钟，最长 42 天。
  required: true
  type: time
work_area_id:
  description: >
    割草机应割草的工作区域。你可以在**工作区域**传感器上找到它。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="lawn_mower" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
