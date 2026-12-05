---
title: "设置预约充电"
action: teslemetry.set_scheduled_charging
domain: teslemetry
description: "设置车辆应开始充电的时间。"
related_actions:
  - teslemetry.set_scheduled_departure
  - teslemetry.add_charge_schedule
  - teslemetry.navigation_gps_request
---

**Teslemetry: Set scheduled charging**（Teslemetry：设置预约充电）动作会让你的 Tesla 车辆在一天中的特定时间开始充电。这与你在车辆屏幕上可以设置的预约充电功能相同，由 Home Assistant 进行控制。

可以用它来配合更便宜的电价安排充电，例如在夜间低谷电价开始时启动充电。

{% include actions/ui_header.md %}

要在自动化或脚本中设置预约充电：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在创建新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Teslemetry: Set scheduled charging**。
6. 选择要预约的 **车辆**。
7. 打开 **启用** 以预约充电，或关闭以清除预约。
8. 设置充电应开始的 **时间**。
9. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Vehicle:
  description: 要预约的车辆。
Enable:
  description: 打开或关闭预约充电。
Time:
  description: 充电应开始的时间。启用预约充电时必填。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `teslemetry.set_scheduled_charging`。一个基本示例如下：

{% example %}
action: |
  action: teslemetry.set_scheduled_charging
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    enable: true
    time: "06:00"
{% endexample %}

这会让车辆在早上 6:00 开始充电。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要预约的车辆的 ID。
  required: true
  type: string
enable:
  description: >
    打开或关闭预约充电。
  required: true
  type: boolean
time:
  description: >
    充电应开始的时间，格式为 `HH:MM`。启用预约充电时必填。
  required: false
  type: string
{% endoptions_yaml %}

## 了解更多

- 启用预约充电时，必须提供时间。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
