---
title: "移除充电计划"
action: teslemetry.remove_charge_schedule
domain: teslemetry
description: "从车辆中移除充电计划。"
related_actions:
  - teslemetry.add_charge_schedule
  - teslemetry.remove_precondition_schedule
---

**Teslemetry: Remove charge schedule**（移除充电计划）动作会从您的 Tesla 车辆中删除一个基于位置的充电计划。您可以通过计划 ID 来指定要移除的计划。

您可以用它来清理不再需要的计划，例如回家后移除临时的假期充电计划。

{% include actions/ui_header.md %}

要在自动化或脚本中移除充电计划：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Teslemetry: Remove charge schedule**。
6. 选择 **Vehicle**。
7. 输入要移除的 **Schedule ID**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Vehicle:
  description: 要从中移除计划的车辆。
Schedule ID:
  description: 要移除的计划 ID。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `teslemetry.remove_charge_schedule`。一个基本示例如下：

{% example %}
action: |
  action: teslemetry.remove_charge_schedule
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    id: 1
{% endexample %}

这将移除 ID 为 `1` 的充电计划。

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
