---
title: "传感器计数器刷新"
action: elkm1.sensor_counter_refresh
domain: elkm1
description: "刷新 Elk-M1 计数器的值。"
related_actions:
  - elkm1.sensor_counter_set
---

**Elk-M1 Control: Sensor counter refresh** 动作会从面板获取 Elk-M1 计数器的当前值。

这很有用，因为面板并不总是自行发送计数器值的更新。刷新可以确保 Home Assistant 显示当前的计数器值。

{% include actions/targets.md domain="sensor" %}

{% include actions/ui_header.md %}

要在自动化或脚本中刷新计数器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果你在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Elk-M1 Control: Sensor counter refresh**。
6. 选择要刷新的 Elk-M1 计数器。
7. 选择 **保存**。

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `elkm1.sensor_counter_refresh`。一个基本示例如下：

{% example %}
action: |
  action: elkm1.sensor_counter_refresh
  target:
    entity_id: sensor.elkm1_counter_1
{% endexample %}

这会刷新所选计数器的值。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
