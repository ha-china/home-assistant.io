---
title: "追加键盘文本"
action: apple_tv.append_keyboard_text
domain: apple_tv
description: "将文本追加到 Apple TV 上当前获得焦点的文本输入框。"
related_actions:
  - apple_tv.set_keyboard_text
  - apple_tv.clear_keyboard_text
---

使用此动作向 Apple TV 上当前获得焦点的输入框添加文本，而不会清除其中已有的文本。

此动作生效的前提是 Apple TV 上的屏幕键盘处于焦点状态。

{% include actions/ui_header.md %}

要从自动化或脚本中追加键盘文本：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当…时**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Apple TV: Append keyboard text**。
6. 选择要向其发送文本的 **Apple TV**，并输入**文本**。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Apple TV:
  description: 要向其发送文本的 Apple TV。
Text:
  description: 要追加的文本。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `apple_tv.append_keyboard_text`。一个基本示例如下：

{% example %}
action: |
  action: apple_tv.append_keyboard_text
  data:
    config_entry_id: YOUR_CONFIG_ENTRY_ID
    text: " (2022)"
{% endexample %}

这会在所选 Apple TV 上获得焦点的输入框中的文本末尾添加 ` (2022)`。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: 要向其发送文本的 Apple TV 的配置条目 ID。
  required: true
  type: string
text:
  description: 要追加的文本。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 您可以在 {% my integrations title="**设置** > **设备与服务**" %} > **Apple TV** > 您的设备下找到 `config_entry_id`。在查看设备页面时，它是 URL 的最后一部分。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
