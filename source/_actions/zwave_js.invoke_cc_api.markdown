---
title: "在节点上调用命令类（Command Class）API"
action: zwave_js.invoke_cc_api
domain: zwave_js
description: "直接在 Z-Wave 节点上调用命令类 API。"
related_actions:
  - zwave_js.set_value
---

使用此动作可以直接在 Z-Wave 节点上调用命令类 API。在大多数情况下，[设置值](/home-assistant/actions/zwave_js.set_value/)动作就能满足需求，但某些命令类包含无法通过该方式访问的 API 方法。

正确使用此动作需要具备 Z-Wave 方面的专业知识，例如 Z-Wave 命令类编号和 Z-Wave JS CC API 方法名称。请参阅 [Z-Wave JS 命令类文档](https://zwave-js.github.io/node-zwave-js/#/api/CCs/index)了解可用的 API 及其参数。

您可以将此动作指向一个或多个实体、设备或区域。至少需要提供其中一项。

{% include actions/ui_header.md %}

要从自动化或脚本中调用命令类 API：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当...时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在动作列表中，搜索并选择 **Z-Wave: 在节点上调用命令类 API**。
6. 选择要作为目标的 Z-Wave 实体、设备或区域，然后设置 **命令类**、**方法名称** 和 **参数**。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Area ID(s):
  description: 要作为目标的区域。该区域内的所有 Z-Wave 设备和实体都会成为目标。
  required: false
Device ID(s):
  description: 要作为目标的设备。
  required: false
Entity ID(s):
  description: 要作为目标的实体。
  required: false
Command class:
  description: 您要向其发出命令的命令类的 ID。
  required: true
Endpoint:
  description: 调用 API 的端点。设置后，将用于所有目标节点。未设置时，设备和区域使用根端点（0），每个实体使用主值端点。
  required: false
Method name:
  description: 要调用的 API 方法的名称。
  required: true
Parameters:
  description: 传递给 API 方法的参数列表。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `zwave_js.invoke_cc_api`。一个基本示例如下：

{% example %}
action: |
  action: zwave_js.invoke_cc_api
  target:
    entity_id: climate.thermostat
  data:
    command_class: 132
    method_name: setInterval
    parameters: [1, 1]
{% endexample %}

### YAML 中的选项

{% options_yaml %}
area_id:
  description: 要作为目标的区域 ID 或区域 ID 列表。该区域内的所有 Z-Wave 设备和实体都会成为目标。entity_id、device_id 或 area_id 中至少需要提供一个。
  required: false
  type: [string, list]
device_id:
  description: 要作为目标的设备 ID 或设备 ID 列表。entity_id、device_id 或 area_id 中至少需要提供一个。
  required: false
  type: [string, list]
entity_id:
  description: 要作为目标的实体 ID 或实体 ID 列表。entity_id、device_id 或 area_id 中至少需要提供一个。
  required: false
  type: [string, list]
command_class:
  description: 您要向其发出命令的命令类的 ID。
  required: true
  type: integer
endpoint:
  description: 调用 API 的端点。设置后，将用于所有目标节点。未设置时，设备和区域使用根端点（0），每个实体使用主值端点。
  required: false
  type: integer
method_name:
  description: 要调用的 API 方法的名称。
  required: true
  type: string
parameters:
  description: 传递给 API 方法的参数列表。
  required: true
  type: list
{% endoptions_yaml %}

## 温馨提示

- 您必须至少指定一个实体、设备或区域作为目标。
- 请参阅 [Z-Wave JS 命令类文档](https://zwave-js.github.io/node-zwave-js/#/api/CCs/index)了解可用的方法和参数。

{% include actions/stuck.md %}

{% include actions/related.md %}
