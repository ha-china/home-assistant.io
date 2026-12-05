---
title: "启动空调"
action: renault.ac_start
domain: renault
description: "启动 Renault 车辆的空调。"
related_actions:
  - renault.ac_cancel
  - renault.ac_set_schedules
---

使用此动作启动 Renault 车辆的空调，例如在出发前预热或预冷车厢。您可以立即启动，也可以安排在稍后的时间启动。

空调控制可能需要有效的订阅，例如 *Pack EV Remote Control*，且并非所有车辆都支持。

{% include actions/ui_header.md %}

要从自动化或脚本中启动空调：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索动作 **Renault: Start A/C** 并选择它。
6. 在 **Vehicle** 字段中选择车辆，并输入 **Temperature**。可选地，设置 **When** 来安排启动时间。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Vehicle:
  description: 要向其发送命令的 Renault 车辆。
Temperature:
  description: 目标空调温度，单位为摄氏度。介于 15 到 25 之间。
When:
  description: 空调启动的时间。默认为现在。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `renault.ac_start`。一个基本示例如下：

{% example %}
action: |
  action: renault.ac_start
  data:
    vehicle: abcde1234567890abcde1234567890ab
    temperature: 21
{% endexample %}

### YAML 中的选项

{% options_yaml %}
vehicle:
  description: 要向其发送命令的 Renault 车辆的 ID。
  required: true
  type: string
temperature:
  description: 目标空调温度，单位为摄氏度。介于 15 到 25 之间。
  required: true
  type: float
when:
  description: 空调启动的时间。默认为现在。
  required: false
  type: datetime
{% endoptions_yaml %}

此动作不支持目标。请通过 **Vehicle** 字段选择车辆。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
