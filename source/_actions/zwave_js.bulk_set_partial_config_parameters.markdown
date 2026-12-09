---
title: "批量设置部分配置参数"
action: zwave_js.bulk_set_partial_config_parameters
domain: zwave_js
description: "一次性在 Z-Wave 设备上设置多个部分配置参数。"
related_actions:
  - zwave_js.set_config_parameter
---

使用此动作可以在一次调用中设置 Z-Wave 设备上共享同一参数编号的多个部分配置参数。当设备将多个设置打包在一个参数中，而您希望同时更改其中多个设置时，此功能非常有用。

正确使用此动作需要具备 Z-Wave 的高级知识。对于单个参数，请改用[设置设备配置参数](/home-assistant/actions/zwave_js.set_config_parameter/)动作。

您可以将此动作指向一个或多个实体、设备或区域。至少必须提供其中一项。

{% include actions/ui_header.md %}

要从自动化或脚本中批量设置部分配置参数：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 从动作列表中搜索并选择 **Z-Wave: Bulk set partial configuration parameters**。
6. 选择要指向的 Z-Wave 实体、设备或区域，然后设置 **Parameter** 和 **Value**。
7. 选择 **Save**。

### UI 中的选项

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
Endpoint:
  description: 配置参数的端点。默认为 0。
  required: false
Parameter:
  description: 要更改的配置参数的 ID。
  required: true
Value:
  description: 可以是整个参数的原始整数，也可以是一个映射，其中每个键是位掩码（十六进制或整数）或部分参数名称，每个值是要为该部分设置的值。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `zwave_js.bulk_set_partial_config_parameters`。

以下示例使用[此设备](https://devices.zwave-js.io/?jumpTo=0x031e:0x000a:0x0001:0.0)的参数 21。它们将 `0xff` 设置为 `127`，将 `0x7f00` 设置为 `10`，将 `0x8000` 设置为 `1`（或原始值 `4735`）。

{% note %}
使用映射格式时，您未包含的任何部分参数的缓存值将被保留。因此，在第二、第三、第四和第五个示例中，将使用 `0xff0000`、`0x3f000000` 和 `0x40000000` 的缓存值。当您发送原始整数值时，系统假定您已计算出完整值，因此在第一个示例中，这些部分全部被设置为 `0`。
{% endnote %}

{% example %}
action: |
  action: zwave_js.bulk_set_partial_config_parameters
  target:
    entity_id: switch.fan
  data:
    parameter: 21
    value: 4735
{% endexample %}

{% example %}
action: |
  action: zwave_js.bulk_set_partial_config_parameters
  target:
    entity_id: switch.fan
  data:
    parameter: 21
    value:
      0xff: 127
      0x7f00: 10
      0x8000: 1
{% endexample %}

{% example %}
action: |
  action: zwave_js.bulk_set_partial_config_parameters
  target:
    entity_id: switch.fan
  data:
    parameter: 21
    value:
      255: 127
      32512: 10
      32768: 1
{% endexample %}

{% example %}
action: |
  action: zwave_js.bulk_set_partial_config_parameters
  target:
    entity_id: switch.fan
  data:
    parameter: 21
    value:
      255: 127
      32512: 10
      32768: "Fine"
{% endexample %}

{% example %}
action: |
  action: zwave_js.bulk_set_partial_config_parameters
  target:
    entity_id: switch.fan
  data:
    parameter: 21
    value:
      "Quick Strip Effect: Hue Color Wheel / Color Temp": 127
      "Quick Strip Effect Intensity": 10
      "Quick Strip Effect Intensity Scale": "Fine"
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
endpoint:
  description: 配置参数的端点。
  required: false
  type: integer
  default: 0
parameter:
  description: 要更改的配置参数的 ID。
  required: true
  type: integer
value:
  description: 可以是整个参数的原始整数，也可以是一个映射，其中每个键是位掩码（十六进制或整数）或部分参数名称，每个值是要为该部分设置的值。缺失的部分将保留其缓存值。
  required: true
  type: [integer, map]
{% endoptions_yaml %}

## 了解更多

- 您必须至少指向一个实体、设备或区域。
- 要查找您的设备可用的参数和位掩码，请在 [Z-Wave JS 设备数据库](https://devices.zwave-js.io/)中查找。

{% include actions/stuck.md %}

{% include actions/related.md %}
