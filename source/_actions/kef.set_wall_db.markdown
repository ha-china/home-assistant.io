---
title: "设置墙面 dB"
action: kef.set_wall_db
domain: kef
description: "以分贝为单位设置 KEF 音箱的墙面模式滑块。"
related_actions:
  - kef.set_mode
  - kef.set_desk_db
---

使用此操作以分贝（dB）为单位设置 KEF 音箱的墙面模式滑块。这与您在 KEF Control 应用中找到的滑块相同。

{% include actions/ui_header.md %}

要在自动化或脚本中设置墙面 dB：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择 KEF 音箱。
6. 在该目标显示的操作中，在 **KEF** 下，选择 **Set wall dB**。
7. 设置 **dB value**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
dB value:
  description: 以分贝为单位的滑块值，范围在 -6 到 0 之间，步长为 0.5。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `kef.set_wall_db`。一个基本示例如下：

{% example %}
action: |
  action: kef.set_wall_db
  target:
    entity_id: media_player.kef_ls50
  data:
    db_value: -3
{% endexample %}

### YAML 中的选项

{% options_yaml %}
db_value:
  description: 以分贝为单位的滑块值，范围在 -6 到 0 之间，步长为 0.5。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
