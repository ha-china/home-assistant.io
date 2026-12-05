---
title: "设置时间"
action: elkm1.set_time
domain: elkm1
description: "将 Elk-M1 面板时钟设置为与 Home Assistant 一致。"
related_actions:
  - elkm1.speak_phrase
  - elkm1.speak_word
---

**Elk-M1 Control: Set time**（设置时间）动作会将 Elk-M1 面板的时钟设置为与 Home Assistant 中的当前时间一致。

当您希望某个自动化保持面板时钟准确时，此功能非常有用，例如在断电后或按固定计划执行时。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。如果您有多个 Elk-M1 面板，请使用 **Prefix**（前缀）选项来选择要设置的面板。

{% include actions/ui_header.md %}

要在自动化或脚本中设置面板时间：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation**（创建自动化）> **Create new automation**（创建新自动化）。
3. 如果您正在设置新的自动化，请在 **When**（当）部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
5. 在搜索框中搜索并选择 **Elk-M1 Control: Set time**。
6. 如果您有多个面板，请输入要设置的面板的 **Prefix**（前缀）。
7. 选择 **Save**（保存）。

### 用户界面中的选项

{% options_ui %}
Prefix:
  description: 当您配置了多个 Elk-M1 面板时，用于标识要设置哪个面板的前缀。如果只有一个面板，请留空。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `elkm1.set_time`。一个基本示例如下：

{% example %}
action: |
  action: elkm1.set_time
{% endexample %}

这会将面板时钟设置为 Home Assistant 的当前时间。

### YAML 中的选项

{% options_yaml %}
prefix:
  description: >
    当您配置了多个 Elk-M1 面板时，用于标识要设置哪个面板的前缀。
    如果只有一个面板，请留空。
  required: false
  type: string
  default: ""
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
