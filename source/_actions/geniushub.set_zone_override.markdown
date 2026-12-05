---
title: "设置区域覆盖"
action: geniushub.set_zone_override
domain: geniushub
description: "在设定的时长内覆盖 Genius Hub 区域的设定点。"
related_actions:
  - geniushub.set_zone_mode
  - geniushub.set_switch_override
---

使用此动作可以在设定的时长内（最长 24 小时）覆盖 Genius Hub 区域的设定点。时长结束后，区域将恢复其计划的行为。

{% include actions/ui_header.md %}

要在自动化或脚本中覆盖区域设定点：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Genius Hub: Set zone override**。
6. 选择该区域的 **Entity**，设置 **Temperature**，并可选择设置 **Duration**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。区域改为通过 **Entity** 选项进行选择。

### 用户界面中的选项

{% options_ui %}
Entity:
  description: 您想要覆盖的区域的气候（climate）实体。
  required: true
Temperature:
  description: 要将区域覆盖到的设定点温度。
  required: true
Duration:
  description: 覆盖保持生效的时长，介于 5 分钟到 24 小时之间。如果留空，覆盖将持续 1 小时。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `geniushub.set_zone_override`。一个基本示例如下：

{% example %}
action: |
  action: geniushub.set_zone_override
  data:
    entity_id: climate.kitchen
    temperature: 20
    duration:
      minutes: 135
{% endexample %}

这会将 `climate.kitchen` 区域覆盖为 20°，持续 2 小时 15 分钟。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 您想要覆盖的区域的气候（climate）实体。
  required: true
  type: string
temperature:
  description: 要将区域覆盖到的设定点温度，介于 4 到 28 之间。
  required: true
  type: float
duration:
  description: "覆盖保持生效的时长，以时间映射的形式给出，例如 `minutes: 135`。该值必须介于 5 分钟到 24 小时之间。如果省略，覆盖将持续 1 小时。"
  required: false
  type: map
{% endoptions_yaml %}

此动作不支持目标。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
