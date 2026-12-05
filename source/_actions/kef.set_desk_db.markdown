---
title: "设置桌面模式 dB"
action: kef.set_desk_db
domain: kef
description: "以分贝为单位设置 KEF 扬声器的桌面模式滑块。"
related_actions:
  - kef.set_mode
  - kef.set_wall_db
---

使用此操作以分贝（dB）为单位设置 KEF 扬声器的桌面模式滑块。这与您在 KEF Control 应用中看到的滑块相同。

{% include actions/ui_header.md %}

要在自动化或脚本中设置桌面模式 dB：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择 KEF 扬声器。
6. 在该目标显示的动作中，在 **KEF** 下，选择 **设置桌面模式 dB**。
7. 设置 **dB 值**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
dB value:
  description: 以分贝为单位的滑块值，介于 -6 和 0 之间，步长为 0.5。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `kef.set_desk_db`。一个基本示例如下：

{% example %}
action: |
  action: kef.set_desk_db
  target:
    entity_id: media_player.kef_ls50
  data:
    db_value: -3
{% endexample %}

### YAML 中的选项

{% options_yaml %}
db_value:
  description: 以分贝为单位的滑块值，介于 -6 和 0 之间，步长为 0.5。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
