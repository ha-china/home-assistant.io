---
title: "重置提醒"
action: smarttub.reset_reminder
domain: smarttub
description: "重置按摩浴缸上的维护提醒。"
---

使用此动作重置按摩浴缸上的维护提醒，并设置下一次提醒的触发时间。

{% include actions/ui_header.md %}

要从自动化或脚本中重置提醒：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **SmartTub: Reset a reminder**。
6. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您按摩浴缸的提醒二进制传感器。
7. 输入距离下一次提醒的 **Days**（天数）。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Days:
  description: 距离下一次提醒触发的天数。必须在 30 到 365 之间。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `smarttub.reset_reminder`。一个基本示例如下：

{% example %}
action: |
  action: smarttub.reset_reminder
  target:
    entity_id: binary_sensor.jacuzzi_j_335_refresh_water_reminder
  data:
    days: 180
{% endexample %}

这会重置提醒，使其在 180 天后再次触发。

### YAML 中的选项

{% options_yaml %}
days:
  description: >
    距离下一次提醒触发的天数。必须在 30
    到 365 之间。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="binary_sensor" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：换水后重置提醒

当您将水标记为已换新（此处通过按下按钮辅助元素实现）时，重置提醒，使其在 180 天后再次触发。

- **触发器**：状态已更改
  - **实体**：按摩浴缸换水辅助元素
- **动作**：SmartTub: Reset a reminder

{% details "YAML example for resetting the reminder after refreshing the water" %}

{% example %}
automation: |
  alias: "Reset hot tub reminder after water change"
  triggers:
    - trigger: state
      entity_id: input_button.hot_tub_water_refreshed
  actions:
    - action: smarttub.reset_reminder
      target:
        entity_id: binary_sensor.jacuzzi_j_335_refresh_water_reminder
      data:
        days: 180
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
