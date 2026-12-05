---
title: "扫描"
action: velbus.scan
domain: velbus
description: "扫描总线上的 Velbus 模块。"
related_actions:
  - velbus.sync_clock
  - velbus.set_memo_text
  - velbus.clear_cache
---

使用 **Velbus: Scan** 动作扫描总线上的 Velbus 模块。当您在日志中看到未知模块警告，或添加了新模块之后，请运行此动作。这与 VelbusLink 软件中的 **Scan** 按钮功能相同。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中扫描总线：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Velbus: Scan**。
6. 选择您要使用的 Velbus 连接的 **Config entry**。
7. 选择 **Save**。

此动作不支持目标（target）。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签（label）。

### 用户界面中的选项

{% options_ui %}
Config entry:
  description: 要发送命令的 Velbus 连接。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `velbus.scan`：

{% example %}
action: |
  action: velbus.scan
  data:
    config_entry: "01JGE8XB3MNPZFA836TTZ3KZ46"
{% endexample %}

这将扫描所选连接上的 Velbus 模块。

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: 要发送命令的 Velbus 连接。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
