---
title: "开始充电"
action: renault.charge_start
domain: renault
description: "开始为 Renault 车辆充电。"
related_actions:
  - renault.charge_set_schedules
---

使用此动作（action）开始为 Renault 车辆充电，例如立即开始充电或在预定时间开始充电。

充电控制可能需要有效的订阅，例如 *Pack EV Remote Control*，并非所有车辆都支持。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中开始充电：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索动作 **Renault: 开始充电** 并选择它。
6. 在 **车辆** 字段中选择车辆。可选地，设置 **时间** 来安排开始时间。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Vehicle:
  description: 要向其发送命令的 Renault 车辆。
When:
  description: 开始充电的时间。默认为现在。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `renault.charge_start`。一个基本示例如下：

{% example %}
action: |
  action: renault.charge_start
  data:
    vehicle: abcde1234567890abcde1234567890ab
{% endexample %}

### YAML 中的选项

{% options_yaml %}
vehicle:
  description: 要向其发送命令的 Renault 车辆的 ID。
  required: true
  type: string
when:
  description: 开始充电的时间。默认为现在。
  required: false
  type: datetime
{% endoptions_yaml %}

此动作不支持目标（target）。请通过 **车辆** 字段选择车辆。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
