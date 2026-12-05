---
title: "选择选项"
action: select.select_option
domain: select
description: "选择选择（select）实体的特定选项。"
related_actions:
  - select.select_first
  - select.select_last
  - select.select_next
  - select.select_previous
---

使用此操作将选择（select）实体设置为特定选项，例如选择设备提供的预设、模式或配置文件。

{% include actions/ui_header.md %}

要在自动化或脚本中选择一个选项：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要设置的选择实体。
6. 在该目标显示的动作中，选择 **Select option**。
7. 设置您想要应用的 **Option**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Option:
  description: 要选择的选项。必须是实体提供的选项之一。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作称为 `select.select_option`。一个基本示例如下：

{% example %}
action: |
  action: select.select_option
  target:
    entity_id: select.washing_machine_program
  data:
    option: "Eco"
{% endexample %}

这会将 `select.washing_machine_program` 设置为 `Eco` 选项。

### YAML 中的选项

{% options_yaml %}
option:
  description: 要选择的选项。必须是实体提供的选项之一。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此操作仅适用于选择实体。
- 如果您提供的选项不在实体的可用选项列表中，该操作将失败。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在晚上选择安静模式

在设定的时间将选择实体设置为特定选项，例如将设备切换到安静模式。

- **触发器**：时间：22:00
- **动作**：Select option
  - **目标**：空气净化器模式
  - **选项**：Night

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Switch the air purifier to night mode"
    triggers:
      - trigger: time
        at: "22:00:00"
    actions:
      - action: select.select_option
        target:
          entity_id: select.air_purifier_mode
        data:
          option: "Night"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
