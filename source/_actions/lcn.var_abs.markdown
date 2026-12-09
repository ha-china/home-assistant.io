---
title: "设置绝对变量"
action: lcn.var_abs
domain: lcn
description: "设置变量或设定点的绝对值。"
related_actions:
  - lcn.var_rel
  - lcn.var_reset
  - lcn.lock_regulator
---

此操作将 LCN 模块上的变量或设定点设置为固定值。使用它可以将已知值（例如目标温度）写入调节器设定点。

{% important %}
请确保 LCN 模块已正确配置以提供对所定义变量的访问。否则，模块可能会出现意外行为或返回错误消息。
{% endimportant %}

{% include actions/ui_header.md %}

要从自动化或脚本中设置变量的绝对值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LCN: 设置绝对变量**。
6. 在 **设备** 字段中选择 LCN 模块或分组，然后选择 **变量**。
7. _可选_：在 **值** 中输入变量或设定点的值。
8. 选择 **保存**。

此操作不支持目标。您需要通过 **设备** 字段选择 LCN 模块或分组。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要向其发送命令的 LCN 模块或分组。
  required: true
Variable:
  description: 变量或设定点名称。
  required: true
Value:
  description: 要设置的值。
  required: false
Unit of measurement:
  description: 值的单位。默认为 `native`。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `lcn.var_abs`。一个基本示例如下：

{% example %}
action: |
  action: lcn.var_abs
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    variable: var1
    value: 75
    unit_of_measurement: "%"
{% endexample %}

这会将所选模块的变量 1 设置为 75%。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    LCN 模块或分组的设备 ID。
  required: true
  type: string
variable:
  description: >
    变量或设定点名称。请参阅
    [变量和单位](/home-assistant/integrations/lcn/#variables-and-units)。
  required: true
  type: string
value:
  description: >
    要设置的值。如果未提供，则假定为 0。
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
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
