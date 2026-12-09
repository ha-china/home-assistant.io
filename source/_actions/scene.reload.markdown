---
title: "重新加载场景"
action: scene.reload
domain: scene
description: "从 YAML 配置中重新加载场景。"
related_actions:
  - scene.turn_on
  - scene.create
---

使用此动作（action）从您的 YAML 配置中重新加载场景，而无需重启 Home Assistant。在更改场景配置后运行它，以便更改立即生效。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中重新加载场景：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Reload scenes**。
6. 选择 **Save**。

此动作不支持目标（target）。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签（label）。只有拥有管理员权限的用户才能运行此动作。

### 用户界面中的选项

此动作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `scene.reload`。一个基本示例如下：

{% example %}
action: |
  action: scene.reload
{% endexample %}

这将从您的 YAML 配置中重新加载场景。

## 了解更多

- 重新加载还会移除您通过 [Create scene](/home-assistant/actions/scene.create/) 创建的场景，因为这些场景只在场景重新加载之前存在。
- 您在用户界面中创建的场景存储在 `scenes.yaml` 中，它是 YAML 配置的一部分，因此此动作也会重新加载它们。当您在场景编辑器中保存场景时，Home Assistant 会自动为您重新加载场景。
- 由集成（integration）提供的场景（例如来自 Philips Hue 网桥的场景）不受此动作影响。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
