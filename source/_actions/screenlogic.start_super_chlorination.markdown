---
title: "开始超级氯化"
action: screenlogic.start_super_chlorination
domain: screenlogic
description: "在 ScreenLogic 网关上启动超级氯化。"
related_actions:
  - screenlogic.stop_super_chlorination
  - screenlogic.set_color_mode
---

**Pentair ScreenLogic: Start super chlorination**（开始超级氯化）动作会在您的 ScreenLogic 网关上启动一个超级氯化周期，提高氯含量以对泳池进行冲击处理。您可以设置运行时长，也可以保持默认的 24 小时。

这非常适合自动安排冲击处理，例如在繁忙的周末或一段炎热天气之后。

{% include actions/ui_header.md %}

要在自动化或脚本中启动超级氯化：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Pentair ScreenLogic: Start super chlorination**。
6. 为您的网关选择 **配置条目**，并可选择设置 **运行时间**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Config entry:
  description: 要在其上启动超级氯化的 ScreenLogic 网关。
  required: true
Run time:
  description: 超级氯化运行的小时数，范围为 0 到 72。默认为 24 小时。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `screenlogic.start_super_chlorination`。一个基本示例如下：

{% example %}
action: |
  action: screenlogic.start_super_chlorination
  data:
    config_entry: YOUR_CONFIG_ENTRY_ID
    runtime: 12
{% endexample %}

这会启动 12 小时的超级氯化。

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: >
    要在其上启动超级氯化的 ScreenLogic 网关。
  required: true
  type: string
runtime:
  description: >
    超级氯化运行的小时数，范围为 0 到 72。
  required: false
  type: integer
  default: 24
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
