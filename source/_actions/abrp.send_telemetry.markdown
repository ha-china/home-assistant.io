---
title: "发送遥测数据"
action: abrp.send_telemetry
domain: abrp
description: "向 A Better Routeplanner 发送车辆的遥测数据点。"
---

**A Better Routeplanner: 发送遥测数据**动作会向 A Better Routeplanner（ABRP）发送车辆的一个遥测数据点，例如电池电量、位置或电池温度。ABRP 使用这些数值进行路线规划，并在其应用中显示。

使用此动作可以向 ABRP 提供它自己无法获取的数据，例如在车辆自身集成（integration）的电量发生变化时转发该数值，使路线规划始终从正确的电量值开始。

{% include actions/ui_header.md %}

要从自动化或脚本中发送遥测数据：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **A Better Routeplanner: 发送遥测数据**。
6. 选择要为其发送遥测数据的**车辆**。
7. 设置一个或多个数值，例如**电池电量**。
8. _可选_：设置数值的测量**时间**。默认为当前时间。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
Vehicle:
  description: 要为其发送遥测数据的 A Better Routeplanner 车辆。
Time:
  description: 数值的测量时间。默认为当前时间。
  required: false
Location:
  description: 车辆的位置。
  required: false
State of charge:
  description: 电池电量，单位为 %。
  required: false
Power:
  description: 电池功率，单位为 kW。充电时为负值，行驶时为正值。
  required: false
Odometer:
  description: 里程表读数，单位为 km。
  required: false
Estimated range:
  description: 车辆估算的剩余续航里程，单位为 km。
  required: false
Battery temperature:
  description: 电池温度，单位为 °C。
  required: false
Charging state:
  description: 车辆是否已插枪或正在充电。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `abrp.send_telemetry`。一个基本示例如下：

{% example %}
action: |
  action: abrp.send_telemetry
  data:
    vehicle: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    soc: 72
    charging_state: charging_ac
    location:
      latitude: 59.3293
      longitude: 18.0686
{% endexample %}

这会告诉 ABRP 该车辆电量为 72%，正在交流充电，并位于给定位置。

### YAML 中的选项

{% options_yaml %}
vehicle:
  description: >
    要为其发送遥测数据的设备 ID。
  required: true
  type: string
time:
  description: >
    数值的测量时间。默认为当前时间。
  required: false
  type: datetime
location:
  description: >
    车辆的位置，以包含 `latitude` 和 `longitude`（单位为度）的映射表示。
  required: false
  type: map
soc:
  description: >
    电池电量，单位为 %。
  required: false
  type: float
power:
  description: >
    电池功率，单位为 kW。充电时为负值，行驶时为正值。
  required: false
  type: float
odometer:
  description: >
    里程表读数，单位为 km。
  required: false
  type: float
estimated_range:
  description: >
    车辆估算的剩余续航里程，单位为 km。
  required: false
  type: float
battery_temperature:
  description: >
    电池温度，单位为 °C。
  required: false
  type: float
charging_state:
  description: >
    车辆是否已插枪或正在充电。取值为 `charging_ac`、`charging_dc`、`charging_unknown`、`not_charging` 或 `plugged_in` 之一。
  required: false
  type: string
{% endoptions_yaml %}

此动作不支持目标。请通过**车辆**字段选择车辆。

## 了解更多

- 除车辆外，至少设置一个数值或位置。仅设置时间是不够的。
- 数值使用上面列出的单位，无论 Home Assistant 使用何种单位系统。要转换其他单位，请使用模板。例如，要从以 W 为单位的传感器发送功率，请使用 {% raw %}`{{ states('sensor.my_ev_power') | float / 1000 }}`{% endraw %}。
- 您 ABRP 车库中的任何车辆都可以使用，包括与您共享的车辆。已不在您车库中的车辆会被拒绝。
- 只有您发送的数值会更新，ABRP 会保留其他数值。
- 如果您车辆自身的集成会报告数值的测量时间，请将**时间**设置为该时间。否则，数值将以动作运行的时间作为时间戳，这可能晚于实际测量时间。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
