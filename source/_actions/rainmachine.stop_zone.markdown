---
title: "停止区域"
action: rainmachine.stop_zone
domain: rainmachine
description: "停止一个 RainMachine 区域。"
related_actions:
  - rainmachine.start_zone
  - rainmachine.stop_all
---

**RainMachine: 停止区域** 动作会停止一个正在运行的 RainMachine 区域。每个区域由一个开关实体（entity）表示，此动作会关闭该区域。

{% include actions/ui_header.md %}

要在自动化或脚本中停止一个区域：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **RainMachine: 停止区域**。
6. 在 **目标** 下，选择要停止的区域开关实体。
7. 选择 **保存**。

{% include actions/targets.md domain="switch" %}

### 用户界面中的选项

此动作没有其他选项。选择要停止的区域开关实体即可。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `rainmachine.stop_zone`。一个基本示例如下：

{% example %}
action: |
  action: rainmachine.stop_zone
  target:
    entity_id: switch.rainmachine_front_lawn
{% endexample %}

### YAML 中的选项

此动作没有其他选项。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
