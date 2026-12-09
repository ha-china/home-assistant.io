---
title: "设置值"
action: zwave_js.set_value
domain: zwave_js
description: "更改 Z-Wave 设备上 Z-Wave 识别的任意值。"
related_actions:
  - zwave_js.multicast_set_value
  - zwave_js.invoke_cc_api
---

使用此动作更改设备上 Z-Wave 识别的任意值。它适用于需要更改节点状态、但无法通过常规 Home Assistant 实体完成的场景。

正确使用此动作需要具备 Z-Wave 的专业知识，例如 Z-Wave 设备的值寻址模型以及相关命令类（Command Class）的 Z-Wave 规范。此动作仅执行最少的验证，并将您的输入直接传递给 Z-Wave JS API，因此出现问题通常意味着某处的值不正确。要更改配置参数，请改用[设置设备配置参数](/home-assistant/actions/zwave_js.set_config_parameter/)或[批量设置部分配置参数](/home-assistant/actions/zwave_js.bulk_set_partial_config_parameters/)动作。

您可以将此动作指向一个或多个实体、设备或区域。至少必须提供其中一项。

{% include actions/ui_header.md %}

要在自动化或脚本中设置值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 从动作列表中，搜索并选择 **Z-Wave: Set a value**。
6. 选择要指向的 Z-Wave 实体、设备或区域，然后设置 **Command class**、**Property** 和 **Value**。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Area ID(s):
  description: 要指向的区域。该区域内的所有 Z-Wave 设备和实体都会被指向。
  required: false
Device ID(s):
  description: 要指向的设备。
  required: false
Entity ID(s):
  description: 要指向的实体。
  required: false
Command class:
  description: 该值所属命令类的 ID。
  required: true
Endpoint:
  description: 该值所属的端点。
  required: false
Property:
  description: 该值所属属性的 ID。
  required: true
Property key:
  description: 该值所属属性键的 ID。
  required: false
Value:
  description: 要设置的新值。
  required: true
Options:
  description: 设置值选项的映射。可用选项请参阅 Z-Wave JS 文档。
  required: false
Wait for result:
  description: 开启时，等待节点的响应。未设置时，由集成决定是否等待。对于处于休眠状态的电池设备，等待可能需要较长时间。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `zwave_js.set_value`。一个基本示例如下：

{% example %}
action: |
  action: zwave_js.set_value
  target:
    entity_id: switch.kitchen
  data:
    command_class: 117
    property: local
    value: 2
{% endexample %}

### YAML 中的选项

{% options_yaml %}
area_id:
  description: 要指向的区域 ID 或区域 ID 列表。该区域内的所有 Z-Wave 设备和实体都会被指向。entity_id、device_id 或 area_id 中至少需要提供一个。
  required: false
  type: [string, list]
device_id:
  description: 要指向的设备 ID 或设备 ID 列表。entity_id、device_id 或 area_id 中至少需要提供一个。
  required: false
  type: [string, list]
entity_id:
  description: 要指向的实体 ID 或实体 ID 列表。entity_id、device_id 或 area_id 中至少需要提供一个。
  required: false
  type: [string, list]
command_class:
  description: 该值所属命令类的 ID。
  required: true
  type: integer
property:
  description: 该值所属属性的 ID。
  required: true
  type: [string, integer]
property_key:
  description: 该值所属属性键的 ID。
  required: false
  type: [string, integer]
endpoint:
  description: 该值所属的端点。
  required: false
  type: integer
value:
  description: 要设置的新值。
  required: true
  type: any
options:
  description: 设置值选项的映射。可用选项请参阅 Z-Wave JS 文档。
  required: false
  type: map
wait_for_result:
  description: 为 true 时，等待节点的响应。未设置时，由集成决定是否等待。对于处于休眠状态的电池设备，等待可能需要较长时间。
  required: false
  type: boolean  
  default: false
{% endoptions_yaml %}

## 谨记

- 您必须至少指向一个实体、设备或区域。
- 此动作仅执行最少的验证。如果它不起作用，请对照 Z-Wave JS 文档仔细检查命令类、属性和值。

{% include actions/stuck.md %}

{% include actions/related.md %}
