---
title: "重新加载主题"
action: frontend.reload_themes
domain: frontend
description: "从您的 configuration.yaml 文件中重新加载主题配置。"
related_actions:
  - frontend.set_theme
---

在编辑主题后，使用此操作从您的 {% term "`configuration.yaml`" %} 文件中重新加载主题。这可以在不重启 Home Assistant 的情况下应用您的更改。

如果重新加载后当前设置的主题已不存在，Home Assistant 将回退到标准主题。

{% include actions/ui_header.md %}

要从自动化或脚本中重新加载主题：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Home Assistant frontend: Reload themes**。
6. 选择 **Save**。

### 界面中的选项

此操作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `frontend.reload_themes`。它不接受任何选项：

{% example %}
action: |
  action: frontend.reload_themes
{% endexample %}

### YAML 中的选项

此操作没有任何选项。

## 了解更多

- 您通常会在编辑主题后直接从 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %} 运行此操作，这样无需重启即可看到结果。
- 只有管理员才能运行此操作。

{% include actions/stuck.md %}

{% include actions/related.md %}
