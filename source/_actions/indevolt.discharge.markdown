---
title: "放电"
action: indevolt.discharge
domain: indevolt
description: "开始对 Indevolt 电池放电，直到达到目标荷电状态。"
related_actions:
  - indevolt.charge
---

使用此动作可以让一台或多台 Indevolt 电池以设定的最大功率开始放电，直到达到目标荷电状态。如有需要，每台设备会切换到实时控制模式。

{% include actions/ui_header.md %}

要从自动化或脚本中开始放电：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Indevolt: Discharge**。
6. 在 **设备** 字段中选择 Indevolt 设备，然后设置 **目标 SOC** 和 **最大功率**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，您需要通过 **设备** 字段选择 Indevolt 设备，而不是选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Device(s):
  description: 要开始放电的 Indevolt 设备。
  required: true
Target SOC:
  description: 目标荷电状态，以百分比表示。达到该值时放电停止。
  required: true
Max. power:
  description: 最大放电功率，单位为瓦特。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `indevolt.discharge`。一个基本示例如下：

{% example %}
action: |
  action: indevolt.discharge
  data:
    device_id: a1b2c3d4e5f6
    target_soc: 10
    power: 800
{% endexample %}

这会以最高 800 瓦特的功率对电池放电，直到达到 10%。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要开始放电的 Indevolt 设备。
  required: true
  type: [string, list]
target_soc:
  description: >
    目标荷电状态，以 0 到 100 的百分比表示。达到该值时放电停止。
  required: true
  type: integer
power:
  description: 最大放电功率，单位为瓦特，取值范围为 0 到 2400。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在晚高峰期间放电以避免从电网取电

当晚高峰电价时段开始且电池电量充足时，对电池放电以覆盖家庭用电，从而避免在电价高、碳排放高的高峰时段从电网取电。

- **触发器**：时间：17:00
- **条件**：数值状态
  - **实体**：Indevolt 电池 soc
  - **高于**：`30`
- **动作**：Indevolt: Discharge（以 800 瓦特放电至 20% SOC）

{% details "晚高峰期间电池放电的 YAML 示例" %}

{% example %}
automation: |
  alias: "Discharge battery during evening peak tariff"
  triggers:
    - trigger: time
      at: "17:00:00"
  conditions:
    - condition: numeric_state
      entity_id: sensor.indevolt_battery_soc
      above: 30
  actions:
    - action: indevolt.discharge
      data:
        device_id: your_device_id
        power: 800
        target_soc: 20
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
