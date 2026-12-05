---
title: "X10 全部设备关闭"
action: insteon.x10_all_units_off
domain: insteon
description: "为指定的房屋代码发送 X10 全部设备关闭命令。"
related_actions:
  - insteon.x10_all_lights_on
  - insteon.x10_all_lights_off
---

**Insteon: X10 全部设备关闭**动作会向使用给定房屋代码的所有 X10 设备发送 X10 **全部设备关闭**命令。

当您的 Insteon 网络中有 X10 设备，并希望一次性将它们全部关闭时，此功能非常有用，例如作为离家或就寝自动化的一部分。

{% include actions/ui_header.md %}

要从自动化或脚本中发送 X10 全部设备关闭命令：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Insteon: X10 全部设备关闭**。
6. 选择 **房屋代码**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Housecode:
  description: X10 房屋代码，范围为 `a` 到 `p`。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `insteon.x10_all_units_off`。一个基本示例如下：

{% example %}
action: |
  action: insteon.x10_all_units_off
  data:
    housecode: a
{% endexample %}

这会向房屋代码 `a` 发送 X10 **全部设备关闭**命令。

### YAML 中的选项

{% options_yaml %}
housecode:
  description: >
    X10 房屋代码，范围为 `a` 到 `p`。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
