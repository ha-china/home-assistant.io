---
title: "设置设备配置参数"
action: zwave_js.set_config_parameter
domain: zwave_js
description: "更改 Z-Wave 设备上的配置参数。"
related_actions:
  - zwave_js.bulk_set_partial_config_parameters
---

使用此动作更改 Z-Wave 设备上的配置参数，例如设置 LED 行为、移动灵敏度或开关的亮度渐变速率。若要在一次调用中更改共享同一参数编号的多个部分参数，请改用[批量设置部分配置参数](/home-assistant/actions/zwave_js.bulk_set_partial_config_parameters/)动作。

您可以将此动作指向一个或多个实体（entity）、设备（device）或区域（area）。至少必须提供其中一项。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中设置配置参数：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当…时**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 从动作列表中搜索并选择 **Z-Wave: 设置设备配置参数**。
6. 选择要指向的 Z-Wave 实体、设备或区域，然后设置**参数**和**值**。
7. 选择**保存**。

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
Endpoint:
  description: 配置参数的端点。默认为 0。
  required: false
Parameter:
  description: 要更改的配置参数的名称或 ID。名称区分大小写。
  required: true
Bitmask:
  description: 为部分参数指定特定的位掩码，格式为十六进制（0xff）或十进制（255）。提供参数名称时无需此项。不能与值大小或值格式同时使用。
  required: false
Value:
  description: 参数的新值，可以是整数或状态标签。状态标签区分大小写。
  required: true
Value size:
  description: 值的大小，为 1、2 或 4。当参数未在设备的配置文件中定义时，与值格式一起使用。不能与位掩码同时使用。
  required: false
Value format:
  description: 值的格式，0 为有符号整数，1 为无符号整数，2 为枚举，3 为位域。当参数未在设备的配置文件中定义时，与值大小一起使用。不能与位掩码同时使用。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `zwave_js.set_config_parameter`。

以下示例使用[此设备](https://devices.zwave-js.io/?jumpTo=0x000c:0x0203:0x0001:0.0)的参数 31，以不同方式设置 `LED 1 Blink Status (bottom)` 部分参数。这些值可以互换使用：您可以在其中任何一个中使用 `1` 或 `Blink` 作为值。

{% example %}
action: |
  action: zwave_js.set_config_parameter
  target:
    entity_id: switch.fan
  data:
    parameter: 31
    bitmask: 0x01
    value: 1
{% endexample %}

{% example %}
action: |
  action: zwave_js.set_config_parameter
  target:
    entity_id: switch.fan
  data:
    parameter: 31
    bitmask: 1
    value: "Blink"
{% endexample %}

{% example %}
action: |
  action: zwave_js.set_config_parameter
  target:
    entity_id: switch.fan
  data:
    parameter: "LED 1 Blink Status (bottom)"
    value: "Blink"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
area_id:
  description: 要指向的区域 ID 或区域 ID 列表。该区域内的所有 Z-Wave 设备和实体都会被指向。entity_id、device_id 或 area_id 中至少需要一项。
  required: false
  type: [string, list]
device_id:
  description: 要指向的设备 ID 或设备 ID 列表。entity_id、device_id 或 area_id 中至少需要一项。
  required: false
  type: [string, list]
entity_id:
  description: 要指向的实体 ID 或实体 ID 列表。entity_id、device_id 或 area_id 中至少需要一项。
  required: false
  type: [string, list]
endpoint:
  description: 配置参数的端点。
  required: false
  type: integer
  default: 0
parameter:
  description: 要更改的配置参数的名称或 ID。名称区分大小写。
  required: true
  type: [string, integer]
bitmask:
  description: 为部分参数指定特定的位掩码，格式为十六进制（0xff）或十进制（255）。提供参数名称时无需此项。不能与 value_size 或 value_format 同时使用。
  required: false
  type: [string, integer]
value:
  description: 参数的新值，可以是整数或状态标签。状态标签区分大小写。
  required: true
  type: [string, integer]
value_size:
  description: 值的大小，为 1、2 或 4。当参数未在设备的配置文件中定义时，与 value_format 一起使用。不能与位掩码同时使用。
  required: false
  type: integer
value_format:
  description: 值的格式，0 为有符号整数，1 为无符号整数，2 为枚举，3 为位域。当参数未在设备的配置文件中定义时，与 value_size 一起使用。不能与位掩码同时使用。
  required: false
  type: integer
{% endoptions_yaml %}

## 了解更多

- 您必须至少指向一个实体、设备或区域。
- 要查找您的设备可用的参数和值，请在 [Z-Wave JS 设备数据库](https://devices.zwave-js.io/)中查询。

{% include actions/stuck.md %}

{% include actions/related.md %}
