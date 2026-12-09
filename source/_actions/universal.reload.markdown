---
title: "重新加载"
action: universal.reload
domain: universal
description: "从 YAML 配置中重新加载通用媒体播放器。"
related_actions:
  - homeassistant.reload_all
---

使用此动作可从 YAML 重新加载[通用媒体播放器](/home-assistant/integrations/universal/)，而无需重启 Home Assistant。在 YAML 配置中修改它们之后运行此动作，更改即可立即生效。

{% include actions/ui_header.md %}

要在自动化或脚本中重新加载通用媒体播放器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Universal media player: Reload**。
6. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

此动作在用户界面中没有额外选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `universal.reload`。一个基本示例如下：

{% example %}
action: |
  action: universal.reload
{% endexample %}

这会从您的 YAML 配置中重新加载所有通用媒体播放器。

### YAML 中的选项

此动作在 YAML 中没有额外选项。

## 了解更多

- 重新加载会移除您从配置中删除的通用媒体播放器，并添加您新添加的通用媒体播放器。
- 只有管理员才能运行此动作。
- 重新加载完成后，Home Assistant 会触发 `event_universal_reloaded` 事件。
- 要一步重新加载所有内容，请使用[重新加载所有 Home Assistant 配置](/home-assistant/actions/homeassistant.reload_all/)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
