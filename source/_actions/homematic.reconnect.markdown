---
title: "重新连接"
action: homematic.reconnect
domain: homematic
description: "重新连接到所有 Homematic 集线器。"
related_actions:
  - homematic.set_device_value
  - homematic.set_variable_value
  - homematic.virtualkey
  - homematic.put_paramset
  - homematic.set_install_mode
---

使用此动作（action）可以重新连接到所有 Homematic 集线器，而无需重启 Home Assistant。当您的 CCU 或 Homegear 已重启、Home Assistant 停止从设备接收更新时，此功能非常有用。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中重新连接：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Homematic: Reconnect**。
6. 选择 **Save**。

此动作不支持目标（target）。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签（label）。

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `homematic.reconnect`：

{% example %}
action: |
  action: homematic.reconnect
{% endexample %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
