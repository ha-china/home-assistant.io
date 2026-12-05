---
title: "启动分区"
action: rainmachine.start_zone
domain: rainmachine
description: "在设定时间内启动一个 RainMachine 分区。"
related_actions:
  - rainmachine.stop_zone
  - rainmachine.start_program
---

**RainMachine: 启动分区** 动作会在设定的秒数内启动单个 RainMachine 分区。每个分区由一个开关实体（entity）表示，此动作会让该分区在您选择的运行时间内保持开启。

{% include actions/ui_header.md %}

要从自动化或脚本中启动分区：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **RainMachine: 启动分区**。
6. 在 **目标** 下，选择要启动的分区开关实体。
7. 可选：设置 **运行时间**。
8. 选择 **保存**。

{% include actions/targets.md domain="switch" %}

### 界面中的选项

{% options_ui %}
Run time:
  description: 分区运行的时间，以秒为单位。默认为 600 秒。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `rainmachine.start_zone`。一个基本示例如下：

{% example %}
action: |
  action: rainmachine.start_zone
  target:
    entity_id: switch.rainmachine_front_lawn
  data:
    zone_run_time: 900
{% endexample %}

### YAML 中的选项

{% options_yaml %}
zone_run_time:
  description: >
    分区运行的时间，以秒为单位。默认为 600
    秒。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
