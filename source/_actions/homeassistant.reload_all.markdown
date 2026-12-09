---
title: "重新加载所有 Home Assistant 配置"
action: homeassistant.reload_all
domain: homeassistant
description: "重新加载所有无需重启即可重新加载的 YAML 配置。"
related_actions:
  - homeassistant.reload_core_config
  - homeassistant.reload_custom_templates
  - homeassistant.check_config
related:
  - docs: /common-tasks/general/restarting/#reloading-the-yaml-configuration
    title: 重新加载 YAML 配置
---

使用此动作可重新加载所有无需重启 Home Assistant 即可重新加载的 YAML 配置。一个常见用途是：通过一步操作应用你对 YAML 文件所做的更改，而不必分别重新加载每个部分。

它会针对每个支持重新加载的域调用重新加载动作。它还会重新加载核心配置、主题和自定义 Jinja 模板。在重新加载之前，Home Assistant 会运行一次基础配置检查。如果检查失败，则不会重新加载任何内容，并且该动作会引发错误。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要从自动化或脚本中重新加载所有配置：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 搜索并选择 **Home Assistant Core Integration: Reload all Home Assistant configuration**。
6. 选择 **保存**。

### UI 中的选项

此动作没有选项。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `homeassistant.reload_all`。一个基本示例如下所示：

{% example %}
action: |
  action: homeassistant.reload_all
{% endexample %}

### YAML 中的选项

此动作没有选项。

## 须知

- 此动作包含 [重新加载核心配置](/home-assistant/actions/homeassistant.reload_core_config/) 和 [重新加载自定义 Jinja2 模板](/home-assistant/actions/homeassistant.reload_custom_templates/) 动作所完成的工作，以及对主题的重新加载。
- 如果配置检查失败，则不会重新加载任何内容。请修复报告中指出的错误，然后重试。

{% include actions/stuck.md %}

{% include actions/related.md %}
