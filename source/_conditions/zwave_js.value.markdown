---
title: "Z-Wave JS value"
condition: zwave_js.value
domain: zwave_js
description: "测试一个或多个节点上的 Z-Wave 值是否等于给定值。"
related_conditions:
  - zwave_js.config_parameter
  - zwave_js.node_status
---

当所选节点上的 Z-Wave 值等于您指定的值时，**Z-Wave JS value** 条件通过。使用它可以直接检查 Command Class 值，包括 Home Assistant 未作为实体（entity）公开的值。

此条件是 [Z-Wave JS value updated](/home-assistant/triggers/zwave_js.value_updated/) 触发器（trigger）的对应物。该触发器在值发生变化时触发，而此条件测试的是当前值。

此条件在以下情况下很有用：

- 您想检查一个没有 Home Assistant 实体的 Z-Wave 值。
- 您想测试特定的 Command Class、属性（property）、属性键（property key）或端点（endpoint）。
- 设备在某个值中报告的细节在其实体状态（state）中被扁平化掉了。

{% include conditions/ui_header.md %}

要在自动化（automation）中使用 **Z-Wave JS value**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 搜索 **Z-Wave JS value** 并选择它。
5. 在 **Devices** 下（参见[选择节点](#selecting-nodes)），选择您要检查其节点的 Z-Wave 设备。
6. 在 **Command class** 下，选择该值的 Command Class。
7. 在 **Property** 下，输入该值的属性，在 **Value** 下，输入要比较的值。
8. 可选地设置 **Property key** 和 **Endpoint**。
9. 在 **Condition passes if** 下（参见[多节点时的行为](#behavior-with-multiple-nodes)），选择多个节点应如何组合。默认为 **Any**。
10. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Devices:
  description: 要测试其节点的 Z-Wave 设备。选择一个或多个。
Command class:
  description: Z-Wave 值的 Command Class。
Property:
  description: Z-Wave 值的属性。
Value:
  description: 要比较的值，可以是原始值或其状态标签。
Property key:
  description: Z-Wave 值的属性键（如果该值有属性键）。
Endpoint:
  description: Z-Wave 值的端点。
Condition passes if:
  description: |
    当选择了多个节点时，控制结果如何组合：

    - **Any**：至少有一个节点匹配即通过（默认）。
    - **All**：只有当所有节点都匹配时才通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `zwave_js.value`。一个基本示例如下：

{% example %}
condition: |
  condition: zwave_js.value
  options:
    device_id: 45d7d3230dbb7441473ec883dab294d4
    command_class: 98
    property: currentMode
    value: "Unsecured"
{% endexample %}

当 Door Lock Command Class 报告锁处于未锁定状态时，此条件通过。

要要求列出的每个节点都匹配，并选择一个具有属性键和端点的值：

{% example %}
condition: |
  condition: zwave_js.value
  options:
    device_id:
      - 45d7d3230dbb7441473ec883dab294d4
      - 8f4219cfa57e23f6f669c4616c2205e2
    command_class: 51
    property: currentColor
    property_key: 0
    endpoint: 0
    value: 255
    behavior: all
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要测试其节点的 Z-Wave 设备的一个或多个设备 ID。
  required: true
  type: [string, list]
command_class:
  description: Z-Wave 值的 Command Class 的数字 ID。
  required: true
  type: integer
property:
  description: Z-Wave 值的属性。
  required: true
  type: [string, integer]
value:
  description: 要比较的值，可以是原始值或其状态标签。
  required: true
  type: [string, integer, boolean, float]
property_key:
  description: Z-Wave 值的属性键。
  required: false
  type: [string, integer]
endpoint:
  description: Z-Wave 值的端点。
  required: false
  type: integer
behavior:
  description: |
    当选择了多个节点时，控制结果如何组合：

    - `any`（UI 中的 **Any**，默认）：至少有一个节点匹配即通过。
    - `all`（UI 中的 **All**）：只有当所有节点都匹配时才通过。
  required: false
  type: string
  default: any
{% endoptions_yaml %}

## 选择节点

Z-Wave 节点在 Home Assistant 中表示为一个设备（device），因此此条件使用设备选择器而不是目标（target）来选择节点。选择一个或多个 Z-Wave 设备，条件将测试每个设备背后的节点。

## 多节点时的行为

当您选择多个设备时，**Condition passes if** 选项控制结果如何组合：

- **Any**（默认）：只要至少有一个节点的值匹配，条件即通过。
- **All**：只有当所有节点的值都匹配时，条件才通过。

## 须知

- 属性名称、属性键和 Command Class ID 来自 Z-Wave JS。有关可用值，请参阅 [Z-Wave JS 文档](https://zwave-js.github.io/node-zwave-js/#/api/valueid)。
- 具有命名状态的值可以通过其原始值或其状态标签进行比较，例如 `0` 或 `"Unsecured"`。以字符串形式书写的原始值（如 `"0"`）也能匹配。
- 属性键 `0` 是一个真实的键，例如 Color Switch 组件，与省略属性键不同。
- 如果所选节点中没有任何节点拥有该值，条件在保存时会被拒绝，因此 Command Class 或属性中的拼写错误会立即显现，而不是默默地永远不通过。
- 拥有该值但读数不同的节点只是不匹配。
- 当所选设备中没有任何设备解析为 Z-Wave 节点时，条件不会通过。不再能解析的设备被视为未解析，并导致 **All** 失败。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在门闩报告已关闭时关闭车库

- **触发器**：时间：23:00
- **条件**：Z-Wave JS value
  - **Devices**：Garage door lock
  - **Command class**：98 (Door Lock)
  - **Property**：latchStatus
  - **Value**：closed
- **动作**：发送通知消息

{% details "YAML example for checking a Z-Wave value" %}

{% example %}
automation: |
  alias: "Confirm the latch is closed at night"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: zwave_js.value
      options:
        device_id: 45d7d3230dbb7441473ec883dab294d4
        command_class: 98
        property: latchStatus
        value: "closed"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The front door latch is closed for the night."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
