---
title: "设置开关覆盖"
action: geniushub.set_switch_override
domain: geniushub
description: "在设定的时长内打开 Genius Hub 开关。"
related_actions:
  - geniushub.set_zone_mode
  - geniushub.set_zone_override
---

使用此动作在设定的时长内（最长 24 小时）打开 Genius Hub 开关。时长结束后，开关将恢复其计划的行为。

{% include actions/ui_header.md %}

要在自动化或脚本中覆盖开关：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标对象](#targets)），选择您要覆盖的开关。
6. 在该目标显示的动作中，在 **Genius Hub** 下，选择 **Set switch override**。
7. 可选：设置 **Duration**（时长）。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Duration:
  description: 覆盖保持生效的时长，介于 5 分钟到 24 小时之间。如果留空，覆盖将持续 1 小时。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `geniushub.set_switch_override`。一个基本示例如下：

{% example %}
action: |
  action: geniushub.set_switch_override
  target:
    entity_id: switch.smart_plug
  data:
    duration:
      minutes: 135
{% endexample %}

这会将 `switch.smart_plug` 打开 2 小时 15 分钟。

### YAML 中的选项

{% options_yaml %}
duration:
  description: "覆盖保持生效的时长，以时间映射的形式给出，例如 `minutes: 135`。该值必须介于 5 分钟到 24 小时之间。如果省略，覆盖将持续 1 小时。"
  required: false
  type: map
{% endoptions_yaml %}

{% include actions/targets.md domain="switch" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
