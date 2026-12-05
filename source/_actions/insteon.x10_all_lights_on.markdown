---
title: "X10 所有灯开启"
action: insteon.x10_all_lights_on
domain: insteon
description: "为某个房屋代码发送 X10 所有灯开启命令。"
related_actions:
  - insteon.x10_all_lights_off
  - insteon.x10_all_units_off
---

**Insteon: X10 所有灯开启**动作会向使用指定房屋代码的每个 X10 灯发送 X10 *所有灯开启*命令。

当您的 Insteon 网络中有 X10 灯，并且希望一次性将它们全部打开时，这很有用，例如作为回家自动化的一部分。

{% include actions/ui_header.md %}

要从自动化或脚本发送 X10 所有灯开启命令：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新自动化，请在**当**部分添加触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在**则执行**部分，选择**添加动作**。
5. 在搜索框中，搜索并选择 **Insteon: X10 所有灯开启**。
6. 选择 **Housecode**。
7. 选择**保存**。

此动作不支持目标（target）。在 UI 中，不会提示您选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Housecode:
  description: X10 房屋代码，从 `a` 到 `p`。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `insteon.x10_all_lights_on`。基本示例如下：

{% example %}
action: |
  action: insteon.x10_all_lights_on
  data:
    housecode: a
{% endexample %}

这会向房屋代码 `a` 发送 X10 所有灯开启命令。

### YAML 中的选项

{% options_yaml %}
housecode:
  description: >
    X10 房屋代码，从 `a` 到 `p`。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
