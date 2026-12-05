---
title: "更新二次过滤设置"
action: smarttub.set_secondary_filtration
domain: smarttub
description: "更新按摩浴缸的二次过滤模式。"
---

使用此动作更新按摩浴缸的二次过滤模式。

{% include actions/ui_header.md %}

要从自动化或脚本中更新二次过滤设置：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **SmartTub: Update secondary filtration settings**。
6. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您按摩浴缸的二次过滤循环传感器。
7. 选择一个 **Mode**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Mode:
  description: "二次过滤模式：frequent、infrequent 或 away。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `smarttub.set_secondary_filtration`。一个基本示例如下：

{% example %}
action: |
  action: smarttub.set_secondary_filtration
  target:
    entity_id: sensor.jacuzzi_j_335_secondary_filtration_cycle
  data:
    mode: away
{% endexample %}

这会将二次过滤循环设置为 away 模式。

### YAML 中的选项

{% options_yaml %}
mode:
  description: >
    二次过滤模式。可选 `frequent`、`infrequent` 或 `away`。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="sensor" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：离开家时减少过滤

当您离开家时，将二次过滤切换为 away 模式，这样在无人使用按摩浴缸时可以减少过滤。

- **触发器**：状态改变
  - **实体**：Sam person
  - **到**：Away
- **动作**：SmartTub: Update secondary filtration settings

{% details "YAML example for switching to away mode when leaving home" %}

{% example %}
automation: |
  alias: "Hot tub away filtration when not home"
  triggers:
    - trigger: state
      entity_id: person.sam
      to: not_home
  actions:
    - action: smarttub.set_secondary_filtration
      target:
        entity_id: sensor.jacuzzi_j_335_secondary_filtration_cycle
      data:
        mode: away
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
