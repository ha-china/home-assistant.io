---
title: "重新加载"
action: shell_command.reload
domain: shell_command
description: "从 YAML 配置中重新加载 shell 命令。"
related_actions:
  - homeassistant.reload_all
---

使用此操作可以重新加载你的 [shell 命令](/home-assistant/integrations/shell_command/)，而无需重启 Home Assistant。在你修改了 YAML 配置中的 `shell_command` 部分之后运行它，更改即可立即生效。

{% include actions/ui_header.md %}

要在自动化或脚本中重新加载你的 shell 命令：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Shell Command: Reload**。
6. 选择 **Save**。

此操作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

此操作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `shell_command.reload`。一个基本示例如下：

{% example %}
action: |
  action: shell_command.reload
{% endexample %}

这会从你的 YAML 配置中重新加载 shell 命令。

### YAML 中的选项

此操作在 YAML 中没有其他选项。

## 了解更多

- 每个 shell 命令都是一个独立的操作，例如 `shell_command.clean_up`。重新加载会移除你从配置中删除的命令对应的操作，并添加你新增的命令对应的操作。
- 只有管理员才能运行此操作。
- `reload` 不能用作 shell 命令的名称，因为它已被此操作保留。使用该名称的 shell 命令会被跳过，并且 Home Assistant 会在 {% my repairs title="**Settings** > **System** > **Repairs**" %} 下显示一个修复项。
- 如果你的 YAML 配置无法加载，则不会重新加载任何内容，你当前的 shell 命令仍会继续工作。请查看日志以了解出了什么问题。
- 要一步重新加载所有内容，请使用 [重新加载所有 Home Assistant 配置](/home-assistant/actions/homeassistant.reload_all/)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
