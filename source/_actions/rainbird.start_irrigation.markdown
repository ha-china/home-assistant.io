---
title: "开始灌溉"
action: rainbird.start_irrigation
domain: rainbird
description: "让 Rain Bird 洒水区域运行设定的分钟数。"
---

使用此动作让 Rain Bird 洒水区域运行设定的分钟数。与直接打开区域开关不同，此动作允许您自定义运行时长，这非常便于在自动化中构建您自己的浇水计划。

{% include actions/ui_header.md %}

要从自动化或脚本中启动一个区域：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Rain Bird: Start irrigation**。
6. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要运行的区域开关。
7. 输入以分钟为单位的 **Duration**。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Duration:
  description: 区域运行的时长，以分钟为单位。必须在 1 到 1440 之间。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `rainbird.start_irrigation`。一个基本示例如下：

{% example %}
action: |
  action: rainbird.start_irrigation
  target:
    entity_id: switch.rain_bird_sprinkler_1
  data:
    duration: 5
{% endexample %}

这会让所选区域运行 5 分钟。

### YAML 中的选项

{% options_yaml %}
duration:
  description: >
    区域运行的时长，以分钟为单位。必须在 1 到 1440 之间。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="switch" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
