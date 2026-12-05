---
title: "设置键盘文本"
action: apple_tv.set_keyboard_text
domain: apple_tv
description: "在 Apple TV 上当前聚焦的文本输入字段中设置文本。"
related_actions:
  - apple_tv.append_keyboard_text
  - apple_tv.clear_keyboard_text
---

使用此动作在 Apple TV 上当前聚焦的输入字段中设置文本，并替换其中已有的任何文本。这有助于从自动化或脚本中填写搜索框或登录字段。

此动作要生效，Apple TV 上的屏幕键盘必须处于聚焦状态。

{% include actions/ui_header.md %}

要从自动化或脚本中设置键盘文本：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Apple TV：设置键盘文本**。
6. 选择要将文本发送到的 **Apple TV**，然后输入 **文本**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Apple TV:
  description: 要将文本发送到的 Apple TV。
文本:
  description: 要设置的文本。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `apple_tv.set_keyboard_text`。一个基本示例如下：

{% example %}
action: |
  action: apple_tv.set_keyboard_text
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
    text: "Severance"
{% endexample %}

这会将所选 Apple TV 上聚焦的输入字段设置为 `Severance`。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 要将文本发送到的 Apple TV 的配置条目 ID。
  required: true
  type: string
text:
  description: 要设置的文本。
  required: true
  type: string
{% endoptions_yaml %}

## 须知

- 您可以在 {% my integrations title="**Settings** > **Devices & services**" %} > **Apple TV** > 您的设备下找到 `config_entry_id`。它是查看设备页面时 URL 的最后一部分。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
