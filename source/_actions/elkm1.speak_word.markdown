---
title: "播报单词"
action: elkm1.speak_word
domain: elkm1
description: "在 Elk-M1 面板上播报预定义的单词。"
related_actions:
  - elkm1.speak_phrase
  - elkm1.alarm_display_message
---

**Elk-M1 Control: Speak word** 动作通过 Elk-M1 面板的语音输出播放其内置单词之一。

当您希望自动化（automation）大声说出一个单词，或者逐个单词地构建一段语音消息时，此功能非常有用。

此动作不支持目标。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签（label）。如果您有多个 Elk-M1 面板，请使用 **Prefix** 选项来选择由哪个面板进行播报。

{% include actions/ui_header.md %}

要从自动化或脚本（script）中播报单词：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Elk-M1 Control: Speak word**。
6. 输入要播报的 **Word number**。如果您有多个面板，还需输入 **Prefix**。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Word number:
  description: 要播报的单词编号，范围为 0 到 999。
  required: true
Prefix:
  description: 当您配置了多个 Elk-M1 面板时，用于标识由哪个面板播报的前缀。如果只有一个面板，请留空。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `elkm1.speak_word`。一个基本示例如下：

{% example %}
action: |
  action: elkm1.speak_word
  data:
    number: 142
{% endexample %}

这将在面板上播报编号为 `142` 的单词。

### YAML 中的选项

{% options_yaml %}
number:
  description: >
    要播报的单词编号，范围为 0 到 999。
  required: true
  type: integer
prefix:
  description: >
    当您配置了多个 Elk-M1 面板时，用于标识由哪个面板播报的前缀。
    如果只有一个面板，请留空。
  required: false
  type: string
  default: ""
{% endoptions_yaml %}

## 相关信息

- 可用单词列表定义在 ElkM1 ASCII Protocol 文档中。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
