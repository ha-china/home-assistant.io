---
title: "保存持久状态"
action: homeassistant.save_persistent_states
domain: homeassistant
description: "立即保存实体的持久状态。"
---

使用此动作可立即保存实体的持久状态。某些实体会在重启后恢复其最后的值，而 Home Assistant 通常会在启动时、每 15 分钟以及关机时保存这些值。一个常见用途是在计划维护之前保存它们，这样在重启或断电时就能保留最新的值。

调用此动作不会改变正常的保存计划。它只是在你调用它的那一刻额外增加一个检查点。

{% include actions/ui_header.md %}

要从自动化或脚本中保存持久状态：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在其他对象调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant Core 集成：保存持久状态**。
6. 选择 **保存**。

### 界面中的选项

此动作没有选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `homeassistant.save_persistent_states`。一个基本示例如下：

{% example %}
action: |
  action: homeassistant.save_persistent_states
{% endexample %}

### YAML 中的选项

此动作没有选项。

## 须知

- 持久状态适用于在重启后恢复其最后值的实体。
- 此动作不会替代正常的保存计划。Home Assistant 仍会在启动时、每 15 分钟以及关机时保存。

{% include actions/stuck.md %}

{% include actions/related.md %}
