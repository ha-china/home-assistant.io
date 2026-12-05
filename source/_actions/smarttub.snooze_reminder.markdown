---
title: "暂停提醒"
action: smarttub.snooze_reminder
domain: smarttub
description: "临时抑制按摩浴缸上的维护提醒。"
---

使用此操作可临时抑制按摩浴缸上的维护提醒，持续若干天。

{% include actions/ui_header.md %}

要从自动化或脚本中暂停提醒：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **SmartTub: Snooze a reminder**。
6. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您按摩浴缸的提醒二进制传感器。
7. 输入暂停提醒的 **天数**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Days:
  description: 暂停提醒的天数。必须在 10 到 120 之间。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `smarttub.snooze_reminder`。一个基本示例如下：

{% example %}
action: |
  action: smarttub.snooze_reminder
  target:
    entity_id: binary_sensor.jacuzzi_j_335_refresh_water_reminder
  data:
    days: 10
{% endexample %}

这会将提醒暂停 10 天。

### YAML 中的选项

{% options_yaml %}
days:
  description: >
    暂停提醒的天数。必须在 10 到 120 之间。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="binary_sensor" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：外出期间暂停提醒

当您外出度假时，暂停维护提醒，以免在您不在时持续收到通知。

- **触发器**：状态改变
  - **实体**：度假模式辅助元素
  - **到**：开
- **动作**：SmartTub: Snooze a reminder

{% details "度假期间暂停提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Snooze hot tub reminder during holiday"
  triggers:
    - trigger: state
      entity_id: input_boolean.holiday_mode
      to: "on"
  actions:
    - action: smarttub.snooze_reminder
      target:
        entity_id: binary_sensor.jacuzzi_j_335_refresh_water_reminder
      data:
        days: 30
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
