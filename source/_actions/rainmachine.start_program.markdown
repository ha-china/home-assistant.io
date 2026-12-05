---
title: "启动程序"
action: rainmachine.start_program
domain: rainmachine
description: "启动一个 RainMachine 程序。"
related_actions:
  - rainmachine.stop_program
  - rainmachine.start_zone
---

**RainMachine: Start program** 动作会启动一个 RainMachine 浇水程序。每个程序由一个开关实体（entity）表示，此动作会打开该程序。

{% include actions/ui_header.md %}

要从自动化或脚本中启动程序：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **RainMachine: Start program**。
6. 在 **Targets** 下，选择要启动的程序开关实体。
7. 选择 **Save**。

{% include actions/targets.md domain="switch" %}

### 界面中的选项

此动作没有其他选项。选择要启动的程序开关实体即可。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `rainmachine.start_program`。一个基本示例如下：

{% example %}
action: |
  action: rainmachine.start_program
  target:
    entity_id: switch.rainmachine_morning_program
{% endexample %}

### YAML 中的选项

此动作没有其他选项。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
