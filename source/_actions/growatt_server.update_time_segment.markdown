---
title: "更新时间段"
action: growatt_server.update_time_segment
domain: growatt_server
description: "为受支持的 MIN 逆变器配置电池时间段。"
related_actions:
  - growatt_server.read_time_segments
---

**Growatt Server: 更新时间段**动作可配置受支持 MIN 逆变器上九个时间段中的一个。每个时间段由电池运行模式、时间范围和启用状态组成，因此您可以自动化设置电池何时充电、放电或优先为家庭负载供电。

{% important %}
此动作会更改逆变器的时间段（time-of-use）调度计划。不正确的设置可能会影响电池的充放电方式以及您的能源费用。在进行更改之前，请确保您了解自己的电价方案。
{% endimportant %}

{% include actions/ui_header.md %}

要从自动化或脚本中更新时间段：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Growatt Server: 更新时间段**。
6. 选择**设备**，然后设置您想要的时间段值。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要更新的 Growatt MIN 逆变器。
  required: true
Segment ID:
  description: 要配置的时间段（1 到 9）。
  required: true
Battery mode:
  description: "此时间段的能量优先模式。可选 `load_first`（优先使用太阳能或电池为家庭供电）、`battery_first`（优先使用太阳能或电网为电池充电）或 `grid_first`（优先向电网送电，必要时放电电池）。"
  required: true
Start time:
  description: 时间段的开始时间，格式为 `HH:MM`。
  required: true
End time:
  description: 时间段的结束时间，格式为 `HH:MM`。
  required: true
Enabled:
  description: 此时间段是否启用。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `growatt_server.update_time_segment`。一个基本示例如下：

{% example %}
action: |
  action: growatt_server.update_time_segment
  data:
    device_id: a1b2c3d4e5f6
    segment_id: 1
    batt_mode: battery_first
    start_time: "00:00"
    end_time: "06:00"
    enabled: true
{% endexample %}

这将使用第一个时间段在午夜到早上 6 点之间为电池充电。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要更新的 Growatt MIN 逆变器。
  required: true
  type: string
segment_id:
  description: >
    要配置的时间段（1 到 9）。
  required: true
  type: integer
batt_mode:
  description: >
    此时间段的能量优先模式。可选 `load_first`
    （优先使用太阳能或电池为家庭供电）、`battery_first`
    （优先使用太阳能或电网为电池充电）或 `grid_first`
    （优先向电网送电，必要时放电电池）。
  required: true
  type: string
start_time:
  description: >
    时间段的开始时间，格式为 `HH:MM`。
  required: true
  type: time
end_time:
  description: >
    时间段的结束时间，格式为 `HH:MM`。
  required: true
  type: time
enabled:
  description: >
    此时间段是否启用。
  required: true
  type: boolean
{% endoptions_yaml %}

## 了解更多

电池模式控制放电发生的时间和原因。实际放电功率由**放电功率**数字实体（0 到 100%）控制。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
