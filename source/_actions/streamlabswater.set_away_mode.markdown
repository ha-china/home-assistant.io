---
title: "设置离家模式"
action: streamlabswater.set_away_mode
domain: streamlabswater
description: "为 StreamLabs Water Monitor 设置在家或离家模式。"
---

使用此动作（action）为 StreamLabs Water Monitor 的位置设置在家或离家模式。

当您希望自动化（automation）在您外出时将监测器切换到离家模式时，此功能非常有用，例如改变它监测用水情况的方式。

此动作不支持目标。在用户界面中，系统不会提示您选择区域（area）、设备（device）、实体（entity）或标签。如果您有多个位置，请使用 **Location ID** 选项选择要更改的位置。如果留空，则使用第一个可用的位置。

{% include actions/ui_header.md %}

要在自动化或脚本（script）中设置离家模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **StreamLabs: Set away mode**。
6. 选择 **Away mode**。如果您有多个位置，还需输入 **Location ID**。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Away mode:
  description: 要设置的模式，`home` 或 `away`。
  required: true
Location ID:
  description: 要更改的 StreamLabs Water Monitor 的位置 ID。留空则使用第一个可用的位置。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `streamlabswater.set_away_mode`。一个基本示例如下：

{% example %}
action: |
  action: streamlabswater.set_away_mode
  data:
    away_mode: away
{% endexample %}

这会将第一个可用位置的监测器设置为离家模式。

### YAML 中的选项

{% options_yaml %}
away_mode:
  description: >
    要设置的模式，`home` 或 `away`。
  required: true
  type: string
location_id:
  description: >
    要更改的 StreamLabs Water Monitor 的位置 ID。留空
    则使用第一个可用的位置。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：所有人离开时切换到离家模式

此自动化会在所有人离开家时将您的 StreamLabs Water Monitor 设置为离家模式，以便在房屋无人时以不同方式监测用水情况。

- **触发器**：数值状态越过阈值
  - **实体**：Home
  - **低于**：`1`
- **动作**：StreamLabs: Set away mode
  - **Away mode**：`away`

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Water monitor away mode when nobody is home"
  triggers:
    - trigger: numeric_state
      entity_id: zone.home
      below: 1
  actions:
    - action: streamlabswater.set_away_mode
      data:
        away_mode: away
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
