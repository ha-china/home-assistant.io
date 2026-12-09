---
title: "偏移变量"
action: lcn.var_rel
domain: lcn
description: "按相对量偏移变量、设定点或阈值的值。"
related_actions:
  - lcn.var_abs
  - lcn.var_reset
  - lcn.lock_regulator
---

此操作按相对量更改 LCN 模块上的变量、设定点或阈值。使用正值增加当前值，使用负值减少当前值。

{% important %}
请确保 LCN 模块已正确配置以提供对所定义变量的访问。否则模块可能会出现意外行为或返回错误消息。
{% endimportant %}

{% include actions/ui_header.md %}

要从自动化或脚本中偏移变量的值：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LCN: 偏移变量**。
6. 在 **设备** 字段中选择 LCN 模块或分组，选择 **变量**，并设置偏移 **值**。
7. 选择 **保存**。

此操作不支持目标。您需要通过 **设备** 字段选择 LCN 模块或分组。

### UI 中的选项

{% options_ui %}
Device:
  description: 要发送命令的 LCN 模块或分组。
  required: true
Variable:
  description: 变量、设定点或阈值的名称。
  required: true
Value:
  description: 偏移值。
  required: false
Unit of measurement:
  description: 值的单位。默认为 `native`。
  required: false
Reference value:
  description: "设定点和阈值的参考值。可选：`current`、`prog`。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作称为 `lcn.var_rel`。一个基本示例如下：

{% example %}
action: |
  action: lcn.var_rel
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    variable: var1
    value: 10
    unit_of_measurement: "%"
{% endexample %}

这会将所选模块的变量 1 增加 10%。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    LCN 模块或分组的设备 ID。
  required: true
  type: string
variable:
  description: >
    变量、设定点或阈值的名称。请参阅
    [变量和单位](/home-assistant/integrations/lcn/#variables-and-units)。
  required: true
  type: string
value:
  description: >
    偏移值。如果未提供，则假定为 0。
  required: false
  default: 0
  type: integer
unit_of_measurement:
  description: >
    值的单位。请参阅
    [变量和单位](/home-assistant/integrations/lcn/#variables-and-units)。如果未提供，
    则假定为 `native`。
  required: false
  type: string
value_reference:
  description: >
    设定点和阈值的参考值。可选 `current` 或
    `prog`。
  required: false
  default: current
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
