---
title: "停止超级氯化"
action: screenlogic.stop_super_chlorination
domain: screenlogic
description: "停止 ScreenLogic 网关上的超级氯化。"
related_actions:
  - screenlogic.start_super_chlorination
  - screenlogic.set_color_mode
---

**Pentair ScreenLogic: 停止超级氯化**动作会结束 ScreenLogic 网关上正在进行的超级氯化循环。它是[启动超级氯化](/home-assistant/actions/screenlogic.start_super_chlorination/)的对应操作。

这对于提前结束冲击处理非常方便，例如在氯含量已经足够高时提前停止，或者在你计划游泳之前停止。

{% include actions/ui_header.md %}

要从自动化或脚本中停止超级氯化：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Pentair ScreenLogic: 停止超级氯化**。
6. 为你的网关选择 **Config entry**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Config entry:
  description: 要停止超级氯化的 ScreenLogic 网关。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `screenlogic.stop_super_chlorination`。一个基本示例如下：

{% example %}
action: |
  action: screenlogic.stop_super_chlorination
  data:
    config_entry: YOUR_CONFIG_ENTRY_ID
{% endexample %}

这会停止正在进行的超级氯化循环。

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: >
    要停止超级氯化的 ScreenLogic 网关。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
