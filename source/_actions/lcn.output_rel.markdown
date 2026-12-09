---
title: "输出相对亮度"
action: lcn.output_rel
domain: lcn
description: "以百分比设置输出端口的相对亮度。"
related_actions:
  - lcn.output_abs
  - lcn.output_toggle
  - lcn.pck
---

此动作通过相对量改变 LCN 模块上输出端口的亮度。使用正值调亮、负值调暗，例如将灯光调高 30%。

{% include actions/ui_header.md %}

要在自动化或脚本中更改输出端口的相对亮度：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **LCN: Output relative brightness**。
6. 在 **设备** 字段中选择 LCN 模块或分组，选择 **输出** 端口，并设置 **亮度** 变化量。
7. 选择 **保存**。

此动作不支持目标。您需要通过 **设备** 字段选择 LCN 模块或分组。

### UI 中的选项

{% options_ui %}
Device:
  description: 要发送命令的 LCN 模块或分组。
  required: true
Output:
  description: "模块的输出端口。可选值：`output1`、`output2`、`output3`、`output4`。"
  required: true
Brightness:
  description: 相对亮度百分比，范围为 -100 到 100。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `lcn.output_rel`。一个基本示例如下：

{% example %}
action: |
  action: lcn.output_rel
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    output: output1
    brightness: 30
{% endexample %}

这会将输出端口 1 的亮度提高 30%。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    LCN 模块或分组的设备 ID。
  required: true
  type: string
output:
  description: >
    模块的输出端口。参见 [端口](/home-assistant/integrations/lcn/#ports)。
  required: true
  type: string
brightness:
  description: >
    相对亮度百分比，范围为 -100 到 100。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
