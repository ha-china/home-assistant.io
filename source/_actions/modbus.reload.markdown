---
title: "重新加载"
action: modbus.reload
domain: modbus
description: "从您的 YAML 配置中重新加载 Modbus 配置。"
related_actions:
  - modbus.stop
  - modbus.write_register
  - modbus.write_coil
---

使用此操作可以在不重启 Home Assistant 的情况下从 YAML 重新加载您的 Modbus 配置。这会将更改应用到您的集线器和实体（entity），并重新启动连接。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中重新加载 Modbus 配置：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 来创建一个新的。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Modbus: Reload**。
6. 选择 **Save**。

此操作不支持目标（target）。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体或标签（label）。只有拥有管理员权限的用户才能运行此操作。

### 用户界面中的选项

此操作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `modbus.reload`。一个基本示例如下：

{% example %}
action: |
  action: modbus.reload
{% endexample %}

这将从您的 YAML 配置中重新加载 Modbus 配置。

### YAML 中的选项

此操作在 YAML 中没有其他选项。

## 了解更多

- 在 YAML 中修改 Modbus 配置后运行此操作，这样无需重启即可使更改生效。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
