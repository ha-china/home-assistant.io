---
title: "通过多播在多个设备上设置值"
action: zwave_js.multicast_set_value
domain: zwave_js
description: "使用多播同时更改多个 Z-Wave 设备上的值。"
related_actions:
  - zwave_js.set_value
---

使用此动作通过多播同时更改多个 Z-Wave 设备上的相同值，所有目标设备会同时收到消息。这对于让一组设备保持同步非常方便，例如在完全相同的时刻为多个调光器设置相同的亮度级别。

正确使用此动作需要具备特定的 Z-Wave 知识，例如 Z-Wave 设备的值寻址模型以及 Z-Wave 多播机制。此动作仅执行最少的验证，并将您的输入直接传递给 Z-Wave JS API。对于单个设备，请改用[设置值](/home-assistant/actions/zwave_js.set_value/)动作。

{% include actions/ui_header.md %}

要在自动化或脚本中通过多播设置值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 从动作列表中搜索并选择 **Z-Wave: Set a value on multiple devices via multicast**。
6. 选择要作为目标的 Z-Wave 实体、设备或区域，然后设置 **Command class**、**Property** 和 **Value**。
7. 选择 **Save**。

### 界面中的选项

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
Broadcast:
  description: 开启时，命令将广播到网络上的所有节点。默认为关闭。
  required: false
Command class:
  description: 该值的命令类（command class）ID。
  required: true
Endpoint:
  description: 该值的端点。
  required: false
Property:
  description: 该值的属性（property）ID。
  required: true
Property key:
  description: 该值的属性键（property key）ID。
  required: false
Value:
  description: 要设置的新值。
  required: true
Options:
  description: 设置值选项的映射。可用选项请参阅 Z-Wave JS 文档。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `zwave_js.multicast_set_value`。一个基本示例如下：

{% example %}
action: |
  action: zwave_js.multicast_set_value
  target:
    entity_id:
      - light.living_room
      - light.kitchen
  data:
    command_class: 38
    property: targetValue
    value: 50
{% endexample %}

### YAML 中的选项

{% options_yaml %}
area_id:
  description: 要作为目标的区域 ID 或区域 ID 列表。该区域内的所有 Z-Wave 设备和实体都会成为目标。
  required: false
  type: [string, list]
device_id:
  description: 要作为目标的设备 ID 或设备 ID 列表。非广播时必须至少解析出两个实体或设备。
  required: false
  type: [string, list]
entity_id:
  description: 要作为目标的实体 ID 或实体 ID 列表。非广播时必须至少解析出两个实体或设备。
  required: false
  type: [string, list]
broadcast:
  description: 是否将命令广播到网络上的所有节点。当您只有一个 Z-Wave 网络时，此项为 true 时无需提供设备或实体。有多个网络时，请至少提供一个设备或实体，以便动作知道要针对哪个网络。
  required: false
  type: boolean
  default: false
command_class:
  description: 该值的命令类（command class）ID。
  required: true
  type: integer
property:
  description: 该值的属性（property）ID。
  required: true
  type: [string, integer]
property_key:
  description: 该值的属性键（property key）ID。
  required: false
  type: [string, integer]
endpoint:
  description: 该值的端点。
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
{% endoptions_yaml %}

## 了解更多

- 非广播时，请至少以同一 Z-Wave 网络上的两个实体或设备为目标。
- 多播仅适用于同一 Z-Wave 网络上的设备。

{% include actions/stuck.md %}

{% include actions/related.md %}
