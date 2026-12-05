---
title: "充电"
action: indevolt.charge
domain: indevolt
description: "开始为 Indevolt 电池充电，直到达到目标荷电状态。"
related_actions:
  - indevolt.discharge
---

使用此动作可以以设定的最大功率为一个或多个 Indevolt 电池开始充电，直到达到目标荷电状态。如有需要，每台设备会切换到实时控制模式。

{% include actions/ui_header.md %}

要从自动化或脚本中开始充电：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Indevolt: Charge**。
6. 在 **Device(s)** 字段中选择 Indevolt 设备，然后设置 **Target SOC** 和 **Max. power**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，您需要通过 **Device(s)** 字段选择 Indevolt 设备，而不是选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Device(s):
  description: 要开始充电的 Indevolt 设备。
  required: true
Target SOC:
  description: 目标荷电状态，以百分比表示。达到该值后充电停止。
  required: true
Max. power:
  description: 最大充电功率，单位为瓦特。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `indevolt.charge`。一个基本示例如下：

{% example %}
action: |
  action: indevolt.charge
  data:
    device_id: a1b2c3d4e5f6
    target_soc: 100
    power: 1000
{% endexample %}

这会以最高 1000 瓦特的功率为电池充电，直到达到 100%。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要开始充电的 Indevolt 设备。
  required: true
  type: [string, list]
target_soc:
  description: >
    目标荷电状态，以 0 到 100 的百分比表示。达到该值后充电停止。
  required: true
  type: integer
power:
  description: 最大充电功率，单位为瓦特，取值范围为 0 到 2400。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每天早晨在家中人醒来之前为电池充电

此自动化在 06:00 开始为电池充电，使其准备好在早晨用储存的电能而非电网电力来满足用电需求。

- **触发器**：时间：06:00
- **动作**：Indevolt: Charge

{% details "YAML example for charging battery every morning" %}

{% example %}
automation: |
  alias: "Charge battery every morning"
  triggers:
    - trigger: time
      at: "06:00:00"
  actions:
    - action: indevolt.charge
      data:
        device_id: your_device_id
        power: 1000
        target_soc: 80
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
