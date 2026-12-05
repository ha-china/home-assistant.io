---
title: "清除系统日志"
action: system_log.clear
domain: system_log
description: "清除 Home Assistant 系统日志中所有已存储的条目。"
related_actions:
  - system_log.write
---

**系统日志：清除系统日志** 动作会从系统日志中移除所有已存储的错误和警告。使用它可以从头开始，例如在您修复了某个问题并想确认该错误不会再次出现时。

{% include actions/ui_header.md %}

要从自动化或脚本中清除系统日志：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **系统日志：清除系统日志**。
6. 选择 **保存**。

此动作不支持目标。在界面中，系统不会提示您选择区域、设备、实体或标签。

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `system_log.clear`。此动作不接受任何选项：

{% example %}
action: |
  action: system_log.clear
{% endexample %}

{% include actions/try_it.md %}


{% include actions/stuck.md %}

{% include actions/related.md %}
