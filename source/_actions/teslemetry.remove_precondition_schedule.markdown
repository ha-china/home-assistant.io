---
title: "移除预热计划"
action: teslemetry.remove_precondition_schedule
domain: teslemetry
description: "从车辆中移除一个预热计划。"
related_actions:
  - teslemetry.add_precondition_schedule
  - teslemetry.remove_charge_schedule
---

**Teslemetry: 移除预热计划**动作会从您的 Tesla 车辆中删除一个基于位置的预热计划。您可以通过计划 ID 来指定要移除的计划。

预热会为电池加热以提升性能，并加热或冷却座舱，使车辆在您所选日期的设定时间保持舒适。
使用此动作可以清理不再需要的预热计划，例如在您的日常安排发生变化后移除某个计划。

{% include actions/ui_header.md %}

要从自动化或脚本中移除预热计划：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Teslemetry: 移除预热计划**。
6. 选择 **车辆**。
7. 输入要移除的 **计划 ID**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Vehicle:
  description: 要从中移除计划的车辆。
Schedule ID:
  description: 要移除的计划 ID。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `teslemetry.remove_precondition_schedule`。一个基本示例如下：

{% example %}
action: |
  action: teslemetry.remove_precondition_schedule
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    id: 1
{% endexample %}

这会移除 ID 为 `1` 的预热计划。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要从中移除计划的车辆 ID。
  required: true
  type: string
id:
  description: >
    要移除的计划 ID。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
