---
title: "设置预约出发"
action: teslemetry.set_scheduled_departure
domain: teslemetry
description: "设置出发时间，以便车辆安排充电和预热。"
related_actions:
  - teslemetry.set_scheduled_charging
  - teslemetry.add_precondition_schedule
  - teslemetry.navigation_gps_request
---

**Teslemetry: Set scheduled departure**（设置预约出发）动作会告诉您的 Tesla 车辆您计划何时出发。车辆会利用这个时间完成充电，并预热或冷却座舱，以便在您出发时准备就绪。您还可以让车辆将充电安排到低谷时段。

您可以用它让车辆在早晨通勤时座舱舒适、电量充足，同时在夜间更便宜的低谷时段充电。

{% include actions/ui_header.md %}

要在自动化或脚本中设置预约出发：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Teslemetry: Set scheduled departure**。
6. 选择要安排的 **Vehicle**。
7. 打开 **Enable** 以安排出发时间，或关闭以清除安排。
8. _可选_：打开 **Preconditioning enabled** 并设置 **Departure time**，以便座舱及时准备就绪。
9. _可选_：打开 **Off-peak charging enabled** 并设置 **End off-peak time**，将充电转移到更便宜的低谷时段。
10. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Vehicle:
  description: 要安排的车辆。
Enable:
  description: 打开或关闭预约出发。
  required: false
Preconditioning enabled:
  description: 预热或冷却座舱，以便在出发时间前准备就绪。
  required: false
Preconditioning weekdays only:
  description: 仅在工作日应用预热。
  required: false
Departure time:
  description: 您计划出发的时间。启用预热时必填。
  required: false
Off-peak charging enabled:
  description: 允许充电持续到低谷时段。
  required: false
Off-peak charging weekdays only:
  description: 仅在工作日应用低谷时段充电。
  required: false
End off-peak time:
  description: 充电应完成的时间。启用低谷时段充电时必填。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `teslemetry.set_scheduled_departure`。一个基本示例如下：

{% example %}
action: |
  action: teslemetry.set_scheduled_departure
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    enable: true
    preconditioning_enabled: true
    departure_time: "07:00"
{% endexample %}

这会安排 7:00 出发，并预热座舱以便及时准备就绪。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要安排的车辆的 ID。
  required: true
  type: string
enable:
  description: >
    打开或关闭预约出发。
  required: false
  type: boolean
  default: true
preconditioning_enabled:
  description: >
    预热或冷却座舱，以便在出发时间前准备就绪。
  required: false
  type: boolean
  default: false
preconditioning_weekdays_only:
  description: >
    仅在工作日应用预热。
  required: false
  type: boolean
  default: false
departure_time:
  description: >
    您计划出发的时间，格式为 `HH:MM`。启用预热时必填。
  required: false
  type: string
off_peak_charging_enabled:
  description: >
    允许充电持续到低谷时段。
  required: false
  type: boolean
  default: false
off_peak_charging_weekdays_only:
  description: >
    仅在工作日应用低谷时段充电。
  required: false
  type: boolean
  default: false
end_off_peak_time:
  description: >
    充电应完成的时间，格式为 `HH:MM`。启用低谷时段充电时必填。
  required: false
  type: string
{% endoptions_yaml %}

## 了解更多

- 启用预热时，必须提供出发时间。
- 启用低谷时段充电时，必须提供低谷结束时间。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
