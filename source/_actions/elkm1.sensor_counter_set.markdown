---
title: "传感器计数器设置"
action: elkm1.sensor_counter_set
domain: elkm1
description: "将 Elk-M1 计数器设置为特定值。"
related_actions:
  - elkm1.sensor_counter_refresh
---

**Elk-M1 Control: Sensor counter set** 动作将 Elk-M1 计数器设置为特定值。

当您希望自动化重置或预设计数器时，这非常有用，例如从一个已知值开始计数。

{% include actions/targets.md domain="sensor" %}

{% include actions/ui_header.md %}

要从自动化或脚本中设置计数器值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Elk-M1 Control: Sensor counter set**。
6. 选择 Elk-M1 计数器，然后输入 **Value**。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Value:
  description: 要为计数器设置的值，范围为 0 到 65535。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `elkm1.sensor_counter_set`。一个基本示例如下：

{% example %}
action: |
  action: elkm1.sensor_counter_set
  target:
    entity_id: sensor.elkm1_counter_1
  data:
    value: 0
{% endexample %}

这会将所选计数器设置为 `0`。

### YAML 中的选项

{% options_yaml %}
value:
  description: >
    要为计数器设置的值，范围为 0 到 65535。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
