---
title: "写入交流放电时段"
action: growatt_server.write_ac_discharge_times
domain: growatt_server
description: "将交流放电设置和时段写入支持的 SPH 逆变器。"
related_actions:
  - growatt_server.read_ac_discharge_times
  - growatt_server.write_ac_charge_times
---

**Growatt Server：写入交流放电时段** 动作会将交流放电设置以及最多三个放电时段写入支持的 SPH 逆变器。你只需提供想要更改的字段。未填写的字段将保留其当前值。

{% important %}
此动作会更改逆变器的放电行为。错误的设置可能会影响电池寿命和电费。只有在了解你的电池和电价方案时才进行更改。
{% endimportant %}

{% include actions/ui_header.md %}

要从自动化或脚本写入交流放电时段：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。当其他对象调用它们时，它们就会运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Growatt Server：写入交流放电时段**。
6. 选择 **设备**，然后设置你想要更改的值。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
设备:
  description: 要写入的 Growatt SPH 逆变器。
  required: true
放电功率:
  description: 放电功率限制，以百分比表示（0 到 100）。
  required: false
放电停止 SOC:
  description: 停止放电时的荷电状态（state of charge），以百分比表示（0 到 100）。
  required: false
时段 1 开始:
  description: 时段 1 的开始时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
时段 1 结束:
  description: 时段 1 的结束时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
时段 1 已启用:
  description: 时段 1 是否启用。
  required: false
时段 2 开始:
  description: 时段 2 的开始时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
时段 2 结束:
  description: 时段 2 的结束时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
时段 2 已启用:
  description: 时段 2 是否启用。
  required: false
时段 3 开始:
  description: 时段 3 的开始时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
时段 3 结束:
  description: 时段 3 的结束时间，格式为 `HH:MM` 或 `HH:MM:SS`。
  required: false
时段 3 已启用:
  description: 时段 3 是否启用。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `growatt_server.write_ac_discharge_times`。基本示例如下：

{% example %}
action: |
  action: growatt_server.write_ac_discharge_times
  data:
    device_id: a1b2c3d4e5f6
    discharge_power: 100
    discharge_stop_soc: 20
    period_1_start: "16:00"
    period_1_end: "20:00"
    period_1_enabled: true
{% endexample %}

此示例会在下午 4 点到晚上 8 点之间放电，直到荷电状态降至 20%。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要写入的 Growatt SPH 逆变器。
  required: true
  type: string
discharge_power:
  description: >
    放电功率限制，以百分比表示（0 到 100）。
  required: false
  type: integer
discharge_stop_soc:
  description: >
    停止放电时的荷电状态（state of charge），以百分比表示
    （0 到 100）。
  required: false
  type: integer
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
