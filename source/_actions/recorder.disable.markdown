---
title: "禁用 Recorder"
action: recorder.disable
domain: recorder
description: "停止将事件和状态变更记录到数据库中。"
related_actions:
  - recorder.enable
  - recorder.purge
  - recorder.purge_entities
  - recorder.get_statistics
---

使用此操作可停止 Recorder 将事件和状态变更保存到数据库。当你希望在一段嘈杂或临时的时段内跳过记录时，这会很有用，例如在运行测试时，否则数据库会被你并不需要保留的值填满。

只有具有管理员权限的用户才能运行此操作。

{% include actions/ui_header.md %}

要从自动化或脚本中禁用 Recorder：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们会在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在动作列表中，搜索并选择 **Recorder: 禁用 Recorder**。
6. 选择 **保存**。

### 界面中的选项

此操作没有选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此操作称为 `recorder.disable`。一个基本示例如下：

{% example %}
action: |
  action: recorder.disable
{% endexample %}

### YAML 中的选项

此操作没有选项。

## 须知

- 记录会一直保持禁用，直到你调用 [启用 Recorder](/home-assistant/actions/recorder.enable/) 操作或重启 Home Assistant。重启后，记录会再次启用。
- 在 Recorder 禁用期间发生的任何事件和状态变更都不会被存储，因此它们不会出现在你的历史记录中。

{% include actions/stuck.md %}

{% include actions/related.md %}
