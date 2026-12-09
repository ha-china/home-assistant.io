---
title: "停止 Home Assistant"
action: homeassistant.stop
domain: homeassistant
description: "停止 Home Assistant 实例。"
related_actions:
  - homeassistant.restart
related:
  - docs: /common-tasks/general/restarting/#shutting-down-the-system
    title: 关闭系统
---

使用此动作可停止 Home Assistant。停止后，必须从主机设备重新启动 Home Assistant。常见用途是在关闭主机时作为其中一步干净地关闭 Home Assistant。

只有具有管理员权限的用户才能运行此动作。

{% caution %}
此动作运行后，Home Assistant 将不再运行，且无法自行重新启动。你需要访问主机设备才能将其重新启动。
{% endcaution %}

{% include actions/ui_header.md %}

要从自动化或脚本中停止 Home Assistant：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant Core 集成：停止 Home Assistant**。
6. 选择 **保存**。

### UI 中的选项

此动作没有选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `homeassistant.stop`。一个基本示例如下所示：

{% example %}
action: |
  action: homeassistant.stop
{% endexample %}

### YAML 中的选项

此动作没有选项。

## 须知

- 如果要重启而不是停止，请使用 [重启 Home Assistant](/home-assistant/actions/homeassistant.restart/) 动作。

{% include actions/stuck.md %}

{% include actions/related.md %}
