---
title: "设置区域湿度百分比"
action: rachio.set_zone_moisture_percent
domain: rachio
description: "设置一个或多个洒水区域的湿度百分比。"
related_actions:
  - rachio.start_watering
  - rachio.start_multiple_zone_schedule
---

使用此动作设置一个区域或一组区域的湿度百分比。Rachio 仅在 Flex Daily 计划中使用区域的湿度水平，因此只有当至少一个区域属于 Flex Daily 计划时，此动作才可用。

{% include actions/ui_header.md %}

要从自动化或脚本中设置区域湿度：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Rachio: Set zone moisture percent**。
6. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择要更新的一个或多个区域。
7. 输入 **Percent**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Percent:
  description: 所需的区域湿度百分比。必须介于 0 到 100 之间。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `rachio.set_zone_moisture_percent`。一个基本示例如下：

{% example %}
action: |
  action: rachio.set_zone_moisture_percent
  target:
    entity_id: switch.front_yard
  data:
    percent: 50
{% endexample %}

这会将前院区域的湿度设置为 50%。

### YAML 中的选项

{% options_yaml %}
percent:
  description: >
    所需的区域湿度百分比。必须介于 0 到 100 之间。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="switch" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
