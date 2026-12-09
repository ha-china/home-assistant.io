---
title: "重新加载"
action: rest_command.reload
domain: rest_command
description: "从 YAML 配置中重新加载 RESTful 命令。"
related_actions:
  - homeassistant.reload_all
---

使用此动作重新加载您的 [RESTful 命令](/home-assistant/integrations/rest_command/)，无需重启 Home Assistant。在修改 YAML 配置中的 `rest_command` 部分后运行它，以便更改立即生效。

{% include actions/ui_header.md %}

要从自动化或脚本中重新加载您的 RESTful 命令：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **RESTful Command: Reload**。
6. 选择 **Save**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

此动作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `rest_command.reload`。一个基本示例如下：

{% example %}
action: |
  action: rest_command.reload
{% endexample %}

这会从您的 YAML 配置中重新加载 RESTful 命令。

### YAML 中的选项

此动作在 YAML 中没有其他选项。

## 了解更多

- 每个 RESTful 命令都是一个独立的动作，例如 `rest_command.my_request`。重新加载会移除您从配置中删除的命令的动作，并添加您新增的命令的动作。
- 如果您的 YAML 配置无法加载，则不会重新加载任何内容，您当前的 RESTful 命令将继续正常工作。请查看日志以了解出了什么问题。
- 要一步重新加载所有内容，请使用 [重新加载所有 Home Assistant 配置](/home-assistant/actions/homeassistant.reload_all/)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
