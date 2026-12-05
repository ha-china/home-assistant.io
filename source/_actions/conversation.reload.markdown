---
title: "重新加载对话代理"
action: conversation.reload
domain: conversation
description: "重新加载对话代理的意图配置。"
related_actions:
  - conversation.process
---

**重新加载对话代理**（Reload conversation agents）动作会重新加载默认对话代理的意图配置，并清除其缓存的意图。

在您编写自定义句子或意图时，这非常有用。修改配置后，重新加载对话代理即可应用更改，而无需重启 Home Assistant。

{% include actions/ui_header.md %}

要在自动化或脚本中重新加载对话代理：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **重新加载对话代理**。
6. 可选：选择一种 **语言**，以限制重新加载的范围。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Agent:
  description: 此动作会重新加载默认对话代理，无论您选择哪个代理。
  required: false
Language:
  description: 要清除缓存意图的语言。留空时，将清除所有语言。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `conversation.reload`。一个基本示例如下：

{% example %}
action: |
  action: conversation.reload
{% endexample %}

这会重新加载默认对话代理并清除其缓存的意图。

### YAML 中的选项

{% options_yaml %}
agent_id:
  description: >
    此动作会重新加载默认对话代理，无论您在此处设置哪个代理。
  required: false
  type: string
language:
  description: >
    要清除缓存意图的语言。留空时，将清除
    所有语言。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 脚本：应用新的自定义句子

在迭代自定义句子时，运行一个重新加载对话代理的脚本，让您的更改立即生效。

- **动作**：重新加载对话代理

{% details "编辑句子后重新加载的 YAML 示例" %}

{% example %}
script: |
  reload_conversation_agents:
    alias: "Reload conversation agents"
    sequence:
      - action: conversation.reload
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
