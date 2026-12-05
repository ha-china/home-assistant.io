---
title: "写入交流充电时段"
action: growatt_server.write_ac_charge_times
domain: growatt_server
description: "将交流充电设置和时段写入受支持的 SPH 逆变器。"
related_actions:
  - growatt_server.read_ac_charge_times
  - growatt_server.write_ac_discharge_times
---

**Growatt Server: 写入交流充电时段** 动作会将交流充电设置以及最多三个充电时段写入受支持的 SPH 逆变器。你只需提供想要更改的字段。任何未提供的字段都会保留其当前值。

{% important %}
此动作会更改逆变器的充电行为。错误的设置可能会影响电池寿命和充电成本。只有在你了解自己的电池和电价方案的情况下才进行更改。
{% endimportant %}

{% include actions/ui_header.md %}

要从自动化或脚本写入交流充电时段：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Growatt Server: 写入交流充电时段**。
6. 选择 **设备**，然后设置你想要更改的值。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Device:
  description: 要写入的 Growatt SPH 逆变器。
  required: true
Charge power:
  description: 充电功率限制，以百分比表示（0 到 100）。
  required: false
Charge stop SOC:
  description: 停止充电时的电量状态（state of charge），以百分比表示（0 到 100）。
  required: false
Mains charging enabled:
  description: 是否启用交流（市电）充电。
  required: false
Period 1 start:
  description: 时段 1 的开始时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
Period 1 end:
  description: 时段 1 的结束时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
Period 1 enabled:
  description: 时段 1 是否启用。
  required: false
Period 2 start:
  description: 时段 2 的开始时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
Period 2 end:
  description: 时段 2 的结束时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
Period 2 enabled:
  description: 时段 2 是否启用。
  required: false
Period 3 start:
  description: 时段 3 的开始时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
Period 3 end:
  description: 时段 3 的结束时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
Period 3 enabled:
  description: 时段 3 是否启用。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `growatt_server.write_ac_charge_times`。一个基本示例如下所示：

{% example %}
action: |
  action: growatt_server.write_ac_charge_times
  data:
    device_id: a1b2c3d4e5f6
    charge_power: 100
    charge_stop_soc: 95
    mains_enabled: true
    period_1_start: "00:00"
    period_1_end: "06:00"
    period_1_enabled: true
{% endexample %}

此示例会在午夜至早上 6 点之间从电网为电池充电，直至电量状态达到 95%。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要写入的 Growatt SPH 逆变器。
  required: true
  type: string
charge_power:
  description: >
    充电功率限制，以百分比表示（0 到 100）。
  required: false
  type: integer
charge_stop_soc:
  description: >
    停止充电时的电量状态，以百分比表示
    （0 到 100）。
  required: false
  type: integer
mains_enabled:
  description: >
    是否启用交流（市电）充电。
  required: false
  type: boolean
  default: false
period_1_start:
  description: >
    时段 1 的开始时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
  type: time
period_1_end:
  description: >
    时段 1 的结束时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
  type: time
period_1_enabled:
  description: >
    时段 1 是否启用。
  required: false
  type: boolean
  default: false
period_2_start:
  description: >
    时段 2 的开始时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
  type: time
period_2_end:
  description: >
    时段 2 的结束时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
  type: time
period_2_enabled:
  description: >
    时段 2 是否启用。
  required: false
  type: boolean
  default: false
period_3_start:
  description: >
    时段 3 的开始时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
  type: time
period_3_end:
  description: >
    时段 3 的结束时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
  type: time
period_3_enabled:
  description: >
    时段 3 是否启用。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
