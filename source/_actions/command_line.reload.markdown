---
title: "重新加载"
action: command_line.reload
domain: command_line
description: "从您的 YAML 配置中重新加载命令行（Command Line）配置。"
---

**命令行：重新加载**动作会从您的 YAML 配置中重新加载所有命令行实体（entity）。在您修改了 `configuration.yaml` 中的命令行设置并希望 Home Assistant 无需重启即可应用这些更改时，可以使用此动作。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要在自动化（automation）或脚本（script）中使用此动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create** 来新建一个。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Command line: Reload**。
6. 选择 **Save**。

此动作不支持目标（target）。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体或标签（label）。

### 用户界面中的选项

此动作在用户界面中没有额外选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `command_line.reload`：

{% example %}
action: |
  action: command_line.reload
{% endexample %}

这会重新加载您 YAML 配置中定义的所有命令行实体。

### YAML 中的选项

此动作在 YAML 中没有额外选项。

## 了解更多

- 此动作会重新加载您 YAML 配置中定义的每一个命令行传感器（sensor）、二进制传感器（binary sensor）、卷帘（cover）、开关（switch）和通知（notify）实体。
- 由于所有命令行实体都在 YAML 中配置，因此无需担心用户界面管理的实体。
- 如果您没有修改 YAML，运行此动作不会产生任何可见的变化。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：编辑 YAML 后重新加载

如果您编辑了命令行配置并切换一个辅助元素（helper）来应用更改，则无需重启 Home Assistant 即可重新加载。

- **触发器**：状态（state）改变
  - **实体**：Reload command line 辅助元素
  - **到**：On
- **动作**：Command line: Reload

{% details "YAML example for reloading Command Line from a helper" %}

{% example %}
automation: |
  alias: "Reload Command Line from a helper"
  triggers:
    - trigger: state
      entity_id: input_boolean.reload_command_line
      to: "on"
  actions:
    - action: command_line.reload
    - action: input_boolean.turn_off
      target:
        entity_id: input_boolean.reload_command_line
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
