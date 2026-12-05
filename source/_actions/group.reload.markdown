---
title: "重新加载分组"
action: group.reload
domain: group
description: "从 YAML 配置重新加载分组。"
related_actions:
  - group.set
  - group.remove
---

使用此操作可重新加载你在 YAML 中配置的分组、实体和通知服务，而无需重启 Home Assistant。

{% include actions/ui_header.md %}

要从自动化或脚本重新加载分组：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加操作**。
5. 在搜索框中，搜索并选择 **分组：重新加载分组**。
6. 选择 **保存**。

此操作不支持目标。在 UI 中，系统不会提示你选择区域、设备、实体或标签。

### UI 中的选项

此操作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此操作引用为 `group.reload`。一个基本示例看起来像这样：

{% example %}
action: |
  action: group.reload
{% endexample %}

这会从你的 YAML 配置重新加载分组。

### YAML 中的选项

此操作没有选项。

## 须知

- 在 YAML 配置中更改分组后运行此操作，以便更改无需重启即可生效。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
