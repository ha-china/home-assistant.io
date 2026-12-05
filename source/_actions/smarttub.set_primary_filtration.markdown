---
title: "更新主过滤设置"
action: smarttub.set_primary_filtration
domain: smarttub
description: "更新按摩浴缸上的主过滤循环设置。"
---

使用此动作更新按摩浴缸上的主过滤循环设置。您可以设置循环运行的时长以及开始时间。

{% include actions/ui_header.md %}

要从自动化或脚本中更新主过滤设置：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **SmartTub: Update primary filtration settings**。
6. 选择您要控制的内容。在 **By target** 下（参见[目标（Targets）](#targets)），选择您按摩浴缸的主过滤循环传感器。
7. 可选：设置 **Duration** 和 **Start hour**。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Duration:
  description: 主过滤循环运行的时长，以小时为单位。必须在 1 到 24 之间。默认为 8。
  required: false
Start hour:
  description: 主过滤循环开始的时间（一天中的小时），从 0（午夜）到 23。默认为 0。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `smarttub.set_primary_filtration`。一个基本示例如下：

{% example %}
action: |
  action: smarttub.set_primary_filtration
  target:
    entity_id: sensor.jacuzzi_j_335_primary_filtration_cycle
  data:
    duration: 4
    start_hour: 2
{% endexample %}

这会将主过滤循环设置为运行四小时，从 02:00 开始。

### YAML 中的选项

{% options_yaml %}
duration:
  description: >
    主过滤循环运行的时长，以小时为单位。必须在 1 到 24 之间。
  required: false
  type: integer
  default: 8
start_hour:
  description: >
    主过滤循环开始的时间（一天中的小时），从 0（午夜）到 23。
  required: false
  type: integer
  default: 0
{% endoptions_yaml %}

{% include actions/targets.md domain="sensor" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 脚本：在非高峰时段安排过滤

运行此脚本可将主过滤循环设置为在夜间运行，此时电费通常更便宜。

{% details "YAML example for scheduling filtration overnight" %}

{% example %}
script: |
  sequence:
    - action: smarttub.set_primary_filtration
      target:
        entity_id: sensor.jacuzzi_j_335_primary_filtration_cycle
      data:
        duration: 6
        start_hour: 1
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
