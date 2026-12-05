---
title: "播报短语"
action: elkm1.speak_phrase
domain: elkm1
description: "在 Elk-M1 面板上播报预定义的短语。"
related_actions:
  - elkm1.speak_word
  - elkm1.alarm_display_message
---

**Elk-M1 Control: Speak phrase**（播报短语）动作通过 Elk-M1 面板的语音输出播放其内置短语之一。

当您希望自动化大声播报某些内容时，例如语音警报或状态消息，此功能非常有用。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。如果您有多个 Elk-M1 面板，请使用 **Prefix**（前缀）选项来选择由哪个面板播报。

{% include actions/ui_header.md %}

要从自动化或脚本中播报短语：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Elk-M1 Control: Speak phrase**。
6. 输入要播报的 **短语编号**。如果您有多个面板，还需输入 **前缀**。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Phrase number:
  description: 要播报的短语编号，范围为 0 到 999。
  required: true
Prefix:
  description: 当您配置了多个 Elk-M1 面板时，用于标识由哪个面板播报的前缀。如果您只有一个面板，请留空。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `elkm1.speak_phrase`。一个基本示例如下：

{% example %}
action: |
  action: elkm1.speak_phrase
  data:
    number: 42
{% endexample %}

这将在面板上播报编号为 `42` 的短语。

### YAML 中的选项

{% options_yaml %}
number:
  description: >
    要播报的短语编号，范围为 0 到 999。
  required: true
  type: integer
prefix:
  description: >
    当您配置了多个 Elk-M1 面板时，用于标识由哪个面板播报的前缀。
    如果您只有一个面板，请留空。
  required: false
  type: string
  default: ""
{% endoptions_yaml %}

## 了解更多

- 可用短语列表定义在 ElkM1 ASCII Protocol 文档中。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
