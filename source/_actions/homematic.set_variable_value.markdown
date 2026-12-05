---
title: "设置变量值"
action: homematic.set_variable_value
domain: homematic
description: "设置 Homematic 系统变量的值。"
related_actions:
  - homematic.set_device_value
  - homematic.virtualkey
  - homematic.put_paramset
  - homematic.reconnect
  - homematic.set_install_mode
---

使用此动作设置 CCU 或 Homegear 上系统变量的值。

{% include actions/ui_header.md %}

要在自动化或脚本中设置变量值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Homematic: Set variable value**。
6. 输入变量的 **Name** 和新的 **Value**，并可选择一个 **Entity**（实体）。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。要在特定的 Homematic 集线器上设置变量，请改用 **Entity** 字段。如果留空，则会在所有集线器上设置该变量。

### 用户界面中的选项

{% options_ui %}
Name:
  description: "要设置的变量名称。"
  required: true
Value:
  description: "变量的新值。"
  required: true
Entity:
  description: "要设置变量的一个或多个 Homematic 集线器实体。默认为所有集线器。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `homematic.set_variable_value`：

{% example %}
action: |
  action: homematic.set_variable_value
  data:
    name: "Variablename"
    value: true
    entity_id: homematic.ccu2
{% endexample %}

### YAML 中的选项

{% options_yaml %}
name:
  description: "要设置的变量名称。"
  required: true
  type: string
value:
  description: "变量的新值。"
  required: true
  type: any
entity_id:
  description: "要设置变量的一个或多个 Homematic 集线器实体。默认为所有集线器。"
  required: false
  type: [string, list]
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
