---
title: "取消空调"
action: renault.ac_cancel
domain: renault
description: "取消 Renault 车辆的空调。"
related_actions:
  - renault.ac_start
  - renault.ac_set_schedules
---

使用此动作取消 Renault 车辆的空调，例如停止对座舱的预调节。

空调控制可能需要有效的订阅，例如 *Pack EV Remote Control*，并且并非所有车辆都支持。

{% include actions/ui_header.md %}

要在自动化或脚本中取消空调：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索动作 **Renault: Cancel A/C** 并选择它。
6. 在 **Vehicle** 字段中选择车辆。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Vehicle:
  description: 要向其发送命令的 Renault 车辆。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `renault.ac_cancel`。一个基本示例如下：

{% example %}
action: |
  action: renault.ac_cancel
  data:
    vehicle: abcde1234567890abcde1234567890ab
{% endexample %}

### YAML 中的选项

{% options_yaml %}
vehicle:
  description: 要向其发送命令的 Renault 车辆的 ID。
  required: true
  type: string
{% endoptions_yaml %}

此动作不支持目标。请通过 **Vehicle** 字段选择车辆。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
