---
title: "动态文本"
action: lcn.dyn_text
domain: lcn
description: "向 LCN-GTxD 显示屏发送动态文本。"
related_actions:
  - lcn.pck
---

此操作向 LCN-GTxD 显示屏发送一行文本。该显示屏支持四行文本，您可以独立设置每一行，每行最多可包含 60 个以 UTF-8 编码的字符。

{% include actions/ui_header.md %}

要从自动化或脚本发送动态文本：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **LCN: Dynamic text**。
6. 在 **Device** 字段中选择 LCN 模块或组，选择 **Row**，并输入 **Text**。
7. 选择 **Save**。

此操作不支持目标。您需要在 **Device** 字段中选择 LCN 模块或组。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 接收该命令的 LCN 模块或组。
  required: true
Row:
  description: 要设置的文本行，从 1 到 4。
  required: true
Text:
  description: 要为指定行发送的文本，最多 60 个字符。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `lcn.dyn_text`。一个基本示例如下：

{% example %}
action: |
  action: lcn.dyn_text
  data:
    device_id: 91aa039a2fb6e0b9f9ec7eb219a6b7d2
    row: 1
    text: "Text in row 1"
{% endexample %}

这会将显示屏的第一行设置为 "Text in row 1"。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    LCN 模块或组的设备 ID。
  required: true
  type: string
row:
  description: >
    要设置的文本行，从 1 到 4。
  required: true
  type: integer
text:
  description: >
    要为指定行发送的文本，最多 60 个字符。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
