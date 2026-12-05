---
title: "设置电量"
action: keba.set_energy
domain: keba
description: "设置 Keba 充电站当前充电会话的目标电量。"
related_actions:
  - keba.set_current
---

使用此动作可以设置 Keba 充电站当前充电会话的目标电量，单位为千瓦时。一旦会话达到该电量，充电站就会停止充电。当你希望为汽车补充固定电量而不是将其充满时，这很有用。

{% caution %}
使用此动作会改变充电站的状态。请谨慎使用。
{% endcaution %}

{% include actions/ui_header.md %}

要从自动化或脚本中设置目标电量：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他内容调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Keba Charging Station: Set energy**。
6. 输入 **电量**，单位为千瓦时。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Energy:
  description: 当前充电会话的目标电量，单位为千瓦时。允许的值在 0 kWh 到 100 kWh 之间。值为 0 会禁用能量限制。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，请将此动作引用为 `keba.set_energy`。一个基本示例如下所示：

{% example %}
action: |
  action: keba.set_energy
  data:
    energy: 10
{% endexample %}

### YAML 中的选项

{% options_yaml %}
energy:
  description: >
    当前充电会话的目标电量，单位为千瓦时。
    允许的值在 0 kWh 到 100 kWh 之间。值为 0 会禁用
    能量限制。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：插入时添加固定电量

每当汽车插入时，为其补充设定的电量。

- **触发器**：状态改变，插头传感器变为已插入
- **动作**：Keba Charging Station: Set energy

{% details "添加固定电量的 YAML 示例" %}

{% example %}
automation: |
  alias: "Add fixed energy when plugged in"
  triggers:
    - trigger: state
      entity_id: binary_sensor.keba_charging_station_plug
      to: "on"
  actions:
    - action: keba.set_energy
      data:
        energy: 15
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
