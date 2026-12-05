---
title: "重置"
action: utility_meter.reset
domain: utility_meter
description: "将公用事业仪表的所有计数器重置为零。"
related_actions:
  - utility_meter.calibrate
---

使用此操作可以重置公用事业仪表（utility meter）。跟踪该仪表各费率的所有传感器都会被重置为零，并且之前的数值会被保存下来，以便您仍然可以与之进行比较。当您想按需开始一个新的计费周期时，这非常方便，例如在新合同开始时。

{% note %}
此操作针对的是仪表的费率选择实体（select entity），只有当您为该仪表配置了费率时，该实体才会存在。
{% endnote %}

{% include actions/ui_header.md %}

要从自动化或脚本中重置公用事业仪表：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要重置的公用事业仪表。
6. 在该目标显示的动作中，在 **Utility Meter** 下，选择 **Reset**。
7. 选择 **Save**。

### 界面中的选项

此操作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `utility_meter.reset`。一个基本示例如下：

{% example %}
action: |
  action: utility_meter.reset
  target:
    entity_id: select.energy
{% endexample %}

{% include actions/targets.md domain="select" %}

## 相关信息

- 重置时，之前的仪表数值会存储在一个属性（attribute）中，因此您仍然可以将上一个周期与新周期进行比较。

{% include actions/stuck.md %}

{% include actions/related.md %}
