---
title: "设置输入日期时间（input datetime）的值"
action: input_datetime.set_datetime
domain: input_datetime
description: "设置输入日期时间的日期和/或时间。"
related_actions:
  - input_datetime.reload
---

使用此动作可以为一个或多个输入日期时间设置日期、时间，或两者同时设置。输入日期时间是一种辅助元素（helper），你可以在自动化和脚本中使用它来存储日期、时间，或两者的组合。

{% include actions/ui_header.md %}

要从自动化或脚本中设置输入日期时间：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在创建新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你想要设置的输入日期时间。
6. 在该目标显示的动作中，在 **输入日期时间** 下，选择 **设置输入日期时间的值**。
7. 根据辅助元素存储的内容，输入 **日期**、**时间**，或两者都输入。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Date:
  description: 目标日期，格式为 `YYYY-MM-DD`。
Time:
  description: 目标时间，格式为 `HH:MM:SS`。
Date & time:
  description: 目标日期和时间，格式为 `YYYY-MM-DD HH:MM:SS`。
Timestamp:
  description: 目标日期和时间，以 UNIX 时间戳表示。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `input_datetime.set_datetime`。一个基本示例如下：

{% example %}
action: |
  action: input_datetime.set_datetime
  target:
    entity_id: input_datetime.alarm_clock
  data:
    time: "05:30:00"
{% endexample %}

这会将 `input_datetime.alarm_clock` 辅助元素的时间设置为 `05:30:00`。

### YAML 中的选项

你必须至少提供 `date`、`time`、`datetime` 或 `timestamp` 中的一项。

{% options_yaml %}
date:
  description: 目标日期，格式为 `YYYY-MM-DD`。
  required: false
  type: string
time:
  description: 目标时间，格式为 `HH:MM:SS`。
  required: false
  type: string
datetime:
  description: 目标日期和时间，格式为 `YYYY-MM-DD HH:MM:SS`。
  required: false
  type: string
timestamp:
  description: 目标日期和时间，以 UNIX 时间戳表示。
  required: false
  type: float
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 将 `date` 和 `time` 一起使用，或者单独使用 `datetime` 或 `timestamp`，可以在一次调用中同时设置日期和时间。
- 你设置的值必须与辅助元素存储的内容匹配。仅存储日期的辅助元素接受日期，仅存储时间的辅助元素接受时间，而同时存储两者的辅助元素则接受两个字段，或单个 `datetime` 或 `timestamp` 值。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
