---
title: "重置节点上的计量表"
action: zwave_js.reset_meter
domain: zwave_js
description: "重置支持计量表命令类（Meter Command Class）的 Z-Wave 节点上的计量表。"
---

使用此动作重置支持计量表命令类（Meter Command Class）的 Z-Wave 设备上的计量表，例如在智能插座或电能监测器上开始一次全新的能耗测量。

您可以将此动作作用于一个或多个实体、设备或区域。

{% include actions/ui_header.md %}

要在自动化或脚本中重置计量表：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在动作列表中，搜索并选择 **Z-Wave: Reset meters on a node**。
6. 选择要作为目标的 Z-Wave 实体、设备或区域。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Area ID(s):
  description: 要作为目标的区域。该区域内的所有 Z-Wave 计量表实体都会被作为目标。
  required: false
Device ID(s):
  description: 要作为目标的设备。
  required: false
Entity ID(s):
  description: 要作为目标的实体。
  required: false
Meter type:
  description: 要重置的计量表类型。并非所有设备都允许您选择计量表类型。
  required: false
Target value:
  description: 计量表要重置到的数值。并非所有设备都支持重置到特定数值。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `zwave_js.reset_meter`。一个基本示例如下：

{% example %}
action: |
  action: zwave_js.reset_meter
  target:
    entity_id: sensor.washing_machine_power
{% endexample %}

### YAML 中的选项

{% options_yaml %}
area_id:
  description: 要作为目标的区域 ID 或区域 ID 列表。该区域内的所有 Z-Wave 计量表实体都会被作为目标。
  required: false
  type: [string, list]
device_id:
  description: 要作为目标的设备 ID 或设备 ID 列表。
  required: false
  type: [string, list]
entity_id:
  description: 要作为目标的实体 ID 或实体 ID 列表。
  required: false
  type: [string, list]
meter_type:
  description: 要重置的计量表类型。并非所有设备都允许您选择计量表类型。
  required: false
  type: integer
value:
  description: 计量表要重置到的数值。并非所有设备都支持重置到特定数值。
  required: false
  type: integer
{% endoptions_yaml %}

## 了解更多

- 设备必须支持计量表命令类（Meter Command Class）。
- 某些计量表仅支持完全重置，会忽略计量表类型或目标数值。

{% include actions/stuck.md %}

{% include actions/related.md %}
