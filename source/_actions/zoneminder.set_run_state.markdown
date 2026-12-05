---
title: "设置运行状态"
action: zoneminder.set_run_state
domain: zoneminder
description: "更改 ZoneMinder 实例的当前运行状态。"
---

使用此动作（action）可以在自动化（automation）或脚本（script）中将您的 ZoneMinder 实例切换到不同的运行状态，例如在您到家时切换到“Home”运行状态。

{% include actions/ui_header.md %}

要在自动化或脚本中设置运行状态：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当……时** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **ZoneMinder: Set run state**。
6. 设置 ZoneMinder 主机的 **ID** 以及要应用的运行状态的 **名称**。
7. 选择 **保存**。

此动作不支持目标（target）。您需要通过 **ID** 字段来选择 ZoneMinder 实例，而不是选择区域（area）、设备（device）、实体（entity）或标签（label）。

### UI 中的选项

{% options_ui %}
ID:
  description: 要更新的 ZoneMinder 实例的主机。
  required: true
Name:
  description: 要应用的运行状态的名称。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `zoneminder.set_run_state`。一个基本示例如下：

{% example %}
action: |
  action: zoneminder.set_run_state
  data:
    id: ZM_HOST
    name: "Home"
{% endexample %}

这会将 ZoneMinder 实例切换到 `Home` 运行状态。

### YAML 中的选项

{% options_yaml %}
id:
  description: 要更新的 ZoneMinder 实例的主机。
  required: true
  type: string
name:
  description: 要应用的运行状态的名称。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}
