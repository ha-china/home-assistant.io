---
title: "锁定调节器"
action: lcn.lock_regulator
domain: lcn
description: "锁定调节器的设定值。"
related_actions:
  - lcn.var_abs
  - lcn.var_rel
  - lcn.var_reset
---

此动作用于锁定或解锁 LCN 模块上的调节器设定值。当设定值被锁定时，调节器无法更改其数值。

{% include actions/ui_header.md %}

要在自动化或脚本中锁定或解锁调节器设定值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LCN: Lock regulator**。
6. 在 **设备** 字段中选择 LCN 模块或分组，然后选择 **设定值**。
7. _可选_：在 **状态** 中选择锁定的状态。
8. 选择 **保存**。

此动作不支持目标。您需要通过 **设备** 字段来选择 LCN 模块或分组。

### 界面中的选项

{% options_ui %}
Device:
  description: 接收命令的 LCN 模块或分组。
  required: true
Setpoint:
  description: 设定值名称。
  required: true
State:
  description: 设定值是否应被锁定。默认为关闭（未锁定）。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `lcn.lock_regulator`。一个基本示例如下：

{% example %}
action: |
  action: lcn.lock_regulator
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    setpoint: r1varsetpoint
    state: true
{% endexample %}

这将锁定所选模块的第一个调节器设定值。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    LCN 模块或分组的设备 ID。
  required: true
  type: string
setpoint:
  description: >
    设定值名称。请参阅
    [变量与单位](/home-assistant/integrations/lcn/#variables-and-units)。
  required: true
  type: string
state:
  description: >
    设定值是否应被锁定。如果未提供，则默认为
    `false`。
  required: false
  default: false
  type: boolean
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
