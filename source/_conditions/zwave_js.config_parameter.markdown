---
title: "Z-Wave JS 配置参数"
condition: zwave_js.config_parameter
domain: zwave_js
description: "测试一个或多个 Z-Wave JS 节点上的配置参数是否具有给定值。"
related_conditions:
  - zwave_js.value
  - zwave_js.node_status
---

当所选 Z-Wave 节点上的配置参数具有您指定的值时，**Z-Wave JS 配置参数**条件通过。配置参数是设备自身的设置，例如 LED 指示灯模式或移动侦测灵敏度级别，其中大多数并未作为 Home Assistant 实体（entity）暴露出来。

此条件适用于以下情况：

- 您想根据没有对应实体的设备设置进行分支，例如蜂鸣器或 LED 模式。
- 您想在继续之前确认某个参数确实已应用。
- 您想检查打包在位掩码（bitmask）中的部分参数。

{% include conditions/ui_header.md %}

要在自动化（automation）中使用 **Z-Wave JS 配置参数**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 搜索 **Z-Wave JS configuration parameter** 并选择它。
5. 在 **Devices** 下（参见[选择节点](#selecting-nodes)），选择您要检查其节点的 Z-Wave 设备。
6. 在 **Parameter** 下，输入参数编号。
7. 在 **Value** 下，输入要比较的值。
8. 可选地设置 **Bitmask** 和 **Endpoint**。
9. 在 **Condition passes if** 下（参见[多节点时的行为](#behavior-with-multiple-nodes)），选择多个节点应如何组合。默认值为 **Any**。
10. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Devices:
  description: 要测试其节点的 Z-Wave 设备。选择一个或多个。
Parameter:
  description: 配置参数的编号。
Value:
  description: 要比较的值，可以是原始值或其状态标签。
Bitmask:
  description: 部分参数的位掩码，以数字或十六进制字符串（如 `0x1`）表示，适用于参数被拆分为多个部分的情况。
Endpoint:
  description: 参数的端点。默认值为 `0`。
Condition passes if:
  description: |
    当选择了多个节点时，控制结果如何组合：

    - **Any**：只要至少有一个节点匹配即通过（默认）。
    - **All**：只有当所有节点都匹配时才通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `zwave_js.config_parameter`。一个基本示例如下：

{% example %}
condition: |
  condition: zwave_js.config_parameter
  options:
    device_id: 45d7d3230dbb7441473ec883dab294d4
    parameter: 3
    value: 255
{% endexample %}

当该节点上的参数 3 为 `255` 时，此条件通过。

暴露命名值的参数可以按标签而不是按数字进行比较，部分参数则通过位掩码选择：

{% example %}
condition: |
  condition: zwave_js.config_parameter
  options:
    device_id: 45d7d3230dbb7441473ec883dab294d4
    parameter: 3
    value: "Enable Beeper"
{% endexample %}

{% example %}
condition: |
  condition: zwave_js.config_parameter
  options:
    device_id: 8f4219cfa57e23f6f669c4616c2205e2
    parameter: 101
    bitmask: "0x1"
    value: 1
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要测试其节点的 Z-Wave 设备的一个或多个设备 ID。
  required: true
  type: [string, list]
parameter:
  description: 配置参数的编号。
  required: true
  type: integer
value:
  description: 要比较的值，可以是原始值或其状态标签。
  required: true
  type: [string, integer, boolean, float]
bitmask:
  description: 部分参数的位掩码，以数字或十六进制字符串（如 `0x1`）表示，适用于参数被拆分为多个部分的情况。
  required: false
  type: [string, integer]
endpoint:
  description: 参数的端点。
  required: false
  type: integer
  default: 0
behavior:
  description: |
    当选择了多个节点时，控制结果如何组合：

    - `any`（用户界面中的 **Any**，默认）：只要至少有一个节点匹配即通过。
    - `all`（用户界面中的 **All**）：只有当所有节点都匹配时才通过。
  required: false
  type: string
  default: any
{% endoptions_yaml %}

## 选择节点

Z-Wave 节点在 Home Assistant 中表示为一个设备（device），因此此条件使用设备选择器而不是目标（target）来选择节点。选择一个或多个 Z-Wave 设备，条件将测试每个设备背后的节点。

## 多节点时的行为

当您选择多个设备时，**Condition passes if** 选项控制结果如何组合：

- **Any**（默认）：只要至少有一个节点的参数匹配，条件即通过。
- **All**：只有当所有节点的参数都匹配时，条件才通过。

## 须知

- 参数编号、其允许的值以及任何位掩码都是特定于设备的。请在设备手册中或 [Z-Wave JS Config DB](https://devices.zwave-js.io/) 上查找。
- 具有命名值的参数既可以按其原始数字比较，也可以按其标签比较，例如 `1` 或 `"Enable"`。以字符串形式书写的原始值（如 `"1"`）同样可以匹配。
- 如果所有选定节点都没有该参数，则条件在保存时会被拒绝，因此参数编号中的拼写错误会立即显现，而不是默默地永远不通过。
- 拥有该参数但值不同的节点只是不匹配。
- 当所有选定设备都无法解析为 Z-Wave 节点时，条件不会通过。无法再解析的设备被视为未解析，并会导致 **All** 失败。
- 要更改参数而不是测试它，请使用 [`zwave_js.set_config_parameter`](/home-assistant/integrations/zwave_js/#action-zwave_jsset_config_parameter) 动作（action）。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在门锁蜂鸣器开启时运行夜间例程

- **触发器（trigger）**：时间：23:00
- **条件（condition）**：Z-Wave JS configuration parameter
  - **Devices**：前门锁
  - **Parameter**：3
  - **Value**：Enable Beeper
- **动作（action）**：发送通知消息

{% details "YAML example for checking a configuration parameter" %}

{% example %}
automation: |
  alias: "Warn at night while the lock beeper is enabled"
  triggers:
    - trigger: time
      at: "23:00:00"
  conditions:
    - condition: zwave_js.config_parameter
      options:
        device_id: 45d7d3230dbb7441473ec883dab294d4
        parameter: 3
        value: "Enable Beeper"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The front door lock will beep tonight."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
