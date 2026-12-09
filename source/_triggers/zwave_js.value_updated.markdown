---
title: "Z-Wave JS 值更新"
trigger: zwave_js.value_updated
domain: zwave_js
description: "当 Z-Wave 值更新时触发，包括未作为 Home Assistant 实体暴露的值。"
related_triggers:
  - zwave_js.event
  - state
---

当节点上的 Z-Wave 值发生变化时，**Z-Wave JS 值更新**触发器就会触发。使用它来响应 Home Assistant 未作为常规实体状态暴露的值变化，或直接监视特定的命令类（Command Class）值。

此触发器在以下情况下非常有用：

- 您想对未由 Home Assistant 实体表示的 Z-Wave 值执行操作。
- 设备发送值更新但未改变实体状态，例如，当设备不遵循 Z-Wave 规范时。
- 您需要按特定的命令类、属性、属性键或端点进行筛选。

{% include triggers/ui_header.md %}

要在自动化中使用 **Z-Wave JS 值更新**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当…时** 部分，选择 **添加触发器**。
4. 搜索 **Z-Wave JS 值更新** 并选择它。
5. 在 **设备**、**实体** 或两者下选择要监视的节点。
6. 在 **命令类** 下，选择该值的命令类，并在 **属性** 下输入其属性。
7. 可选地设置 **属性键** 和 **端点**，以进一步缩小所指的值范围。
8. 可选地设置 **从** 和 **到**，以便仅在特定的先前值或新值时触发。
9. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Devices:
  description: 要监视其值的 Z-Wave 设备。
Entities:
  description: 应监视其设备的实体。
Command class:
  description: 要监视的 Z-Wave 值的命令类。
Property:
  description: 要监视的 Z-Wave 值的属性。
Property key:
  description: Z-Wave 值的属性键（如果该值具有属性键）。
Endpoint:
  description: Z-Wave 值的端点。
From:
  description: 一个先前值，或先前值的列表。当先前值与其中任意一个匹配时，触发器触发。
To:
  description: 一个新值，或新值的列表。当新值与其中任意一个匹配时，触发器触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `zwave_js.value_updated`。一个基本示例如下：

{% example %}
trigger: |
  trigger: zwave_js.value_updated
  entity_id: lock.front_lock
  command_class: 98
  property: "latchStatus"
  to: "opened"
{% endexample %}

当前锁的 Door Lock 命令类的 `latchStatus` 值变为 `opened` 时，此触发器就会触发。

### YAML 中的选项

`device_id` 或 `entity_id` 中至少需要一个。需要 `command_class` 和 `property` 字段来标识要监视的 Z-Wave 值。

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，使用 `zwave_js.value_updated`。
  required: true
  type: string
device_id:
  description: 要监视的 Z-Wave 设备的一个或多个设备 ID。必须设置 `device_id` 或 `entity_id` 中的至少一个。
  required: false
  type: [string, list]
entity_id:
  description: 应监视其设备的一个或多个实体 ID。必须设置 `device_id` 或 `entity_id` 中的至少一个。
  required: false
  type: [string, list]
command_class:
  description: 要监视的 Z-Wave 值的命令类的数字 ID。
  required: true
  type: integer
property:
  description: 要监视的 Z-Wave 值的属性。
  required: true
  type: [string, integer]
property_key:
  description: 要监视的 Z-Wave 值的属性键。
  required: false
  type: [string, integer]
endpoint:
  description: 要监视的 Z-Wave 值的端点。
  required: false
  type: integer
from:
  description: 用于匹配的一个先前值或先前值列表。当先前值与列表中的任意值匹配时，触发器触发。
  required: false
  type: [string, integer, list]
to:
  description: 用于匹配的一个新值或新值列表。当新值与列表中的任意值匹配时，触发器触发。
  required: false
  type: [string, integer, list]
{% endoptions_yaml %}

## 了解更多

- 属性名称、属性键和命令类 ID 来自 Z-Wave JS。有关可用值，请参阅 [Z-Wave JS 文档](https://zwave-js.github.io/node-zwave-js/#/api/valueid)。
- 当 `from` 或 `to` 是列表时，如果值与列表中的任意项匹配，触发器就会触发。
- **设备** 或 **实体** 中至少需要一个，并且实体会被解析为其背后的节点。

### 可用的触发器数据

除了[标准自动化触发器数据](/home-assistant/docs/automation/trigger-data/#properties-of-all-triggers)之外，此触发器还暴露以下模板变量：

- `trigger.device_id`：设备注册表中设备的设备 ID。
- `trigger.node_id`：Z-Wave 节点 ID。
- `trigger.command_class`：命令类 ID。
- `trigger.command_class_name`：命令类名称。
- `trigger.property`：Z-Wave 值的属性。
- `trigger.property_name`：Z-Wave 值的属性名称。
- `trigger.property_key`：Z-Wave 值的属性键。
- `trigger.property_key_name`：Z-Wave 值的属性键名称。
- `trigger.endpoint`：Z-Wave 值的端点。
- `trigger.previous_value`：先前值（尽可能转换为状态名称）。
- `trigger.previous_value_raw`：原始先前值。
- `trigger.current_value`：当前值（尽可能转换为状态名称）。
- `trigger.current_value_raw`：原始当前值。

{% include triggers/more_examples.md %}

### 自动化：当继电器报告值更新时刷新相关开关

某些设备会报告值更新而没有相应的状态变化。当入墙式双继电器开关报告 `currentValue` 更新时，此自动化会刷新相关开关。

- **触发器**：Z-Wave JS 值更新
  - **实体**：`switch.in_wall_dual_relay_switch`
  - **命令类**：`37`（Switch Binary）
  - **属性**：`currentValue`
- **动作**：刷新值
  - **目标**：相关开关

{% details "刷新相关开关的 YAML 示例" %}

{% example %}
automation: |
  alias: "Refresh related switches on value update"
  triggers:
    - trigger: zwave_js.value_updated
      entity_id: switch.in_wall_dual_relay_switch
      command_class: 37
      property: "currentValue"
  actions:
    - action: zwave_js.refresh_value
      data:
        entity_id:
          - switch.in_wall_dual_relay_switch_2
          - switch.in_wall_dual_relay_switch_3
{% endexample %}

{% enddetails %}

### 自动化：当门锁锁舌打开时做出响应

当所列锁之一的 `latchStatus` 值从 `closed` 或 `jammed` 变为 `opened` 时，此自动化就会触发。

- **触发器**：Z-Wave JS 值更新
  - **设备**：Garage Door Lock
  - **实体**：`lock.front_lock`、`lock.back_door`
  - **命令类**：`98`（Door Lock）
  - **属性**：`latchStatus`
  - **从**：`closed`、`jammed`
  - **到**：`opened`
- **动作**：发送通知消息

{% details "响应锁舌打开的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when a lock latch opens"
  triggers:
    - trigger: zwave_js.value_updated
      device_id: 45d7d3230dbb7441473ec883dab294d4
      entity_id:
        - lock.front_lock
        - lock.back_door
      command_class: 98
      property: "latchStatus"
      property_key: null
      endpoint: 0
      from:
        - "closed"
        - "jammed"
      to: "opened"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "A lock latch was opened."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
