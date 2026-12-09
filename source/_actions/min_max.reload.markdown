---
title: "重新加载 min/max 传感器"
action: min_max.reload
domain: min_max
description: "从 YAML 配置中重新加载 min/max 传感器。"
related_actions:
  - homeassistant.reload_all
---

使用此操作可以从 YAML 重新加载您的 [min/max 传感器](/home-assistant/integrations/min_max/)，而无需重启 Home Assistant。在 YAML 配置中修改它们之后运行此操作，更改即可立即生效。

在 UI 中创建或编辑的 min/max 传感器会在保存时自动更新，因此这些传感器无需使用此操作。

{% include actions/ui_header.md %}

要从自动化或脚本中重新加载 min/max 传感器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Combine the state of several sensors: Reload min/max sensors**。
6. 选择 **Save**。

此操作不支持目标（target）。在 UI 中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签（label）。

### UI 中的选项

此操作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `min_max.reload`。一个基本示例如下：

{% example %}
action: |
  action: min_max.reload
{% endexample %}

这会从您的 YAML 配置中重新加载所有 min/max 传感器。

### YAML 中的选项

此操作在 YAML 中没有其他选项。

## 相关信息

- 重新加载会移除您已从配置中删除的 min/max 传感器，并添加您新添加的传感器。
- 只有管理员才能运行此操作。
- 重新加载完成后，Home Assistant 会触发 `event_min_max_reloaded` 事件。
- 要一步重新加载所有内容，请使用 [Reload all Home Assistant configuration](/home-assistant/actions/homeassistant.reload_all/)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
