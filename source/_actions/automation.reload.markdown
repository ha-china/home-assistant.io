---
title: "重新加载自动化"
action: automation.reload
domain: automation
description: "重新加载自动化配置。"
related_actions:
  - automation.turn_on
  - automation.trigger
---

使用此动作可以在不重启 Home Assistant 的情况下重新加载您的自动化。在 YAML 中修改自动化后运行它，更改即可立即生效。

在 UI 中创建或编辑的自动化会在保存时自动重新加载，因此对这些自动化无需使用此动作。

{% include actions/ui_header.md %}

要从自动化或脚本中重新加载自动化：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Automation: Reload automations**。
6. 选择 **保存**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。只有拥有管理员权限的用户才能运行此动作。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `automation.reload`。一个基本示例如下：

{% example %}
action: |
  action: automation.reload
{% endexample %}

这会重新加载您的所有自动化。

## 相关信息

- 重新加载会停止您所修改的自动化的动作。未修改的自动化会继续运行。
- 从配置中移除的自动化会消失，新添加的自动化会出现。
- 要一步重新加载所有支持此功能的配置，请使用 [重新加载全部](/home-assistant/actions/homeassistant.reload_all/)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
