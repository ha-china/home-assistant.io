---
title: "覆盖计划"
action: husqvarna_automower.override_schedule
domain: husqvarna_automower
description: "让割草机在指定时长内进行割草或停靠，覆盖所有计划。"
related_actions:
  - husqvarna_automower.override_schedule_work_area
---

**Husqvarna Automower: 覆盖计划**动作可让您的割草机在设定的时长内进行割草或停靠，在此期间覆盖其所有已配置的计划。

当您想进行一次性更改而不影响常规计划时，这个功能非常实用，例如在客人到来之前让割草机多工作一小时，或者在孩子们在花园玩耍时让它停靠。时长可以在 1 分钟到 42 天之间。

{% include actions/ui_header.md %}

要从自动化或脚本中覆盖计划：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要控制的割草机。
6. 在该目标显示的动作中，在 **Husqvarna Automower** 下，选择 **覆盖计划**。
7. 设置 **时长** 和 **覆盖模式**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Duration:
  description: 覆盖应持续多长时间。最短 1 分钟，最长 42 天。
  required: true
Override mode:
  description: 在覆盖期间割草机应进行割草还是停靠。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `husqvarna_automower.override_schedule`。一个基本示例如下：

{% example %}
action: |
  action: husqvarna_automower.override_schedule
  target:
    entity_id: lawn_mower.garden
  data:
    duration:
      days: 1
      hours: 12
      minutes: 30
    override_mode: mow
{% endexample %}

这会让 `lawn_mower.garden` 出去割草 1 天 12 小时 30 分钟，在此期间忽略其计划。

### YAML 中的选项

{% options_yaml %}
duration:
  description: >
    覆盖应持续多长时间。接受带有 `days`、`hours`、`minutes` 和 `seconds`
    键的 Home Assistant 时长对象，或像 "00:15:00" 这样的 ISO 8601 时长
    字符串。最短 1 分钟，最长 42 天。
  required: true
  type: time
override_mode:
  description: >
    在覆盖期间割草机应进行割草还是停靠。取值为 mow 或
    park。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="lawn_mower" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
