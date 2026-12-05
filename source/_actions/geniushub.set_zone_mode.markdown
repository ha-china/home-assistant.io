---
title: "设置区域模式"
action: geniushub.set_zone_mode
domain: geniushub
description: "更改 Genius Hub 区域的模式。"
related_actions:
  - geniushub.set_zone_override
  - geniushub.set_switch_override
---

使用此操作将 Genius Hub 区域更改为其模式之一。此操作会公开标准温控控件中不可用的模式，例如 **Footprint**（足迹）模式。

{% include actions/ui_header.md %}

要在自动化或脚本中设置区域模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Genius Hub: Set zone mode**。
6. 选择要更改的区域的 **Entity**（实体），并设置 **Mode**（模式）。
7. 选择 **Save**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。区域改为通过 **Entity** 选项进行选择。

### 用户界面中的选项

{% options_ui %}
Entity:
  description: 您要更改的区域的气候（climate）实体。
  required: true
Mode:
  description: "要为区域设置的模式：`off`、`timer` 或 `footprint`。Footprint 模式仅适用于带有房间传感器的暖气片区域。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `geniushub.set_zone_mode`。一个基本示例如下：

{% example %}
action: |
  action: geniushub.set_zone_mode
  data:
    entity_id: climate.kitchen
    mode: footprint
{% endexample %}

这会将 `climate.kitchen` 区域设置为 footprint 模式。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 您要更改的区域的气候（climate）实体。
  required: true
  type: string
mode:
  description: "要为区域设置的模式：`off`、`timer` 或 `footprint`。Footprint 模式仅适用于带有房间传感器的暖气片区域。"
  required: true
  type: string
{% endoptions_yaml %}

此操作不支持目标。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
