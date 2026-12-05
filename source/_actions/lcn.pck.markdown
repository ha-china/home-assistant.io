---
title: "PCK"
action: lcn.pck
domain: lcn
description: "发送任意 PCK 命令。"
related_actions:
  - lcn.output_abs
  - lcn.relays
  - lcn.send_keys
---

此动作（action）向 LCN 模块发送任意 PCK 命令。使用它来发送其他 LCN 动作未涵盖的命令。您只需指定 PCK 命令的命令部分，无需包含地址头。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）发送 PCK 命令：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **LCN: PCK**。
6. 在 **Device** 字段中选择 LCN 模块或组，并在 **PCK** 字段中输入命令。
7. 选择 **Save**。

此动作不支持目标。您需要通过 **Device** 字段来选择 LCN 模块或组。

### 界面中的选项

{% options_ui %}
Device:
  description: 接收命令的 LCN 模块或组。
  required: true
PCK:
  description: PCK 命令，不含地址头。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `lcn.pck`。一个基本示例如下：

{% example %}
action: |
  action: lcn.pck
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    pck: PIN4
{% endexample %}

这会向所选模块发送 PCK 命令 `PIN4`。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    LCN 模块或组的设备（device）ID。
  required: true
  type: string
pck:
  description: >
    PCK 命令，不含地址头。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
