---
title: "按名称写入数据"
action: ads.write_data_by_name
domain: ads
description: "将一个值写入已连接的 ADS 设备上的变量。"
---

使用此动作（action）将一个值写入已连接的 ADS 设备上的变量，通过变量名进行标识。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中写入一个值：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **ADS: 按名称写入数据**。
6. 输入 **ADS 变量** 名称，选择 **ADS 类型**，并设置要写入的 **值**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签（label）。

### 用户界面中的选项

{% options_ui %}
ADS variable:
  description: 要写入的变量名称。要访问 TwinCAT2 上的全局变量，请在前面加一个点，例如 `.myvariable`。对于 TwinCAT3，请使用诸如 `GVL.myvariable` 的名称。
  required: true
ADS type:
  description: 要写入的变量的数据类型。该值在写入之前会被转换为此类型。
  required: true
Value:
  description: "要写入变量的值。对于整数类型请输入整数，对于 `real` 和 `lreal` 请输入带小数的数字（例如 `21.5`），对于 `bool` 请输入 `1` 或 `0`。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `ads.write_data_by_name`。一个基本示例如下：

{% example %}
action: |
  action: ads.write_data_by_name
  data:
    adsvar: ".myvariable"
    adstype: int
    value: 123
{% endexample %}

这会将值 `123` 作为整数写入变量 `.myvariable`。

### YAML 中的选项

{% options_yaml %}
adsvar:
  description: >
    要写入的变量名称。要访问 TwinCAT2 上的全局变量，请在前面加一个点，
    例如 `.myvariable`。对于 TwinCAT3，请使用诸如 `GVL.myvariable` 的名称。
  required: true
  type: string
adstype:
  description: >
    要写入的变量的数据类型。可以是 `bool`、`byte`、
    `dint`、`dword`、`int`、`lreal`、`real`、`sint`、`udint`、`uint`、
    `usint` 或 `word` 之一。该值在写入之前会被转换为此类型。
  required: true
  type: string
value:
  description: >
    要写入变量的值。对于整数类型请使用整数，对于 `real` 和 `lreal`
    请使用带小数的数字，对于 `bool` 请使用 `true` 或
    `false`。
  required: true
  type: [integer, float, boolean]
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当辅助元素（helper）变化时写入设定值

每当输入数字辅助元素发生变化时，就向 PLC 变量写入一个新值，例如将温度设定值从 Home Assistant 推送到您的 ADS 设备。

- **触发器**：状态改变：设定值辅助元素发生变化
- **动作**：ADS: 按名称写入数据
  - **ADS 变量**：`.setpoint`
  - **ADS 类型**：`real`
  - **值**：`21.5`

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Push the setpoint to the PLC"
    triggers:
      - trigger: state
        entity_id: input_number.heating_setpoint
    actions:
      - action: ads.write_data_by_name
        data:
          adsvar: ".setpoint"
          adstype: real
          value: "{{ states('input_number.heating_setpoint') }}"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
