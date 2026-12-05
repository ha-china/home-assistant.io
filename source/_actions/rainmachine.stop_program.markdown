---
title: "停止程序"
action: rainmachine.stop_program
domain: rainmachine
description: "停止一个 RainMachine 程序。"
related_actions:
  - rainmachine.start_program
  - rainmachine.stop_all
---

**RainMachine: 停止程序** 动作会停止正在运行的 RainMachine 浇水程序。每个程序由一个开关实体（entity）表示，此动作会关闭该程序。

{% include actions/ui_header.md %}

要从自动化或脚本中停止程序：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **RainMachine: 停止程序**。
6. 在 **目标** 下，选择要停止的程序开关实体。
7. 选择 **保存**。

{% include actions/targets.md domain="switch" %}

### 用户界面中的选项

此动作没有其他选项。选择要停止的程序开关实体即可。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `rainmachine.stop_program`。一个基本示例如下：

{% example %}
action: |
  action: rainmachine.stop_program
  target:
    entity_id: switch.rainmachine_morning_program
{% endexample %}

### YAML 中的选项

此动作没有其他选项。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
