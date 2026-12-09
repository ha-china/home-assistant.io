---
title: "重新加载自定义 Jinja2 模板"
action: homeassistant.reload_custom_templates
domain: homeassistant
description: "从你的 custom_templates 文件夹中重新加载自定义 Jinja2 模板。"
related_actions:
  - homeassistant.reload_all
---

使用此动作可重新加载存储在你配置中 `custom_templates` 文件夹内的自定义 Jinja 模板。常见的用法是在不重启 Home Assistant 的情况下应用对共享模板宏的修改。

新的模板值会在下次渲染导入它们的模板时生效。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要从自动化或脚本重新加载自定义模板：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant Core 集成：重新加载自定义 Jinja2 模板**。
6. 选择 **保存**。

### UI 中的选项

此动作没有选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `homeassistant.reload_custom_templates`。一个基本示例如下所示：

{% example %}
action: |
  action: homeassistant.reload_custom_templates
{% endexample %}

### YAML 中的选项

此动作没有选项。

## 须知

- 新值会在下次渲染导入模板时应用，而不是立即应用。
- 要一次性重新加载所有内容，请使用[重新加载所有 Home Assistant 配置](/home-assistant/actions/homeassistant.reload_all/)动作。

{% include actions/stuck.md %}

{% include actions/related.md %}
