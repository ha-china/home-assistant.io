---
title: "重置变量"
action: lcn.var_reset
domain: lcn
description: "重置变量或设定点的值。"
related_actions:
  - lcn.var_abs
  - lcn.var_rel
  - lcn.lock_regulator
---

此操作会将 LCN 模块上的变量或设定点重置回其默认值。

{% important %}
请确保 LCN 模块已正确配置以提供对所定义变量的访问。否则模块可能会出现意外行为或返回错误消息。
{% endimportant %}

{% include actions/ui_header.md %}

要从自动化或脚本中重置变量：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LCN: Reset variable**。
6. 在 **设备** 字段中选择 LCN 模块或分组，并选择 **变量**。
7. 选择 **保存**。

此操作不支持目标。您需要通过 **设备** 字段来选择 LCN 模块或分组。

### UI 中的选项

{% options_ui %}
Device:
  description: 要向其发送命令的 LCN 模块或分组。
  required: true
Variable:
  description: 变量或设定点名称。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `lcn.var_reset`。一个基本示例如下：

{% example %}
action: |
  action: lcn.var_reset
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    variable: var1
{% endexample %}

这会重置所选模块的变量 1。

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
    [变量与单位](/home-assistant/integrations/lcn/#variables-and-units)。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
